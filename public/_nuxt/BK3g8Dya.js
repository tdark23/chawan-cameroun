import{Bt as e,Dt as t,Et as n,Ft as r,I as i,It as a,L as o,Lt as s,Nt as c,Ot as l,P as u,Pt as d,Rt as f,St as p,V as m,W as h,Z as g,_t as _,a as v,at as y,bt as b,it as x,jt as S,kt as C,vt as w,w as T,wt as E,xt as D,yt as O,z as k,zt as A}from"./Biz2QpS4.js";import{A as j,C as M,D as N,E as P,M as ee,N as te,O as F,P as ne,S as re,T as ie,_ as ae,a as oe,b as I,c as se,d as ce,f as le,g as ue,h as L,i as de,j as R,k as fe,l as pe,m as me,n as he,o as ge,p as _e,r as ve,s as ye,u as z,v as be,w as xe,x as Se,y as B}from"./DCx5Cugx.js";import{d as Ce,f as V,i as H,m as we,p as Te}from"#entry";var Ee=`attached`,De=1e3,Oe=1001,ke=1002,U=1003,Ae=1004,je=1005,Me=1006,Ne=1007,Pe=1008,Fe=1009,Ie=1010,Le=1011,Re=1012,ze=1013,Be=1014,W=1015,Ve=1016,He=1017,Ue=1018,We=1020,Ge=35902,Ke=35899,qe=1021,Je=1022,Ye=1023,Xe=1026,Ze=1027,Qe=1028,$e=1029,et=1030,tt=1031,nt=1033,rt=33776,it=33777,at=33778,ot=33779,st=35840,ct=35841,lt=35842,ut=35843,dt=36196,ft=37492,pt=37496,mt=37488,ht=37489,gt=37490,_t=37491,vt=37808,yt=37809,bt=37810,xt=37811,St=37812,Ct=37813,wt=37814,Tt=37815,Et=37816,Dt=37817,Ot=37818,kt=37819,At=37820,jt=37821,Mt=36492,Nt=36494,Pt=36495,Ft=36283,It=36284,Lt=36285,Rt=36286,zt=2300,Bt=2301,Vt=2302,Ht=2303,Ut=2400,Wt=2401,Gt=2402,Kt=2500,qt=3200,Jt=`srgb`,Yt=`srgb-linear`,Xt=`linear`,Zt=`srgb`,Qt=7680,$t=35044,en=`300 es`,tn=2e3;function nn(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function rn(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function an(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function on(){let e=an(`canvas`);return e.style.display=`block`,e}var sn={};function cn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function ln(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function G(...e){e=ln(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function K(...e){e=ln(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function un(...e){let t=e.join(` `);t in sn||(sn[t]=!0,G(...e))}function dn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var fn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},pn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},mn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),hn=1234567,gn=Math.PI/180,_n=180/Math.PI;function vn(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(mn[e&255]+mn[e>>8&255]+mn[e>>16&255]+mn[e>>24&255]+`-`+mn[t&255]+mn[t>>8&255]+`-`+mn[t>>16&15|64]+mn[t>>24&255]+`-`+mn[n&63|128]+mn[n>>8&255]+`-`+mn[n>>16&255]+mn[n>>24&255]+mn[r&255]+mn[r>>8&255]+mn[r>>16&255]+mn[r>>24&255]).toLowerCase()}function yn(e,t,n){return Math.max(t,Math.min(n,e))}function bn(e,t){return(e%t+t)%t}function xn(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function Sn(e,t,n){return e===t?0:(n-e)/(t-e)}function Cn(e,t,n){return(1-n)*e+n*t}function wn(e,t,n,r){return Cn(e,t,1-Math.exp(-n*r))}function Tn(e,t=1){return t-Math.abs(bn(e,t*2)-t)}function En(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function Dn(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function On(e,t){return e+Math.floor(Math.random()*(t-e+1))}function kn(e,t){return e+Math.random()*(t-e)}function An(e){return e*(.5-Math.random())}function jn(e){e!==void 0&&(hn=e);let t=hn+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Mn(e){return e*gn}function Nn(e){return e*_n}function Pn(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Fn(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function In(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Ln(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:G(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Rn(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zn(e,t){if(t.constructor===Float32Array)return e;let n=Rn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Bn(e,t){if(t.constructor===Float32Array)return e;let n=Rn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Vn={DEG2RAD:gn,RAD2DEG:_n,generateUUID:vn,clamp:yn,euclideanModulo:bn,mapLinear:xn,inverseLerp:Sn,lerp:Cn,damp:wn,pingpong:Tn,smoothstep:En,smootherstep:Dn,randInt:On,randFloat:kn,randFloatSpread:An,seededRandom:jn,degToRad:Mn,radToDeg:Nn,isPowerOfTwo:Pn,ceilPowerOfTwo:Fn,floorPowerOfTwo:In,setQuaternionFromProperEuler:Ln,normalize:Bn,denormalize:zn},q=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yn(this.x,e.x,t.x),this.y=yn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yn(this.x,e,t),this.y=yn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Hn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:G(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yn(this.x,e.x,t.x),this.y=yn(this.y,e.y,t.y),this.z=yn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yn(this.x,e,t),this.y=yn(this.y,e,t),this.z=yn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Un.copy(this).projectOnVector(e),this.sub(Un)}reflect(e){return this.sub(Un.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Un=new J,Wn=new Hn,Gn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return un(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Kn.makeScale(e,t)),this}rotate(e){return un(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Kn.makeRotation(-e)),this}translate(e,t){return un(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Kn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Kn=new Gn,qn=new Gn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jn=new Gn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yn(){let e={enabled:!0,workingColorSpace:Yt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Zn(e.r),e.g=Zn(e.g),e.b=Zn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Qn(e.r),e.g=Qn(e.g),e.b=Qn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Xt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Yt]:{primaries:t,whitePoint:r,transfer:Xt,toXYZ:qn,fromXYZ:Jn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:t,whitePoint:r,transfer:Zt,toXYZ:qn,fromXYZ:Jn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}}),e}var Xn=Yn();function Zn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Qn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var $n,er=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{$n===void 0&&($n=an(`canvas`)),$n.width=e.width,$n.height=e.height;let t=$n.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=$n}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=an(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Zn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Zn(t[e]/255)*255):t[e]=Zn(t[e]);return{data:t,width:e.width,height:e.height}}return G(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},tr=0,nr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tr++}),this.uuid=vn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(rr(r[t].image)):e.push(rr(r[t]))}else e=rr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function rr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?er.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(G(`Texture: Unable to serialize Texture.`),{})}var ir=0,ar=new J,or=class e extends pn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=Oe,i=Oe,a=Me,o=Pe,s=Ye,c=Fe,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ir++}),this.uuid=vn(),this.name=``,this.source=new nr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new q(0,0),this.repeat=new q(1,1),this.center=new q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ar).x}get height(){return this.source.getSize(ar).y}get depth(){return this.source.getSize(ar).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){G(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?G(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case De:e.x-=Math.floor(e.x);break;case Oe:e.x=e.x<0?0:1;break;case ke:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case De:e.y-=Math.floor(e.y);break;case Oe:e.y=e.y<0?0:1;break;case ke:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};or.DEFAULT_IMAGE=null,or.DEFAULT_MAPPING=300,or.DEFAULT_ANISOTROPY=1;var sr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yn(this.x,e.x,t.x),this.y=yn(this.y,e.y,t.y),this.z=yn(this.z,e.z,t.z),this.w=yn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yn(this.x,e,t),this.y=yn(this.y,e,t),this.z=yn(this.z,e,t),this.w=yn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cr=class extends pn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Me,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new sr(0,0,e,t),this.scissorTest=!1,this.viewport=new sr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new or({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Me,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new nr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},lr=class extends cr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ur=class extends or{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=U,this.minFilter=U,this.wrapR=Oe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},dr=class extends or{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=U,this.minFilter=U,this.wrapR=Oe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Y=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/fr.setFromMatrixColumn(e,0).length(),i=1/fr.setFromMatrixColumn(e,1).length(),a=1/fr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mr,e,hr)}lookAt(e,t,n){let r=this.elements;return vr.subVectors(e,t),vr.lengthSq()===0&&(vr.z=1),vr.normalize(),gr.crossVectors(n,vr),gr.lengthSq()===0&&(Math.abs(n.z)===1?vr.x+=1e-4:vr.z+=1e-4,vr.normalize(),gr.crossVectors(n,vr)),gr.normalize(),_r.crossVectors(vr,gr),r[0]=gr.x,r[4]=_r.x,r[8]=vr.x,r[1]=gr.y,r[5]=_r.y,r[9]=vr.y,r[2]=gr.z,r[6]=_r.z,r[10]=vr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=fr.set(r[0],r[1],r[2]).length(),o=fr.set(r[4],r[5],r[6]).length(),s=fr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),pr.copy(this);let c=1/a,l=1/o,u=1/s;return pr.elements[0]*=c,pr.elements[1]*=c,pr.elements[2]*=c,pr.elements[4]*=l,pr.elements[5]*=l,pr.elements[6]*=l,pr.elements[8]*=u,pr.elements[9]*=u,pr.elements[10]*=u,t.setFromRotationMatrix(pr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=tn,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=tn,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},fr=new J,pr=new Y,mr=new J(0,0,0),hr=new J(1,1,1),gr=new J,_r=new J,vr=new J,yr=new Y,br=new Hn,xr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(yn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-yn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(yn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-yn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(yn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-yn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:G(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return br.setFromEuler(this),this.setFromQuaternion(br,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xr.DEFAULT_ORDER=`XYZ`;var Sr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Cr=0,wr=new J,Tr=new Hn,Er=new Y,Dr=new J,Or=new J,kr=new J,Ar=new Hn,jr=new J(1,0,0),Mr=new J(0,1,0),Nr=new J(0,0,1),Pr={type:`added`},Fr={type:`removed`},Ir={type:`childadded`,child:null},Lr={type:`childremoved`,child:null},Rr=class e extends pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cr++}),this.uuid=vn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new J,n=new xr,r=new Hn,i=new J(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Y},normalMatrix:{value:new Gn}}),this.matrix=new Y,this.matrixWorld=new Y,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.premultiply(Tr),this}rotateX(e){return this.rotateOnAxis(jr,e)}rotateY(e){return this.rotateOnAxis(Mr,e)}rotateZ(e){return this.rotateOnAxis(Nr,e)}translateOnAxis(e,t){return wr.copy(e).applyQuaternion(this.quaternion),this.position.add(wr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jr,e)}translateY(e){return this.translateOnAxis(Mr,e)}translateZ(e){return this.translateOnAxis(Nr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Er.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Dr.copy(e):Dr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Er.lookAt(Or,Dr,this.up):Er.lookAt(Dr,Or,this.up),this.quaternion.setFromRotationMatrix(Er),r&&(Er.extractRotation(r.matrixWorld),Tr.setFromRotationMatrix(Er),this.quaternion.premultiply(Tr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(K(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pr),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null):K(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fr),Lr.child=e,this.dispatchEvent(Lr),Lr.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Er.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Er.multiply(e.parent.matrixWorld)),e.applyMatrix4(Er),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pr),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,e,kr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,Ar,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Rr.DEFAULT_UP=new J(0,1,0),Rr.DEFAULT_MATRIX_AUTO_UPDATE=!0,Rr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zr=class extends Rr{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Br={type:`move`},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Br)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new zr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Hr={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ur={h:0,s:0,l:0},Wr={h:0,s:0,l:0};function Gr(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var X=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Xn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Xn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Xn.workingColorSpace){if(e=bn(e,1),t=yn(t,0,1),n=yn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Gr(i,r,e+1/3),this.g=Gr(i,r,e),this.b=Gr(i,r,e-1/3)}return Xn.colorSpaceToWorking(this,r),this}setStyle(e,t=Jt){function n(t){t!==void 0&&parseFloat(t)<1&&G(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:G(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);G(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){let n=Hr[e.toLowerCase()];return n===void 0?G(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zn(e.r),this.g=Zn(e.g),this.b=Zn(e.b),this}copyLinearToSRGB(e){return this.r=Qn(e.r),this.g=Qn(e.g),this.b=Qn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return Xn.workingToColorSpace(Kr.copy(this),e),Math.round(yn(Kr.r*255,0,255))*65536+Math.round(yn(Kr.g*255,0,255))*256+Math.round(yn(Kr.b*255,0,255))}getHexString(e=Jt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xn.workingColorSpace){Xn.workingToColorSpace(Kr.copy(this),t);let n=Kr.r,r=Kr.g,i=Kr.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Xn.workingColorSpace){return Xn.workingToColorSpace(Kr.copy(this),t),e.r=Kr.r,e.g=Kr.g,e.b=Kr.b,e}getStyle(e=Jt){Xn.workingToColorSpace(Kr.copy(this),e);let t=Kr.r,n=Kr.g,r=Kr.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Ur),this.setHSL(Ur.h+e,Ur.s+t,Ur.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ur),e.getHSL(Wr);let n=Cn(Ur.h,Wr.h,t),r=Cn(Ur.s,Wr.s,t),i=Cn(Ur.l,Wr.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kr=new X;X.NAMES=Hr;var qr=class extends Rr{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xr,this.environmentIntensity=1,this.environmentRotation=new xr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Jr=new J,Yr=new J,Xr=new J,Zr=new J,Qr=new J,$r=new J,ei=new J,ti=new J,ni=new J,ri=new J,ii=new sr,ai=new sr,oi=new sr,si=class e{constructor(e=new J,t=new J,n=new J){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Jr.subVectors(e,t),r.cross(Jr);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Jr.subVectors(r,t),Yr.subVectors(n,t),Xr.subVectors(e,t);let a=Jr.dot(Jr),o=Jr.dot(Yr),s=Jr.dot(Xr),c=Yr.dot(Yr),l=Yr.dot(Xr),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Zr)!==null&&Zr.x>=0&&Zr.y>=0&&Zr.x+Zr.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Zr)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Zr.x),s.addScaledVector(a,Zr.y),s.addScaledVector(o,Zr.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ii.setScalar(0),ai.setScalar(0),oi.setScalar(0),ii.fromBufferAttribute(e,t),ai.fromBufferAttribute(e,n),oi.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ii,i.x),a.addScaledVector(ai,i.y),a.addScaledVector(oi,i.z),a}static isFrontFacing(e,t,n,r){return Jr.subVectors(n,t),Yr.subVectors(e,t),Jr.cross(Yr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jr.subVectors(this.c,this.b),Yr.subVectors(this.a,this.b),Jr.cross(Yr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Qr.subVectors(r,n),$r.subVectors(i,n),ti.subVectors(e,n);let s=Qr.dot(ti),c=$r.dot(ti);if(s<=0&&c<=0)return t.copy(n);ni.subVectors(e,r);let l=Qr.dot(ni),u=$r.dot(ni);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Qr,a);ri.subVectors(e,i);let f=Qr.dot(ri),p=$r.dot(ri);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector($r,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ei.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ei,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Qr,a).addScaledVector($r,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ci=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ui):ui.fromBufferAttribute(r,t),ui.applyMatrix4(e.matrixWorld),this.expandByPoint(ui);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),di.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),di.copy(e.boundingBox)),di.applyMatrix4(e.matrixWorld),this.union(di)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ui),ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(vi),yi.subVectors(this.max,vi),fi.subVectors(e.a,vi),pi.subVectors(e.b,vi),mi.subVectors(e.c,vi),hi.subVectors(pi,fi),gi.subVectors(mi,pi),_i.subVectors(fi,mi);let t=[0,-hi.z,hi.y,0,-gi.z,gi.y,0,-_i.z,_i.y,hi.z,0,-hi.x,gi.z,0,-gi.x,_i.z,0,-_i.x,-hi.y,hi.x,0,-gi.y,gi.x,0,-_i.y,_i.x,0];return!Si(t,fi,pi,mi,yi)||(t=[1,0,0,0,1,0,0,0,1],!Si(t,fi,pi,mi,yi))?!1:(bi.crossVectors(hi,gi),t=[bi.x,bi.y,bi.z],Si(t,fi,pi,mi,yi))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},li=[new J,new J,new J,new J,new J,new J,new J,new J],ui=new J,di=new ci,fi=new J,pi=new J,mi=new J,hi=new J,gi=new J,_i=new J,vi=new J,yi=new J,bi=new J,xi=new J;function Si(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){xi.fromArray(e,a);let o=i.x*Math.abs(xi.x)+i.y*Math.abs(xi.y)+i.z*Math.abs(xi.z),s=t.dot(xi),c=n.dot(xi),l=r.dot(xi);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Ci=new J,wi=new q,Ti=0,Ei=class extends pn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ti++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=$t,this.updateRanges=[],this.gpuType=W,this.version=0,this._normalizationScale=e===void 0?void 0:Rn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wi.fromBufferAttribute(this,t),wi.applyMatrix3(e),this.setXY(t,wi.x,wi.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ci.fromBufferAttribute(this,t),Ci.applyMatrix3(e),this.setXYZ(t,Ci.x,Ci.y,Ci.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ci.fromBufferAttribute(this,t),Ci.applyMatrix4(e),this.setXYZ(t,Ci.x,Ci.y,Ci.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ci.fromBufferAttribute(this,t),Ci.applyNormalMatrix(e),this.setXYZ(t,Ci.x,Ci.y,Ci.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ci.fromBufferAttribute(this,t),Ci.transformDirection(e),this.setXYZ(t,Ci.x,Ci.y,Ci.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?zn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Bn(e,this.array):Math.round(e*t)}},Di=class extends Ei{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Oi=class extends Ei{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ki=class extends Ei{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ai=new ci,ji=new J,Mi=new J,Ni=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Ai.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ji.subVectors(e,this.center);let t=ji.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ji,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Mi.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ji.copy(e.center).add(Mi)),this.expandByPoint(ji.copy(e.center).sub(Mi))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Pi=0,Fi=new Y,Ii=new Rr,Li=new J,Ri=new ci,zi=new ci,Bi=new J,Vi=class e extends pn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pi++}),this.uuid=vn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(nn(e)?Oi:Di)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Gn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Fi.makeRotationFromQuaternion(e),this.applyMatrix4(Fi),this}rotateX(e){return Fi.makeRotationX(e),this.applyMatrix4(Fi),this}rotateY(e){return Fi.makeRotationY(e),this.applyMatrix4(Fi),this}rotateZ(e){return Fi.makeRotationZ(e),this.applyMatrix4(Fi),this}translate(e,t,n){return Fi.makeTranslation(e,t,n),this.applyMatrix4(Fi),this}scale(e,t,n){return Fi.makeScale(e,t,n),this.applyMatrix4(Fi),this}lookAt(e){return Ii.lookAt(e),Ii.updateMatrix(),this.applyMatrix4(Ii.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Li).negate(),this.translate(Li.x,Li.y,Li.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ki(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&G(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)K(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Ri.setFromBufferAttribute(n),this.morphTargetsRelative?(Bi.addVectors(this.boundingBox.min,Ri.min),this.boundingBox.expandByPoint(Bi),Bi.addVectors(this.boundingBox.max,Ri.max),this.boundingBox.expandByPoint(Bi)):(this.boundingBox.expandByPoint(Ri.min),this.boundingBox.expandByPoint(Ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&K(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)K(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new J,1/0);else if(e){let n=this.boundingSphere.center;if(Ri.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];zi.setFromBufferAttribute(n),this.morphTargetsRelative?(Bi.addVectors(Ri.min,zi.min),Ri.expandByPoint(Bi),Bi.addVectors(Ri.max,zi.max),Ri.expandByPoint(Bi)):(Ri.expandByPoint(zi.min),Ri.expandByPoint(zi.max))}Ri.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Bi.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Bi));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Bi.fromBufferAttribute(a,t),o&&(Li.fromBufferAttribute(e,t),Bi.add(Li)),r=Math.max(r,n.distanceToSquared(Bi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&K(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){K(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Ei(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new J,s[e]=new J;let l=new J,u=new J,d=new J,f=new q,p=new q,m=new q,h=new J,g=new J;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new J,b=new J,x=new J,S=new J;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Ei(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new J,i=new J,a=new J,o=new J,s=new J,c=new J,l=new J,u=new J;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bi.fromBufferAttribute(e,t),Bi.normalize(),e.setXYZ(t,Bi.x,Bi.y,Bi.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Ei(a,r,i)}if(this.index===null)return G(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Hi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=$t,this.updateRanges=[],this.version=0,this.uuid=vn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ui(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ui(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ui(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=vn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Wi=new J,Gi=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Rn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Wi.fromBufferAttribute(this,t),Wi.applyMatrix4(e),this.setXYZ(t,Wi.x,Wi.y,Wi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wi.fromBufferAttribute(this,t),Wi.applyNormalMatrix(e),this.setXYZ(t,Wi.x,Wi.y,Wi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wi.fromBufferAttribute(this,t),Wi.transformDirection(e),this.setXYZ(t,Wi.x,Wi.y,Wi.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){cn(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Ei(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){cn(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?zn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Bn(e,this.data.array):Math.round(e*t)}},Ki=new J,qi=new J,Ji=new Gn,Yi=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ki.subVectors(n,t).cross(qi.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Ki),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ji.getNormalMatrix(e),r=this.coplanarPoint(Ki).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Xi=0,Zi=class extends pn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xi++}),this.uuid=vn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new X(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qt,this.stencilZFail=Qt,this.stencilZPass=Qt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){G(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?G(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new X().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Yi().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new q().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new q().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Qi=new J,$i=new J,ea=new J,ta=new J,na=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qi.copy(this.origin).addScaledVector(this.direction,t),Qi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){$i.copy(e).add(t).multiplyScalar(.5),ea.copy(t).sub(e).normalize(),ta.copy(this.origin).sub($i);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ea),o=ta.dot(this.direction),s=-ta.dot(ea),c=ta.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy($i).addScaledVector(ea,d),f}intersectSphere(e,t){if(e.radius<0)return null;Qi.subVectors(e.center,this.origin);let n=Qi.dot(this.direction),r=Qi.dot(Qi)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Qi)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,ee=C/w,te=1/w,F=T-P*D,ne=E-ee*D,re=O-P*A,ie=k-ee*A,ae=j-P*N,oe=M-ee*N,I=ae*ie-oe*re,se=F*oe-ne*ae,ce=re*ne-ie*F;if(r){if(I<0||se<0||ce<0)return null}else if((I<0||se<0||ce<0)&&(I>0||se>0||ce>0))return null;let le=I+se+ce;if(le===0)return null;let ue=te*(I*D+se*A+ce*N);return(le>0?ue<0:ue>0)?null:this.at(ue/le,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ra=class extends Zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new X(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ia=new Y,aa=new na,oa=new Ni,sa=new J,ca=new J,la=new J,ua=new J,da=new J,fa=new J,pa=new J,ma=new J,Z=class extends Rr{constructor(e=new Vi,t=new ra){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){fa.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(da.fromBufferAttribute(s,e),a?fa.addScaledVector(da,r):fa.addScaledVector(da.sub(t),r))}t.add(fa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(i),aa.copy(e.ray).recast(e.near),oa.containsPoint(aa.origin)===!1&&(aa.intersectSphere(oa,sa)===null||aa.origin.distanceToSquared(sa)>(e.far-e.near)**2)||(ia.copy(i).invert(),aa.copy(e.ray).applyMatrix4(ia),(n.boundingBox===null||aa.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,aa)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=ga(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=ga(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=ga(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=ga(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ha(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;ma.copy(s),ma.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(ma);return l<n.near||l>n.far?null:{distance:l,point:ma.clone(),object:e}}function ga(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,ca),e.getVertexPosition(c,la),e.getVertexPosition(l,ua);let u=ha(e,t,n,r,ca,la,ua,pa);if(u){let e=new J;si.getBarycoord(pa,ca,la,ua,e),i&&(u.uv=si.getInterpolatedAttribute(i,s,c,l,e,new q)),a&&(u.uv1=si.getInterpolatedAttribute(a,s,c,l,e,new q)),o&&(u.normal=si.getInterpolatedAttribute(o,s,c,l,e,new J),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new J,materialIndex:0};si.getNormal(ca,la,ua,t.normal),u.face=t,u.barycoord=e}return u}var _a=new sr,va=new sr,ya=new sr,ba=new sr,xa=new Y,Sa=new J,Ca=new Ni,wa=new Y,Ta=new na,Ea=class extends Z{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=Ee,this.bindMatrix=new Y,this.bindMatrixInverse=new Y,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ci),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Sa),this.boundingBox.expandByPoint(Sa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ni),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Sa),this.boundingSphere.expandByPoint(Sa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ca.copy(this.boundingSphere),Ca.applyMatrix4(r),e.ray.intersectsSphere(Ca)!==!1&&(wa.copy(r).invert(),Ta.copy(e.ray).applyMatrix4(wa),(this.boundingBox===null||Ta.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,Ta)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new sr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():G(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;va.fromBufferAttribute(r.attributes.skinIndex,e),ya.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(_a.copy(t),t.set(0,0,0,0)):(_a.set(t.x,t.y,t.z,1),t.set(0,0,0)),_a.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=ya.getComponent(e);if(r!==0){let i=va.getComponent(e);xa.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(ba.copy(_a).applyMatrix4(xa),r)}}return t.isVector4&&(t.w=_a.w),t.applyMatrix4(this.bindMatrixInverse)}},Da=class extends Rr{constructor(){super(),this.isBone=!0,this.type=`Bone`}},Oa=class extends or{constructor(e=null,t=1,n=1,r,i,a,o,s,c=U,l=U,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ka=new Y,Aa=new Y,ja=class e{constructor(e=[],t=[]){this.uuid=vn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){G(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new Y)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new Y;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:Aa;ka.multiplyMatrices(i,t[r]),ka.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Oa(t,e,e,Ye,W);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(G(`Skeleton: No bone found with UUID:`,r),i=new Da),this.bones.push(i),this.boneInverses.push(new Y().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Ma=class extends Ei{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Na=new Y,Pa=new Y,Fa=[],Ia=new ci,La=new Y,Ra=new Z,za=new Ni,Ba=class extends Z{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ma(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,La)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ci),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Na),Ia.copy(e.boundingBox).applyMatrix4(Na),this.boundingBox.union(Ia)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Na),za.copy(e.boundingSphere).applyMatrix4(Na),this.boundingSphere.union(za)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ra.geometry=this.geometry,Ra.material=this.material,Ra.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),za.copy(this.boundingSphere),za.applyMatrix4(n),e.ray.intersectsSphere(za)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Na),Pa.multiplyMatrices(n,Na),Ra.matrixWorld=Pa,Ra.raycast(e,Fa);for(let e=0,n=Fa.length;e<n;e++){let n=Fa[e];n.instanceId=i,n.object=this,t.push(n)}Fa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ma(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Oa(new Float32Array(r*this.count),r,this.count,Qe,W));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Va=new Ni,Ha=new q(.5,.5),Ua=new J,Wa=class{constructor(e=new Yi,t=new Yi,n=new Yi,r=new Yi,i=new Yi,a=new Yi){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=tn,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Va.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Va.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Va)}intersectsSprite(e){return Va.center.set(0,0,0),Va.radius=.7071067811865476+Ha.distanceTo(e.center),Va.applyMatrix4(e.matrixWorld),this.intersectsSphere(Va)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ua.x=r.normal.x>0?e.max.x:e.min.x,Ua.y=r.normal.y>0?e.max.y:e.min.y,Ua.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ua)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ga=new Y,Ka=class e{constructor(){this.coordinateSystem=tn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Ga.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Wa),n[e].setFromProjectionMatrix(Ga,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Wa),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},qa=class extends Zi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new X(16777215),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ja=new J,Ya=new J,Xa=new Y,Za=new na,Qa=new Ni,$a=new J,eo=new J,to=class extends Rr{constructor(e=new Vi,t=new qa){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Ja.fromBufferAttribute(t,e-1),Ya.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Ja.distanceTo(Ya);e.setAttribute(`lineDistance`,new ki(n,1))}else G(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qa.copy(n.boundingSphere),Qa.applyMatrix4(r),Qa.radius+=i,e.ray.intersectsSphere(Qa)===!1)return;Xa.copy(r).invert(),Za.copy(e.ray).applyMatrix4(Xa);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=no(this,e,Za,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=no(this,e,Za,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=no(this,e,Za,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=no(this,e,Za,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function no(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Ja.fromBufferAttribute(s,i),Ya.fromBufferAttribute(s,a),n.distanceSqToSegment(Ja,Ya,$a,eo)>r)return;$a.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo($a);if(!(c<t.near||c>t.far))return{distance:c,point:eo.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var ro=new J,io=new J,ao=class extends to{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)ro.fromBufferAttribute(t,e),io.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+ro.distanceTo(io);e.setAttribute(`lineDistance`,new ki(n,1))}else G(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},oo=class extends to{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},so=class extends Zi{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new X(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},co=new Y,lo=new na,uo=new Ni,fo=new J,po=class extends Rr{constructor(e=new Vi,t=new so){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),uo.copy(n.boundingSphere),uo.applyMatrix4(r),uo.radius+=i,e.ray.intersectsSphere(uo)===!1)return;co.copy(r).invert(),lo.copy(e.ray).applyMatrix4(co);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);fo.fromBufferAttribute(l,n),mo(fo,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)fo.fromBufferAttribute(l,a),mo(fo,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function mo(e,t,n,r,i,a,o){let s=lo.distanceSqToPoint(e);if(s<n){let n=new J;lo.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ho=class extends or{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=U,this.minFilter=U,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new nr(Object.assign({},e.image)),this}},go=class extends or{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_o=class extends or{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},vo=class extends or{constructor(e,t,n=Be,r,i,a,o=U,s=U,c,l=Xe,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},yo=class extends vo{constructor(e,t=Be,n=301,r,i,a=U,o=U,s,c=Xe){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},bo=class extends or{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xo=class e extends Vi{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ki(c,3)),this.setAttribute(`normal`,new ki(l,3)),this.setAttribute(`uv`,new ki(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new J;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},So=class e extends Vi{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new J,l=new q;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new ki(a,3)),this.setAttribute(`normal`,new ki(o,3)),this.setAttribute(`uv`,new ki(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Co=class e extends Vi{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new ki(u,3)),this.setAttribute(`normal`,new ki(d,3)),this.setAttribute(`uv`,new ki(f,2));function _(){let a=new J,_=new J,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new q,m=new J,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wo=class e extends Vi{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ki(p,3)),this.setAttribute(`normal`,new ki(m,3)),this.setAttribute(`uv`,new ki(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},To=class e extends Vi{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new J,p=new q;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new ki(s,3)),this.setAttribute(`normal`,new ki(c,3)),this.setAttribute(`uv`,new ki(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};function Eo(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Oo(i))i.isRenderTargetTexture?(G(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Oo(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Do(e){let t={};for(let n=0;n<e.length;n++){let r=Eo(e[n]);for(let e in r)t[e]=r[e]}return t}function Oo(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ko(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Ao(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Xn.workingColorSpace}var jo={clone:Eo,merge:Do},Mo=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,No=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Po=class extends Zi{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mo,this.fragmentShader=No,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Eo(e.uniforms),this.uniformsGroups=ko(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new X().setHex(r.value);break;case`v2`:this.uniforms[n].value=new q().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new J().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new sr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Gn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Y().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Fo=class extends Po{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Io=class extends Zi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new X(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new X(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Lo=class extends Io{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new q(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return yn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new X(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new X(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new X(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return un(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){un(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Ro=class extends Zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=qt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},zo=class extends Zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Bo(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Vo(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function Ho(e){function t(t,n){return e[t]-e[n]}let n=e.length,r=Array(n);for(let e=0;e!==n;++e)r[e]=e;return r.sort(t),r}function Uo(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function Wo(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do o=a[r],o!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do o=a[r],o!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do o=a[r],o!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var Go=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Ko=class extends Go{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ut,endingEnd:Ut}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Wt:i=e,o=2*t-n;break;case Gt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Wt:a=e,s=2*n-t;break;case Gt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},qo=class extends Go{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Jo=class extends Go{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Yo=class extends Go{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Qo(n,t,g,y,r);i[p]=Xo(x,o,_,b,m)}return i}};function Xo(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Zo(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Qo(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Xo(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Zo(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var $o=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Bo(t,this.TimeBufferType),this.values=Bo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Bo(e.times,Array),values:Bo(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Vo(e.settings)&&(n.settings={inTangents:Bo(e.settings.inTangents,Array),outTangents:Bo(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Yo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case zt:t=this.InterpolantFactoryMethodDiscrete;break;case Bt:t=this.InterpolantFactoryMethodLinear;break;case Vt:t=this.InterpolantFactoryMethodSmooth;break;case Ht:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return G(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zt;case this.InterpolantFactoryMethodLinear:return Bt;case this.InterpolantFactoryMethodSmooth:return Vt;case this.InterpolantFactoryMethodBezier:return Ht}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Vo(this.settings)&&(es(this.settings.inTangents,e),es(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Vo(this.settings)&&(ts(this.settings.inTangents,e),ts(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(K(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(K(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){K(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){K(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&rn(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){K(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Vt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Vo(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function es(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ts(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}$o.prototype.ValueTypeName=``,$o.prototype.TimeBufferType=Float32Array,$o.prototype.ValueBufferType=Float32Array,$o.prototype.DefaultInterpolation=Bt;var ns=class extends $o{constructor(e,t,n){super(e,t,n)}};ns.prototype.ValueTypeName=`bool`,ns.prototype.ValueBufferType=Array,ns.prototype.DefaultInterpolation=zt,ns.prototype.InterpolantFactoryMethodLinear=void 0,ns.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends $o{constructor(e,t,n,r){super(e,t,n,r)}};rs.prototype.ValueTypeName=`color`;var is=class extends $o{constructor(e,t,n,r){super(e,t,n,r)}};is.prototype.ValueTypeName=`number`;var as=class extends Go{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Hn.slerpFlat(i,0,a,c-o,a,c,s);return i}},os=class extends $o{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new as(this.times,this.values,this.getValueSize(),e)}};os.prototype.ValueTypeName=`quaternion`,os.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends $o{constructor(e,t,n){super(e,t,n)}};ss.prototype.ValueTypeName=`string`,ss.prototype.ValueBufferType=Array,ss.prototype.DefaultInterpolation=zt,ss.prototype.InterpolantFactoryMethodLinear=void 0,ss.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends $o{constructor(e,t,n,r){super(e,t,n,r)}};cs.prototype.ValueTypeName=`vector`;var ls=class{constructor(e=``,t=-1,n=[],r=Kt){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=vn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(ds(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push($o.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=Ho(o);o=Uo(o,1,c),s=Uo(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new is(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function us(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return is;case`vector`:case`vector2`:case`vector3`:case`vector4`:return cs;case`color`:return rs;case`quaternion`:return os;case`bool`:case`boolean`:return ns;case`string`:return ss}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function ds(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=us(e.type);if(e.times===void 0){let t=[],n=[];Wo(e.keys,t,n,`value`),e.times=t,e.values=n}let n;return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),Vo(e.settings)&&(n.settings={inTangents:Bo(e.settings.inTangents,Float32Array),outTangents:Bo(e.settings.outTangents,Float32Array)}),n}var fs={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(ps(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!ps(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function ps(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var ms=class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},hs=new ms,gs=class{constructor(e){this.manager=e===void 0?hs:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};gs.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var _s={},vs=class extends Error{constructor(e,t){super(e),this.response=t}},ys=class extends gs{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=fs.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(_s[e]!==void 0){_s[e].push({onLoad:t,onProgress:n,onError:r});return}_s[e]=[],_s[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&G(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=_s[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new vs(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{fs.add(`file:${e}`,t);let n=_s[e];delete _s[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=_s[e];if(n===void 0)throw this.manager.itemError(e),t;delete _s[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},bs=new WeakMap,xs=class extends gs{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=fs.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=bs.get(a);e===void 0&&(e=[],bs.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=an(`img`);function s(){l(),t&&t(this);let n=bs.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}bs.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),fs.remove(`image:${e}`);let n=bs.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}bs.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),fs.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},Ss=class extends gs{constructor(e){super(e)}load(e,t,n,r){let i=new or,a=new xs(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},Cs=class extends Rr{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new X(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ws=new Y,Ts=new J,Es=new J,Ds=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new q(512,512),this.mapType=Fe,this.map=null,this.mapPass=null,this.matrix=new Y,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wa,this._frameExtents=new q(1,1),this._viewportCount=1,this._viewports=[new sr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ts.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ts),Es.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Es),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){ws.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ws,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ws)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Os=new J,ks=new Hn,As=new J,js=class extends Rr{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Y,this.projectionMatrix=new Y,this.projectionMatrixInverse=new Y,this.coordinateSystem=tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Os,ks,As),As.x===1&&As.y===1&&As.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Os,ks,As.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Os,ks,As),As.x===1&&As.y===1&&As.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Os,ks,As.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ms=new J,Ns=new q,Ps=new q,Fs=class extends js{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_n*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(gn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _n*2*Math.atan(Math.tan(gn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ms.x,Ms.y).multiplyScalar(-e/Ms.z),Ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ms.x,Ms.y).multiplyScalar(-e/Ms.z)}getViewSize(e,t){return this.getViewBounds(e,Ns,Ps),t.subVectors(Ps,Ns)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(gn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Is=class extends Ds{constructor(){super(new Fs(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=_n*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ls=class extends Cs{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(Rr.DEFAULT_UP),this.updateMatrix(),this.target=new Rr,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new Is}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Rs=class extends Ds{constructor(){super(new Fs(90,1,.5,500)),this.isPointLightShadow=!0}},zs=class extends Cs{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Rs}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Bs=class extends js{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Vs=class extends Ds{constructor(){super(new Bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hs=class extends Cs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Rr.DEFAULT_UP),this.updateMatrix(),this.target=new Rr,this.shadow=new Vs}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Us=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ws=class extends Vi{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Gs=new WeakMap,Ks=class extends gs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&G(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&G(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=fs.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{Gs.has(a)===!0?(r&&r(Gs.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return fs.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),Gs.set(s,t),fs.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});fs.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},qs=-90,Js=1,Ys=class extends Rr{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Fs(qs,Js,e,t);r.layers=this.layers,this.add(r);let i=new Fs(qs,Js,e,t);i.layers=this.layers,this.add(i);let a=new Fs(qs,Js,e,t);a.layers=this.layers,this.add(a);let o=new Fs(qs,Js,e,t);o.layers=this.layers,this.add(o);let s=new Fs(qs,Js,e,t);s.layers=this.layers,this.add(s);let c=new Fs(qs,Js,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Xs=class extends Fs{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Zs=`\\[\\]\\.:\\/`,Qs=RegExp(`[\\[\\]\\.:\\/]`,`g`),$s=`[^\\[\\]\\.:\\/]`,ec=`[^`+Zs.replace(`\\.`,``)+`]`,tc=`((?:WC+[\\/:])*)`.replace(`WC`,$s),nc=`(WCOD+)?`.replace(`WCOD`,ec),rc=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,$s),ic=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,$s),ac=RegExp(`^`+tc+nc+rc+ic+`$`),oc=[`material`,`materials`,`bones`,`map`],sc=class{constructor(e,t,n){let r=n||cc.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},cc=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Qs,``)}static parseTrackName(e){let t=ac.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);oc.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){G(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){K(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){K(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){K(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){K(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){K(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){K(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){K(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;K(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){K(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){K(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};cc.Composite=sc,cc.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},cc.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},cc.prototype.GetterByBindingType=[cc.prototype._getValue_direct,cc.prototype._getValue_array,cc.prototype._getValue_arrayElement,cc.prototype._getValue_toArray],cc.prototype.SetterByBindingTypeAndVersioning=[[cc.prototype._setValue_direct,cc.prototype._setValue_direct_setNeedsUpdate,cc.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[cc.prototype._setValue_array,cc.prototype._setValue_array_setNeedsUpdate,cc.prototype._setValue_array_setMatrixWorldNeedsUpdate],[cc.prototype._setValue_arrayElement,cc.prototype._setValue_arrayElement_setNeedsUpdate,cc.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[cc.prototype._setValue_fromArray,cc.prototype._setValue_fromArray_setNeedsUpdate,cc.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lc=new Y,uc=class{constructor(e,t,n=0,r=1/0){this.ray=new na(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Sr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):K(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return lc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lc),this}intersectObject(e,t=!0,n=[]){return fc(e,this,n,t),n.sort(dc),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)fc(e[r],this,n,t);return n.sort(dc),n}};function dc(e,t){return e.distance-t.distance}function fc(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)fc(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function pc(e,t,n,r){let i=mc(r);switch(n){case qe:return e*t;case Qe:return e*t/i.components*i.byteLength;case $e:return e*t/i.components*i.byteLength;case et:return e*t*2/i.components*i.byteLength;case tt:return e*t*2/i.components*i.byteLength;case Je:return e*t*3/i.components*i.byteLength;case Ye:return e*t*4/i.components*i.byteLength;case nt:return e*t*4/i.components*i.byteLength;case rt:case it:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case at:case ot:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ct:case ut:return Math.max(e,16)*Math.max(t,8)/4;case st:case lt:return Math.max(e,8)*Math.max(t,8)/2;case dt:case ft:case mt:case ht:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case pt:case gt:case _t:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case vt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case yt:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case bt:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case xt:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case St:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Ct:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case wt:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Tt:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Et:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Dt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ot:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case kt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case At:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case jt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Mt:case Nt:case Pt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ft:case It:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Lt:case Rt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function mc(e){switch(e){case Fe:case Ie:return{byteLength:1,components:1};case Re:case Le:case Ve:return{byteLength:2,components:1};case He:case Ue:return{byteLength:2,components:4};case Be:case ze:case W:return{byteLength:4,components:1};case Ge:case Ke:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?G(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function hc(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function gc(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var _c={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},Q={common:{diffuse:{value:new X(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gn},alphaMap:{value:null},alphaMapTransform:{value:new Gn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gn}},envmap:{envMap:{value:null},envMapRotation:{value:new Gn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gn},normalScale:{value:new q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new X(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new X(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gn},alphaTest:{value:0},uvTransform:{value:new Gn}},sprite:{diffuse:{value:new X(16777215)},opacity:{value:1},center:{value:new q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gn},alphaMap:{value:null},alphaMapTransform:{value:new Gn},alphaTest:{value:0}}},vc={basic:{uniforms:Do([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:_c.meshbasic_vert,fragmentShader:_c.meshbasic_frag},lambert:{uniforms:Do([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new X(0)},envMapIntensity:{value:1}}]),vertexShader:_c.meshlambert_vert,fragmentShader:_c.meshlambert_frag},phong:{uniforms:Do([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new X(0)},specular:{value:new X(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_c.meshphong_vert,fragmentShader:_c.meshphong_frag},standard:{uniforms:Do([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new X(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_c.meshphysical_vert,fragmentShader:_c.meshphysical_frag},toon:{uniforms:Do([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new X(0)}}]),vertexShader:_c.meshtoon_vert,fragmentShader:_c.meshtoon_frag},matcap:{uniforms:Do([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:_c.meshmatcap_vert,fragmentShader:_c.meshmatcap_frag},points:{uniforms:Do([Q.points,Q.fog]),vertexShader:_c.points_vert,fragmentShader:_c.points_frag},dashed:{uniforms:Do([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_c.linedashed_vert,fragmentShader:_c.linedashed_frag},depth:{uniforms:Do([Q.common,Q.displacementmap]),vertexShader:_c.depth_vert,fragmentShader:_c.depth_frag},normal:{uniforms:Do([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:_c.meshnormal_vert,fragmentShader:_c.meshnormal_frag},sprite:{uniforms:Do([Q.sprite,Q.fog]),vertexShader:_c.sprite_vert,fragmentShader:_c.sprite_frag},background:{uniforms:{uvTransform:{value:new Gn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_c.background_vert,fragmentShader:_c.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gn}},vertexShader:_c.backgroundCube_vert,fragmentShader:_c.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_c.cube_vert,fragmentShader:_c.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_c.equirect_vert,fragmentShader:_c.equirect_frag},distance:{uniforms:Do([Q.common,Q.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_c.distance_vert,fragmentShader:_c.distance_frag},shadow:{uniforms:Do([Q.lights,Q.fog,{color:{value:new X(0)},opacity:{value:1}}]),vertexShader:_c.shadow_vert,fragmentShader:_c.shadow_frag}};vc.physical={uniforms:Do([vc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gn},clearcoatNormalScale:{value:new q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Gn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gn},sheen:{value:0},sheenColor:{value:new X(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gn},transmissionSamplerSize:{value:new q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gn},attenuationDistance:{value:0},attenuationColor:{value:new X(0)},specularColor:{value:new X(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gn},anisotropyVector:{value:new q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gn}}]),vertexShader:_c.meshphysical_vert,fragmentShader:_c.meshphysical_frag};var yc={r:0,b:0,g:0},bc=new Y,xc=new Gn;xc.set(-1,0,0,0,1,0,0,0,1);function Sc(e,t,n,r,i,a){let o=new X(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Z(new xo(1,1,1),new Po({name:`BackgroundCubeMaterial`,uniforms:Eo(vc.backgroundCube.uniforms),vertexShader:vc.backgroundCube.vertexShader,fragmentShader:vc.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(bc.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(xc),l.material.toneMapped=Xn.getTransfer(i.colorSpace)!==Zt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Z(new wo(2,2),new Po({name:`BackgroundMaterial`,uniforms:Eo(vc.background.uniforms),vertexShader:vc.background.vertexShader,fragmentShader:vc.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Xn.getTransfer(i.colorSpace)!==Zt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(yc,Ao(e)),n.buffers.color.setClear(yc.r,yc.g,yc.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Cc(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function wc(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function Tc(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(G(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&G(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&G(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Ec(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Yi,s=new Gn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Dc=class extends lr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new go(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new xo(5,5,5),i=new Po({name:`CubemapFromEquirect`,uniforms:Eo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Z(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Me),new Ys(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Oc=256,kc=3,Ac=20,jc=256,Mc=16,Nc=3,Pc=new J,Fc=new X,Ic=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ys(1,10,null),this._boxMesh=new Z(new xo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Pc}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Fc));let h=new Ys(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Oc,In(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Oc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Lc(e,!1,!1),n=Math.log2(e)-kc;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Lc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=zc(),this._integrationMaterial=Bc());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Mc);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Nc)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(jc*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Vc());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Lc(e,t,n){return new Dc(e,{minFilter:Pe,generateMipmaps:t,type:Ve,colorSpace:Yt,depthBuffer:n})}function Rc(e,t,n){return new Po({name:e,uniforms:t,vertexShader:_c.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function zc(){return Rc(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jc}u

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
	`)}function Bc(){return Rc(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Mc}},`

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
	`)}function Vc(){return Rc(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ac}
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
	`)}function Hc(){return Rc(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Uc(){return Rc(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Wc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new Dc(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Ic(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Ic(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Gc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&un(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Kc(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Oi:Di)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function qc(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Jc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:K(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Yc(e,t,n){let r=new WeakMap,i=new sr;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ur(h,p,m,u);g.type=W,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new q(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Xc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Zc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Qc(e,t,n,r,i,a){let o=new lr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Vi;u.setAttribute(`position`,new ki([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ki([0,2,0,0,2,0],2));let d=new Fo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Z(u,d),p=new Bs(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new lr(t,n,{type:Ve,depthBuffer:!1,stencilBuffer:!1}),c=new lr(t,n,{type:Ve,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new vo(t,n),a===!0&&(l.format=Ze,l.type=We)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Xn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Zc[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var $c=new or,el=new vo(1,1),tl=new yo(1),nl=new ur,rl=new dr,il=new go,al=[],ol=[],sl=new Float32Array(16),cl=new Float32Array(9),ll=new Float32Array(4);function ul(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=al[i];if(a===void 0&&(a=new Float32Array(i),al[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function dl(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function fl(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function pl(e,t){let n=ol[t];n===void 0&&(n=new Int32Array(t),ol[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function ml(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function hl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(dl(n,t))return;e.uniform2fv(this.addr,t),fl(n,t)}}function gl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(dl(n,t))return;e.uniform3fv(this.addr,t),fl(n,t)}}function _l(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(dl(n,t))return;e.uniform4fv(this.addr,t),fl(n,t)}}function vl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(dl(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),fl(n,t)}else{if(dl(n,r))return;ll.set(r),e.uniformMatrix2fv(this.addr,!1,ll),fl(n,r)}}function yl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(dl(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),fl(n,t)}else{if(dl(n,r))return;cl.set(r),e.uniformMatrix3fv(this.addr,!1,cl),fl(n,r)}}function bl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(dl(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),fl(n,t)}else{if(dl(n,r))return;sl.set(r),e.uniformMatrix4fv(this.addr,!1,sl),fl(n,r)}}function xl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Sl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(dl(n,t))return;e.uniform2iv(this.addr,t),fl(n,t)}}function Cl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(dl(n,t))return;e.uniform3iv(this.addr,t),fl(n,t)}}function wl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(dl(n,t))return;e.uniform4iv(this.addr,t),fl(n,t)}}function Tl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function El(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(dl(n,t))return;e.uniform2uiv(this.addr,t),fl(n,t)}}function Dl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(dl(n,t))return;e.uniform3uiv(this.addr,t),fl(n,t)}}function Ol(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(dl(n,t))return;e.uniform4uiv(this.addr,t),fl(n,t)}}function kl(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Al(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?kl(el):$c,n.setTexture2D(t||a,i)}function jl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||rl,i)}function Ml(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?kl(tl):il,n.setTextureCube(t||a,i)}function Nl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||nl,i)}function Pl(e){switch(e){case 5126:return ml;case 35664:return hl;case 35665:return gl;case 35666:return _l;case 35674:return vl;case 35675:return yl;case 35676:return bl;case 5124:case 35670:return xl;case 35667:case 35671:return Sl;case 35668:case 35672:return Cl;case 35669:case 35673:return wl;case 5125:return Tl;case 36294:return El;case 36295:return Dl;case 36296:return Ol;case 35678:case 36198:case 36298:case 36306:case 35682:return Al;case 35679:case 36299:case 36307:return jl;case 35680:case 36300:case 36308:case 36293:return Ml;case 36289:case 36303:case 36311:case 36292:return Nl}}function Fl(e,t){e.uniform1fv(this.addr,t)}function Il(e,t){let n=ul(t,this.size,2);e.uniform2fv(this.addr,n)}function Ll(e,t){let n=ul(t,this.size,3);e.uniform3fv(this.addr,n)}function Rl(e,t){let n=ul(t,this.size,4);e.uniform4fv(this.addr,n)}function zl(e,t){let n=ul(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Bl(e,t){let n=ul(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Vl(e,t){let n=ul(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Hl(e,t){e.uniform1iv(this.addr,t)}function Ul(e,t){e.uniform2iv(this.addr,t)}function Wl(e,t){e.uniform3iv(this.addr,t)}function Gl(e,t){e.uniform4iv(this.addr,t)}function Kl(e,t){e.uniform1uiv(this.addr,t)}function ql(e,t){e.uniform2uiv(this.addr,t)}function Jl(e,t){e.uniform3uiv(this.addr,t)}function Yl(e,t){e.uniform4uiv(this.addr,t)}function Xl(e,t,n){let r=this.cache,i=t.length,a=pl(n,i);dl(r,a)||(e.uniform1iv(this.addr,a),fl(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?kl(el):$c;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Zl(e,t,n){let r=this.cache,i=t.length,a=pl(n,i);dl(r,a)||(e.uniform1iv(this.addr,a),fl(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||rl,a[e])}function Ql(e,t,n){let r=this.cache,i=t.length,a=pl(n,i);dl(r,a)||(e.uniform1iv(this.addr,a),fl(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?kl(tl):il;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function $l(e,t,n){let r=this.cache,i=t.length,a=pl(n,i);dl(r,a)||(e.uniform1iv(this.addr,a),fl(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||nl,a[e])}function eu(e){switch(e){case 5126:return Fl;case 35664:return Il;case 35665:return Ll;case 35666:return Rl;case 35674:return zl;case 35675:return Bl;case 35676:return Vl;case 5124:case 35670:return Hl;case 35667:case 35671:return Ul;case 35668:case 35672:return Wl;case 35669:case 35673:return Gl;case 5125:return Kl;case 36294:return ql;case 36295:return Jl;case 36296:return Yl;case 35678:case 36198:case 36298:case 36306:case 35682:return Xl;case 35679:case 36299:case 36307:return Zl;case 35680:case 36300:case 36308:case 36293:return Ql;case 36289:case 36303:case 36311:case 36292:return $l}}var tu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Pl(t.type)}},nu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=eu(t.type)}},ru=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},iu=/(\w+)(\])?(\[|\.)?/g;function au(e,t){e.seq.push(t),e.map[t.id]=t}function ou(e,t,n){let r=e.name,i=r.length;for(iu.lastIndex=0;;){let a=iu.exec(r),o=iu.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){au(n,l===void 0?new tu(s,e,t):new nu(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ru(s),au(n,e)),n=e}}}var su=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ou(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function cu(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var lu=37297,uu=0;function du(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var fu=new Gn;function pu(e){Xn._getMatrix(fu,Xn.workingColorSpace,e);let t=`mat3( ${fu.elements.map(e=>e.toFixed(4))} )`;switch(Xn.getTransfer(e)){case Xt:return[t,`LinearTransferOETF`];case Zt:return[t,`sRGBTransferOETF`];default:return G(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function mu(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+du(e.getShaderSource(t),r)}return i}function hu(e,t){let n=pu(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var gu={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function _u(e,t){let n=gu[t];return n===void 0?(G(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var vu=new J;function yu(){return Xn.getLuminanceCoefficients(vu),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${vu.x.toFixed(4)}, ${vu.y.toFixed(4)}, ${vu.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function bu(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Cu).join(`
`)}function xu(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Su(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Cu(e){return e!==``}function wu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Tu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Eu=/^[ \t]*#include +<([\w\d./]+)>/gm;function Du(e){return e.replace(Eu,Ou)}function Ou(e,t){let n=_c[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Du(n)}var ku=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Au(e){return e.replace(ku,ju)}function ju(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Mu(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Nu={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Pu(e){return Nu[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Fu={302:`ENVMAP_MODE_REFRACTION`};function Iu(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Fu[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Lu={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Ru(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Lu[e.combine]||`ENVMAP_BLENDING_NONE`}function zu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Pu(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Iu(n),d=Ru(n),f=bu(n),p=xu(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Cu).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Cu).join(`
`),g.length>0&&(g+=`
`)):(h=[Mu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Cu).join(`
`),g=[Mu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:_c.tonemapping_pars_fragment,n.toneMapping===0?``:_u(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,_c.colorspace_pars_fragment,hu(`linearToOutputTexel`,n.outputColorSpace),yu(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Cu).join(`
`)),o=Du(o),o=wu(o,n),o=Tu(o,n),s=Du(s),s=wu(s,n),s=Tu(s,n),o=Au(o),s=Au(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=cu(i,i.VERTEX_SHADER,v),x=cu(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=mu(i,b,`vertex`),n=mu(i,x,`fragment`);K(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):G(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new su(i,m),w=Su(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,lu)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=uu++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Bu=0,Vu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Hu(e),t.set(e,n)),n}},Hu=class{constructor(e){this.id=Bu++,this.code=e,this.usedTimes=0}};function Uu(e){return e===1030||e===37490||e===36285}function Wu(e,t,n,r,i,a){let o=new Sr,s=new Vu,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&G(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=vc[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,ee=!!i.matcap,te=!!b,F=te&&b.isPMREMTexture===!0,ne=!!i.aoMap,re=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,ae=!!i.normalMap,oe=!!i.displacementMap,I=!!i.emissiveMap,se=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,L=i.diffuseRoughness>0,de=i.dispersion>0,R=i.retroreflectivity>0,fe=i.iridescence>0,pe=i.sheen>0,me=i.transmission>0,he=le&&!!i.anisotropyMap,ge=ue&&!!i.clearcoatMap,_e=ue&&!!i.clearcoatNormalMap,ve=ue&&!!i.clearcoatRoughnessMap,ye=L&&!!i.diffuseRoughnessMap,z=fe&&!!i.iridescenceMap,be=fe&&!!i.iridescenceThicknessMap,xe=pe&&!!i.sheenColorMap,Se=pe&&!!i.sheenRoughnessMap,B=!!i.specularMap,Ce=!!i.specularColorMap,V=!!i.specularIntensityMap,H=me&&!!i.transmissionMap,we=me&&!!i.thicknessMap,Te=!!i.gradientMap,Ee=!!i.alphaMap,De=i.alphaTest>0,Oe=!!i.alphaHash,ke=!!i.extensions,U=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(U=e.toneMapping);let Ae=F?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,je={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Xn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:ee,envMap:te,envMapMode:te&&b.mapping,envMapPMREM:F,envMapMaxLod:F?Ae.length-1:null,envMapSize:F?Ae[0].width:null,aoMap:ne,lightMap:re,bumpMap:ie,normalMap:ae,displacementMap:oe,emissiveMap:I,normalMapObjectSpace:ae&&i.normalMapType===1,normalMapTangentSpace:ae&&i.normalMapType===0,packedNormalMap:ae&&i.normalMapType===0&&Uu(i.normalMap.format),metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:he,clearcoat:ue,clearcoatMap:ge,clearcoatNormalMap:_e,clearcoatRoughnessMap:ve,diffuseRoughness:L,diffuseRoughnessMap:ye,dispersion:de,retroreflection:R,iridescence:fe,iridescenceMap:z,iridescenceThicknessMap:be,sheen:pe,sheenColorMap:xe,sheenRoughnessMap:Se,specularMap:B,specularColorMap:Ce,specularIntensityMap:V,transmission:me,transmissionMap:H,thicknessMap:we,gradientMap:Te,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ee,alphaTest:De,alphaHash:Oe,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:re&&p(i.lightMap.channel),bumpMapUv:ie&&p(i.bumpMap.channel),normalMapUv:ae&&p(i.normalMap.channel),displacementMapUv:oe&&p(i.displacementMap.channel),emissiveMapUv:I&&p(i.emissiveMap.channel),metalnessMapUv:se&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:he&&p(i.anisotropyMap.channel),clearcoatMapUv:ge&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:_e&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:z&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:be&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Se&&p(i.sheenRoughnessMap.channel),specularMapUv:B&&p(i.specularMap.channel),specularColorMapUv:Ce&&p(i.specularColorMap.channel),specularIntensityMapUv:V&&p(i.specularIntensityMap.channel),transmissionMapUv:H&&p(i.transmissionMap.channel),thicknessMapUv:we&&p(i.thicknessMap.channel),alphaMapUv:Ee&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ae||le),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||Ee),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ae===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:U,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&Xn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:I&&i.emissiveMap.isVideoTexture===!0&&Xn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ke&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ke&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return je.vertexUv1s=c.has(1),je.vertexUv2s=c.has(2),je.vertexUv3s=c.has(3),c.clear(),je}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=vc[t];n=jo.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new zu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Gu(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Ku(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function qu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ju(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Ku),r.length>1&&r.sort(t||qu),i.length>1&&i.sort(t||qu)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Yu(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Ju,e.set(t,[i])):n>=r.length?(i=new Ju,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Xu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new J,color:new X};break;case`SpotLight`:n={position:new J,direction:new J,color:new X,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new J,color:new X,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new J,skyColor:new X,groundColor:new X};break;case`RectAreaLight`:n={color:new X,position:new J,halfWidth:new J,halfHeight:new J}}return e[t.id]=n,n}}}function Zu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Qu=0;function $u(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function ed(e){let t=new Xu,n=Zu(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new J);let i=new J,a=new Y,o=new Y;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort($u);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Qu++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function td(e){let t=new ed(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function nd(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new td(e),t.set(n,[a])):r>=i.length?(a=new td(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var rd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,id=`uniform sampler2D shadow_pass;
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
}`,ad=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],od=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],sd=new Y,cd=new J,ld=new J;function ud(e,t,n){let r=new Wa,i=new q,a=new q,o=new sr,s=new Ro,c=new zo,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Po({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new q},radius:{value:4}},vertexShader:rd,fragmentShader:id}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Vi;m.setAttribute(`position`,new Ei(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Z(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(G(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){G(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){G(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new lr(i.x,i.y,{format:et,type:Ve,minFilter:Me,magFilter:Me,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new vo(i.x,i.y,W),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=Xe,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=U,d.map.depthTexture.magFilter=U}else l.isPointLight?(d.map=new Dc(i.x),d.map.depthTexture=new yo(i.x,Be)):(d.map=new lr(i.x,i.y),d.map.depthTexture=new vo(i.x,i.y,Be)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=Xe,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=Me,d.map.depthTexture.magFilter=Me):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=U,d.map.depthTexture.magFilter=U);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&4294967294?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),cd.setFromMatrixPosition(l.matrixWorld),e.position.copy(cd),ld.copy(e.position),ld.add(ad[t]),e.up.copy(od[t]),e.lookAt(ld),e.updateMatrixWorld(),n.makeTranslation(-cd.x,-cd.y,-cd.z),sd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(sd,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new lr(i.x,i.y,{format:et,type:Ve}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function dd(e,t){function n(){let t=!1,n=new sr,r=null,i=new sr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=fn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new X(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(ee)[1]),N=P>=1);let te=null,F={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new sr().fromArray(ne),ae=new sr().fromArray(re);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let I={};I[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),I[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),I[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),I[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),se(e.DEPTH_TEST),o.setFunc(3),me(!1),he(1),se(e.CULL_FACE),fe(0);function se(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ce(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function le(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function ue(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function L(t){return h!==t&&(e.useProgram(t),h=t,!0)}let de={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};de[103]=e.MIN,de[104]=e.MAX;let R={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ce(e.BLEND),g=!1);else if(g===!1&&(se(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:K(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:K(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:K(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:K(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(de[n],de[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(R[r],R[i],R[o],R[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function pe(t,n){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let r=t.side===1;n&&(r=!r),me(r),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),_e(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)}function me(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function he(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ge(t){t!==k&&(N&&e.lineWidth(t),k=t)}function _e(t,n,r){t?(se(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ce(e.POLYGON_OFFSET_FILL)}function ve(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)}function ye(t){t===void 0&&(t=e.TEXTURE0+M-1),te!==t&&(e.activeTexture(t),te=t)}function z(t,n,r){r===void 0&&(r=te===null?e.TEXTURE0+M-1:te);let i=F[r];i===void 0&&(i={type:void 0,texture:void 0},F[r]=i),(i.type!==t||i.texture!==n)&&(te!==r&&(e.activeTexture(r),te=r),e.bindTexture(t,n||I[t]),i.type=t,i.texture=n)}function be(){let t=F[te];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function xe(){try{e.compressedTexImage2D(...arguments)}catch(e){K(`WebGLState:`,e)}}function Se(){try{e.compressedTexImage3D(...arguments)}catch(e){K(`WebGLState:`,e)}}function B(){try{e.texSubImage2D(...arguments)}catch(e){K(`WebGLState:`,e)}}function Ce(){try{e.texSubImage3D(...arguments)}catch(e){K(`WebGLState:`,e)}}function V(){try{e.compressedTexSubImage2D(...arguments)}catch(e){K(`WebGLState:`,e)}}function H(){try{e.compressedTexSubImage3D(...arguments)}catch(e){K(`WebGLState:`,e)}}function we(){try{e.texStorage2D(...arguments)}catch(e){K(`WebGLState:`,e)}}function Te(){try{e.texStorage3D(...arguments)}catch(e){K(`WebGLState:`,e)}}function Ee(){try{e.texImage2D(...arguments)}catch(e){K(`WebGLState:`,e)}}function De(){try{e.texImage3D(...arguments)}catch(e){K(`WebGLState:`,e)}}function Oe(t){return d[t]===void 0?e.getParameter(t):d[t]}function ke(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function U(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))}function Ae(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))}function je(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Me(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Ne(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},te=null,F={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new X(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:se,disable:ce,bindFramebuffer:le,drawBuffers:ue,useProgram:L,setBlending:fe,setMaterial:pe,setFlipSided:me,setCullFace:he,setLineWidth:ge,setPolygonOffset:_e,setScissorTest:ve,activeTexture:ye,bindTexture:z,unbindTexture:be,compressedTexImage2D:xe,compressedTexImage3D:Se,texImage2D:Ee,texImage3D:De,pixelStorei:ke,getParameter:Oe,updateUBOMapping:je,uniformBlockBinding:Me,texStorage2D:we,texStorage3D:Te,texSubImage2D:B,texSubImage3D:Ce,compressedTexSubImage2D:V,compressedTexSubImage3D:H,scissor:U,viewport:Ae,reset:Ne}}function fd(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new q,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):an(`canvas`)}function v(e,t,n){let r=1,i=we(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),G(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&G(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];G(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||G(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Xt:Xn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,G(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),M(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),P(e)}function j(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}function M(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&N(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function N(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function P(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let ee=0;function te(){ee=0}function F(){return ee}function ne(e){ee=e}function re(){let e=ee;return e>=i.maxTextures&&G(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ee+=1,e}function ie(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ae(t,i){let a=r.get(t);if(t.isVideoTexture&&V(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)G(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)G(`WebGLRenderer: Texture marked for update but image is incomplete`);else{pe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function oe(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))}function I(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function se(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ce={[De]:e.REPEAT,[Oe]:e.CLAMP_TO_EDGE,[ke]:e.MIRRORED_REPEAT},le={[U]:e.NEAREST,[Ae]:e.NEAREST_MIPMAP_NEAREST,[je]:e.NEAREST_MIPMAP_LINEAR,[Me]:e.LINEAR,[Ne]:e.LINEAR_MIPMAP_NEAREST,[Pe]:e.LINEAR_MIPMAP_LINEAR},ue={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function L(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&G(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ce[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ce[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ce[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,le[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,le[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ue[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function de(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ie(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&N(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function R(e,t,n){return Math.floor(Math.floor(e/n)/t)}function fe(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=R(n.start,r.width,4),c=R(t.start,r.width,4);n.start<=i+1&&a===c&&R(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function pe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=de(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Xn.getPrimaries(Xn.workingColorSpace),r=o.colorSpace===``?null:Xn.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=H(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);L(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===Ze,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&fe(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=pc(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else G(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?G(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=pc(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=we(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=we(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function me(t,o,s){if(o.image.length!==6)return;let c=de(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Xn.getPrimaries(Xn.workingColorSpace),r=o.colorSpace===``?null:Xn.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=H(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);L(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===Ze,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?G(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=we(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function he(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,B(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ce(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,B(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,B(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);Ce(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,B(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,B(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _e(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?se(i.depthTexture,0):ae(i.depthTexture,0);let u=c.__webglTexture,d=B(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ve(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)_e(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?_e(i.__webglFramebuffer[0],t,0):_e(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ge(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ge(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function ye(t,n,i){let a=r.get(t);n!==void 0&&he(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ve(t)}function z(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Ce(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=B(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ge(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),L(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)he(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else he(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),L(c,a),he(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),L(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)he(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else he(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ve(t)}function be(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}}let xe=[];function Se(t){if(t.samples>0){if(Ce(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(xe.length=0,xe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&xe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,xe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function B(e){return Math.min(i.maxSamples,e.samples)}function Ce(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function V(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function H(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Xn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&G(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):K(`WebGLTextures: Unsupported texture color space:`,n)),t}function we(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=re,this.resetTextureUnits=te,this.getTextureUnits=F,this.setTextureUnits=ne,this.setTexture2D=ae,this.setTexture2DArray=oe,this.setTexture3D=I,this.setTextureCube=se,this.rebindTextures=ye,this.setupRenderTarget=z,this.updateRenderTargetMipmap=be,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=he,this.useMultisampledRTT=Ce,this.dispose=j}function pd(e,t){function n(n,r=``){let i,a=Xn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var md=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hd=`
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

}`,gd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new bo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Po({vertexShader:md,fragmentShader:hd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Z(new wo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_d=class extends pn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new gd,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new q,C=null,w=null,T=new Fs;T.viewport=new sr;let E=new Fs;E.viewport=new sr;let D=[T,E],O=new Xs,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Vr,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Vr,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Vr,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&G(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&G(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?Ze:Xe,a=_.stencil?We:Be);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new lr(d.textureWidth,d.textureHeight,{format:Ye,type:Fe,depthTexture:new vo(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new lr(f.framebufferWidth,f.framebufferHeight,{format:Ye,type:Fe,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ne.setContext(r),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ee(e,O,i)};function ee(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=_n*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let te=null;function F(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new Fs,o.layers.enable(n),o.viewport=new sr,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new bo,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}te&&te(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let ne=new hc;ne.setAnimationLoop(F),this.setAnimationLoop=function(e){te=e},this.dispose=function(){}}},vd=new Y,yd=new Gn;yd.set(-1,0,0,0,1,0,0,0,1);function bd(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Ao(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(vd.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(yd),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function xd(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?G(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):G(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Sd=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Cd=null;function wd(){return Cd===null&&(Cd=new Oa(Sd,16,16,et,Ve),Cd.name=`DFG_LUT`,Cd.minFilter=Me,Cd.magFilter=Me,Cd.wrapS=Oe,Cd.wrapT=Oe,Cd.generateMipmaps=!1,Cd.needsUpdate=!0),Cd}var Td=class{constructor(e={}){let{canvas:t=on(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Fe}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([nt,tt,$e]),g=new Set([Fe,Be,Re,We,He,Ue]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=Jt;let j=0,M=0,N=null,P=-1,ee=null,te=new sr,F=new sr,ne=null,re=new X(0),ie=0,ae=t.width,oe=t.height,I=1,se=null,ce=null,le=new sr(0,0,ae,oe),ue=new sr(0,0,ae,oe),L=!1,de=new Wa,R=new Ka,fe=!1,pe=!1,me=new Y,he=new J,ge=new sr,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function ye(){return N===null?I:1}let z=n;function be(e,n){return t.getContext(e,n)}let xe,Se,B,Ce,V,H,we,Te,Ee,De,Oe,ke,U,Ae,je,Me,Ne,Ie,Le,ze,W,Ge,Ke;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,Ye,!1),t.addEventListener(`webglcontextrestored`,Xe,!1),t.addEventListener(`webglcontextcreationerror`,Ze,!1),z===null){let t=`webgl2`;if(z=be(t,e),z===null)throw be(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}qe()}catch(e){throw t.removeEventListener(`webglcontextlost`,Ye,!1),t.removeEventListener(`webglcontextrestored`,Xe,!1),t.removeEventListener(`webglcontextcreationerror`,Ze,!1),K(`WebGLRenderer: `+e.message),e}function qe(){xe=new Gc(z),xe.init(),W=new pd(z,xe),Se=new Tc(z,xe,e,W),B=new dd(z,xe),Se.reversedDepthBuffer&&d&&B.buffers.depth.setReversed(!0),O=z.createFramebuffer(),k=z.createFramebuffer(),A=z.createFramebuffer(),Ce=new Jc(z),V=new Gu,H=new fd(z,xe,B,V,Se,W,Ce),we=new Wc(T),Te=new gc(z),Ge=new Cc(z,Te),Ee=new Kc(z,Te,Ce,Ge),De=new Xc(z,Ee,Te,Ge,Ce),Ie=new Yc(z,Se,H),je=new Ec(V),Oe=new Wu(T,we,xe,Se,Ge,je),ke=new bd(T,V),U=new Yu,Ae=new nd(xe),Ne=new Sc(T,we,B,De,p,s),Me=new ud(T,De,Se),Ke=new xd(z,Ce,Se,B),Le=new wc(z,xe,Ce),ze=new qc(z,xe,Ce),Ce.programs=Oe.programs,T.capabilities=Se,T.extensions=xe,T.properties=V,T.renderLists=U,T.shadowMap=Me,T.state=B,T.info=Ce}m!==1009&&(w=new Qc(m,t.width,t.height,o,r,i));let Je=new _d(T,z);this.xr=Je,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let e=xe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=xe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(e){e!==void 0&&(I=e,this.setSize(ae,oe,!1))},this.getSize=function(e){return e.set(ae,oe)},this.setSize=function(e,n,r=!0){Je.isPresenting?G(`WebGLRenderer: Can't change size while VR device is presenting.`):(ae=e,oe=n,t.width=Math.floor(e*I),t.height=Math.floor(n*I),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ae*I,oe*I).floor()},this.setDrawingBufferSize=function(e,n,r){ae=e,oe=n,I=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)K(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){G(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(te)},this.getViewport=function(e){return e.copy(le)},this.setViewport=function(e,t,n,r){e.isVector4?le.set(e.x,e.y,e.z,e.w):le.set(e,t,n,r),B.viewport(te.copy(le).multiplyScalar(ye()).round())},this.getScissor=function(e){return e.copy(ue)},this.setScissor=function(e,t,n,r){e.isVector4?ue.set(e.x,e.y,e.z,e.w):ue.set(e,t,n,r),B.scissor(F.copy(ue).multiplyScalar(ye()).round())},this.getScissorTest=function(){return L},this.setScissorTest=function(e){B.setScissorTest(L=e)},this.setOpaqueSort=function(e){se=e},this.setTransparentSort=function(e){ce=e},this.getClearColor=function(e){return e.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=Ne.getClearColor(),r=Ne.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,z.clearBufferuiv(z.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,z.clearBufferiv(z.COLOR,0,v))}else r|=z.COLOR_BUFFER_BIT}t&&(r|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&z.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Ye,!1),t.removeEventListener(`webglcontextrestored`,Xe,!1),t.removeEventListener(`webglcontextcreationerror`,Ze,!1),Ne.dispose(),U.dispose(),Ae.dispose(),H.dispose(),V.dispose(),we.dispose(),De.dispose(),Ee.dispose(),Ge.dispose(),Ke.dispose(),Oe.dispose(),Je.dispose(),Je.removeEventListener(`sessionstart`,st),Je.removeEventListener(`sessionend`,ct),lt.stop()};function Ye(e){e.preventDefault(),cn(`WebGLRenderer: Context Lost.`),E=!0}function Xe(){cn(`WebGLRenderer: Context Restored.`),E=!1;let e=Ce.autoReset,t=Me.enabled,n=Me.autoUpdate,r=Me.needsUpdate,i=Me.type;qe(),Ce.autoReset=e,Me.enabled=t,Me.autoUpdate=n,Me.needsUpdate=r,Me.type=i}function Ze(e){K(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Qe(e){let t=e.target;t.removeEventListener(`dispose`,Qe),et(t)}function et(e){rt(e),V.remove(e)}function rt(e){let t=V.get(e).programs;t!==void 0&&(t.forEach(function(e){Oe.releaseProgram(e)}),e.isShaderMaterial&&Oe.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=_e);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=bt(e,t,n,r,i);B.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ee.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ge.setup(i,r,s,n,c);let h,g=Le;if(c!==null&&(h=Te.get(c),g=ze,g.setIndex(h)),i.isMesh)r.wireframe===!0?(B.setLineWidth(r.wireframeLinewidth*ye()),g.setMode(z.LINES)):g.setMode(z.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),B.setLineWidth(e*ye()),i.isLineSegments?g.setMode(z.LINES):i.isLineLoop?g.setMode(z.LINE_LOOP):g.setMode(z.LINE_STRIP)}else i.isPoints?g.setMode(z.POINTS):i.isSprite&&g.setMode(z.TRIANGLES);if(i.isBatchedMesh){if(xe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Te.get(c).bytesPerElement:1,o=V.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(z,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function it(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),fe===!0&&je.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,gt(e,t,r),e.side=0,e.needsUpdate=!0,gt(e,t,r),e.side=2):gt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Ae.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),pe=this.localClippingEnabled,fe=je.init(this.clippingPlanes,pe),fe===!0&&je.setGlobalState(this.clippingPlanes,t),D!==null&&Me.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];it(o,n,t,e),r.add(o)}else it(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=V.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}xe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let at=null;function ot(e){at&&at(e)}function st(){lt.stop()}function ct(){lt.start()}let lt=new hc;lt.setAnimationLoop(ot),typeof self<`u`&&lt.setContext(self),this.setAnimationLoop=function(e){at=e,Je.setAnimationLoop(e),e===null?lt.stop():lt.start()},Je.addEventListener(`sessionstart`,st),Je.addEventListener(`sessionend`,ct),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){K(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=Je.enabled===!0&&Je.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Je.enabled===!0&&Je.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Je.cameraAutoUpdate===!0&&Je.updateCamera(t),t=Je.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=Ae.get(e,C.length),x.init(t),x.state.textureUnits=H.getTextureUnits(),C.push(x),me.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?R.setFromArrayCamera(t):de.setFromProjectionMatrix(me,tn,t.reversedDepth),pe=this.localClippingEnabled,fe=je.init(this.clippingPlanes,pe),b=U.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,Je.enabled===!0&&Je.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&ut(e,t,-1/0,T.sortObjects)}ut(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(se,ce),ve=Je.enabled===!1||Je.isPresenting===!1||Je.hasDepthSensing()===!1,ve&&Ne.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),fe===!0&&je.beginShadows();let i=x.state.shadowsArray;if(Me.render(i,e,t),fe===!0&&je.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];ft(n,r,e,a)}ve&&Ne.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];dt(b,e,n,n.viewport)}}else r.length>0&&ft(n,r,e,t),ve&&Ne.render(e),dt(b,e,t)}N!==null&&M===0&&(H.updateMultisampleRenderTarget(N),H.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),Ge.resetDefaultState(),P=-1,ee=null,C.pop(),C.length>0?(x=C[C.length-1],H.setTextureUnits(x.state.textureUnits),fe===!0&&je.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function ut(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?R:de;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ge.setFromMatrixPosition(e.matrixWorld).applyMatrix4(me);let i=De.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ge.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?R:de;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=De.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ge.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ge.copy(e.boundingSphere.center)),ge.applyMatrix4(e.matrixWorld).applyMatrix4(me)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ge.z,s,t)}}else a.visible&&b.push(e,i,a,n,ge.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ut(i[e],t,n,r)}function dt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),fe===!0&&je.setGlobalState(T.clippingPlanes,n),r&&B.viewport(te.copy(r)),i.length>0&&pt(i,t,n),a.length>0&&pt(a,t,n),o.length>0&&pt(o,t,n),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function ft(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=xe.has(`EXT_color_buffer_half_float`)||xe.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new lr(1,1,{generateMipmaps:!0,type:e?Ve:Fe,minFilter:Pe,samples:Math.max(4,Se.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Xn.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||te;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(re),ie=T.getClearAlpha(),ie<1&&T.setClearColor(16777215,.5),T.clear(),ve&&Ne.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),fe===!0&&je.setGlobalState(T.clippingPlanes,r),pt(e,n,r),H.updateMultisampleRenderTarget(a),H.updateRenderTargetMipmap(a),xe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,mt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(H.updateMultisampleRenderTarget(a),H.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(re,ie),d!==void 0&&(r.viewport=d),T.toneMapping=u}function pt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&mt(o,t,n,s,l,c)}}function mt(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function ht(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function gt(e,t,n){t.isScene!==!0&&(t=_e);let r=V.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Oe.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Oe.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=we.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Qe),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return yt(e,s),d}else s.uniforms=Oe.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Oe.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=je.uniform),yt(e,s),r.needsLights=St(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ht(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function _t(e,t,n,r,i){let a=V.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=gt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function vt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=su.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function yt(e,t){let n=V.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function bt(e,t,n,r,i){t.isScene!==!0&&(t=_e),H.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Xn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=we.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=V.get(r),b=x.state.lights;if(fe===!0&&(pe===!0||e!==ee)){let t=e===ee&&r.id===P;je.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==je.numPlanes||v.numIntersection!==je.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===ht(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?_t(r,t,i,s,h):gt(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(B.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==P&&(P=r.id,O=!0),E||ee!==e){B.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(z,`projectionMatrix`,e.projectionMatrix),A.setValue(z,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(z,he.setFromMatrixPosition(e.matrixWorld)),Se.logarithmicDepthBuffer&&A.setValue(z,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(z,`isOrthographic`,e.isOrthographicCamera===!0),ee!==e&&(ee=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(z,`sunShadowMap`,b.state.sunShadowMap,H),b.state.directionalShadowMap.length>0&&A.setValue(z,`directionalShadowMap`,b.state.directionalShadowMap,H),b.state.spotShadowMap.length>0&&A.setValue(z,`spotShadowMap`,b.state.spotShadowMap,H),b.state.pointShadowMap.length>0&&A.setValue(z,`pointShadowMap`,b.state.pointShadowMap,H)),i.isSkinnedMesh){A.setOptional(z,i,`bindMatrix`),A.setOptional(z,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(z,`boneTexture`,e.boneTexture,H))}i.isBatchedMesh&&(A.setOptional(z,i,`batchingTexture`),A.setValue(z,`batchingTexture`,i._matricesTexture,H),A.setOptional(z,i,`batchingIdTexture`),A.setValue(z,`batchingIdTexture`,i._indirectTexture,H),A.setOptional(z,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(z,`batchingColorTexture`,i._colorsTexture,H));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&Ie.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(z,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=wd()),O){if(A.setValue(z,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&xt(j,k),a&&r.fog===!0&&ke.refreshFogUniforms(j,a),ke.refreshMaterialUniforms(j,r,I,oe,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}su.upload(z,vt(v),j,H)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(su.upload(z,vt(v),j,H),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(z,`center`,i.center),A.setValue(z,`modelViewMatrix`,i.modelViewMatrix),A.setValue(z,`normalMatrix`,i.normalMatrix),A.setValue(z,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Ke.update(n,w),Ke.bind(n,w)}}return w}function xt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function St(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=V.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),V.get(e.texture).__webglTexture=t,V.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=V.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=V.get(e);if(o.__useDefaultFramebuffer!==void 0){B.bindFramebuffer(z.FRAMEBUFFER,o.__webglFramebuffer),te.copy(e.viewport),F.copy(e.scissor),ne=e.scissorTest,B.viewport(te),B.scissor(F),B.setScissorTest(ne),P=-1;return}if(o.__webglFramebuffer===void 0)H.setupRenderTarget(e);else if(o.__hasExternalTextures)H.rebindTextures(e,V.get(e.texture).__webglTexture,V.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&V.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);H.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=V.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&H.useMultisampledRTT(e)===!1?V.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,te.copy(e.viewport),F.copy(e.scissor),ne=e.scissorTest}else te.copy(le).multiplyScalar(I).floor(),F.copy(ue).multiplyScalar(I).floor(),ne=L;if(n!==0&&(r=O),B.bindFramebuffer(z.FRAMEBUFFER,r)&&B.drawBuffers(e,r),B.viewport(te),B.scissor(F),B.setScissorTest(ne),i){let r=V.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=V.get(e.textures[t]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=V.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,t.__webglTexture,n)}P=-1};function Ct(e){let t=V.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Se.textureFormatReadable(e.format),t.__typeReadable=Se.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){K(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){B.bindFramebuffer(z.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let u=Ct(o);if(u.__formatReadable===!1){K(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){K(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&z.readPixels(t,n,r,i,W.convert(c),W.convert(l),a)}finally{let e=N===null?null:V.get(N).__webglFramebuffer;B.bindFramebuffer(z.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){B.bindFramebuffer(z.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let d=Ct(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,f),z.bufferData(z.PIXEL_PACK_BUFFER,a.byteLength,z.STREAM_READ),z.readPixels(t,n,r,i,W.convert(l),W.convert(u),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let p=N===null?null:V.get(N).__webglFramebuffer;B.bindFramebuffer(z.FRAMEBUFFER,p);let m=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await dn(z,m,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,f),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,a),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(f),z.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;H.setTexture2D(e,0),z.copyTexSubImage2D(z.TEXTURE_2D,n,0,0,o,s,i,a),B.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=W.convert(t.format),_=W.convert(t.type),v;t.isData3DTexture?(H.setTexture3D(t,0),v=z.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(H.setTexture2DArray(t,0),v=z.TEXTURE_2D_ARRAY):(H.setTexture2D(t,0),v=z.TEXTURE_2D),B.activeTexture(z.TEXTURE0),B.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,t.flipY),B.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),B.pixelStorei(z.UNPACK_ALIGNMENT,t.unpackAlignment);let y=B.getParameter(z.UNPACK_ROW_LENGTH),b=B.getParameter(z.UNPACK_IMAGE_HEIGHT),x=B.getParameter(z.UNPACK_SKIP_PIXELS),S=B.getParameter(z.UNPACK_SKIP_ROWS),C=B.getParameter(z.UNPACK_SKIP_IMAGES);B.pixelStorei(z.UNPACK_ROW_LENGTH,h.width),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,h.height),B.pixelStorei(z.UNPACK_SKIP_PIXELS,l),B.pixelStorei(z.UNPACK_SKIP_ROWS,u),B.pixelStorei(z.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=V.get(e),r=V.get(t),h=V.get(n.__renderTarget),g=V.get(r.__renderTarget);B.bindFramebuffer(z.READ_FRAMEBUFFER,h.__webglFramebuffer),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,V.get(e).__webglTexture,i,d+n),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,V.get(t).__webglTexture,a,m+n)),z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.DEPTH_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||V.has(e)){let n=V.get(e),r=V.get(t);B.bindFramebuffer(z.READ_FRAMEBUFFER,k),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,n.__webglTexture,i),T?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,r.__webglTexture,a),i===0?T?z.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):z.copyTexSubImage2D(v,a,f,p,l,u,o,s):z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.COLOR_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?z.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h);B.pixelStorei(z.UNPACK_ROW_LENGTH,y),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,b),B.pixelStorei(z.UNPACK_SKIP_PIXELS,x),B.pixelStorei(z.UNPACK_SKIP_ROWS,S),B.pixelStorei(z.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&z.generateMipmap(v),B.unbindTexture()},this.initRenderTarget=function(e){V.get(e).__webglFramebuffer===void 0&&H.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?H.setTextureCube(e,0):e.isData3DTexture?H.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?H.setTexture2DArray(e,0):H.setTexture2D(e,0),B.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,B.reset(),Ge.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Xn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xn._getUnpackColorSpace()}},Ed=43,Dd=(e,t,n=0)=>Math.max(n,e/Math.max(t,Ed)),Od={spout:.62,v0:.6,r0:.0042,g:9.81,head:.003,tail:.012,fall:.12,last:.12,lastV0:.25},kd=(e,t=Od.v0)=>(Math.sqrt(t*t+2*Od.g*e)-t)/Od.g,Ad=(e,t=Od.v0)=>t*e+.5*Od.g*e*e,jd=e=>t((e-D[0])/(D[1]-D[0]));function Md(e,n){let r=Od.spout-n,i=Ad(t(e/Od.fall)*kd(r+Od.head)),a=Ad(t((e-1+Od.last)/Od.last)*kd(r+Od.head,Od.lastV0),Od.lastV0);return{drop:r,head:i,tail:a,on:e>0&&i-a>5e-4,landed:i>=r}}var Nd={crawl:.0022,most:.4,blend:24,lead:.18,trail:.13,into:{leaving:.6,coming:.6},leans:.88,even:{blend:24,share:.6,start:20,land:24}},Pd=(e,t=1)=>{if(e<=0)return 0;if(e>=1)return 1;let n=t===1?e:e**t;return n*n*n*(n*(6*n-15)+10)},Fd=(e,t=1)=>{let n=0,r=1;for(let i=0;i<40;i++){let i=(n+r)/2;Pd(i,t)<e?n=i:r=i}return(n+r)/2},Id=e=>e*e*e-e*e*e*e/2,Ld=(e,t)=>t>0?t*Id(Math.min(1,e/t))+Math.max(0,e-t):Math.max(0,e);function Rd(e,t,n=Nd){let r=t=>{let r=e[t],i=t=>e[t+1].arrive-e[t].leave,a=r.leave-r.arrive;if(t>0&&e[t-1].even&&r.even){let e=Math.min(n.even.blend,n.even.share*Math.min(i(t-1),i(t)));return[r.arrive-e/2,e]}if(r.even){let e=Math.min(n.even.start,n.into.leaving*a);return[r.leave-e,e+Math.min(n.even.start,i(t)/2)]}let o=Math.min(n.even.land,i(t-1)/2);return[r.arrive-o,o+Math.min(n.even.land,n.into.coming*a)]};return e.slice(0,-1).map(({arrive:i,leave:a,steady:o=1,even:s},c)=>{let l=e[c+1],u=l.arrive,d=a-i,f=u-a,p=(e[c+2]?.arrive??1/0)-u,m=l.steady===0?0:Math.min(n.blend,p),h=Math.max(t[c],1e-4),g=Ld(d,n.blend),_=Ld(u-i,n.blend)+m/2,v=Math.min(n.crawl/h,g>0?n.most*o/(h*g):1/0,.98/_),y=Fd(Math.min(.45,n.lead*o/h),n.leans),b=1-Fd(1-Math.min(.45,n.trail*(l.steady??1)/h),n.leans),x=f/(1-y-b),S=Math.min(y*x,n.into.leaving*d),C=l.leave-l.arrive,w=Math.min(b*(S+f)/(1-b),n.into.coming*(C>0?C:p),p),T=a-Math.min(S,y*(f+w)/(1-y)),E=u+w;if(s){let[e,t]=r(c),[o,s]=r(c+1),l=d>0?v:0;return{from:i,leave:a,to:u,rate:l,blend:n.blend,settles:m,slow:l*_,swells:e,sinks:o+s,ends:Math.max(u+m,o+s),leans:n.leans,even:{up:e,rise:t,down:o,fall:s}}}return{from:i,leave:a,to:u,rate:v,blend:n.blend,settles:m,slow:v*_,swells:T,sinks:E,ends:Math.max(u+m,E),leans:n.leans}})}var zd=(e,n)=>e.swells+(e.sinks-e.swells)*Fd(t(n),e.leans);function Bd(e,t){if(t<=Math.min(e.from,e.swells))return 0;if(t>=e.ends)return 1;let n=t<=e.to?Ld(Math.max(0,t-e.from),e.blend):Ld(e.to-e.from,e.blend)+(e.settles>0?Math.min(t-e.to,e.settles)-e.settles*Id(Math.min(1,(t-e.to)/e.settles)):0),r=e.even,i=r?(Ld(Math.max(0,t-r.up),r.rise)-Ld(Math.max(0,t-r.down),r.fall))/(r.down-r.up+(r.fall-r.rise)/2):Pd((t-e.swells)/(e.sinks-e.swells),e.leans);return Math.min(1,e.rate*n+(1-e.slow)*i)}var Vd=e=>e*e*e*(e*(6*e-15)+10),Hd=e=>{let n=t(e);return .15*(1-(1-n)*(1-n))+.85*Vd(n**1.6)},Ud=(e,t,n)=>-(2*Math.PI+n)*Hd(e)+n*t;function Wd(e,t,n){let r=0;for(;r<e.length-1&&t>=Math.min(e[r+1].arrive,n?.[r+1]?.even?.up??1/0);)r++;return r}var Gd=[{id:`inter-display-900`,family:`Inter Display`,style:`normal`,weight:900,variations:{},url:`/_glyphs/inter-display-900.55c2c8cb67.bin`},{id:`inter-display-800`,family:`Inter Display`,style:`normal`,weight:800,variations:{},url:`/_glyphs/inter-display-800.37b99d2b35.bin`},{id:`inter-display-600`,family:`Inter Display`,style:`normal`,weight:600,variations:{},url:`/_glyphs/inter-display-600.5f73db5967.bin`},{id:`inter-display-500`,family:`Inter Display`,style:`normal`,weight:500,variations:{},url:`/_glyphs/inter-display-500.575251d76c.bin`},{id:`azeret-mono-400`,family:`Azeret Mono`,style:`normal`,weight:400,variations:{},url:`/_glyphs/azeret-mono-400.2c62791665.bin`},{id:`kaisei-tokumin-400`,family:`Kaisei Tokumin`,style:`normal`,weight:400,variations:{},url:`/_glyphs/kaisei-tokumin-400.0f40ff5ae6.bin`}],Kd=class{camera;distance=1;fwd=new J;right=new J;up=new J;a=new J;b=new J;ray=new J;constructor(e){this.camera=e}at(e,t,n){let r=this.camera;return this.ray.set(e/window.innerWidth*2-1,-(t/window.innerHeight)*2+1,.5).unproject(r).sub(r.position).normalize(),n.copy(r.position).addScaledVector(this.ray,this.distance/this.ray.dot(this.fwd))}sync(e,t){let n=this.camera;n.getWorldDirection(this.fwd),this.right.set(1,0,0).applyQuaternion(n.quaternion),this.up.set(0,1,0).applyQuaternion(n.quaternion),this.at(t.left,t.top,this.a),this.at(t.right,t.bottom,this.b),e.position.addVectors(this.a,this.b).multiplyScalar(.5),e.quaternion.copy(n.quaternion),this.b.sub(this.a),e.scale.set(this.b.dot(this.right),-this.b.dot(this.up),1)}},qd={WEIGHT_GAMMA:.8,WEIGHT_PPEM_FROM:12,WEIGHT_PPEM_TO:24,PAD_PX:1},Jd=2048,Yd=826690631,Xd=new Map,Zd=new Map,Qd=null;function $d(e){let t=Zd.get(e);return t||(t=ef(e).then(t=>(Xd.set(e,t),t)),Zd.set(e,t)),t}async function ef(e){let t=await fetch(e);if(!t.ok||!t.body)throw Error(`glyphs: ${e} → ${t.status}`);let n=await new Response(t.body.pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer(),r=new DataView(n);if(r.getUint32(0,!0)!==Yd)throw Error(`glyphs: ${e} is not a glyph file`);let i=r.getUint32(4,!0),a=JSON.parse(new TextDecoder().decode(new Uint8Array(n,8,i)));if(a.textureWidth!==Jd)throw Error(`glyphs: ${e} has texture width ${a.textureWidth}`);let o=8+Math.ceil(i/4)*4,s=Jd*4;return{header:a,curves:new Int16Array(n,o+a.curves.offset,a.curves.rows*s),bands:new Uint16Array(n,o+a.bands.offset,a.bands.rows*s),glyphs:new Int32Array(n,o+a.glyphs.offset,a.glyphs.rows*s)}}function tf(){if(Qd)return Qd;let e=Gd.map(e=>{let t=Xd.get(e.url);if(!t)throw Error(`glyphs: face ${e.id} used before it was preloaded`);return t}),t=e=>Math.max(1,Math.ceil(e/Jd)),n=t=>e.reduce((e,n)=>e+t(n),0),r=n(e=>e.header.curves.texels),i=n(e=>e.header.bands.texels),a=n(e=>e.header.glyphCount),o=new Int16Array(t(r)*Jd*4),s=new Uint16Array(t(i)*Jd*4),c=new Int32Array(t(a*2)*Jd*4),l=[],u=0,d=0,f=0;return e.forEach((e,t)=>{let n=e.header;o.set(e.curves.subarray(0,n.curves.texels*4),u*4),s.set(e.bands.subarray(0,n.bands.texels*4),d*4);for(let e=0;e<n.bandHeaders;e++){let t=(d+e)*4,n=s[t]+s[t+1]*65536+d;s[t]=n&65535,s[t+1]=n>>>16}c.set(e.glyphs.subarray(0,n.glyphCount*8),f*8);for(let e=0;e<n.glyphCount;e++){let t=(f+e)*8+4;c[t]+=d,c[t+2]+=u}let r=Gd[t],i=new Map;for(let e=0;e<n.cmap.length;e+=2)i.set(n.cmap[e],n.cmap[e+1]);let a=new Map;for(let[e,t]of Object.entries(n.features)){let n=new Map;for(let e=0;e<t.length;e+=2)n.set(t[e],t[e+1]);a.set(e,n)}l.push({...r,upm:n.upm,glyphBase:f,glyphCount:n.glyphCount,cmap:i,features:a}),u+=n.curves.texels,d+=n.bands.texels,f+=n.glyphCount}),Qd={faces:l,table:c,uniforms:{uGlyphCurves:{value:nf(o,`RGBA16I`,Le)},uGlyphBands:{value:nf(s,`RGBA16UI`,Re)},uGlyphTable:{value:nf(c,`RGBA32I`,ze)},uGlyphWeight:{value:new J(qd.WEIGHT_GAMMA,qd.WEIGHT_PPEM_FROM,qd.WEIGHT_PPEM_TO)}}},Qd}function nf(e,t,n){let r=new Oa(e,Jd,e.length/4/Jd,nt,n);return r.internalFormat=t,r.minFilter=U,r.magFilter=U,r.generateMipmaps=!1,r.needsUpdate=!0,r}function rf(e){return e.split(`,`)[0].trim().replace(/^["']|["']$/g,``)}function af(e){let{faces:t}=tf(),n=rf(e.fontFamily),r=/italic|oblique/.test(e.fontStyle)?`italic`:`normal`,i=parseFloat(e.fontWeight)||400,a=null;for(let e of t)e.family===n&&e.style===r&&(!a||Math.abs(e.weight-i)<Math.abs(a.weight-i))&&(a=e);return a?(a.weight!==i&&(`${a.id}${i}`,`${n}${i}${a.weight}`),a):(`${n}${r}`,`${n}${r}`,null)}function of(e){let t=[];if(e.fontFeatureSettings&&e.fontFeatureSettings!==`normal`)for(let n of e.fontFeatureSettings.matchAll(/["'](\w{4})["']\s*(on|off|\d+)?/g))n[2]!==`off`&&n[2]!==`0`&&t.push(n[1]);return e.fontVariantNumeric.includes(`slashed-zero`)&&t.push(`zero`),t}function sf(e,t,n=[]){let r=e.cmap.get(t);if(r===void 0)return-1;for(let t of n){let n=e.features.get(t)?.get(r);n!==void 0&&(r=n)}return e.glyphBase+r}function cf(e){return tf().table[e*8+5]>0}var lf=[`font-family`,`font-style`,`font-weight`,`font-size`,`font-stretch`,`font-variation-settings`],uf=new Map;function df(e){let t=lf.map(t=>e.getPropertyValue(t)).join(`|`),n=uf.get(t);if(n)return n;let r=document.createElement(`div`);for(let t of lf)r.style.setProperty(t,e.getPropertyValue(t));Object.assign(r.style,{position:`absolute`,left:`0`,top:`0`,whiteSpace:`nowrap`,lineHeight:`normal`,visibility:`hidden`,pointerEvents:`none`}),r.textContent=`H`;let i=document.createElement(`span`);i.style.cssText=`display:inline-block;width:0;height:0;vertical-align:baseline`,r.appendChild(i),document.body.appendChild(r);let a=document.createRange();a.setStart(r.firstChild,0),a.setEnd(r.firstChild,1);let o=a.getBoundingClientRect();return n={ascent:i.getBoundingClientRect().top-o.top,height:o.height},r.remove(),uf.set(t,n),n}function ff(e,t){let n=1;for(let r=e;r&&r!==t;r=r.parentElement){let e=getComputedStyle(r).transform;if(!e||e===`none`)continue;let t=new DOMMatrix(e),i=Math.hypot(t.c,t.d);Number.isFinite(i)&&i>0&&(n*=i)}return n}var pf=new X;function mf(e){pf.setStyle(e);let t=e.match(/rgba\([^,]+,[^,]+,[^,]+,\s*([\d.]+)\s*\)/);return[pf.r,pf.g,pf.b,t?parseFloat(t[1]):1]}function hf(e,t){return t===`uppercase`?e.toUpperCase():t===`lowercase`?e.toLowerCase():t===`capitalize`?e.replace(/(^|\s)(\S)/g,(e,t,n)=>t+n.toUpperCase()):e}function gf(e,t){let n=e.getBoundingClientRect(),r=[],i=document.createRange(),a=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let o=a.nextNode();o;o=a.nextNode()){let a=o.parentElement;if(!a||!o.data.trim()||a.closest(`svg`)||t&&a.closest(t))continue;let s=getComputedStyle(a),c=af(s);if(!c)continue;let l=ff(a,e),u=parseFloat(s.fontSize)*l,{ascent:d}=df(s),f=of(s),p=mf(s.color),m=hf(o.data,s.textTransform),h=m.length===o.data.length;for(let e=0;e<o.data.length;){let t=o.data.codePointAt(e),a=t>65535?2:1,s=String.fromCodePoint(t),g=e;if(e+=a,/\s/.test(s))continue;let _=h?m.codePointAt(g):t,v=sf(c,_,f);if(v<0){`${c.id}${_}`;continue}if(!cf(v))continue;i.setStart(o,g),i.setEnd(o,g+a);let y=i.getClientRects()[0];if(!y||y.width===0&&y.height===0)continue;let b=y.top+d*l;r.push({glyph:v,x:y.left-n.left,y:b-n.top,size:u,color:p,node:o})}}return{glyphs:r,rect:n}}var _f=`uniform highp isampler2D uGlyphCurves;
uniform highp usampler2D uGlyphBands;
uniform highp isampler2D uGlyphTable;

uniform vec3 uGlyphWeight;

ivec2 glyphTexel(int i) {
  return ivec2(i & 2047, i >> 11);
}

void glyphRecord(int glyph, out vec4 bbox, out ivec4 rec) {
  bbox = vec4(texelFetch(uGlyphTable, glyphTexel(glyph * 2), 0));
  rec = texelFetch(uGlyphTable, glyphTexel(glyph * 2 + 1), 0);
}

uniform vec2 uFrameSizePx;
uniform float uPadPx;

uniform float uRise;
uniform float uCount;

uniform float uLeave;

uniform float uStepPx;
uniform float uLeftPx;

attribute float aGlyph;
attribute vec2 aPos;
attribute float aSize;
attribute vec4 aColor;
attribute float aIndex;

varying vec2 vP;

varying float vY;

varying float vFade;
flat varying vec4 vBox;
flat varying ivec4 vRec;
flat varying vec4 vColor;

void main() {
  vec4 bbox;
  ivec4 rec;
  glyphRecord(int(aGlyph + 0.5), bbox, rec);
  float unitsPerPx = float(rec.w) / aSize;
  float pad = uPadPx * unitsPerPx;
  vec2 p = mix(bbox.xy - pad, bbox.zw + pad, uv);
  vec2 css = aPos + vec2(p.x, -p.y) / unitsPerPx;
  
  float lag = 0.14;
  float order = uStepPx > 0.0 ? clamp((aPos.x + uLeftPx) / uStepPx, 0.0, uCount - 1.0) : aIndex;
  float t = clamp(uRise * (1.0 + lag * (uCount - 1.0)) - lag * order, 0.0, 1.0);
  float f = 1.0 - pow(1.0 - t, 4.0);
  css.y += (1.0 - f) * uFrameSizePx.y;
  
  
  float g = clamp(uLeave * (1.0 + lag * (uCount - 1.0)) - lag * order, 0.0, 1.0);
  css.y -= pow(g, 4.0) * uFrameSizePx.y;
  vFade = 0.5 + 0.5 * cos(3.14159265 * g);
  vY = css.y;
  vec2 local = vec2(css.x / uFrameSizePx.x - 0.5, 0.5 - css.y / uFrameSizePx.y);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(local, 0.0, 1.0);
  vP = p;
  vBox = bbox;
  vRec = rec;
  vColor = aColor;
}`,vf=`uniform highp isampler2D uGlyphCurves;
uniform highp usampler2D uGlyphBands;
uniform highp isampler2D uGlyphTable;

uniform vec3 uGlyphWeight;

ivec2 glyphTexel(int i) {
  return ivec2(i & 2047, i >> 11);
}

void glyphRecord(int glyph, out vec4 bbox, out ivec4 rec) {
  bbox = vec4(texelFetch(uGlyphTable, glyphTexel(glyph * 2), 0));
  rec = texelFetch(uGlyphTable, glyphTexel(glyph * 2 + 1), 0);
}

float glyphRay(vec2 p, int header, int base, float ppu, bool vertical, bool minus) {
  uvec4 h = texelFetch(uGlyphBands, glyphTexel(header), 0);
  int list = int(h.x | (h.y << 16u));
  int count = int(h.z);
  if (minus) {
    list += (count + 3) >> 2;
    count = int(h.w);
  }
  float dir = minus ? -1.0 : 1.0;
  float cov = 0.0;
  uvec4 ids = uvec4(0u);
  for (int k = 0; k < count; k++) {
    if ((k & 3) == 0) ids = texelFetch(uGlyphBands, glyphTexel(list + (k >> 2)), 0);
    int t = base + int(ids[k & 3]);
    vec4 a = vec4(texelFetch(uGlyphCurves, glyphTexel(t), 0));
    vec2 b = vec2(texelFetch(uGlyphCurves, glyphTexel(t + 1), 0).xy);
    vec2 p1 = a.xy - p;
    vec2 p2 = a.zw - p;
    vec2 p3 = b - p;
    if (vertical) {
      p1 = p1.yx;
      p2 = p2.yx;
      p3 = p3.yx;
    }
    p1.x *= dir;
    p2.x *= dir;
    p3.x *= dir;
    
    if (max(max(p1.x, p2.x), p3.x) * ppu < -0.5) break;
    uint shift = (p1.y > 0.0 ? 2u : 0u) + (p2.y > 0.0 ? 4u : 0u) + (p3.y > 0.0 ? 8u : 0u);
    uint code = (0x2E74u >> shift) & 3u;
    if (code == 0u) continue;
    
    float qa = p1.y - 2.0 * p2.y + p3.y;
    float qb = p1.y - p2.y;
    float t1;
    float t2;
    if (abs(qa) < 0.5) {
      t1 = p1.y / (2.0 * qb);
      t2 = t1;
    } else {
      float d = sqrt(max(qb * qb - qa * p1.y, 0.0));
      t1 = (qb - d) / qa;
      t2 = (qb + d) / qa;
    }
    float ax = p1.x - 2.0 * p2.x + p3.x;
    float bx = p1.x - p2.x;
    if ((code & 1u) != 0u) cov += clamp(((ax * t1 - 2.0 * bx) * t1 + p1.x) * ppu + 0.5, 0.0, 1.0);
    if ((code & 2u) != 0u) cov -= clamp(((ax * t2 - 2.0 * bx) * t2 + p1.x) * ppu + 0.5, 0.0, 1.0);
  }
  return cov;
}

float glyphCoverage(vec2 p, vec2 ppu, vec4 bbox, ivec4 rec) {
  int n = rec.y;
  if (n == 0) return 0.0;
  vec2 size = max(bbox.zw - bbox.xy, vec2(1.0));
  int kh = clamp(int((p.y - bbox.y) / size.y * float(n)), 0, n - 1);
  int kv = clamp(int((p.x - bbox.x) / size.x * float(n)), 0, n - 1);
  
  vec2 mid = 0.5 * (bbox.xy + bbox.zw);
  float ch = glyphRay(p, rec.x + kh, rec.z, ppu.x, false, p.x < mid.x);
  float cv = glyphRay(p, rec.x + n + kv, rec.z, ppu.y, true, p.y < mid.y);
  return clamp((abs(ch) + abs(cv)) * 0.5, 0.0, 1.0);
}

vec2 glyphPixelsPerUnit(vec2 p) {
  return 1.0 / max(fwidth(p), vec2(1e-3));
}

float glyphWeight(float coverage, vec2 ppu, ivec4 rec) {
  float ppem = 0.5 * (ppu.x + ppu.y) * float(rec.w);
  float g = mix(uGlyphWeight.x, 1.0, smoothstep(uGlyphWeight.y, uGlyphWeight.z, ppem));
  return pow(coverage, g);
}

uniform float uOpacity;
uniform vec2 uFrameSizePx;

varying vec2 vP;
varying float vY;
varying float vFade;
flat varying vec4 vBox;
flat varying ivec4 vRec;
flat varying vec4 vColor;

void main() {
  float base = vColor.a * uOpacity * vFade;
  if (base < 1.0 / 255.0) discard;
  
  if (vY > uFrameSizePx.y || vY < 0.0) discard;
  vec2 ppu = glyphPixelsPerUnit(vP);
  float a = base * glyphWeight(glyphCoverage(vP, ppu, vBox, vRec), ppu, vRec);
  if (a < 1.0 / 255.0) discard;
  
  gl_FragColor = vec4(vColor.rgb, a);
  #include <colorspace_fragment>
}`,yf=()=>Promise.all(Gd.map(e=>$d(e.url))),bf=new wo(1,1),xf=class{element;mesh;plane;size=new q;letters=1;byPlace;constructor(e,t){this.element=e;let n=new Ws;n.index=bf.index,n.setAttribute(`position`,bf.getAttribute(`position`)),n.setAttribute(`uv`,bf.getAttribute(`uv`));let r=new Po({transparent:!0,depthWrite:!1,depthTest:!0,uniforms:{...tf().uniforms,uFrameSizePx:{value:this.size},uPadPx:{value:qd.PAD_PX},uOpacity:{value:1},uRise:{value:1},uLeave:{value:0},uCount:{value:1},uStepPx:{value:0},uLeftPx:{value:0}},vertexShader:_f,fragmentShader:vf});this.mesh=new Z(n,r),this.mesh.frustumCulled=!1,this.mesh.renderOrder=10,this.byPlace=e.dataset.glOrder===`place`,this.plane=new Kd(t),this.layout()}layout(){let{glyphs:e,rect:t}=gf(this.element),n=[...e],r=this.element.firstElementChild,i=this.element.querySelectorAll(`:scope > [data-text]`);if(r&&i.length){let t=r.getBoundingClientRect();for(let r of i){let i=r.getBoundingClientRect();for(let r of e)n.push({...r,x:r.x+i.left-t.left,y:r.y+i.top-t.top})}}let a=n.length,o=new Float32Array(a),s=new Float32Array(a*2),c=new Float32Array(a),l=new Float32Array(a*4),u=new Float32Array(a);n.forEach((e,t)=>{u[t]=t,o[t]=e.glyph,s[t*2]=e.x,s[t*2+1]=e.y,c[t]=e.size,l.set(e.color,t*4)});let d=this.mesh.geometry;d.setAttribute(`aGlyph`,new Ma(o,1)),d.setAttribute(`aPos`,new Ma(s,2)),d.setAttribute(`aSize`,new Ma(c,1)),d.setAttribute(`aColor`,new Ma(l,4)),d.setAttribute(`aIndex`,new Ma(u,1)),d.instanceCount=a,this.letters=Math.max(1,a),this.mesh.material.uniforms.uCount.value=this.letters,this.size.set(Math.max(1,t.width),Math.max(1,t.height))}sync(e,t,n=1,r=0){this.plane.distance=e;let i=this.element.getBoundingClientRect();this.plane.sync(this.mesh,i);let a=this.mesh.material.uniforms;this.byPlace?(a.uStepPx.value=Math.max(1,i.height*.75),a.uLeftPx.value=i.left,a.uCount.value=Math.max(1,window.innerWidth/a.uStepPx.value)):a.uCount.value=this.letters,this.mesh.material.uniforms.uOpacity.value=t,this.mesh.material.uniforms.uRise.value=n,this.mesh.material.uniforms.uLeave.value=r,this.mesh.visible=t>.002&&r<1}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}},Sf=e=>e.flatMap(e=>e.seq?Sf(e.seq):[e]),Cf=16;function wf(e){let t=e.getContext(),n=[],r=new Set,i=[t.TEXTURE_2D,t.TEXTURE_CUBE_MAP,t.TEXTURE_3D,t.TEXTURE_2D_ARRAY],a=new Set([t.SAMPLER_2D,t.SAMPLER_3D,t.SAMPLER_CUBE,t.SAMPLER_2D_ARRAY,t.SAMPLER_2D_SHADOW,t.SAMPLER_CUBE_SHADOW,t.SAMPLER_2D_ARRAY_SHADOW,t.INT_SAMPLER_2D,t.UNSIGNED_INT_SAMPLER_2D]),o=new Map([[Float32Array,t.FLOAT],[Int8Array,t.BYTE],[Uint8Array,t.UNSIGNED_BYTE],[Int16Array,t.SHORT],[Uint16Array,t.UNSIGNED_SHORT],[Int32Array,t.INT],[Uint32Array,t.UNSIGNED_INT]]),s=null,c=null,l=e=>{let n=`data`in e?e:null,r=e.array.BYTES_PER_ELEMENT,i=o.get(e.array.constructor)??t.FLOAT;return{type:i,whole:i===t.INT||i===t.UNSIGNED_INT||e.gpuType===1013,normalized:e.normalized,size:e.itemSize,bytes:r,stride:(n?n.data.stride:e.itemSize)*r,offset:(n?n.offset:0)*r,each:(n?n.data:e).meshPerAttribute??0}},u=({object:e,geometry:t},n)=>t.attributes[n]??(n===`instanceMatrix`||n===`instanceColor`?e[n]:void 0),d=({program:e,target:t,material:n,geometry:r})=>{let i=t?[[t.samples,t.depthBuffer,t.stencilBuffer,t.depthTexture?.type],t.textures.map(e=>[e.format,e.type,e.colorSpace])].join():`canvas`,a=[[n.transparent,n.premultipliedAlpha,n.colorWrite,n.alphaToCoverage],[n.blending,n.blendEquation,n.blendSrc,n.blendDst,n.blendSrcAlpha,n.blendDstAlpha]].join(),o=Object.keys(r.attributes).sort().map(e=>`${e}:${Object.values(l(r.attributes[e])).join(`.`)}`);return`${e.id}/${i}/${a}/${o}`},f=n=>{let{state:r}=e,o=n.program,d=Sf(o.getUniforms().seq),f=o.getAttributes();s||(s=t.createVertexArray(),c=t.createBuffer(),t.bindBuffer(t.ARRAY_BUFFER,c),t.bufferData(t.ARRAY_BUFFER,4096,t.STATIC_DRAW)),e.setRenderTarget(n.target);let p=n.material.side;n.material.side=n.side,r.setMaterial(n.material,!1,0),n.material.side=p,r.useProgram(o.program);for(let e=0;e<Cf;e++){t.activeTexture(t.TEXTURE0+e);for(let e of i)t.bindTexture(e,null)}let m=new Map;for(let e of d){if(!a.has(e.type)||e.cache.length)continue;let n=m.get(e.type)??m.size;m.set(e.type,n),t.uniform1iv(e.addr,new Int32Array(e.size??1).fill(n))}t.bindVertexArray(s),t.bindBuffer(t.ARRAY_BUFFER,c);for(let e=0;e<Cf;e++)t.disableVertexAttribArray(e),t.vertexAttribDivisor(e,0);let h=!1;for(let[e,{location:r,locationSize:i}]of Object.entries(f)){let a=r>=0?u(n,e):void 0;if(!a)continue;let o=l(a),s=o.size/i;for(let e=0;e<i;e++){let n=r+e,i=o.offset+s*e*o.bytes;t.enableVertexAttribArray(n),o.whole?t.vertexAttribIPointer(n,s,o.type,o.stride,i):t.vertexAttribPointer(n,s,o.type,o.normalized,o.stride,i),o.each&&(t.vertexAttribDivisor(n,o.each),h=!0)}}let{isPoints:g,isLine:_}=n.object,v=g?t.POINTS:_?t.LINES:t.TRIANGLES;h?t.drawArraysInstanced(v,0,3,1):t.drawArrays(v,0,3),t.bindVertexArray(null),e.resetState(),e.setRenderTarget(null)};return{owed:n,add(e){let t=d(e);r.has(t)||(r.add(t),n.push(e))},pay(){let e=n.slice(0,6).findIndex(e=>e.program.isReady());return e<0?!1:(f(n.splice(e,1)[0]),!0)},dispose(){n.length=0,s&&t.deleteVertexArray(s),c&&t.deleteBuffer(c)}}}var Tf=`uniform highp isampler2D uGlyphCurves;
uniform highp usampler2D uGlyphBands;
uniform highp isampler2D uGlyphTable;

uniform vec3 uGlyphWeight;

ivec2 glyphTexel(int i) {
  return ivec2(i & 2047, i >> 11);
}

void glyphRecord(int glyph, out vec4 bbox, out ivec4 rec) {
  bbox = vec4(texelFetch(uGlyphTable, glyphTexel(glyph * 2), 0));
  rec = texelFetch(uGlyphTable, glyphTexel(glyph * 2 + 1), 0);
}

uniform vec2 uFrameSizePx;
uniform float uPadPx;

attribute float aGlyph;
attribute vec2 aPos;
attribute float aSize;
attribute vec4 aColor;

varying vec2 vP;
flat varying vec4 vBox;
flat varying ivec4 vRec;
flat varying vec4 vColor;

void main() {
  vec4 bbox;
  ivec4 rec;
  glyphRecord(int(aGlyph + 0.5), bbox, rec);
  float unitsPerPx = float(rec.w) / aSize;
  float pad = uPadPx * unitsPerPx;
  vec2 p = mix(bbox.xy - pad, bbox.zw + pad, uv);
  vec2 css = aPos + vec2(p.x, -p.y) / unitsPerPx;
  gl_Position = vec4(css.x / uFrameSizePx.x * 2.0 - 1.0, 1.0 - css.y / uFrameSizePx.y * 2.0, 0.0, 1.0);
  vP = p;
  vBox = bbox;
  vRec = rec;
  vColor = aColor;
}`,Ef=`uniform highp isampler2D uGlyphCurves;
uniform highp usampler2D uGlyphBands;
uniform highp isampler2D uGlyphTable;

uniform vec3 uGlyphWeight;

ivec2 glyphTexel(int i) {
  return ivec2(i & 2047, i >> 11);
}

void glyphRecord(int glyph, out vec4 bbox, out ivec4 rec) {
  bbox = vec4(texelFetch(uGlyphTable, glyphTexel(glyph * 2), 0));
  rec = texelFetch(uGlyphTable, glyphTexel(glyph * 2 + 1), 0);
}

float glyphRay(vec2 p, int header, int base, float ppu, bool vertical, bool minus) {
  uvec4 h = texelFetch(uGlyphBands, glyphTexel(header), 0);
  int list = int(h.x | (h.y << 16u));
  int count = int(h.z);
  if (minus) {
    list += (count + 3) >> 2;
    count = int(h.w);
  }
  float dir = minus ? -1.0 : 1.0;
  float cov = 0.0;
  uvec4 ids = uvec4(0u);
  for (int k = 0; k < count; k++) {
    if ((k & 3) == 0) ids = texelFetch(uGlyphBands, glyphTexel(list + (k >> 2)), 0);
    int t = base + int(ids[k & 3]);
    vec4 a = vec4(texelFetch(uGlyphCurves, glyphTexel(t), 0));
    vec2 b = vec2(texelFetch(uGlyphCurves, glyphTexel(t + 1), 0).xy);
    vec2 p1 = a.xy - p;
    vec2 p2 = a.zw - p;
    vec2 p3 = b - p;
    if (vertical) {
      p1 = p1.yx;
      p2 = p2.yx;
      p3 = p3.yx;
    }
    p1.x *= dir;
    p2.x *= dir;
    p3.x *= dir;
    
    if (max(max(p1.x, p2.x), p3.x) * ppu < -0.5) break;
    uint shift = (p1.y > 0.0 ? 2u : 0u) + (p2.y > 0.0 ? 4u : 0u) + (p3.y > 0.0 ? 8u : 0u);
    uint code = (0x2E74u >> shift) & 3u;
    if (code == 0u) continue;
    
    float qa = p1.y - 2.0 * p2.y + p3.y;
    float qb = p1.y - p2.y;
    float t1;
    float t2;
    if (abs(qa) < 0.5) {
      t1 = p1.y / (2.0 * qb);
      t2 = t1;
    } else {
      float d = sqrt(max(qb * qb - qa * p1.y, 0.0));
      t1 = (qb - d) / qa;
      t2 = (qb + d) / qa;
    }
    float ax = p1.x - 2.0 * p2.x + p3.x;
    float bx = p1.x - p2.x;
    if ((code & 1u) != 0u) cov += clamp(((ax * t1 - 2.0 * bx) * t1 + p1.x) * ppu + 0.5, 0.0, 1.0);
    if ((code & 2u) != 0u) cov -= clamp(((ax * t2 - 2.0 * bx) * t2 + p1.x) * ppu + 0.5, 0.0, 1.0);
  }
  return cov;
}

float glyphCoverage(vec2 p, vec2 ppu, vec4 bbox, ivec4 rec) {
  int n = rec.y;
  if (n == 0) return 0.0;
  vec2 size = max(bbox.zw - bbox.xy, vec2(1.0));
  int kh = clamp(int((p.y - bbox.y) / size.y * float(n)), 0, n - 1);
  int kv = clamp(int((p.x - bbox.x) / size.x * float(n)), 0, n - 1);
  
  vec2 mid = 0.5 * (bbox.xy + bbox.zw);
  float ch = glyphRay(p, rec.x + kh, rec.z, ppu.x, false, p.x < mid.x);
  float cv = glyphRay(p, rec.x + n + kv, rec.z, ppu.y, true, p.y < mid.y);
  return clamp((abs(ch) + abs(cv)) * 0.5, 0.0, 1.0);
}

vec2 glyphPixelsPerUnit(vec2 p) {
  return 1.0 / max(fwidth(p), vec2(1e-3));
}

float glyphWeight(float coverage, vec2 ppu, ivec4 rec) {
  float ppem = 0.5 * (ppu.x + ppu.y) * float(rec.w);
  float g = mix(uGlyphWeight.x, 1.0, smoothstep(uGlyphWeight.y, uGlyphWeight.z, ppem));
  return pow(coverage, g);
}

varying vec2 vP;
flat varying vec4 vBox;
flat varying ivec4 vRec;
flat varying vec4 vColor;

void main() {
  vec2 ppu = glyphPixelsPerUnit(vP);
  float a = vColor.a * glyphWeight(glyphCoverage(vP, ppu, vBox, vRec), ppu, vRec);
  if (a < 1.0 / 255.0) discard;
  gl_FragColor = vec4(a, 0.0, 0.0, a);
}`,Df=256,Of=.6,kf=.025,Af=.16,jf=`
  uniform vec4 uCross;
  uniform sampler2D tCrossField;
  float crossAt(vec2 p) {
    vec2 q = (p - 0.5) * vec2(uCross.y, 1.0);
    float r = length(q) / (0.5 * length(vec2(uCross.y, 1.0)));
    vec2 st = q + 0.5;
    // (coarse noise and fine, the fine at a few pixels)
    float noise = 0.72 * texture2D(tCrossField, st * 0.6).r + 0.28 * texture2D(tCrossField, st * 4.7 + 0.37).r;
    return mix(r, noise, ${Of.toFixed(2)});
  }
`,Mf=e=>-.025+1.05*e,Nf=e=>Af*Vn.smoothstep(e,0,.12);function Pf(e){let n=Df,r=7,i=()=>((r=r*16807%2147483647)-1)/2147483646,a=e=>{let t=new Float32Array(e*e);for(let e=0;e<t.length;e++)t[e]=i();let r=(n,r)=>t[(r%e+e)%e*e+(n%e+e)%e];return(t,i)=>{let a=t/n*e,o=i/n*e,s=Math.floor(a),c=Math.floor(o),l=a-s,u=o-c,d=l*l*(3-2*l),f=u*u*(3-2*u),p=r(s,c)+(r(s+1,c)-r(s,c))*d;return p+(r(s,c+1)+(r(s+1,c+1)-r(s,c+1))*d-p)*f}},o=[a(4),a(8),a(16),a(32),a(64)],s=[.42,.26,.16,.1,.06];for(let r=0;r<n;r++)for(let i=0;i<n;i++){let a=0;for(let e=0;e<o.length;e++)a+=o[e](i,r)*s[e];let c=Math.round(t((a-.5)*1.8+.5)*255),l=(r*n+i)*4;e[l]=e[l+1]=e[l+2]=c,e[l+3]=255}}var Ff=null,If=()=>{if(Ff)return Ff;let e=new Oa(new Uint8Array(Df*Df*4),Df,Df);return e.wrapS=e.wrapT=De,e.magFilter=e.minFilter=Me,e.generateMipmaps=!1,Ff=e},Lf=()=>{let e=If();e.version||(Pf(e.image.data),e.needsUpdate=!0)},Rf=(e,t,n)=>new X().setRGB(e,t,n),zf=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,Bf=e=>`float ${e}(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }`,Vf=(e,t,n)=>n.set(t&1?e.max.x:e.min.x,t&2?e.max.y:e.min.y,t&4?e.max.z:e.min.z);function Hf(e,t,n,{aniso:r=1}={}){let i=document.createElement(`canvas`);i.width=e,i.height=t,n(i.getContext(`2d`),e,t);let a=new _o(i);return a.colorSpace=``,a.wrapS=a.wrapT=De,a.anisotropy=r,a}var Uf=new Map;async function Wf(e){for(let[t,n,r]of e)Uf.set(`${t}/${n}/${r}`,await Ce(Kf(t,n,r)))}function Gf(e,t,n){let r=Uf.get(`${e}/${t}/${n}`);return r?(Uf.delete(`${e}/${t}/${n}`),r):V(Kf(e,t,n))}function*Kf(e,t,n){let i=(e,t,n)=>{let r=Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453;return r-Math.floor(r)},a=new Float32Array(e*e),o=1,s=0;for(let c=0;c<t;c++){let t=4<<c,l=new Float64Array(t*t);for(let e=0;e<t;e++)for(let r=0;r<t;r++)l[e*t+r]=i(r,e,n+c);for(let n=0;n<e;n++){n%32==31&&(yield);for(let i=0;i<e;i++){let s=i/e*t,c=n/e*t,u=Math.floor(s),d=Math.floor(c),f=r(s-u),p=r(c-d),m=(e,n)=>l[((d+n)%t+t)%t*t+((u+e)%t+t)%t];a[n*e+i]+=o*S(S(m(0,0),m(1,0),f),S(m(0,1),m(1,1),f),p)}}s+=o,o*=.55}for(let e=0;e<a.length;e++)a[e]/=s;return a}var qf={dark:.42,down:.62},Jf=.88.toFixed(3);_c.tonemapping_pars_fragment.includes(`sceneToSRGB`)||(_c.tonemapping_pars_fragment=_c.tonemapping_pars_fragment.replace(/vec3 CustomToneMapping\( vec3 color \) \{[^}]*\}/,`vec3 sceneToSRGB( vec3 c ) {
    return mix( c * 12.92, pow( c, vec3( 0.41666 ) ) * 1.055 - 0.055, step( 0.0031308, c ) );
  }
  vec3 sceneToLinear( vec3 c ) {
    return mix( c / 12.92, pow( ( c + 0.055 ) / 1.055, vec3( 2.4 ) ), step( 0.04045, c ) );
  }
  vec3 CustomToneMapping( vec3 color ) {
    vec3 d = sceneToSRGB( clamp( AgXToneMapping( color ), 0.0, 1.0 ) );
    d = clamp( ( d - 0.5 ) / ${Jf} + 0.5, 0.0, 1.0 );
    return sceneToLinear( d );
  }`));var Yf=`
  float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  float grain(float t) { return 1.0 + 0.03 * (hash(gl_FragCoord.xy + fract(t) * 917.0) - 0.5); }
`,Xf=`
  uniform sampler2D tNoise;
  float groundSeen(vec2 uv, vec2 aspect, float edge) {
    vec2 q = (vec2(uv.x, 1.0 - uv.y) - 0.5) * vec2(aspect.x / aspect.y, 1.0);
    float r = length(q) / (0.5 * length(vec2(aspect.x / aspect.y, 1.0)));
    vec2 st = q + 0.5;
    float n = 0.72 * texture2D(tNoise, st * 0.6).r + 0.28 * texture2D(tNoise, st * 4.7 + 0.37).r;
    float soft = ${P.soft.toFixed(3)};
    return 1.0 - smoothstep(edge - soft, edge + soft, mix(r, n, ${P.noise.toFixed(2)}));
  }
`,Zf=`
  uniform float time;
  uniform vec2 aspect;
  uniform float shade;
  uniform float ground;
  varying vec2 vUv;
  ${Yf}
  ${Xf}
  void main() {
    float d = length((vUv - 0.5) * aspect);
    float vignette = 1.0 - 0.32 * smoothstep(0.32, 0.95, d);
    float top = pow(1.0 - smoothstep(0.0, 1.0, (1.0 - vUv.y) / ${qf.down.toFixed(2)}), 1.4);
    vignette *= 1.0 - ${qf.dark.toFixed(2)} * shade * top;
    float seen = ground > -1.0 ? groundSeen(vUv, aspect, ground) : 1.0;
    gl_FragColor = vec4(vec3(0.5 * vignette * grain(time) * seen), seen);
  }
`;function Qf(e,t,n,r,i){e.toneMapping=5,e.toneMappingExposure=1;let a=new Z(new wo(2,2),new Po({vertexShader:zf,fragmentShader:Zf,uniforms:{time:{value:0},aspect:{value:new q(1,1)},shade:{value:0},ground:{value:-2},tNoise:{value:If()}},blending:5,blendEquation:100,blendSrc:208,blendDst:202,blendSrcAlpha:201,blendDstAlpha:200,depthTest:!1,depthWrite:!1,toneMapped:!1}));a.frustumCulled=!1;let o=new qr;o.add(a);let s=new Bs(-1,1,1,-1,0,1),c=0;return{setSize(e,t){a.material.uniforms.aspect.value.set(e/Math.max(e,t),t/Math.max(e,t))},render(l,u=!1,d=0,f=-2){c+=l,i(),u?e.clear():e.render(t,n),r(),a.material.uniforms.time.value=c,a.material.uniforms.shade.value=d,a.material.uniforms.ground.value=f;let p=e.autoClear;e.autoClear=!1,e.render(o,s),e.autoClear=p},clock:()=>c,dispose(){a.geometry.dispose(),a.material.dispose()}}}var $f=`.footer__statement, .footer__mail, .footer__end, .footer__brand`,ep=`.roll__said, .bowl-fill`,tp=`
  uniform vec2 uFrameSizePx;
  attribute vec4 aRect;
  attribute vec4 aShape;
  varying vec2 vPx;
  flat varying vec4 vRect;
  flat varying vec4 vShape;
  void main() {
    vRect = aRect;
    vShape = aShape;
    vec2 css = aRect.xy - 1.0 + uv * (aRect.zw + 2.0);
    vPx = css;
    gl_Position = vec4(css.x / uFrameSizePx.x * 2.0 - 1.0, 1.0 - css.y / uFrameSizePx.y * 2.0, 0.0, 1.0);
  }
`,np=`
  varying vec2 vPx;
  flat varying vec4 vRect;
  flat varying vec4 vShape;
  float box(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }
  void main() {
    // (the canvas's px to a CSS px)
    float px = 1.0 / max(fwidth(vPx.x), 1e-4);
    vec2 hb = 0.5 * vRect.zw;
    float d = box(vPx - vRect.xy - hb, hb, vShape.x);
    // a frame: the band this wide inside the box's edge
    if (vShape.y > 0.0) d = abs(d + 0.5 * vShape.y) - 0.5 * vShape.y;
    float a = vShape.w * clamp(0.5 - d * px, 0.0, 1.0);
    if (a < 1.0 / 255.0) discard;
    gl_FragColor = vec4(a, 0.0, 0.0, a);
  }
`,rp=`
  uniform vec2 uFrameSizePx;
  uniform vec4 uKeep;
  attribute vec4 aRect;
  attribute float aPart;
  void main() {
    if (dot(uKeep, vec4(equal(vec4(aPart), vec4(0.0, 1.0, 2.0, 3.0)))) < 0.5) {
      // (out of the clip space: nothing drawn)
      gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
      return;
    }
    vec2 css = aRect.xy + uv * aRect.zw;
    gl_Position = vec4(css.x / uFrameSizePx.x * 2.0 - 1.0, 1.0 - css.y / uFrameSizePx.y * 2.0, 0.0, 1.0);
  }
`,ip=`
  uniform sampler2D uInk;
  uniform vec3 uColor;
  uniform vec2 uAspect;
  uniform vec2 uCanvasPx;
  uniform float uEdge;
  void main() {
    float a = texelFetch(uInk, ivec2(gl_FragCoord.xy), 0).r;
    if (a < 1.0 / 255.0) discard;
    float seen = groundSeen(gl_FragCoord.xy / uCanvasPx, uAspect, uEdge);
    if (a * seen < 1.0 / 255.0) discard;
    // words, not lit surfaces: no tone mapping, only the output colour space
    gl_FragColor = vec4(uColor, 1.0);
    #include <colorspace_fragment>
    gl_FragColor = vec4(gl_FragColor.rgb * a * seen, a);
  }
`,ap=new wo(1,1),op=()=>{let e=new Ws;return e.index=ap.index,e.setAttribute(`position`,ap.getAttribute(`position`)),e.setAttribute(`uv`,ap.getAttribute(`uv`)),e.instanceCount=0,e},sp={depthTest:!1,depthWrite:!1,side:2,blending:5,blendEquation:100,blendSrc:201,blendDst:203,toneMapped:!1};function cp(e){let t=new q(1,1),n=new q(1,1),r=new q(1,1),i=new sr(1,1,1,1),a=new lr(1,1,{format:Qe,type:Fe,depthBuffer:!1,minFilter:U,magFilter:U,generateMipmaps:!1}),o=!1,s=new Z(op(),new Po({uniforms:{...tf().uniforms,uFrameSizePx:{value:t},uPadPx:{value:qd.PAD_PX}},vertexShader:Tf,fragmentShader:Ef,...sp})),c=new Z(op(),new Po({uniforms:{uFrameSizePx:{value:t}},vertexShader:tp,fragmentShader:np,...sp})),l=new qr,u=new Z(op(),new Po({uniforms:{uFrameSizePx:{value:t},uCanvasPx:{value:n},uAspect:{value:r},uEdge:{value:-2},uKeep:{value:i},uInk:{value:a.texture},uColor:{value:new X(1,1,1)},tNoise:{value:If()}},vertexShader:rp,fragmentShader:Xf+ip,transparent:!0,depthTest:!1,depthWrite:!1,side:2,blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201,toneMapped:!1})),d=new qr;for(let e of[s,c])e.frustumCulled=!1,l.add(e);u.frustumCulled=!1,d.add(u);let f=new Bs(-1,1,1,-1,0,1);function p(){let t=e.getBoundingClientRect(),{table:n}=tf(),r=[],i=[],a=[],l=[],d=[],f=[],p=[],m=[],h=window.devicePixelRatio||1,g=e=>Math.round(e*h)/h,_=1/0,v=1/0,y=-1/0,b=-1/0,x=(e,t,n,r)=>{_=Math.min(_,e),v=Math.min(v,t),y=Math.max(y,n),b=Math.max(b,r)},S=(e,t,o,s,c)=>{r.push(e),i.push(t,o),a.push(s),l.push(...c);let u=n[e*8+7]/s;x(t+n[e*8]/u,o-n[e*8+3]/u,t+n[e*8+2]/u,o-n[e*8+1]/u)},C=(e,n,r,i,a,o)=>{let s=g(e.left-t.left),c=g(e.right-t.left),l=g(e.top+n-t.top),u=g(e.top+n+r-t.top);c<=s||u<=l||(d.push(s,l,c-s,u-l),f.push(i,a,0,mf(o)[3]),x(s,l,c,u))};e.querySelectorAll($f).forEach((e,n)=>{_=v=1/0,y=b=-1/0;let{glyphs:r,rect:i}=gf(e,ep);for(let e of r)S(e.glyph,e.x+i.left-t.left,e.y+i.top-t.top,e.size,e.color);for(let n of e.querySelectorAll(`.roll__chars`)){if(n.closest(ep))continue;let e=document.createElement(`span`);e.style.cssText=`display:inline-block;width:0;height:0;vertical-align:baseline`,n.appendChild(e);let r=e.getBoundingClientRect().top;e.remove();for(let e of n.querySelectorAll(`[data-char]`)){let n=e.dataset.char;if(!n?.trim())continue;let i=getComputedStyle(e),a=af(i);if(!a)continue;let o=sf(a,hf(n,i.textTransform).codePointAt(0),of(i));o<0||!cf(o)||S(o,e.getBoundingClientRect().left-t.left,r-t.top,parseFloat(i.fontSize),mf(i.color))}}for(let t of e.querySelectorAll(`.footer__line`)){let e=getComputedStyle(t,`::before`);C(t.getBoundingClientRect(),parseFloat(e.top),parseFloat(e.height),0,0,e.backgroundColor)}for(let t of e.querySelectorAll(`.footer__badge`)){let e=t.getBoundingClientRect(),n=getComputedStyle(t);C(e,0,e.height,parseFloat(n.borderTopLeftRadius),parseFloat(n.borderTopWidth),n.borderTopColor)}y<=_||(p.push(_-2,v-2,y-_+4,b-v+4),m.push(n))});let w=s.geometry;w.setAttribute(`aGlyph`,new Ma(new Float32Array(r),1)),w.setAttribute(`aPos`,new Ma(new Float32Array(i),2)),w.setAttribute(`aSize`,new Ma(new Float32Array(a),1)),w.setAttribute(`aColor`,new Ma(new Float32Array(l),4)),w.instanceCount=r.length;let T=c.geometry;T.setAttribute(`aRect`,new Ma(new Float32Array(d),4)),T.setAttribute(`aShape`,new Ma(new Float32Array(f),4)),T.instanceCount=d.length/4;let E=u.geometry;E.setAttribute(`aRect`,new Ma(new Float32Array(p),4)),E.setAttribute(`aPart`,new Ma(new Float32Array(m),1)),E.instanceCount=m.length;let[D,O,k]=mf(getComputedStyle(e).color);u.material.uniforms.uColor.value.setRGB(D,O,k),o=!1}function m(e){e.getDrawingBufferSize(n),(a.width!==n.x||a.height!==n.y)&&a.setSize(n.x,n.y);let t=e.getRenderTarget(),r=e.getClearColor(new X),i=e.getClearAlpha();e.setRenderTarget(a),e.setClearColor(0,0),e.clear(!0,!1,!1),e.render(l,f),e.setClearColor(r,i),e.setRenderTarget(t),o=!0}return{layout:p,setSize(e,n){t.set(e,n),r.set(e/Math.max(e,n),n/Math.max(e,n)),o=!1},ink:m,draw(e,t,r){if((r&15)==15)return;e.getDrawingBufferSize(n),o&&a.width===n.x&&a.height===n.y||m(e),i.set(r&1?0:1,r&2?0:1,r&4?0:1,r&8?0:1),u.material.uniforms.uEdge.value=t;let s=e.autoClear;e.autoClear=!1,e.render(d,f),e.autoClear=s},noted(e){this.draw(e,0,0),o=!1},dispose(){for(let e of[s,c,u])e.geometry.dispose(),e.material.dispose();a.dispose()}}}var lp=new WeakMap,up=``,dp=``,fp=``,pp=class extends gs{constructor(e){super(e),this.decoderPaths={js:dp,wasm:up,dep_js:fp},this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL=``,this.defaultAttributeIDs={position:`POSITION`,normal:`NORMAL`,color:`COLOR`,uv:`TEX_COORD`},this.defaultAttributeTypes={position:`Float32Array`,normal:`Float32Array`,color:`Float32Array`,uv:`Float32Array`}}setDecoderPath(e){let{decoderPaths:t}=this;return typeof e==`object`?(t.js=e.js,t.wasm=e.wasm,t.dep_js=null):(t.js=Us.resolveURL(`draco_wasm_wrapper.js`,e),t.wasm=Us.resolveURL(`draco_decoder.wasm`,e),t.dep_js=Us.resolveURL(`draco_decoder.js`,e)),this}setDecoderConfig(e){return console.warn(`THREE.DRACOLoader: setDecoderConfig to has been deprecated and will be removed in r194.`),this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,r){let i=new ys(this.manager);i.setPriority(this.priority),i.setCache(this.cache),i.setPath(this.path),i.setResponseType(`arraybuffer`),i.setRequestHeader(this.requestHeader),i.setWithCredentials(this.withCredentials),i.load(e,e=>{this.parse(e,t,r)},n,r)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,Jt,n).catch(n)}decodeDracoFile(e,t,n,r,i=Yt,a=()=>{}){let o={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:r||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:i};return this.decodeGeometry(e,o).then(t).catch(a)}decodeGeometry(e,t){let n=JSON.stringify(t);if(lp.has(e)){let t=lp.get(e);if(t.key===n)return t.promise;if(e.byteLength===0)throw Error(`THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.`)}let r,i=this.workerNextTaskID++,a=e.byteLength,o=this._getWorker(i,a).then(n=>(r=n,new Promise((n,a)=>{r._callbacks[i]={resolve:n,reject:a},r.postMessage({type:`decode`,id:i,taskConfig:t,buffer:e},[e])}))).then(e=>this._createGeometry(e.geometry));return o.catch(()=>!0).then(()=>{r&&i&&this._releaseTask(r,i)}),lp.set(e,{key:n,promise:o}),o}_createGeometry(e){let t=new Vi;e.index&&t.setIndex(new Ei(e.index.array,1));for(let n=0;n<e.attributes.length;n++){let{name:r,array:i,itemSize:a,stride:o,vertexColorSpace:s}=e.attributes[n],c;c=a===o?new Ei(i,a):new Gi(new Hi(i,o),a,0),r===`color`&&(this._assignVertexColorSpace(c,s),c.normalized=!(i instanceof Float32Array)),t.setAttribute(r,c)}return t}_assignVertexColorSpace(e,t){if(t!==`srgb`)return;let n=new X;for(let t=0,r=e.count;t<r;t++)n.fromBufferAttribute(e,t),Xn.colorSpaceToWorking(n,Jt),e.setXYZ(t,n.r,n.g,n.b)}_loadLibrary(e,t){let n=new ys(this.manager);return n.setPriority(this.priority),n.setCache(this.cache),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((t,r)=>{n.load(e,t,void 0,r)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;let e=typeof WebAssembly!=`object`||this.decoderConfig.type===`js`,t=[],{decoderPaths:n}=this;if(e){if(n.dep_js===null)throw Error(`THREE.DRACOLoader: WebAssembly is required when using a custom decoder paths.`);t.push(this._loadLibrary(n.dep_js,`text`))}else t.push(this._loadLibrary(n.js,`text`)),t.push(this._loadLibrary(n.wasm,`arraybuffer`));return this.decoderPending=Promise.all(t).then(t=>{let n=t[0];e||(this.decoderConfig.wasmBinary=t[1]);let r=mp.toString(),i=[`/* draco decoder */`,n,``,`/* worker */`,r.substring(r.indexOf(`{`)+1,r.lastIndexOf(`}`))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([i]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){let e=new Worker(this.workerSourceURL);e._callbacks={},e._taskCosts={},e._taskLoad=0,e.postMessage({type:`init`,decoderConfig:this.decoderConfig}),e.onmessage=function(t){let n=t.data;switch(n.type){case`decode`:e._callbacks[n.id].resolve(n);break;case`error`:e._callbacks[n.id].reject(n);break;default:console.error(`THREE.DRACOLoader: Unexpected message, "`+n.type+`"`)}},this.workerPool.push(e)}else this.workerPool.sort(function(e,t){return e._taskLoad>t._taskLoad?-1:1});let n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log(`Task load: `,this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==``&&URL.revokeObjectURL(this.workerSourceURL),this}};function mp(){let e,t;onmessage=function(r){let i=r.data;switch(i.type){case`init`:e=i.decoderConfig,t=new Promise(function(t){e.onModuleLoaded=function(e){t({draco:e})},DracoDecoderModule(e)});break;case`decode`:let r=i.buffer,a=i.taskConfig;t.then(e=>{let t=e.draco,o=new t.Decoder;try{let e=n(t,o,new Int8Array(r),a),s=e.attributes.map(e=>e.array.buffer);e.index&&s.push(e.index.array.buffer),self.postMessage({type:`decode`,id:i.id,geometry:e},s)}catch(e){console.error(e),self.postMessage({type:`error`,id:i.id,error:e.message})}finally{t.destroy(o)}})}};function n(e,t,n,a){let o=a.attributeIDs,s=a.attributeTypes,c,l,u=t.GetEncodedGeometryType(n);if(u===e.TRIANGULAR_MESH)c=new e.Mesh,l=t.DecodeArrayToMesh(n,n.byteLength,c);else if(u===e.POINT_CLOUD)c=new e.PointCloud,l=t.DecodeArrayToPointCloud(n,n.byteLength,c);else throw Error(`THREE.DRACOLoader: Unexpected geometry type.`);if(!l.ok()||c.ptr===0)throw Error(`THREE.DRACOLoader: Decoding failed: `+l.error_msg());let d={index:null,attributes:[]};for(let n in o){let r=self[s[n]],l,u;if(a.useUniqueIDs)u=o[n],l=t.GetAttributeByUniqueId(c,u);else{if(u=t.GetAttributeId(c,e[o[n]]),u===-1)continue;l=t.GetAttribute(c,u)}let f=i(e,t,c,n,r,l);n===`color`&&(f.vertexColorSpace=a.vertexColorSpace),d.attributes.push(f)}return u===e.TRIANGULAR_MESH&&(d.index=r(e,t,c)),e.destroy(c),d}function r(e,t,n){let r=n.num_faces()*3,i=r*4,a=e._malloc(i);t.GetTrianglesUInt32Array(n,i,a);let o=new Uint32Array(e.HEAPF32.buffer,a,r).slice();return e._free(a),{array:o,itemSize:1}}function i(e,t,n,r,i,o){let s=n.num_points(),c=o.num_components(),l=a(e,i),u=c*i.BYTES_PER_ELEMENT,d=Math.ceil(u/4)*4,f=d/i.BYTES_PER_ELEMENT,p=s*u,m=s*d,h=e._malloc(p);t.GetAttributeDataArrayForAllPoints(n,o,l,p,h);let g=new i(e.HEAPF32.buffer,h,p/i.BYTES_PER_ELEMENT),_;if(u===d)_=g.slice();else{_=new i(m/i.BYTES_PER_ELEMENT);let e=0;for(let t=0;t<s;t++){for(let n=0;n<c;n++)_[e+n]=g[t*c+n];e+=f}}return e._free(h),{name:r,count:s,itemSize:c,array:_,stride:f}}function a(e,t){switch(t){case Float32Array:return e.DT_FLOAT32;case Int8Array:return e.DT_INT8;case Int16Array:return e.DT_INT16;case Int32Array:return e.DT_INT32;case Uint8Array:return e.DT_UINT8;case Uint16Array:return e.DT_UINT16;case Uint32Array:return e.DT_UINT32}}}function hp(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function gp(e){let t=new Map,n=new Map,r=e.clone();return _p(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function _p(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)_p(e.children[r],t.children[r],n)}var vp=class extends gs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Tp(e)}),this.register(function(e){return new Ep(e)}),this.register(function(e){return new Dp(e)}),this.register(function(e){return new Ip(e)}),this.register(function(e){return new Lp(e)}),this.register(function(e){return new Rp(e)}),this.register(function(e){return new kp(e)}),this.register(function(e){return new Ap(e)}),this.register(function(e){return new jp(e)}),this.register(function(e){return new Mp(e)}),this.register(function(e){return new wp(e)}),this.register(function(e){return new Np(e)}),this.register(function(e){return new Op(e)}),this.register(function(e){return new Fp(e)}),this.register(function(e){return new Pp(e)}),this.register(function(e){return new Sp(e)}),this.register(function(e){return new zp(e,xp.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new zp(e,xp.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new Bp(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=Us.extractUrlBase(e);a=Us.resolveURL(t,this.path)}else a=Us.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new ys(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===Vp){try{a[xp.KHR_BINARY_GLTF]=new Wp(e)}catch(e){r&&r(e);return}i=JSON.parse(a[xp.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new gm(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case xp.KHR_MATERIALS_UNLIT:a[t]=new Cp;break;case xp.KHR_DRACO_MESH_COMPRESSION:a[t]=new Gp(i,this.dracoLoader);break;case xp.KHR_TEXTURE_TRANSFORM:a[t]=new Kp;break;case xp.KHR_MESH_QUANTIZATION:a[t]=new qp;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function yp(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function bp(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var xp={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},Sp=class{constructor(e){this.parser=e,this.name=xp.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new X(16777215);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],Yt);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:o=new Hs(s),o.target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new zs(s),o.distance=c;break;case`spot`:o=new Ls(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),cm(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},Cp=class{constructor(){this.name=xp.KHR_MATERIALS_UNLIT}getMaterialType(){return ra}extendParams(e,t,n){let r=[];e.color=new X(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],Yt),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,Jt))}return Promise.all(r)}},wp=class{constructor(e){this.parser=e,this.name=xp.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=bp(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Tp=class{constructor(e){this.parser=e,this.name=xp.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return bp(this.parser,e,this.name)===null?null:Lo}extendMaterialParams(e,t){let n=bp(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new q(e,e)}return Promise.all(r)}},Ep=class{constructor(e){this.parser=e,this.name=xp.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return bp(this.parser,e,this.name)===null?null:Lo}extendMaterialParams(e,t){let n=bp(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},Dp=class{constructor(e){this.parser=e,this.name=xp.KHR_MATERIALS_DISPERSION}getMaterialType(e){return bp(this.parser,e,this.name)===null?null:Lo}extendMaterialParams(e,t){let n=bp(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},Op=class{constructor(e){this.parser=e,this.name=xp.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return bp(this.parser,e,this.name)===null?null:Lo}extendMaterialParams(e,t){let n=bp(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},kp=class{constructor(e){this.parser=e,this.name=xp.KHR_MATERIALS_SHEEN}getMaterialType(e){return bp(this.parser,e,this.name)===null?null:Lo}extendMaterialParams(e,t){let n=bp(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new X(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],Yt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,Jt)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},Ap=class{constructor(e){this.parser=e,this.name=xp.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return bp(this.parser,e,this.name)===null?null:Lo}extendMaterialParams(e,t){let n=bp(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},jp=class{constructor(e){this.parser=e,this.name=xp.KHR_MATERIALS_VOLUME}getMaterialType(e){return bp(this.parser,e,this.name)===null?null:Lo}extendMaterialParams(e,t){let n=bp(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new X().setRGB(i[0],i[1],i[2],Yt),Promise.all(r)}},Mp=class{constructor(e){this.parser=e,this.name=xp.KHR_MATERIALS_IOR}getMaterialType(e){return bp(this.parser,e,this.name)===null?null:Lo}extendMaterialParams(e,t){let n=bp(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Np=class{constructor(e){this.parser=e,this.name=xp.KHR_MATERIALS_SPECULAR}getMaterialType(e){return bp(this.parser,e,this.name)===null?null:Lo}extendMaterialParams(e,t){let n=bp(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new X().setRGB(i[0],i[1],i[2],Yt),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,Jt)),Promise.all(r)}},Pp=class{constructor(e){this.parser=e,this.name=xp.EXT_MATERIALS_BUMP}getMaterialType(e){return bp(this.parser,e,this.name)===null?null:Lo}extendMaterialParams(e,t){let n=bp(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},Fp=class{constructor(e){this.parser=e,this.name=xp.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return bp(this.parser,e,this.name)===null?null:Lo}extendMaterialParams(e,t){let n=bp(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},Ip=class{constructor(e){this.parser=e,this.name=xp.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},Lp=class{constructor(e){this.parser=e,this.name=xp.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Rp=class{constructor(e){this.parser=e,this.name=xp.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},zp=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},Bp=class{constructor(e){this.name=xp.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==Zp.TRIANGLES&&e.mode!==Zp.TRIANGLE_STRIP&&e.mode!==Zp.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new Y,n=new J,a=new Hn,s=new J(1,1,1),c=new Ba(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new Ma(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new Vi,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new Ma(t.array,t.itemSize,t.normalized))}Rr.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},Vp=`glTF`,Hp=12,Up={JSON:1313821514,BIN:5130562},Wp=class{constructor(e){this.name=xp.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Hp),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Vp)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-Hp,i=new DataView(e,Hp),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===Up.JSON){let r=new Uint8Array(e,Hp+a,t);this.content=n.decode(r)}else if(r===Up.BIN){let n=Hp+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},Gp=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=xp.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=nm[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=nm[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=Qp[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,Yt,n)})})}},Kp=class{constructor(){this.name=xp.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},qp=class{constructor(){this.name=xp.KHR_MESH_QUANTIZATION}},Jp=class extends Go{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},Yp=new Hn,Xp=class extends Jp{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return Yp.fromArray(i).normalize().toArray(i),i}},Zp={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Qp={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},$p={9728:U,9729:Me,9984:Ae,9985:Ne,9986:je,9987:Pe},em={33071:Oe,33648:ke,10497:De},tm={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},nm={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},rm={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},im={CUBICSPLINE:void 0,LINEAR:Bt,STEP:zt},am={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function om(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new Io({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function sm(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function cm(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function lm(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function um(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function dm(e){let t,n=e.extensions&&e.extensions[xp.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+fm(n.attributes):e.indices+`:`+fm(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+fm(e.targets[n]);return t}function fm(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function pm(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function mm(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var hm=new Y,gm=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new yp,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new Ss(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ks(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ys(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return sm(i,a,r),cm(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[xp.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(Us.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=tm[r.type],t=Qp[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new Ei(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=tm[r.type],o=Qp[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new Hi(f,u/s),t.cache.add(n,c)),p=new Gi(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new Ei(f,a,d);if(r.sparse!==void 0){let t=tm.SCALAR,n=Qp[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new Ei(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=$p[n.magFilter]||1006,t.minFilter=$p[n.minFilter]||1008,t.wrapS=em[n.wrapS]||1e3,t.wrapT=em[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t),s});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new or(e);t.needsUpdate=!0,n(t)}),t.load(Us.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),cm(e,a),e.userData.mimeType=a.mimeType||mm(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[xp.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[xp.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[xp.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new so,Zi.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new qa,Zi.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return Io}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[xp.KHR_MATERIALS_UNLIT]){let e=r[xp.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new X(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],Yt),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,Jt)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||am.OPAQUE;if(l===am.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===am.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==ra&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new q(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==ra&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==ra){let e=i.emissiveFactor;o.emissive=new X().setRGB(e[0],e[1],e[2],Yt)}return i.emissiveTexture!==void 0&&a!==ra&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,Jt)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),cm(n,i),t.associations.set(n,{materials:e}),i.extensions&&sm(r,n,i),n})}createUniqueName(e){let t=cc.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[xp.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return vm(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=dm(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[xp.KHR_DRACO_MESH_COMPRESSION]?i(o):vm(new Vi,o,t),o.mode===Zp.TRIANGLE_STRIP?e=e.then(e=>hp(e,1)):o.mode===Zp.TRIANGLE_FAN&&(e=e.then(e=>hp(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?om(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===Zp.TRIANGLES||u.mode===Zp.TRIANGLE_STRIP||u.mode===Zp.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new Ea(l,f):new Z(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===Zp.LINES)d=new ao(l,f);else if(u.mode===Zp.LINE_STRIP)d=new to(l,f);else if(u.mode===Zp.LINE_LOOP)d=new oo(l,f);else if(u.mode===Zp.POINTS)d=new po(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&um(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),cm(d,i),u.extensions&&sm(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&sm(r,c[0],i),c[0];let l=new zr;i.extensions&&sm(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new Fs(Vn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new Bs(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),cm(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new Y;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new ja(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new ls(i,void 0,l);return cm(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,hm)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new J().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if(o=i.isBone===!0?new Da:t.length>1?new zr:t.length===1?t[0]:new Rr,o!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),cm(o,i),i.extensions&&sm(n,o,i),i.matrix!==void 0){let e=new Y;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new zr;n.name&&(i.name=r.createUniqueName(n.name)),cm(i,n),n.extensions&&sm(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(gp(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof Zi||e instanceof or)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[];function c(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}rm[i.path]===rm.weights?(c(e),e.isGroup&&e.children.forEach(c)):s.push(o);let l;switch(rm[i.path]){case rm.weights:l=is;break;case rm.rotation:l=os;break;case rm.translation:case rm.scale:l=cs;break;default:switch(n.itemSize){case 1:l=is;break;default:l=cs}}let u=r.interpolation===void 0?Bt:im[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new l(s[e]+`.`+rm[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=pm(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof os?Xp:Jp)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function _m(e,t,n){let r=t.attributes,i=new ci;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new J(t[0],t[1],t[2]),new J(a[0],a[1],a[2])),e.normalized){let t=pm(Qp[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new J,t=new J;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=pm(Qp[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new Ni;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function vm(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=nm[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return Xn.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Xn.workingColorSpace}" not supported.`),cm(e,t),_m(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:lm(e,t.targets,n)})}var ym=e=>`/assets/${e}?v=b77f6ba561`,bm=typeof Worker<`u`&&typeof OffscreenCanvas<`u`,xm=null,Sm=new Map,Cm=0,wm=(e,t,n)=>new Promise(r=>{xm||(xm=new Worker(new URL(new URL(`decode.worker-Cb5ODTUL.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),xm.onmessage=({data:e})=>{Sm.get(e.id)?.(e),Sm.delete(e.id)});let i=Cm++;Sm.set(i,r),xm.postMessage({id:i,file:e,url:t,flip:n})}),Tm=()=>{!xm||Sm.size>0||(xm.terminate(),xm=null)},Em=new WeakSet,Dm=e=>Em.has(e),Om=new Map,km=e=>Promise.all([...Om].filter(([,t])=>!e?.has(t)).map(([e])=>e)),Am=new WeakMap,jm=e=>Am.get(e)??Am.set(e,new Set).get(e),Mm=64<<20,Nm=new Map,Pm=!1,Fm=()=>Pm,Im=0,Lm=[],Rm=!1,zm=async e=>{let t=await e.file;e.file=null;let n=t&&await wm(t,e.url,e.flip);if(n&&`error`in n)console.error(n.error);else if(n&&Nm.get(e.t)===e){let t=n;`bitmap`in t?(Object.assign(e.t,{image:t.bitmap,isDataTexture:!1}),Pm=!0):e.t.image=t,e.t.needsUpdate=!0,e.bytes=`bitmap`in t?t.bitmap.width*t.bitmap.height*4:t.data.byteLength,Im+=e.bytes}n&&`bitmap`in n&&Nm.get(e.t)!==e&&n.bitmap.close(),e.go()},Bm=()=>{if(Rm)return;let e=e=>!!e&&!e.asked,t=[...Nm.values()].find(t=>e(t)&&t.now)??(Im<Mm?Lm.map(e=>Nm.get(e)).find(e):void 0);t&&(t.asked=!0,Rm=!0,zm(t).finally(()=>{Rm=!1,Bm()}))},Vm=e=>{let t=Nm.get(e);t?.bytes&&(Im-=t.bytes,t.bytes=0,Bm())},Hm=e=>{Lm=[...e],Bm()},Um=e=>{for(let t of jm(e)){let e=Nm.get(t);e&&(Nm.delete(t),Im-=e.bytes,e.go())}Lm=Lm.filter(e=>Nm.has(e)),Bm()},Wm=e=>{let t=Nm.get(e);return t?(t.now=!0,Bm(),t.done):Promise.resolve()},Gm=(e,t,n,r=!1)=>{let i=Object.assign(new Oa(null,1,1),{magFilter:Me,minFilter:Pe,generateMipmaps:!0,unpackAlignment:4,onUpdate:()=>{if(!i.source.dataReady)return;let e=i.image;e instanceof ImageBitmap&&(i.image={data:null,width:e.width,height:e.height},e.close()),Vm(i)}});Em.add(i),jm(e).add(i),e.itemStart(t);let a=fetch(t).then(e=>{if(!e.ok)throw Error(`${t}: ${e.status}`);return e.blob()}).then(n=>(e.itemEnd(t),n),n=>(console.error(n),e.itemError(t),e.itemEnd(t),null)),o,s=new Promise(e=>o=e);return Nm.set(i,{t:i,file:a,url:t,flip:n,now:r,asked:!1,bytes:0,done:s,go:o}),Om.set(s,i),s.then(()=>Om.delete(s)),Bm(),{t:i,done:s}};async function Km(e,t,n){let r=t.image,i=e.properties.get(t);if(!Em.has(t)||!r?.data||i.__version===t.version)return e.initTexture(t);t.source.dataReady=!1,e.initTexture(t),t.source.dataReady=!0;let a=e.getContext(),{state:o}=e,{data:s,width:c,height:l}=r,u=Math.max(1,Math.floor(2**21/(c*4))),d=null,f=async()=>{if(d){a.flush();do await n();while(!a.isContextLost()&&a.getSyncParameter(d,a.SYNC_STATUS)!==a.SIGNALED);a.deleteSync(d),d=null}};for(let e=0;e<l;e+=u){await f(),o.bindTexture(a.TEXTURE_2D,i.__webglTexture),o.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(a.UNPACK_ALIGNMENT,4);let t=Math.min(u,l-e);a.texSubImage2D(a.TEXTURE_2D,0,0,e,c,t,a.RGBA,a.UNSIGNED_BYTE,s,e*c*4),d=a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE,0)}await f(),o.bindTexture(a.TEXTURE_2D,i.__webglTexture),t.generateMipmaps&&a.generateMipmap(a.TEXTURE_2D),r.data=null,s.buffer.transfer?.(0),Vm(t)}var qm=(e,t,n)=>(e.itemStart(t),fetch(t).then(e=>e.blob()).then(e=>createImageBitmap(e,{imageOrientation:n?`flipY`:`from-image`,premultiplyAlpha:`none`,colorSpaceConversion:`none`})).catch(n=>{throw e.itemError(t),n}).finally(()=>e.itemEnd(t)));function Jm(e,t,n=!0){if(bm)return Gm(e,t,n).t;let r=new or;r.flipY=!1,jm(e).add(r);let i=qm(e,t,n);return Om.set(i,r),i.finally(()=>Om.delete(i)).catch(()=>{}),i.then(e=>{r.image=e,r.needsUpdate=!0},()=>{}),r}async function Ym(e,t,n=!0){if(bm){let{t:r,done:i}=Gm(e,t,n,!0);return await i,r}let r=new or(await qm(e,t,n));return r.flipY=!1,r.needsUpdate=!0,jm(e).add(r),r}var Xm=()=>fetch(ym(`bowl_profile.json`)).then(e=>e.json());async function Zm(e,t,n){let r=(n,{srgb:r=!1,flip:i=!1}={})=>{let a=Jm(e,ym(`tex/${n}.webp`),i);return a.colorSpace=r?Jt:``,a.anisotropy=t,a},i=new pp(e).setDecoderPath(`/draco/`),[a,o,s,c,l]=await Promise.all([new vp(e).setDRACOLoader(i).loadAsync(ym(`set.glb`)),(async t=>{e.itemStart(t);try{let e=await(await fetch(t)).blob(),n=new or(await createImageBitmap(e,{premultiplyAlpha:`none`,colorSpaceConversion:`none`}));return Object.assign(n,{flipY:!1,premultiplyAlpha:!1,generateMipmaps:!1,minFilter:U,magFilter:U,colorSpace:``,needsUpdate:!0}),n}finally{e.itemEnd(t)}})(ym(`room.webp`)),fetch(ym(`poses.json`)).then(e=>e.json()),n,fetch(ym(`parts.json`)).then(e=>e.json())]);return i.dispose(),{gltf:a,hdr:o,poses:s,profile:c,shapes:l,tex:r}}var Qm=[2048,1024];function $m(e){let t=new lr(...Qm,{type:Ve,minFilter:Me,magFilter:Me,generateMipmaps:!1,depthBuffer:!1});t.texture.colorSpace=Yt,t.texture.mapping=303;let n=new Po({uniforms:{bytes:{value:null}},vertexShader:`
      void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }
    `,fragmentShader:`
      uniform sampler2D bytes;
      void main() {
        ivec2 size = textureSize(bytes, 0);
        // (the bytes as the file has them, its first row uploaded first: at the bottom of the texture)
        vec4 t = texelFetch(bytes, ivec2(gl_FragCoord.x, float(size.y) - gl_FragCoord.y), 0);
        float e = floor(t.a * 255.0 + 0.5);
        gl_FragColor = vec4(min(t.rgb * exp2(e - 128.0), vec3(65504.0)), 1.0);
      }
    `,depthTest:!1,depthWrite:!1}),r=new Z(new wo(2,2),n);r.frustumCulled=!1;let i=new qr;i.add(r);let a=new Bs(-1,1,1,-1,0,1),o=()=>{e.setRenderTarget(t),e.render(i,a),e.setRenderTarget(null)},s=new Ic(e);o();let c=s.fromEquirectangular(t.texture);return e=>{let{width:i,height:a}=e.image;return t.setSize(i,a),n.uniforms.bytes.value=e,o(),s.fromEquirectangular(t.texture,c),t.dispose(),s.dispose(),r.geometry.dispose(),n.dispose(),e.dispose(),e.image.close?.(),c.texture}}var eh=`
  uniform sampler2D tSrc;
  uniform vec2 uTexel;
  varying vec2 vUv;
  void main() {
    vec2 h = uTexel * 0.5;
    vec3 c = texture2D(tSrc, vUv).rgb * 4.0;
    c += texture2D(tSrc, vUv + vec2(-h.x, -h.y)).rgb;
    c += texture2D(tSrc, vUv + vec2(h.x, -h.y)).rgb;
    c += texture2D(tSrc, vUv + vec2(-h.x, h.y)).rgb;
    c += texture2D(tSrc, vUv + vec2(h.x, h.y)).rgb;
    gl_FragColor = vec4(c / 8.0, 1.0);
  }
`,th=`
  uniform sampler2D tSrc;
  uniform sampler2D tHere;
  uniform vec2 uTexel;
  varying vec2 vUv;
  void main() {
    vec2 h = uTexel * 0.5;
    vec3 c = texture2D(tSrc, vUv + vec2(-h.x * 2.0, 0.0)).rgb;
    c += texture2D(tSrc, vUv + vec2(-h.x, h.y)).rgb * 2.0;
    c += texture2D(tSrc, vUv + vec2(0.0, h.y * 2.0)).rgb;
    c += texture2D(tSrc, vUv + vec2(h.x, h.y)).rgb * 2.0;
    c += texture2D(tSrc, vUv + vec2(h.x * 2.0, 0.0)).rgb;
    c += texture2D(tSrc, vUv + vec2(h.x, -h.y)).rgb * 2.0;
    c += texture2D(tSrc, vUv + vec2(0.0, -h.y * 2.0)).rgb;
    c += texture2D(tSrc, vUv + vec2(-h.x, -h.y)).rgb * 2.0;
    gl_FragColor = vec4(c / 12.0 + texture2D(tHere, vUv).rgb, 1.0);
  }
`,nh=`
  uniform sampler2D tSrc;
  uniform float uStrength;
  varying vec2 vUv;
  void main() {
    gl_FragColor = vec4(texture2D(tSrc, vUv).rgb * uStrength, 0.0);
  }
`;function rh(e){let t=(e=!1)=>new lr(1,1,{type:Ve,depthBuffer:e,magFilter:Me,minFilter:Me}),n=[t(!0),t(),t(),t()],r=[t(),t(),t()],i=new Z(new wo(2,2));i.frustumCulled=!1;let a=new qr;a.add(i);let o=new Bs(-1,1,1,-1,0,1),s=(e,t)=>new Po({vertexShader:zf,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1}),c=s(eh,{tSrc:{value:null},uTexel:{value:new q}}),l=s(th,{tSrc:{value:null},tHere:{value:null},uTexel:{value:new q}}),u=s(nh,{tSrc:{value:null},uStrength:{value:1}});Object.assign(u,{transparent:!0,blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201});let d=new X,f=(t,n)=>{i.material=t,e.setRenderTarget(n),e.render(a,o)};return{setSize(e,t){let[i,a]=[Math.max(1,Math.round(e/4)),Math.max(1,Math.round(t/4))];n.forEach((e,t)=>{e.setSize(i,a),t<r.length&&r[t].setSize(i,a),i=Math.max(1,i>>1),a=Math.max(1,a>>1)})},make(t,i){let a=e.getRenderTarget(),o=e.autoClear,s=e.getClearAlpha();e.getClearColor(d);let u=i.layers.mask;e.setClearColor(0,0),e.autoClear=!0,i.layers.set(3),e.setRenderTarget(n[0]),e.render(t,i),i.layers.mask=u;for(let e=1;e<n.length;e++)c.uniforms.tSrc.value=n[e-1].texture,c.uniforms.uTexel.value.set(1/n[e-1].width,1/n[e-1].height),f(c,n[e]);for(let e=r.length-1;e>=0;e--){let t=e===r.length-1?n[e+1]:r[e+1];l.uniforms.tSrc.value=t.texture,l.uniforms.tHere.value=n[e].texture,l.uniforms.uTexel.value.set(1/t.width,1/t.height),f(l,r[e])}e.setClearColor(d,s),e.setRenderTarget(a),e.autoClear=o},lay(t){let n=e.autoClear;e.autoClear=!1,u.uniforms.tSrc.value=r[0].texture,u.uniforms.uStrength.value=t,f(u,e.getRenderTarget()),e.autoClear=n},dispose(){for(let e of[...n,...r])e.dispose();i.geometry.dispose();for(let e of[c,l,u])e.dispose()}}}var ih=`precision highp float;
precision highp int;
precision highp sampler2D;
precision highp isampler2D;
precision highp usampler2D;
#define texture2D texture
uniform mat4 viewMatrix;
uniform vec3 cameraPosition;
`,ah=`${ih}#define attribute in
#define varying out
uniform mat4 modelMatrix;
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
uniform mat3 normalMatrix;
in vec3 position;
in vec3 normal;
in vec2 uv;
`,oh=`${ih}#define varying in
#define gl_FragColor drawnColor
layout(location = 0) out vec4 drawnColor;
`;function sh(e){return e.vertexShader=ah+e.vertexShader,e.fragmentShader=oh+e.fragmentShader,e.glslVersion=en,Object.assign(e,{isRawShaderMaterial:!0})}var ch=Math.PI*2,lh=40,uh=(e,t,n)=>[e*Math.cos(n),t,-e*Math.sin(n)],dh={facing:-24*Math.PI/180,over:.02,radius:.017,at:45*Math.PI/180,rise:.04,leader:.082};function fh(e,t){if(e.length<3)return e;let[n,r]=e[0],[i,a]=e[e.length-1],o=Math.hypot(i-n,a-r)||1e-9,s=0,c=0;for(let t=1;t<e.length-1;t++){let l=Math.abs((i-n)*(r-e[t][1])-(n-e[t][0])*(a-r))/o;l>s&&(s=l,c=t)}return s<=t?[e[0],e[e.length-1]]:[...fh(e.slice(0,c+1),t).slice(0,-1),...fh(e.slice(c),t)]}function ph(e,{turn:t=.5,crease:n=.3,run:r=.002,apart:i=8e-4,closed:a=!1}={}){let o=a?[...e,e[0]]:e,s=[0];for(let e=1;e<o.length;e++)s.push(s[e-1]+Math.hypot(o[e][0]-o[e-1][0],o[e][1]-o[e-1][1]));let c=s[s.length-1],l=Math.max(8,Math.round(c/25e-5)),u=c/l,d=[];for(let e=0,t=1;e<=l;e++){let n=Math.min(c,e*u);for(;t<o.length-1&&s[t]<n;)t++;let r=(n-s[t-1])/Math.max(1e-12,s[t]-s[t-1]);d.push([o[t-1][0]+(o[t][0]-o[t-1][0])*r,o[t-1][1]+(o[t][1]-o[t-1][1])*r])}let f=[];for(let e=0;e<l;e++){let t=Math.atan2(d[e+1][1]-d[e][1],d[e+1][0]-d[e][0]);e&&(t+=Math.round((f[e-1]-t)/ch)*ch),f.push(t)}let p=a?Math.round((f[l-1]-f[0])/ch)*ch:0,m=e=>a?f[(e%l+l)%l]+Math.floor(e/l)*p:f[Math.max(0,Math.min(l-1,e))],h=Math.max(1,Math.round(5e-4/u)),g=e=>m(e+h)-m(e-h),_=e=>Math.abs(g(e))>.03,v=0;if(a){for(;v<l&&_(v);)v++;if(v===l)return[]}let y=a?v+l:l,b=[];for(let e=v;e<y;e++){if(!_(e))continue;let n=Math.sign(g(e)),r=e;for(;r+1<y&&_(r+1)&&Math.sign(g(r+1))===n;)r++;let i=Math.abs(m(r+h)-m(e-h)),a=b[b.length-1];a&&a.way===n&&(e-a.j-1)*u<.006&&a.gentle&&i<t?(a.j=r,a.turned=Math.abs(m(r+h)-m(a.i-h)),a.many=!0):b.push({i:e,j:r,way:n,turned:i,many:!1,gentle:i<t}),e=r}let x=(e,t)=>{let n=0;for(;n*u<r&&(a||e+t*n>=0&&e+t*n<l)&&!_(e+t*n);)n++;return n*u>=r},S=[],C=e=>{let t=d[(Math.round(e)%l+l)%l];t[0]>.002&&!S.some(e=>Math.hypot(t[0]-e[0],t[1]-e[1])<i)&&S.push(t)};for(let e of b){let r=x(e.i-1,-1),i=x(e.j+1,1);!e.many&&(e.j-e.i+1)*u<=.004?(e.turned>t||e.turned>n&&r&&i)&&C((e.i+e.j+1)/2):e.turned>.3&&(r&&C(e.i+h),i&&C(e.j+1-h))}return S}function mh(){let e=new Float32Array(ue*3),t=I.golden*Math.PI/180;for(let n=1;n<=ue;n++){let r=I.radius*Math.sqrt((n-.5)/ue);e.set([r*Math.cos(n*t),r*Math.sin(n*t),n/ue],(n-1)*3)}return e}var hh={descent:1},gh={body:.05,room:.12},_h=(e,t)=>e+Math.max(t,0)*hh.descent,vh=.12,yh=.62;function bh(e,t=7){let n=[],r=c(t),i=(t,i,a=!1)=>{let o=t.length,s=a?o:o-1,c=[0];for(let e=1;e<=s;e++){let[n,r]=[t[e-1],t[e%o]];c.push(c[e-1]+Math.hypot(r[0]-n[0],r[1]-n[1],r[2]-n[2]))}let l=c[s]||1,u=e??-(.004+.018*r()),d=e=>a?1-Math.abs(1-2*e):e;for(let e=0;e<s;e++)n.push(...t[e],...t[(e+1)%o],i,d(c[e]/l),d(c[e+1]/l),u)};return{out:n,line:i,ring:(e,t,n,a=200)=>{let o=r()*ch;i(Array.from({length:a},(n,r)=>uh(e,t,o+r/a*ch)),n,!0)},meridian:(e,t,n)=>i(e.map(([e,n])=>uh(e,n,t)),n),ridges:(e,t,n,r)=>{for(let a=0;a<lh;a++)i(Array.from({length:13},(r,i)=>uh(e,n+(t-n)*i/12,a/lh*ch)),r)}}}function xh(e){let t=Math.max(...e.bowl.outline.map(e=>e[0])),n=Math.max(...e.bowl.outline.map(e=>e[1])),r=bh(void 0,11);for(let[t,n]of ph(e.bowl.outline,{turn:.45}))r.ring(t,n,.6);let i=fh(e.bowl.outline,4e-5);for(let e=0;e<4;e++)r.meridian(i,e/4*ch+.39,.3);r.ridges(t,.014,n-.003,.15);let a=bh(void 0,23),o=Math.max(...e.lid.outline.map(e=>e[1]));for(let[t,n]of ph(e.lid.outline,{closed:!0}))a.ring(t,n,.9);let s=fh(e.lid.outline,4e-5);for(let e=0;e<4;e++)a.meridian([...s,s[0]],e/4*ch+.39,.34);a.ridges(t,.003,o-.009,.2);let c=e.lid.loop,l=(e,t,n)=>{let[r,,i]=uh(c.wall+t,n,c.at);return[r-e*Math.sin(c.at),n,i-e*Math.cos(c.at)]},u=[[c.top,c.w[0],c.way[0]],[c.top-c.h,c.w[1],c.way[1]]];a.line([l(-c.w[0]/2,c.out,c.top),l(c.w[0]/2,c.out,c.top),l(c.w[1]/2,c.out,c.top-c.h),l(-c.w[1]/2,c.out,c.top-c.h)],.8,!0);for(let[e,t,n]of u){for(let n of[-1,1])a.line([l(n*t/2,0,e),l(n*t/2,c.out,e)],.8);a.line([l(-n/2,0,e),l(-n/2,c.depth,e),l(n/2,c.depth,e),l(n/2,0,e)],.6)}for(let[t,n]of ph(e.lid.bezel,{run:.001,apart:4e-4,closed:!0}))a.ring(t,n,.5);let d=bh(),[,f]=e.lid.plate;d.ring(f[0],f[1],1);let p=bh(yh),m=e.rest.lid_top+dh.over,[h,g]=[Math.cos(dh.facing)*t,Math.sin(dh.facing)*t];p.line([[-h,m,-g],[h,m,g]],1);for(let t of[-1,1])p.line([[t*h,e.rest.lid_top-.012,t*g],[t*h,m+.004,t*g]],.6),p.line([[t*h*.965,m-.002,t*g*.965],[t*h*1.035,m+.002,t*g*1.035]],1);let _=bh(.7),v=e.rest.lid_top+dh.rise,y=uh(dh.radius,e.rest.sieve_y+.003,dh.at),b=uh(dh.radius,v,dh.at);_.line([y,b],1);for(let e of[-1,1])_.line([b,uh(dh.radius+e*.0022,v-.006,dh.at)],1);_.line([uh(dh.radius,v-.014,dh.at),uh(dh.leader,v-.014,dh.at)],.7);let x=bh();for(let[t,n]of ph(e.holder.outline,{closed:!0}))x.ring(t,n,.6,120);let S=fh(e.holder.outline,5e-5);for(let e=0;e<4;e++)x.meridian([...S,S[0]],e/4*ch+.39,.3);let C=bh();for(let[t,n]of ph(e.chasen.handle))C.ring(t,n,.6,96);let w=fh(e.chasen.outer,8e-5),T=fh(e.chasen.inner,8e-5);for(let e=0;e<30;e++)C.meridian(w,e/30*ch,.22);for(let e=0;e<15;e++)C.meridian(T,e/15*ch+.1,.14);let E=bh(),D=e.spoon.slices;for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,1]])E.line(D.map(([n,r,i,a,o])=>[n+e*a,r,i+t*o]),.6);return D.forEach(([e,t,n,r,i],a)=>{a%6&&a!==D.length-1||E.line([[e-r,t,n-i],[e+r,t,n-i],[e+r,t,n+i],[e-r,t,n+i]],.35,!0)}),{bowl:r.out,lid:a.out,plate:d.out,marks:p.out,lift:_.out,holder:x.out,chasen:C.out,spoon:E.out}}var Sh=.09/2+.025/2,Ch=.03,wh=`
  uniform float uFloor;
  uniform float uScan;
  uniform vec2 uAxis;
  uniform vec4 uPrint;
  uniform mat4 uCrossVP;
  ${jf}
  float cellHash(vec3 c) { return fract(sin(dot(c, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
  float valueNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = cellHash(vec3(i, 0.0));
    float b = cellHash(vec3(i + vec2(1.0, 0.0), 0.0));
    float c = cellHash(vec3(i + vec2(0.0, 1.0), 0.0));
    float d = cellHash(vec3(i + vec2(1.0, 1.0), 0.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }
  // how far the wave has come past a point (metres; under 0, still to come): out along the table from the set's foot
  // and up from it, ragged by a noise of the room drawn slant through it
  float passed(vec3 w) {
    // (the way out, plan 58 and cross.ts: in the frame, a noise spreading out from its middle; outside its edge, at
    // uPrint.x, the drawing still. In the edge's own measure, where the frame is passed from 0 to 1)
    if (uPrint.w > 0.5) {
      vec4 c = uCrossVP * vec4(w, 1.0);
      return crossAt(c.xy / c.w * 0.5 + 0.5) - uPrint.x;
    }
    float r = length(w.xz - uAxis);
    float up = max(w.y - uFloor, 0.0);
    vec2 slant = vec2(w.x + w.y * 0.7, w.z - w.y * 0.4);
    float rag = (valueNoise(slant * 14.0) - 0.5) * 0.09 + (valueNoise(slant * 43.0) - 0.5) * 0.025;
    return uScan - r - up * ${hh.descent.toFixed(3)} - rag * smoothstep(0.02, 0.14, r + up);
  }
`,Th={uScan:{value:-1e3},uAxis:{value:new q},uFloor:{value:0},uPrint:{value:new sr},uCross:{value:new sr},uCrossVP:{value:new Y},tCrossField:{value:If()}},Eh=e=>`
  if (uPrint.w > 0.5) {
    // (on the way out, where the drawing is still whole over it)
    if (passed(${e}) > ${.05.toFixed(3)}) {
      gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);
      return;
    }
  } else if (uScan > -100.0) {
    vec3 litAt = ${e};
    float litLead = uScan - length(litAt.xz - uAxis) - max(litAt.y - uFloor, 0.0) * ${hh.descent.toFixed(3)};
    if (litLead > 0.0595 || (litLead > -0.0555 && passed(litAt) > 0.002)) {
      gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);
      return;
    }
  }
`,Dh=6,Oh=`
  attribute vec3 other;
  attribute vec3 side;
  attribute vec3 trace;
  uniform vec2 uRes;
  uniform float uRadius;
  uniform float uDof;
  uniform float uFocus;
  uniform float uGlowPass;
  varying float vAcross;
  varying float vBright;
  varying float vFar;
  varying float vT;
  varying float vStart;
  varying float vSoft;
  varying vec3 vWorld;
  void main() {
    vec4 wa = modelMatrix * vec4(position, 1.0);
    vec4 wb = modelMatrix * vec4(other, 1.0);
    vec4 ma = viewMatrix * wa;
    vec4 mb = viewMatrix * wb;
    // (a line that runs past the lens, a beam up over the camera, is cut where it passes it: beyond, a point projects
    // to nothing)
    float lens = 0.03;
    if (ma.z > -lens && mb.z > -lens) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      return;
    }
    float ta = 0.0;
    float tb = 1.0;
    if (ma.z > -lens) ta = (-lens - ma.z) / (mb.z - ma.z);
    if (mb.z > -lens) tb = (-lens - ma.z) / (mb.z - ma.z);
    vec4 w0 = wa;
    vec4 w1 = wb;
    wa = mix(w0, w1, ta);
    wb = mix(w0, w1, tb);
    vec4 m0 = ma;
    ma = mix(m0, mb, ta);
    mb = mix(m0, mb, tb);
    // a hair nearer the lens than the surface it lies on
    ma.xyz -= normalize(ma.xyz) * 0.0007;
    mb.xyz -= normalize(mb.xyz) * 0.0007;
    vec4 a = projectionMatrix * ma;
    vec4 b = projectionMatrix * mb;
    vec2 d = (b.xy / b.w - a.xy / a.w) * uRes;
    d /= max(length(d), 1e-4);
    vec4 p = mix(a, b, side.x);
    // (out of the focus, a line spreads as a lens spreads it: wider and fainter)
    float far = length(mix(ma.xyz, mb.xyz, side.x));
    // (spread no more than a few times: wider, a beam by the lens would fill the frame, many times over, for nothing)
    vSoft = min(uDof * abs(1.0 - uFocus / max(far, 0.01)), 4.0);
    // (into the glow, smaller and unsmoothed, as many times as wide: never thinner than its pixels)
    p.xy += vec2(-d.y, d.x) * side.y * uRadius * (1.0 + vSoft) * mix(1.0, ${Dh.toFixed(1)}, uGlowPass) * 2.0 / uRes * p.w;
    gl_Position = p;
    vAcross = side.y;
    vBright = side.z;
    vT = mix(trace.x, trace.y, mix(ta, tb, side.x));
    vStart = trace.z;
    vWorld = mix(wa.xyz, wb.xyz, side.x);
    vFar = length(mix(ma.xyz, mb.xyz, side.x));
  }
`,kh=`
  uniform float uRadius;
  uniform float uCore;
  uniform float uGain;
  uniform float uOwn;
  uniform float uHead;
  uniform float uBloom;
  uniform float uGlowPass;
  uniform vec3 uColor;
  uniform vec2 uFog;
  uniform float uMist;
  uniform float uTrail;
  uniform float uErase;
  varying float vAcross;
  varying float vBright;
  varying float vFar;
  varying float vT;
  varying float vStart;
  varying float vSoft;
  varying vec3 vWorld;
  ${wh}
  void main() {
    // (into the glow, as many times as wide and as much fainter, its edge as soft in the glow's own pixels)
    float wide = mix(1.0, ${Dh.toFixed(1)}, uGlowPass);
    float r = uRadius * (1.0 + vSoft) * wide;
    float c = uCore * (1.0 + vSoft) * wide;
    float d = abs(vAcross) * r;
    float core = (1.0 - smoothstep(c - 0.6 * wide, c + 0.6 * wide, d)) / (1.0 + 0.6 * vSoft) / wide;
    float halo = exp(-d * d / (r * r * 0.16)) * 0.13 / wide;
    float on;
    float head;
    if (vStart < 0.0 && uPrint.w > 0.5) {
      float e = passed(vWorld);
      if (uMist > 0.0) {
        // on the way out of the drawing (cross.ts), the room's beams: ahead of the noise spreading out from the
        // frame's middle, each lit for its own reach (its lag is its chance), brightest at the edge, which takes it
        // as it passes: a dash run out along it
        float reach = uCross.z * (0.3 + 1.2 * fract(-vStart * 97.13));
        on = smoothstep(-0.004, 0.0, e) * (1.0 - smoothstep(0.5 * reach, reach, e));
        head = on * exp(-max(e, 0.0) / 0.02);
        on *= mix(uTrail, 1.0, exp(-max(e, 0.0) / (0.35 * reach)));
      } else {
        // (the set's own lines that the way in's front showed: whole, till the edge takes them)
        on = smoothstep(-0.004, 0.004, e);
        head = 0.0;
      }
    } else if (vStart < 0.0) {
      // shows where the wave has passed, this far behind it; bright as it comes, settling (to uTrail of it, for the
      // room's beams)
      float p = passed(vWorld) + vStart;
      on = smoothstep(0.0, 0.003, p) * mix(uTrail, 1.0, exp(-max(p, 0.0) / 0.25));
      head = smoothstep(0.0, 0.003, p) * exp(-max(p, 0.0) / 0.025);
      // and taken back along itself, as a stroke's dash offset takes it: from its foot, the rest running on to its
      // far end, out of the frame; each in its turn (its lag is its chance) and eased as a dash is
      if (uErase > 0.0) {
        float turn = clamp((-vStart - 0.01) / 0.05, 0.0, 1.0);
        float e = clamp((uErase - 0.4 * turn) / 0.6, 0.0, 1.0);
        e = e * e * (3.0 - 2.0 * e);
        float cut = e * 1.03 - 0.015;
        on *= smoothstep(cut, cut + 0.015, vT);
      }
    } else {
      // traced along itself once the scan has passed it
      float p = (uScan - vStart) / ${vh};
      float behind = p - vT;
      on = smoothstep(-0.002, 0.0, behind);
      // (and on the way out, gone inside the edge)
      if (uPrint.w > 0.5) on *= smoothstep(-0.004, 0.004, passed(vWorld));
      head = on * exp(-max(behind, 0.0) / 0.05) * step(p, 1.15);
    }
    // (far off, the set's lines dim; the room's beams go into its haze)
    float far = mix(1.0, 0.42, smoothstep(uFog.x, uFog.y, vFar)) * exp(-uMist * max(vFar - 0.3, 0.0));
    float a = (core + halo * (1.0 + 4.0 * head)) * vBright * uGain * uOwn * far * on * (1.0 + 3.0 * head * uHead);
    // (into the glow: the set's own share of it, and the pen's tip whole)
    a *= mix(1.0, min(1.0, uBloom + head * uHead), uGlowPass);
    gl_FragColor = vec4(uColor * a, a);
  }
`,Ah=`
  attribute vec3 corner;
  uniform float uSize;
  varying vec2 vAt;
  varying float vOrder;
  varying vec3 vWorld;
  void main() {
    vAt = corner.xy;
    vOrder = corner.z;
    vec4 w = modelMatrix * vec4(position + vec3(corner.x, 0.0, corner.y) * uSize, 1.0);
    vWorld = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`,jh=`
  uniform float uLit;
  uniform vec3 uColor;
  varying vec2 vAt;
  varying float vOrder;
  varying vec3 vWorld;
  ${wh}
  void main() {
    float d = length(vAt);
    float w = fwidth(d);
    // (never under a pixel and a half across: smaller, a thousand of them beat against the pixels. A far hole is
    // wider and fainter by as much)
    float r = clamp(0.8 * w, 0.45, 0.95);
    float disc = (1.0 - smoothstep(r - w, r + w, d)) * 0.2025 / (r * r);
    float halo = exp(-d * d * 5.0) * 0.22;
    float on = step(vOrder, uLit * 1.0005);
    // the ones just lit burn brighter
    float head = smoothstep(uLit - 0.05, uLit, vOrder) * on * step(uLit, 0.999);
    float a = (disc + halo) * on * (0.9 + 2.0 * head);
    // (on the way out, gone inside the edge)
    if (uPrint.w > 0.5) a *= smoothstep(-0.004, 0.004, passed(vWorld));
    gl_FragColor = vec4(uColor * a, a);
  }
`,Mh=`
  varying vec3 vNormalV;
  varying vec3 vToEye;
  varying vec3 vWorld;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vNormalV = normalMatrix * normal;
    vToEye = -mv.xyz;
    vWorld = (modelMatrix * vec4(position, 1.0)).xyz;
    gl_Position = projectionMatrix * mv;
  }
`,Nh=`
  uniform vec3 uColor;
  uniform vec3 uAccent;
  uniform float uShell;
  uniform float uLaser;
  uniform float uGlowPass;
  varying vec3 vNormalV;
  varying vec3 vToEye;
  varying vec3 vWorld;
  ${wh}
  void main() {
    // (the front's noise only where it can tip what is drawn, as litGone: the plain ring first. Over ${Ch} m
    // ahead of the front the wall gives nothing (its edge's light under a 1/255 of a frame, the column's walls summed);
    // over ${Ch} m behind the band only its plain glass. Its many walls deep took 3 ms of the wave's way in)
    bool ring = uPrint.w < 0.5;
    float lead = uScan - length(vWorld.xz - uAxis) - max(vWorld.y - uFloor, 0.0) * ${hh.descent.toFixed(3)};
    if (ring && lead < -${.0875.toFixed(4)}) discard;
    // (into the glow only its light, where the wave is or has just been: the glass there is too faint to glow, and the
    // column is a fine mesh many walls deep)
    if (uGlowPass > 0.5 && ring && lead > ${(gh.body+.002+Sh).toFixed(4)}) discard;
    float e = ring && lead > ${(gh.body+Ch+Sh).toFixed(4)} ? lead : passed(vWorld);
    if (uGlowPass > 0.5 && (e < -0.015 || e > ${gh.body} + 0.002)) discard;
    float gone = step(0.0, e);
    float past = max(e, 0.0);
    float f = 1.0 - abs(dot(normalize(vNormalV), normalize(vToEye)));
    float glass = pow(f, 3.0) * 0.085 * uShell * gone;
    // where the wave has just passed the clay is light, in streaks up it, dying back to the glass behind
    float band = gone * pow(1.0 - smoothstep(0.0, ${gh.body}, past), 2.0);
    float streak = band > 0.0 ? 0.45 + 0.55 * valueNoise(vec2((vWorld.x + vWorld.z) * 260.0, vWorld.y * 18.0)) : 0.0;
    float edge = exp(-abs(e) / 0.003);
    // (the walls one behind another each take it: the far ones hardly, or the column burns white through)
    float face = gl_FrontFacing ? 1.0 : 0.12;
    // (and into the glow a third of it: the column is many walls deep)
    float light = (band * streak * 0.2 + edge * 0.45) * uLaser * face * mix(1.0, 0.3, uGlowPass);
    float a = glass * (1.0 - 0.9 * uGlowPass) + light;
    gl_FragColor = vec4(mix(uColor, mix(uAccent, uColor, 0.6), band) * a, a);
  }
`,Ph=`
  varying vec3 vWorld;
  void main() {
    vec4 w = modelMatrix * vec4(position, 1.0);
    vWorld = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`,Fh=`
  varying vec3 vWorld;
  ${wh}
  void main() {
    float kept = passed(vWorld) > 0.0 ? 0.0 : 1.0;
    // (on the way out, softly across the noise's edge)
    if (uPrint.w > 0.5) kept = smoothstep(-${kf.toFixed(3)}, ${kf.toFixed(3)}, -passed(vWorld));
    gl_FragColor = vec4(0.0, 0.0, 0.0, kept);
  }
`,Ih=e=>(e.transparent=!0,e.blending=5,e.blendSrc=201,e.blendDst=201,e.depthWrite=!1,e.side=2,e.toneMapped=!1,sh(e));function Lh(e){let t=e.length/10,n=new Float32Array(t*12),r=new Float32Array(t*12),i=new Float32Array(t*12),a=new Float32Array(t*12),o=new Uint32Array(t*6);for(let s=0;s<t;s++){let t=e.slice(s*10,(s+1)*10);for(let e=0;e<4;e++)n.set(t.slice(0,3),s*12+e*3),r.set(t.slice(3,6),s*12+e*3),i.set([e>>1,(e&1)*2-1,t[6]],s*12+e*3),a.set(t.slice(7,10),s*12+e*3);o.set([s*4,s*4+1,s*4+2,s*4+2,s*4+1,s*4+3],s*6)}let s=new Vi;return s.setAttribute(`position`,new Ei(n,3)),s.setAttribute(`other`,new Ei(r,3)),s.setAttribute(`side`,new Ei(i,3)),s.setAttribute(`trace`,new Ei(a,3)),s.setIndex(new Ei(o,1)),s}var Rh=()=>({uRes:{value:new q(1,1)},uRadius:{value:7},uCore:{value:1},uScan:{value:99},uHead:{value:0},uFog:{value:new q(1,2)},uFloor:{value:0},uAxis:{value:new q},uGlowPass:{value:0},uPrint:{value:new sr},uCross:{value:new sr(0,1,0,0)},uCrossVP:{value:new Y},tCrossField:{value:If()}});function zh(e,t,n,r=.3,i){let a=Lh(e),o={value:1},s=(e,a)=>Ih(new Po({vertexShader:Oh,fragmentShader:kh,uniforms:{...n,uGain:{value:a},uOwn:o,uBloom:{value:r},uColor:{value:t},uMist:{value:i?.mist??0},uDof:{value:i?.dof??0},uFocus:i?.focus??{value:1},uTrail:{value:i?.trail??1},uErase:i?.erase??{value:0}},depthTest:!i,depthFunc:e})),c=(e,t)=>{let n=new Z(a,e);return n.frustumCulled=!1,n.matrixAutoUpdate=!1,n.renderOrder=t,n},l=c(s(3,1),3),u=i?null:c(s(6,.22),2);return{meshes:u?[u,l]:[l],gain:o,dispose(){a.dispose(),u&&u.material.dispose(),l.material.dispose()}}}function Bh(e,t,n){let r=mh(),i=new Float32Array(ue*12),a=new Float32Array(ue*12),o=new Uint32Array(ue*6);for(let t=0;t<ue;t++){for(let n=0;n<4;n++)i.set([r[t*3],e,-r[t*3+1]],t*12+n*3),a.set([(n&1)*2-1,(n>>1)*2-1,r[t*3+2]],t*12+n*3);o.set([t*4,t*4+1,t*4+2,t*4+2,t*4+1,t*4+3],t*6)}let s=new Vi;s.setAttribute(`position`,new Ei(i,3)),s.setAttribute(`corner`,new Ei(a,3)),s.setIndex(new Ei(o,1));let c={value:0},l=Ih(new Po({vertexShader:Ah,fragmentShader:jh,uniforms:{uLit:c,uSize:{value:I.hole/2/.45},uColor:{value:t},uFloor:n.uFloor,uScan:n.uScan,uAxis:n.uAxis,uPrint:n.uPrint,uCross:n.uCross,uCrossVP:n.uCrossVP,tCrossField:n.tCrossField},depthTest:!1})),u=new Z(s,l);return u.frustumCulled=!1,u.matrixAutoUpdate=!1,u.renderOrder=4,{mesh:u,lit:c,dispose(){s.dispose(),l.dispose()}}}function Vh(e,t,n,r){return Ih(new Po({vertexShader:Mh,fragmentShader:Nh,uniforms:{uColor:{value:e},uAccent:{value:t},uShell:n.glass,uLaser:n.laser,uFloor:r.uFloor,uScan:r.uScan,uAxis:r.uAxis,uPrint:r.uPrint,uCross:r.uCross,uCrossVP:r.uCrossVP,tCrossField:r.tCrossField,uGlowPass:r.uGlowPass},depthTest:!1}))}function Hh(e){return sh(new Po({vertexShader:Ph,fragmentShader:Fh,uniforms:{uFloor:e.uFloor,uScan:e.uScan,uAxis:e.uAxis,uPrint:e.uPrint,uCross:e.uCross,uCrossVP:e.uCrossVP,tCrossField:e.tCrossField},transparent:!0,blending:5,blendSrc:200,blendDst:201,blendSrcAlpha:201,blendDstAlpha:200,depthTest:!0,depthFunc:3,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-4}))}var Uh=()=>({c:new J,x:new J(1,0,0),y:new J(0,1,0),n:new J(0,0,1),l:new J}),Wh=[Uh(),Uh(),Uh(),Uh()],Gh={glazeC:{value:Wh.map(e=>e.c)},glazeX:{value:Wh.map(e=>e.x)},glazeY:{value:Wh.map(e=>e.y)},glazeN:{value:Wh.map(e=>e.n)},glazeL:{value:Wh.map(e=>e.l)},glazeBar:{value:new q(.008,1)}},Kh=new J(0,.09,0),qh=[{at:[-.55,.3,.75],half:[.08,.45],light:[10.5,9.9,8.9]},{at:[.75,.3,.45],half:[.05,.45],light:[4.6,4.6,4.8]},{at:[.12,1.3,.2],half:[.42,.3],light:[3.4,3.5,3.6]}],Jh=[8.5,9,9.6],Yh=new J(0,1,0),Xh=new J(0,0,1);function Zh(e,t,n,r,i){e.c.copy(t),e.n.copy(n).sub(t).normalize(),e.x.crossVectors(Math.abs(e.n.y)>.9?Xh:Yh,e.n).normalize(),e.y.crossVectors(e.n,e.x).normalize(),e.x.multiplyScalar(r),e.y.multiplyScalar(i)}var Qh=new J;qh.forEach((e,t)=>Zh(Wh[t+1],Qh.fromArray(e.at),Kh,e.half[0],e.half[1]));function $h(e,t,n){let r=Wh[0];Qh.copy(t.c).addScaledVector(e,-(t.dist??1.1)),Zh(r,Qh,t.c,t.w/2,t.h/2),r.l.fromArray(Jh).multiplyScalar(n),qh.forEach((e,t)=>Wh[t+1].l.fromArray(e.light).multiplyScalar(n)),Gh.glazeBar.value.set(t.bar/2,t.cols===2?t.bars:0)}var eg=`
  uniform vec3 glazeC[4];
  uniform vec3 glazeX[4];
  uniform vec3 glazeY[4];
  uniform vec3 glazeN[4];
  uniform vec3 glazeL[4];
  uniform vec2 glazeBar;
  // how much of a stretch 2h long, x off its middle, a blur 2s wide lets through
  float glazeBox(float x, float h, float s) {
    return clamp(min(x + h, s) - max(x - h, -s), 0.0, 2.0 * min(h, s)) / (2.0 * s);
  }
  // the cards' light as a mirror of roughness a at P sends it along R (all in the world)
  vec3 glazeCards(vec3 P, vec3 R, float a) {
    vec3 sum = vec3(0.0);
    for (int i = 0; i < 4; i++) {
      float d = -dot(R, glazeN[i]);
      float t = dot(P - glazeC[i], glazeN[i]) / max(d, 1e-4);
      if (d <= 0.0 || t <= 0.0) continue;
      vec3 q = P + R * t - glazeC[i];
      float hx = length(glazeX[i]);
      float hy = length(glazeY[i]);
      float x = dot(q, glazeX[i]) / hx;
      float y = dot(q, glazeY[i]) / hy;
      float s = t * (0.006 + 1.7 * a * a);
      float on = glazeBox(x, hx, s) * glazeBox(y, hy, s);
      if (i == 0) on *= 1.0 - glazeBar.y * glazeBox(x, glazeBar.x, s);
      sum += glazeL[i] * on * smoothstep(0.0, 0.2, d);
    }
    return sum;
  }
`,tg={kinari:{fleck:.85,fleckColor:Rf(.12,.08,.048),grain:.085,rough:.68,coat:.9,coatRough:.24,pool:Rf(.86,.865,.855),thin:Rf(.94,.84,.71)},ame:{fleck:.45,fleckColor:Rf(.03,.012,.005),grain:.07,rough:.62,coat:1,coatRough:.2,pool:Rf(.4,.34,.32),thin:Rf(1.9,2.4,2.6)},sumi:{fleck:.35,fleckColor:Rf(.07,.05,.035),grain:.04,rough:.62,coat:1,coatRough:.22,pool:Rf(.5,.5,.5),thin:Rf(4.2,3.2,2.4)}},ng={round:40,deep:75e-5,from:[.009,.019],to:[.1735,.1815],out:[.0527,.0547],wall:[.0562,.0566]},rg={clayTea:{value:new sr},clayFroth:{value:new X}},ig=.86,ag=3e-5,og=`
  varying vec3 vClay;
  varying vec3 vClayW;
  uniform mat4 modelMatrix;
  ${eg}
  // the part's place in the column (its origin over the column's foot, metres), whether it is fluted
  uniform vec2 clayPart;
  uniform vec2 clayCoat;
  uniform vec3 clayPool;
  uniform vec3 clayThin;
  vec3 clayCoatN;
  float clayCoatAmt;
  float clayCoatRough;
  uniform float clayFleck;
  uniform vec3 clayFleckColor;
  uniform float clayGrain;
  uniform float clayRough;
  uniform float clayBareRough;
  uniform vec3 claySeam;
  uniform vec4 clayTea;
  uniform vec3 clayFroth;
  float clayHash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }
  float clayNoise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(clayHash(i), clayHash(i + vec3(1, 0, 0)), f.x), mix(clayHash(i + vec3(0, 1, 0)), clayHash(i + vec3(1, 1, 0)), f.x), f.y),
      mix(mix(clayHash(i + vec3(0, 0, 1)), clayHash(i + vec3(1, 0, 1)), f.x), mix(clayHash(i + vec3(0, 1, 1)), clayHash(i + vec3(1, 1, 1)), f.x), f.y),
      f.z);
  }
  // at most one fleck in a cell, wholly inside it (so no neighbour is looked up); its edge as soft as a pixel, and one
  // smaller than a pixel fades to its share of it
  float clayFlecks(vec3 p, float cell, float chance, float fw) {
    vec3 q = p / cell;
    vec3 c = floor(q);
    float r = mix(0.07, 0.24, pow(clayHash(c + 31.7), 3.0));
    vec3 centre = c + r + vec3(clayHash(c), clayHash(c + 11.3), clayHash(c + 23.9)) * (1.0 - 2.0 * r);
    float aa = max(fw / cell, 1e-4);
    float on = step(1.0 - chance, clayHash(c + 47.1));
    return on * (1.0 - smoothstep(r - aa, r + aa, length(q - centre))) * clamp(r / aa, 0.0, 1.0);
  }
  // a height (metres) as a tilt of the normal, from its change across the pixel (Mikkelsen's surface gradient)
  vec3 clayRelief(vec3 pos, vec3 n, float h, float face) {
    vec3 sx = dFdx(pos);
    vec3 sy = dFdy(pos);
    vec3 r1 = cross(sy, n);
    vec3 r2 = cross(n, sx);
    float det = dot(sx, r1) * face;
    vec3 grad = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2);
    return normalize(abs(det) * n - grad);
  }
`,sg=e=>e.toFixed(6),cg=`
  {
    float fw = length(fwidth(vClay));
    // ORM red: glazed (1) or the bare foot (0); green: the baked roughness (gloss inside the bowl, satin outside)
    float glazed = texelRoughness.r;
    float gloss = 1.0 - smoothstep(0.10, 0.20, texelRoughness.g);
    // the part's own space: the column's axis is y
    mat3 toView = mat3(viewMatrix) * mat3(modelMatrix);
    vec3 nGeo = normalize(nonPerturbedNormal * toView);
    float r = length(vClay.xz);
    vec2 er = vClay.xz / max(r, 1e-5);
    // the shinogi: where round the column this point is, and from that the wall's true slope
    float pooled = 0.0;
    if (clayPart.y > 0.5) {
      float zc = vClay.y + clayPart.x;
      float t2 = 2.0 * fract(atan(vClay.z, vClay.x) * ${sg(ng.round/(2*Math.PI))}) - 1.0;
      float hollow = 1.0 - t2 * t2;
      float fluted = smoothstep(${sg(ng.from[0])}, ${sg(ng.from[1])}, zc) * (1.0 - smoothstep(${sg(ng.to[0])}, ${sg(ng.to[1])}, zc))
        * smoothstep(${sg(ng.out[0])}, ${sg(ng.out[1])}, r + ${sg(ng.deep)} * hollow)
        * (1.0 - smoothstep(${sg(ng.wall[0])}, ${sg(ng.wall[1])}, r))
        * smoothstep(0.55, 0.9, dot(nGeo.xz, er));
      // a ridge is as round as a carved one (a fifth of a millimetre), or as a pixel is wide
      float dt = ${sg(ng.round/Math.PI)} * length(fwidth(vClay.xz)) / max(r, 1e-4);
      float flank = 1.0 - smoothstep(1.0 - max(0.05, 1.5 * dt), 1.0, abs(t2));
      float slope = ${sg(4*ng.deep*ng.round/(2*Math.PI))} / max(r, 1e-4) * t2 * flank;
      float flat_ = sqrt(max(1.0 - nGeo.y * nGeo.y, 0.0));
      vec3 nFlute = vec3(er.x, 0.0, er.y) * flat_ - vec3(-er.y, 0.0, er.x) * (slope * flat_) + vec3(0.0, nGeo.y, 0.0);
      normal = normalize(mix(normal, normalize(toView * nFlute), fluted));
      // the glaze pools in a groove and breaks thin on a ridge
      pooled = fluted * glazed * smoothstep(0.35, 1.0, hollow);
      float broke = fluted * glazed * smoothstep(1.0 - max(0.16, 2.0 * dt), 0.98, abs(t2));
      diffuseColor.rgb *= mix(vec3(1.0), clayPool, 0.55 * pooled);
      diffuseColor.rgb *= mix(vec3(1.0), clayThin, 0.32 * broke);
    }

    // the glaze's own surface is the wall under it
    vec3 under = normalize(normal);
    clayCoatAmt = glazed * mix(clayCoat.x, 1.0, gloss);
    clayCoatRough = mix(clayCoat.y, 0.07, gloss) - 0.04 * pooled;

    // the clay's mottle at two scales (about 1 and 0.3 mm), the finer fading out as it nears a pixel
    float fine = 1.0 - smoothstep(0.3, 0.7, fw * 3200.0);
    float g1 = clayNoise(vClay * 900.0);
    float g2 = mix(0.5, clayNoise(vClay * 3200.0), fine);
    float grain = (g1 - 0.5) * 0.65 + (g2 - 0.5) * 0.45;
    diffuseColor.rgb *= 1.0 + clayGrain * grain * mix(2.2, 1.0, glazed);
    // iron flecks at three sizes: a few up to a millimetre, many fine ones, a dust of pinpoints
    float fl = max(clayFlecks(vClay, 0.0045, 0.3, fw), clayFlecks(vClay.zxy + 0.37, 0.0016, 0.42, fw) * 0.8);
    fl = max(fl, clayFlecks(vClay.yzx + 0.71, 0.0009, 0.38, fw) * 0.55);
    diffuseColor.rgb = mix(diffuseColor.rgb, clayFleckColor, fl * mix(0.9, clayFleck, glazed));
    roughnessFactor = mix(clayBareRough, clayRough, glazed);
    float h = (g1 * 0.45 + g2 * 0.55 - fl * 0.4) * ${ag.toFixed(6)} * mix(1.6, 1.0, glazed);
    normal = clayRelief(-vViewPosition, normal, h, faceDirection);
    // and a little of the body's relief comes through it, as a fired glaze is never quite flat: it shows only in
    // what the glaze mirrors, a straight light's picture not quite straight
    // (not where it is glossy: there every grain of it would break a light's edge into frost)
    clayCoatN = normalize(mix(under, normal, 0.12 * (1.0 - gloss)));

    // What the whisking leaves on the wall above the tea, as photographs of a bowl show it (2026-11-30): never a
    // band of froth (that was a stripe painted round the bowl, Leonid: "не надто реалістична"), but
    // - at the tea's edge a collar of froth a millimetre or two high, its top a row of small bubbles stuck to the
    //   glaze, which settles as it drains;
    // - over it, as high as the whisk's waves wetted the wall (four to nine millimetres, in long uneven arcs), a thin
    //   film, a yellowish green you see the glaze through: streaked down the wall where it drains, a tide line here
    //   and there where a wave stopped, and here and there a drop running down with a wet trail behind it;
    // - a few dark specks of the powder stuck in it.
    if (clayTea.y > 0.001) {
      float above = vClay.y - clayTea.x;
      float inside = smoothstep(0.3, 0.7, -dot(nGeo.xz, er));
      if (inside > 0.01 && above > -0.0015 && above < 0.012) {
        float around = atan(vClay.z, vClay.x) * r;
        float age = clayTea.z;
        float reach = (0.004 + 0.004 * clayNoise(vec3(around * 110.0, 0.0, 1.7))
          + 0.001 * clayNoise(vec3(around * 480.0, 3.1, 0.0))) * clayTea.y;
        float wetted = (1.0 - smoothstep(reach - 0.0007, reach, above)) * step(-0.0015, above);
        // (streaks: a noise drawn out down the wall; tide lines: thin, a little darker, two arcs under the reach)
        float streak = clayNoise(vec3(around * 1500.0, above * 70.0, 4.0));
        float tide = 0.0;
        for (int k = 0; k < 2; k++) {
          float at = reach * (0.45 + 0.25 * float(k) + 0.12 * clayNoise(vec3(around * 260.0, float(k) * 7.0, 2.0)));
          tide = max(tide, 1.0 - smoothstep(0.00008, 0.0003, abs(above - at)));
        }
        float lane = clayNoise(vec3(around * 900.0, 0.0, 9.3));
        float runs = smoothstep(0.8, 0.86, lane) * (1.0 - smoothstep(0.86, 0.92, lane));
        float head = reach - age * (0.0001 + 0.0002 * clayNoise(vec3(around * 300.0, 2.0, 4.0)));
        float trail = runs * step(head, above) * (1.0 - smoothstep(reach - 0.0003, reach, above));
        float drop = runs * (1.0 - smoothstep(0.0001, 0.00035, abs(above - head))) * step(0.0005, head);
        float film = wetted * mix(0.35, 0.95, streak) * mix(0.6, 1.0, exp(-age / 60.0));
        film = clamp(film + 0.5 * tide * wetted + 0.6 * trail, 0.0, 1.0);
        // the collar, and the bubbles along its top
        float top = (0.0009 + 0.0011 * clayNoise(vec3(around * 700.0, 0.0, 6.0))) * clayTea.y * mix(0.55, 1.0, exp(-age / 25.0));
        vec2 q = vec2(around, above) / 0.0005;
        vec2 cell = floor(q);
        float h1 = clayHash(vec3(cell, 7.0));
        vec2 off = vec2(clayHash(vec3(cell, 3.0)), clayHash(vec3(cell, 5.0))) - 0.5;
        float rad = 0.22 + 0.2 * h1;
        vec2 d = (fract(q) - 0.5 - off * (0.9 - 2.0 * rad)) / rad;
        float nearTop = 1.0 - smoothstep(0.0, 0.0008, abs(above - top));
        float bub = (1.0 - smoothstep(0.75, 1.0, length(d))) * step(h1, 0.7 * nearTop)
          * (1.0 - smoothstep(0.4, 0.9, fw / 0.0005));
        // (the froth's own colour where it leaves the tea, thinning as it climbs, its top soft and broken)
        float ragged = top + 0.0004 * (clayNoise(vec3(around * 3000.0, above * 3000.0, 8.0)) - 0.5);
        float collar = (1.0 - smoothstep(ragged - 0.0007, ragged + 0.0002, above)) * step(-0.0015, above);
        collar = max(collar, bub * 0.8) * inside;
        // the powder's specks: a tenth to half a millimetre, scattered over what the waves wetted and a little above
        // (a splash dries there)
        vec2 sq = vec2(around, above) / 0.0015;
        vec2 sc = floor(sq);
        float sh = clayHash(vec3(sc, 13.0));
        vec2 so = vec2(clayHash(vec3(sc, 17.0)), clayHash(vec3(sc, 19.0))) - 0.5;
        float sr = 0.05 + 0.13 * pow(clayHash(vec3(sc, 23.0)), 3.0);
        float speck = (1.0 - smoothstep(sr, sr + 0.04 + 0.5 * fw / 0.0015, length(fract(sq) - 0.5 - so * 0.6)))
          * step(sh, 0.16 * max(wetted, 0.35 * (1.0 - smoothstep(reach, reach + 0.002, above))) * step(0.0004, above));
        film *= inside;
        speck *= inside;
        float froth = max(collar, drop * inside);
        diffuseColor.rgb *= mix(vec3(1.0), vec3(0.56, 0.8, 0.3), 0.75 * film);
        // (thin on the wall, it scatters the light more than the froth on the tea: paler, the glaze's white in it)
        // (the froth's own green, not stronger: made one and a half times as strong, with no blue in it, it glowed on
        // the sunlit wall)
        vec3 thinFroth = mix(clayFroth, vec3(dot(clayFroth, vec3(0.3, 0.6, 0.1))), 0.25) * 1.15;
        diffuseColor.rgb = mix(diffuseColor.rgb, mix(diffuseColor.rgb, thinFroth, mix(0.85, 0.6, smoothstep(0.0, 0.0015, above))), froth);
        diffuseColor.rgb = mix(diffuseColor.rgb, clayFroth * 0.8, speck * (1.0 - froth));
        roughnessFactor = mix(roughnessFactor, 0.6, froth);
        // (all of it wet: the film mirrors as the glaze does, the froth with the tea's soft sheen)
        clayCoatAmt = mix(clayCoatAmt, 0.35, froth);
        clayCoatRough = mix(clayCoatRough, 0.35, froth);
        clayCoatAmt = max(clayCoatAmt, max(film, bub) * inside * 0.9);
        clayCoatRough = mix(clayCoatRough, 0.08, max(film, bub) * inside);
        vec3 tangent = toView * vec3(-er.y, 0.0, er.x);
        vec3 upV = toView * vec3(0.0, 1.0, 0.0);
        clayCoatN = normalize(clayCoatN + (tangent * d.x + upV * d.y) * 0.6 * bub * inside);
      }
    }
  }
`,lg=`
  {
    if (clayCoatAmt > 0.01) {
    vec3 toEye = normalize(cameraPosition - vClayW);
    vec3 nW = normalize(clayCoatN * mat3(viewMatrix));
    float fresnel = 0.04 + 0.96 * pow(1.0 - clamp(dot(nW, toEye), 0.0, 1.0), 5.0);
    vec3 seen = glazeCards(vClayW, reflect(-toEye, nW), clamp(clayCoatRough, 0.05, 1.0));
    #ifdef USE_AOMAP
      seen *= ambientOcclusion;
    #endif
    outgoingLight += clayCoatAmt * fresnel * seen;
    }
  }
`,ug=[`Fleck`,`FleckColor`,`Grain`,`Rough`,`Coat`,`Pool`,`Thin`],dg=(e,t)=>t===`Coat`?new q(e.coat,e.coatRough):e[t[0].toLowerCase()+t.slice(1)],fg=`
  float clayFrontAt(float ang, vec4 w) {
    return w.x + 0.009 * sin(ang * 2.0 + w.z * 1.3) + 0.0035 * sin(ang * 5.0 - w.z * 2.1);
  }
`,pg=`
  {
    vec3 wp = (modelMatrix * vec4(transformed, 1.0)).xyz;
    vec3 axis = modelMatrix[3].xyz;
    float d = wp.y - clayFrontAt(atan(wp.z - axis.z, wp.x - axis.x), clayWave);
    float near = exp(-pow(d / (2.5 * clayWave.y), 2.0));
    transformed += objectNormal * 0.0005 * clayWave.w * near * sin(d * 700.0 - clayWave.z * 7.0);
  }
`,mg=`
  {
    vec3 axis = modelMatrix[3].xyz;
    float ang = atan(vClayW.z - axis.z, vClayW.x - axis.x);
    float d = vClayW.y - clayFrontAt(ang, clayWave);
    // (as soft as a pixel at least)
    float soft = max(clayWave.y * 0.35, length(fwidth(vClayW)) * 1.5);
    clayWaveM = 1.0 - smoothstep(-soft, soft, d);
    float near = exp(-pow(d / (2.5 * clayWave.y), 2.0)) * clayWave.w;
    float phase = d * 700.0 - clayWave.z * 7.0;
    clayRipple = cos(phase) * near;
    clayFrontGlow = exp(-pow(d / (0.6 * clayWave.y), 2.0)) * clayWave.w;
    // the colour drawn along the ripple, up the column and a little round it
    clayWarp = vec2(0.0012, 0.0035) * sin(phase) * near;
  }
  #ifdef USE_MAP
    diffuseColor *= mix(texture2D(clayMapA, vMapUv + clayWarp), texture2D(clayMapB, vMapUv + clayWarp), clayWaveM);
  #endif
`,hg=`
  float roughnessFactor = roughness;
  vec4 texelRoughness = mix(texture2D(clayOrmA, vRoughnessMapUv + clayWarp), texture2D(clayOrmB, vRoughnessMapUv + clayWarp), clayWaveM);
  roughnessFactor *= texelRoughness.g;
`,gg=`
  normal = normalize(normal + (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz * (0.55 * clayRipple));
`;function _g(e,t,n={},r){let{seam:i}=n,a={value:new J(i?.[0]??0,i?.[1]??1,0)};e.userData.seam=a;let o=r?vg(r):null;return o&&(e.userData.wave=o.api,e.customProgramCacheKey=()=>`clay-wave`),e.onBeforeCompile=e=>{Object.assign(e.uniforms,Gh),e.uniforms.claySeam=a,e.uniforms.clayFleck={value:t.fleck},e.uniforms.clayFleckColor={value:t.fleckColor},e.uniforms.clayGrain={value:t.grain},e.uniforms.clayRough={value:t.rough},e.uniforms.clayBareRough={value:ig},e.uniforms.clayPart={value:new q(n.foot??0,+!!n.fluted)},e.uniforms.clayCoat={value:new q(t.coat,t.coatRough)},e.uniforms.clayPool={value:t.pool},e.uniforms.clayThin={value:t.thin},e.uniforms.clayTea=n.tea?rg.clayTea:{value:new sr},e.uniforms.clayFroth=rg.clayFroth,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\nvarying vec3 vClay;\nvarying vec3 vClayW;${o?`\nuniform vec4 clayWave;\n${fg}`:``}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>${o?pg:``}\nvClay = position;\nvClayW = (modelMatrix * vec4(transformed, 1.0)).xyz;`);let r=cg,i=og;if(o){Object.assign(e.uniforms,o.uniforms);for(let e of ug)r=r.replace(RegExp(`\\bclay${e}\\b`,`g`),`mix(clay${e}, clay${e}B, clayWaveM)`);i+=`
        uniform vec4 clayWave;
        uniform sampler2D clayMapA;
        uniform sampler2D clayMapB;
        uniform sampler2D clayOrmA;
        uniform sampler2D clayOrmB;
        uniform float clayFleckB;
        uniform vec3 clayFleckColorB;
        uniform float clayGrainB;
        uniform float clayRoughB;
        uniform vec2 clayCoatB;
        uniform vec3 clayPoolB;
        uniform vec3 clayThinB;
        float clayWaveM;
        float clayRipple;
        float clayFrontGlow;
        vec2 clayWarp;
        ${fg}
      `,r=gg+r}if(Object.assign(e.uniforms,Th),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${i}\n${wh}`).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>\n${Eh(`vClayW`)}`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>\n${r}`),o&&(e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,mg).replace(`#include <roughnessmap_fragment>`,hg).replace(`#include <opaque_fragment>`,`outgoingLight += vec3(1.0, 0.97, 0.92) * 0.035 * clayFrontGlow;
#include <opaque_fragment>`)),o)for(let t of ug)e.uniforms[`clay${t}`]=o.uniforms[`clay${t}A`];e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`${lg}
        {
          float t = clamp((vClay.y - claySeam.x) / (claySeam.y - claySeam.x), 0.0, 1.0);
          outgoingLight *= 1.0 - 0.95 * claySeam.z * t * t * (3.0 - 2.0 * t);
        }
        #include <opaque_fragment>`)},e}function vg(e){let t={clayWave:{value:new sr(-1,.012,0,0)},clayMapA:{value:e.kinari.map},clayMapB:{value:e.kinari.map},clayOrmA:{value:e.kinari.orm},clayOrmB:{value:e.kinari.orm}};for(let e of ug)t[`clay${e}A`]={value:dg(tg.kinari,e)},t[`clay${e}B`]={value:dg(tg.kinari,e)};return{uniforms:t,api:{front:t.clayWave,setGlazes(n,r){t.clayMapA.value=e[n].map,t.clayOrmA.value=e[n].orm,t.clayMapB.value=e[r].map,t.clayOrmB.value=e[r].orm;for(let e of ug)t[`clay${e}A`].value=dg(tg[n],e),t[`clay${e}B`].value=dg(tg[r],e)}}}}var yg=[`bowl`,`holder`,`chasen`,`lid`,`spoon`];function bg(e,t){let{gltf:n,tex:r}=t,i={};n.scene.traverse(e=>i[e.name]=e);let a=e=>Object.values(i).filter(t=>t.name.startsWith(e)),o=new Yi(new J(0,0,-1),0),s=new Yi(new J(0,0,1),0),c=[o,s],l=e=>(e.clippingPlanes=c,e.clipIntersection=!0,e.alphaToCoverage=!0,e),u={bowl:r(`bowl_normal`),lid:r(`lid_normal`),holder:r(`holder_normal`)},d={bowl:r(`bowl_ao`),lid:r(`lid_ao`),holder:r(`holder_ao`)},f=(e,t,n)=>{let i=_g(new Io({map:r(`${e}_${t}_albedo`,{srgb:!0}),normalMap:u[e],aoMap:d[e],roughnessMap:r(`${e}_${t}_orm`),roughness:1,metalness:0,shadowSide:0}),tg[t],e===`bowl`?{fluted:!0,seam:[.0698,.07],tea:n}:e===`lid`?{foot:.0715,fluted:!0,seam:[3e-4,0]}:{});return n&&l(i),i},p=new Lo({color:Rf(.5,.37,.16),vertexColors:!0,roughness:.55,sheen:.4,sheenColor:Rf(.6,.5,.3),side:2}),m=new Lo({map:r(`handle_kinari_albedo`,{srgb:!0}),normalMap:r(`handle_normal`),aoMap:r(`handle_ao`),roughnessMap:r(`handle_orm`),roughness:1,clearcoat:.15,clearcoatRoughness:.35,shadowSide:0});Cg(m,r(`chasen_brand`,{flip:!0}));let h=new Lo({map:r(`spoon_albedo`,{srgb:!0}),normalMap:r(`spoon_normal`),aoMap:xg(255),roughnessMap:r(`spoon_orm`),roughness:1,clearcoat:.12,clearcoatRoughness:.4,shadowSide:0});Cg(h,xg(0));let g=new Io({color:Rf(.03,.03,.032),roughness:.62,side:2}),_=new Io({color:Rf(.012,.011,.01),roughness:.6,side:2,shadowSide:1}),v=new Lo({color:Rf(.64,.64,.62),metalness:1,roughness:.3}),y=new Io({color:Rf(.5,.5,.49),metalness:1,roughness:.34,alphaMap:r(`sieve_alpha`),alphaTest:.5,side:2});n.scene.traverse(e=>{let t=e.geometry?.attributes?.tangent,n=e.geometry?.attributes?.normal;if(!t||!n)return;let r=new J,i=new J;for(let e=0;e<t.count;e++)i.set(t.getX(e),t.getY(e),t.getZ(e)),Number.isFinite(i.x+i.y+i.z)&&i.lengthSq()>1e-8||(r.set(n.getX(e),n.getY(e),n.getZ(e)),i.set(1,0,0).cross(r),i.lengthSq()<1e-6&&i.set(0,0,1).cross(r),i.normalize(),t.setXYZW(e,i.x,i.y,i.z,1))});let b={};for(let t of yg)b[t]=i[t],e.add(b[t]);b.bowl.material=f(`bowl`,`kinari`,!0),b.holder.material=f(`holder`,`kinari`,!1),b.lid.material=f(`lid`,`kinari`,!0),b.spoon.material=h,b.chasen.material=m;for(let e of a(`chasen_tines`)){e.material=p;let t=e.geometry.attributes.position,n=new Float32Array(t.count*3),r=e=>{let t=Math.sin(e*12.9898)*43758.5453;return t-Math.floor(t)};for(let e=0;e<t.count;e++){let i=.74+r(Math.floor((Math.atan2(t.getZ(e),t.getX(e))+Math.PI)/(2*Math.PI)*168))*.36;n.set([i,i*.97,i*.9],e*3)}e.geometry.setAttribute(`color`,new Ei(n,3))}for(let e of a(`chasen_thread`))e.material=_;let x=a(`lid_sieve`)[0];if(x){let e=.06,t=l(y.clone());t.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace(`#include <alphamap_fragment>`,`float cutEdge = diffuseColor.a;
#include <alphamap_fragment>`).replace(`#include <alphatest_fragment>`,`float holePx = ${(I.hole/e).toFixed(5)} / max(max(fwidth(vAlphaMapUv.x), fwidth(vAlphaMapUv.y)), 1e-6);
          if (diffuseColor.a < alphaTest * smoothstep(2.0, 3.0, holePx) * cutEdge) discard;
          diffuseColor.a = cutEdge;`)},x.material=t;let n=x.geometry.attributes.position,r=new Float32Array(n.count*2);for(let t=0;t<n.count;t++)r.set([n.getX(t)/e+.5,n.getZ(t)/e+.5],t*2);x.geometry.setAttribute(`uv`,new Ei(r,2))}let S=a(`lid_ring`)[0];if(S){let e=v.clone();l(e),S.material=e}for(let e of[...a(`lid_seal`),...a(`lid_grommet`)]){let t=g.clone();l(t),e.material=t}for(let e of a(`holder_ring`))e.material=g;for(let e of yg)b[e].traverse(e=>{e.isMesh&&(e.castShadow=e.receiveShadow=!0)});let C={};for(let e of yg){let t=b[e].geometry;t.computeBoundingBox();let n=t.boundingBox.clone();for(let t of b[e].children)t.name.startsWith(`chasen_tines`)&&(t.geometry.computeBoundingBox(),t.updateMatrix(),n.union(t.geometry.boundingBox.clone().applyMatrix4(t.matrix)));C[e]=n.getCenter(new J)}let w={};for(let t of[`ame`,`sumi`]){let n={};for(let t of yg)n[t]=b[t].clone(!0),n[t].visible=!1,e.add(n[t]);n.bowl.material=f(`bowl`,t,!1),n.holder.material=f(`holder`,t,!1),n.lid.material=f(`lid`,t,!1),n.lid.traverse(e=>{let t=e;if(e!==n.lid&&t.isMesh){let e=t.material.clone();e.clippingPlanes=null,t.material=e}}),w[t]=n}let T=[`bowl`,`lid`,`holder`],E=e=>{let t=e=>{let t=e;return{map:t.map,orm:t.roughnessMap}};return{kinari:t(b[e].material),ame:t(w.ame[e].material),sumi:t(w.sumi[e].material)}},D={},O={};for(let e of T){O[e]=b[e].material;let t=O[e];D[e]=_g(new Io({map:t.map,normalMap:t.normalMap,aoMap:t.aoMap,roughnessMap:t.roughnessMap,roughness:1,metalness:0,shadowSide:0}),tg.kinari,e===`bowl`?{fluted:!0,seam:[.0698,.07]}:e===`lid`?{foot:.0715,fluted:!0,seam:[3e-4,0]}:{},E(e))}let k=e=>{for(let t of T)b[t].material=e?D[t]:O[t],e&&(D[t].userData.seam.value.z=O[t].userData.seam.value.z)},A=e=>D[e].userData.wave,j=l(new ra({color:new X(`#c9bfae`),side:1}));return{main:b,clones:w,pivot:C,cutA:o,cutB:s,sections:[b.bowl,b.lid].map(e=>{let t=new Z(e.geometry,j);return t.visible=!1,e.add(t),t}),glazeWave:k,wave:A,CLAY_PARTS:T}}function xg(e){let t=new Oa(new Uint8Array([e,e,e,255]),1,1);return t.needsUpdate=!0,t}var Sg={radius:.011,y:.0235,cap:.0024,facing:Math.PI/2};function Cg(e,t){let n=e=>e.toFixed(5);e.onBeforeCompile=e=>{e.uniforms.uBrand={value:t},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vBrand;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vBrand = position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vBrand;
uniform sampler2D uBrand;
float brandCut;`).replace(`#include <map_fragment>`,`#include <map_fragment>
        {
          // across the letters is against the angle (seen from outside, the angle grows to the left)
          float turn = mod(${n(Sg.facing)} - atan(vBrand.z, vBrand.x) + 3.14159265, 6.2831853) - 3.14159265;
          vec2 at = vec2(turn * ${n(Sg.radius/(8*Sg.cap))} + 0.5, (vBrand.y - ${n(Sg.y)}) * ${n(1/(2*Sg.cap))} + 0.5);
          float on = step(0.0, at.x) * step(at.x, 1.0) * step(0.0, at.y) * step(at.y, 1.0)
            * step(${n(Sg.radius*.93)}, length(vBrand.xz));
          brandCut = texture2D(uBrand, at).r * on;
          // burnt wood; the cut is a tenth of a millimetre deep: its lower wall in the light, its upper one in shade
          float below = texture2D(uBrand, at - vec2(0.0, 0.025)).r;
          float above = texture2D(uBrand, at + vec2(0.0, 0.025)).r;
          diffuseColor.rgb *= mix(vec3(1.0), vec3(0.3, 0.22, 0.15), brandCut);
          diffuseColor.rgb *= 1.0 + brandCut * (0.55 * (1.0 - below) - 0.4 * (1.0 - above));
        }`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.95, brandCut);`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
#ifdef USE_CLEARCOAT
material.clearcoat *= 1.0 - brandCut;
#endif`)}}var wg=new ci,Tg=new ci;function Eg(e){e.updateWorldMatrix(!0,!1),e.geometry.boundingBox||e.geometry.computeBoundingBox(),wg.copy(e.geometry.boundingBox).applyMatrix4(e.matrixWorld);for(let t of e.children)t.name?.startsWith(`chasen_tines`)&&(t.geometry.boundingBox||t.geometry.computeBoundingBox(),t.updateWorldMatrix(!0,!1),wg.union(Tg.copy(t.geometry.boundingBox).applyMatrix4(t.matrixWorld)));return wg}var Dg=`http://www.w3.org/2000/svg`,Og=[{at:[0,.176,0],name:`Furui 篩`,text:`Removable sieve
in the lid`},{at:[-.045,.148,-.02],name:`The closed set`,text:`All five pieces
in one form`},{at:[-.0239,.1228,.0578],name:`Chashaku 茶杓`,text:`The spoon hangs outside,
in a loop on the lid`},{at:[0,.07,.054],name:`Lid and bowl`,text:`The lid nests
into the bowl`},{at:[.013,.06,.014],name:`Kusenaoshi くせ直し`,text:`The whisk rests
on its holder`},{at:[0,.002,.029],name:`The foot`,text:`Each set is
numbered by hand`}],kg=[[[0,.024,-.015],`Sp1 Tea`],[[-.02,.032,-.045],`Sp2 Inner wall`],[[.0329,.03,.0453],`Sp3 Flute ridge`],[[.085,0,-.02],`Sp4 Counter`]],Ag=[[`spoon`,`Spoon`,`茶杓`],[`bowl`,`Bowl`,`茶碗`],[`holder`,`Holder`,`くせ直し`],[`chasen`,`Whisk`,`茶筅`],[`lid`,`Lid and sieve`,`篩`]];function jg(e,t,n){let r=(t,n,r=`div`)=>{let i=document.createElement(r);return i.className=t,i.innerHTML=n,e.appendChild(i),i},i=[],a=e=>i.push({...e,typer:v(e.el.querySelector(`p`)??e.el)});for(let[e,t]of kg)a({scene:`chawan`,gate:`thermal`,el:r(`callout spot`,`<i class="spot__cross"></i><p class="spot__text">${t}</p>`),kind:`spot`,world:()=>new J(...e)});for(let[e,n,i]of Ag)a({scene:`laid`,el:r(`callout laid-name`,`<p class="callout__text">${n} <span class="jp">${i}</span></p>`),kind:`over`,obj:t[e],part:e});let o=new J,s=(e,t)=>(o.copy(e).project(t),[(o.x*.5+.5)*window.innerWidth,(-o.y*.5+.5)*window.innerHeight]),c=(e,t)=>{let n=Eg(e),r=1e9,i=1e9,a=-1e9,c=-1e9;for(let e=0;e<8;e++){let[l,u]=s(Vf(n,e,o).clone(),t);r=Math.min(r,l),a=Math.max(a,l),i=Math.min(i,u),c=Math.max(c,u)}return{x0:r,y0:i,x1:a,y1:c}},l=Mg(e,t.lid,n),u=Vg(e,s);return{update(e,t,n,r,a,o,d){let f=r?window.innerWidth/390:window.innerWidth/1440,p=r?window.innerHeight/844:window.innerHeight/768;for(let t of i){let i=t.scene===e&&!r&&(!t.gate||a[t.gate]>.85)&&(!t.part||!d||d(t.part));if(t.el.classList.toggle(`is-on`,i),t.typer.show(i),i||t.was){if(t.was=i,t.kind===`over`){let e=c(t.obj,n),r=(e.x0+e.x1)/2;t.el.style.transform=`translate(${r-t.el.offsetWidth/2}px, ${e.y0-t.el.offsetHeight-12*p}px)`}else{let[e,r]=s(t.world(),n);t.el.style.transform=`translate(${e}px, ${r}px)`}}}l.update(e===`furui`&&!r&&a.marks>.5,n,s),u.update(e===`section`&&!r?t:0,o,n,f,p)}}}function Mg(e,t,n){let r=(t,n)=>{let r=document.createElement(`p`);return r.className=`callout lid-marks__label `+t,r.innerHTML=n,e.appendChild(r),r},i=dh.at,a=[[r(``,`Ø 11.2 cm`),new J(0,n.lid_top+dh.over+.005,0),`translate(-50%, -100%)`],[r(`is-accent`,`Lifts<br>out`),new J((dh.leader+.004)*Math.cos(i),n.lid_top+dh.rise-.014,-(dh.leader+.004)*Math.sin(i)),`translate(0, -50%)`]],o=a.map(([e])=>v(e)),s=new J;return{update(e,n,r){for(let[t]of a)t.classList.toggle(`is-on`,e);for(let t of o)t.show(e);if(e)for(let[e,i,o]of a){let[a,c]=r(t.localToWorld(s.copy(i)),n);e.style.transform=`translate(${a}px, ${c}px) ${o}`}}}}var Ng={from:1134,to:1194},Pg=.9,Fg=.12,Ig=e=>1-(1-e)**2.5;function Lg(e,n=Og.length){let r=n*Pg+(n-1),i=t((e-Ng.from)/(Ng.to-Ng.from))*r,a=Math.min(n-1,Math.floor(i/1.9)),o=a===n-1?0:t(i-a*1.9-Pg);return a+.5-.5*Math.cos(Math.PI*o)}var Rg=.12;function zg(e){let n=t((e-Ng.from)/(Ng.to-Ng.from)),r=Rg,i=1/.88;return n<r?i*n*n/(2*r):n>.88?1-i*(1-n)*(1-n)/(2*r):i*(n-r/2)}function Bg(e,n,r){let i=e.length,a=Math.min(i-2,Math.max(0,Math.floor(n))),o=t(n-a),s=e[Math.max(0,a-1)],c=e[a],l=e[a+1],u=e[Math.min(i-1,a+2)],d=o*o,f=d*o;for(let e of[`x`,`y`,`z`])r[e]=.5*(2*c[e]+(l[e]-s[e])*o+(2*s[e]-5*c[e]+4*l[e]-u[e])*d+(3*c[e]-s[e]-3*l[e]+u[e])*f);return r}function Vg(e,n){let i=document.createElement(`div`);i.className=`tour`,i.setAttribute(`aria-hidden`,`true`);let a=(e,t)=>`<span class="tour__line ${t}"><span class="tour__in">${e}</span></span>`;i.innerHTML=Og.map(e=>`<div class="tour__block">${a(e.name,`tour__name`)}${e.text.split(`
`).map(e=>a(e,`tour__text`)).join(``)}</div>`).join(``),e.appendChild(i);let o=Array.from(i.querySelectorAll(`.tour__block`)).map(e=>Array.from(e.querySelectorAll(`.tour__in`))),s=e.parentElement??e,c=document.createElement(`i`);c.className=`tour-sight`,c.setAttribute(`aria-hidden`,`true`),c.innerHTML=[`left`,`right`,`top`,`bottom`].map(e=>`<i class="tour-sight__${e}"></i>`).join(``),s.appendChild(c);let l=Array.from(c.children),u=s.appendChild(document.createElementNS(Dg,`svg`));u.setAttribute(`class`,`tour-marks`),u.setAttribute(`aria-hidden`,`true`);let d=(e,t)=>{let n=u.appendChild(document.createElementNS(Dg,e));return n.setAttribute(`class`,t),n},f=d(`line`,`tour-marks__line`),p=d(`circle`,`tour-marks__ring`),m=Og.map(e=>new J(...e.at)),h=new J,g=!1,_=(e,n,i)=>{let a=1-Fg*(e.length-1);e.forEach((e,o)=>{let s=t((i-o*Fg)/a),c=n===`in`?110*(1-Ig(s)):-110*r(s);e.style.transform=`translateY(${c.toFixed(2)}%)`,e.style.opacity=String(n===`in`?Math.min(1,s*1.6):1-r(s))})};return{update(e,a,s,u,d){let v=t((e-.72)/.28),y=v>.001;i.classList.toggle(`is-on`,y),c.classList.toggle(`is-on`,y);for(let e of[f,p])e.style.opacity=y?``:`0`;if(!y&&!g)return;g=y;let b=Lg(a),[x,S]=n(Bg(m,b,h),s),C=m[0].y,w=m[m.length-1].y,[,T]=n(h.set(0,C+(w-C)*zg(a),0),s),E=i.offsetWidth,D=i.offsetHeight,O=window.innerWidth-52*u-E,k=t(T-D/2,160*d,window.innerHeight-32*d-D);i.style.transform=`translate(${O.toFixed(1)}px, ${k.toFixed(1)}px)`;let A=r(t(v/.45)),j=26*u*(1-A);c.style.transform=`translate(${x.toFixed(1)}px, ${S.toFixed(1)}px) rotate(${(45*(1-A)).toFixed(2)}deg)`,c.style.opacity=String(Math.min(1,A*1.4)),l[0].style.transform=`translateX(${(-j).toFixed(2)}px)`,l[1].style.transform=`translateX(${j.toFixed(2)}px)`,l[2].style.transform=`translateY(${(-j).toFixed(2)}px)`,l[3].style.transform=`translateY(${j.toFixed(2)}px)`,p.setAttribute(`cx`,x.toFixed(1)),p.setAttribute(`cy`,S.toFixed(1)),p.setAttribute(`r`,(20*u*(.6+.4*A)).toFixed(2)),p.style.opacity=String(.8*A);let M=r(t((v-.3)/.4)),N=k+D/2,P=7*u,ee=O-x,te=N-S,F=Math.hypot(ee,te)||1,ne=x+ee/F*P,re=S+te/F*P;f.setAttribute(`x1`,ne.toFixed(1)),f.setAttribute(`y1`,re.toFixed(1)),f.setAttribute(`x2`,(ne+(O-ne)*M).toFixed(1)),f.setAttribute(`y2`,(re+(N-re)*M).toFixed(1)),f.style.opacity=String(.7*Math.min(1,M*3));let ie=(1-r(t((v-.55)/.45)))*100;i.style.clipPath=`inset(0 ${ie.toFixed(2)}% 0 0 round ${10*u}px)`;let ae=t((v-.7)/.3),oe=a>(Ng.from+Ng.to)/2,I=Math.min(m.length-2,Math.floor(b)),se=b-I,ce=t((se-.28)/.3),le=t((se-.46)/.34);o.forEach((e,t)=>{t===I&&ce>0?_(e,`out`,ce):t===I+1&&le<1?_(e,`in`,le):t===I||t===I+1?_(e,oe?`out`:`in`,oe?1-ae:ae):_(e,t<I?`out`:`in`,+(t<I))})}}}var Hg=8,Ug=8,Wg=20,Gg=.62,Kg=4,qg=4,Jg=2.5,Yg=8e-4,Xg=110,Zg=1.5,Qg=16,$g=`
  void main() {
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,e_=`
  vec2 sceneDisk( int i, int n ) {
    float r = sqrt( ( float( i ) + 0.5 ) / float( n ) );
    float a = float( i ) * 2.399963229728653;
    return vec2( cos( a ), sin( a ) ) * r;
  }
`,t_=_c,n_=globalThis,r_=n_.__sceneChunks??={pars:t_.shadowmap_pars_fragment,begin:t_.lights_fragment_begin},i_=`directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ]`;function a_(e,t,n){e.shadowMap.type=0;let r=new Float32Array(16),i=t.shadow.camera.far-t.shadow.camera.near,a=e=>e.toFixed(5),o=t.shadow.mapSize.x,s=o/Kg,c=e=>new lr(s,s,{type:Ve,depthBuffer:!1,minFilter:e,magFilter:e}),l=c(U),u=c(Me),d=c(U),f=new Po({uniforms:{map:{value:null}},vertexShader:$g,fragmentShader:`
      uniform sampler2D map;
      void main() {
        ivec2 base = ivec2(gl_FragCoord.xy) * ${Kg};
        float nearest = ${a(i)};
        float sum = 0.0;
        float n = 0.0;
        for (int y = 0; y < ${Kg}; y++)
          for (int x = 0; x < ${Kg}; x++) {
            float d = texelFetch(map, base + ivec2(x, y), 0).r;
            if (d < 0.9999) {
              float z = d * ${a(i)};
              nearest = min(nearest, z);
              sum += z;
              n += 1.0;
            }
          }
        gl_FragColor = vec4(nearest, n > 0.0 ? sum / n : ${a(i)}, n / 16.0, 1.0);
      }
    `,depthTest:!1,depthWrite:!1}),p=(e,t,n,r)=>new Po({uniforms:{map:{value:e}},vertexShader:$g,fragmentShader:`
        uniform sampler2D map;
        void main() {
          ivec2 c = ivec2(gl_FragCoord.xy);
          float nearest = ${a(i)};
          float sum = 0.0;
          float n = 0.0;
          for (int i = -${qg}; i <= ${qg}; i++) {
            vec3 b = texelFetch(map, clamp(c + ivec2(i * ${t}, i * ${n}), ivec2(0), ivec2(${s-1})), 0).rgb;
            nearest = min(nearest, b.r);
            sum += b.g * b.b;
            n += b.b;
          }
          gl_FragColor = vec4(nearest, n > 0.0 ? sum / n : ${a(i)}, n / ${r?`81.0`:`1.0`}, 1.0);
        }
      `,depthTest:!1,depthWrite:!1}),m=p(l.texture,1,0,!1),h=p(d.texture,0,1,!0),g=new lr(o/2,o/2,{format:et,type:Ve,depthBuffer:!1,generateMipmaps:!0,minFilter:Pe,magFilter:Me}),_=new Po({uniforms:{map:{value:null}},vertexShader:$g,fragmentShader:`
      uniform sampler2D map;
      void main() {
        ivec2 base = ivec2(gl_FragCoord.xy) * 2;
        vec2 sum = vec2(0.0);
        for (int i = 0; i < 4; i++) {
          float d = texelFetch(map, base + ivec2(i & 1, i >> 1), 0).r;
          if (d < 0.9999) sum += vec2(1.0, d * ${a(i)});
        }
        gl_FragColor = vec4(sum * 0.25, 0.0, 1.0);
      }
    `,depthTest:!1,depthWrite:!1}),v=new lr(o,o);v.depthTexture=new vo(o,o,Be),v.depthTexture.format=Xe;let y=new qr,b=new Z(n.geometry,new ra({colorWrite:!1}));y.add(b);let x=new lr(o,o,{depthBuffer:!1}),S=new Po({uniforms:{mask:{value:g.texture},ground:{value:v.depthTexture},perMetre:{value:1},narrow:{value:Jg}},vertexShader:$g,fragmentShader:`
      uniform sampler2D mask;
      uniform sampler2D ground;
      uniform float perMetre;
      uniform float narrow;
      ${e_}
      // the penumbra's half width (texels) from the parts within about that far: x their cover, y their depth times it
      float wide(vec2 by, float zr) {
        return clamp(perMetre * (zr - by.g / by.r), narrow, ${Xg}.0);
      }
      void main() {
        vec2 uv = gl_FragCoord.xy / ${o}.0;
        float lit = 1.0;
        // (nothing within the widest penumbra of here: in the sun)
        vec2 by = textureLod(mask, uv, 6.0).rg;
        if (by.r > 0.0005) {
          float zr = texelFetch(ground, ivec2(gl_FragCoord.xy), 0).r * ${a(i)};
          // from far to near: the parts round here say how wide the penumbra is, and those within that width say it
          // again, so what touches the floor here is not softened by what hangs high beside it
          float r = wide(by, zr);
          for (int i = 0; i < 2; i++) {
            by = textureLod(mask, uv, log2(r)).rg;
            if (by.r > 0.0005) r = wide(by, zr);
          }
          // (the parts cover all of the penumbra's width round here: in full shade)
          if (by.r > 0.9995) lit = 0.0;
          else if (by.r > 0.0005) {
            // (each tap a copy as coarse as the taps are apart)
            float lod = max(log2(r * 0.2), 0.0);
            float sum = 0.0;
            for (int i = 0; i < ${Wg}; i++)
              sum += textureLod(mask, uv + sceneDisk(i, ${Wg}) * r / ${o}.0, lod).r;
            lit = 1.0 - sum / ${Wg}.0;
          }
        }
        gl_FragColor = vec4(vec3(lit), 1.0);
      }
    `,depthTest:!1,depthWrite:!1}),C=new Z(new wo(2,2),f);C.frustumCulled=!1;let w=new qr;w.add(C);let T=new Bs(-1,1,1,-1,0,1),E=new Fs;E.layers.set(31),t.shadow.camera.layers.enable(1);let D=new lr(1,1,{depthBuffer:!1}),O=`
    #if defined( USE_SHADOWMAP ) && defined( SHADOWMAP_TYPE_BASIC )
      uniform sampler2D sceneBlockers[ 3 ];
      uniform vec4 sceneSun[ 4 ];
      ${e_}
      // how much of the sun the window lets through to a point: 1 in the opening, 0 behind the wall round it and
      // behind a glazing bar, the edge as soft as the sun is wide at this distance from the window
      float sceneWindowLight( vec4 coord ) {
        vec2 p = ( coord.xy - 0.5 ) * sceneSun[ 3 ].x - sceneSun[ 0 ].xy;
        vec2 q = vec2( sceneSun[ 1 ].x * p.x + sceneSun[ 1 ].y * p.y, sceneSun[ 1 ].x * p.y - sceneSun[ 1 ].y * p.x );
        vec2 e = max( vec2( 0.5 * sceneSun[ 2 ].w * ( sceneSun[ 3 ].z + coord.z * sceneSun[ 3 ].y ) ), fwidth( q ) * 0.7 );
        #ifdef SCENE_SCATTER
          // (light goes on inside a froth before it comes out again: its shadows' edges are as much wider)
          e += vec2( float( SCENE_SCATTER ) );
        #endif
        vec2 hole = 1.0 - smoothstep( - e, e, abs( q ) - sceneSun[ 0 ].zw );
        vec2 n = sceneSun[ 2 ].xy;
        vec2 pane = 2.0 * sceneSun[ 0 ].zw / n;
        vec2 t = ( q + sceneSun[ 0 ].zw ) / pane;
        // (the bar nearest this point: one of those between panes, never the opening's own edge)
        vec2 k = clamp( floor( t + 0.5 ), vec2( 1.0 ), max( n - 1.0, vec2( 1.0 ) ) );
        vec2 bar = ( 1.0 - smoothstep( - e, e, abs( t - k ) * pane - sceneSun[ 1 ].z ) ) * step( 1.5, n ) * sceneSun[ 2 ].z;
        return mix( hole.x * hole.y * ( 1.0 - bar.x ) * ( 1.0 - bar.y ), 1.0, sceneSun[ 1 ].w );
      }
      // how much of the light gets by at a point of the map: the four texels round it, each lit or not, weighed by
      // how near each is (a tap of one texel steps as the point crosses a texel)
      float sceneLit( sampler2D shadowMap, vec2 size, vec2 uv, float ref ) {
        vec2 t = uv * size - 0.5;
        vec2 w = fract( t );
        vec2 at = ( floor( t ) + 0.5 ) / size;
        vec2 px = 1.0 / size;
        float a = step( ref, texture2D( shadowMap, at ).r );
        float b = step( ref, texture2D( shadowMap, at + vec2( px.x, 0.0 ) ).r );
        float c = step( ref, texture2D( shadowMap, at + vec2( 0.0, px.y ) ).r );
        float d = step( ref, texture2D( shadowMap, at + px ).r );
        return mix( mix( a, b, w.x ), mix( c, d, w.x ), w.y );
      }
      float sceneShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float sunSize, vec4 shadowCoord ) {
        shadowCoord.z += shadowBias;
        bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
        if ( ! ( inFrustum && shadowCoord.z <= 1.0 ) ) return 1.0;
        #ifdef SCENE_FLOOR
          // (worked out in the light's space when the shadow map was drawn)
          return mix( 1.0, texture2D( sceneBlockers[ 2 ], shadowCoord.xy ).r, shadowIntensity );
        #else
          // x: the nearest caster round this point of the map, y: the casters' mean depth, z: how much they cover
          vec3 round = texture2D( sceneBlockers[ 1 ], shadowCoord.xy ).rgb;
          if ( round.z <= 0.0005 ) return 1.0;
          float zr = shadowCoord.z * ${a(i)};
          // (nothing round here is nearer the light than this)
          if ( zr < round.x - 0.004 ) return 1.0;
          // how the receiver's depth changes across the map (at a silhouette the derivative says nothing: clamped)
          vec3 dx = dFdx( shadowCoord.xyz );
          vec3 dy = dFdy( shadowCoord.xyz );
          float det = dx.x * dy.y - dx.y * dy.x;
          vec2 slope = abs( det ) > 1e-14 ? vec2( dy.y * dx.z - dx.y * dy.z, dx.x * dy.z - dy.x * dx.z ) / det : vec2( 0.0 );
          slope = clamp( slope, vec2( -3.0 ), vec2( 3.0 ) );
          // half a penumbra's width across the map for a metre between what casts and what is shaded
          float perMetre = 0.5 * sunSize / sceneSun[ 3 ].x;
          float texel = 1.0 / shadowMapSize.x;
          // (no further than what is nearest the light round here: a search as wide as the tallest stack takes a
          // curved wall's own far side for a blocker)
          float zmin = max( zr - ${a(Gg)}, round.x - 0.004 );
          float searchR = clamp( perMetre * ( zr - zmin ), ${a(Zg)} * texel, ${a(Qg)} * texel );
          #ifdef SCENE_SCATTER
            searchR = max( searchR, float( SCENE_SCATTER ) / sceneSun[ 3 ].x );
          #endif
          float blockers = 0.0;
          float zb = 0.0;
          for ( int i = 0; i < ${Hg}; i ++ ) {
            vec2 o = sceneDisk( i, ${Hg} ) * searchR;
            float d = texture2D( shadowMap, shadowCoord.xy + o ).r;
            if ( d < shadowCoord.z + dot( slope, o ) ) {
              blockers += 1.0;
              zb += d * ${a(i)};
            }
          }
          if ( blockers < 0.5 ) return 1.0;
          zb /= blockers;
          float r = clamp( perMetre * ( zr - zb ), ${a(Zg)} * texel, ${a(Qg)} * texel );
          #ifdef SCENE_SCATTER
            r = max( r, float( SCENE_SCATTER ) / sceneSun[ 3 ].x );
          #endif
          // the middle and four points round it first: where they agree, the point is well inside a shadow or well
          // out of one (most of a part is), and the rest of the taps would say the same
          float shadow = sceneLit( shadowMap, shadowMapSize, shadowCoord.xy, shadowCoord.z );
          for ( int i = 0; i < 4; i ++ ) {
            vec2 o = vec2( i < 2 ? 0.7 : -0.7, i == 0 || i == 3 ? 0.7 : -0.7 ) * r;
            shadow += sceneLit( shadowMap, shadowMapSize, shadowCoord.xy + o, shadowCoord.z + dot( slope, o ) );
          }
          if ( shadow < 0.002 || shadow > 4.998 ) return mix( 1.0, shadow * 0.2, shadowIntensity );
          for ( int i = 0; i < ${Ug}; i ++ ) {
            vec2 o = sceneDisk( i, ${Ug} ) * r;
            shadow += sceneLit( shadowMap, shadowMapSize, shadowCoord.xy + o, shadowCoord.z + dot( slope, o ) );
          }
          return mix( 1.0, shadow / 13.0, shadowIntensity );
        #endif
      }
    #endif
  `;t_.shadowmap_pars_fragment=r_.pars+O,t_.lights_fragment_begin=r_.begin.replace(i_,`#ifdef SCENE_FLOOR
		directLight.color *= roomSheets();
		vec4 sceneCoord = vDirectionalShadowCoord[ i ] + vec4( roomRippleShift, 0.0 );
		#else
		vec4 sceneCoord = vDirectionalShadowCoord[ i ];
		#endif
		directLight.color *= sceneWindowLight( sceneCoord );
		directLight.color *= ( directLight.visible && receiveShadow && dot( geometryNormal, directLight.direction ) > 0.0 ) ? sceneShadow( directionalShadowMap[ i ]`).replace(`directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] )`,`directionalLightShadow.shadowRadius, sceneCoord )`);let k={0:null,1:u.texture,2:x.texture,length:3};vc.physical.uniforms.sceneBlockers={value:k},vc.physical.uniforms.sceneSun={value:r};let A=[{map:null,discs:u,shade:x,matrix:new Y},{map:null,discs:c(Me),shade:new lr(o,o,{depthBuffer:!1}),matrix:new Y}],j=e=>{let n=A[e];t.shadow.map=n.map,t.shadow.matrix.copy(n.matrix),k[1]=n.discs.texture,k[2]=n.shade.texture},M=``,N=(t,n)=>{C.material=t,e.setRenderTarget(n),e.render(w,T)};return{sun:r,update(r,i=0){let a=A[i],s=e.getRenderTarget();t.shadow.map=a.map,e.shadowMap.needsUpdate=!0,e.setRenderTarget(D),e.render(r,E),a.map=t.shadow.map,a.matrix.copy(t.shadow.matrix);let c=t.shadow.map.depthTexture;f.uniforms.map.value=_.uniforms.map.value=c,N(f,l),N(m,d),N(h,a.discs),N(_,g);let u=t.shadow.camera,p=`${t.position.toArray()} ${t.target.position.toArray()} ${u.right} ${n.position.z}`;p!==M&&(M=p,b.position.copy(n.position),e.setRenderTarget(v),e.render(y,u));let x=o/(t.shadow.camera.right-t.shadow.camera.left);S.uniforms.perMetre.value=.5*t.shadow.radius*x,S.uniforms.narrow.value=Math.max(Jg,Yg*x),N(S,a.shade),e.setRenderTarget(s)},use:j,dispose(){for(let e of[D,l,d,g,v])e.dispose();for(let e of A)for(let t of[e.map,e.discs,e.shade])t?.dispose();for(let e of[f,m,h,_,S])e.dispose();C.geometry.dispose()}}}var o_=7.5,s_=Vn.degToRad(3),c_=1.9,l_=5.4,u_={min:.16,max:.62,spare:.05,loose:.12,step:.02},d_=.4,f_={wall:-.4,round:.05},p_=3,m_=p_-(f_.wall+f_.round),h_=`
  uniform vec4 roomStreak;
  float streakAt(vec2 p) {
    if (roomStreak.w <= 0.0) return 0.0;
    float c = cos(roomStreak.z);
    float s = sin(roomStreak.z);
    vec2 q = p - roomStreak.xy;
    q = vec2(c * q.x + s * q.y, c * q.y - s * q.x);
    // (the opening: half its width and height; how soft the sun's edge lands)
    const vec2 hw = vec2(0.15, 0.47);
    const float soft = 0.011;
    float open = smoothstep(-soft, soft, hw.x - abs(q.x)) * smoothstep(-soft, soft, hw.y - abs(q.y));
    // its glazing bars: one upright in the middle, two across at the thirds
    float bars = smoothstep(0.005, 0.005 + soft, abs(q.x))
      * smoothstep(0.005, 0.005 + soft, abs(abs(q.y) - hw.y / 3.0));
    return roomStreak.w * open * bars;
  }
`,g_=`
  varying vec3 vRoom;
  varying vec2 vRoomUv;
  uniform sampler2D roomClouds;
  uniform vec4 roomOcc[5];
  uniform float roomOccK[5];
  uniform vec4 roomSheet[5];
  uniform vec4 roomSheetK[5];
  uniform vec3 roomSheetAt[5];
  uniform vec3 roomSheetU[5];
  uniform vec3 roomSheetV[5];
  uniform vec4 roomSheetSun;
  // How much of the sun gets past the sheets to this point of the room: each a rectangle in the air, its shadow worked
  // out, not looked up. Back up the light from the point to the sheet's plane, and see where in the sheet that is;
  // its edge as soft as the sun is wide from there, and never under a pixel. (Drawn into the shadow map, a sheet a
  // millimetre over the table cast a shadow a texel or two wide, which showed the texels: Leonid, 2026-12-03, «Тіні
  // під картинками з зазубринами»)
  float roomSheets() {
    float lit = 1.0;
    for (int i = 0; i < 5; i++) {
      vec3 u = roomSheetU[i];
      vec3 v = roomSheetV[i];
      float uu = dot(u, u);
      float vv = dot(v, v);
      if (uu > 0.0) {
        vec3 n = cross(u, v);
        float facing = dot(n, roomSheetSun.xyz);
        // (a sheet edge on to the sun casts a line)
        if (abs(facing) > 0.02 * sqrt(uu * vv)) {
          float t = dot(n, vRoom - roomSheetAt[i]) / facing;
          if (t > 0.0) {
            vec3 h = vRoom - roomSheetSun.xyz * t - roomSheetAt[i];
            vec2 q = vec2(dot(h, u) / uu, dot(h, v) / vv);
            vec2 e = max(vec2(t * roomSheetSun.w) / sqrt(vec2(uu, vv)), fwidth(q) * 0.7);
            vec2 inside = 1.0 - smoothstep(-e, e, abs(q) - 1.0);
            lit *= 1.0 - inside.x * inside.y;
          }
        }
      }
    }
    return lit;
  }
  ${h_}
  uniform vec4 roomHung;
  uniform vec4 roomHungOff;
  uniform vec3 roomRippleAt;
  uniform vec2 roomRipples[8];
  uniform vec3 roomRippleTints[8];
  uniform mat4 roomRippleSun;
  vec3 roomRippleShift;
`,__={high:.003,wide:.035,turns:3,lift:4,tint:.22,stain:1.8,shore:.14},v_=`
  roomRippleShift = vec3(0.0);
  // (how much of it this place takes: all on the floor, less and less towards the wall's foot, none from there up)
  float rippleOn = roomRippleAt.z > 0.0
    ? 1.0 - smoothstep(${(m_-__.shore).toFixed(3)}, ${m_.toFixed(3)}, vRoomUv.y * 0.5)
    : 0.0;
  if (rippleOn > 0.0) {
    vec2 from = vRoomUv * 0.5 - roomRippleAt.xy;
    float far = length(from);
    float h = 0.0;
    float slope = 0.0;
    for (int i = 0; i < 8; i++) {
      if (roomRipples[i].y <= 0.0) continue;
      float q = (far - roomRipples[i].x) / ${__.wide.toFixed(4)};
      // (a crest with two lower ones before and behind it, fainter the further out)
      float env = rippleOn * roomRipples[i].y * exp(-q * q) / (1.0 + 1.5 * far);
      h += env * cos(${__.turns.toFixed(1)} * q);
      slope += env * (-2.0 * q * cos(${__.turns.toFixed(1)} * q) - ${__.turns.toFixed(1)} * sin(${__.turns.toFixed(1)} * q));
      float ink = rippleOn * roomRipples[i].y * exp(-q * q / ${(__.stain*__.stain).toFixed(3)});
      diffuseColor.rgb = mix(diffuseColor.rgb, roomRippleTints[i], ink * ${__.tint.toFixed(3)});
    }
    h *= ${__.high.toFixed(5)};
    slope *= ${(__.high/__.wide).toFixed(6)};
    vec3 nW = normalize(normal * mat3(viewMatrix));
    // (the way out from the foot, in the plaster: across the room, and along the profile to the wall and up it)
    vec3 along = vec3(from.x, from.y * nW.z, -from.y * nW.y) / max(far, 1e-4);
    normal = normalize(normal - mat3(viewMatrix) * along * slope);
    roomRippleShift = mat3(roomRippleSun) * (nW * h * ${__.lift.toFixed(2)});
  }
`,y_=`
  {
    float k = streakAt(vRoom.xy) * smoothstep(0.06, 0.12, vRoom.y);
    if (k > 0.0) {
      if (roomHung.w > 0.0) {
        vec2 a = vRoom.xy - roomHungOff.xy;
        float sheet = smoothstep(-0.004, 0.004, roomHung.x - abs(a.x))
          * smoothstep(-0.004, 0.004, roomHung.y - a.y) * smoothstep(-0.004, 0.004, a.y - roomHung.z);
        vec2 b = vRoom.xy - roomHungOff.zw;
        float roller = smoothstep(-0.007, 0.007, roomHung.x + 0.03 - abs(b.x))
          * smoothstep(-0.007, 0.007, 0.013 - abs(b.y - roomHung.z));
        k *= 1.0 - roomHung.w * max(sheet, roller);
      }
      reflectedLight.directDiffuse += directionalLights[0].color
        * saturate(dot(normal, directionalLights[0].direction)) * k * BRDF_Lambert(material.diffuseContribution);
    }
  }
`,b_=`
  {
    float cloud = texture2D(roomClouds, vRoomUv * 0.43).r * 0.6
      + texture2D(roomClouds, mat2(0.8, 0.6, -0.6, 0.8) * vRoomUv * 1.7 + 0.37).g * 0.4;
    diffuseColor.rgb *= 1.0 + (cloud - 0.5) * 0.035;
  }
`,x_=`
  {
    float occ = 1.0;
    for (int i = 0; i < 5; i++) {
      float d = max(length(vRoom.xz - roomOcc[i].xy) - roomOcc[i].z, 0.0) / roomOcc[i].w;
      occ *= 1.0 - roomOccK[i] / (1.0 + d * (1.6 + d * 2.4));
    }
    // (a sheet over the table: the room's light kept off it under the sheet and a little way round, by how near it is)
    for (int i = 0; i < 5; i++) {
      vec4 k = roomSheetK[i];
      if (k.z > 0.0) {
        vec2 q = vRoom.xz - roomSheet[i].xy;
        q = vec2(q.x * k.x + q.y * k.y, q.y * k.x - q.x * k.y);
        vec2 e = abs(q) - roomSheet[i].zw;
        float d = length(max(e, 0.0)) + min(max(e.x, e.y), 0.0);
        occ *= 1.0 - k.z * (1.0 - smoothstep(-k.w, k.w, d));
      }
    }
    occ = mix(occ, 1.0, smoothstep(0.0, 0.08, vRoom.y));
    reflectedLight.indirectDiffuse *= occ;
    reflectedLight.indirectSpecular *= occ;
  }
`;async function S_(e,t,n){await Wf([[256,5,3],[256,4,11]]);let r=Gf(256,5,3),i=Gf(256,4,11);await we();let a=Hf(256,256,(e,t,n)=>{let a=e.createImageData(t,n);for(let e=0;e<t*n;e++)a.data[e*4]=r[e]*255,a.data[e*4+1]=i[e]*255,a.data[e*4+3]=255;e.putImageData(a,0,0)},{aniso:n}),o=Array.from({length:5},()=>new sr(0,0,1,1)),s=[,,,,,].fill(0),c=Array.from({length:5},()=>new sr(0,0,1,1)),l=Array.from({length:5},()=>new sr(1,0,0,1)),u=Array.from({length:5},()=>new J),d=Array.from({length:5},()=>new J),f=Array.from({length:5},()=>new J),p=new sr(0,-1,0,s_/2),m=new J(0,0,0),h=Array.from({length:8},()=>new q(0,0)),g=Array.from({length:8},()=>new X),_={roomStreak:{value:new sr(0,0,0,0)},roomHung:{value:new sr(0,0,0,0)},roomHungOff:{value:new sr(0,0,0,0)}},v=new Io({color:Rf(.262,.285,.222),roughness:.94});v.defines={...v.defines,SCENE_FLOOR:``},v.onBeforeCompile=e=>{e.uniforms.roomClouds={value:a},e.uniforms.roomOcc={value:o},e.uniforms.roomOccK={value:s},e.uniforms.roomSheet={value:c},e.uniforms.roomSheetK={value:l},e.uniforms.roomSheetAt={value:u},e.uniforms.roomSheetU={value:d},e.uniforms.roomSheetV={value:f},e.uniforms.roomSheetSun={value:p},Object.assign(e.uniforms,_),e.uniforms.roomRippleAt={value:m},e.uniforms.roomRipples={value:h},e.uniforms.roomRippleTints={value:g},e.uniforms.roomRippleSun={value:b.shadow.matrix},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vRoom;
varying vec2 vRoomUv;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vRoom = (modelMatrix * vec4(transformed, 1.0)).xyz;
vRoomUv = uv;`),Object.assign(e.uniforms,Th),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${g_}\n${wh}`).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>\n${Eh(`vRoom`)}`).replace(`#include <map_fragment>`,`#include <map_fragment>\n${b_}`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>\n${v_}`).replace(`#include <aomap_fragment>`,`#include <aomap_fragment>\n${x_}\n${y_}`)};let y=new Z(C_(f_.wall,f_.round,6,p_),v);y.receiveShadow=!0,e.add(y);let b=new Hs(16777215,o_);b.color.setRGB(1,.95,.84),b.castShadow=!0,b.shadow.mapSize.set(2048,2048),b.shadow.camera.near=c_,b.shadow.camera.far=l_,b.shadow.bias=-8e-5,b.shadow.normalBias=4e-4,b.shadow.radius=s_;let x=a_(t,b,y);e.add(b,b.target);let S=new Hs(14674175,.25);S.position.set(1.4,.9,1.2),e.add(S);for(let e of[b,S])e.layers.enable(31);let C=new J(0,1,0),w=new J,T=new J,E=new J,D=new J,O=[0,1].map(()=>({middle:new J(0,.1,0),half:0}));return{sun:b,fill:S,sweep:y,aim:(e,t,n,r,i,a=0)=>{let o=O[a],s=o.middle,c=o.half;E.copy(e).negate(),w.crossVectors(C,E).normalize(),T.crossVectors(E,w);let l=1/0,u=-1/0,d=1/0,f=-1/0,p=1/0,m=-1/0;for(let t=0;t<8;t++){D.set(t&1?i.max.x:i.min.x,t&2?i.max.y:i.min.y,t&4?i.max.z:i.min.z);let n=D.dot(w),r=D.dot(T),a=D.dot(e);l=Math.min(l,n),u=Math.max(u,n),d=Math.min(d,r),f=Math.max(f,r),p=Math.min(p,a),m=Math.max(m,a)}let h=Math.max(u-l,f-d)/2,g=s.dot(w),_=s.dot(T),v=l>g-c+u_.spare*.5&&u<g+c-u_.spare*.5&&d>_-c+u_.spare*.5&&f<_+c-u_.spare*.5;!i.isEmpty()&&(!v||c>h+u_.spare+u_.loose)&&(s.set(0,0,0).addScaledVector(w,(l+u)/2).addScaledVector(T,(d+f)/2).addScaledVector(e,(p+m)/2),c=Math.min(u_.max,Math.max(u_.min,Math.ceil((h+u_.spare)/u_.step)*u_.step)),o.half=c);let S=b.shadow.camera;c>0&&S.right!==c&&(S.left=S.bottom=-c,S.right=S.top=c,S.updateProjectionMatrix()),b.target.position.copy(s),b.position.copy(s).addScaledVector(e,-3),y.position.z=d_-r;let k=x.sun;D.copy(t.c).sub(s),k[0]=D.dot(w),k[1]=D.dot(T),k[2]=t.w/2,k[3]=t.h/2,k[4]=Math.cos(t.rot),k[5]=Math.sin(t.rot),k[6]=t.bar/2,k[7]=n,k[8]=t.cols,k[9]=t.rows,k[10]=t.bars,k[11]=t.angle,k[12]=2*c,k[13]=3.5000000000000004,k[14]=-1.1+t.dist-D.dot(e)},occlude:e=>{for(let t=0;t<5;t++){let n=e[t];n&&o[t].set(n.x,n.z,n.foot,n.reach),s[t]=n?n.k:0}},sheets:(e,t)=>{p.set(t.x,t.y,t.z,s_/2);for(let t=0;t<5;t++){let n=e[t];if(!n){l[t].z=0,d[t].set(0,0,0);continue}u[t].copy(n.at),d[t].copy(n.u),f[t].copy(n.v);let r=Math.hypot(n.u.x,n.u.z);c[t].set(n.at.x,n.at.z,r,Math.hypot(n.v.x,n.v.z)),r>1e-4?l[t].set(n.u.x/r,n.u.z/r,n.k,n.reach):l[t].z=0}},shadows:x,streak:_,ripple:(e,t,n,r)=>{h[e].set(t,n),n>0&&g[e].set(r)},ripplesAt:(e,t,n)=>m.set(e,p_-(t-y.position.z),+!!n)}}function C_(e,t,n=6,r=3,i=3){let a=[];for(let n=0;n<=20;n++)a.push([r-(r-(e+t))*n/20,0]);for(let n=1;n<=24;n++){let r=-Math.PI/2-Math.PI/2*n/24;a.push([e+t+t*Math.cos(r),t+t*Math.sin(r)])}for(let n=1;n<=20;n++)a.push([e,t+(i-t)*n/20]);let o=[],s=[],c=[],l=0;a.forEach(([e,t],r)=>{r&&(l+=Math.hypot(e-a[r-1][0],t-a[r-1][1]));for(let r=0;r<=24;r++){let i=-n/2+n*r/24;o.push(i,t,e),s.push(i/.5,l/.5)}});for(let e=0;e<a.length-1;e++)for(let t=0;t<24;t++){let n=e*25+t,r=n+24+1;c.push(n,n+1,r,n+1,r+1,r)}let u=new Vi;return u.setAttribute(`position`,new ki(o,3)),u.setAttribute(`uv`,new ki(s,2)),u.setIndex(c),u.computeVertexNormals(),u}var w_=[`bowl`,`holder`,`lid`],T_=.62,E_=new J;function D_(e){let t=e.geometry.attributes.position;e.geometry.computeBoundingBox();let{min:n,max:r}=e.geometry.boundingBox,i=0,a=0;for(let e=0;e<t.count;e++){let o=t.getY(e),s=Math.hypot(t.getX(e),t.getZ(e));o<n.y+.003&&(i=Math.max(i,s)),o>r.y-.003&&(a=Math.max(a,s))}return{lo:i,hi:a}}function O_(e){let t=e.map(e=>Object.fromEntries(w_.map(t=>[t,D_(e[t])]))),n=yg.map(()=>new ci),r=[];return{list(){return r.length=0,e.forEach((e,i)=>{if(e.bowl.visible||e.lid.visible||e.holder.visible){yg.forEach((t,r)=>n[r].copy(Eg(e[t])));for(let a of w_){let o=e[a];if(!o.visible)continue;let s=n[yg.indexOf(a)],c=Math.max(0,s.min.y);if(c>.3)continue;let l=(s.min.x+s.max.x)/2,u=(s.min.z+s.max.z)/2,d=Math.max(s.max.x-s.min.x,s.max.z-s.min.z)/2,f=s.max.y;for(let t=0;t<2;t++)yg.forEach((t,r)=>{let i=n[r];t===a||!e[t].visible||i.max.y<=f||i.min.y>f+.012||Math.hypot((i.min.x+i.max.x)/2-l,(i.min.z+i.max.z)/2-u)<.03&&(f=i.max.y)});E_.set(0,1,0).applyQuaternion(o.quaternion);let p=t[i][a];r.push({x:l,z:u,foot:Math.abs(E_.y)>.9?(E_.y>0?p.lo:p.hi)*o.scale.x:d,reach:.5*Vn.clamp(f-s.min.y,d,3*d)+c,k:T_*d*d/(d*d+6*c*c)})}}}),r.sort((e,t)=>t.k-e.k).slice(0,5)}}}var k_=[`bowl`,`lid`,`holder`],A_=e=>(!!e.clippingPlanes?.length||e.alphaToCoverage)&&!e.transparent&&e.depthTest&&e.depthWrite&&e.colorWrite&&e.depthFunc===3&&e.alphaTest===0&&!e.alphaMap&&!e.polygonOffset&&!e.userData.wave;function j_(e){let t=new ra({colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),n=new Map([[0,t]]),r=e=>{let r=n.get(e);return r||n.set(e,r=Object.assign(t.clone(),{side:e})),r},i=[];for(let t of k_)e[t].traverse(e=>{let t=e,n=t.material;if(!t.isMesh||Array.isArray(n)||!A_(n))return;let a=new Z(t.geometry,r(n.side));a.renderOrder=-1e3,a.castShadow=a.receiveShadow=!1,t.add(a),i.push({twin:a,of:t,own:n})});return{update(e,t){for(let n of i)n.twin.visible=!t&&e<.001&&n.of.material===n.own},dispose(){for(let e of i)e.twin.removeFromParent();for(let e of n.values())e.dispose()}}}var M_={rise:.75,fall:.5,soft:.004,past:.03,coat:.32,rim:.7,band:.7,lift:.012},N_=`
  varying vec3 vW;
  varying vec3 vN;
  varying vec3 vV;
  void main() {
    vec4 w = modelMatrix * vec4(position, 1.0);
    vW = w.xyz;
    vec4 v = viewMatrix * w;
    vV = v.xyz;
    vN = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * v;
  }
`,P_=`
  uniform vec3 uTint;
  uniform vec3 uUp;
  uniform vec3 uRight;
  // x: the front's height along the frame's up (m), y: its half width (m), z: the clock (s)
  uniform vec3 uFront;
  varying vec3 vW;
  varying vec3 vN;
  varying vec3 vV;
  void main() {
    float across = dot(vW, uRight);
    // (the glaze wave's edge: a long swell and a short one, running along it as the clock goes: clay.ts, clayFrontAt)
    float front = uFront.x + 0.0035 * sin(across * 95.0 + uFront.z * 1.3) + 0.0014 * sin(across * 240.0 - uFront.z * 2.1);
    float d = dot(vW, uUp) - front;
    float soft = max(uFront.y, length(fwidth(vW)) * 1.5);
    float under = 1.0 - smoothstep(-soft, soft, d);
    float band = exp(-pow(d / (2.5 * uFront.y), 2.0));
    float rim = pow(1.0 - abs(dot(normalize(vN), normalize(-vV))), 2.0);
    float a = under * (${M_.coat.toFixed(3)} + ${M_.rim.toFixed(3)} * rim) + ${M_.band.toFixed(3)} * band;
    gl_FragColor = vec4(uTint * (1.0 + 0.6 * band), clamp(a, 0.0, 1.0));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function F_(e){let t=new X(H[`accent-matcha`]),n=new J,i=new J,a=yg.map(r=>{let a=new Po({uniforms:{uTint:{value:t},uUp:{value:n},uRight:{value:i},uFront:{value:new J}},vertexShader:N_,fragmentShader:P_,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),o=Object.assign(a.clone(),{uniforms:a.uniforms,side:2}),s=[];e[r].traverse(e=>{let t=e,n=t.material;t.isMesh&&!Array.isArray(n)&&(!n.colorWrite||n.transparent||n.side===1||n.alphaTest>0||s.push(t))});let c=s.map(e=>{let t=e.material,n=new Z(e.geometry,t.side===2?o:a);return n.name=`hover`,n.visible=!1,n.castShadow=n.receiveShadow=!1,e.add(n),n}),l=e[r].geometry;l.boundingBox||l.computeBoundingBox();let u=l.boundingBox.clone();for(let t of e[r].children)t.name.startsWith(`chasen_tines`)&&(t.geometry.boundingBox||t.geometry.computeBoundingBox(),t.updateMatrix(),u.union(t.geometry.boundingBox.clone().applyMatrix4(t.matrix)));return{key:r,lit:a,both:o,lights:c,body:{x:(u.min.x+u.max.x)/2,z:(u.min.z+u.max.z)/2,r:Math.max(u.max.x-u.min.x,u.max.z-u.min.z)/2,y0:u.min.y,y1:u.max.y},u:0,lift:0}}),o=new uc,s=new q,c=new na,l=new Y,u=new Y,d=new J,f=new J,p=null,m=(e,t)=>{let n=e.origin.x-t.x,r=e.origin.z-t.z,{x:i,z:a}=e.direction,o=1/0,s=i*i+a*a;if(s>1e-12){let c=n*i+r*a,l=c*c-s*(n*n+r*r-t.r*t.r);if(l>=0)for(let n of[(-c-Math.sqrt(l))/s,(-c+Math.sqrt(l))/s]){let r=e.origin.y+n*e.direction.y;n>0&&r>=t.y0&&r<=t.y1&&(o=Math.min(o,n))}}if(Math.abs(e.direction.y)>1e-12)for(let s of[t.y0,t.y1]){let c=(s-e.origin.y)/e.direction.y,l=n+c*i,u=r+c*a;c>0&&l*l+u*u<=t.r*t.r&&(o=Math.min(o,c))}return o},h=(t,n,r)=>{s.set(t/window.innerWidth*2-1,-(n/window.innerHeight)*2+1),o.setFromCamera(s,r);let i=null,f=1/0;for(let t of a){let n=e[t.key];if(n.visible){n.updateWorldMatrix(!0,!1);for(let e of t.lift>0?[0,t.lift]:[0]){u.copy(n.matrixWorld),u.elements[13]-=e,c.copy(o.ray).applyMatrix4(l.copy(u).invert());let r=m(c,t.body);if(r===1/0)continue;let a=c.at(r,d).applyMatrix4(u).distanceTo(o.ray.origin);a<f&&(f=a,i=t.key)}}}return i};return{update(t,o,s,c,l){for(let t of a)e[t.key].position.y+=t.lift;o.updateMatrixWorld(),p=t?h(t.x,t.y,o):null,n.set(0,1,0).applyQuaternion(o.quaternion),i.set(1,0,0).applyQuaternion(o.quaternion);for(let t of a){let i=+(t.key===p);t.u=l?i:i>t.u?Math.min(1,t.u+s/M_.rise):Math.max(0,t.u-s/M_.fall);let a=l?0:M_.lift*r(t.u);e[t.key].position.y+=a-t.lift,t.lift=a;for(let e of t.lights)e.visible=t.u>0;if(t.u<=0)continue;let o=Eg(e[t.key]),u=1/0,d=-1/0;for(let e=0;e<8;e++){let t=Vf(o,e,f).dot(n);u=Math.min(u,t),d=Math.max(d,t)}let m=u-M_.past+(d-u+2*M_.past)*r(t.u);t.lit.uniforms.uFront.value.set(m,M_.soft,c)}},named(e){return e===p},get moving(){return a.some(e=>e.u>0&&e.u<1)},dispose(){for(let e of a){for(let t of e.lights)t.removeFromParent();e.lit.dispose(),e.both.dispose()}}}}var I_=1.05;function L_(e){return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function R_(e){let t=Float32Array.from({length:4096},e),n=(e,n)=>t[(n%64+64)%64*64+(e%64+64)%64];return(e,t)=>{let i=Math.floor(e),a=Math.floor(t),o=e-i,s=t-a;o=r(o),s=r(s);let c=n(i,a)+(n(i+1,a)-n(i,a))*o;return c+(n(i,a+1)+(n(i+1,a+1)-n(i,a+1))*o-c)*s}}function z_(){let e=R_(L_(23)),t=R_(L_(31));return(n,r)=>a(.22,.66,e(n*1.6+40,r*1.6+40))*(.45+.55*a(.25,.7,t(n*5+9,r*5+9)))}function B_(e,t,n,r,i,a,o=.96){let s=L_(t),c=2.1*r*e,l=Math.ceil(2*I_/c),u=Array.from({length:l*l},()=>[]),d=[],f=e=>Math.min(l-1,Math.max(0,Math.floor((e+I_)/c)));for(let t=0;t<n;t++){let r=(s()*2-1)*I_,p=(s()*2-1)*I_;if(!a(r,p,s))continue;let m=i(t/n,s)*e,h=!0;for(let e=f(p-c);h&&e<=f(p+c);e++)for(let t=f(r-c);h&&t<=f(r+c);t++)for(let n of u[e*l+t]){let e=(m+d[n].r)*o;if((d[n].x-r)**2+(d[n].y-p)**2<e*e){h=!1;break}}h&&(u[f(p)*l+f(r)].push(d.length),d.push({x:r,y:p,r:m,own:s(),kind:0,how:0}))}return d}function V_(e){let t=z_(),n=B_(e,11,3e5,.27,(e,t)=>.24-.13*e-.03*t(),()=>!0),r=B_(e,13,2e5,.1,e=>.1-.05*e,()=>!0),i=L_(17);for(let a of[...n,...r]){let n=t(a.x,a.y);a.r>.17*e&&i()<.1+.2*n?Object.assign(a,{kind:2,how:.5+.4*i()}):i()<.004+.03*n&&Object.assign(a,{kind:1,how:.55+.35*i()})}let a=B_(e,19,9e4,.6,(e,t)=>.12+.48*t()**3,(e,n,r)=>r()<.03+.97*t(e,n)**1.5,1.15);for(let e of a)Object.assign(e,{kind:1,how:.7+.28*i()});let o=[...n,...r,...a],s=new Float32Array(o.length*4),c=new Float32Array(o.length*2);return o.forEach((e,t)=>{s[t*4]=e.x,s[t*4+1]=e.y,s[t*4+2]=e.r,s[t*4+3]=e.own,c[t*2]=e.kind,c[t*2+1]=e.how}),{at:s,look:c}}var H_=.4;function U_(e){let n=R_(L_(5)),r=new Float32Array(e*e);for(let i=0;i<e;i++)for(let a=0;a<e;a++){let o=(a+.5)/e*2-1,s=(i+.5)/e*2-1;r[i*e+a]=t(.06+.3*n(o*1.7+9,s*1.7+4)+.46*Math.hypot(o,s))}let i=new Oa(r,e,e,Qe,W);return i.minFilter=i.magFilter=U,i.needsUpdate=!0,i}var W_=`
  vec3 bubbleLook(vec2 at, float clear, float dome) {
    float l2 = min(dot(at, at), 1.0);
    float l = sqrt(l2);
    vec2 slope = at * dome / sqrt(1.0 - 0.9 * l2) * (1.0 - smoothstep(0.96, 1.0, l));
    // (clear nearly to its edge: a pit in the froth is a dark dot with an edge, not a smudge)
    float through = clear * pow(1.0 - l2, 0.3);
    // (a faint ring only: drawn strong, and stronger the clearer the film, every bubble was outlined, a bead on
    // the froth and not a pit in it)
    float ring = smoothstep(0.5, 0.86, l) * (1.0 - smoothstep(0.9, 1.0, l)) * 0.02;
    return vec3(0.5 + 0.5 * clamp(slope * ${H_}, -1.0, 1.0), 0.5 + 0.5 * (through - ring));
  }
`,G_=e=>new Promise(t=>{let n=.001/e;if(typeof Worker>`u`)return t(V_(n));let r=new Worker(new URL(new URL(`froth.worker-C4AgCLdT.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),i=e=>{r.terminate(),t(e)};r.onmessage=({data:e})=>i(e),r.onerror=()=>i(V_(n)),r.postMessage(n)});function K_(e,t,n){let r=new lr(2048,2048,{depthBuffer:!1,generateMipmaps:!0,minFilter:Pe,magFilter:Me});r.texture.anisotropy=n,r.texture.wrapS=r.texture.wrapT=ke;let i=({at:t,look:n})=>{let i=new lr(2048,2048,{depthBuffer:!1,samples:4,generateMipmaps:!1,minFilter:U,magFilter:U}),a=new wo(2,2),o=new Ws;o.index=a.index,o.setAttribute(`position`,a.getAttribute(`position`)),o.setAttribute(`bubble`,new Ma(t,4)),o.setAttribute(`look`,new Ma(n,2)),o.instanceCount=n.length/2;let s=new Po({vertexShader:`
      attribute vec4 bubble;
      attribute vec2 look;
      varying vec2 vAt;
      varying vec3 vLook;
      void main() {
        vAt = position.xy;
        vLook = vec3(look, bubble.w);
        gl_Position = vec4((bubble.xy + position.xy * bubble.z) / ${I_.toFixed(3)}, 0.0, 1.0);
      }
    `,fragmentShader:`
      varying vec2 vAt;
      varying vec3 vLook;
      void main() {
        float l2 = dot(vAt, vAt);
        if (l2 > 1.0) discard;
        float l = sqrt(l2);
        vec2 slope = vec2(0.0);
        float through = 0.0;
        if (vLook.x > 1.5) {
          // whole: a dome, steep at its foot, so the light's glint is a dot well inside it
          slope = vAt * vLook.y / sqrt(1.0 - 0.9 * l2) * (1.0 - smoothstep(0.92, 1.0, l));
          through = 0.12 * (1.0 - l2);
        } else if (vLook.x > 0.5) {
          // A pore: a hole, the dark tea at its bottom nearly to its edge, and its lip a thin ring where the froth bends
          // down into it, wet: a glint on the side the light comes from. (With a wide wall, half lit and half in
          // shade, every pore was a crater, a bump on the froth)
          slope = -vAt / max(l, 1e-3) * 1.2 * smoothstep(0.72, 0.9, l) * (1.0 - smoothstep(0.95, 1.0, l));
          through = vLook.y * (1.0 - smoothstep(0.7, 0.92, l));
        }
        gl_FragColor = vec4(0.5 + 0.5 * clamp(slope * ${H_}, -1.0, 1.0), 0.5 + 0.5 * through, vLook.z);
      }
    `,depthTest:!1,depthWrite:!1}),c=new Z(o,s);c.frustumCulled=!1;let l=new qr;l.add(c);let u=new Z(a,new Po({vertexShader:`void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`void main() { gl_FragColor = vec4(0.5); }`,depthTest:!1,depthWrite:!1}));u.frustumCulled=!1,u.renderOrder=-1,l.add(u);let d=e.getRenderTarget(),f=e.autoClear,p=new Bs(-1,1,1,-1,0,1);e.setRenderTarget(i),e.autoClear=!1,e.render(l,p);let m=new Z(a,new Po({uniforms:{map:{value:i.texture}},vertexShader:`void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`uniform sampler2D map;
void main() { gl_FragColor = texelFetch(map, ivec2(gl_FragCoord.xy), 0); }`,depthTest:!1,depthWrite:!1}));m.frustumCulled=!1;let h=new qr;h.add(m),e.setRenderTarget(r),e.render(h,p),e.autoClear=f,e.setRenderTarget(d),o.dispose(),s.dispose(),u.material.dispose(),m.material.dispose(),a.dispose(),i.dispose()},a=null;return{fine:r.texture,arrival:U_(128),drawn:()=>a??=t.then(i)}}var q_=`
  varying vec3 vWorld;
  void main() {
    vec4 w = modelMatrix * vec4(position, 1.0);
    vWorld = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`,J_=`
  uniform vec3 uGround;
  uniform vec3 uColor;
  uniform vec3 uAccent;
  uniform float uLaser;
  uniform float uGlowPass;
  varying vec3 vWorld;
  ${wh}
  void main() {
    float e = passed(vWorld);
    float past = max(e, 0.0);
    float gone = step(0.0, e);
    float near = exp(-max(length(vWorld.xz - uAxis) - 0.056, 0.0) / 0.7);
    // light where the wave has just passed, dying back
    float lit = 0.05 * gone * pow(1.0 - smoothstep(0.0, ${gh.room}, past), 2.0);
    float edge = exp(-abs(e) / 0.005) * 0.6 + exp(-abs(e) / 0.035) * 0.06;
    vec3 light = (mix(uAccent, uColor, 0.55) * lit + mix(uAccent, uColor, 0.8) * edge) * uLaser * near;
    // (on the way out the room has no edge of its own: it is lit softly, from the set)
    if (uPrint.w > 0.5) light = vec3(0.0);
    // (into the glow, only the light)
    gl_FragColor = vec4(mix(uGround + light, light, uGlowPass), 1.0);
  }
`,Y_=`
  attribute vec3 dir;
  attribute vec4 seed;
  uniform float uRatio;
  uniform float uLife;
  uniform float uOn;
  uniform float uGlowPass;
  varying float vAlpha;
  varying float vKind;
  ${wh}
  void main() {
    vec4 w = modelMatrix * vec4(position, 1.0);
    vec3 n = normalize(mat3(modelMatrix) * dir);
    // (each lets go a little after the front, at its own moment)
    float life = (passed(w.xyz) - seed.x * 0.04) / uLife;
    if (life <= 0.0 || life >= 1.0 || uOn <= 0.0) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      vAlpha = 0.0;
      vKind = 0.0;
      return;
    }
    float ease = 1.0 - (1.0 - life) * (1.0 - life);
    vec3 p = w.xyz
      + n * (0.0015 + ease * (0.008 + 0.03 * seed.y))
      + vec3(0.0, ease * (0.006 + 0.035 * seed.z), 0.0);
    gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
    // (a mote of dust, a few pixels of soft light, most of them small; the glow's picture is smaller (bloom.ts), a mote
    // as wide on the screen as many fewer of its pixels, and never under one: one smaller is as much fainter)
    float size = uRatio * mix(1.0, ${(1/4).toFixed(4)}, uGlowPass) * (2.5 + 3.5 * seed.w * seed.w) * (1.0 - 0.4 * life);
    gl_PointSize = max(size, 1.0);
    // each catches the light and loses it as it drifts, softly, by the wave's own going
    float twinkle = 0.55 + 0.45 * sin(life * (9.0 + 14.0 * seed.y) + seed.z * 6.2831853);
    vAlpha = pow(1.0 - life, 1.6) * twinkle * 0.6 * uOn * mix(1.0, 0.6, uGlowPass) * min(1.0, size * size);
    vKind = seed.w;
  }
`,X_=`
  uniform vec3 uColor;
  uniform vec3 uAccent;
  varying float vAlpha;
  varying float vKind;
  void main() {
    vec2 q = gl_PointCoord - 0.5;
    float r2 = dot(q, q) * 4.0;
    float mote = exp(-r2 * 4.0) + exp(-r2 * 16.0) * 0.8;
    vec3 c = vKind > 0.8 ? mix(uAccent, uColor, 0.5) : uColor;
    float a = mote * vAlpha;
    gl_FragColor = vec4(c * a, a);
  }
`;function Z_(e,t,n){let r=e.attributes.position,i=e.attributes.normal,a=e.index,o=a?a.count/3:r.count/3,s=(e,t)=>a?a.getX(e*3+t):e*3+t,c=new J,l=new J,u=new J,d=new J,f=[],p=0;for(let e=0;e<o;e++){c.fromBufferAttribute(r,s(e,0)),l.fromBufferAttribute(r,s(e,1)),u.fromBufferAttribute(r,s(e,2)),d.fromBufferAttribute(i,s(e,0));let t=(c.x+l.x+u.x)/3,n=(c.z+l.z+u.z)/3,a=t*d.x+n*d.z>.2*Math.hypot(t,n)||d.y>.7;p+=a?l.clone().sub(c).cross(u.clone().sub(c)).length()/2:0,f.push(p)}let m=new Float32Array(t*3),h=new Float32Array(t*3);for(let e=0;e<t;e++){let t=n()*p,a=0,o=f.length-1;for(;a<o;){let e=a+o>>1;f[e]<t?a=e+1:o=e}c.fromBufferAttribute(r,s(a,0)),l.fromBufferAttribute(r,s(a,1)),u.fromBufferAttribute(r,s(a,2));let g=n(),_=n();g+_>1&&(g=1-g,_=1-_);let v=c.clone().addScaledVector(l.clone().sub(c),g).addScaledVector(u.clone().sub(c),_);d.fromBufferAttribute(i,s(a,0)),m.set([v.x,v.y,v.z],e*3),h.set([d.x,d.y,d.z],e*3)}return{position:m,dir:h}}function Q_(e,t){let n=new Float32Array(e*3),r=new Float32Array(e*3);for(let i=0;i<e;i++){let e=.06+.75*t()**1.8,a=t()*Math.PI*2;n.set([e*Math.cos(a),5e-4,e*Math.sin(a)],i*3),r.set([.25*Math.cos(a),1,.25*Math.sin(a)],i*3)}return{position:n,dir:r}}var $_=.08;function ev(e){let t=[],n=()=>-(.01+.05*e()),r=()=>.35+.6*e()+(e()>.88?1.8:0);for(let i=-14;i<=14;i++)for(let a=-14;a<=14;a++){let[o,s]=[i*$_,a*$_];Math.abs(o)<.07&&Math.abs(s)<.07||e()>.5||t.push(o,0,s,o,1.2,s,r(),0,1,n())}for(let i of[0,0,$_,2*$_,4*$_,7*$_])for(let a=0;a<22;a++){let a=e()>.5,o=Math.round((e()*2-1)*14),s=Math.round((e()*2-1)*14),c=[s,s+(2+Math.floor(e()*6))*(e()>.5?1:-1)].sort((e,t)=>e-t),l=e=>a?[e*$_,i,o*$_]:[o*$_,i,e*$_];Math.abs(c[0])>Math.abs(c[1])&&c.reverse(),t.push(...l(c[0]),...l(c[1]),r()*.8,0,1,n())}for(let i=0;i<36;i++){let i=e()>.5,a=Math.round((e()*2-1)*8),o=Math.round((e()*2-1)*10),s=[o,o+(3+Math.floor(e()*10))*(e()>.5?1:-1)].sort((e,t)=>e-t);if(a===0)continue;let c=e=>i?[e*$_,0,a*$_]:[a*$_,0,e*$_];Math.abs(s[0])>Math.abs(s[1])&&s.reverse(),t.push(...c(s[0]),...c(s[1]),r(),0,1,n())}return t}function tv(e,t,n,r){let i={uFloor:n.uFloor,uScan:n.uScan,uAxis:n.uAxis,uPrint:n.uPrint,uCross:n.uCross,uCrossVP:n.uCrossVP,tCrossField:n.tCrossField,uGlowPass:n.uGlowPass},a={value:0},o=new Po({vertexShader:q_,fragmentShader:J_,uniforms:{...i,uGround:{value:r},uColor:{value:e},uAccent:{value:t},uLaser:a},transparent:!0,blending:5,blendSrc:207,blendDst:206,blendSrcAlpha:200,blendDstAlpha:201,depthTest:!1,depthWrite:!1,toneMapped:!1}),s=c(97),l={...i,uRatio:{value:1},uLife:{value:.3},uOn:{value:0},uColor:{value:e},uAccent:{value:t}},u=Ih(new Po({vertexShader:Y_,fragmentShader:X_,uniforms:l,depthTest:!1})),d=[],f=({position:e,dir:t})=>{let n=e.length/3,r=new Float32Array(n*4);for(let e=0;e<n*4;e++)r[e]=s();let i=new Vi;i.setAttribute(`position`,new Ei(e,3)),i.setAttribute(`dir`,new Ei(t,3)),i.setAttribute(`seed`,new Ei(r,4)),d.push(i);let a=new po(i,u);return a.frustumCulled=!1,a.matrixAutoUpdate=!1,a.renderOrder=5,a},p=f(Q_(4500,s));return{space:o,floor:p,lattice:ev(s),flecks:(e,t)=>f(Z_(e,t,s)),update(e){p.matrix.makeTranslation(e.axis.x,e.axis.y,e.axis.z),p.matrixWorld.copy(p.matrix),a.value=e.laser,l.uOn.value=e.shed,l.uRatio.value=e.ratio},dispose(){o.dispose(),u.dispose();for(let e of d)e.dispose()}}}var nv=128,rv=256,iv=64,av=1024,ov=6,sv={rest:16,stirred:2.5},cv=.2,lv=`
  ${Bf(`hash`)}
  // of the bubbles, the share a whisked bowl keeps; of those, the share that come up whole, how many seconds before
  // its end a whole one bursts, and over how many its crater closes
  const float KEPT = 0.05;
  const float WHOLE = 0.4;
  const float BURST = 12.0;
  const float CLOSING = 1.5;
`,uv=`
  const float DX = ${(2/nv).toFixed(6)};
  ${lv}
  // the curl of a few moving waves: eddies with no source and no sink in them
  vec2 eddies(vec2 p, float t) {
    vec2 v = vec2(0.0);
    for (int i = 0; i < 4; i++) {
      float a = float(i) * 1.9 + 0.6;
      vec2 k = vec2(cos(a), sin(a)) * (5.0 + float(i) * 3.1);
      v += vec2(k.y, -k.x) * cos(dot(k, p) + t * (2.0 + float(i) * 1.3)) / length(k);
    }
    return v * 0.25;
  }
  // Left alone, the tea is never still: it was just whisked, and it is hot. Its turn dies away over a few seconds
  // (swirl: 1 as the whisk leaves it, and a bowl met already whisked was whisked a moment ago), and what is left is
  // the heat's slow stirring: cells a centimetre or two across, a tenth of a millimetre a second. The froth and its
  // bubbles go with it; the rest of its life is the bubbles', bursting and closing (live). (It turned for ever, the
  // whole bowl at two millimetres a second: "просто щось крутиться по кругу", Leonid, 2026-11-30. Before that its flow
  // died away in six seconds and was stopped, and the bowl stood frozen: "трохи б більше руху рідини".)
  // Written out, not solved: from a stream function that is nothing at the wall, so it has no source and no sink and
  // runs along the wall, never through it, and it is added to the whisk's flow where the flow is read. (Solved with
  // the whisk's, as eddies laid over the bowl with no heed to the wall, it ran into the wall on one side and out of
  // it on the other: the froth was squeezed there and drawn out here, into whorls like a fingerprint, in six
  // seconds.) Weak, because the fine froth is a picture carried along: where the flow shears, it is drawn out
  // (The stream function is nothing at the wall and flat there: the tea and its froth cling to the glaze, still at
  // the wall and quickest a third of the way in. Turning as one with the wall at its quickest, the froth slid round
  // the bowl along the glaze, past the froth left on it: Leonid, 2026-11-30, "дивно, що піна на стіні теж
  // крутиться")
  vec2 idle(vec2 p, float t, float swirl) {
    float g = 0.003 + 0.034 * swirl;
    vec2 dg = vec2(0.0);
    for (int i = 0; i < 5; i++) {
      float a = float(i) * 2.4 + 0.6;
      vec2 k = vec2(cos(a), sin(a)) * (4.5 + float(i) * 1.3);
      float ph = dot(k, p) + t * (0.03 + float(i) * 0.011) + float(i) * 1.7;
      g += 0.0005 * cos(ph);
      dg -= 0.0005 * sin(ph) * k;
    }
    float w = max(1.0 - dot(p, p), 0.0);
    vec2 grad = -4.0 * p * w * g + w * w * dg;
    return vec2(grad.y, -grad.x);
  }
  // the wall: nothing flows into it, nothing moves beyond it
  vec2 walled(vec2 v, vec2 p) {
    float r = length(p);
    v -= p / max(r, 1e-4) * max(dot(v, p) / max(r, 1e-4), 0.0) * smoothstep(0.9, 1.0, r);
    return v * (1.0 - smoothstep(0.985, 1.01, r));
  }
  // the pressure beside a cell; the wall has the cell's own (nothing is pushed through it)
  float beside(sampler2D prs, ivec2 c, ivec2 d, float self) {
    ivec2 q = clamp(c + d, ivec2(0), ivec2(127));
    vec2 p = (vec2(q) + 0.5) / ${nv}.0 * 2.0 - 1.0;
    return dot(p, p) > 1.0 ? self : texelFetch(prs, q, 0).x;
  }
`;function dv(e,t,n=1){return new Fo({glslVersion:en,uniforms:t,vertexShader:`in vec3 position;
void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`precision highp float;\nprecision highp sampler2D;\n${n===1?`out vec4 o;`:`layout(location = 0) out vec4 o;
layout(location = 1) out vec4 o1;`}\n${uv}\n${e}`,depthTest:!1,depthWrite:!1})}function fv(e,t,n){let r=e.extensions.has(`EXT_color_buffer_float`),i=(e,t={})=>new lr(e,e,{type:Ve,depthBuffer:!1,...t}),a=(e,t={})=>{let n={read:i(e,t),write:i(e,t),swap(){[n.read,n.write]=[n.write,n.read]}};return n},o=a(nv),s=a(nv),c=i(nv),l=a(rv,{count:2,type:r&&e.extensions.has(`OES_texture_float_linear`)?W:Ve}),u=a(iv,{type:r?W:Ve,minFilter:U,magFilter:U}),d=new lr(av,av,{depthBuffer:!1,generateMipmaps:!0,minFilter:Pe,magFilter:Me}),f=new sr(0,0,.42,0),p=new q,m={dt:{value:1/60},flowDt:{value:1/60},time:{value:0},foam:{value:0},whisk:{value:f},whiskVel:{value:p},swirl:{value:0}},h=dv(`
    uniform sampler2D vel;
    uniform float dt;
    uniform float time;
    uniform vec4 whisk;
    uniform vec2 whiskVel;
    void main() {
      vec2 uv = gl_FragCoord.xy / ${nv}.0;
      vec2 p = uv * 2.0 - 1.0;
      vec2 v = texture(vel, uv).xy;
      // (once the whisk is lifted out, its flow dies in a second: going on for six, its eddies drew the froth out into
      // whorls, a map of winds over the bowl, Leonid, 2026-11-30)
      v = texture(vel, uv - v * dt * 0.5).xy * exp(-dt * (0.8 + 3.0 * (1.0 - whisk.w)));
      // within the whisk's ring: the tines pass through the tea more than they carry it (carried whole, the tea only
      // shook to and fro with them); what they leave is eddies, as strong as they are fast, and a slow turn of the
      // whole bowl
      float held = (1.0 - smoothstep(whisk.z * 0.75, whisk.z * 1.1, length(p - whisk.xy))) * whisk.w;
      vec2 driven = whiskVel * 0.3 + eddies(p * 1.3, time * 1.5) * (0.4 + 0.45 * length(whiskVel)) + vec2(-p.y, p.x) * 0.5;
      v = mix(v, driven, held * (1.0 - exp(-dt * 25.0)));
      o = vec4(walled(v, p), 0.0, 1.0);
    }`,{vel:{value:null},dt:m.flowDt,time:m.time,whisk:m.whisk,whiskVel:m.whiskVel}),g=dv(`
    uniform sampler2D vel;
    void main() {
      ivec2 c = ivec2(gl_FragCoord.xy);
      ivec2 hi = ivec2(127);
      float l = texelFetch(vel, clamp(c - ivec2(1, 0), ivec2(0), hi), 0).x;
      float r = texelFetch(vel, clamp(c + ivec2(1, 0), ivec2(0), hi), 0).x;
      float b = texelFetch(vel, clamp(c - ivec2(0, 1), ivec2(0), hi), 0).y;
      float t = texelFetch(vel, clamp(c + ivec2(0, 1), ivec2(0), hi), 0).y;
      o = vec4((r - l + t - b) / (2.0 * DX), 0.0, 0.0, 1.0);
    }`,{vel:{value:null}}),_=dv(`
    uniform sampler2D prs;
    uniform sampler2D dv;
    uniform float keep;
    void main() {
      ivec2 c = ivec2(gl_FragCoord.xy);
      float self = texelFetch(prs, c, 0).x;
      float sum = beside(prs, c, ivec2(-1, 0), self) + beside(prs, c, ivec2(1, 0), self)
        + beside(prs, c, ivec2(0, -1), self) + beside(prs, c, ivec2(0, 1), self);
      o = vec4((sum - DX * DX * texelFetch(dv, c, 0).x) * 0.25 * keep, 0.0, 0.0, 1.0);
    }`,{prs:{value:null},dv:{value:c.texture},keep:{value:1}}),v=dv(`
    uniform sampler2D vel;
    uniform sampler2D prs;
    void main() {
      ivec2 c = ivec2(gl_FragCoord.xy);
      vec2 p = gl_FragCoord.xy / ${nv}.0 * 2.0 - 1.0;
      float self = texelFetch(prs, c, 0).x;
      vec2 grad = vec2(
        beside(prs, c, ivec2(1, 0), self) - beside(prs, c, ivec2(-1, 0), self),
        beside(prs, c, ivec2(0, 1), self) - beside(prs, c, ivec2(0, -1), self)) / (2.0 * DX);
      o = vec4(walled(texelFetch(vel, c, 0).xy - grad, p), 0.0, 1.0);
    }`,{vel:{value:null},prs:{value:null}}),y=new q,b=new sr,x=dv(`
    uniform sampler2D vel;
    uniform sampler2D prs;
    uniform sampler2D srf;
    uniform sampler2D adv;
    uniform float dt;
    uniform float time;
    uniform float swirl;
    uniform vec2 fresh;
    void main() {
      vec2 uv = gl_FragCoord.xy / ${rv}.0;
      vec2 v = texture(vel, uv).xy;
      // The froth goes with the tea's slow flow, and only a little with the whisk's: under the whisk the tea runs
      // through it more than it carries it whole. (Carried by the whisk's eddies in full, it was drawn out into
      // whorls, "a map of winds", which showed as the whisk left and then gave way to fresh froth at once, the
      // bubbles blinking: Leonid, 2026-11-30. The bubbles large enough to see still ride the whole flow: live)
      vec2 back = uv - (v * ${cv.toFixed(2)} + idle(uv * 2.0 - 1.0, time, swirl)) * dt * 0.5;
      vec4 s = texture(srf, back);
      float speed = length(v);
      // (when the froth comes to each place is the film's, kept where it was laid: neither the whisk nor the flow
      // moves it, so that the froth comes and goes with the scroll the same way however often it is scrolled through,
      // back and forth at any speed. Carried by the flow, it blurred a little at every pass)
      o = vec4(texture(srf, uv).r, mix(s.g, texture(prs, uv).x, 1.0 - exp(-dt * 20.0)), speed, 1.0);
      // where the fine froth here came from, as a shift from here; each copy starts afresh in its turn (from
      // nothing: where in the picture it starts is the tea's shader's to add, so that what is kept here is small,
      // and a slow flow's step in a frame is not lost in rounding it)
      vec4 d = texture(adv, back) + (back - uv).xyxy;
      if (fresh.x > 0.5) d.xy = vec2(0.0);
      if (fresh.y > 0.5) d.zw = vec2(0.0);
      o1 = d;
    }`,{vel:{value:null},prs:{value:null},srf:{value:null},adv:{value:null},dt:m.dt,time:m.time,swirl:m.swirl,fresh:{value:y}},2),S={value:0},C=dv(`
    uniform sampler2D bub;
    uniform sampler2D vel;
    uniform sampler2D srf;
    uniform sampler2D map;
    uniform float dt;
    uniform float time;
    uniform float foam;
    uniform float warm;
    uniform float swirl;
    uniform vec4 whisk;
    // how thick the bubbles lie to each side of a point, at a scale
    vec2 crowd(vec2 uv, float e, float lod) {
      return vec2(
        textureLod(map, uv + vec2(e, 0.0), lod).a - textureLod(map, uv - vec2(e, 0.0), lod).a,
        textureLod(map, uv + vec2(0.0, e), lod).a - textureLod(map, uv - vec2(0.0, e), lod).a);
    }
    void main() {
      ivec2 id = ivec2(gl_FragCoord.xy);
      vec2 slot = vec2(id);
      vec4 b = texelFetch(bub, id, 0);
      float h1 = hash(slot + 0.5);
      float h2 = hash(slot + 17.5);
      float h3 = hash(slot + 41.5);
      // one in twenty is a bubble a whisked bowl keeps: two hundred to a bowl, most of them a third of a millimetre
      // across, one in four near a millimetre, one in ten over a millimetre and a half (a fifth of them kept, up to nearly three millimetres across,
      // lay over the froth as beads on a soda: Leonid, 2026-11-30); the rest are the suds a whisk raises, larger at
      // first
      bool keeper = h1 < KEPT;
      float size = ${n.toFixed(6)} * (keeper ? 0.15 + 1.0 * h2 * h2 * h2 * h2 * h2 : (0.24 + 1.0 * h2 * h2 * h2) * (1.2 - 0.4 * foam));
      if (b.w > 0.0) {
        vec2 uv = b.xy * 0.5 + 0.5;
        vec2 v = texture(vel, uv).xy + idle(b.xy, time, swirl);
        // apart from its neighbours where they press on it, towards where bubbles gather: rafts
        float e = max(b.z * 0.8, ${(2/av).toFixed(6)});
        float lod = log2(max(b.z * ${av/2}.0, 1.0)) + 1.0;
        // (towards a few neighbours, away from a crowd: drawn together without limit, every bubble ends in one
        // heap at the wall and the middle of the bowl is bare)
        float thick = textureLod(map, uv, lod + 2.5).a;
        v += (crowd(uv, e * 5.0, lod + 2.5) * (0.3 - 2.0 * thick) - crowd(uv, e, lod)) * 0.06;
        // the wall draws a bubble near it up its meniscus
        float r = length(b.xy);
        v += b.xy / max(r, 1e-4) * smoothstep(0.92, 0.98, r) * 0.02;
        b.xy += v * dt;
        r = length(b.xy);
        float room = 1.0 - b.z * 0.9;
        if (r > room) b.xy *= room / r;
        // the tines burst what they pass through
        float beaten = (1.0 - smoothstep(whisk.z * 0.7, whisk.z * 1.1, length(b.xy - whisk.xy))) * whisk.w;
        // A sud the whisk raised lives a second or two while the whisk is in the tea (it beats them and raises new
        // ones); once it is lifted, those left lie on the froth and burst one by one over half a minute, the largest
        // first. (They all burst within a second of the whisk leaving: Leonid, 2026-11-30, "чому бульбашки так
        // різко лопаються після збивання")
        float slow = keeper ? 1.0 : mix((0.4 + 1.4 * h3) / ((4.0 + 26.0 * hash(slot + 73.5)) * (1.0 - 0.6 * h2 * h2 * h2)), 1.0, whisk.w);
        b.w -= dt * (slow + beaten * (keeper ? 15.0 : 5.0));
        // a kept bubble sits in the froth: none where the froth is not (yet, or any more)
        // A kept bubble lives as a whisked bowl's do: two in five come up whole, a dome, and burst at once some
        // seconds before their end (drawn so: the draw's BURST); the rest open as a crater, where one burst under
        // the froth. Either way the crater it leaves stands, and closes over a second and a half at its end as the
        // froth drains into it. (Craters shut in a tenth of a second: the bowl had no bursting in it, Leonid,
        // 2026-11-30: "вона має лопатись")
        // (and where it burst a pit in the froth closes over a quarter of a second)
        float closing = keeper ? CLOSING : 0.25;
        // (a kept bubble sits in the froth, and so does a sud once the whisk is out: none where the froth is not, yet
        // or any more, so that scrolled back to before the whisking no bubble lies on the bare tea)
        if ((keeper || whisk.w < 0.01) && texture(srf, uv).r > foam * 1.1 + 0.05) b.w = min(b.w, closing);
        b.z = b.w < closing ? b.z * exp(-dt * (keeper ? 2.2 : 9.0)) : mix(b.z, size, 1.0 - exp(-dt * 10.0));
        if (b.w <= 0.0) b = vec4(0.0);
      } else {
        // another comes: in a whisked bowl anywhere the froth is; under the whisk, round its ring
        float tick = floor(time * 30.0);
        float often = keeper ? 2.5 * step(0.02, foam) : whisk.w * (0.25 + 0.75 * (1.0 - foam));
        if (hash(slot + tick * 0.37 + 3.1) < often * dt + (keeper ? warm : 0.0)) {
          float a = hash(slot + tick * 0.11 + 7.7) * 6.2832;
          float d = hash(slot + tick * 0.23 + 1.3);
          vec2 at = keeper ? vec2(cos(a), sin(a)) * sqrt(d) * 0.97 : whisk.xy + vec2(cos(a), sin(a)) * whisk.z * (0.5 + 0.8 * d);
          bool froth = texture(srf, at * 0.5 + 0.5).r < foam * 1.1;
          if (length(at) < 0.97 && (froth || !keeper))
            b = vec4(at, size * (warm > 0.5 ? 1.0 : 0.1), keeper ? (60.0 + 180.0 * h3) * (warm > 0.5 ? d : 1.0) + 1.0 : 0.4 + 1.4 * h3);
        }
      }
      o = b;
    }`,{bub:{value:null},vel:{value:null},srf:{value:null},map:{value:d.texture},dt:m.dt,time:m.time,foam:m.foam,warm:S,swirl:m.swirl,whisk:m.whisk}),w=dv(`uniform vec4 value;
void main() { o = value; }`,{value:{value:new sr}}),T=dv(`
    uniform sampler2D field;
    void main() {
      // (the field is coarser than this: read between its cells)
      vec2 at = gl_FragCoord.xy / ${rv}.0 * ${t.image.width}.0 - 0.5;
      ivec2 c = ivec2(floor(at));
      vec2 f = at - vec2(c);
      ivec2 hi = ivec2(${t.image.width-1});
      float a = mix(
        mix(texelFetch(field, clamp(c, ivec2(0), hi), 0).r, texelFetch(field, clamp(c + ivec2(1, 0), ivec2(0), hi), 0).r, f.x),
        mix(texelFetch(field, clamp(c + ivec2(0, 1), ivec2(0), hi), 0).r, texelFetch(field, clamp(c + ivec2(1, 1), ivec2(0), hi), 0).r, f.x),
        f.y);
      o = vec4(a, 0.0, 0.0, 1.0);
      o1 = vec4(0.0);
    }`,{field:{value:t}},2),E=new Z(new wo(2,2),w);E.frustumCulled=!1;let D=new qr;D.add(E);let O=new Bs(-1,1,1,-1,0,1),k=(t,n)=>{E.material=t,e.setRenderTarget(n),e.render(D,O)},A=new Ws;A.index=E.geometry.index,A.setAttribute(`position`,E.geometry.getAttribute(`position`)),A.instanceCount=4096;let j=new Fo({glslVersion:en,uniforms:{bub:{value:null}},vertexShader:`
      precision highp float;
      precision highp sampler2D;
      in vec3 position;
      uniform sampler2D bub;
      out vec2 vAt;
      out vec3 vLook;
      ${lv}
      void main() {
        ivec2 slot = ivec2(gl_InstanceID % ${iv}, gl_InstanceID / ${iv});
        vec4 b = texelFetch(bub, slot, 0);
        float size = b.z / ${n.toFixed(6)};
        vAt = position.xy;
        // How clear its film, how far its dome stands out. A kept bubble is a pit in the froth: the dark tea through
        // it whatever its size, and hardly a dome till it is a millimetre across (lit as a dome, a small one was a
        // crater with a lit lip: a pock in stone). Suds stand out more the larger they are
        bool kept = hash(vec2(slot) + 0.5) < KEPT;
        vLook.xy = kept
          ? vec2(0.72 + 0.2 * smoothstep(0.2, 0.7, size), 0.04 + 0.4 * smoothstep(0.5, 1.0, size))
          : vec2(0.3 + 0.6 * smoothstep(0.16, 0.7, size), 0.12 + 0.5 * smoothstep(0.3, 0.9, size));
        // (a whole one, till it bursts: a low dome, its film nearly clear of the tea)
        if (kept && hash(vec2(slot) + 61.5) < WHOLE && b.w > BURST) vLook.xy = vec2(0.25, 0.35);
        // (a sud burst: its pit, closing)
        if (!kept && b.w < 0.25) vLook.xy = vec2(0.75, 0.04);
        // (its edge shades off over a cell and a half of the map: the smallest pits are three cells across, and
        // with a hard edge they crept from cell to cell as they moved)
        vLook.z = 1.0 - min(0.6, 1.5 / max(b.z * ${av/2}.0, 1e-3));
        gl_Position = b.w > 0.0 ? vec4(b.xy + position.xy * b.z, 0.0, 1.0) : vec4(2.0, 2.0, 0.0, 1.0);
      }`,fragmentShader:`
      precision highp float;
      in vec2 vAt;
      in vec3 vLook;
      out vec4 o;
      ${W_}
      void main() {
        float l2 = dot(vAt, vAt);
        if (l2 > 1.0) discard;
        o = vec4(bubbleLook(vAt, vLook.x, vLook.y), 1.0 - smoothstep(min(vLook.z, 0.9), 1.0, sqrt(l2)));
      }`,depthTest:!1,depthWrite:!1}),M=new Z(A,j);M.frustumCulled=!1;let N=new qr;N.add(M);let P={uSrf:{value:l.read.textures[0]},uAdv:{value:l.read.textures[1]},uMap:{value:d.texture},uMix:{value:new q(1,0)},uShifts:{value:b}},ee=0,te=[-1,-1],F=100,ne=0,re=new q,ie=0,ae=()=>Math.random()*2-1,oe=e=>{w.uniforms.value.value.set(0,0,0,0),k(w,e)};return{uniforms:P,reset(t){let n=e.getRenderTarget();for(let e of[o.read,o.write,s.read,s.write,u.read,u.write])oe(e);k(T,l.read),k(T,l.write),e.setRenderTarget(n),F=t?0:100,ie=t?3:0,te=[-1,-1]},step(t,n,r,i,a,T=!0){let E=e.getRenderTarget();if(m.dt.value=t,m.time.value=n,m.foam.value=r,ne+=t,f.set(i.x,i.y,f.z,a),F=a>.01?0:F+t,m.swirl.value=Math.exp(-F/5),F<6&&T){p.set((i.x-re.x)/ne,(i.y-re.y)/ne).clampLength(0,8),re.set(i.x,i.y),m.flowDt.value=Math.min(ne,1/20),ne=0,h.uniforms.vel.value=o.read.texture,k(h,o.write),o.swap(),g.uniforms.vel.value=o.read.texture,k(g,c);for(let e=0;e<ov;e++)_.uniforms.prs.value=s.read.texture,_.uniforms.keep.value=e?1:.98,k(_,s.write),s.swap();v.uniforms.vel.value=o.read.texture,v.uniforms.prs.value=s.read.texture,k(v,o.write),o.swap()}else if(F>=6&&F-t<6){for(let e of[o.read,s.read])oe(e);ne=0}ee+=t*(1/sv.rest+a/sv.stirred),y.set(0,0);for(let e=0;e<2;e++){let t=Math.floor(ee+e*.5);t!==te[e]&&(te[e]=t,y.setComponent(e,1),b.setComponent(e*2,ae()*.5),b.setComponent(e*2+1,ae()*.5))}let D=ee-Math.floor(ee),A=1-Math.abs(2*D-1);P.uMix.value.set(A,1-A),x.uniforms.vel.value=o.read.texture,x.uniforms.prs.value=s.read.texture,x.uniforms.srf.value=l.read.textures[0],x.uniforms.adv.value=l.read.textures[1],k(x,l.write),l.swap(),P.uSrf.value=l.read.textures[0],P.uAdv.value=l.read.textures[1],S.value=+(ie>0),ie--,C.uniforms.bub.value=u.read.texture,C.uniforms.vel.value=o.read.texture,C.uniforms.srf.value=l.read.textures[0],k(C,u.write),u.swap(),j.uniforms.bub.value=u.read.texture,w.uniforms.value.value.set(.5,.5,.5,0),k(w,d);let M=e.autoClear;e.autoClear=!1,e.render(N,O),e.autoClear=M,e.setRenderTarget(E)},dispose(){for(let e of[o,s,l,u])e.read.dispose(),e.write.dispose();c.dispose(),d.dispose();for(let e of[h,g,_,v,x,C,w,T,j])e.dispose();A.dispose()}}}var pv=e=>{let n=t(e);return n*n*n*(n*(n*6-15)+10)},mv=.018;function hv(e){let t=[e[0].clone()],n=[0];for(let r=1;r<e.length;r++){let i=e[r-1],a=e[r],o=e[r+1];if(!o){t.push(a.clone()),n.push(t.length-1);break}let s=a.clone().sub(i),c=o.clone().sub(a),l=Math.min(mv,s.length()*.45,c.length()*.45),u=a.clone().addScaledVector(s.normalize(),-l),d=a.clone().addScaledVector(c.normalize(),l);t.push(u);for(let e=1;e<8;e++){let n=e/8;t.push(new J().addScaledVector(u,(1-n)*(1-n)).addScaledVector(a,2*(1-n)*n).addScaledVector(d,n*n))}n.push(t.length-4),t.push(d)}let r=[0];for(let e=1;e<t.length;e++)r.push(r[e-1]+t[e].distanceTo(t[e-1]));let i=r[r.length-1]||1;return{pts:t,len:r,total:i,marks:n.map(e=>r[e]/i)}}var gv=new WeakMap;function _v(e,n,r,i){let a=gv.get(e);a||(a=hv(e.path),gv.set(e,a));let o=pv((n-e.w[0])/(e.w[1]-e.w[0])),s=o*a.total,c=1;for(;c<a.len.length-1&&a.len[c]<s;)c++;let l=a.len[c]-a.len[c-1]||1;r.lerpVectors(a.pts[c-1],a.pts[c],t((s-a.len[c-1])/l));let[u,d]=e.turn??[1,e.path.length-2],f=a.marks[Math.min(u,a.marks.length-1)],p=a.marks[Math.min(d,a.marks.length-1)],m=p>f?pv((o-f)/(p-f)):o;i.slerpQuaternions(e.from,e.to,m)}var vv=(e,t)=>e.clone().setY(e.y+t),yv=(e,t)=>e.clone().setY(t),bv=(e,t)=>{if(e.length<=t)return e;let n=[];for(let r=0;r<t;r++)n.push(e[Math.round(r*(e.length-1)/(t-1))]);return n};function xv(e,n,r){let i=!1,a=1/0;for(let o=0,s=e.length-1;o<e.length;s=o++){let[c,l]=e[o],[u,d]=e[s];l>r!=d>r&&n<(u-c)*(r-l)/(d-l)+c&&(i=!i);let f=u-c,p=d-l,m=f*f+p*p||1e-12,h=t(((n-c)*f+(r-l)*p)/m),g=c+h*f-n,_=l+h*p-r;a=Math.min(a,Math.sqrt(g*g+_*_))}return i?a:-a}var Sv=64;function Cv(e){let t=e.map(e=>e[1]),n=Math.min(...t),r=Math.max(...t),i=(r-n)/Sv||1,a=e=>Math.min(63,Math.floor((e-n)/i)),o=Array.from({length:Sv},()=>[]);for(let t=0,n=e.length-1;t<e.length;n=t++){let[r,i]=[e[t][1],e[n][1]].sort((e,t)=>e-t);for(let e=a(r);e<=a(i);e++)o[e].push(t)}return{poly:e,lo:n,hi:r,step:i,rows:o}}function wv(e,n,r,i){let a=e.poly;if(r<e.lo||r>=e.hi)return!1;let o=!1;for(let t of e.rows[Math.min(63,Math.floor((r-e.lo)/e.step))]){let e=t===0?a.length-1:t-1,[i,s]=a[t],[c,l]=a[e];s>r!=l>r&&n<(c-i)*(r-s)/(l-s)+i&&(o=!o)}if(!o)return!1;for(let e=0,o=a.length-1;e<a.length;o=e++){let[s,c]=a[e],[l,u]=a[o],d=l-s,f=u-c,p=d*d+f*f||1e-12,m=t(((n-s)*d+(r-c)*f)/p),h=s+m*d-n,g=c+m*f-r;if(!(Math.sqrt(h*h+g*g)>i))return!1}return!0}function Tv(e,t=24){let n=[];for(let[r,i]of e)if(r<1e-5)n.push(new J(0,i,0));else for(let e=0;e<t;e++){let a=e/t*Math.PI*2;n.push(new J(r*Math.cos(a),i,r*Math.sin(a)))}return n}function Ev(e,t){let n=t,r=bv(t,160),i=Cv(r);return{key:e,depth:e=>xv(r,Math.hypot(e.x,e.z),e.y),deeper:(e,t)=>wv(i,Math.hypot(e.x,e.z),e.y,t),samples:Tv(bv(n,70))}}function Dv(e){let t=e.chasen,n=bv(t.handle,60),r=bv(t.outer,120),i=bv(t.inner,80),[a,o,s]=[n,r,i].map(Cv),c=e.spoon.slices,l=c.map(e=>e[1]),u=(l[l.length-1]-l[0])/Math.max(1,l.length-1),d=[];for(let[e,t,n,r,i]of c)for(let a of[-.5,0,.5])for(let[o,s]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,-1],[0,1]])d.push(new J(e+o*r,t+a*u*.999,n+s*i));let f=e=>{let t=Math.round((e.y-l[0])/u);if(t<0||t>=c.length)return-Math.min(Math.abs(e.y-l[0]),Math.abs(e.y-l[l.length-1]));let[n,,r,i,a]=c[t];return Math.min(i-Math.abs(e.x-n),a-Math.abs(e.z-r))};return{bowl:Ev(`bowl`,e.bowl.outline),holder:Ev(`holder`,e.holder.outline),lid:(()=>{let t=Ev(`lid`,e.lid.outline),n=bv(e.lid.bezel,40),[r,i]=[e.lid.plate[0][1]-.0015,e.lid.plate[2][1]+.0015],a=e.lid.plate[1][0],o=[[0,r],[a,r],[a,i],[0,i]],s=Cv(n),c=Cv(o),l=e.lid.loop,u=[Math.cos(l.at),-Math.sin(l.at)],d=[-Math.sin(l.at),-Math.cos(l.at)],f=e=>{let t=Math.min(l.top-e.y,e.y-(l.top-l.h));if(t<0)return t;let n=e.x*u[0]+e.z*u[1]-l.wall,r=Math.abs(e.x*d[0]+e.z*d[1]),i=(l.top-e.y)/l.h,a=(l.w[0]+(l.w[1]-l.w[0])*i)/2,o=(l.way[0]+(l.way[1]-l.way[0])*i)/2,s=Math.min(r-o,a-r,n+.003,l.out-n,t),c=Math.min(a-r,n-l.depth,l.out-n,t);return Math.max(s,c)},p=[];for(let e of[0,.5,1]){let t=l.top-l.h*e,n=(l.w[0]+(l.w[1]-l.w[0])*e)/2,r=(l.way[0]+(l.way[1]-l.way[0])*e)/2;for(let[e,i]of[[r,.001],[r,l.depth/2],[r,l.depth],[-r,.001],[-r,l.depth/2],[-r,l.depth],[0,l.depth],[0,l.out],[n,l.out],[-n,l.out]])p.push(new J((l.wall+i)*u[0]+e*d[0],t,(l.wall+i)*u[1]+e*d[1]))}return{key:`lid`,depth:e=>{let r=Math.hypot(e.x,e.z);return Math.max(t.depth(e),xv(n,r,e.y),xv(o,r,e.y),f(e))},deeper:(e,n)=>{let r=Math.hypot(e.x,e.z);return t.deeper(e,n)||wv(s,r,e.y,n)||wv(c,r,e.y,n)||f(e)>n},samples:[...t.samples,...Tv(n,24),...Tv(o.concat([[o[1][0]*.5,o[1][1]]]),24),...p]}})(),chasen:{key:`chasen`,depth:e=>{let t=Math.hypot(e.x,e.z);return Math.max(xv(n,t,e.y),xv(r,t,e.y),xv(i,t,e.y))},deeper:(e,t)=>{let n=Math.hypot(e.x,e.z);return wv(a,n,e.y,t)||wv(o,n,e.y,t)||wv(s,n,e.y,t)},samples:[...Tv(n,16),...Tv(r.filter((e,t)=>t%2==0),32),...Tv(i.filter((e,t)=>t%3==0),16)]},spoon:{key:`spoon`,depth:f,deeper:(e,t)=>f(e)>t,samples:d}}}var Ov=new J;function*kv(e,t,n,r,i,a=.5){let o=a=>{let o=Mv(e,new J(n,a,r),t);return o.box.min.y<0||i.some(e=>Nv(o,e,1e-5)||Nv(e,o,1e-5))},s=Mv(e,new J(n,0,r),t).box,c=-s.min.y;for(let e of i)s.min.x<=e.box.max.x&&s.max.x>=e.box.min.x&&s.min.z<=e.box.max.z&&s.max.z>=e.box.min.z&&(c=Math.max(c,e.box.max.y-s.min.y));let l=a,u=a;for(let e=a;e>-.05;e-=5e-4)if(e>c+1e-6)l=e;else{if(o(e)){u=e;break}l=e,yield}for(let e=0;e<20;e++){let e=(u+l)/2;o(e)?u=e:l=e,yield}return l}function Av(e,t){let n=1/0;for(let r of e.samples)n=Math.min(n,Ov.copy(r).applyQuaternion(t).y);return-n}function jv(e,t,n,r){let i={err:1/0,q:t.clone()},a=new Hn;for(let o=-25;o<=25;o+=.25){a.setFromAxisAngle(n,Vn.degToRad(o)).multiply(t);let s=1/0,c=1/0;for(let t of e.samples){let e=Ov.copy(t).applyQuaternion(a).y;r(t)?s=Math.min(s,e):c=Math.min(c,e)}Math.abs(s-c)<i.err&&(i={err:Math.abs(s-c),q:a.clone()})}return i.q}function Mv(e,t,n){let r=new Y().compose(t,n,new J(1,1,1)),i=e.samples.map(e=>e.clone().applyMatrix4(r));return{solid:e,m:r,inv:r.clone().invert(),world:i,box:new ci().setFromPoints(i)}}function Nv(e,t,n){if(!e.box.intersectsBox(t.box))return!1;for(let r of e.world)if(t.box.containsPoint(r)&&(Ov.copy(r).applyMatrix4(t.inv),t.solid.deeper(Ov,n)))return!0;return!1}var Pv=new J(0,0,1),Fv=(e,t,n)=>new J(e,t,n),Iv=()=>new Hn,Lv=(e,t)=>{let n=e.q.clone().invert();return{p:t.p.clone().sub(e.p).applyQuaternion(n),q:n.multiply(t.q.clone())}},Rv=(e,t,n)=>(n.q.copy(e.q).multiply(t.q),n.p.copy(t.p).applyQuaternion(e.q).add(e.p),n),zv=Fv(.42,0,0),Bv=Fv(-.3,0,.06),Vv={lid:-.245,bowl:-.11,chasen:.03,holder:.145,spoon:.245},Hv={holder:Fv(.26,0,-.17),lid:Fv(.21,0,-.33)},Uv={r:.006,rate:.09};function*Wv(e,t,n,r,i){let a=(t,n=0)=>({p:Fv(t,0,n),q:e.holder.q.clone()}),o=t=>({p:t.p.clone().setY(t.p.y+n.chasen_rest),q:e.chasen.q.clone()}),s=t=>({p:t.clone().setY(n.lid_spigot),q:e.lid.q.clone()}),c=Lv(e.lid,e.spoon),l=jv(t.chasen,new Hn().setFromAxisAngle(Pv,-Math.PI/2),Pv,e=>e.y>0);yield;let u=new Hn().setFromRotationMatrix(new Y().makeBasis(Fv(0,0,1),Fv(1,0,0),Fv(0,1,0))),d=a(zv.x,zv.z),f=s(Bv),p={bowl:{p:e.bowl.p.clone(),q:e.bowl.q.clone()},holder:d,chasen:o(d),lid:f,spoon:Rv(f,c,{p:Fv(0,0,0),q:Iv()})},m={lid:s(Fv(Vv.lid,0,0)),bowl:{p:Fv(Vv.bowl,0,0),q:e.bowl.q.clone()},chasen:{p:Fv(Vv.chasen-.007,Av(t.chasen,l),0),q:l},holder:a(Vv.holder),spoon:{p:Fv(Vv.spoon,Av(t.spoon,u),0),q:u}},h={p:Fv(0,0,0),q:e.bowl.q.clone()},g=Mv(t.bowl,h.p,h.q),_=a(Hv.holder.x,Hv.holder.z),v=o(_),y=s(Hv.lid),b=Rv(y,c,{p:Fv(0,0,0),q:Iv()}),x={p:vv(b.p,-Mv(t.spoon,b.p,b.q).box.min.y),q:b.q};yield;let S={p:e.lid.p.clone().sub(e.bowl.p),q:e.lid.q.clone()},C=Mv(t.lid,S.p,S.q),w=Fv(.743,-.669,0),T=new Hn().setFromRotationMatrix(new Y().makeBasis(Fv(0,0,1),w,Fv(0,0,1).cross(w))),E=t.spoon.samples.reduce((e,t)=>t.y>e.y?t:e),D=Uv.r-E.clone().applyQuaternion(T).x,O={bowl:h,lid:S,spoon:{p:Fv(D,yield*kv(t.spoon,T,D,0,[C,g],.3),0),q:T},holder:_,chasen:v},k={bowl:h,lid:y,spoon:x,holder:_,chasen:v},A=.004,j={p:Fv(A,(yield*kv(t.chasen,i,A,0,[g],.3))+.005,0),q:i.clone()};return{why:p,opened:m,spoonInLoop:c,loop:r,sift:O,water:k,whisk:{...k,chasen:j},usucha:{...k},closed:e,lyingSpoon:u}}var Gv=.03,Kv=[.01,.33],qv=.024,Jv=.125;function Yv(e,t){let{closed:n,why:r,sift:i,lyingSpoon:a,loop:o}=e,s=(e,t)=>({p:e.p.clone().setY(e.p.y+t),q:e.q.clone()}),c=(e,n)=>Mv(t[e],n.p,n.q).box,l={};for(let e of Object.keys(n))l[e]=s(n[e],Gv);let u=c(`bowl`,l.bowl).max.y,d=c(`bowl`,l.bowl).min.y,f=(e,t)=>{let n=s(l[e],u+t-c(e,l[e]).min.y);return u=c(e,n).max.y,n},p=f(`holder`,qv),m=f(`chasen`,qv),h=f(`lid`,qv),g=l.spoon,_={p:vv(g.p,l.lid.p.y+o.top-c(`spoon`,g).min.y+.012),q:g.q.clone()},v=c(`spoon`,_),y=(c(`holder`,p).min.y+c(`chasen`,m).max.y)/2,b={p:Fv(Math.sign(_.p.x||-1)*Jv,_.p.y+y-(v.min.y+v.max.y)/2,_.p.z),q:_.q.clone()},x={bowl:l.bowl,holder:p,chasen:m,lid:h,spoon:b},S=(d+u)/2,C=u-d,w={p:Fv(-.17,Av(t.spoon,a),.13),q:a.clone()},T={...r,spoon:w},E={...T},D={...T,lid:i.lid,spoon:{p:Fv(.19,w.p.y,.12),q:w.q.clone()}},O=new Hn().setFromAxisAngle(Fv(0,1,0),Vn.degToRad(45)),k=e=>({p:e.p.clone().applyQuaternion(O),q:O.clone().multiply(e.q)}),A={...n,lid:k(n.lid),spoon:k(n.spoon)},j={...n,spoon:{p:Fv(0,Av(t.spoon,a),.125),q:a.clone()}},M=(e,t,n,r=[])=>({w:e,path:[t.p,...r,n.p],from:t.q,to:n.q}),N={spoon:{carries:[M([0,.46],g,_),{w:[.46,.72],path:[_.p,yv(b.p,_.p.y),b.p],from:_.q,to:b.q}]},lid:{carries:[M([.48,.92],l.lid,h)]},chasen:{carries:[M([.58,.95],l.chasen,m)]},holder:{carries:[M([.68,.98],l.holder,p)]}},P=e=>yv(T[e].p,x[e].p.y),ee=e=>{let t={p:P(e),q:x[e].q};return[M([.1,.45],x[e],t),M([.45,.75],t,T[e])]},te={bowl:{carries:[M([0,.35],x.bowl,T.bowl)]},holder:{carries:ee(`holder`)},chasen:{carries:ee(`chasen`)},spoon:{carries:[{w:[.05,.6],path:[b.p,yv(w.p,b.p.y),w.p],from:b.q,to:w.q,turn:[0,1]}]},lid:{carries:[M([.3,.92],x.lid,T.lid,[yv(T.lid.p,x.lid.p.y)])]}},F=n.bowl.p.y+D.lid.p.y+.026,ne={lid:{carries:[M(Kv,E.lid,D.lid,[yv(E.lid.p,F),yv(D.lid.p,F)])]},spoon:{swap:.93}},re=new Hn().setFromAxisAngle(Fv(0,1,0),Vn.degToRad(22.5)),ie=[.04,44/70];return{centre:l,apart:x,stackMid:S,stackHeight:C,chasen:T,chawan:E,furui:D,section:A,chashaku:j,moves:{"centre>orbit":N,"orbit>chasen":te,"chawan>furui":ne,"furui>section":{bowl:{carries:[M(ie,D.bowl,A.bowl)]},holder:{swap:.02},chasen:{swap:.02},lid:{carries:[M(ie,D.lid,A.lid)]},spoon:{carries:[{w:[0,.02],path:[D.spoon.p,vv(D.spoon.p,.3),vv(n.spoon.p,.16),n.spoon.p],from:D.spoon.q,to:n.spoon.q},M(ie,n.spoon,A.spoon,[n.spoon.p.clone().applyQuaternion(re)])]}}}}}var Xv=.055;function Zv(e){let{sift:t,water:n,whisk:r,usucha:i}=e,a=vv(e.sift.spoon.p.clone().add($v(Qv.sift)),Xv),o=vv(t.lid.p,Xv),s=a.y+.05,c={p:Fv(.16,s,-.12),q:n.spoon.q},l={spoon:{carries:[{w:[0,.3],path:[a,yv(a,s),c.p],from:t.spoon.q,to:c.q},{w:[.66,.98],path:[c.p,yv(n.spoon.p,s),n.spoon.p],from:c.q,to:n.spoon.q}]},lid:{carries:[{w:[.2,.68],path:[o,vv(t.lid.p,.11),yv(n.lid.p,t.lid.p.y+.11),n.lid.p],from:t.lid.q,to:n.lid.q}]}},u=n.chasen.p.y+.07;return{"sift>water":l,"water>whisk":{chasen:{carries:[{w:[.05,.92],path:[n.chasen.p,yv(n.chasen.p,u),yv(r.chasen.p,u),r.chasen.p],from:n.chasen.q,to:r.chasen.q}]}},"whisk>usucha":{chasen:{carries:[{w:[.05,.9],path:[r.chasen.p,yv(r.chasen.p,u),yv(i.chasen.p,u),i.chasen.p],from:r.chasen.q,to:i.chasen.q}]}}}}var Qv={sift:A(`sift`)[2]};function $v(e){let t=e*Uv.rate;return Fv(Math.cos(t)*Uv.r-Uv.r,0,Math.sin(t)*Uv.r)}var ey={"chawan>furui":[0,.62],"sift>water":[.25,1],"glazes>laid":[0,.6],"water>whisk":[.1,.9],"whisk>usucha":[.3,1]};function ty(e,t,n,r,i,a){let o=Vn.degToRad(t),s=Vn.degToRad(n),c=e.clone().add(Fv(Math.sin(o)*Math.cos(s),Math.sin(s),Math.cos(o)*Math.cos(s)).multiplyScalar(r));return{p:c,q:new Hn().setFromRotationMatrix(new Y().lookAt(c,e,Fv(0,1,0))),k:18/i,fit:`HORIZONTAL`,shift:[...a]}}var ny={x:.0075,z:.0022,tilt:.05};function ry(e,t){return{x:Math.sin(e)*ny.x*t,z:Math.sin(e*2)*ny.z*t,tilt:Math.sin(e)*ny.tilt*t}}var iy={spoon:-.12,holder:.125,chasen:.225,lid:.355};function ay(e,t){let{closed:n,loop:r,lyingSpoon:i,opened:a}=e,o=e=>new Hn().setFromAxisAngle(Fv(0,1,0),e),s=(e,n,r)=>{let i=Fv(0,Av(t[e],n),0),a=Mv(t[e],i,n).box;return i.x+=r-(a.min.x+a.max.x)/2,i.z-=(a.min.z+a.max.z)/2,{p:i,q:n}},c=(e,t)=>({p:e.p.clone().setZ(e.p.z-t),q:e.q}),l={bowl:{p:n.bowl.p.clone(),q:n.bowl.q.clone()},holder:{p:n.holder.p.clone(),q:n.holder.q.clone()},chasen:{p:n.chasen.p.clone(),q:n.chasen.q.clone()},lid:{p:n.lid.p.clone(),q:n.lid.q.clone()},spoon:{p:n.spoon.p.clone(),q:n.spoon.q.clone()}},u={bowl:l.bowl,spoon:c(s(`spoon`,o(Math.PI/2).multiply(i.clone()),iy.spoon),.025),holder:s(`holder`,n.holder.q.clone(),iy.holder),chasen:s(`chasen`,o(-Math.PI/2).multiply(a.chasen.q.clone()),iy.chasen),lid:s(`lid`,n.lid.q.clone(),iy.lid)},d=(e,n)=>Mv(t[e],n.p,n.q).box,f={p:vv(l.spoon.p,l.lid.p.y+r.top-d(`spoon`,l.spoon).min.y+.012),q:l.spoon.q.clone()},p=d(`chasen`,l.chasen).max.y-d(`lid`,l.lid).min.y+.02,m=d(`bowl`,l.bowl).max.y-d(`chasen`,l.chasen).min.y+.03,h=d(`bowl`,l.bowl).max.y-d(`holder`,l.holder).min.y+.02,g=(e,t,n)=>[e.p,yv(e.p,n),yv(t.p,n),t.p],_=Fv(l.spoon.p.x,0,l.spoon.p.z).normalize(),v=f.p.clone().addScaledVector(_,.035),y=l.lid.p.y+p,b=[l.lid.p,yv(l.lid.p,y),Fv(.11,y,l.lid.p.z),yv(u.lid.p,u.lid.p.y+.03),u.lid.p];return{glazes:l,laid:u,moves:{"glazes>laid":{spoon:{carries:[{w:[.36,.53],path:[l.spoon.p,f.p],from:l.spoon.q,to:f.q},{w:[.53,.72],path:[f.p,v,u.spoon.p],from:f.q,to:u.spoon.q,turn:[1,2]}]},lid:{carries:[{w:[.6,.84],path:b,from:l.lid.q,to:u.lid.q}]},chasen:{carries:[{w:[.7,.92],path:g(l.chasen,u.chasen,l.chasen.p.y+m),from:l.chasen.q,to:u.chasen.q,turn:[2,3]}]},holder:{carries:[{w:[.78,.99],path:g(l.holder,u.holder,l.holder.p.y+h),from:l.holder.q,to:u.holder.q}]}}}}}var oy=.01,sy=(e,t)=>{if(t<=e[0][0])return e[0][1];for(let n=0;n<e.length-1;n++){let[r,i]=e[n],[a,o]=e[n+1];if(t>=r&&t<=a)return S(i,o,(t-r)/Math.max(1e-6,a-r))}return e[e.length-1][1]},cy=e=>(sy(e.inner,2.35)-.02)*oy,ly=.0012,uy=.0011,dy=Rf(.19,.36,.028),fy=Rf(.022,.085,.012),py=Rf(.055,.095,.016),my=Rf(.05,.115,.008),hy=Rf(.07,.235,.003),gy=.2,_y=Rf(.03,.085,.004),vy={vertex:`
    attribute vec2 corner;
    attribute vec3 base;
    attribute vec4 info;
    uniform vec3 uOrigin;
    uniform vec3 uEye;
    varying vec2 vUv;
    varying vec3 vInfo;
    void main() {
      vec3 centre = uOrigin + base;
      vec3 toEye = normalize(uEye - centre);
      vec3 p;
      float facing;
      if (info.w < 0.5) {
        // upright, turned about the vertical to the camera
        vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), toEye) + vec3(1e-5, 0.0, 0.0));
        p = centre + right * corner.x * info.x + vec3(0.0, corner.y * info.y, 0.0);
        facing = 1.0 - toEye.y * toEye.y;
      } else {
        p = centre + vec3(corner.x * info.x, 0.0, (corner.y - 0.5) * info.y);
        facing = toEye.y * toEye.y;
      }
      vUv = vec2(corner.x + 0.5, corner.y);
      vInfo = vec3(info.z, info.w, facing);
      gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
    }
  `,density:`
    float steamDensity(vec2 uv, vec3 info, float t) {
      float seed = info.x;
      float dens;
      if (info.y < 0.5) {
        // a plume: its middle wanders more the higher it is, it widens, and breaks into curls as it thins
        float wander = texture2D(uNoise, vec2(seed * 0.71, uv.y * 0.33 - t * 0.05 + seed)).r - 0.5;
        float mid = 0.5 + wander * 0.6 * uv.y;
        float wide = 0.06 + 0.2 * uv.y;
        float core = exp(-pow((uv.x - mid) / wide, 2.0));
        float body = texture2D(uNoise, vec2(uv.x * 0.8 + seed, uv.y * 0.7 - t * 0.085)).g;
        float curl = texture2D(uNoise, vec2(uv.x * 2.1 - seed, uv.y * 1.7 - t * 0.15 + body * 0.35)).r;
        dens = core * smoothstep(0.3, 0.8, body * 0.55 + curl * 0.55);
        dens *= smoothstep(0.0, 0.08, uv.y) * (1.0 - smoothstep(0.4, 1.0, uv.y));
        dens *= 0.85;
      } else {
        // the haze over the surface, drifting
        float a = texture2D(uNoise, uv * 0.9 + vec2(t * 0.018, t * 0.011) + seed).r;
        float b = texture2D(uNoise, uv * 2.2 - vec2(t * 0.027, 0.0) + a * 0.3).g;
        dens = smoothstep(0.3, 0.75, a * 0.6 + b * 0.5) * (1.0 - smoothstep(0.45, 1.0, length(uv - 0.5) * 2.0));
        dens *= 0.4;
      }
      return dens;
    }
  `},yy=2.2;function by(){let e=Gf(256,4,37),n=1,r=0;for(let t of e)n=Math.min(n,t),r=Math.max(r,t);let i=new Oa(Uint8Array.from(e,e=>Math.round(t(((e-n)/(r-n)-.5)*1.9+.5)*255)),256,256,Qe);return i.wrapS=i.wrapT=De,i.minFilter=Pe,i.magFilter=Me,i.generateMipmaps=!0,i.needsUpdate=!0,i}function xy(e,t,n,r){let i=Gf(e,t,n);return Hf(e,e,(e,t,n)=>{let a=e.createImageData(t,n),o=(e,r)=>i[(r+n)%n*t+(e+t)%t];for(let e=0;e<n;e++)for(let n=0;n<t;n++){let i=(o(n+1,e)-o(n-1,e))*r,s=(o(n,e+1)-o(n,e-1))*r,c=Math.hypot(i,s,1),l=(e*t+n)*4;a.data[l]=128-i/c*127,a.data[l+1]=128-s/c*127,a.data[l+2]=128+1/c*127,a.data[l+3]=255}e.putImageData(a,0,0)})}function Sy(e,t){let n=Gf(128,4,61),r=Gf(128,3,67),i=Gf(128,3,73),o=Gf(128,2,79),s=(e,t,n)=>{let r=(t%1+1)%1*128,i=(n%1+1)%1*128,a=Math.floor(r),o=Math.floor(i),s=(t,n)=>e[(o+n)%128*128+(a+t)%128];return S(S(s(0,0),s(1,0),r-a),S(s(0,1),s(1,1),r-a),i-o)},c=a,l=[],u=[],d=[],f=[],p=(a,p)=>{let m=Math.cos(p)*e*a,h=Math.sin(p)*e*a,g=m/.034+.5,_=h/.034+.5,v=(s(o,g*1.4+.2,_*1.4)-.5)*.0014+(s(o,g*2.6+.6,_*2.6+.3)-.5)*7e-4,y=1+.18*(s(i,Math.cos(p)*.35+.5,Math.sin(p)*.35+.5)-.5),b=Math.min(1,a/y),x=t*(1-b)**1.5*(1-.15*b*b);l.push(m,Math.max(0,x+v*Math.min(1,(1-b)*4)),h);let S=e*1.7*(.8+.16*Math.sin(2*p+.7)+.1*Math.sin(3*p+2.1)+.07*Math.sin(5*p+4.4)),C=Math.cos(p)*S*a,w=Math.sin(p)*S*a,T=C/.034+.5,E=w/.034+.5,D=c(.36+.22*a*a,.58+.22*a*a,s(n,T,E))*(1-c(.88,1,a));u.push(C,.0048*D*(.55+.45*s(r,T*2.3,E*2.3)),w),d.push(C/.012,w/.012),f.push(D,s(i,T*1.7,E*1.7),c(.55,.85,s(r,T*1.4+.3,E*1.4))*(.35+.65*a))};p(0,0);for(let e=1;e<=44;e++)for(let t=0;t<120;t++)p(e/44,t/120*Math.PI*2);let m=Cy(44,120),h=e=>{let t=new Vi;return t.setAttribute(`position`,new ki(e,3)),t.setIndex(m),t.computeVertexNormals(),t},g=h(l),_=h(u);return g.setAttribute(`wet`,_.getAttribute(`position`)),g.setAttribute(`wetNormal`,_.getAttribute(`normal`)),g.setAttribute(`uv`,new ki(d,2)),g.setAttribute(`look`,new ki(f,3)),g}function Cy(e,t){let n=[];for(let e=0;e<t;e++)n.push(0,1+(e+1)%t,1+e);for(let r=1;r<e;r++)for(let e=0;e<t;e++){let i=1+(r-1)*t+e,a=1+(r-1)*t+(e+1)%t;n.push(i,a,a+t,i,a+t,i+t)}return n}function wy(e){let n=[0,0,0],r=[.5,.5];for(let i=1;i<=28;i++){let a=(i/28)**.6,o=t((a-.9)/.1),s=e*o*o;for(let e=0;e<128;e++){let t=e/128*Math.PI*2;n.push(Math.cos(t)*a,s,Math.sin(t)*a),r.push(.5+Math.cos(t)*a*.5,.5+Math.sin(t)*a*.5)}}let i=new Vi;return i.setAttribute(`position`,new ki(n,3)),i.setAttribute(`uv`,new ki(r,2)),i.setIndex(Cy(28,128)),i.computeVertexNormals(),i}async function Ty(e,n,i,a,o,s){await Wf([[256,4,31],[256,4,37],[256,4,51],[128,4,61],[128,3,67],[128,3,73],[128,2,79],[128,3,77],[128,4,5],[128,5,23]]);let{profile:c}=i,l=c.inner,u=l[0][0]*oy,d=e=>sy(l,e),f=new zr;e.add(f);let p=xy(256,4,31,5);await we(),p.repeat.set(5,5);let m={uTime:{value:0},uPour:{value:0},uAgitate:{value:0},uImpact:{value:new q},uDepth:{value:.01},uTurbid:{value:30},uPlume:{value:0}},h={transparent:!0,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205},g=new Io({color:py.clone(),roughness:.05,metalness:0,normalMap:p,normalScale:new q(.06,.06),...h});g.onBeforeCompile=e=>{Object.assign(e.uniforms,m),T(e),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vRipple;
varying vec2 vDisc;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vRipple = (modelMatrix * vec4(transformed, 1.0)).xz;
vDisc = position.xz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vRipple;
varying vec2 vDisc;
uniform float uTime;
uniform float uPour;
uniform float uAgitate;
uniform vec2 uImpact;
uniform float uDepth;
uniform float uTurbid;
uniform float uRadius;
uniform float uPlume;
`+E).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        float streamAir = 0.0;
        {
          vec2 g = vec2(0.0);
          // Where the stream goes in (world xz, metres): a collar of water stands round it, the surface by it is torn
          // into a chop, and small waves run out as broken, uneven rings (its flow pulses and wanders), soon gone.
          // Under it, the air it drags in: a cloud of fine bubbles, thick at the stream, in patches, carried out
          if (uPour > 0.001) {
            vec2 q = vRipple - uImpact;
            float d = max(length(q), 1e-4);
            vec2 rad = q / d;
            float an = atan(q.y, q.x);
            float wob = sin(an * 3.0 + uTime * 5.0) * 0.6 + sin(an * 5.0 - uTime * 7.0 + 1.7) * 0.4;
            float arcs = sin(an * 7.0 - d * 400.0 + uTime * 3.0) * 0.5 + 0.5;
            float rings = cos(d * 700.0 - uTime * 60.0 + wob * 1.6) * 0.6
              + cos(d * 1150.0 - uTime * 85.0 - wob * 2.2 + 0.8) * 0.4;
            g += rad * rings * arcs * exp(-d * 110.0) * 0.32;
            float c = (d - 0.0024) / 0.0011;
            g += rad * c * exp(-c * c) * 0.55;
            vec2 torn = texture2D(normalMap, q * 150.0 + vec2(uTime * 0.53, -uTime * 0.41)).xy - 0.5;
            torn += texture2D(normalMap, q * 70.0 - vec2(uTime * 0.31, uTime * 0.47)).xy - 0.5;
            g += torn * 1.5 * exp(-d * 170.0);
            g *= uPour;
            float fizz = length(texture2D(normalMap, q * 170.0 - rad * uTime * 1.1).xy - 0.5) * 3.0;
            float cloud = texture2D(normalMap, q * 45.0 + vec2(uTime * 0.05, 0.0)).g;
            streamAir = uPour * exp(-d * 240.0) * smoothstep(0.25, 0.75, fizz * 0.6 + cloud * 0.6) * 0.6;
          }
          g += vec2(sin(vRipple.x * 520.0 + uTime * 21.0 + sin(vRipple.y * 300.0)),
                    cos(vRipple.y * 560.0 - uTime * 19.0 + sin(vRipple.x * 340.0))) * 0.1 * uAgitate;
          // (and it heaves where the whisk drives it: flow.ts)
          g += teaSlope(uSrf, vDisc * 0.5 + 0.5, texture2D(uSrf, vDisc * 0.5 + 0.5).g, uHeave, uRadius);
          normal = normalize(normal + (viewMatrix * vec4(-g.x, 0.0, -g.y, 0.0)).xyz);
        }`).replace(`#include <opaque_fragment>`,`{
          float cosV = saturate(dot(normal, normalize(vViewPosition)));
          float fresnel = 0.02 + 0.98 * pow(1.0 - cosV, 5.0);
          // the water the eye looks through: shallower over the floor's rounded corner, longer at a low angle
          float path = uDepth * smoothstep(1.0, 0.82, length(vDisc)) / max(cosV, 0.3);
          // As the water is poured the powder starts to go into it, in clouds: thick over the heap where the stream
          // lands, thinner out to the wall, in slow uneven swirls (and even once the whisk has stirred it)
          float rr = length(vDisc);
          float an = atan(vDisc.y, vDisc.x);
          float swirl = 0.5 + 0.25 * sin(an * 3.0 + rr * 8.0 - uTime * 0.35) + 0.25 * sin(an * 5.0 - rr * 11.0 + uTime * 0.27 + 1.3);
          path *= mix(1.0, mix(1.7, 0.5, smoothstep(0.05, 0.95, rr)) * mix(0.7, 1.3, swirl), uPlume);
          float body = 1.0 - exp(-uTurbid * path);
          gl_FragColor = vec4(totalDiffuse * body + totalSpecular, body + fresnel * (1.0 - body));
          // (the bubbles the stream drags in: white, lit as the water is)
          float air = streamAir * (1.0 - fresnel);
          gl_FragColor.rgb += air * 0.75 * totalDiffuse / max(diffuseColor.rgb, vec3(0.004));
          gl_FragColor.a += air * (1.0 - gl_FragColor.a);
        }`)};let _=new Z(wy(.0012),g);_.receiveShadow=!0;let v=cy(c),y=K_(a,s,o);await we();let b=fv(a,y.arrival,.001/v),x={...b.uniforms,uFine:{value:y.fine},uClouds:{value:by()},uFoam:{value:0},uBounce:{value:new X(0,0,0)},uBounceDir:{value:new q(1,0)},uTea:{value:_y.clone()},uHeave:{value:ly},uRadius:{value:v}},C=e=>{e.uniforms.uSrf=x.uSrf,e.uniforms.uHeave=x.uHeave,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform sampler2D uSrf;
uniform float uHeave;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
transformed.y += texture2D(uSrf, position.xz * 0.5 + 0.5).g * uHeave;`)},w=`
    vec2 teaSlope(sampler2D srf, vec2 uv, float here, float heave, float radius) {
      float e = ${(1/128).toFixed(6)};
      return (vec2(texture2D(srf, uv + vec2(e, 0.0)).g, texture2D(srf, uv + vec2(0.0, e)).g) - here) * heave / (2.0 * e * radius);
    }
  `,T=e=>{C(e),e.uniforms.uRadius=x.uRadius},E=`uniform sampler2D uSrf;
uniform float uHeave;
`+w,D=new Io({color:hy.clone(),roughness:.62,metalness:0,...h,premultipliedAlpha:!0,depthWrite:!1});D.defines={SCENE_SCATTER:`0.0025`},D.onBeforeCompile=e=>{Object.assign(e.uniforms,x,Gh),C(e),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vDisc;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vDisc = position.xz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        varying vec2 vDisc;
        uniform sampler2D uFine;
        uniform sampler2D uSrf;
        uniform sampler2D uAdv;
        uniform sampler2D uMap;
        uniform sampler2D uClouds;
        uniform vec2 uMix;
        uniform vec4 uShifts;
        uniform float uFoam;
        uniform vec3 uBounce;
        uniform vec2 uBounceDir;
        uniform vec3 uTea;
        uniform float uHeave;
        uniform float uRadius;
        float teaCover;
        float teaShine;
        vec3 teaCoat;
        ${eg}
        ${w}
        // soft clouds over the surface, 0..1: a few to a bowl, with smaller ones in them
        float clouds(vec2 p) {
          return texture2D(uClouds, p * ${(1/yy).toFixed(4)}).r;
        }`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        {
          vec2 uv = vDisc * 0.5 + 0.5;
          vec4 srf = texture2D(uSrf, uv);
          // the froth where the flow has carried it: two copies, each afresh in its turn (so it never smears), shown
          // by turns; their sum keeps its contrast while both show
          vec4 shift = texture2D(uAdv, uv) + uShifts;
          vec2 atA = vDisc + shift.xy * 2.0;
          vec2 atB = vDisc + shift.zw * 2.0;
          // (each copy shown the less the flow has drawn it out here: where the whisk's eddies had stretched one, the
          // fresher one shows, and no whorl of drawn-out froth, "a map of winds", lies on the bowl. Measured as how
          // much longer or shorter a step across the screen is in the copy than on the surface)
          vec2 ex = dFdx(vDisc);
          vec2 ey = dFdy(vDisc);
          float lx = max(length(ex), 1e-7);
          float ly = max(length(ey), 1e-7);
          float sA = abs(log(max(length(dFdx(atA)), 1e-7) / lx)) + abs(log(max(length(dFdy(atA)), 1e-7) / ly));
          float sB = abs(log(max(length(dFdx(atB)), 1e-7) / lx)) + abs(log(max(length(dFdy(atB)), 1e-7) / ly));
          vec2 mixW = uMix * vec2(exp(-4.0 * sA), exp(-4.0 * sB)) + 1e-4;
          vec4 fineA = texture2D(uFine, atA * ${(.5/I_).toFixed(4)} + 0.5);
          vec4 fineB = texture2D(uFine, atB * ${(.5/I_).toFixed(4)} + 0.5);
          float own = ((fineA.a - 0.5) * mixW.x + (fineB.a - 0.5) * mixW.y) / length(mixW);
          // The froth is beaten finer as it is whisked: it comes coarse, its bubbles two and a half times the size,
          // and bubble by bubble the coarse ones go and fine ones come in their places (each at a moment of its own,
          // its number: two patterns faded one into the other made blotches)
          float ripe = smoothstep(0.15, 0.85, uFoam);
          vec4 coarseA = texture2D(uFine, atA * ${(.2/I_).toFixed(4)} + 0.31);
          vec4 coarseB = texture2D(uFine, atB * ${(.2/I_).toFixed(4)} + 0.31);
          // (each over a fifth of the way: over less, a fast scroll ran it through in a moment and each blinked)
          vec2 keepC = vec2(smoothstep(ripe - 0.2, ripe + 0.2, coarseA.a), smoothstep(ripe - 0.2, ripe + 0.2, coarseB.a));
          vec2 keepF = vec2(1.0 - smoothstep(ripe - 0.2, ripe + 0.2, fineA.a), 1.0 - smoothstep(ripe - 0.2, ripe + 0.2, fineB.a));
          vec4 fine = ((fineA - 0.5) * keepF.x * mixW.x + (fineB - 0.5) * keepF.y * mixW.y
            + (coarseA - 0.5) * keepC.x * mixW.x + (coarseB - 0.5) * keepC.y * mixW.y) / length(mixW) + 0.5;
          // the bubbles large enough to see, and how thick they lie round here
          vec4 big = texture2D(uMap, uv);
          float crowd = texture2D(uMap, uv, 4.0).a;
          // what of the froth has come here (suds lie in froth of their own)
          float froth = smoothstep(-0.04, 0.04, uFoam * 1.1 - srf.r - own * 0.08);
          froth = max(froth, smoothstep(0.22, 0.55, crowd));
          // (b: above the middle the tea through a bubble's film, below it the lighter ring)
          float filmB = (big.b - 0.5) * 2.0;
          // The froth: a smooth wet cream between its pores (foam.ts), a little denser and paler where it piles
          // against the wall, the dark tea at the bottom of each pore. Not clouded: lighter and darker patches over
          // a matt green read as mould ("цвіль", Leonid, 2026-11-30)
          float collar = smoothstep(0.8 + 0.1 * clouds(vDisc * 2.0 + 0.8), 0.98, length(vDisc));
          float wide = texture2D(uMap, uv, 2.5).a;
          vec3 pale = diffuseColor.rgb * (1.0 + 0.1 * collar);
          // While it is whisked the froth ripens: it comes coarse, its bubbles large and clear, the dark tea seen through
          // them, and only as they are beaten finer does it turn pale and full (the froth of a whisked bowl: uFoam 1).
          // (Coming the colour it ends with, the first suds and the first froth by the wall were bright green on the
          // dark tea: "зілля")
          pale = mix(mix(uTea * 1.6, pale, 0.38), pale, ripe);
          // At the wall the froth rises a little up the glaze and is smooth there, a rim of denser froth, paler, with
          // no holes in it, as the froth on the wall above it is (clay.ts): no cut line where they meet
          float toWall = (1.0 - length(vDisc)) * uRadius;
          float rim = 1.0 - smoothstep(0.0, 0.0016, toWall);
          float pore = clamp((fine.b - 0.5) * 2.0, 0.0, 1.0) * froth * (1.0 - rim);
          vec3 colour = mix(mix(pale, uTea, pore), pale * 1.1, 0.6 * rim);
          vec2 fineSlope = (fine.rg - 0.5) * ${(2/H_).toFixed(2)} * froth;
          // a hole's bottom, where the eye's ray reaches the tea, and whether the window's light reaches it there
          // (looked up only where a bubble is: two more readings of the map over a third of the screen cost)
          float bottom = 1.0;
          float sunlit = 1.0;
          if (big.a > 0.003) {
            float depth = ${.002.toFixed(4)} / uRadius * smoothstep(0.12, 0.7, wide);
            vec3 toEye = inverseTransformDirection(normalize(vViewPosition), viewMatrix);
            vec2 sink = -toEye.xz / max(toEye.y, 0.35) * depth;
            vec4 under = textureLod(uMap, uv + sink * 0.5, 0.0);
            bottom = under.a * clamp((under.b - 0.5) * 2.8, 0.0, 1.0);
            #if NUM_DIR_LIGHTS > 0
              vec3 toSun = inverseTransformDirection(directionalLights[0].direction, viewMatrix);
              vec4 over = textureLod(uMap, uv + (sink + toSun.xz / max(toSun.y, 0.35) * depth) * 0.5, 0.0);
              sunlit = over.a * clamp((over.b - 0.5) * 2.8, 0.0, 1.0);
            #endif
          }
          // a bubble: through its film the hole it stands over (its wall, or the tea at its bottom), whatever it
          // stands in
          // (a sud's wall is the coarse froth's, the tea through it, till the froth has ripened)
          vec3 hole = mix(mix(uTea * 1.3, pale * 0.85, ripe), uTea * (0.6 + 0.4 * sunlit), bottom);
          vec3 bubble = mix(mix(uTea, colour, froth), hole, clamp(filmB * 1.25, 0.0, 1.0) * 0.94);
          diffuseColor.rgb = mix(colour, bubble, big.a);
          teaCover = max(froth, big.a);
          // Wet: a film mirrors the window where it is a dome of some size, and so do the fine whole bubbles' domes
          // and the walls of the pores: a white glint each, as the light catches it. The cream between gives a soft
          // sheen only
          float wet = smoothstep(0.08, 0.5, length(fineSlope)) * (1.0 - big.a);
          teaShine = big.a * clamp(filmB * 1.2 - 0.25, 0.0, 1.0);
          roughnessFactor = mix(mix(roughnessFactor, 0.3, wet), 0.1, teaShine);
          teaShine = max(teaShine, wet);
          // The froth is wet, as a latte's microfoam is: a glossy skin over its colour, which mirrors the room's lights
          // (the window, the softboxes: the lights a glaze sees, glaze.ts) as a broad soft sheen. And it is never
          // flat: low mounds a centimetre or two across, a fifth of a millimetre high, carried with the froth, and
          // risen against the wall, so that the sheen bends over them as it does over a liquid. (Matt, with nothing
          // mirrored in it, the froth was a painted disc: "не викликає довіри", Leonid, 2026-11-30)
          float mixS = mixW.x + mixW.y;
          vec2 e = vec2(0.004, 0.0);
          float h0 = (clouds(atA) * mixW.x + clouds(atB + 7.3) * mixW.y) / mixS;
          float hx = (clouds(atA + e) * mixW.x + clouds(atB + 7.3 + e) * mixW.y) / mixS;
          float hy = (clouds(atA + e.yx) * mixW.x + clouds(atB + 7.3 + e.yx) * mixW.y) / mixS;
          vec2 mounds = vec2(hx - h0, hy - h0) / e.x * ${2e-4.toFixed(4)} / uRadius;
          vec2 tilt = (big.rg - 0.5) * ${(2/H_).toFixed(2)} * big.a + fineSlope * (1.0 - big.a)
            - teaSlope(uSrf, uv, srf.g, uHeave, uRadius) - mounds * froth * (1.0 - big.a);
          normal = normalize(normal + (viewMatrix * vec4(tilt.x, 0.0, tilt.y, 0.0)).xyz);
          vec3 toEyeW = inverseTransformDirection(normalize(vViewPosition), viewMatrix);
          vec3 atW = cameraPosition - toEyeW * length(vViewPosition);
          vec3 nW = inverseTransformDirection(normal, viewMatrix);
          // (soft: a microfoam's skin is broken by its bubbles too fine to see, and mirrors a light as a glow, never
          // its frame: sharp, the froth lay under glass)
          float fresnel = 0.02 + 0.98 * pow(1.0 - max(dot(nW, toEyeW), 0.0), 5.0);
          teaCoat = glazeCards(atW, reflect(-toEyeW, nW), 0.4) * (0.6 * fresnel) * froth * (1.0 - big.a) * (1.0 - pore);
        }`).replace(`#include <opaque_fragment>`,`{
          vec3 lit = totalDiffuse + diffuseColor.rgb * vec3(0.05, 0.06, 0.03) * (1.0 - teaShine);
          // (how lit, against its colour: about 1.5 in the sun, a fifth in the shade)
          float irr = dot(totalDiffuse, vec3(1.0)) / max(dot(diffuseColor.rgb, vec3(1.0)), 1e-4);
          float shade = 1.0 - smoothstep(0.3, 1.2, irr);
          vec3 tint = diffuseColor.rgb / max(max(diffuseColor.r, diffuseColor.g), 1e-4);
          lit *= mix(vec3(1.0), mix(vec3(1.0), tint, 0.3) * 1.12, shade * (1.0 - teaShine));
          // The sunlit inner wall throws some of the sun back onto the froth, the shaded part of it too: most near
          // that wall, least by the wall across. (Without it, the half of the bowl in the wall's shadow was lit by
          // the room alone, heavy and dark: Leonid, 2026-11-30)
          float nearLit = smoothstep(-1.1, 1.0, dot(vDisc, uBounceDir));
          lit += diffuseColor.rgb * RECIPROCAL_PI * uBounce * (0.55 + 0.45 * nearLit) * (1.0 - teaShine);
          // (written whole, and made premultiplied only after the tone curve: premultiplied before it, a froth's thin
          // edge came out of the curve brighter and greener than the froth itself, and glowed over the tea, Leonid,
          // 2026-11-30: "щось радіоактивне через цю підсвітку на краях". A glint stays within what is covered)
          vec3 whole = lit * teaCover + (0.5 + 0.5 * teaShine) * totalSpecular * max(teaCover, teaShine) + teaCoat * teaCover;
          gl_FragColor = vec4(whole / max(teaCover, 1e-3), teaCover);
        }`)};let O=new Z(wy(.0012),D);O.position.y=4e-4,O.receiveShadow=!0,O.renderOrder=1,f.add(_,O);let k=new Z(new So(1,96).rotateX(-Math.PI/2),new ra({colorWrite:!1}));k.renderOrder=-10,k.position.y=-.002,k.visible=!1,f.add(k),await we();let A=(e,n)=>(e+(1-e)*n)*r(t(n/.2)),j={uWet:{value:0},uWetColor:{value:fy.clone()},uMelt:{value:0},uWater:{value:py.clone()}},M=new Io({color:dy.clone(),roughness:1,normalMap:xy(256,4,51,4),normalScale:new q(.45,.45)});M.onBeforeCompile=e=>{Object.assign(e.uniforms,j),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 wet;
attribute vec3 wetNormal;
attribute vec3 look;
uniform float uWet;
uniform float uMelt;
varying vec2 vPowder;
varying float vClod;
varying vec2 vHeap;`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
objectNormal = normalize(mix(objectNormal, wetNormal, uWet));`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vec3 wetNow = vec3(wet.x, wet.y * (1.0 - 0.75 * uMelt), wet.z);
transformed = mix(transformed, wetNow, uWet);
vPowder = vec2(max(look.x * 6.0, look.y - uWet * 1.15 + 0.08), look.z);
vClod = look.x;
vHeap = position.xz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uWet;
uniform vec3 uWetColor;
uniform float uMelt;
uniform vec3 uWater;
varying vec2 vPowder;
varying float vClod;
varying vec2 vHeap;
`+Bf(`heapHash`)).replace(`#include <color_fragment>`,`#include <color_fragment>
        if (vPowder.x < 0.05) discard;
        // Dry, its edge is a dust of grains thinning out over the last few millimetres, never a cut line, and its
        // face a fine grain of lighter and darker powder
        if (uWet < 0.5) {
          float out_ = length(vHeap) / ${.021.toFixed(4)};
          // (grains of a fifth of a millimetre, two pixels or more as the heap is seen: a grain a pixel across went
          // on and off as the camera moved)
          vec2 g = floor(vHeap / 0.00022);
          float grain = heapHash(g);
          if (out_ > 0.8 && grain < smoothstep(0.8, 1.0, out_) * 1.05) discard;
          float seen = 1.0 - smoothstep(0.35, 0.7, length(fwidth(vHeap)) / 0.00022);
          diffuseColor.rgb *= mix(1.0, 0.86 + 0.28 * heapHash(g + 7.1), seen * (1.0 - uWet * 2.0));
        }
        float left = smoothstep(uMelt * 0.9 - 0.02, uMelt * 0.9 + 0.12, vClod) * step(0.001, uWet) + (1.0 - step(0.001, uWet));
        if (uMelt > 0.0 && left < 0.02) discard;
        diffuseColor.rgb = mix(diffuseColor.rgb, mix(uWetColor, diffuseColor.rgb * 0.7, vPowder.y * (1.0 - uMelt)), uWet);
        diffuseColor.rgb = mix(uWater * 1.3, diffuseColor.rgb, mix(1.0, left, uWet));`)};let N=new Z(Sy(.021,.0066),M);N.position.y=u,N.receiveShadow=!0,e.add(N);let P={uAmount:{value:1},uTip:{value:new q(9,9)},uCentre:{value:new q},uRing:{value:.006},uStart:{value:0},uDir:{value:1},uCovered:{value:0},uPressing:{value:0}},ee=new Io({color:dy,roughness:1});ee.onBeforeCompile=e=>{Object.assign(e.uniforms,P);let t=`
      uniform float uAmount;
      uniform vec2 uTip;
      uniform vec2 uCentre;
      uniform float uRing;
      uniform float uStart;
      uniform float uDir;
      uniform float uCovered;
      uniform float uPressing;
      varying float vPowder;
      float siftPressed;
      ${Bf(`siftHash`)}
      float siftNoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(siftHash(i), siftHash(i + vec2(1.0, 0.0)), f.x),
          mix(siftHash(i + vec2(0.0, 1.0)), siftHash(i + vec2(1.0, 1.0)), f.x), f.y);
      }
      // how high the powder lies at p (the dish's own plane, metres)
      float powderAt(vec2 p) {
        float a = uAmount;
        // (a couple of scoops: a low loose pile, four or five millimetres, lumpy with small clumps)
        float spread = 0.0135 + 0.0035 * (1.0 - a);
        float r = length(p) / spread;
        float pile = 0.0046 * pow(a, 0.75) * pow(max(1.0 - r * r, 0.0), 1.2);
        pile *= 0.85 + 0.3 * siftNoise(p * 700.0);
        pile += 0.0007 * a * (siftNoise(p * 1500.0 + 3.0) - 0.45) * step(0.0, pile - 0.0002);
        // (and as the last of it goes through it lies in patches on the mesh, never a disc)
        pile -= 0.0009 * (1.0 - a) * (0.45 + 0.9 * siftNoise(p * 380.0 + 5.0));
        vec2 v = p - uCentre;
        float along = mod((atan(v.y, v.x) - uStart) * uDir, 6.2832);
        float passed = uPressing * max(step(6.2832, uCovered), smoothstep(uCovered + 0.05, uCovered - 0.5, along));
        float d = length(v) - uRing;
        float w = 0.0026;
        float furrow = passed * exp(-(d * d) / (w * w));
        float side = abs(d) - 1.6 * w;
        float berm = passed * exp(-(side * side) / (0.36 * w * w)) * 0.0011 * a;
        float h = max(pile, 0.0) * (1.0 - 0.8 * furrow) + berm * step(0.0, pile);
        // Under the scoop it is pressed into a bed it lies on (SIFT_BED: the spoon is lifted as much), smooth, and
        // heaped a little round it. (Pressed down to the mesh with the pile standing round the scoop, the spoon
        // looked buried under the matcha: Leonid, 2026-11-30)
        float t = length(p - uTip);
        float under = (1.0 - smoothstep(0.0024, 0.0044, t)) * uPressing;
        float bed = ${uy.toFixed(5)} * sqrt(a) * step(0.0, pile);
        h = mix(h, min(h, bed), under)
          + uPressing * 0.0007 * a * step(0.0, pile) * exp(-pow((t - 0.005) / 0.0012, 2.0));
        siftPressed = max(under, 0.8 * furrow);
        return h;
      }
    `;e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${t}\nfloat siftH;\nvarying float vPressed;\nvarying vec2 vSiftAt;`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
        {
          siftH = powderAt(position.xz);
          float e = 0.0003;
          float hx = powderAt(position.xz + vec2(e, 0.0));
          float hz = powderAt(position.xz + vec2(0.0, e));
          objectNormal = normalize(vec3(-(hx - siftH) / e, 1.0, -(hz - siftH) / e));
        }`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
siftH = powderAt(position.xz);
transformed.y += siftH;
vPowder = siftH;
vPressed = siftPressed;
vSiftAt = position.xz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vPowder;
varying float vPressed;
varying vec2 vSiftAt;
`+Bf(`siftGrain`)).replace(`#include <color_fragment>`,`#include <color_fragment>
// (its edge loose grains, never a cut line: the thinner it lies the fewer of them)
if (vPowder < 0.00006 + 0.0005 * siftGrain(floor(vSiftAt / 0.00018))) discard;
diffuseColor.rgb *= (0.88 + 0.12 * smoothstep(0.0002, 0.002, vPowder)) * (1.0 - 0.14 * vPressed);`)};let te=new To(0,.0172,128,56);te.rotateX(-Math.PI/2);let F=new Z(te,ee);F.position.y=i.shapes.rest.sieve_y+3e-4,F.castShadow=!0,F.frustumCulled=!1,n.add(F);let ne=new J,re=e=>F.worldToLocal(ne.copy(e));await we();let ie=xy(128,3,77,3),ae=(()=>{let e=[],t=[],n=[],r=[];for(let r=0;r<=160;r++)for(let i=0;i<=16;i++){let a=i/16*Math.PI*2;e.push(Math.cos(a),r/160,Math.sin(a)),t.push(Math.cos(a),0,Math.sin(a)),n.push(i/16,r/160)}for(let e=0;e<160;e++)for(let t=0;t<16;t++){let n=e*17+t,i=n+16+1;r.push(n,n+1,i,n+1,i+1,i)}let i=new Vi;return i.setAttribute(`position`,new ki(e,3)),i.setAttribute(`normal`,new ki(t,3)),i.setAttribute(`uv`,new ki(n,2)),i.setIndex(r),i})(),oe={uTime:m.uTime,uLength:{value:.4},uHead:{value:0},uTail:{value:0},uThick:{value:1},uOrigin:{value:new J}},I=new Io({roughness:.04,metalness:0,normalMap:ie,normalScale:new q(1.5,1.5),depthWrite:!1,...h});I.onBeforeCompile=e=>{Object.assign(e.uniforms,oe),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
        uniform float uTime;
        uniform float uLength;
        uniform float uHead;
        uniform float uTail;
        uniform float uThick;
        uniform vec3 uOrigin;
        varying vec3 vAxis;
        varying vec3 vAcross;
        varying vec3 vDepth;
        varying vec3 vBowl;
        varying float vRough;
        const float G = ${Od.g.toFixed(3)};
        const float V0 = ${Od.v0.toFixed(3)};
        const float R0 = ${Od.r0.toFixed(5)};
        const float ENDS = ${(8/160).toFixed(5)};`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
        float sa = uv.x * 6.2831853;
        float sk = position.y;
        // where along the fall this ring is (metres under the spout), and how full it is at the ends
        float span = max(uHead - uTail, 0.0);
        float capT = min(${Od.tail.toFixed(4)}, span * 0.45);
        float capH = min(${Od.head.toFixed(4)}, span * 0.45);
        float sd;
        float send = 1.0;
        if (sk < ENDS) {
          float x = sk / ENDS;
          sd = uTail + x * capT;
          // (the last of the water: a thread that pinches off)
          send = sqrt(x) * (0.35 + 0.65 * x);
        } else if (sk > 1.0 - ENDS) {
          float x = (sk - 1.0 + ENDS) / ENDS;
          sd = uHead - capH + x * capH;
          // (the front: a little fuller than the stream behind it, rounded)
          send = sqrt(max(1.0 - x * x, 0.0)) * (1.0 + 0.25 * x);
        } else sd = mix(uTail + capT, uHead - capH, (sk - ENDS) / (1.0 - 2.0 * ENDS));
        float sv = sqrt(V0 * V0 + 2.0 * G * max(sd, 0.0));
        // how long the water here has been falling
        float stau = (sv - V0) / G;
        float sph = uTime - stau;
        // thinner as it speeds up (the same water a second goes through every section), pulsing as the kettle
        // gurgles: the pulse goes down with the water
        float sr = R0 * sqrt(V0 / sv) * uThick * (1.0 + 0.05 * sin(sph * 33.0) + 0.03 * sin(sph * 51.0 + 1.3));
        // the rope: an ellipse turning to and fro, standing still (its turn a fixed beat of the water's own time)
        float se = 0.12 * cos(stau * 270.0);
        float sCos = cos(2.0 * sa + 0.6);
        float sRad = sr * (1.0 + se * sCos) * send;
        // (its slope along the fall: thinning, and the rope's turn)
        float sDr = (-sr * G / (2.0 * sv * sv) * (1.0 + se * sCos) - sr * 0.12 * sin(stau * 270.0) * 270.0 / sv * sCos) * send;
        float sDa = -2.0 * sr * se * sin(2.0 * sa + 0.6) * send;
        // the hand's tremor, carried down with the water and swinging wider the longer it falls
        vec2 sway = (vec2(0.0005, 0.0004) * sin(sph * 4.4 + vec2(0.0, 1.1))
          + vec2(0.00025, 0.0003) * sin(sph * 11.9 + vec2(2.0, 0.3))) * (0.3 + 2.4 * stau);
        vec3 sRadial = vec3(cos(sa), 0.0, sin(sa));
        vec3 sTangent = vec3(-sin(sa), 0.0, cos(sa));
        vec3 sPos = vec3(sRadial.x * sRad + sway.x, uLength - sd, sRadial.z * sRad + sway.y);
        vec3 sNormal = normalize(sRadial - sTangent * sDa / max(sRad, 1e-6) + vec3(0.0, sDr, 0.0));
        // (its surface: a steady jet's waves stand still in the air, as its rope does, a centimetre or so long and a
        // few round it)
        vNormalMapUv = vec2(uv.x * 2.0, sd * 25.0);
        // (the bowl's own frame, for what the stream shows of it)
        vAxis = normalize((modelViewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
        vAcross = normalize((modelViewMatrix * vec4(1.0, 0.0, 0.0, 0.0)).xyz);
        vDepth = normalize((modelViewMatrix * vec4(0.0, 0.0, 1.0, 0.0)).xyz);
        vBowl = sPos + uOrigin;
        // (smooth as it leaves the spout, rougher the longer it falls)
        vRough = clamp(0.25 + 2.0 * stau, 0.25, 1.0);`).replace(`#include <beginnormal_vertex>`,`vec3 objectNormal = sNormal;`).replace(`#include <begin_vertex>`,`vec3 transformed = sPos;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        uniform vec3 uOrigin;
        varying vec3 vAxis;
        varying vec3 vAcross;
        varying vec3 vDepth;
        varying vec3 vBowl;
        varying float vRough;
        // What is round the stream, as the frame shows it (its own pixels at the pour): the glaze inside the bowl,
        // its lip, the water in it, the table in the sun and in the bowl's shadow; the bowl's inside a tube this wide
        // up to its lip, its outside this wide (metres)
        const vec3 GLAZE = vec3(0.827, 0.812, 0.769);
        const vec3 LIP = vec3(0.784, 0.757, 0.698);
        const vec3 POOL = vec3(0.808, 0.796, 0.745);
        const vec3 TABLE = vec3(0.682, 0.686, 0.624);
        const vec3 SHADE = vec3(0.518, 0.525, 0.455);
        const float LIP_Y = ${(l[l.length-1][0]*oy).toFixed(4)};
        const float IN_R = 0.0516;
        const float OUT_R = 0.0575;
        // what a ray from a point of the stream down to the bowl or the table meets (the bowl's frame; sun: towards it)
        vec3 roundAbout(vec3 p, vec3 d, vec3 sun) {
          if (d.y > -0.02) return GLAZE;
          float level = uOrigin.y;
          vec2 pq = p.xz;
          vec2 dq = d.xz;
          float a = max(dot(dq, dq), 1e-8);
          float bq = dot(pq, dq);
          float tw = (-bq + sqrt(max(bq * bq - a * (dot(pq, pq) - IN_R * IN_R), 0.0))) / a;
          float yw = p.y + d.y * tw;
          if (yw <= level) return POOL;
          if (yw <= LIP_Y) return GLAZE;
          // over the bowl's edge: its lip, or on out to the table, in the sun or in the bowl's shadow
          if (length(pq + dq * (LIP_Y - p.y) / d.y) < OUT_R) return LIP;
          vec2 q = pq - dq * p.y / d.y;
          vec2 toSun = sun.xz / max(sun.y, 0.05) * LIP_Y;
          float h = clamp(-dot(q, toSun) / dot(toSun, toSun), 0.0, 1.0);
          return mix(SHADE, TABLE, smoothstep(OUT_R - 0.006, OUT_R + 0.006, length(q + toSun * h)));
        }
        vec3 shown(vec3 c) {
          #ifdef TONE_MAPPING
            c = toneMapping(c);
          #endif
          return linearToOutputTexel(vec4(c, 1.0)).rgb;
        }`).replace(`#include <opaque_fragment>`,`{
        vec3 V = normalize(vViewPosition);
        vec3 N = normalize(mix(nonPerturbedNormal, normal, vRough));
        // across the tube: how far from its middle the eye's ray goes in (0 the middle, 1 the edge)
        vec3 A = normalize(vAxis);
        vec3 Vx = normalize(V - A * dot(V, A));
        float c = clamp(dot(N, Vx), 0.0, 1.0);
        float b = sqrt(1.0 - c * c);
        float cosV = clamp(dot(N, V), 0.0, 1.0);
        float F = 0.02 + 0.98 * pow(1.0 - cosV, 5.0);
        // the ray through it: hardly turned through its middle, far towards the edge (water bends a ray that slants
        // down through an upright tube more across it: Bravais' index)
        float va = dot(V, A);
        float across = sqrt(1.777 - va * va) / sqrt(max(1.0 - va * va, 1e-4));
        float bend = 2.0 * (asin(b) - asin(b / across));
        float side = sign(dot(cross(A, Vx), N));
        vec3 T = -V * cos(bend) + cross(A, -V) * sin(bend) * side + A * dot(A, -V) * (1.0 - cos(bend));
        vec3 R = reflect(-V, N);
        // Clear water shows what is round it, bent: through its middle what is behind it, towards its edges what is
        // farther off (the glaze, the bowl's lip, the table, the bowl's shadow), and in its faces what is before it;
        // where a wave tips a face up, the room. So it reads by what it bends, not by lines drawn along it. (It was
        // drawn with two dark edges and a white line down its middle: a cartoon's stream)
        vec3 P = vBowl;
        vec3 Vb = vec3(dot(V, vAcross), dot(V, A), dot(V, vDepth));
        vec3 Tb = vec3(dot(T, vAcross), dot(T, A), dot(T, vDepth));
        vec3 Rb = vec3(dot(R, vAcross), dot(R, A), dot(R, vDepth));
        vec3 sun = vec3(0.0, 1.0, 0.0);
        #if NUM_DIR_LIGHTS > 0
          vec3 Ld = directionalLights[0].direction;
          sun = vec3(dot(Ld, vAcross), dot(Ld, A), dot(Ld, vDepth));
        #endif
        vec3 behind = roundAbout(P, -Vb, sun);
        vec3 roomR = vec3(0.0);
        vec3 roomT = vec3(0.0);
        #ifdef ENVMAP_TYPE_PMREM
          roomR = textureLod(envMap, envMapRotation * transformDirectionByInverseViewMatrix(R, viewMatrix), roughnessToMip(0.02)).rgb * envMapIntensity;
          roomT = textureLod(envMap, envMapRotation * transformDirectionByInverseViewMatrix(T, viewMatrix), roughnessToMip(0.05)).rgb * envMapIntensity;
        #endif
        float upR = smoothstep(-0.02, 0.25, dot(R, A));
        float upT = smoothstep(-0.02, 0.25, dot(T, A));
        float through = (1.0 - F) * (1.0 - F);
        // (what the faces send back inside comes out towards the front, as their mirror does)
        // (the more a ray is turned, the farther off what it meets: the room round the table, the kettle, the one who
        // pours, darker on the whole than the sunlit spot behind the stream; so its edges are grey, as wide and as
        // grey as the waves on it turn them)
        vec3 bent = mix(roundAbout(P, Tb, sun), behind * 0.6, 0.7 * smoothstep(0.3, 1.1, bend));
        vec3 seen = through * mix(bent, shown(roomT), upT)
          + (1.0 - through) * mix(roundAbout(P, Rb, sun), shown(roomR), upR);
        // as a share of what is behind it: the frame there, darkened and lit by that share
        vec3 share = seen / max(behind, vec3(0.02));
        float kept = clamp(min(share.r, min(share.g, share.b)), 0.0, 1.0);
        vec3 col = max(share - kept, 0.0) * behind;
        // the sun, only where a wave or the front's round end turns a face to it
        #if NUM_DIR_LIGHTS > 0
          vec3 H = normalize(Ld + V);
          col += shown(min(directionalLights[0].color * pow(max(dot(N, H), 0.0), 150.0) * 1.5, vec3(4.0)));
        #endif
        gl_FragColor = vec4(col, 1.0 - kept);
      }`).replace(`#include <tonemapping_fragment>`,``).replace(`#include <colorspace_fragment>`,``)};let se=new Z(ae,I);se.frustumCulled=!1;let ce=new q(.013,-.009);se.position.set(ce.x,0,ce.y),f.parent.add(se),await we();let le=(()=>{let e=Gf(128,4,5),t=Gf(128,5,23);return Hf(128,128,(n,r,i)=>{let a=n.createImageData(r,i);for(let n=0;n<r*i;n++)a.data[n*4]=e[n]*255,a.data[n*4+1]=t[n]*255,a.data[n*4+3]=255;n.putImageData(a,0,0)})})(),ue=(()=>{let e=[],t=[],n=[],r=[],i=(i,a,o,s,c,l,u)=>{let d=e.length/2;for(let[r,d]of[[-.5,0],[.5,0],[.5,1],[-.5,1]])e.push(r,d),t.push(i,a,o),n.push(s,c,l,u);r.push(d,d+1,d+2,d,d+2,d+3)};for(let e=0;e<6;e++){let t=e/6*Math.PI*2+Math.random(),n=.006+Math.random()*.022;i(Math.cos(t)*n,.002,Math.sin(t)*n,.05+Math.random()*.025,.1+Math.random()*.05,Math.random(),0)}for(let e=0;e<2;e++)i(0,.012+e*.03,0,.1+e*.03,.1+e*.03,Math.random(),1);let a=new Vi;return a.setAttribute(`position`,new ki(new Float32Array(e.length/2*3),3)),a.setAttribute(`corner`,new ki(e,2)),a.setAttribute(`base`,new ki(t,3)),a.setAttribute(`info`,new ki(n,4)),a.setIndex(r),a})(),L=new Po({uniforms:{uNoise:{value:le},uTime:{value:0},uHot:{value:0},uDim:{value:0},uOrigin:{value:new J},uEye:{value:new J}},vertexShader:vy.vertex,fragmentShader:`
      uniform sampler2D uNoise;
      uniform float uTime;
      uniform float uHot;
      uniform float uDim;
      varying vec2 vUv;
      varying vec3 vInfo;
      ${vy.density}
      void main() {
        float dens = steamDensity(vUv, vInfo, uTime);
        gl_FragColor = vec4(vec3(0.86, 0.85, 0.81), dens * uHot * (1.0 - uDim) * vInfo.z);
        #include <colorspace_fragment>
      }
    `,transparent:!0,depthWrite:!1}),de=new Z(ue,L);de.frustumCulled=!1,de.renderOrder=5,de.visible=!1,e.parent.add(de);let R=new J,fe=0,pe=!0,me=new Hn,he=new J,ge=0;rg.clayFroth.value.copy(hy);let _e=0,ve=0,ye=!1,z={x:0,y:0};return Object.assign(n=>{let{level:i,time:a}=n,{drop:o,head:s,tail:c,on:h,landed:y}=Md(n.poured,i*oy),C=+!!y,w=i>.9,T=n.made?1:n.foam,E=T;w||(pe=!0),f.visible=w,w||(k.visible=!1);let D=(d(i)-.02)*oy;if(w){f.position.y=i*oy,_.scale.set(D,1,D),O.scale.set(D,1,D),k.scale.set(D*.8,1,D*.8);let e=t(n.whisk*.6+T*1.2);g.color.copy(py).lerp(my,e);let r=t(.55*t((i-.9)/1.15)+.6*n.melt),o=n.made?1:t(.06+.42*r+n.whisk*1.1+T*1.5);m.uPlume.value=r*(1-t(n.whisk*1.5))*!n.made,m.uDepth.value=Math.max(5e-4,(i-l[0][0])*oy),m.uTurbid.value=S(14,900,o*o*o),k.visible=m.uTurbid.value*m.uDepth.value>9||E>.999,m.uTime.value=a,m.uPour.value=n.pour*C,m.uAgitate.value=n.whisk,f.updateWorldMatrix(!0,!1);let s=new J(ce.x,0,ce.y).applyMatrix4(f.parent.matrixWorld);m.uImpact.value.set(s.x,s.z),p.offset.set(a*.011,a*.007),g.normalScale.setScalar(.05+.35*n.whisk+.15*n.pour),O.visible=E>.004,x.uFoam.value=E,O.getWorldQuaternion(me).invert(),he.copy(n.sun).applyQuaternion(me);let c=Math.hypot(he.x,he.z);x.uBounceDir.value.set(he.x/(c||1),he.z/(c||1)),x.uBounce.value.setRGB(1,.95,.84).multiplyScalar(n.sunLight*gy*Math.min(1,c*2));let u=t(a-fe,1/240,1/30);fe=a,(E>.003||n.whisk>.003)&&(pe&&(b.reset(n.made||E>.98),pe=!1,ge=0),z.x=Math.sin(n.phase)*ny.x*n.whisk/v,z.y=Math.sin(n.phase*2)*ny.z*n.whisk/v,_e=n.whisk>.003?0:_e+u,ve+=u,(_e<6||(ye=!ye))&&(b.step(ve,a,E,z,n.whisk,n.solve),ve=0)),_.visible=E<.999,ge=n.whisk>.01?0:ge+u,rg.clayTea.value.set(i*oy+4e-4,E,ge,0)}w||(rg.clayTea.value.y=0),N.visible=n.mound>.002;let M=r(t((i-.86)/.5));j.uWet.value=M,j.uMelt.value=n.melt*M,j.uWater.value.copy(g.color),N.position.y=S(u+15e-5,Math.max(u+15e-5,i*oy-.0034*n.mound),M);let ee=A(.35,n.mound);if(N.scale.set(ee,Math.max(.01,n.mound),ee),F.visible=n.plate>.002,P.uAmount.value=n.plate,P.uPressing.value=+!!n.press,n.press){F.updateWorldMatrix(!0,!1);let e=re(n.press.centre);P.uCentre.value.set(e.x,e.z);let t=re(n.press.tip);P.uTip.value.set(t.x,t.z);let r=re(n.press.start),i=Math.atan2(r.z-e.z,r.x-e.x);P.uRing.value=Math.hypot(r.x-e.x,r.z-e.z);let a=re(n.press.ahead),o=Math.atan2(a.z-e.z,a.x-e.x);P.uStart.value=i,P.uDir.value=Math.sin(o-i)>=0?1:-1,P.uCovered.value=n.press.angle}if(se.visible=h,h&&(m.uTime.value=a,se.position.y=i*oy,oe.uLength.value=o,oe.uHead.value=s,oe.uTail.value=c,oe.uThick.value=.4+.6*n.pour,oe.uOrigin.value.copy(se.position)),de.visible=w&&n.hot>.01,de.visible){let t=L.uniforms;t.uTime.value=a,t.uHot.value=n.hot,t.uDim.value=n.dim,e.updateWorldMatrix(!0,!1),t.uOrigin.value.copy(R.set(0,i*oy,0).applyMatrix4(e.matrixWorld)),n.camera.getWorldPosition(t.uEye.value)}},{frothed:y.drawn,surface:{meshes:[_,O],uniforms:x,steam:{mesh:de,uniforms:L.uniforms}}})}var Ey=e=>{let t=parseInt(e.slice(1),16);return new X().setRGB((t>>16)/255,(t>>8&255)/255,(t&255)/255,Yt)},Dy=Ey(`#121411`),Oy=Ey(`#ede8d6`),ky=Ey(H[`accent-matcha`]),$=e=>e.toFixed(5),Ay=`
  vec3 ember(float h) {
    float x = clamp(h, 0.0, 1.0) * 7.0;
    int i = int(floor(x));
    if (i >= 7) return uRamp[7];
    return mix(uRamp[i], uRamp[i + 1], fract(x));
  }
`,jy=e=>re.scan(e)>=B-.25,My=0,Ny=1,Py=2,Fy=3,Iy=4,Ly=5,Ry=.045,zy={r:.049,y:.07},By=.0246,Vy=.0386,Hy=27,Uy=.21,Wy=e=>Uy+.6*t(((e-be[0])/(be[1]-be[0])-.25)/.6)+.01,Gy=Wy(L.room+L.halo+3),Ky=Wy(L.room+9+15+.6*L.groove),qy=Wy(L.inRim+L.inRise+2),Jy=`
  uniform float uPull;
  varying vec3 vWorld;
  varying vec3 vNormalW;
  varying vec3 vToEye;
  varying vec2 vUv;
  varying vec2 vDisc;
  varying vec3 vLocal;
  void main() {
    vLocal = position;
    vec4 local = vec4(position, 1.0);
    vec4 world = modelMatrix * local;
    vWorld = world.xyz;
    vNormalW = mat3(modelMatrix) * normal;
    vToEye = cameraPosition - world.xyz;
    vUv = uv;
    vDisc = position.xz;
    vec4 mv = viewMatrix * world;
    // (over the lit picture it is drawn a hair nearer the lens than the surface it repaints)
    mv.xyz *= 1.0 - uPull;
    gl_Position = projectionMatrix * mv;
  }
`,Yy=`
  // what the surface is: one shader for them all, not one each (a first visit makes every one, lean.ts)
  uniform int uKind;
  uniform float uAlpha;
  uniform float uWarm;
  uniform float uReach;
  uniform float uTeaY;
  uniform float uDies;
  uniform float uLidWarm;
  uniform vec3 uLidAt;
  uniform vec2 uAxis;
  uniform vec3 uRamp[8];
  varying vec3 vWorld;
  varying vec3 vNormalW;
  varying vec3 vToEye;
  varying vec2 vUv;
  varying vec2 vDisc;
  varying vec3 vLocal;
  uniform sampler2D uSieve;
  uniform sampler2D uAo;
  uniform sampler2D uAlbedo;
  uniform sampler2D uFine;
  uniform sampler2D uSrf;
  uniform sampler2D uAdv;
  uniform sampler2D uMap;
  uniform vec2 uMix;
  uniform float uFoam;
  const float ROOM = ${$(L.room)};
  ${Ay}
  // how much of its heat has come to a place this far from the tea, through the clay
  float arrived(float far) {
    return uWarm * (1.0 - smoothstep(uReach - 0.03, uReach, far));
  }
  void main() {
    vec3 n = normalize(vNormalW);
    vec2 from = vWorld.xz - uAxis;
    float r = length(from);
    float T = ROOM;
    float detail = 1.0;
    // (the sieve's plate: how much of this place is steel, how warm what shows through a hole is, the holes about)
    float steel = 1.0;
    float hole = ROOM;
    float spread = 0.0;
    if (uKind == ${Py}) {
      // the surface as the tea's own shader reads it (tea.ts): froth keeps the camera off the tea, a thin place lets
      // it through; a bubble is air under a film, cooler than the froth it stands in
      vec2 uv = vDisc * 0.5 + 0.5;
      vec4 srf = texture2D(uSrf, uv);
      vec4 shift = texture2D(uAdv, uv);
      vec4 fine = (texture2D(uFine, (vDisc + shift.xy * 2.0) * ${$(.5/I_)} + 0.5) - 0.5) * uMix.x
        + (texture2D(uFine, (vDisc + shift.zw * 2.0) * ${$(.5/I_)} + 0.5) - 0.5) * uMix.y;
      fine = fine / length(uMix) + 0.5;
      vec4 big = texture2D(uMap, uv);
      float crowd = texture2D(uMap, uv, 4.0).a;
      float froth = smoothstep(-0.04, 0.04, uFoam * 1.1 - srf.r - (fine.a - 0.5) * 0.08);
      froth = max(froth, smoothstep(0.22, 0.55, crowd));
      float film = (fine.b - 0.5) * 2.0 * froth;
      float filmB = (big.b - 0.5) * 2.0;
      float hot = ${$(L.tea)} - 3.5 * froth + 3.0 * max(film, 0.0) - 1.5 * max(-film, 0.0);
      float bubble = ${$(L.tea-7)} + 2.5 * clamp(-filmB * 3.0, 0.0, 1.0);
      hot = mix(hot, bubble, big.a);
      // (the meniscus, against the cooler wall)
      hot -= 4.0 * smoothstep(0.86, 1.0, length(vDisc));
      T = ROOM + (hot - ROOM) * uWarm;
    } else if (uKind == ${Ny}) {
      float up = max(vWorld.y - uTeaY, 0.0);
      // which way the surface faces: in to the tea or out to the hand
      float outward = smoothstep(-0.25, 0.25, dot(n.xz, from / max(r, 1e-5)));
      float u = fract(atan(from.y, from.x) * ${$(40/(2*Math.PI))});
      float groove = 1.0 - (2.0 * u - 1.0) * (2.0 * u - 1.0);
      float fluted = smoothstep(0.0527, 0.0547, r) * smoothstep(0.009, 0.019, vWorld.y);
      float inside = ${$(L.inRim)} + ${$(L.inRise)} * exp(-up / ${$(L.inFall)});
      float outside = ${$(L.outTop)} + ${$(L.outRise)} * exp(-up / ${$(L.outFall)})
        + (groove * ${$(L.groove)} - (1.0 - groove) * ${$(L.ridge)}) * fluted;
      float hot = mix(inside, outside, outward);
      // the rim's top face is between the two; the foot stands on the cold counter
      hot = mix(hot, 0.5 * (inside + outside), smoothstep(0.6, 0.95, n.y) * step(0.06, vWorld.y));
      hot = mix(hot, 38.0, smoothstep(0.004, 0.0, vWorld.y));
      // glaze, bare clay and an iron speck give off heat differently: the clay's own texture shows
      detail = 0.84 + 0.16 * texture2D(uAo, vUv).r;
      hot += (dot(texture2D(uAlbedo, vUv).rgb, vec3(0.333)) - 0.6) * 5.0;
      T = ROOM + (hot - ROOM) * arrived(up + 0.014 * outward);
    } else if (uKind == ${My}) {
      float out_ = max(r - 0.031, 0.0);
      float hot = ROOM + ${$(L.halo)} * exp(-out_ / ${$(L.haloFall)}) + 3.0 * exp(-out_ / 0.07);
      T = ROOM + (hot - ROOM) * arrived(0.045 + out_ * 0.5);
    } else if (uKind == ${Iy} || uKind == ${Ly}) {
      // The lid, carried over the bowl and set on it. Cold as the room; and the tea's heat is on whatever of it faces
      // the tea through the bowl's mouth, as a fire's light is: the wall that leads as it comes over, its underside.
      // Set down, it takes the tea's heat: up from the bowl's rim into its wall, and through the steam into the steel
      // of its sieve, the middle first
      vec3 lid = vWorld - uLidAt;
      float lr = length(lid.xz);
      vec3 toTea = vec3(uAxis.x, uTeaY, uAxis.y) - vWorld;
      float d2 = dot(toTea, toTea);
      vec3 L = toTea * inversesqrt(max(d2, 1e-8));
      // (the way from the tea's middle to here must pass through the mouth)
      float rimY = uTeaY + ${$(zy.y-.0235)};
      float crosses = length(toTea.xz) * (rimY - uTeaY) / max(vWorld.y - uTeaY, 1e-4);
      float through = vWorld.y > rimY
        ? 1.0 - smoothstep(${$(zy.r*.75)}, ${$(zy.r*1.2)}, crosses)
        : 1.0 - step(${$(zy.r)}, r);
      float lit = max(dot(n, L), 0.0) * max(-L.y, 0.0) * ${$(Ry*Ry)} / (d2 + ${$(Ry*Ry)});
      // how squarely the lid stands over the bowl
      float over = 1.0 - smoothstep(0.012, 0.06, length(uLidAt.xz - uAxis));
      T = ROOM + 2.0 + 1.5 * max(n.y, 0.0) + ${$((L.tea-L.room)*.9)} * lit * through * uWarm;
      // Its glaze mirrors the glowing mouth, as it mirrors the window in the light: a soft streak of the fire down
      // the wall that is turned between the eye and the bowl, in the flutes' grooves more than on their ridges
      vec3 toMouth = vec3(uAxis.x, rimY, uAxis.y) - vWorld;
      float md2 = dot(toMouth, toMouth);
      vec3 seen = reflect(-normalize(vToEye), n);
      float mirror = pow(max(dot(seen, toMouth * inversesqrt(max(md2, 1e-8))), 0.0), 9.0) / (1.0 + md2 / 0.012);
      float lu = fract(atan(lid.z, lid.x) * ${$(40/(2*Math.PI))});
      float lgroove = 1.0 - (2.0 * lu - 1.0) * (2.0 * lu - 1.0);
      float lfluted = smoothstep(0.0527, 0.0547, lr) * (1.0 - abs(n.y));
      mirror *= mix(1.0, 0.45 + 0.55 * lgroove, lfluted);
      T += 46.0 * mirror * uWarm * (1.0 - over * uLidWarm);
      // Over the mouth it is in the tea's steam, and set down it closes the steam in. Its steel is thin and stands in the
      // steam's way: the plate warms first, then the dish round it, outward, and the clay next to the steel takes a
      // little from it. Polished steel gives the camera less than clay as warm: it stays a dark red, and what glows on
      // it is its holes. The wall is warm from its foot, once that stands in the bowl's mouth, and less upward, its
      // grooves over its ridges as the bowl's are. (Left cold, the lid on the bowl was a black shape on a black screen)
      float w = uLidWarm * over;
      float sat = clamp((w - ${$(ae.landed)}) / ${$(1-ae.landed)}, 0.0, 1.0);
      float y = max(lid.y, 0.0);
      float foot = sat * 0.16;
      float came = (1.0 - smoothstep(foot - 0.04, foot, y)) * step(0.001, sat);
      float wall = ROOM + 9.0 + 15.0 * exp(-y / 0.04)
        + 0.6 * (lgroove * ${$(L.groove)} - (1.0 - lgroove) * ${$(L.ridge)}) * lfluted;
      T = mix(T, max(T, wall), came);
      // (its top: the dish from the plate's edge out to its flange's, its steep wall the warmest of it; then the clay)
      float out_ = clamp((lr - ${$(By)}) / ${$(.014000000000000002)}, 0.0, 1.0);
      float ring = smoothstep(${$(.0242)}, ${$(.0256)}, lr) * (1.0 - smoothstep(0.0272, 0.0292, lr));
      float dish = ROOM + 2.0
        + (${$(Hy)} - 12.0 * out_ + 7.0 * ring) * smoothstep(0.1 + 0.25 * out_, 0.6 + 0.25 * out_, w);
      float clay = ROOM + 5.0 + 17.0 * exp(-max(lr - ${$(Vy)}, 0.0) / 0.006) * smoothstep(0.45, 1.0, w);
      float topT = lr < ${$(Vy)} ? dish : max(clay, mix(T, wall, came));
      T = mix(T, max(T, topT), step(0.1, lid.y) * step(0.001, w));
      if (uKind == ${Ly}) {
        // The etched plate, and its 1,600 holes. A hole shows what is behind it: the steam coming up through it, from
        // the moment the lid is over the mouth, and the tea itself where the eye's ray reaches the tea through it:
        // from over the bowl, all of them. The fire is not put out by the lid, it is seen through the sieve. Toward
        // the plate's edge a little less, so the last embers are its middle's. (alpha: the lit plate's own map, green)
        vec2 suv = vLocal.xz / 0.06 + 0.5;
        steel = texture2D(uSieve, suv).g;
        spread = 1.0 - texture2D(uSieve, suv, 2.5).g;
        float pr = length(vLocal.xz) / ${$(By)};
        T = ROOM + 2.0 + (${$(Hy)} + 4.0 * (1.0 - pr * pr)) * smoothstep(0.1, 0.6, w);
        vec3 ray = -normalize(vToEye);
        vec2 hit = vWorld.xz + ray.xz * (vWorld.y - uTeaY) / max(-ray.y, 1e-3) - uAxis;
        float sees = 1.0 - smoothstep(${$(Ry*.72)}, ${$(Ry*1.05)}, length(hit));
        float vapour = ${$(L.vapour-L.room)} * smoothstep(0.0, 0.12, w);
        hole = ROOM + uWarm * over * (mix(vapour, ${$(L.tea-L.room-1)}, sees) - 5.0 * pr * pr);
      }
    } else {
      // (what lies about is as cold as the room: a shape a little off the counter's black)
      T = ROOM + 2.0;
    }
    // a surface seen edge-on gives the camera less
    float facing = abs(dot(n, normalize(vToEye)));
    T -= 5.0 * pow(1.0 - facing, 3.0) * clamp((T - ROOM) / 20.0, 0.0, 1.0);
    float h = (T - ${$(be[0])}) / ${$(be[1]-be[0])};
    vec3 colour = ember(h) * detail;
    if (uKind == ${Ly}) {
      // (a hole is a point of fire on the steel, not a warmer steel: the two are mixed as colours, and a point's
      // light spreads a little round it)
      float hh = (hole - ${$(be[0])}) / ${$(be[1]-be[0])};
      vec3 fire = ember(hh);
      colour = mix(fire, mix(colour, fire, 0.8 * spread), steel);
      h = mix(hh, h, steel);
    }
    // The picture dying: what does not glow goes first, all of it with the room's dark, and is the lit scene again
    // where it has gone; what glows goes after, by its heat, the hottest last, as embers do. No dark between, and
    // nothing laid over the picture. (By its heat all the way down, the lid's clay went after the counter's: for a
    // moment a charcoal lid stood in a lit room)
    float glows = clamp((h - 0.25) / 0.6, 0.0, 1.0);
    float alpha = uAlpha * clamp(1.0 - (uDies - 0.6 * glows) / ${$(Uy)}, 0.0, 1.0);
    gl_FragColor = vec4(colour, alpha);
  }
`,Xy=`
  uniform sampler2D uNoise;
  uniform float uTime;
  uniform float uHot;
  uniform float uAlpha;
  uniform float uWarm;
  uniform vec3 uRamp[8];
  varying vec2 vUv;
  varying vec3 vInfo;
  ${vy.density}
  ${Ay}
  void main() {
    float dens = steamDensity(vUv, vInfo, uTime);
    float T = vInfo.y < 0.5
      ? mix(${$(L.vapour)}, ${$(L.room+19)}, smoothstep(0.0, 0.85, vUv.y))
      : ${$(L.vapour-4)};
    float h = (T - ${$(be[0])}) / ${$(be[1]-be[0])};
    float a = min(1.0, dens * 1.4) * uHot * vInfo.z * uWarm * uAlpha;
    gl_FragColor = vec4(ember(h) * a, a);
  }
`,Zy=`
  void main() {
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,Qy=`
  uniform float uOver;
  void main() {
    gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0 - uOver);
  }
`,$y=`
  uniform vec3 uGround;
  void main() {
    gl_FragColor = vec4(uGround, 1.0);
  }
`,eb=`
  uniform vec3 uGround;
  uniform float uOver;
  void main() {
    gl_FragColor = vec4(linearToOutputTexel(vec4(uGround, 1.0)).rgb * uOver, uOver);
  }
`;async function tb(e,t,n,r,i,a){let o=new Bs(-1,1,1,-1,0,1),s=new wo(2,2),c=(e,t)=>{let n=new Po({vertexShader:Zy,fragmentShader:e,uniforms:{uGround:{value:t},uOver:{value:0}},transparent:!0,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1}),r=new Z(s,n);return r.frustumCulled=!1,{mesh:r,material:n,over:n.uniforms.uOver}},l=c(eb,new X),u=new qr;u.add(l.mesh);let d=n.bowl.material,f={uAlpha:{value:1},uWarm:{value:0},uReach:{value:0},uTeaY:{value:.0235},uDies:{value:0},uLidWarm:{value:0},uLidAt:{value:new J},uSieve:{value:null},uAxis:{value:new q},uRamp:{value:me.map(Ey)},uAo:{value:d.aoMap},uAlbedo:{value:d.map},...a.uniforms},p=(e,t)=>sh(new Po({vertexShader:Jy,fragmentShader:Yy,uniforms:{...f,uKind:{value:e},uPull:{value:t?.0012:0}},side:2,transparent:t,depthWrite:!t,toneMapped:!1})),m=new Po({vertexShader:vy.vertex,fragmentShader:Xy,uniforms:{...a.steam.uniforms,uAlpha:f.uAlpha,uWarm:f.uWarm,uRamp:f.uRamp},transparent:!0,blending:5,blendSrc:201,blendDst:201,depthWrite:!1,toneMapped:!1}),h=new ra({colorWrite:!1,depthWrite:!1}),g=[My,Ny,Py,Fy,Iy,Ly];n.lid.traverse(e=>{let t=e.material;e.name.startsWith(`lid_sieve`)&&t?.alphaMap&&(f.uSieve.value=t.alphaMap)});let _=g.map(e=>p(e,!1)),v=g.map(e=>p(e,!0)),y=new Set(a.meshes),b=Object.values(n),x=e=>{if(y.has(e))return Py;if(e.name.startsWith(`lid_sieve`))return Ly;for(let t=e;t;t=t.parent){if(t===n.lid)return Iy;if(t===n.bowl)return Ny;if(t===r)return My;if(b.includes(t))return Fy}return null},S=new Map,C=[],w=new J,T=(r,i)=>{let o=i?_:v,s=f.uDies.value,c=s>Gy;t.traverseVisible(e=>{let t=e;if(!t.isMesh)return;if(t===a.steam.mesh&&!c){S.set(t,t.material),t.material=m;return}let r=t.material,i=!y.has(t)&&(r.transparent||r.side===1||!r.colorWrite)?null:x(t);c&&i!==Iy&&i!==Ly&&i!==Ny&&(i=null),i===Ny&&s>qy&&(i=null),s>Ky&&t===n.lid?(S.set(t,t.material),t.material=h):i===null?(t.visible=!1,C.push(t)):(S.set(t,t.material),t.material=o[i])});let l=e.shadowMap.needsUpdate;e.shadowMap.needsUpdate=!1;let u=t.background;t.background=null,e.render(t,r),t.background=u,e.shadowMap.needsUpdate=l;for(let[e,t]of S)e.material=t;S.clear();for(let e of C)e.visible=!0;C.length=0},E=new qr,D=c(Qy,Dy);Object.assign(D.material,{blending:5,blendSrc:200,blendDst:201,blendSrcAlpha:201,blendDstAlpha:200}),D.mesh.renderOrder=-2,E.add(D.mesh);let O=c($y,Dy);Object.assign(O.material,{blending:5,blendSrc:207,blendDst:206,blendSrcAlpha:200,blendDstAlpha:201}),O.mesh.renderOrder=0,E.add(O.mesh);let k=Rh(),A=xh(i),j={glass:{value:0},xray:{value:0},laser:{value:0}},M=Vh(Oy,ky,j,k),N=new ra({colorWrite:!1}),P=Hh(k),ee=Object.assign(Hh(k),{side:2}),te=Hh(k);await we();let F=tv(Oy,ky,k,Dy);E.add(F.floor);let ne=rh(e),ie=e=>(e.layers.enable(3),e),ae=0,oe=[],I=(e,t)=>(e.matrixAutoUpdate=!1,e.frustumCulled=!1,E.add(e),oe.push([t,e]),e),se=[],ce=[],le=new Set;n.spoon.traverse(e=>le.add(e));let ue=new Y,L=new Y;for(let e of yg)n[e].traverse(t=>{let r=t;if(!r.isMesh||!r.geometry?.attributes.normal||y.has(r))return;let i=r.material;i.transparent||i.side===1||(r===n[e]||r.name)&&(ce.push(I(new Z(r.geometry,i.side===2?ee:P),r)),/tines|thread|sieve/.test(r.name)||(se.push(I(new Z(r.geometry,N),r)),ie(I(new Z(r.geometry,M),r)).renderOrder=1))});let de=r;ce.push(I(new Z(de.geometry,te),de));for(let e of ce)e.renderOrder=-1;ie(I(new Z(de.geometry,F.space),de)).renderOrder=.5,await we(),ie(I(F.flecks(n.bowl.geometry,3500),n.bowl)),await we(),ie(I(F.flecks(n.lid.geometry,3500),n.lid)),ie(F.floor),await we();let R=yg.map(e=>({of:n[e],lines:zh(A[e],Oy,k)})),fe=zh(A.plate,ky,k),pe=zh(A.marks,Oy,k),he=zh(A.lift,ky,k),ge={value:.6},_e={value:0};await we();let ve=zh(F.lattice,Oy,k,1,{mist:1.3,dof:3.4,focus:ge,trail:.25,erase:_e});R.push({of:n.lid,lines:fe},{of:n.lid,lines:pe},{of:n.lid,lines:he},{of:n.bowl,lines:ve});for(let e of R)e.lines.meshes.forEach((t,n,r)=>n===r.length-1?ie(I(t,e.of)):I(t,e.of));let ye=Bh(i.lid.plate[2][1]+2e-4,Oy,k);ie(I(ye.mesh,n.lid));let z=new q(1,1),be=new ci,xe=new ci,B=new J,Ce=e=>{for(let t=e;t;t=t.parent)if(!t.visible)return!1;return!0},V={thermal:0,wire:0,veil:0},H=null,Te=!1,Ee=new uc,De=new q,Oe=new Y,ke=new J,U=new J,Ae=new J,je=(e,t,n)=>(Ee.setFromCamera(De.set(t,n),e),ke.copy(Ee.ray.origin).applyMatrix4(Oe),U.copy(Ee.ray.direction).transformDirection(Oe),U.y<0&&(Ae.copy(ke).addScaledVector(U,-ke.y/U.y),Ae.z>=f_.wall+f_.round)?Ae.applyMatrix4(de.matrixWorld):U.z>=0?null:(Ae.copy(ke).addScaledVector(U,(f_.wall-ke.z)/U.z),Ae.y=Math.max(Ae.y,f_.round),Ae.applyMatrix4(de.matrixWorld))),Me=[-1,-.5,0,.5,1].flatMap(e=>[[e,-1],[e,1],[-1,e],[1,e]]),Ne=.07,Pe=(e,t)=>{if(!be.isEmpty()&&_h(Math.max(...[be.min.x,be.max.x].flatMap(e=>[be.min.z,be.max.z].map(t=>Math.hypot(e-w.x,t-w.z)))),be.max.y-w.y)+Ne>t)return!1;Oe.copy(de.matrixWorld).invert();for(let[n,r]of Me){let i=je(e,n,r);if(!i||_h(Math.hypot(i.x-w.x,i.z-w.z),i.y-w.y)+Ne>t)return!1}return!0};return{covers:e=>Se.whole(e.thermal)||e.wire>0&&Te||e.veil>=.999,glow(){H&&V.wire>0&&ae>0&&(k.uGlowPass.value=1,M.side=0,ne.make(E,H),M.side=2,k.uGlowPass.value=0)},draw(){if(!H)return;let t=e.autoClear;e.autoClear=!1,V.thermal>0&&T(H,Se.whole(V.thermal)),V.wire>0&&(e.render(E,H),ae>0&&ne.lay(ae)),V.veil>0&&e.render(u,o),e.autoClear=t},setSize(e,t){z.set(Math.max(1,e),Math.max(1,t)),ne.setSize(z.x,z.y)},update(t,r){if(V={thermal:r.thermal,wire:r.wire,veil:r.veil},H=r.thermal>0||r.wire>0||r.veil>0?t:null,l.over.value=r.veil,l.material.uniforms.uGround.value.copy(r.veilColor),r.thermal>0&&(f.uAlpha.value=Se.dusk(r.thermal),f.uWarm.value=Se.tea(r.thermal),f.uReach.value=Se.reach(r.thermal),f.uDies.value=Se.dies(r.thermal),f.uLidWarm.value=Se.lid(r.thermal),n.lid.updateWorldMatrix(!0,!1),f.uLidAt.value.setFromMatrixPosition(n.lid.matrixWorld),n.bowl.updateWorldMatrix(!0,!1),w.setFromMatrixPosition(n.bowl.matrixWorld),f.uAxis.value.set(w.x,w.z),f.uTeaY.value=w.y+.0235),Th.uScan.value=-1e3,Th.uPrint.value.w=0,r.wire>0){let i=r.cross>=0,a=i?1:r.wire,o=re.scan(a);j.glass.value=1,j.xray.value=i?0:re.xray(a),j.laser.value=i?0:re.laser(a);let s=e.getPixelRatio();k.uRes.value.copy(z),k.uCore.value=Math.max(.6,.5*s),k.uRadius.value=3.5*s,k.uScan.value=o,k.uHead.value=1-Vn.smoothstep(a,.94,1),ye.lit.value=r.holes,pe.gain.value=he.gain.value=r.marks?re.marks(a):0,be.makeEmpty(),r.spoonAt&&(n.spoon.updateWorldMatrix(!0,!1),ue.copy(n.spoon.matrixWorld).invert());for(let[e,t]of oe){if(t.visible=e===de||Ce(e),!t.visible)continue;e.updateWorldMatrix(!0,!1);let n=r.spoonAt&&le.has(e)&&!ce.includes(t)?L.multiplyMatrices(r.spoonAt,ue).multiply(e.matrixWorld):e.matrixWorld;t.matrix.copy(n),t.matrixWorld.copy(n)}for(let e of[`bowl`,`lid`])Ce(n[e])&&(n[e].geometry.boundingBox||n[e].geometry.computeBoundingBox(),be.union(xe.copy(n[e].geometry.boundingBox).applyMatrix4(n[e].matrixWorld)));let c=be.isEmpty()?1:be.getCenter(B).distanceTo(t.position);k.uFog.value.set(c-.05,c+.09),n.bowl.updateWorldMatrix(!0,!1),w.setFromMatrixPosition(n.bowl.matrixWorld),k.uFloor.value=w.y,k.uAxis.value.set(w.x,w.z),i?(k.uPrint.value.set(Mf(r.cross),0,0,1),k.uCross.value.set(0,z.x/z.y,Nf(r.cross),1),k.uCrossVP.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)):k.uPrint.value.w=0,F.update({axis:w,laser:j.laser.value,shed:j.xray.value,ratio:s}),ae=i?0:.5*j.xray.value,_e.value=re.erase(a),ge.value=c,Te=!i&&(jy(a)||Pe(t,o)),D.over.value=+!!Te,Th.uScan.value=Te||i?-1e3:o,Th.uAxis.value.copy(k.uAxis.value),Th.uFloor.value=k.uFloor.value,Th.uPrint.value.copy(k.uPrint.value),Th.uCross.value.copy(k.uCross.value),Th.uCrossVP.value.copy(k.uCrossVP.value);for(let e of se)e.visible&&=Te;for(let e of ce)e.visible&&=!Te}},dispose(){for(let e of[..._,...v,m,h])e.dispose();for(let e of R)e.lines.dispose();ye.dispose(),M.dispose(),N.dispose(),s.dispose(),l.material.dispose(),O.material.dispose(),D.material.dispose();for(let e of[P,ee,te])e.dispose();F.dispose(),ne.dispose()}}}var nb=1.2,rb=9.81,ib={gsm:.17},ab={A:1.4,B:1,CT:1.2,CR:Math.PI,mu1:.2,mu2:.08,roll:.4,drag:.8,lift:1.8,munk:.25},ob={press:15e5,give:2500,grip:.45},sb=18e-6,cb={cushion:4,gap:.0012,lifts:.35},lb=new J,ub=new J,db=new J,fb=new J,pb=new J,mb=new J,hb=new J,gb=new J,_b=new J,vb=new J,yb=new J,bb=new J,xb=new Hn,Sb=new Hn,Cb=(e,t,n)=>n.set(0,0,0),wb=new J,Tb=e=>{let t=[];for(let n of[-1,0,1])for(let r of[-1,0,1])t.push(new J(n*e.w/3,0,r*e.h/3));return t},Eb=e=>{let t=[];for(let n of[-1,0,1])for(let r of[-1,0,1])(n||r)&&t.push(new J(n*e.w/2,0,r*e.h/2));return t},Db=120;function*Ob(e,t,n,r=Cb,i=null){let a=ib.gsm*e.w*e.h,o=e.w*e.h,s=nb*Math.PI*o*Math.sqrt(o)/4,c=new J(a,a+s,a),l=new J(a*e.h*e.h/12+nb*Math.PI*e.h**4*e.w/128,a*(e.w*e.w+e.h*e.h)/12,a*e.w*e.w/12+nb*Math.PI*e.w**4*e.h/128),u=Eb(e),d=Tb(e),f=Math.sqrt(o)/2,p=1/2e3,m=Math.round(n/p),h=Math.round(1/Db/p),g=new Float32Array((Math.floor(m/h)+1)*7),_=0,v=()=>{g.set([t.p.x,t.p.y,t.p.z,t.q.x,t.q.y,t.q.z,t.q.w],_*7),_++};v();for(let n=1;n<=m;n++){n%400==0&&(yield);let m=n*p;Sb.copy(t.q).invert(),r(t.p,m,vb),lb.copy(t.v).sub(vb).applyQuaternion(Sb);let g=lb.y;mb.set(lb.x,0,lb.z);let _=mb.length();_>1e-6?mb.divideScalar(_):mb.set(1,0,0);let y=Math.hypot(_,g),b=Math.min(e.w/Math.max(1e-6,Math.abs(mb.x)),e.h/Math.max(1e-6,Math.abs(mb.z))),x=o/b;hb.set(-mb.z,0,mb.x);let S=t.w.dot(hb);if(ub.set(0,0,0),db.set(0,0,0),y>1e-6){let e=nb*b*x*(ab.A-ab.B*(_*_-g*g)/(y*y))*y*ab.drag;ub.addScaledVector(mb,-e*_),ub.y-=e*g;let t=-ab.CT*b*(_*g/y)+ab.CR*b*b*S/2;ub.add(_b.crossVectors(hb,lb).multiplyScalar(nb*x*t*ab.lift))}if(db.addScaledVector(hb,-1.2*x*b**3*(ab.mu1*.05+ab.mu2*b*Math.abs(S))*S),gb.copy(t.w).addScaledVector(hb,-S),db.addScaledVector(gb,-ab.roll*nb*o*b*b*(.05+b*gb.length())),ub.add(_b.set(0,-a*rb,0).applyQuaternion(Sb)),cb.cushion>0&&t.p.y<.2){let e=_b.set(0,1,0).applyQuaternion(t.q).y**2;for(let n of d){gb.copy(n).applyQuaternion(t.q);let r=Math.max(cb.gap,t.p.y+gb.y);if(r>.12)continue;yb.copy(t.w).applyQuaternion(t.q).cross(gb).add(t.v);let i=-yb.y,c=i*f/(2*r),l=.5*nb*c*Math.abs(c)+3*sb*f*f*i/(2*r**3);i<0&&(l*=cb.lifts);let u=.5*(a+s)/d.length*(Math.abs(i)/p),m=Math.sign(l)*Math.min(Math.abs(l)*(o/d.length)*e*cb.cushion,u);bb.set(0,m,0),_b.crossVectors(gb,bb).applyQuaternion(Sb),db.add(_b),ub.add(_b.copy(bb).applyQuaternion(Sb))}}for(let e of u){gb.copy(e).applyQuaternion(t.q);let n=t.p.y+gb.y;if(n>=0)continue;yb.copy(t.w).applyQuaternion(t.q).cross(gb).add(t.v);let r=Math.max(0,a*(ob.press*-n-ob.give*yb.y))/u.length;_b.set(yb.x,0,yb.z);let i=_b.length();bb.set(0,r,0),i>1e-6&&bb.addScaledVector(_b,-ob.grip*r*Math.min(1,i/.01)/i),_b.crossVectors(gb,bb).applyQuaternion(Sb),db.add(_b),ub.add(_b.copy(bb).applyQuaternion(Sb))}if(i)for(let e of[...u,wb]){gb.copy(e).applyQuaternion(t.q);let n=t.p.y+gb.y,r=t.p.x+gb.x,o=t.p.z+gb.z,s=Math.hypot(r,o);if(n>i.h||s>=i.r||s<1e-6)continue;yb.copy(t.w).applyQuaternion(t.q).cross(gb).add(t.v);let c=(yb.x*r+yb.z*o)/s,l=Math.max(0,a*(ob.press*(i.r-s)-ob.give*c))/(u.length+1);bb.set(r/s*l,0,o/s*l),_b.crossVectors(gb,bb).applyQuaternion(Sb),db.add(_b),ub.add(_b.copy(bb).applyQuaternion(Sb))}fb.set(lb.x*c.x,lb.y*c.y,lb.z*c.z),pb.set(t.w.x*l.x,t.w.y*l.y,t.w.z*l.z),ub.sub(_b.crossVectors(t.w,fb)),db.sub(_b.crossVectors(t.w,pb)).addScaledVector(_b.crossVectors(lb,fb),-ab.munk),lb.set(lb.x+ub.x/c.x*p,lb.y+ub.y/c.y*p,lb.z+ub.z/c.z*p),t.w.set(t.w.x+db.x/l.x*p,t.w.y+db.y/l.y*p,t.w.z+db.z/l.z*p),t.v.copy(lb).applyQuaternion(t.q).add(vb),t.p.addScaledVector(t.v,p);let C=t.w.length();C>1e-9&&(xb.setFromAxisAngle(gb.copy(t.w).divideScalar(C),C*p),t.q.multiply(xb).normalize()),n%h===0&&v()}return{rate:Db,data:g,n:_}}function kb(e,t,n){let r=Math.max(0,Math.min(e.n-1,t*e.rate)),i=Math.min(e.n-2,Math.floor(r)),a=r-i,o=e.data,s=i*7;return n.p.set(o[s]+(o[s+7]-o[s])*a,o[s+1]+(o[s+8]-o[s+1])*a,o[s+2]+(o[s+9]-o[s+2])*a),n.q.set(o[s+3],o[s+4],o[s+5],o[s+6]),xb.set(o[s+10],o[s+11],o[s+12],o[s+13]),n.q.slerp(xb,a),n}function Ab(e,t,n,r){let i=new Hn().setFromAxisAngle(new J(0,1,0),n),a=new J,o=new Hn,s=e.data;for(let n=0;n<e.n;n++){let e=n*7;a.set(s[e]-t.x,s[e+1],s[e+2]-t.z).applyQuaternion(i),o.set(s[e+3],s[e+4],s[e+5],s[e+6]).premultiply(i),s.set([a.x+t.x+r.x,a.y,a.z+t.z+r.z,o.x,o.y,o.z,o.w],e)}return e}var jb=e=>{let t=new J(1,0,0).applyQuaternion(e);return Math.atan2(-t.z,t.x)};function Mb(e){let t=e>>>0||1;return()=>(t^=t<<13,t^=t>>>17,t^=t<<5,(t>>>0)/4294967296)}var Nb=.22,Pb=.0025,Fb=.0016,Ib={"kinari-whisking":1024/785,"ame-windowsill":1024/925,"sumi-desk":1024/785,"sumi-window":1024/785,"ame-breakfast":785/1024},Lb={desk:[[`sumi-desk`,-33,-24,-10],[`kinari-whisking`,-28,6.5,1],[`ame-breakfast`,37,-16,4],[`sumi-window`,-8.3,29.5,-3],[`ame-windowsill`,24,17,-12]],phone:[[`sumi-desk`,-10,-34,-8],[`ame-breakfast`,13.5,-27,6],[`kinari-whisking`,-12,20,3],[`ame-windowsill`,11.5,38.5,-8],[`sumi-window`,-6,58,-3]]},Rb={desk:{target:[0,.02,.05],el:45,dist:1.38,lens:45,shift:.004},phone:{target:[0,0,.12],el:58,dist:1.22,lens:85,shift:0}},zb=812/375,Bb=Rb.desk.target,Vb=(e,t,n)=>{let r=Rb[e?`phone`:`desk`],i=ty(new J(...t),0,r.el,n,r.lens,[0,r.shift]);return e?{...i,k:i.k*zb,fit:`VERTICAL`}:i};function Hb(e){let t=Rb[e?`phone`:`desk`];return Vb(e,t.target,t.dist)}var Ub={back:.08,far:1.05};function Wb(e){let t=Rb[e?`phone`:`desk`],n=[t.target[0],t.target[1],t.target[2]-Ub.back];return{cam:Vb(e,n,t.dist*Ub.far),at:n}}var Gb={dir:new J(.94,0,-.34).normalize(),up:.3,top:2.6,rise:1.1,front:2,to:.5},Kb=e=>{let t=Mb(e*977+5),n=e?Gb.top*(.86+.28*t()):Gb.top,r=e?Gb.up+(t()-.4)*.3:Gb.up,i=e?t()*2*Math.PI:0,a=e?t()*.14:0,o=Gb.dir.clone();return e&&o.applyAxisAngle(new J(0,1,0),(t()-.5)*1.1),(e,t,s)=>{let c=e.x*Gb.dir.x+e.z*Gb.dir.z,l=t-a-(Gb.to-c)/Gb.front;if(l<=0)return s.set(0,0,0);let u=Math.min(1,l/Gb.rise),d=n*u*u*(3-2*u)*(1+.22*Math.sin(6.1*t+9*e.z+4*e.x+i));return s.copy(o).setY(r).multiplyScalar(d)}},qb={r:.075,h:.19},Jb=3,Yb={low:.08,span:.02,tilt:.03,for:1.4,slide:.03,second:120,end:2,fall:.75},Xb={desk:[[0],[0],[9],[0],[0]],phone:[[0],[0],[0],[1],[0]]},Zb=.02,Qb={desk:{x:1.05,y:1.25},phone:{x:1.25,y:1.05}},$b={print:.006,post:.01,blown:.003},ex=40,tx=24,nx={k:.55,edge:.005,half:.09,widens:.8,most:.3},rx=(e,t)=>Promise.all(Object.keys(Ib).map(async n=>{let r=await Ym(e,ym(`tex/prints/${n}.webp`));return r.colorSpace=Jt,r.anisotropy=t,[n,r]})).then(e=>Object.fromEntries(e)),ix=e=>{let t=Ib[e];return t>=1?{w:Nb,h:Nb/t}:{w:Nb*t,h:Nb}};function ax(e){let{w:t,h:n}=ix(e),r=new wo(t,n,24,24),i=r.attributes.position;for(let e=0;e<i.count;e++){let r=t>=n?Math.abs(i.getX(e))/(t/2):Math.abs(i.getY(e))/(n/2);i.setZ(e,Pb*r**3)}return r.rotateX(-Math.PI/2),r.computeVertexNormals(),r}function ox(e){let t=Hb(e),n=e?375/812:1440/768,r=t.fit===`VERTICAL`?2*Math.atan(t.k):2*Math.atan(t.k/n),i=new Fs(Vn.radToDeg(r),n,.01,20);return i.position.copy(t.p),i.quaternion.copy(t.q),i.updateMatrixWorld(),i.updateProjectionMatrix(),i}var sx=6,cx=7,lx=new Float64Array(147),ux=new Hn,dx=new Hn,fx=new J,px=new J;function mx(e,t,n){n?(ux.copy(n.q).invert(),dx.copy(ux).multiply(e.q),fx.copy(e.p).sub(n.p).applyQuaternion(ux)):(dx.copy(e.q),fx.copy(e.p));let r=0;for(let e=0;e<cx;e++)for(let n=0;n<cx;n++)px.set((e/sx-.5)*t.w,0,(n/sx-.5)*t.h).applyQuaternion(dx).add(fx),lx[r++]=px.x,lx[r++]=px.y,lx[r++]=px.z}function hx(e,t,n){let r=lx[e+1],i=lx[t+1];if(r*i>=0)return!1;let a=r/(r-i);return Math.abs(lx[e]+(lx[t]-lx[e])*a)<n.w/2&&Math.abs(lx[e+2]+(lx[t+2]-lx[e+2])*a)<n.h/2}function gx(e,t){for(let n=0;n<cx;n++)for(let r=0;r<cx;r++){let i=(n*cx+r)*3;if(Math.abs(lx[i+1])<t&&Math.abs(lx[i])<e.w/2+t&&Math.abs(lx[i+2])<e.h/2+t||n<sx&&hx(i,i+21,e)||r<sx&&hx(i,i+3,e))return!0}return!1}function _x(e,t,n,r,i){return e.p.distanceTo(n.p)>(Math.hypot(t.w,t.h)+Math.hypot(r.w,r.h))/2+i?!1:(mx(e,t,n),gx(r,i)?!0:(mx(n,r,e),gx(t,i)))}function vx(e,t,n){if(e.p.y>qb.h+t.w+t.h||Math.hypot(e.p.x,e.p.z)>qb.r+t.w+t.h)return!1;mx(e,t,null);for(let e=0;e<lx.length;e+=3)if(lx[e+1]<qb.h+n&&Math.hypot(lx[e],lx[e+2])<qb.r+n)return!0;return!1}function*yx(e){let t=ox(e===`phone`),n=Lb[e],r=Xb[e],i=n.map(([e])=>ix(e)),a=n.map(([,e,t,n])=>({p:new J(e/100,.001,t/100),q:new Hn().setFromAxisAngle(new J(0,1,0),Vn.degToRad(n))})),o=Qb[e],s={p:new J,q:new Hn},c={p:new J,q:new Hn},l=new J,u=new J,d=new J,f=(e,n)=>{for(let r=0;r<4;r++)if(d.set(((r&1)-.5)*n.w,0,((r>>1)-.5)*n.h).applyQuaternion(e.q).add(e.p).project(t),Math.abs(d.x)<o.x&&Math.abs(d.y)<o.y&&d.z<1)return!0;return!1},p=[];for(let[o,[,m,h,g]]of n.entries()){let _=i[o],v=o+(e===`phone`?50:0),y=new J(m/100,0,h/100),b=Vn.degToRad(g),x=[...r[o]??[]];for(let e=0;x.length<ex;e++)x.includes(e)||x.push(e);let S=null;for(let[e,p]of x.entries()){e&&(yield);let m=Mb(v*131+p*7+1),h=2*Yb.tilt,g=new Hn().setFromEuler(new xr((m()-.5)*h,m()*Math.PI*2,(m()-.5)*h,`YXZ`)),x=yield*Ob(_,{p:new J(0,Yb.low+m()*Yb.span,0),q:g,v:new J,w:new J},Yb.for);if(kb(x,Yb.for,s),u.set(0,1,0).applyQuaternion(s.q).y<.98||(Ab(x,s.p,b-jb(s.q),y.clone().sub(s.p).setY(0)),kb(x,Yb.for,s),l.copy(s.p),kb(x,Yb.for-.15,s).p.distanceTo(l)>.001))continue;let C=kb(x,Yb.for,c).q.clone(),w=0,T=-1,E=-1,D=0,O=0;for(let e=0;e<x.n;e++){let n=e/x.rate;kb(x,n,s),s.p.distanceTo(t.position)<.45&&(w|=4),T<0&&f(s,_)&&(T=n);let r=1/0;for(let e=0;e<4;e++)r=Math.min(r,s.p.y+d.set(((e&1)-.5)*_.w,0,((e>>1)-.5)*_.h).applyQuaternion(s.q).y);r<.004&&E<0&&(E=n,D=Math.hypot(s.p.x-l.x,s.p.z-l.z)),(s.p.distanceTo(l)>3e-4||s.q.angleTo(C)>.002)&&(O=n+1/x.rate)}if(T<0||E<0)continue;D>Yb.slide&&(w|=1);for(let e=0;e<=O&&!(w&24);e+=1/240){kb(x,e,s),vx(s,_,$b.post)&&(w|=8);for(let e=0;e<n.length;e++)e!==o&&_x(s,_,a[e],i[e],$b.print)&&(w|=16)}let k={fall:x,wind:x,touches:E,rests:O,gone:Jb,fault:w};if((!S||w<S.fault)&&(S=k),!w||w===1&&r[o]?.includes(p))break}if(!S)throw Error(`photos: no flight lands the print ${n[o][0]}`);p.push(S),yield}for(let[e,t]of p.entries()){let n=i[e],r=null;for(let a=0;a<tx;a++){kb(t.fall,t.rests,s);let o=yield*Ob(n,{p:s.p.clone(),q:s.q.clone(),v:new J,w:new J},Jb,Kb(a),qb),l=Jb;for(let e=o.n-1;e>=0&&!f(kb(o,e/o.rate,s),n);e--)l=e/o.rate;let u=+(l>=Jb);for(let e=0;e<=l&&!(u&8);e+=1/480)vx(kb(o,e,s),n,$b.blown)&&(u|=8);for(let t=0;t<e&&!(u&16);t++){let e=p[t];for(let r=0;r<=Math.min(l,e.gone);r+=1/480)if(_x(kb(o,r,s),n,kb(e.wind,r,c),i[t],$b.print)){u|=16;break}}if((!r||u<r.fault)&&(r={wind:o,gone:l,fault:u}),!u)break}t.wind=r.wind,t.gone=r.gone,t.fault|=r.fault<<8,yield}return p}function bx(e,t){let n=new Map,r=new Map,i=new Lo({color:new X(15197921),roughness:.62,side:1});for(let e of Object.keys(Ib)){n.set(e,ax(e));let i=new Lo({map:t[e],roughness:.34,clearcoat:1,clearcoatRoughness:.08});r.set(e,i)}let a={};for(let t of[`desk`,`phone`]){let o=new zr;o.visible=!1;let s=Lb[t].map(([e])=>{let t=new Z(n.get(e),r.get(e)),a=new Z(n.get(e),i);return t.receiveShadow=a.receiveShadow=!0,t.matrixAutoUpdate=a.matrixAutoUpdate=!1,o.add(t,a),{sheet:ix(e),front:t,back:a,flight:null,shade:{at:new J,u:new J,v:new J,k:0,reach:0},shows:{flight:null,sun:new J,at:[],first:0},hand:{on:0,last:null,lift:0,push:new J,dir:new J(1,0,0)}}});e.add(o),a[t]={group:o,prints:s,flown:!1}}let o=(e,t)=>{let n=a[e];if(n.flown)return n;let r=t??V(yx(e));return n.prints.forEach((e,t)=>e.flight=r[t]),n.flown=!0,n},s=async(e,t)=>{let n=await t;a[e].flown||o(e,n)},c={p:new J,q:new Hn},l=new uc,u=new q,d=new Yi(new J(0,1,0),0),p=new J,m=new J,h=new Hn,g=new Hn,_=new J,v=new J,y=new J(1,1,1),b=null,x=[],S=new J,w=null,T=new Float64Array(32).fill(NaN),E=new J,D=new J,O=(e,t,n,r,i)=>{let a=e.flight,o=e.shows,s=o.flight!==a||!o.sun.equals(r);if(s){kb(a.fall,0,c);let t=Math.max(0,c.p.y),n=t<nx.most?nx.edge+nx.widens*t:0;E.set(e.sheet.w/2,0,0).applyQuaternion(c.q),D.set(0,0,e.sheet.h/2).applyQuaternion(c.q),R(c.p,E,D,r,n,o.at),o.flight=a,o.sun.copy(r)}if(s||i){if(!w){Lf();let e=If().image;w=ee(e.data,e.width)}let e=n.aspect,t=o.at,r=1/0;for(let i=0;i<t.length;i+=3)S.set(t[i],t[i+1],t[i+2]).project(n),r=Math.min(r,F((S.x+1)/2,(1-S.y)/2,e,w));o.first=r}let l=Math.max(0,j(o.first-P.soft-N.spare-Zb))*106,u=t-l;if(u<=0)return-1;let d=Math.max(4,106-Yb.end-l),f=a.touches*Yb.second,p=(a.rests-a.touches)*Yb.second;return f+p>d&&(f=Math.min(f,d*Yb.fall),p=d-f),u<f?u/f*a.touches:Math.min(a.rests,a.touches+(u-f)/p*(a.rests-a.touches))};return{update(e,t,n,r,i,s){let S=e-f(`photos`),w=t?`phone`:`desk`,E=S>0?o(w):null,D=(S-k.wind)/k.gust;x.length=0;for(let e of[`desk`,`phone`])a[e].group.visible=!!E&&e===w;if(!E){b=null;return}if(b!==w){for(let e of E.prints)Object.assign(e.hand,{on:0,lift:0,last:null}),e.hand.push.set(0,0,0);b=w}let A=i.matrixWorldInverse.elements,j=i.projectionMatrix.elements,M=!1;for(let e=0;e<16;e++)if(T[e]!==A[e]||T[16+e]!==j[e]){M=!0;break}if(M)for(let e=0;e<16;e++)T[e]=A[e],T[16+e]=j[e];let N=null;r&&(l.setFromCamera(u.set(r.x,-r.y),r.camera),N=l.ray.intersectPlane(d,p));for(let e of E.prints){let t=e.flight,r=O(e,S,i,s,M);if(e.front.visible=e.back.visible=D>0?D<t.gone:r>=0,!e.front.visible)continue;D>0?kb(t.wind,D,c):kb(t.fall,r,c);let a=1/0;for(let t=0;t<4;t++)a=Math.min(a,m.set(((t&1)-.5)*e.sheet.w,0,((t>>1)-.5)*e.sheet.h).applyQuaternion(c.q).y);c.p.y+a<0&&(c.p.y=-a);let o=D<=0&&r>=t.rests,l=e.hand;if(n>0){let t=!1;N&&o&&(h.copy(c.q).invert(),m.copy(N).sub(c.p).applyQuaternion(h),t=Math.abs(m.x)<e.sheet.w/2+.015&&Math.abs(m.z)<e.sheet.h/2+.015,t&&(_.copy(N).sub(c.p).setY(0),_.lengthSq()>1e-8&&l.dir.lerp(_.normalize(),C(n,.15)).normalize())),l.on+=(+!!t-l.on)*C(n,t?.22:.45);let r=t&&N&&l.last?m.copy(N).sub(l.last).divideScalar(n):m.set(0,0,0);l.last=N?(l.last??new J).copy(N):null,r.setY(0).multiplyScalar(.05).clampLength(0,.022),l.push.lerp(r.multiplyScalar(l.on),C(n,t?.35:.6)),l.lift+=(l.on*.07+Math.min(.06,l.push.length()*2)-l.lift)*C(n,.25)}if(l.lift>1e-4||l.push.lengthSq()>1e-10){let t=Math.abs(l.dir.x)*e.sheet.w+Math.abs(l.dir.z)*e.sheet.h;_.crossVectors(l.dir,new J(0,1,0)).normalize(),g.setFromAxisAngle(_,l.lift),v.copy(c.p).addScaledVector(l.dir,-t/2),c.p.sub(v).applyQuaternion(g).add(v).add(l.push),c.q.premultiply(g)}c.p.y+=Fb,e.front.matrix.compose(c.p,c.q,y),e.back.matrix.copy(e.front.matrix),e.front.matrixWorldNeedsUpdate=e.back.matrixWorldNeedsUpdate=!0;let u=e.shade;u.at.copy(c.p),u.u.set(e.sheet.w/2,0,0).applyQuaternion(c.q),u.v.set(0,0,e.sheet.h/2).applyQuaternion(c.q);let d=Math.max(0,c.p.y-Fb),f=Math.hypot(u.u.x,u.u.z)/(e.sheet.w/2),p=Math.hypot(u.v.x,u.v.z)/(e.sheet.h/2);u.k=d<nx.most?nx.k*f*p*(1-d/nx.most)/(1+(d/nx.half)**2):0,u.reach=nx.edge+nx.widens*d,x.push(u)}},sheets:()=>x,flyAhead:s,dispose(){for(let e of r.values())e.dispose();for(let e of n.values())e.dispose();for(let e of Object.values(t))e.dispose();i.dispose()}}}function xx(e){let t=new J,n=new Hn;return new Y().fromArray(e).decompose(t,n,new J),{p:t,q:n}}var Sx=(e,t=``)=>{let n={};for(let r of yg)n[r]=xx(e[t+r].m);return n},Cx=(e,t,n,r)=>({p:e.p.clone().add(new J(t,n,r)),q:e.q.clone()});function wx(e){let{p:t,q:n}=xx(e.m);return{p:t,q:n,k:e.sensor/2/e.lens,fit:e.fit,shift:e.shift.slice()}}var Tx=e=>new J(...e).normalize(),Ex=Vn.degToRad,Dx={c:[-.09,.135,0],w:.34,h:.3,cols:2,rows:1,bar:.016,rot:Ex(1.5),dist:1,angle:Ex(.45)},Ox={c:[0,.12,0],w:.46,h:.62,cols:3,rows:2,bar:.02,rot:Ex(2),dist:1.1,angle:Ex(.5)},kx=.375,Ax={env:4.5,key:.56},jx={},Mx=new Map([[`section>chashaku`,.5],[`chashaku>sift`,.5],[`usucha>glazes`,.5],[`laid>photos`,.5]]),Nx=new Set([`section>chashaku`,`usucha>glazes`]),Px=new Map,Fx=(e,t,n)=>Px.set(e,[t,n]);function*Ix(e,t){let n=Sx(e.hero.parts),r=Dv(t);yield;let i=yield*Wv(n,r,t.rest,t.lid.loop,Sx(e.w_whisk.parts).chasen.q);yield;let a=Yv(i,r);yield;let o=ay(i,r);yield,jx={...Zv(i),...a.moves,...o.moves},Bx.orbit=[0,a.stackMid,0];let s=wx(e.w_chasen.camera);s.p.x+=zv.x,s.p.z+=zv.z;let c=e=>({...Ax,wall:.6,...e}),l={sun:Tx(e.w_glazes.sun),window:{...Ox,c:[0,.14,0],w:.62,rows:1},wall:.5,env:kx*1.55,key:.72};return{closed:c({cam:wx(e.hero.camera),parts:n,sun:Tx(e.hero.sun),window:Dx,wall:.4,env:kx,key:1}),centre:c({cam:ty(new J(...Bx.centre),0,6,1.3,85,[0,0]),parts:a.centre,sun:Tx(e.hero.sun),window:Dx,wall:.4,env:kx,key:1}),orbit:c({cam:ty(new J(0,a.stackMid,0),0,7,a.stackHeight*5.7,85,[0,0]),parts:a.apart,sun:Tx(e.hero.sun),window:{...Dx,c:[-.09,a.stackMid,0],h:a.stackHeight+.2},wall:.4,env:kx*1.07,key:1}),chasen:c({cam:s,parts:a.chasen,sun:Tx(e.w_chasen.sun),window:{...Dx,c:[-.09+zv.x,.135,zv.z]},wall:.4,env:kx,key:1}),chawan:c({cam:ty(new J(...Bx.chawan),0,88,.62,85,[0,0]),view:ty(new J(...Hx.chawan),22,46,.76,85,[-.06,0]),parts:a.chawan,sun:Tx(e.w_usucha.sun)}),furui:c({cam:ty(new J(...Bx.furui),0,88,.64,85,[0,0]),view:ty(new J(...Hx.furui),24,30,1.38,85,[0,.025]),parts:a.furui,sun:Tx(e.w_sift.sun)}),section:c({cam:wx(e.w_inside.camera),parts:a.section,sun:Tx(e.w_inside.sun),wall:.9}),chashaku:c({cam:ty(new J(...Bx.chashaku),-8,16,.62,85,[0,.04]),parts:a.chashaku,sun:Tx(e.hero.sun),window:{...Dx,c:[-.026,.135,.056],w:.17,cols:1},wall:.4,env:kx,key:1}),sift:c({cam:ty(new J(0,.15,0),-16,36,1.9,85,[0,0]),parts:{...i.sift,lid:Cx(i.sift.lid,0,Xv,0),spoon:Cx(i.sift.spoon,0,Xv,0)},sun:Tx(e.w_sift.sun),window:{...Ox,angle:Ex(3)}}),water:c({cam:ty(new J(0,.04,0),-10,52,.97,85,[0,0]),parts:i.water,sun:Tx(e.w_water.sun)}),whisk:c({cam:ty(new J(0,.05,0),-12,46,1.02,85,[0,0]),parts:i.whisk,sun:Tx(e.w_whisk.sun)}),usucha:c({cam:ty(new J(0,.03,0),0,64,1.04,85,[0,0]),parts:i.usucha,sun:Tx(e.w_usucha.sun)}),photos:c({cam:Hb(!1),come:{...Wb(!1),over:106},parts:o.glazes,...l}),glazes:c({cam:ty(new J(...Bx.glazes),0,8,1.28,85,[0,0]),parts:o.glazes,...l}),laid:c({cam:ty(new J(...Bx.laid),0,Vx.el,Vx.dist,Vx.lens,[0,Vx.lower]),parts:o.laid,sun:Tx(e.w_glazes.sun),window:{...Ox,c:[Vx.x,.05,Vx.z],w:1.3,h:1.1,cols:1,rows:1,angle:Ex(2.5)},wall:.6,env:kx*1.9,key:.8})}}var Lx={centre:[1.35,[0,.0935+Gv,0]],orbit:[1.05,[0,.2,0]],chasen:[1.25,[.42,.081,0]],chawan:[1.6,[0,.03,0]],furui:[1.6,[0,.11,0]],section:[1.35,[0,.09,0]],chashaku:[1.5,[0,.01,.125]],sift:[1.45,[0,.15,0]],water:[1.5,[0,.04,0]],usucha:[1.5,[0,.03,0]],whisk:[1.45,[0,.05,0]],glazes:[1.05,[0,.12,0]],laid:[1.75,[.14,.02,-.1]]},Rx={chashaku:.1,sift:.05,water:.05,whisk:.05,usucha:.05};function zx(e,t){let n={};for(let r of Object.keys(t)){let i=t[r],a=(e,t,n=Lx[r][0])=>{let i={p:e.p.clone(),q:e.q.clone(),k:e.k,fit:`VERTICAL`,shift:[0,Rx[r]??0]},a=i.p.distanceTo(new J(...t)),o=new J(0,0,-1).applyQuaternion(i.q);return i.p.addScaledVector(o,-(n-1)*a),i},o=r===`closed`?wx(e.m_hero.camera):r===`photos`?Hb(!0):a(i.cam,Lx[r][1]);n[r]={...i,cam:o,view:i.view&&a(i.view,Hx[r],r===`furui`?1.05:1.45),come:i.come&&r===`photos`?{...Wb(!0),over:i.come.over}:i.come}}return n.furui={...n.furui,parts:{...n.furui.parts,spoon:n.chawan.parts.spoon}},n}var Bx={closed:[0,.0935,0],centre:[0,.0935+Gv,0],orbit:[0,.2,0],chasen:[.42,.081,0],chawan:[0,.03,0],furui:[0,.11,0],section:[0,.09,0],chashaku:[0,.01,.125],sift:[0,.15,0],water:[0,.04,0],whisk:[0,.05,0],usucha:[0,.03,0],photos:Bb,glazes:[0,.098,0],laid:[.14,.02,-.1]},Vx={x:.14,z:-.1,el:50,dist:1.85,lens:90.695,lower:.072},Hx={chawan:[0,.035,0],furui:[0,.095,0]},Ux=new J(0,1,0),Wx=new Y,Gx=(e,t,n)=>n.setFromRotationMatrix(Wx.lookAt(e,t,Ux));function Kx(e,n){let r=new J(0,0,-1).applyQuaternion(e.q),i=Math.max(.05,new J(...n).sub(e.p).dot(r));e.T=e.p.clone().addScaledVector(r,i),e.d=i,e.u=e.p.clone().sub(e.T).normalize(),e.az=Math.atan2(e.u.x,e.u.z),e.el=Math.asin(t(e.u.y,-1,1)),e.r=Gx(e.p,e.T,new Hn).invert().multiply(e.q)}function qx(e,t,n){return e[t].extra=n.map(e=>({...e,cam:{...e.cam}})),e}function Jx(e){for(let t of Object.keys(e)){Kx(e[t].cam,Bx[t]),e[t].view&&Kx(e[t].view,Hx[t]),e[t].come&&Kx(e[t].come.cam,e[t].come.at);for(let n of e[t].extra??[])Kx(n.cam,n.at)}return Yx.set(e,$x(e)),e}var Yx=new WeakMap,Xx={section:.3,photos:.3,glazes:0,laid:0};function Zx(e,t){let r=n.view,i=r.findIndex(([n,r])=>n>=e&&n<t&&r===1);if(i<1)return null;let a=i;for(;r[a+1]?.[1]===1;)a++;return{goes:r[i-1][0],full:r[i][0],until:r[a][0]}}var Qx=(e,t)=>e.u.angleTo(t.u)+Math.abs(Math.log(t.d/e.d))+e.T.distanceTo(t.T)/Math.sqrt(e.d*t.d)+Math.abs(Math.log(t.k/e.k))+Math.hypot(t.shift[0]-e.shift[0],t.shift[1]-e.shift[1]);function $x(e){let t=[],n=E[0][1];E.forEach(([r,i,a],o)=>{let s=E[o+1],c=i+a,l=s?s[1]-c:0,[u,d]=s&&ey[`${r}>${s[0]}`]||[0,1],f=c+u*l,p=e[r].view&&Zx(i,s?s[1]:1/0);if(p)t.push({cam:e[r].cam,arrive:n,leave:p.goes,name:r}),t.push({cam:e[r].view,arrive:p.full,leave:p.until,name:`${r} view`});else{let i=e[r].come;i&&(t.push({cam:i.cam,arrive:n,leave:n,name:`${r} come`}),n+=i.over),t.push({cam:e[r].cam,arrive:n,leave:Math.max(n,f),name:r,steady:Xx[r],even:!!e[r].extra?.length})}for(let n of e[r].extra??[])t.push({cam:n.cam,arrive:n.arrive,leave:n.leave,name:n.name,even:!0});n=c+d*l});for(let e of t)e.arrive=x(e.arrive),e.leave=x(e.leave);let r=t.slice(0,-1).map((e,n)=>Qx(e.cam,t[n+1].cam)),i=t.slice(0,-1).map((e,n)=>e.even?nS(e.cam,t[n+1].cam):null);return{frames:t,legs:Rd(t,r),long:r,spread:i}}var eS=48,tS=new J;function nS(e,t){let n=.14*Math.abs(Math.log(t.d*t.k/(e.d*e.k))),r=t.T.clone().sub(e.T),i=[0];for(let a=0;a<eS;a++){let o=(a+.5)/eS,s=e.az+lS(e.az,t.az)*o,c=S(e.el,t.el,o);tS.set(Math.sin(s)*Math.cos(c),Math.sin(c),Math.cos(s)*Math.cos(c));let l=r.dot(tS),u=Math.sqrt(Math.max(0,r.lengthSq()-l*l)),d=Math.exp(S(Math.log(e.d),Math.log(t.d),o));i.push(i[a]+u/(2*d*S(e.k,t.k,o))+n)}return i}function rS(e,t){if(!e||t<=0||t>=1)return t;let n=t*e[eS],r=1;for(;r<eS&&e[r]<n;)r++;return(r-1+(n-e[r-1])/(e[r]-e[r-1]||1))/eS}function iS(e,t,n){let{frames:r,legs:i}=Yx.get(e),a=r.findIndex(e=>e.name===`laid`);if(a<0||!i[a])return!1;let o=m(t,(r[a].arrive-x(l(`laid`)))/(100/g()));if(o<=0)return!1;uS(y(zd(i[a],o)),e,n);let s=r[a].cam;return n.d=n.d*n.k/s.k,n.k=s.k,n.T.copy(s.T),n.p.copy(n.T).addScaledVector(s.u,n.d),Gx(n.p,n.T,n.q).multiply(s.r),n.shift=[...s.shift],n.fit=s.fit,!0}var aS=new J,oS=new Hn,sS=new Hn,cS=new Hn,lS=(e,t)=>{let n=(t-e)%(2*Math.PI);return n>Math.PI?n-2*Math.PI:n<-Math.PI?n+2*Math.PI:n};function uS(e,n,r){let{frames:i,legs:a,spread:o}=Yx.get(n),s=x(e),c=Wd(i,s,a),l=i[c].cam,u=c>0?rS(o[c-1],Bd(a[c-1],s)):1,d=c<a.length?rS(o[c],Bd(a[c],s)):0,f=Math.log(l.d),p=l.az,m=l.el,h=l.k,g=l.shift[0],_=l.shift[1];if(r.T.copy(l.T),oS.copy(l.r),u<1){let e=i[c-1].cam;r.T.lerpVectors(e.T,l.T,u),f=S(Math.log(e.d),f,u),p=e.az+lS(e.az,l.az)*u,m=S(e.el,l.el,u),oS.slerpQuaternions(e.r,l.r,u),h=S(e.k,h,u),g=S(e.shift[0],g,u),_=S(e.shift[1],_,u)}if(d>0){let e=i[c+1].cam;r.T.addScaledVector(e.T,d).addScaledVector(l.T,-d),f+=(Math.log(e.d)-Math.log(l.d))*d,p+=lS(l.az,e.az)*d,m+=(e.el-l.el)*d,oS.multiply(sS.copy(l.r).invert().multiply(cS.slerpQuaternions(l.r,e.r,d))),h+=(e.k-l.k)*d,g+=(e.shift[0]-l.shift[0])*d,_+=(e.shift[1]-l.shift[1])*d}m=t(m,-dS,dS),r.d=Math.exp(f),aS.set(Math.sin(p)*Math.cos(m),Math.sin(m),Math.cos(p)*Math.cos(m)),r.p.copy(r.T).addScaledVector(aS,r.d),Gx(r.p,r.T,r.q).multiply(oS),r.k=h,r.fit=c<a.length&&s>a[c].leave?i[c+1].cam.fit:l.fit,r.shift=[g,_]}var dS=89*Math.PI/180,fS=210;function pS(e,n){let{frames:r,legs:i}=Yx.get(n),a=x(e);return{round:lS(r[0].cam.az,r[1].cam.az),done:Bd(i[0],a),through:t(a/x(fS))}}var mS=()=>({cam:{p:new J,q:new Hn,T:new J,d:1,k:.2,fit:`HORIZONTAL`,shift:[0,0]},sun:new J,window:{...Dx,c:new J,bars:1},glint:{...Dx,c:new J,bars:1},openK:0,wall:.4,env:Ax.env,key:1,index:0}),hS=new J,gS=new Hn,_S=new J,vS=new J,yS=new J;function bS(e,t,n,r){return gS.slerpQuaternions(e.q,t.q,n),r?(_S.copy(r).applyQuaternion(e.q).add(e.p),vS.copy(r).applyQuaternion(t.q).add(t.p),hS.lerpVectors(_S,vS,n).sub(yS.copy(r).applyQuaternion(gS))):hS.lerpVectors(e.p,t.p,n),[hS,gS]}function xS(e,n,i,a,o){let{a:s,b:c,t:l,index:u,i:f}=d(e),p=n[s],m=n[c],h=`${s}>${c}`,[,g,_]=E[f],v=E[f+1],y=v&&s!==c?t((e-g-_)/(v[1]-g-_)):0,b=jx[h];if(s===c){for(let e of yg)a[e].position.copy(p.parts[e].p),a[e].quaternion.copy(p.parts[e].q);s===`sift`&&a.spoon.position.add($v(t(e-g,0,_)))}else if(b)for(let e of yg){let t=b[e],n={p:a[e].position,q:a[e].quaternion};if(t?.swap!==void 0){let r=y<t.swap?p:m;n.p.copy(r.parts[e].p),n.q.copy(r.parts[e].q)}else if(t?.carries?.length){let e=t.carries.find(e=>y<=e.w[1])??t.carries[t.carries.length-1];if(y<e.w[0]&&e!==t.carries[0]){let r=t.carries[t.carries.indexOf(e)-1];_v(r,r.w[1],n.p,n.q)}else _v(e,y,n.p,n.q)}else n.p.copy(p.parts[e].p),n.q.copy(p.parts[e].q)}else if(Mx.has(h)){let e=y<Mx.get(h)?p:m;for(let t of yg)a[t].position.copy(e.parts[t].p),a[t].quaternion.copy(e.parts[t].q)}else{let e=r(t(l));for(let t of yg){let[n,r]=bS(p.parts[t],m.parts[t],e,o[t]);a[t].position.copy(n),a[t].quaternion.copy(r)}}uS(e,n,i.cam);let x=Px.get(h),C=x?r(t((y-x[0])/(x[1]-x[0]))):Nx.has(h)?y<Mx.get(h)?0:1:l;i.sun.lerpVectors(p.sun,m.sun,C).normalize(),SS(i.window,p.window??m.window??Dx,m.window??p.window??Dx,C),SS(i.glint,p.window??Dx,m.window??Dx,C),i.openK=S(+!p.window,+!m.window,C),i.wall=S(p.wall,m.wall,C),i.env=S(p.env,m.env,C),i.key=S(p.key,m.key,C),i.index=u}function SS(e,t,n,i){e.c.set(S(t.c[0],n.c[0],i),S(t.c[1],n.c[1],i),S(t.c[2],n.c[2],i));for(let r of[`w`,`h`,`bar`,`rot`,`dist`,`angle`])e[r]=S(t[r],n[r],i);let a=i<.5?t:n;e.cols=a.cols,e.rows=a.rows,e.bars=t.cols===n.cols&&t.rows===n.rows?1:r(Math.abs(1-2*i))}var CS=1440/768;function wS(e,t,n,r,i=CS){e.position.copy(t.p),e.quaternion.copy(t.q),n&&e.position.add(n);let a=Math.min(r,i),o=t.fit===`VERTICAL`?2*Math.atan(t.k):2*Math.atan(t.k/a);e.fov=Vn.radToDeg(o),e.aspect=r,e.updateProjectionMatrix();let s=t.fit===`VERTICAL`?2*t.shift[0]/r:2*t.shift[0]*a/r,c=t.fit===`VERTICAL`?2*t.shift[1]:2*t.shift[1]*a;e.projectionMatrix.elements[8]+=s,e.projectionMatrix.elements[9]+=c,e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),e.updateMatrixWorld()}var TS=1400,ES=`
  attribute vec4 seed;
  uniform float uTime;
  uniform float uAmount;
  uniform float uTop;
  uniform float uFloor;
  uniform float uPx;
  varying float vTone;
  void main() {
    // each grain falls at its own pace from the sieve to the bowl and starts again; the dust drifts, the clumps do not
    float span = max(uTop - uFloor, 0.001);
    float fall = fract(seed.z + uTime * mix(0.05, 0.16, seed.w) / span);
    // (sifted, it is dust: half the size, in a narrower fall)
    float size = mix(0.0005, 0.0034, pow(seed.w, 3.0)) * 0.5;
    float narrow = mix(1.0, 0.55, fall);
    float a = seed.x * 6.2831853 + sin(uTime * 0.6 + seed.z * 40.0) * 0.4 * (1.0 - seed.w);
    float r = sqrt(seed.y) * ${.026.toFixed(3)} * narrow * 0.72;
    vec3 p = vec3(cos(a) * r, uTop - fall * span, sin(a) * r);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    // coming and going: the stream thins from its bigger grains down, and each grain fades in under the sieve
    float on = step(seed.y * 0.999, uAmount) * smoothstep(0.0, 0.04, fall) * (1.0 - smoothstep(0.93, 1.0, fall));
    gl_PointSize = max(size * uPx / -mv.z, 1.0) * on;
    vTone = 0.8 + 0.4 * seed.x;
  }
`,DS=`
  uniform vec3 uColor;
  uniform vec3 uLight;
  varying float vTone;
  void main() {
    vec2 q = gl_PointCoord * 2.0 - 1.0;
    float d = dot(q, q);
    if (d > 1.0) discard;
    // a ball lit from the window's side, the room's light on the rest of it
    vec3 n = vec3(q.x, -q.y, sqrt(1.0 - d));
    float lit = 0.42 + 0.9 * max(dot(n, uLight), 0.0);
    gl_FragColor = vec4(uColor * vTone * lit, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function OS(e){let t=new Float32Array(TS*4);for(let e=0;e<TS*4;e++)t[e]=Math.random();let n=new Vi;n.setAttribute(`position`,new Ei(new Float32Array(TS*3),3)),n.setAttribute(`seed`,new Ei(t,4));let r=new Po({vertexShader:ES,fragmentShader:DS,uniforms:{uTime:{value:0},uAmount:{value:0},uTop:{value:1},uFloor:{value:0},uPx:{value:1},uColor:{value:dy.clone().multiplyScalar(1.25)},uLight:{value:new J(0,1,0)}}}),i=new po(n,r);i.frustumCulled=!1,i.visible=!1,e.add(i);let a=new J;return{update(e,t,n,o,s,c,l){if(i.visible=e>.002&&t-n>.05,!i.visible)return;let u=r.uniforms;u.uTime.value=o,u.uAmount.value=e,u.uTop.value=t,u.uFloor.value=n,u.uPx.value=l*c.projectionMatrix.elements[5]*.5,u.uLight.value.copy(a.copy(s).negate().transformDirection(c.matrixWorldInverse))},dispose(){n.dispose(),r.dispose()}}}var kS=`uniform highp isampler2D uGlyphCurves;
uniform highp usampler2D uGlyphBands;
uniform highp isampler2D uGlyphTable;

uniform vec3 uGlyphWeight;

ivec2 glyphTexel(int i) {
  return ivec2(i & 2047, i >> 11);
}

void glyphRecord(int glyph, out vec4 bbox, out ivec4 rec) {
  bbox = vec4(texelFetch(uGlyphTable, glyphTexel(glyph * 2), 0));
  rec = texelFetch(uGlyphTable, glyphTexel(glyph * 2 + 1), 0);
}

float glyphRay(vec2 p, int header, int base, float ppu, bool vertical, bool minus) {
  uvec4 h = texelFetch(uGlyphBands, glyphTexel(header), 0);
  int list = int(h.x | (h.y << 16u));
  int count = int(h.z);
  if (minus) {
    list += (count + 3) >> 2;
    count = int(h.w);
  }
  float dir = minus ? -1.0 : 1.0;
  float cov = 0.0;
  uvec4 ids = uvec4(0u);
  for (int k = 0; k < count; k++) {
    if ((k & 3) == 0) ids = texelFetch(uGlyphBands, glyphTexel(list + (k >> 2)), 0);
    int t = base + int(ids[k & 3]);
    vec4 a = vec4(texelFetch(uGlyphCurves, glyphTexel(t), 0));
    vec2 b = vec2(texelFetch(uGlyphCurves, glyphTexel(t + 1), 0).xy);
    vec2 p1 = a.xy - p;
    vec2 p2 = a.zw - p;
    vec2 p3 = b - p;
    if (vertical) {
      p1 = p1.yx;
      p2 = p2.yx;
      p3 = p3.yx;
    }
    p1.x *= dir;
    p2.x *= dir;
    p3.x *= dir;
    
    if (max(max(p1.x, p2.x), p3.x) * ppu < -0.5) break;
    uint shift = (p1.y > 0.0 ? 2u : 0u) + (p2.y > 0.0 ? 4u : 0u) + (p3.y > 0.0 ? 8u : 0u);
    uint code = (0x2E74u >> shift) & 3u;
    if (code == 0u) continue;
    
    float qa = p1.y - 2.0 * p2.y + p3.y;
    float qb = p1.y - p2.y;
    float t1;
    float t2;
    if (abs(qa) < 0.5) {
      t1 = p1.y / (2.0 * qb);
      t2 = t1;
    } else {
      float d = sqrt(max(qb * qb - qa * p1.y, 0.0));
      t1 = (qb - d) / qa;
      t2 = (qb + d) / qa;
    }
    float ax = p1.x - 2.0 * p2.x + p3.x;
    float bx = p1.x - p2.x;
    if ((code & 1u) != 0u) cov += clamp(((ax * t1 - 2.0 * bx) * t1 + p1.x) * ppu + 0.5, 0.0, 1.0);
    if ((code & 2u) != 0u) cov -= clamp(((ax * t2 - 2.0 * bx) * t2 + p1.x) * ppu + 0.5, 0.0, 1.0);
  }
  return cov;
}

float glyphCoverage(vec2 p, vec2 ppu, vec4 bbox, ivec4 rec) {
  int n = rec.y;
  if (n == 0) return 0.0;
  vec2 size = max(bbox.zw - bbox.xy, vec2(1.0));
  int kh = clamp(int((p.y - bbox.y) / size.y * float(n)), 0, n - 1);
  int kv = clamp(int((p.x - bbox.x) / size.x * float(n)), 0, n - 1);
  
  vec2 mid = 0.5 * (bbox.xy + bbox.zw);
  float ch = glyphRay(p, rec.x + kh, rec.z, ppu.x, false, p.x < mid.x);
  float cv = glyphRay(p, rec.x + n + kv, rec.z, ppu.y, true, p.y < mid.y);
  return clamp((abs(ch) + abs(cv)) * 0.5, 0.0, 1.0);
}

vec2 glyphPixelsPerUnit(vec2 p) {
  return 1.0 / max(fwidth(p), vec2(1e-3));
}

float glyphWeight(float coverage, vec2 ppu, ivec4 rec) {
  float ppem = 0.5 * (ppu.x + ppu.y) * float(rec.w);
  float g = mix(uGlyphWeight.x, 1.0, smoothstep(uGlyphWeight.y, uGlyphWeight.z, ppem));
  return pow(coverage, g);
}

uniform float opacity;
uniform float slot;
uniform float lap;

varying vec2 vP;
varying float vU;
varying vec3 vNormalV;
flat varying vec4 vBox;
flat varying ivec4 vRec;
flat varying vec4 vColor;

void main() {
  float facing = abs(vNormalV.z);
  
  
  float past = fract(slot - vU);
  float there = smoothstep(0.0, RING_SOFT, lap - past);
  
  float out_ = mix(smoothstep(0.0, RING_FADE, past), 1.0, smoothstep(0.7, 1.0, lap));
  
  
  
  
  float gone = max(0.0, lap - 1.0);
  float kept = lap > 1.0 ? smoothstep(0.0, RING_SOFT, past - gone) : 1.0;
  float in_ = 1.0 - smoothstep(1.0 - RING_FADE, 1.0, past);
  float going = kept * mix(1.0, in_, smoothstep(0.7, 1.0, lap));
  
  float f = gl_FrontFacing ? mix(0.12, 1.0, pow(facing, 1.3)) : 0.22 * smoothstep(0.0, 0.4, facing);
  float base = vColor.a * there * out_ * going * f * opacity;
  if (base < 1.0 / 255.0) discard;
  vec2 ppu = glyphPixelsPerUnit(vP);
  float a = base * glyphWeight(glyphCoverage(vP, ppu, vBox, vRec), ppu, vRec);
  if (a < 1.0 / 255.0) discard;
  gl_FragColor = vec4(vColor.rgb, a);
  #include <colorspace_fragment>
}`,AS=`uniform highp isampler2D uGlyphCurves;
uniform highp usampler2D uGlyphBands;
uniform highp isampler2D uGlyphTable;

uniform vec3 uGlyphWeight;

ivec2 glyphTexel(int i) {
  return ivec2(i & 2047, i >> 11);
}

void glyphRecord(int glyph, out vec4 bbox, out ivec4 rec) {
  bbox = vec4(texelFetch(uGlyphTable, glyphTexel(glyph * 2), 0));
  rec = texelFetch(uGlyphTable, glyphTexel(glyph * 2 + 1), 0);
}

uniform float uPadPx;

uniform float uRadius;
uniform float uPerM;

attribute float aGlyph;
attribute vec2 aPos;
attribute float aSize;
attribute vec4 aColor;

varying vec2 vP;

varying float vU;
varying vec3 vNormalV;
flat varying vec4 vBox;
flat varying ivec4 vRec;
flat varying vec4 vColor;

void main() {
  vec4 bbox;
  ivec4 rec;
  glyphRecord(int(aGlyph + 0.5), bbox, rec);
  float unitsPerPx = float(rec.w) / aSize;
  float pad = uPadPx * unitsPerPx;
  vec2 p = mix(bbox.xy - pad, bbox.zw + pad, uv);
  vec2 line = aPos + vec2(p.x, -p.y) / unitsPerPx;
  float theta = line.x / (uPerM * uRadius);
  vec3 out_ = vec3(sin(theta), 0.0, cos(theta));
  vec3 pos = out_ * uRadius + vec3(0.0, -line.y / uPerM, 0.0);
  vU = theta / 6.28318530718;
  vNormalV = normalize(normalMatrix * out_);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  vP = p;
  vBox = bbox;
  vRec = rec;
  vColor = aColor;
}`,jS=[`FURUI`,`CHASEN`,`KUSENAOSHI`,`CHASHAKU`,`CHAWAN`],MS=[`篩`,`茶筅`,`くせ直し`,`茶杓`,`茶碗`],NS=.55,PS=.09,FS=.727,IS=.02,LS=.2,RS={desk:{cap:107,size:11,gap:28},phone:{cap:35,size:11,gap:10}},zS=1e3,BS=3;function VS(){let e=2*Math.PI*NS*zS,t=document.createElement(`div`);Object.assign(t.style,{position:`fixed`,left:`-100000px`,top:`0`,width:`${e}px`,whiteSpace:`nowrap`,visibility:`hidden`,pointerEvents:`none`});let n=(e,n,r)=>{let i=document.createElement(`span`);return i.textContent=e,i.dataset.kind=r,Object.assign(i.style,{position:`absolute`,top:`0`,left:`0`,...n}),t.append(i),i},r=jS.map(e=>n(e,{fontFamily:`"Inter Display"`,fontWeight:`800`,fontSize:`${(PS/FS*zS).toFixed(2)}px`,color:`#fff`},`name`)),i=Object.keys(RS),a=i.flatMap(e=>MS.map(t=>n(t,{fontFamily:`"Kaisei Tokumin"`,fontWeight:`400`,fontSize:`${(RS[e].size*PS*zS/RS[e].cap).toFixed(3)}px`,color:`#fff`},e)));document.body.append(t);let o=r.map(e=>e.getBoundingClientRect().width),s=(e-o.reduce((e,t)=>e+t,0))/jS.length,c=[],l=s/2,u=(l-s*.3)/e;r.forEach((t,n)=>{t.style.left=`${l}px`,c.push((l+o[n]/2)/e),l+=o[n]+s}),a.forEach((t,n)=>{let r=c[n%MS.length]*e;t.style.left=`${r-t.getBoundingClientRect().width/2}px`});let{glyphs:d}=gf(t);t.remove();let{table:f}=tf(),p=e=>d.filter(t=>t.node.parentElement.dataset.kind===e),m=p(`name`).map(e=>({...e,y:PS/2*zS})),h={};for(let e of i){let t=RS[e],n=p(e),r=Math.max(0,...n.map(e=>-f[e.glyph*8+1]/f[e.glyph*8+7]*e.size)),i=-(PS/2+t.gap*PS/t.cap)*zS;h[e]=n.map(e=>({...e,y:i-r,color:[e.color[0],e.color[1],e.color[2],.8]}))}return{line:m,kanji:h,centres:c,head:u}}var HS=new wo(1,1,8,1);function US(e,t){let n=e.length,r=new Float32Array(n),i=new Float32Array(n*2),a=new Float32Array(n),o=new Float32Array(n*4);e.forEach((e,t)=>{r[t]=e.glyph,i[t*2]=e.x,i[t*2+1]=e.y,a[t]=e.size,o.set(e.color,t*4)});let s=new Ws;s.index=HS.index,s.setAttribute(`position`,HS.getAttribute(`position`)),s.setAttribute(`uv`,HS.getAttribute(`uv`)),s.setAttribute(`aGlyph`,new Ma(r,1)),s.setAttribute(`aPos`,new Ma(i,2)),s.setAttribute(`aSize`,new Ma(a,1)),s.setAttribute(`aColor`,new Ma(o,4)),s.instanceCount=n;let c=new Z(s,new Po({uniforms:t,vertexShader:AS,fragmentShader:kS,defines:{RING_SOFT:IS.toFixed(3),RING_FADE:LS.toFixed(3)},transparent:!0,depthWrite:!1,depthTest:!0,side:2}));return c.frustumCulled=!1,c.renderOrder=2,c}async function WS(){await document.fonts?.load(`800 150px "Inter Display"`);let{line:e,kanji:t,centres:n,head:r}=VS(),i={...tf().uniforms,uPadPx:{value:BS},uRadius:{value:NS},uPerM:{value:zS},opacity:{value:0},slot:{value:0},lap:{value:0}},a=new zr;a.visible=!1;let o=US(e,i),s={desk:US(t.desk,i),phone:US(t.phone,i)};return a.add(o,s.desk,s.phone),{mesh:a,centres:n,head:r,update(e,t,n,r,o,c=!1){a.visible=t>0&&t<2.02&&n>.001,a.visible&&(s.desk.visible=!c,s.phone.visible=c,i.opacity.value=n,i.slot.value=((e+.5)%1+1)%1,i.lap.value=t,a.rotation.y=-2*Math.PI*e,a.position.set(0,r,0),a.scale.setScalar(o))},dispose(){for(let e of[o,s.desk,s.phone])e.geometry.dispose(),e.material.dispose()}}}var GS=`uniform highp isampler2D uGlyphCurves;
uniform highp usampler2D uGlyphBands;
uniform highp isampler2D uGlyphTable;

uniform vec3 uGlyphWeight;

ivec2 glyphTexel(int i) {
  return ivec2(i & 2047, i >> 11);
}

void glyphRecord(int glyph, out vec4 bbox, out ivec4 rec) {
  bbox = vec4(texelFetch(uGlyphTable, glyphTexel(glyph * 2), 0));
  rec = texelFetch(uGlyphTable, glyphTexel(glyph * 2 + 1), 0);
}

float glyphRay(vec2 p, int header, int base, float ppu, bool vertical, bool minus) {
  uvec4 h = texelFetch(uGlyphBands, glyphTexel(header), 0);
  int list = int(h.x | (h.y << 16u));
  int count = int(h.z);
  if (minus) {
    list += (count + 3) >> 2;
    count = int(h.w);
  }
  float dir = minus ? -1.0 : 1.0;
  float cov = 0.0;
  uvec4 ids = uvec4(0u);
  for (int k = 0; k < count; k++) {
    if ((k & 3) == 0) ids = texelFetch(uGlyphBands, glyphTexel(list + (k >> 2)), 0);
    int t = base + int(ids[k & 3]);
    vec4 a = vec4(texelFetch(uGlyphCurves, glyphTexel(t), 0));
    vec2 b = vec2(texelFetch(uGlyphCurves, glyphTexel(t + 1), 0).xy);
    vec2 p1 = a.xy - p;
    vec2 p2 = a.zw - p;
    vec2 p3 = b - p;
    if (vertical) {
      p1 = p1.yx;
      p2 = p2.yx;
      p3 = p3.yx;
    }
    p1.x *= dir;
    p2.x *= dir;
    p3.x *= dir;
    
    if (max(max(p1.x, p2.x), p3.x) * ppu < -0.5) break;
    uint shift = (p1.y > 0.0 ? 2u : 0u) + (p2.y > 0.0 ? 4u : 0u) + (p3.y > 0.0 ? 8u : 0u);
    uint code = (0x2E74u >> shift) & 3u;
    if (code == 0u) continue;
    
    float qa = p1.y - 2.0 * p2.y + p3.y;
    float qb = p1.y - p2.y;
    float t1;
    float t2;
    if (abs(qa) < 0.5) {
      t1 = p1.y / (2.0 * qb);
      t2 = t1;
    } else {
      float d = sqrt(max(qb * qb - qa * p1.y, 0.0));
      t1 = (qb - d) / qa;
      t2 = (qb + d) / qa;
    }
    float ax = p1.x - 2.0 * p2.x + p3.x;
    float bx = p1.x - p2.x;
    if ((code & 1u) != 0u) cov += clamp(((ax * t1 - 2.0 * bx) * t1 + p1.x) * ppu + 0.5, 0.0, 1.0);
    if ((code & 2u) != 0u) cov -= clamp(((ax * t2 - 2.0 * bx) * t2 + p1.x) * ppu + 0.5, 0.0, 1.0);
  }
  return cov;
}

float glyphCoverage(vec2 p, vec2 ppu, vec4 bbox, ivec4 rec) {
  int n = rec.y;
  if (n == 0) return 0.0;
  vec2 size = max(bbox.zw - bbox.xy, vec2(1.0));
  int kh = clamp(int((p.y - bbox.y) / size.y * float(n)), 0, n - 1);
  int kv = clamp(int((p.x - bbox.x) / size.x * float(n)), 0, n - 1);
  
  vec2 mid = 0.5 * (bbox.xy + bbox.zw);
  float ch = glyphRay(p, rec.x + kh, rec.z, ppu.x, false, p.x < mid.x);
  float cv = glyphRay(p, rec.x + n + kv, rec.z, ppu.y, true, p.y < mid.y);
  return clamp((abs(ch) + abs(cv)) * 0.5, 0.0, 1.0);
}

vec2 glyphPixelsPerUnit(vec2 p) {
  return 1.0 / max(fwidth(p), vec2(1e-3));
}

float glyphWeight(float coverage, vec2 ppu, ivec4 rec) {
  float ppem = 0.5 * (ppu.x + ppu.y) * float(rec.w);
  float g = mix(uGlyphWeight.x, 1.0, smoothstep(uGlyphWeight.y, uGlyphWeight.z, ppem));
  return pow(coverage, g);
}

uniform vec3 uInk;

varying vec2 vP;
flat varying vec4 vBox;
flat varying ivec4 vRec;

void main() {
  
  if (!gl_FrontFacing) discard;
  vec2 ppu = glyphPixelsPerUnit(vP);
  float a = glyphWeight(glyphCoverage(vP, ppu, vBox, vRec), ppu, vRec);
  if (a < 1.0 / 255.0) discard;
  gl_FragColor = vec4(mix(vec3(1.0), uInk, a), 1.0);
}`,KS=`uniform vec4 uSheetSize;

uniform vec2 uGrid;

uniform vec4 uSheetNow;

uniform vec2 uSheetAir;

uniform vec3 uHand;

const float SHEET_PI = 3.141592653589793;

float sheetAir(float d, float t) {
  float time = uSheetAir.x;
  return t * t * (0.0024 * sin(time * 0.9 - d * 4.2) + 0.0012 * sin(time * 0.53 + 1.7)) +
    0.0006 * sin(time * 1.3 + d * 9.0) * sin(SHEET_PI * t) +
    t * t * uSheetAir.y * (0.7 + 0.3 * sin(time * 3.1 - d * 11.0));
}

vec3 sheetPoint(vec2 g) {
  float width = uSheetSize.x;
  float laid = uSheetNow.x;
  float x = width * (g.x / uGrid.x - 0.5);
  float d = g.y / uGrid.y * uSheetSize.y;
  if (d <= laid) {
    
    
    float t = laid > 0.0 ? d / laid : 0.0;
    float held = sin(SHEET_PI * t);
    float e = 2.0 * x / width;
    float e2 = e * e;
    vec2 h = vec2(x - uHand.x, -d - uHand.y);
    float z = 0.0025 * held * sin(6.0 * d) +
      held * (0.0035 * (1.0 - e2) + 0.0045 * e2 * e2 * e2 + 0.0012 * sin(5.0 * d + 9.0 * x)) +
      uSheetNow.z * pow(t, 1.4) +
      sheetAir(d, t) -
      
      uHand.z * 0.007 * exp(-dot(h, h) / (2.0 * 0.045 * 0.045)) * held;
    return vec3(x, -d, z);
  }
  
  
  float core = uSheetSize.z;
  float thick = uSheetSize.w;
  float outer = uSheetNow.y;
  float r = sqrt(max(core * core, outer * outer - thick * (d - laid) / SHEET_PI));
  float a = fract((outer - r) / thick) * 2.0 * SHEET_PI;
  return vec3(x, -laid - r * sin(a), uSheetNow.w + outer - r * cos(a));
}

vec3 sheetFace(vec3 a, vec3 b, vec3 c) {
  return cross(c - b, a - b);
}

vec3 sheetNormal(vec2 g) {
  vec2 hi = uGrid - 0.5;
  bool l = g.x > 0.5;
  bool r = g.x < hi.x;
  bool u = g.y > 0.5;
  bool dn = g.y < hi.y;
  vec3 v = sheetPoint(g);
  vec3 R = sheetPoint(clamp(g + vec2(1.0, 0.0), vec2(0.0), uGrid));
  vec3 L = sheetPoint(clamp(g - vec2(1.0, 0.0), vec2(0.0), uGrid));
  vec3 D = sheetPoint(clamp(g + vec2(0.0, 1.0), vec2(0.0), uGrid));
  vec3 U = sheetPoint(clamp(g - vec2(0.0, 1.0), vec2(0.0), uGrid));
  vec3 UR = sheetPoint(clamp(g + vec2(1.0, -1.0), vec2(0.0), uGrid));
  vec3 DL = sheetPoint(clamp(g + vec2(-1.0, 1.0), vec2(0.0), uGrid));
  vec3 n = vec3(0.0);
  if (r && dn) n += sheetFace(v, D, R);
  if (l && dn) n += sheetFace(L, DL, v) + sheetFace(v, DL, D);
  if (u && r) n += sheetFace(U, v, UR) + sheetFace(UR, v, R);
  if (u && l) n += sheetFace(U, L, v);
  return normalize(n);
}`,qS=`uniform highp isampler2D uGlyphCurves;
uniform highp usampler2D uGlyphBands;
uniform highp isampler2D uGlyphTable;

uniform vec3 uGlyphWeight;

ivec2 glyphTexel(int i) {
  return ivec2(i & 2047, i >> 11);
}

void glyphRecord(int glyph, out vec4 bbox, out ivec4 rec) {
  bbox = vec4(texelFetch(uGlyphTable, glyphTexel(glyph * 2), 0));
  rec = texelFetch(uGlyphTable, glyphTexel(glyph * 2 + 1), 0);
}
uniform vec4 uSheetSize;

uniform vec2 uGrid;

uniform vec4 uSheetNow;

uniform vec2 uSheetAir;

uniform vec3 uHand;

const float SHEET_PI = 3.141592653589793;

float sheetAir(float d, float t) {
  float time = uSheetAir.x;
  return t * t * (0.0024 * sin(time * 0.9 - d * 4.2) + 0.0012 * sin(time * 0.53 + 1.7)) +
    0.0006 * sin(time * 1.3 + d * 9.0) * sin(SHEET_PI * t) +
    t * t * uSheetAir.y * (0.7 + 0.3 * sin(time * 3.1 - d * 11.0));
}

vec3 sheetPoint(vec2 g) {
  float width = uSheetSize.x;
  float laid = uSheetNow.x;
  float x = width * (g.x / uGrid.x - 0.5);
  float d = g.y / uGrid.y * uSheetSize.y;
  if (d <= laid) {
    
    
    float t = laid > 0.0 ? d / laid : 0.0;
    float held = sin(SHEET_PI * t);
    float e = 2.0 * x / width;
    float e2 = e * e;
    vec2 h = vec2(x - uHand.x, -d - uHand.y);
    float z = 0.0025 * held * sin(6.0 * d) +
      held * (0.0035 * (1.0 - e2) + 0.0045 * e2 * e2 * e2 + 0.0012 * sin(5.0 * d + 9.0 * x)) +
      uSheetNow.z * pow(t, 1.4) +
      sheetAir(d, t) -
      
      uHand.z * 0.007 * exp(-dot(h, h) / (2.0 * 0.045 * 0.045)) * held;
    return vec3(x, -d, z);
  }
  
  
  float core = uSheetSize.z;
  float thick = uSheetSize.w;
  float outer = uSheetNow.y;
  float r = sqrt(max(core * core, outer * outer - thick * (d - laid) / SHEET_PI));
  float a = fract((outer - r) / thick) * 2.0 * SHEET_PI;
  return vec3(x, -laid - r * sin(a), uSheetNow.w + outer - r * cos(a));
}

vec3 sheetFace(vec3 a, vec3 b, vec3 c) {
  return cross(c - b, a - b);
}

vec3 sheetNormal(vec2 g) {
  vec2 hi = uGrid - 0.5;
  bool l = g.x > 0.5;
  bool r = g.x < hi.x;
  bool u = g.y > 0.5;
  bool dn = g.y < hi.y;
  vec3 v = sheetPoint(g);
  vec3 R = sheetPoint(clamp(g + vec2(1.0, 0.0), vec2(0.0), uGrid));
  vec3 L = sheetPoint(clamp(g - vec2(1.0, 0.0), vec2(0.0), uGrid));
  vec3 D = sheetPoint(clamp(g + vec2(0.0, 1.0), vec2(0.0), uGrid));
  vec3 U = sheetPoint(clamp(g - vec2(0.0, 1.0), vec2(0.0), uGrid));
  vec3 UR = sheetPoint(clamp(g + vec2(1.0, -1.0), vec2(0.0), uGrid));
  vec3 DL = sheetPoint(clamp(g + vec2(-1.0, 1.0), vec2(0.0), uGrid));
  vec3 n = vec3(0.0);
  if (r && dn) n += sheetFace(v, D, R);
  if (l && dn) n += sheetFace(L, DL, v) + sheetFace(v, DL, D);
  if (u && r) n += sheetFace(U, v, UR) + sheetFace(UR, v, R);
  if (u && l) n += sheetFace(U, L, v);
  return normalize(n);
}

uniform float uPadPx;

uniform vec2 uPage;

attribute float aGlyph;
attribute vec2 aPos;
attribute float aSize;

varying vec2 vP;
flat varying vec4 vBox;
flat varying ivec4 vRec;

vec3 sheetAt(vec2 g) {
  vec2 c = clamp(g, vec2(0.0), uGrid);
  ivec2 i = ivec2(min(floor(c), uGrid - 1.0));
  vec2 f = c - vec2(i);
  vec3 a = sheetPoint(vec2(i));
  vec3 b = sheetPoint(vec2(i + ivec2(1, 0)));
  vec3 d = sheetPoint(vec2(i + ivec2(0, 1)));
  vec3 e = sheetPoint(vec2(i + ivec2(1, 1)));
  return mix(mix(a, b, f.x), mix(d, e, f.x), f.y);
}

void main() {
  vec4 bbox;
  ivec4 rec;
  glyphRecord(int(aGlyph + 0.5), bbox, rec);
  float unitsPerPx = float(rec.w) / aSize;
  float pad = uPadPx * unitsPerPx;
  vec2 p = mix(bbox.xy - pad, bbox.zw + pad, uv);
  vec2 page = aPos + vec2(p.x, -p.y) / unitsPerPx;
  vec3 pos = sheetAt(page / uPage * uGrid);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  vP = p;
  vBox = bbox;
  vRec = rec;
}`,JS={width:.27,long:.27*3.1,core:.0105,thick:12e-5},YS=4096,XS=Math.round(YS/3.1),ZS=YS*.06,QS=YS*.045,$S=XS*.045,eC=471.03999999999996,tC=1263.64,nC=1572.44,rC=(3911.68-YS*.025-nC)/4,iC=149.445,aC=413.645,oC=1171.555,sC=e=>e/YS*JS.long,cC=[sC(1838.68/2),...[0,1,2,3].map(e=>sC(nC+e*rC+224))],lC=`#ece5d6`,uC=H.light,dC=H.seal,fC=`"Kaisei Tokumin", "Hiragino Mincho ProN", serif`,pC=`"Inter Display", sans-serif`,mC=`"Azeret Mono", monospace`,hC=se;function gC(){let e=document.createElement(`canvas`);e.width=XS,e.height=YS;let t=e.getContext(`2d`);t.fillStyle=lC,t.fillRect(0,0,XS,YS);let n=c(7);for(let e=0;e<9e3;e++){let e=n()*XS,r=n()*YS,i=n()*Math.PI,a=6+n()*26;t.strokeStyle=n()<.5?`rgba(120,100,70,0.06)`:`rgba(255,255,250,0.10)`,t.lineWidth=1+n()*1.5,t.beginPath(),t.moveTo(e,r),t.lineTo(e+Math.cos(i)*a,r+Math.sin(i)*a),t.stroke()}t.fillStyle=uC,t.fillRect(0,0,XS,ZS),t.fillRect(0,YS-QS,XS,QS),t.fillRect(0,0,$S,YS),t.fillRect(XS-$S,0,$S,YS),t.fillStyle=`rgba(26,24,20,0.30)`,t.fillRect($S,ZS,XS-2*$S,2),t.fillRect($S,YS-QS-2,XS-2*$S,2),t.fillRect($S,ZS,2,YS-ZS-QS),t.fillRect(XS-$S-2,ZS,2,YS-ZS-QS),t.fillStyle=dC,t.fillRect(XS/2-52,tC,104,104),t.fillStyle=lC,t.textAlign=`center`,t.textBaseline=`top`,t.font=`400 46px ${fC}`,t.fillText(`茶`,XS/2,tC+6),t.fillText(`碗`,XS/2,tC+54),t.fillStyle=`rgba(26,24,20,0.22)`;for(let e=0;e<4;e++)t.fillRect(iC,nC+e*rC,oC-iC,2);return e}function _C(){let e=document.createElement(`div`);Object.assign(e.style,{position:`fixed`,left:`0`,top:`0`,width:`${XS}px`,height:`${YS}px`,visibility:`hidden`,pointerEvents:`none`});let t=(e,t)=>({family:`Inter Display`,weight:e,size:t}),n=e=>({family:`Azeret Mono`,weight:400,size:e}),r=e=>({family:`Kaisei Tokumin`,weight:400,size:e}),i=(t,n,r,i={})=>{let a=document.createElement(`div`),o=t[0][1].size,s=i.leading??o;Object.assign(a.style,{position:`absolute`,left:`${i.centre?0:n}px`,top:`${r-(s-o)/2}px`,width:i.centre?`${XS}px`:i.width?`${i.width}px`:`auto`,textAlign:i.centre?`center`:`left`,whiteSpace:i.width?`normal`:`nowrap`,textWrap:`balance`,lineHeight:`${s}px`,letterSpacing:i.spacing?`${i.spacing}px`:`normal`,fontKerning:`normal`});for(let[e,n]of t){let t=document.createElement(`span`);Object.assign(t.style,{fontFamily:`"${n.family}"`,fontWeight:String(n.weight),fontSize:`${n.size}px`}),t.textContent=e,a.append(t)}e.append(a)};i([[`点`,r(Math.round(XS*.21))]],0,eC,{centre:!0}),i([[`前`,r(Math.round(XS*.21))]],0,eC+XS*.23,{centre:!0}),i([[`TEMAE`,n(Math.round(XS*.026))]],0,eC+XS*.53,{centre:!0,spacing:6}),hC.forEach(([e,a,o,s,c],l)=>{let u=nC+l*rC;i([[e,n(Math.round(XS*.026))]],iC,u+44),i([[a,r(Math.round(XS*.11))]],iC-4,u+100),i([[o,t(600,Math.round(XS*.055))]],aC,u+44);let d=Math.round(XS*.08),f=s.match(/[\u3000-\u9fff]+$/u)?.[0];i(f?[[s.slice(0,-f.length),t(800,d)],[f,r(d)]]:[[s,t(800,d)]],aC,u+44+XS*.08),i([[c,t(500,Math.round(XS*.03))]],aC,u+44+XS*.2,{width:oC-aC,leading:XS*.042})}),document.body.append(e);let{glyphs:a}=gf(e);return e.remove(),a}function vC(){let e=1587,t=document.createElement(`canvas`);t.width=512,t.height=e;let n=t.getContext(`2d`);n.fillStyle=`#808080`,n.fillRect(0,0,512,e);let r=c(13);for(let t=0;t<7e3;t++){let t=r()*512,i=r()*e,a=r()*Math.PI,o=8+r()*50;n.strokeStyle=r()<.5?`rgba(255,255,255,${.06+r()*.12})`:`rgba(0,0,0,${.05+r()*.1})`,n.lineWidth=.6+r()*1.4,n.beginPath(),n.moveTo(t,i),n.quadraticCurveTo(t+Math.cos(a)*o*.5+(r()-.5)*10,i+Math.sin(a)*o*.5+(r()-.5)*10,t+Math.cos(a)*o,i+Math.sin(a)*o),n.stroke()}let i=document.createElement(`canvas`);i.width=64,i.height=198;let a=i.getContext(`2d`);return a.fillStyle=`rgb(0,235,0)`,a.fillRect(0,0,64,198),a.fillStyle=`rgb(0,153,0)`,a.fillRect(0,0,64,198*.06),a.fillRect(0,189.09,64,8.91),a.fillRect(0,0,2.88,198),a.fillRect(61.12,0,2.88,198),{bump:t,rough:i}}function yC(){let e=document.createElement(`canvas`);e.width=64,e.height=192;let t=e.getContext(`2d`),n=t.createImageData(64,192),r=.16,i=.06;for(let e=0;e<192;e++)for(let t=0;t<64;t++){let a=(t+.5)/64,o=(e+.5)/192,s=Math.max(0,r-a,a-.84)/r,c=Math.max(0,i-o,o-.94)/i,l=1-Math.min(1,Math.hypot(s,c));n.data[(e*64+t)*4+3]=l*l*(3-2*l)*255}return t.putImageData(n,0,0),e}var bC=24;async function xC(e,t){let{width:n,long:r,core:i,thick:a}=JS;await Promise.all([`500 60px ${pC}`,`600 110px ${pC}`,`800 150px ${pC}`,`400 40px ${mC}`,`400 200px ${fC}`].map(e=>document.fonts?.load(e,`点前一篩湯喫茶碗薄 TEMAE 01`)));let o=new _o(gC());o.colorSpace=Jt,o.anisotropy=e,await we();let{bump:s,rough:c}=vC(),l=new _o(s);l.anisotropy=e;let u=new _o(c),d=new Io({map:o,bumpMap:l,bumpScale:1.4,roughnessMap:u,roughness:1,color:new X(.9,.88,.84),side:2}),f=e=>{Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vHung;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vHung = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\nvarying vec3 vHung;\n${h_}`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
        {
          float k = streakAt(vHung.xy);
          if (k > 0.0) reflectedLight.directDiffuse += directionalLights[0].color
            * saturate(dot(normal, directionalLights[0].direction)) * k * BRDF_Lambert(material.diffuseContribution);
        }`)},p={uSheetSize:{value:new sr(n,r,i,a)},uGrid:{value:new q(bC,200)},uSheetNow:{value:new sr},uSheetAir:{value:new q},uHand:{value:new J}};d.onBeforeCompile=e=>{f(e),Object.assign(e.uniforms,p),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${KS}`).replace(`#include <beginnormal_vertex>`,`vec2 sheetG = vec2(uv.x, 1.0 - uv.y) * uGrid;
vec3 objectNormal = sheetNormal(sheetG);`).replace(`#include <begin_vertex>`,`vec3 transformed = sheetPoint(sheetG);`),e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`
      #include <map_fragment>
      // (the paper's back, where the roll shows it: plain, a little darker)
      if (!gl_FrontFacing) diffuseColor.rgb = vec3(0.62, 0.57, 0.48);`)};let m=new Io({color:2759957,roughness:.32}),h=new Io({color:13483935,roughness:.4}),g=new Io({color:7033395,roughness:.7});for(let e of[m,h,g])e.onBeforeCompile=f;let _=new Vi,v=new Float32Array(15075),y=new Float32Array(v.length),b=new Float32Array(10050),x=[];for(let e=0;e<=200;e++)for(let t=0;t<25;t++)if(b[(e*25+t)*2]=t/bC,b[(e*25+t)*2+1]=1-e/200,v[(e*25+t)*3]=n*(t/bC-.5),v[(e*25+t)*3+1]=-(e/200)*r,y[(e*25+t)*3+2]=1,e<200&&t<bC){let n=e*25+t;x.push(n,n+25,n+1,n+1,n+25,n+25+1)}_.setAttribute(`position`,new Ei(v,3)),_.setAttribute(`normal`,new Ei(y,3)),_.setAttribute(`uv`,new Ei(b,2)),_.setIndex(x);let S=new Z(_,d);S.frustumCulled=!1;let w=_C(),T=new wo(1,1,4,4),E=new Ws;E.index=T.index,E.setAttribute(`position`,T.getAttribute(`position`)),E.setAttribute(`uv`,T.getAttribute(`uv`)),E.setAttribute(`aGlyph`,new Ma(Float32Array.from(w,e=>e.glyph),1)),E.setAttribute(`aPos`,new Ma(Float32Array.from(w.flatMap(e=>[e.x,e.y])),2)),E.setAttribute(`aSize`,new Ma(Float32Array.from(w,e=>e.size),1)),E.instanceCount=w.length;let D=new Po({uniforms:{...tf().uniforms,uPadPx:{value:1.5},uPage:{value:new q(XS,YS)},...p,uInk:{value:new J(26/236,24/229,20/214)}},vertexShader:qS,fragmentShader:GS,transparent:!0,depthWrite:!1,side:2,blending:5,blendEquation:100,blendSrc:200,blendDst:202,blendSrcAlpha:200,blendDstAlpha:201,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-4}),O=new Z(E,D);O.frustumCulled=!1,O.renderOrder=4;let k=new zr;k.visible=!1;let A=new Co(.009,.009,n+.034,32);A.rotateZ(Math.PI/2);let j=new Co(.0115,.0115,.016,32);j.rotateZ(Math.PI/2);let M=new Co(.004,.004,n*1.02,16);M.rotateZ(Math.PI/2);let N=new zr;N.add(new Z(A,m));for(let e of[-1,1]){let t=new Z(j,h);t.position.x=e*(n/2+.025),N.add(t)}let P=new Z(M,m);P.position.set(0,.002,.003);let ee=new Co(.0012,.0012,Math.hypot(n*.32,n*.42),8);for(let e of[-1,1]){let t=new Z(ee,g);t.position.set(e*n*.32/2,.004+n*.42/2,.004),t.rotation.z=e*Math.atan2(n*.32,n*.42),k.add(t)}let te=new _o(yC()),F=new Z(new wo(1,1),new ra({color:0,map:te,transparent:!0,opacity:.42,depthWrite:!1}));F.renderOrder=-1;let ne=new Z(new wo(1,1),new ra({color:0,map:te,transparent:!0,opacity:.5,depthWrite:!1}));ne.renderOrder=-1,k.add(F,ne,S,O,N,P),k.traverse(e=>{e.receiveShadow=!0});let re={x:0,y:0,on:0,speed:0,last:NaN},ie=new uc,ae=new Yi,oe=new J,I=new q,se=new J;return{group:k,update(e,t=0,o,s=0){if(k.visible=e>.001,!k.visible)return;let c=e*r;if(o&&o.dt>0){k.updateWorldMatrix(!0,!1),ae.setFromNormalAndCoplanarPoint(se.set(0,0,1).transformDirection(k.matrixWorld),oe.setFromMatrixPosition(k.matrixWorld)),ie.setFromCamera(I.set(o.x,-o.y),o.camera);let e=!!(ie.ray.intersectPlane(ae,oe)&&k.worldToLocal(oe))&&Math.abs(oe.x)<n/2+.04&&oe.y<.02&&oe.y>-c-.04,t=C(o.dt,.12);e&&(re.x+=(oe.x-re.x)*t,re.y+=(oe.y-re.y)*t),re.on+=(+!!e-re.on)*C(o.dt,.3);let r=Number.isNaN(re.last)?0:(re.x-re.last)/o.dt;re.last=re.x,re.speed+=(Math.max(-.6,Math.min(.6,r))*re.on-re.speed)*C(o.dt,.25)}else re.on=0,re.speed=0;let l=s,u=Math.min(.012,Math.abs(re.speed)*.025),d=((e,n)=>1*(.0024*Math.sin(t*.9-e*4.2)+.0012*Math.sin(t*.53+1.7))+6e-4*Math.sin(t*1.3+e*9)*Math.sin(Math.PI*n)+1*u*(.7+.3*Math.sin(t*3.1-e*11)))(c,1)+l,f=Math.sqrt(i*i+a*(1-e)*r/Math.PI);p.uSheetNow.value.set(c,f,l,d),p.uSheetAir.value.set(t,u),p.uHand.value.set(re.x,re.y,re.on),N.position.set(0,-c,d+f),N.rotation.x=-c/i,F.scale.set(n*1.32,c+.05,1),F.position.set(0,-c/2-.012,-.0115),ne.scale.set(n*1.5,.06,1),ne.position.set(0,-c-.014,-.0113)},dispose(){for(let e of[o,l,u,te])e.dispose();E.dispose(),T.dispose(),D.dispose(),_.dispose();for(let e of[F,ne])e.geometry.dispose(),e.material.dispose();for(let e of[A,j,M,ee])e.dispose();for(let e of[d,m,h,g])e.dispose()}}}var SC=(e,t)=>{if(t<=e[0][0])return e[0][1];for(let n=0;n<e.length-1;n++)if(t<=e[n+1][0]){let r=(t-e[n][0])/(e[n+1][0]-e[n][0]);return e[n][1]+(e[n+1][1]-e[n][1])*(r*r*(3-2*r))}return e[e.length-1][1]},CC=[[1516,.4],[1590,.6]],wC=new J(0,1,-.388),TC=[1338,1386],EC=e=>{let n=t((e-TC[0])/(TC[1]-TC[0]));return r(n**1.25)},DC=[1536,1592],OC=e=>{let n=t((e-DC[0])/(DC[1]-DC[0]));return r(n**1.25)},kC={out:.014,period:70,dies:30},AC=e=>{let t=Math.max(0,e-TC[0]);return kC.out*Math.sin(2*Math.PI*t/kC.period)*Math.exp(-t/kC.dies)*r(Math.min(1,t/12))},jC=8,MC=[1.25,1.05,.9,.9,.9],NC=13,PC={at:[0,.3,-.15],dist:2.25},FC=[1386,1386],IC=cC.reduce((e,t,n)=>n?[...e,e[n-1]+(t-cC[n-1])/((MC[n]+MC[n-1])/2)]:[0],[]),LC=e=>p[0]+IC[e]/IC[4]*(p[1]-p[0]),RC=[{name:`kakemono near`,...PC,az:6,el:NC,lens:70,arrive:FC[0],leave:FC[1]},...cC.map((e,t)=>({name:t?`kakemono ${t}`:`kakemono top`,at:[0,wC.y-e,wC.z],az:0,el:jC,dist:MC[t],lens:85,arrive:LC(t),leave:LC(t)}))],zC=[86/250,158/250],BC=[[1352,.375],[1402,2]],VC=[{name:`kakemono near`,at:[0,.52,-.2],az:4,el:9,dist:3,arrive:FC[0],leave:FC[1]},{name:`kakemono top`,at:[0,wC.y-.34,wC.z],az:0,el:5,dist:1.75,arrive:p[0],leave:p[0]},{name:`kakemono foot`,at:[0,wC.y-.51,wC.z],az:0,el:5,dist:1.75,arrive:p[1],leave:p[1]}],HC={x:.03,y:.6,lean:Vn.degToRad(22)},UC=[[1296,0],[1334,1],[1700,1],[1750,0]],WC=[[1296,0],[1334,1],[1540,1],[1596,0]],GC=e=>t=>{let n=ty(new J(...t.at),t.az,t.el,t.dist,t.lens??85,[0,0]);return e?{...n,fit:`VERTICAL`}:n};function KC(){T(e=>e>=1404&&e<1476?`dark`:null);let e=(e,t)=>e.map(e=>({cam:GC(t)(e),at:e.at,arrive:e.arrive,leave:e.leave,name:e.name}));return{frames:e(RC,!1),framesPhone:e(VC,!0),open:e=>EC(e)*(1-OC(e)),sun:(e,t,n,r,i)=>{t.roomStreak.value.set(HC.x,HC.y,HC.lean,SC(i?WC:UC,e)),t.roomHung.value.set(JS.width/2,wC.y,wC.y-n,n>.002?.9:0);let a=r.x/-r.z,o=r.y/-r.z;t.roomHungOff.value.set(.012*a,.012*o,.03*a,.03*o)},swing:AC,wall:(e,t)=>e>1300&&e<1600?SC(CC,e):t,place:(e,t)=>e.position.set(wC.x,wC.y,-t+.012),spoon:(e,n,i,a)=>{if(e<1475||e>=1594)return;let o=r(t((e-1544)/50));a.position.lerpVectors(n.p,i.p,o),a.position.y+=.1*Math.sin(Math.PI*o),a.quaternion.slerpQuaternions(n.q,i.q,o)},lit:zC,env:(e,t)=>e>1340&&e<1600?Math.max(t,SC(BC,e)):t}}var qC=.25,JC=.14,YC=16,XC=.5;function ZC(e){let t=new Po({uniforms:{map:{value:null},lo:{value:new q},hi:{value:new q},keep:{value:0},was:{value:0},now:{value:0}},vertexShader:`
      uniform vec2 lo;
      uniform vec2 hi;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(mix(lo, hi, uv) * 2.0 - 1.0, 0.0, 1.0);
      }
    `,fragmentShader:`
      uniform sampler2D map;
      uniform float keep;
      uniform float was;
      uniform float now;
      varying vec2 vUv;
      ${Yf}
      void main() {
        vec3 memory = texture2D(map, vUv).rgb * (grain(now) / grain(was));
        // an average kept in eight bits sticks: a change smaller than half a level over (1 - keep) is rounded away,
        // and a soft shadow would move in steps inside the patch. Rounded up or down by chance, it is true on average
        float chance = hash(gl_FragCoord.xy * 1.37 + fract(now) * 311.0) - 0.5;
        gl_FragColor = vec4(memory + chance / (255.0 * keep), keep);
      }
    `,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),n=new Z(new wo(1,1),t);n.frustumCulled=!1;let r=new qr;r.add(n);let i=new Bs(-1,1,1,-1,0,1),a=null,o=!1,s=!1,c={x:0,y:0,w:0,h:0},l=Array.from({length:8},()=>new q),u=new q,d=new J,f=new q,p=()=>{o=!1,s=!1};return{apply(n,m,h,g){if(!n||n.isEmpty()||h<=0)return p();e.getDrawingBufferSize(u);let _=u.x,v=u.y,y=1/0,b=1/0,x=-1/0,S=-1/0,C=0;for(let e=0;e<8;e++){if(Vf(n,e,d).project(m),Math.abs(d.z)>1)return p();let t=(d.x*.5+.5)*_,r=(d.y*.5+.5)*v;C=Math.max(C,Math.hypot(t-l[e].x,r-l[e].y)),l[e].set(t,r),y=Math.min(y,t),b=Math.min(b,r),x=Math.max(x,t),S=Math.max(S,r)}let w=s?C/h:1/0;if(s=!0,x<0||S<0||y>_||b>v||(x-y)*(S-b)>XC*_*v)return p();let T=y>=c.x&&b>=c.y&&x<=c.x+c.w&&S<=c.y+c.h,E=c.w>x-y+160||c.h>S-b+160;if((!T||E)&&(c.x=Math.max(0,Math.floor(y-YC)),c.y=Math.max(0,Math.floor(b-YC)),c.w=Math.min(_,Math.ceil(x+YC))-c.x,c.h=Math.min(v,Math.ceil(S+YC))-c.y,o=!1),c.x+c.w>_||c.y+c.h>v)return c.w=0,p();let D=Math.min(JC,qC/Math.max(w,1e-6));if(D<h*.5)return o=!1;if(a&&a.image.width===c.w&&a.image.height===c.h||(a?.dispose(),a=new ho(c.w,c.h),o=!1),o){t.uniforms.map.value=a,t.uniforms.keep.value=Math.exp(-h/D),t.uniforms.now.value=g,t.uniforms.lo.value.set(c.x/_,c.y/v),t.uniforms.hi.value.set((c.x+c.w)/_,(c.y+c.h)/v);let n=e.autoClear;e.autoClear=!1,e.render(r,i),e.autoClear=n}e.copyFramebufferToTexture(a,f.set(c.x,c.y)),t.uniforms.was.value=g,o=!0},warm(){t.uniforms.lo.value.set(0,0),t.uniforms.hi.value.set(0,0),t.uniforms.keep.value=1;let n=e.autoClear;e.autoClear=!1,e.render(r,i),e.autoClear=n},dispose(){a?.dispose(),n.geometry.dispose(),t.dispose()}}}var QC=.1,$C=350,ew=.94,tw=H.ink,nw=H.seal,rw=[-5,4,-3,5],iw=2048,aw=616;function ow(){let e=document.createElement(`canvas`);e.width=e.height=iw;let t=e.getContext(`2d`),n=iw/aw,r=iw/2,i=c(23),a=e=>n*(8+17*(1-e)**.7*(.86+.14*Math.sin(e*9)))*(.55+.45*Math.min(1,e/.025)),o=e=>n*285*(1+.01*Math.sin(e*5.1+1)+.006*Math.sin(e*13+2)-.012*e);t.strokeStyle=t.fillStyle=tw,t.lineCap=`round`,t.lineJoin=`round`;for(let e=0;e<64;e++){let s=(e+.5)/64-.5,c=.28+.62*i()-.3*Math.abs(s)*i(),l=e=>e<c?1:Math.max(0,1-(e-c)/(1.03-c)),u=.5+.45*i(),d=i()*6.28;t.lineWidth=Math.max(1,n*17/64*2.1);let f=!1;for(let e=0;e<=720;e++){let c=e/720,p=l(c),m=f?i()>.004+.13*(1-p):i()<.02+.3*p,h=(-90+c*$C)*Math.PI/180,g=o(c)+s*a(c)+Math.sin(c*40+d)*.4*n,_=r+g*Math.cos(h),v=r+g*Math.sin(h);m&&!f?(t.globalAlpha=u*(.45+.55*p),t.beginPath(),t.moveTo(_,v)):m&&t.lineTo(_,v),f&&(!m||e===720)&&t.stroke(),f=m}}t.globalAlpha=.9;for(let e=0;e<9;e++){let a=(-90+e*.5-1)*Math.PI/180,s=o(0)+(i()-.5)*6*n;t.beginPath(),t.arc(r+s*Math.cos(a),r+s*Math.sin(a),n*(4.5+7*i()),0,Math.PI*2),t.fill()}t.globalAlpha=.7;for(let e=0;e<6;e++){let e=(-98+i()*12)*Math.PI/180,a=o(0)+(10+i()*26)*n*(i()<.5?1:-1);t.beginPath(),t.arc(r+a*Math.cos(e),r+a*Math.sin(e),n*(.5+1.3*i()),0,Math.PI*2),t.fill()}return e}var sw=18;function cw(e){let t=c(31+e*7),n=[];for(let e=0;e<260;e++){let e=t()<.55,r=e?t()<.5?sw+t()*10:228+t()*10:sw+t()*220,i=sw+t()*220,a=.25+.6*t(),o=t()<.5;n.push([o?i:r,o?r:i,1+t()*(e?4:2.2),a])}return n}function lw(e){let t=document.createElement(`canvas`);t.width=t.height=256;let n=t.getContext(`2d`);n.fillStyle=nw,n.beginPath(),n.roundRect(sw,sw,220,220,22),n.fill(),n.globalCompositeOperation=`destination-out`;let r=ie[xe[e]];if(r){let e=153.6/232;n.setTransform(e,0,0,e,128-150*e,128-r.h/2*e),n.fill(new Path2D(r.d)),n.setTransform(1,0,0,1,0,0)}for(let[t,r,i,a]of cw(e))n.globalAlpha=a,n.beginPath(),n.arc(t,r,i,0,Math.PI*2),n.fill();return t}var uw=(e,t)=>{let n=new _o(e);return n.colorSpace=Jt,n.anisotropy=t,n};function dw(e,t,n){let r={transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,roughness:.9,metalness:0},i={value:0},a=new Io({map:uw(ow(),t),...r}),o=e=>t=>{t.uniforms.uDone=e,t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uDone;`).replace(`#include <map_fragment>`,`#include <map_fragment>
        {
          vec2 d = vMapUv - 0.5;
          float turn = fract(atan(d.x, d.y) / 6.2831853 + 1.0 + 6.0 / 360.0);
          diffuseColor.a *= 1.0 - smoothstep(uDone, uDone + 0.007, turn);
        }`)};a.onBeforeCompile=o(i);let s=QC*aw/285,c=new Z(new wo(s,s),a);c.rotation.x=-Math.PI/2,c.position.y=4e-4,c.receiveShadow=!0,c.renderOrder=2;let l=new zr;l.visible=!1,l.rotation.y=Math.PI,l.add(c);let u=new wo(1,1),d=rw.map((e,i)=>{let a=(-90+(i===rw.length-1?ew:n[i])*$C)*Math.PI/180,s=new Io({map:uw(lw(i),t),...r,opacity:0});s.onBeforeCompile=o({value:1}),s.color.setScalar(.5);let c=new Z(u,s);return c.rotation.set(-Math.PI/2,0,Math.PI-e*Math.PI/180),c.position.set(QC*Math.cos(a),6e-4,QC*Math.sin(a)),c.receiveShadow=!0,c.renderOrder=3,l.add(c),{mesh:c,material:s}});e.add(l);let f=QC*.125;return{update(e,t,n){l.visible=e>.002,l.visible&&(i.value=t,a.opacity=e,d.forEach(({mesh:t,material:r},i)=>{let a=n[i];t.visible=a>.002,r.opacity=a*e,t.scale.setScalar(f*(1+.5*(1-a)*(1-a)))}))},dispose(){for(let e of[a,...d.map(e=>e.material)])e.map?.dispose(),e.dispose();c.geometry.dispose(),u.dispose()}}}var fw=1024,pw=Math.round(fw/pe),mw=.07,hw=.035,gw=`
  uniform float open;
  varying vec2 vUv;
  varying float vShade;
  void main() {
    vUv = uv;
    vec3 p = position;
    // it hangs from its top edge (y = 0.5); below the unrolled length the paper is still wound on the roller
    float edge = 0.5 - open;
    vShade = 1.0;
    if (p.y < edge) {
      float s = edge - p.y;
      float r = 0.022 + 0.004 * s;
      float a = s / r;
      p.y = edge - r * sin(a);
      p.z = -r * (1.0 - cos(a));
      vShade = 0.72 + 0.28 * cos(a);
    }
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`,_w=`
  uniform sampler2D map;
  uniform sampler2D relief;
  varying vec2 vUv;
  varying float vShade;
  void main() {
    vec3 paper = gl_FrontFacing ? texture2D(map, vUv).rgb * vec3(0.9, 0.88, 0.84) : vec3(0.62, 0.57, 0.48);
    vec2 f = vUv * vec2(1.0, ${(1/pe/3.1).toFixed(4)}) * 1.6;
    float e = 0.003;
    float h = texture2D(relief, f).r;
    float slope = (texture2D(relief, f + vec2(e, 0.0)).r - h) - (texture2D(relief, f + vec2(0.0, e)).r - h);
    float light = 0.97 + 0.04 * (1.0 - vUv.x) + 0.04 * vUv.y - 1.1 * slope;
    gl_FragColor = vec4(paper * vShade * light, 1.0);
    #include <colorspace_fragment>
  }
`,vw=`
  varying vec3 vNormalV;
  void main() {
    vNormalV = normalMatrix * normal;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,yw=`
  uniform vec3 colour;
  uniform float gloss;
  varying vec3 vNormalV;
  void main() {
    vec3 n = normalize(vNormalV);
    const vec3 LAMP = vec3(-0.46, 0.52, 0.72);
    float d = max(dot(n, LAMP), 0.0);
    float s = pow(max(dot(n, normalize(LAMP + vec3(0.0, 0.0, 1.0))), 0.0), 26.0) * gloss;
    gl_FragColor = vec4(colour * (0.62 + 0.5 * d) + s, 1.0);
    #include <colorspace_fragment>
  }
`;function bw(e){let t=document.createElement(`canvas`);t.width=fw,t.height=pw;{let e=t.getContext(`2d`);e.fillStyle=lC,e.fillRect(0,0,fw,pw);let n=c(11);for(let t=0;t<2600;t++){let t=n()*fw,r=n()*pw,i=n()*Math.PI,a=5+n()*18;e.strokeStyle=n()<.5?`rgba(120,100,70,0.06)`:`rgba(255,255,250,0.10)`,e.lineWidth=1+n(),e.beginPath(),e.moveTo(t,r),e.lineTo(t+Math.cos(i)*a,r+Math.sin(i)*a),e.stroke()}let r=pw*mw,i=fw*hw;e.fillStyle=uC,e.fillRect(0,0,fw,r),e.fillRect(0,pw-r,fw,r),e.fillRect(0,0,i,pw),e.fillRect(988.16,0,i,pw),e.fillStyle=`rgba(26,24,20,0.30)`,e.fillRect(i,r,fw-2*i,2),e.fillRect(i,pw-r-2,fw-2*i,2),e.fillRect(i,r,2,pw-2*r),e.fillRect(986.16,r,2,pw-2*r)}let n=new _o(t);n.colorSpace=Jt,n.anisotropy=e;let r=new _o(vC().bump);r.wrapS=r.wrapT=De;let i=new Po({vertexShader:gw,fragmentShader:_w,uniforms:{map:{value:n},relief:{value:r},open:{value:0}},side:2,transparent:!0}),a=new zr;a.visible=!1;let o=new Z(new wo(pe,1,1,160),i);o.frustumCulled=!1;let s=(e,t)=>new Po({vertexShader:vw,fragmentShader:yw,uniforms:{colour:{value:new X(e)},gloss:{value:t}},transparent:!0}),l=s(`#2a1d15`,.35),u=s(`#cdbf9f`,.2),d=new Co(.011,.011,pe*1.02,16);d.rotateZ(Math.PI/2);let f=new Co(.02,.02,pe*1.06,24);f.rotateZ(Math.PI/2);let p=new Co(.026,.026,.045,24);p.rotateZ(Math.PI/2);let m=new Z(d,l);m.position.set(0,.5,.005);let h=new zr;h.add(new Z(f,l));for(let e of[-1,1]){let t=new Z(p,u);t.position.x=e*(pe*.53+.0225),h.add(t)}let g=new Z(new wo(pe*1.12,1.12),new Po({uniforms:{open:i.uniforms.open},vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
        uniform float open;
        varying vec2 vUv;
        void main() {
          vec2 d = abs(vUv - 0.5) * 2.0;
          float a = (1.0 - smoothstep(0.78, 1.0, d.x)) * (1.0 - smoothstep(0.78, 1.0, d.y));
          // (only as far down as the paper has come)
          a *= smoothstep(1.0 - open - 0.06, 1.0 - open + 0.06, vUv.y);
          gl_FragColor = vec4(0.0, 0.0, 0.0, 0.2 * a);
        }`,transparent:!0,depthWrite:!1}));g.position.set(.03,-.04,-.06),g.frustumCulled=!1,o.renderOrder=1,m.renderOrder=2,h.traverse(e=>e.renderOrder=2),a.add(g,o,m,h);let _=.5;return{group:a,update(e,t){if(a.visible=e>.002&&_e.width>1,!a.visible)return;let n=.03+.97*e;i.uniforms.open.value=n,h.position.set(0,.5-n,-(.022+.004*(1-e)));let r=t.projectionMatrix.elements,o=(_e.left+_e.width/2)/window.innerWidth*2-1,s=1-(_e.top+_e.height/2)/window.innerHeight*2;a.scale.setScalar(_e.height/window.innerHeight*2*_/r[5]),a.position.set((o+r[8])*_/r[0],(s+r[9])*_/r[5],-.5).applyMatrix4(t.matrixWorld),a.quaternion.copy(t.quaternion)},dispose(){n.dispose(),r.dispose(),i.dispose(),o.geometry.dispose();for(let e of[d,f,p])e.dispose();l.dispose(),u.dispose(),g.geometry.dispose(),g.material.dispose()}}}var xw=new J(0,1,0),Sw={turn:270*Math.PI/180,over:.04},Cw=e=>1-(1-t(e))**3,ww=e=>Sw.turn*(1-Cw(e)),Tw=.08;function Ew(e){let t=new Set,n=e=>{let n=e;n?.isTexture&&!n.isRenderTargetTexture&&t.add(n)};for(let t of e)t.traverse(e=>{let t=e.material;for(let e of t?Array.isArray(t)?t:[t]:[]){for(let t of Object.values(e))n(t);let t=e.uniforms;if(t)for(let{value:e}of Object.values(t))(Array.isArray(e)?e:[e]).forEach(n)}});return t}var Dw={noted:.3,sent:.6},Ow=300;async function kw(a){let c=new Td({canvas:a.canvas,antialias:!0,powerPreference:`high-performance`});c.debug.checkShaderErrors=!1,c.shadowMap.enabled=!0,c.shadowMap.autoUpdate=!1,c.localClippingEnabled=!0;let d=Math.min(8,c.capabilities.getMaxAnisotropy()),p=new qr;p.background=Rf(.028,.032,.024);let m=new Fs(20,1,.01,40),g=new Fs,v=a.phone()?`phone`:`desk`,y=Ce(yx(v)),S=Xm(),C=S.then(e=>G_(cy(e))),T=new ms,k=0;T.onProgress=(e,t,n)=>a.onProgress(k=Dd(t,n,k));let j=Promise.all([Zm(T,d,S),yf(),rx(T,d)]);await we();let N=$m(c),[P,,ee]=await j;await we(),p.environment=N(P.hdr),p.environmentRotation.set(0,Math.PI/2,0),await we(),Lf(),await we();let F=await S_(p,c,d);await we();let ie=bg(p,P);await we();let ae=new Set;for(let e of[`ame`,`sumi`])for(let t of ie.CLAY_PARTS){let n=ie.clones[e][t].material;for(let e of[n.map,n.roughnessMap])e&&Dm(e)&&ae.add(e)}let I=ae.size===0,se=!1,ue=async()=>{se=!0,Hm(ae);for(let e of ae)if(await Wm(e),ln||(await Km(c,e,Te),await Te(),ln))return;I=!0,await km(),Tm()},L=bx(p,ee),{main:R,pivot:pe}=ie;for(let e of Object.values(R))e.traverse(e=>e.layers.enable(1));for(let e of[F.sun,F.fill])e.layers.enable(1);let me=j_(R),_e=F_(R);await we();let be=await Ty(R.bowl,R.lid,P,c,d,C);await we(),R.spoon.geometry.computeBoundingBox();let xe=new J(0,R.spoon.geometry.boundingBox.max.y-.006,0),B=A(`sift`),V={tip:new J,centre:new J,start:new J,ahead:new J,angle:0},Ee=new J,De=t=>{if(t<B[1]||t>B[1]+B[2])return null;let n=t-B[1],r=uy*Math.sqrt(Math.max(0,1-e(`mound`,t)));R.spoon.position.y+=r,R.spoon.updateWorldMatrix(!0,!1),V.tip.copy(xe).applyMatrix4(R.spoon.matrixWorld),Ee.copy(xe).applyQuaternion(R.spoon.quaternion).add(R.spoon.position).sub($v(n)),Ee.y-=r;let i=R.spoon.parent;V.start.copy(Ee),V.centre.copy(Ee).add(new J(-Uv.r,0,0)),V.ahead.copy(V.centre).add(new J(Math.cos(.3)*Uv.r,0,Math.sin(.3)*Uv.r));for(let e of[V.start,V.centre,V.ahead])i.localToWorld(e);return V.angle=n*Uv.rate,V},Oe=O_([R]),ke=OS(p);await we();let U=await tb(c,p,R,F.sweep,P.shapes,be.surface);await we();let Ae=ZC(c),je=new ci,Me=!1,Ne=NaN,Pe=0,Fe=new Y,Ie=Qf(c,p,m,()=>U.draw(),()=>U.glow()),Le=KC();Fx(`chashaku>sift`,...Le.lit);let Re=()=>Ce(Ix(P.poses,P.shapes)),ze=Jx(qx(await Re(),`chashaku`,Le.frames));await we();let Be=Jx(qx(zx(P.poses,await Re()),`chashaku`,Le.framesPhone)),W=mS();await we();let Ve=jg(a.overlay,R,P.shapes.rest);await document.fonts?.ready;let He=a.titles.map(e=>({el:e,mesh:new xf(e,m)}));await we();let Ue=await WS(),We=new qr;We.add(...He.map(e=>e.mesh.mesh),Ue.mesh);let Ge=a.footer?cp(a.footer):null;Ge?.layout(),await we();let Ke=await bw(d);await we();let qe=dw(p,d,ce.map(([,e])=>(e-z[0])/(z[1]-z[0]))),Je=new qr;Je.add(Ke.group),await we();let Ye=await xC(d,F.streak);p.add(Ye.group),await we();let Xe=n.ring[0][0],Ze=Ue.head-.5,Qe=(()=>{let e=x(Xe),t=Ue.centres[0]-Ze,n=(2-t/3)/(x(425)-e),r=t/(1.5*n);return i=>{let a=x(i)-e;return a<=0?Ze:a<r?Ze+2*n*a-n*a*a/(2*r):Ze+t+n*(a-r)}})(),$e={light:new X(H.light),dark:new X(H.bg)},et=p.background,tt=Rf(.42,.45,.39),nt=new Fs;R.chasen.geometry.computeBoundingBox(),R.holder.geometry.computeBoundingBox();let rt=[[`chasen`,R.chasen.geometry.boundingBox.max.y],[`holder`,R.holder.geometry.boundingBox.min.y]],it=new Map,at=(e,t,n,r)=>{let i=(t?Be:ze).chasen;wS(nt,e,null,n),r.set(0,0);let a=new J;for(let[e,t]of rt)a.set(0,t,0).applyQuaternion(i.parts[e].q).add(i.parts[e].p).project(nt),r.x+=a.x/2,r.y+=a.y/2;return r},ot=(e,t)=>{let n=`${e}/${t.toFixed(3)}`,r=it.get(n);if(!r){let i=(e?Be:ze).chasen;r=at(i.cam,e,t,new q),it.set(n,r)}return r},st=l(`chasen`),ct=mS().cam,lt=new q,ut=new q,dt=(e,t,n)=>{let r=t?Be:ze;uS(Math.min(e,st),r,ct),at(ct,t,n,lt);let a=1-i((x(e)-x(st))/36);return e<=st||a<=0?lt:(ut.copy(lt),uS(e,r,ct),at(ct,t,n,lt).sub(ut).multiplyScalar(a).add(ut))},ft=.72,pt={desk:ze.orbit.cam.d/ft,phone:Be.orbit.cam.d/(.62*ft)},mt=new ra({colorWrite:!1}),ht=ze.closed.parts,gt=ht.lid.p.clone().sub(ht.bowl.p).applyQuaternion(ht.bowl.q.clone().invert()),_t=new J,vt=new Hn,yt=(e,n)=>{_t.copy(e.lid.position).sub(e.bowl.position).applyQuaternion(vt.copy(e.bowl.quaternion).invert());let r=_t.distanceTo(gt),i=r<.001&&n<.001;e.holder.visible=e.chasen.visible=!i;let a=n<.001?t(1-r/.004):0;for(let t of[e.bowl,e.lid])t.material.userData.seam.value.z=a},bt=[NaN,NaN],xt=0,St=new ci,Ct=0,wt=new J,Tt=new J,Et=new Hn,Dt=e=>{if(e!==0){Et.setFromAxisAngle(xw,e);for(let e of yg)R[e].position.applyQuaternion(Et),R[e].quaternion.premultiply(Et)}},Ot=!1,kt=``,At=ve(),jt=[],Mt=-1/0,Nt=Array.from({length:8},()=>({from:-1/0,glaze:`kinari`})),Pt=new J,Ft=new J,It=new J,Lt=new J(0,.0935,0),Rt=new J,zt={x:0,y:0},Bt=!1,Vt=null,Ht={x:0,y:0},Ut=new J,Wt=new J,Gt=new J,Kt=new Hn,qt=new Hn,Jt=[1,.85,.7,.6,.5],Yt={w:1,h:1,ratio:1},Xt=0,Zt=0,Qt=0,$t=0,en=0,tn={step:-1,at:0,s:0},nn=()=>{let e=0;for(;e<Jt.length-1&&Yt.ratio*Jt[e+1]>=1;)e++;return e},rn=()=>{Xt=Math.min(Xt,nn()),c.setPixelRatio(Yt.ratio*Jt[Xt]),c.setSize(Yt.w,Yt.h,!1),Ie.setSize(Yt.w,Yt.h);let e=c.getPixelRatio();U.setSize(Math.round(Yt.w*e),Math.round(Yt.h*e))},an=(e,t,n)=>{e>Xt&&Object.assign(tn,{step:Xt,at:t,s:n}),Xt=e,Zt=Qt=$t=en=0,rn()},on=!1,sn=wf(c),cn=[],ln=!1,G=(e,t,n)=>{if(on||e<=0||e>.25||(Zt+=e,Qt++,e>1/52&&$t++,Zt<1))return;let r=Zt/Qt;en=$t<=Qt*.1?en+Zt:0,Zt=Qt=$t=0;let i=t-tn.at>10&&Math.abs(n-tn.s)>120;r>1/52&&Xt<nn()?an(Xt+1,t,n):en>=3&&Xt>0&&(tn.step!==Xt-1||t-tn.at>30||i)&&an(Xt-1,t,n)},K={};function un(n,i,d,v=0,y=K){let{depart:x}=y;G(i,d,n),Pe=t((n-_[0])/(_[1]-_[0]));let S=Pe>0&&Pe<1,C=a.phone(),w=a.still(),T=C?Be:ze;if(xS(n,T,W,R,pe),x!==void 0&&iS(T,x,W.cam),W.wall=Le.wall(n,W.wall),W.env=Le.env(n,W.env),Le.spoon(n,T.chashaku.parts.spoon,T.sift.parts.spoon,R.spoon),S&&(R.spoon.parent?.updateWorldMatrix(!0,!1),Fe.compose(T.furui.parts.spoon.p,T.furui.parts.spoon.q,R.spoon.scale),R.spoon.parent&&Fe.premultiply(R.spoon.parent.matrixWorld)),!w){let{round:e,done:t,through:r}=pS(n,T),i=(r>0&&r<1?Ud(r,t,e):0)+ww(a.entry());Dt(i)}!se&&!on&&(a.entry()>=1||n>=2205-Ow)&&ue();let k=n>=2205&&(I||on);if(k!==Ot&&ie.glazeWave(Ot=k),Ot){let e=ye(n),t=`${e.from}>${e.to}`;for(let n of ie.CLAY_PARTS){let r=ie.wave(n);t!==kt&&r.setGlazes(e.from,e.to),r.front.value.set(e.front,.012,d,w?0:Math.sin(Math.PI*e.t))}kt=t;let r=(de(n)+h(n))%(2*Math.PI);Dt(r)}wt.lerp(Tt.set(0,0,0),1-Math.exp(-i*3));let A=a.canvas.clientWidth||window.innerWidth,j=a.canvas.clientHeight||window.innerHeight,N=C||W.cam.fit===`VERTICAL`?0:1-r(t((n-l(`closed`))/(f(`centre`)-l(`closed`)))),ee=CS+Math.max(0,A/j-CS)*N;wS(m,W.cam,wt,A/j,ee);for(let e of At(n,on))jt.push(e);w&&(jt.length=0),d<Mt&&(Mt=-1/0);let ae=e=>d>=e.from&&d-e.from<he.lasts;for(;jt.length>0&&d-Mt>=he.apart;){let e=Nt.find(e=>!ae(e));if(!e)break;e.from=Mt=d,e.glaze=jt.shift()}let ve=jt.length>0;Nt.forEach((e,t)=>{let n=ge(w?0:(d-e.from)/he.lasts);ve||=n.strength>0,F.ripple(t,n.radius,n.strength,H[e.glaze])}),F.ripplesAt(R.bowl.position.x,R.bowl.position.z,ve),N>0&&(m.projectionMatrix.elements[9]+=(Math.min(A/j,ee)/CS-1)*N,m.projectionMatrixInverse.copy(m.projectionMatrix).invert());let xe=w||on?1:a.entry(),B=Math.max(1-Cw(xe),w?0:oe(n));if(B>0){m.updateMatrixWorld();let e=Eg(R.bowl).min.y,t=0,n=2;for(let r=0;r<20;r++){let r=(t+n)/2;Rt.set(0,e+r,0).project(m).y<1+Sw.over?t=r:n=r}for(let e of yg)R[e].position.y+=n*B}let Ce=o(n,C,u(j)),V=o(n,!1)?.weight??0;if(V>1e-4||Ce&&Ce.weight>1e-4){let e=ot(C,A/j),t=dt(n,C,A/j),r=Ce?.weight??0;m.projectionMatrix.elements[8]+=(t.x-e.x)*V+(e.x-(Ce?.x??0))*r,m.projectionMatrix.elements[9]+=(t.y-e.y)*V+(e.y-(Ce?.y??0))*r,m.projectionMatrixInverse.copy(m.projectionMatrix).invert()}v!==0&&(m.projectionMatrix.elements[9]+=2*v/j,m.projectionMatrixInverse.copy(m.projectionMatrix).invert());let we=1-(1-te.laid)*r(t((n-f(`laid`)+16)/16))*r(t((l(`laid`)+10-n)/16));m.updateMatrixWorld(),g.copy(m),Ht=ne(Ht,w?{x:0,y:0}:{x:zt.x*we,y:zt.y*we},i),Math.abs(Ht.x)+Math.abs(Ht.y)>1e-5&&(Ut.copy(W.cam.T).add(wt),Kt.setFromAxisAngle(Gt.set(0,1,0),-Ht.x*te.yaw),qt.setFromAxisAngle(Gt.set(1,0,0).applyQuaternion(m.quaternion),-Ht.y*te.pitch),Kt.multiply(qt),Wt.copy(m.position).sub(Ut).applyQuaternion(Kt),m.position.copy(Ut).add(Wt),m.quaternion.premultiply(Kt),m.updateMatrixWorld());let Te=le(n).open,Ee=C?0:Te;if(qe.update(Te,t((n-z[0])/(z[1]-z[0])),ce.map(([,e],r)=>t((n-(r===3?e-24:e-6))/8))),!w){let e=.0013*W.cam.d;Pt.set(1,0,0).applyQuaternion(m.quaternion).multiplyScalar(Math.sin(d*.31)*e),Ft.set(0,1,0).applyQuaternion(m.quaternion).multiplyScalar(Math.sin(d*.23+1.3)*e*.7),m.position.add(Pt).add(Ft),m.updateMatrixWorld()}F.sun.intensity=o_*W.key,p.environmentIntensity=W.env;let Re=e(`thermal`,n)%2,Xe=e(`wire`,n),nt=e(`whisk`,n);if(xt++,nt>.001){Ct+=i*2*Math.PI*4.2;let e=ry(Ct,w?0:nt);R.chasen.position.x+=e.x,R.chasen.position.z+=e.z,R.chasen.rotateZ(e.tilt)}let rt=e(`level`,n),it=e(`mound`,n),at=n>=D[0]&&n<=D[1]?t((rt-e(`level`,n-3))/.05):0;be({level:rt,foam:e(`foam`,n),melt:n<1150?1:e(`melt`,n),press:De(n),mound:it,plate:n>b[0]&&n<b[1]?1-it:0,pour:at,poured:jd(n),whisk:w?0:nt,hot:t((rt-.9)/.4)*+(n<2205),sun:W.sun,sunLight:F.sun.intensity,dim:Se.dusk(Re),made:n<O,phase:Ct,solve:!(nt>.5&&xt&1),time:d,camera:m});let st=n>b[0]&&n<b[1]?r(t(it/.06))*(1-r(t((it-.9)/.1))):0;ke.update(st,R.lid.position.y+P.shapes.rest.sieve_y-.001,Eg(R.bowl).min.y+.012,w?0:d,W.sun,m,c.domElement.height);let ct=e(`cut`,n),lt=ct*Math.PI/2;ie.cutA.normal.set(0,0,-1),ie.cutA.constant=0,ie.cutB.normal.set(-Math.sin(lt),0,Math.cos(lt)),ie.cutB.constant=0,ct<.001&&(ie.cutB.normal.set(0,0,1),ie.cutB.constant=1);for(let e of ie.sections)e.visible=ct>.001;m.getWorldDirection(It);let ut=Lt.clone().sub(m.position).dot(It)+Tw;for(let{el:e,mesh:n}of He){let r=parseFloat(e.style.getPropertyValue(`--rise`)),i=w?NaN:parseFloat(e.style.getPropertyValue(`--leave`));n.sync(Math.max(.2,ut),Number.isNaN(i)?parseFloat(getComputedStyle(e).opacity)||0:1,Number.isNaN(r)?1:r,Number.isNaN(i)?0:t(i/M))}let ft=s(n),ht=ft>=0?E[ft][0]:null,gt=ht===`laid`&&!C&&a.mouse()&&!on;_e.update(gt?Vt:null,m,i,d,w);for(let e of[`bowl`,`lid`,`spoon`])R[e].visible=xe>0;yt(R,ct),xe<=0&&(R.holder.visible=R.chasen.visible=!1),me.update(ct,rt>.9);let _t=ct*7+e(`mound`,n)*3+rt+W.sun.x+W.sun.y*3+W.sun.z*5+W.wall;St.makeEmpty();for(let e of yg){let t=R[e];t.visible&&St.union(Eg(t)),_t+=+!!t.visible+t.position.x*11+t.position.y*13+t.position.z*17+t.quaternion.x*19+t.quaternion.y*23+t.quaternion.w*29}{let e=Le.open(n);Le.place(Ye.group,W.wall),Ye.update(e,w?0:d,w?null:{x:zt.x,y:zt.y,camera:m,dt:i},Le.swing(n));let t=e*JS.long;Le.sun(n,F.streak,t,W.sun,C)}L.update(n,C,w?0:i,w||!Bt?null:{x:zt.x,y:zt.y,camera:m},g,W.sun);let vt=+!!k;F.aim(W.sun,W.window,W.openK,W.wall,St,vt),$h(W.sun,W.glint,.8+.28*W.env),_t!==bt[vt]&&!(nt>.5&&!(xt&1))&&(F.shadows.update(p,vt),bt[vt]=_t),F.shadows.use(vt);let Et=e(`light`,n)>.5;F.sweep.visible=!Et,Et||(F.occlude(Oe.list()),F.sheets(L.sheets(),W.sun)),p.background=Et?tt:et;let Jt=e(`veil`,n);U.update(m,{thermal:Re,wire:S?1:Xe,veil:Jt,veilColor:n<1150?$e.light:$e.dark,marks:!C,holes:e(`holes`,n),cross:S?Pe:-1,spoonAt:S?Fe:null});let Yt=U.covers({thermal:Re,wire:Xe,veil:Jt});Me=n===Ne&&!ve&&!_e.moving&&nt<=.001&&st<=.001&&at<=.001&&Re+Xe+Jt<=.001,Ne=n,Me&&(je.makeEmpty(),R.chasen.visible&&je.union(Eg(R.chasen)));let Xt=Qe(n);if(Ue.update(Xt,Xt-Ze,e(`ring`,n),W.cam.T.y,W.cam.d/(C?pt.phone:pt.desk),C),Ie.render(i,Yt,r(t((n-f(`photos`))/12)),y.ground===void 0?-2:fe(y.ground)),He.some(e=>e.mesh.mesh.visible)||Ue.mesh.visible){let e=p.background;c.autoClear=!1,c.clearDepth(),p.background=null,p.overrideMaterial=mt;let t=m.layers.mask;m.layers.set(1),c.render(p,m),m.layers.mask=t,p.overrideMaterial=null,p.background=e,c.render(We,m),c.autoClear=!0}return Ke.update(Ee,m),Ke.group.visible&&(c.autoClear=!1,c.render(Je,m),c.autoClear=!0),Ae.apply(Me?je:null,m,i,Ie.clock()),Ve.update(ht,ct,m,C,{thermal:Se.spots(Re),marks:re.marks(Xe)},n,a.mouse()?_e.named:null),Ge&&y.ground!==void 0&&Ge.draw(c,fe(y.ground),y.shown??0),{index:W.index}}let dn=async(e,t)=>{let n=new Map,r=new Set,i=new WeakMap,a=[],o=0,s=c.renderBufferDirect,l=c.render,u=null;c.render=(e,t)=>{let n=u;u=e;try{l.call(c,e,t)}finally{u=n}},c.renderBufferDirect=(e,t,s,l,d)=>{let f=c.getRenderTarget(),m=l,h=t===null,g=h?`${m.type}${m.side}.${m.map?.id}.${m.alphaMap?.id}.${m.alphaTest}`:l.id,_=`${d.id}/${g}/${l.side}/${+!!f}/${c.toneMapping}`,v=f?i.get(f):0;v===void 0&&i.set(f,v=++o);let y=`${_}/${v}/${s.id}`;if(r.has(y))return;r.add(y);let b=l;h&&!n.has(_)&&(b=l.clone(),b.clipShadows||(b.clippingPlanes=null),cn.push(b)),a.push({key:_,camera:e,scene:t??u??p,object:d,geometry:s,material:b,side:l.side,target:f,tone:c.toneMapping,shadow:h})};let d=e=>c.properties.get(e).currentProgram,f=e=>{let{object:t,material:n}=e,r=t.material,i=c.toneMapping,a=n.side,o=t.children;c.setRenderTarget(e.target),c.toneMapping=e.tone,t.material=n,n.side=e.side,t.children=[];try{c.compile(t,e.camera,e.scene);let r=d(n);return t.children=o,!e.shadow&&o.length&&c.compile(t,e.camera,e.scene),r}finally{t.children=o,t.material=r,c.toneMapping=i,c.setRenderTarget(null),n.side!==a&&(n.side=a,n.needsUpdate=!0)}},m=performance.now(),h=async()=>{performance.now()-m<6||(await Te(),m=performance.now())};try{for(let[r,i]of e.entries()){if(ln)return;i();let o=a;a=[];for(let e of o){let t=n.get(e.key);t||n.set(e.key,e.material);let r=t?d(t):f(e);r&&sn.add({program:r,object:e.object,geometry:e.geometry,material:t??e.material,side:e.side,target:e.target}),await h()}t((r+1)/e.length),await h()}}finally{c.renderBufferDirect=s,c.render=l}},fn=()=>new Set([...Ew([p,We,Je]),...jm(T)].filter(e=>!ae.has(e)));return{frame:un,resize(e,t,n){Object.assign(Yt,{w:e,h:t,ratio:n}),rn();for(let e of He)e.mesh.layout();Ge?.setSize(e,t),Ge?.layout(),Ge?.ink(c)},relayout:()=>{for(let e of He)e.mesh.layout();Ge?.layout(),Ge?.ink(c)},aim(e,t){zt={x:e,y:t},Bt=e!==0||t!==0},point(e){Vt=e},async compile(){Hm(fn()),await be.frothed(),await Te()},async warm(e){let r=new Set,i=e=>r.add(Math.round(t(e,0,w)));for(let e=0;e<=w;e+=48)i(e);for(let e of Object.values(n))for(let[t]of e)i(t+2);for(let[,e,t]of E)i(e),i(e+t/2),i(e+t);i((n.thermal[2][0]+n.thermal[3][0])/2);let o=[...r].sort((e,t)=>e-t),s=a.phone()?`phone`:`desk`;await L.flyAhead(s,s===v?y:Ce(yx(s))),on=!0;let l=o.map((e,t)=>()=>un(e,1/60,t/60));if(Ge&&l.push(()=>void Ge.noted(c)),await dn(l,t=>e(Dw.noted*t)),ln)return;(a.place()>=2205-Ow||Fm())&&(ae.clear(),I=!0);let u=fn();Hm(u);let d=0;for(let t of u){if(ln)return;sn.pay(),await Wm(t),await Km(c,t,Te),await Te(),e(Dw.noted+(Dw.sent-Dw.noted)*++d/u.size)}await km(ae),Tm();let f=sn.owed.length;for(;!ln&&sn.owed.length;)sn.pay()?await Te():await new Promise(e=>setTimeout(e,8)),e(Dw.sent+(1-Dw.sent)*(1-sn.owed.length/f));if(!ln){c.setScissor(0,0,1,1),c.setScissorTest(!0);try{un(0,1/60,0),await Te(),Ae.warm()}finally{c.setScissorTest(!1)}on=!1}},dispose(){ln=!0,Um(T),sn.dispose();for(let e of cn)e.dispose();for(let e of He)e.mesh.dispose();Ge?.dispose(),Ue.dispose(),Ye.dispose(),Ke.dispose(),qe.dispose(),U.dispose(),me.dispose(),_e.dispose(),Ae.dispose(),ke.dispose(),F.shadows.dispose(),L.dispose(),Ie.dispose(),c.dispose()}}}export{Sw as ENTRY,$f as FOOTER_PARTS,kw as createFilmScene,If as crossField,Lf as drawCrossField};