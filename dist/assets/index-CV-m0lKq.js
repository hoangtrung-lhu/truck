(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const _a="170",ph=0,Ha=1,mh=2,_l=1,xl=2,Un=3,Vn=0,Zt=1,qt=2,ii=0,Gi=1,Ga=2,Va=3,Wa=4,gh=5,xi=100,_h=101,xh=102,vh=103,yh=104,Mh=200,Sh=201,bh=202,Eh=203,To=204,wo=205,Th=206,wh=207,Ah=208,Rh=209,Ch=210,Lh=211,Ph=212,Ih=213,Dh=214,Ao=0,Ro=1,Co=2,qi=3,Lo=4,Po=5,Io=6,Do=7,vl=0,Nh=1,Uh=2,si=0,Fh=1,Oh=2,Bh=3,yl=4,kh=5,zh=6,Hh=7,Xa="attached",Gh="detached",Ml=300,Ki=301,Yi=302,Ls=303,No=304,Pr=306,cn=1e3,yn=1001,wr=1002,Kt=1003,Sl=1004,bs=1005,Ct=1006,vr=1007,Mn=1008,Wn=1009,bl=1010,El=1011,Ps=1012,xa=1013,yi=1014,Ht=1015,nn=1016,va=1017,ya=1018,$i=1020,Tl=35902,wl=1021,Al=1022,sn=1023,Rl=1024,Cl=1025,Vi=1026,Zi=1027,Ir=1028,Ma=1029,Ll=1030,Sa=1031,ba=1033,yr=33776,Mr=33777,Sr=33778,br=33779,Uo=35840,Fo=35841,Oo=35842,Bo=35843,ko=36196,zo=37492,Ho=37496,Go=37808,Vo=37809,Wo=37810,Xo=37811,qo=37812,Ko=37813,Yo=37814,$o=37815,Zo=37816,jo=37817,Jo=37818,Qo=37819,ea=37820,ta=37821,Er=36492,na=36494,ia=36495,Pl=36283,sa=36284,ra=36285,oa=36286,Is=2300,Ds=2301,kr=2302,qa=2400,Ka=2401,Ya=2402,Vh=2500,Wh=0,Il=1,aa=2,Xh=3200,qh=3201,Dl=0,Kh=1,vn="",Tt="srgb",It="srgb-linear",Dr="linear",gt="srgb",bi=7680,$a=519,Yh=512,$h=513,Zh=514,Nl=515,jh=516,Jh=517,Qh=518,eu=519,ca=35044,Za="300 es",kn=2e3,Ar=2001;class is{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ja=1234567;const ws=Math.PI/180,ji=180/Math.PI;function _n(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gt[s&255]+Gt[s>>8&255]+Gt[s>>16&255]+Gt[s>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]).toLowerCase()}function kt(s,e,t){return Math.max(e,Math.min(t,s))}function Ea(s,e){return(s%e+e)%e}function tu(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function nu(s,e,t){return s!==e?(t-s)/(e-s):0}function As(s,e,t){return(1-t)*s+t*e}function iu(s,e,t,n){return As(s,e,1-Math.exp(-t*n))}function su(s,e=1){return e-Math.abs(Ea(s,e*2)-e)}function ru(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function ou(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function au(s,e){return s+Math.floor(Math.random()*(e-s+1))}function cu(s,e){return s+Math.random()*(e-s)}function lu(s){return s*(.5-Math.random())}function hu(s){s!==void 0&&(ja=s);let e=ja+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function uu(s){return s*ws}function du(s){return s*ji}function fu(s){return(s&s-1)===0&&s!==0}function pu(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function mu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function gu(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),p=r((n-e)/2),_=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*u,c*f,a*l);break;case"YZY":s.set(c*f,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*f,a*h,a*l);break;case"XZX":s.set(a*h,c*_,c*p,a*l);break;case"YXY":s.set(c*p,a*h,c*_,a*l);break;case"ZYZ":s.set(c*_,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function mn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ft(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const _u={DEG2RAD:ws,RAD2DEG:ji,generateUUID:_n,clamp:kt,euclideanModulo:Ea,mapLinear:tu,inverseLerp:nu,lerp:As,damp:iu,pingpong:su,smoothstep:ru,smootherstep:ou,randInt:au,randFloat:cu,randFloatSpread:lu,seededRandom:hu,degToRad:uu,radToDeg:du,isPowerOfTwo:fu,ceilPowerOfTwo:pu,floorPowerOfTwo:mu,setQuaternionFromProperEuler:gu,normalize:ft,denormalize:mn};class nt{constructor(e=0,t=0){nt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class $e{constructor(e,t,n,i,r,o,a,c,l){$e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){const h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],p=n[5],_=n[8],x=i[0],g=i[3],m=i[6],b=i[1],M=i[4],y=i[7],U=i[2],L=i[5],P=i[8];return r[0]=o*x+a*b+c*U,r[3]=o*g+a*M+c*L,r[6]=o*m+a*y+c*P,r[1]=l*x+h*b+u*U,r[4]=l*g+h*M+u*L,r[7]=l*m+h*y+u*P,r[2]=f*x+p*b+_*U,r[5]=f*g+p*M+_*L,r[8]=f*m+p*y+_*P,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,p=l*r-o*c,_=t*u+n*f+i*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/_;return e[0]=u*x,e[1]=(i*l-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=f*x,e[4]=(h*t-i*c)*x,e[5]=(i*r-a*t)*x,e[6]=p*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(zr.makeScale(e,t)),this}rotate(e){return this.premultiply(zr.makeRotation(-e)),this}translate(e,t){return this.premultiply(zr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const zr=new $e;function Ul(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ns(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function xu(){const s=Ns("canvas");return s.style.display="block",s}const Ja={};function Es(s){s in Ja||(Ja[s]=!0,console.warn(s))}function vu(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function yu(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Mu(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const tt={enabled:!0,workingColorSpace:It,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===gt&&(s.r=Hn(s.r),s.g=Hn(s.g),s.b=Hn(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===gt&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vn?Dr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Hn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Wi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Qa=[.64,.33,.3,.6,.15,.06],ec=[.2126,.7152,.0722],tc=[.3127,.329],nc=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ic=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);tt.define({[It]:{primaries:Qa,whitePoint:tc,transfer:Dr,toXYZ:nc,fromXYZ:ic,luminanceCoefficients:ec,workingColorSpaceConfig:{unpackColorSpace:Tt},outputColorSpaceConfig:{drawingBufferColorSpace:Tt}},[Tt]:{primaries:Qa,whitePoint:tc,transfer:gt,toXYZ:nc,fromXYZ:ic,luminanceCoefficients:ec,outputColorSpaceConfig:{drawingBufferColorSpace:Tt}}});let Ei;class Su{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ei===void 0&&(Ei=Ns("canvas")),Ei.width=e.width,Ei.height=e.height;const n=Ei.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ei}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ns("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Hn(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Hn(t[n]/255)*255):t[n]=Hn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let bu=0;class Fl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=_n(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Hr(i[o].image)):r.push(Hr(i[o]))}else r=Hr(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Hr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Su.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Eu=0;class Pt extends is{constructor(e=Pt.DEFAULT_IMAGE,t=Pt.DEFAULT_MAPPING,n=yn,i=yn,r=Ct,o=Mn,a=sn,c=Wn,l=Pt.DEFAULT_ANISOTROPY,h=vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=_n(),this.name="",this.source=new Fl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ml)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cn:e.x=e.x-Math.floor(e.x);break;case yn:e.x=e.x<0?0:1;break;case wr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case cn:e.y=e.y-Math.floor(e.y);break;case yn:e.y=e.y<0?0:1;break;case wr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Pt.DEFAULT_IMAGE=null;Pt.DEFAULT_MAPPING=Ml;Pt.DEFAULT_ANISOTROPY=1;class ut{constructor(e=0,t=0,n=0,i=1){ut.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],p=c[5],_=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(_+g)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(l+1)/2,y=(p+1)/2,U=(m+1)/2,L=(h+f)/4,P=(u+x)/4,I=(_+g)/4;return M>y&&M>U?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=L/n,r=P/n):y>U?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=L/i,r=I/i):U<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(U),n=P/r,i=I/r),this.set(n,i,r,t),this}let b=Math.sqrt((g-_)*(g-_)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(g-_)/b,this.y=(u-x)/b,this.z=(f-h)/b,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Tu extends is{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ct,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Pt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Fl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ri extends Tu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Ol extends Pt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class wu extends Pt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ai{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const f=r[o+0],p=r[o+1],_=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=_,e[t+3]=x;return}if(u!==x||c!==f||l!==p||h!==_){let g=1-a;const m=c*f+l*p+h*_+u*x,b=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){const U=Math.sqrt(M),L=Math.atan2(U,m*b);g=Math.sin(g*L)/U,a=Math.sin(a*L)/U}const y=a*b;if(c=c*g+f*y,l=l*g+p*y,h=h*g+_*y,u=u*g+x*y,g===1-a){const U=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=U,l*=U,h*=U,u*=U}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],f=r[o+1],p=r[o+2],_=r[o+3];return e[t]=a*_+h*u+c*p-l*f,e[t+1]=c*_+h*f+l*u-a*p,e[t+2]=l*_+h*p+a*f-c*u,e[t+3]=h*_-a*u-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),f=c(n/2),p=c(i/2),_=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*p*_,this._y=l*p*u-f*h*_,this._z=l*h*_+f*p*u,this._w=l*h*u-f*p*_;break;case"YXZ":this._x=f*h*u+l*p*_,this._y=l*p*u-f*h*_,this._z=l*h*_-f*p*u,this._w=l*h*u+f*p*_;break;case"ZXY":this._x=f*h*u-l*p*_,this._y=l*p*u+f*h*_,this._z=l*h*_+f*p*u,this._w=l*h*u-f*p*_;break;case"ZYX":this._x=f*h*u-l*p*_,this._y=l*p*u+f*h*_,this._z=l*h*_-f*p*u,this._w=l*h*u+f*p*_;break;case"YZX":this._x=f*h*u+l*p*_,this._y=l*p*u+f*h*_,this._z=l*h*_-f*p*u,this._w=l*h*u-f*p*_;break;case"XZY":this._x=f*h*u-l*p*_,this._y=l*p*u-f*h*_,this._z=l*h*_+f*p*u,this._w=l*h*u+f*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-i)*p}else if(n>a&&n>u){const p=2*Math.sqrt(1+n-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+l)/p}else if(a>u){const p=2*Math.sqrt(1+a-n-u);this._w=(r-l)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(c+h)/p}else{const p=2*Math.sqrt(1+u-n-a);this._w=(o-i)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(kt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(e=0,t=0,n=0){F.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Gr.copy(this).projectOnVector(e),this.sub(Gr)}reflect(e){return this.sub(Gr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Gr=new F,sc=new ai;class ht{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,hn):hn.fromBufferAttribute(r,o),hn.applyMatrix4(e.matrixWorld),this.expandByPoint(hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ws.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ws.copy(n.boundingBox)),Ws.applyMatrix4(e.matrixWorld),this.union(Ws)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hn),hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(us),Xs.subVectors(this.max,us),Ti.subVectors(e.a,us),wi.subVectors(e.b,us),Ai.subVectors(e.c,us),qn.subVectors(wi,Ti),Kn.subVectors(Ai,wi),li.subVectors(Ti,Ai);let t=[0,-qn.z,qn.y,0,-Kn.z,Kn.y,0,-li.z,li.y,qn.z,0,-qn.x,Kn.z,0,-Kn.x,li.z,0,-li.x,-qn.y,qn.x,0,-Kn.y,Kn.x,0,-li.y,li.x,0];return!Vr(t,Ti,wi,Ai,Xs)||(t=[1,0,0,0,1,0,0,0,1],!Vr(t,Ti,wi,Ai,Xs))?!1:(qs.crossVectors(qn,Kn),t=[qs.x,qs.y,qs.z],Vr(t,Ti,wi,Ai,Xs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Cn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Cn=[new F,new F,new F,new F,new F,new F,new F,new F],hn=new F,Ws=new ht,Ti=new F,wi=new F,Ai=new F,qn=new F,Kn=new F,li=new F,us=new F,Xs=new F,qs=new F,hi=new F;function Vr(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){hi.fromArray(s,r);const a=i.x*Math.abs(hi.x)+i.y*Math.abs(hi.y)+i.z*Math.abs(hi.z),c=e.dot(hi),l=t.dot(hi),h=n.dot(hi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Au=new ht,ds=new F,Wr=new F;class En{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Au.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ds.subVectors(e,this.center);const t=ds.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ds,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ds.copy(e.center).add(Wr)),this.expandByPoint(ds.copy(e.center).sub(Wr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ln=new F,Xr=new F,Ks=new F,Yn=new F,qr=new F,Ys=new F,Kr=new F;class Nr{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ln)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ln.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ln.copy(this.origin).addScaledVector(this.direction,t),Ln.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Xr.copy(e).add(t).multiplyScalar(.5),Ks.copy(t).sub(e).normalize(),Yn.copy(this.origin).sub(Xr);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Ks),a=Yn.dot(this.direction),c=-Yn.dot(Ks),l=Yn.lengthSq(),h=Math.abs(1-o*o);let u,f,p,_;if(h>0)if(u=o*c-a,f=o*a-c,_=r*h,u>=0)if(f>=-_)if(f<=_){const x=1/h;u*=x,f*=x,p=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f<=-_?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l):f<=_?(u=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Xr).addScaledVector(Ks,f),p}intersectSphere(e,t){Ln.subVectors(e.center,this.origin);const n=Ln.dot(this.direction),i=Ln.dot(Ln)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ln)!==null}intersectTriangle(e,t,n,i,r){qr.subVectors(t,e),Ys.subVectors(n,e),Kr.crossVectors(qr,Ys);let o=this.direction.dot(Kr),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Yn.subVectors(this.origin,e);const c=a*this.direction.dot(Ys.crossVectors(Yn,Ys));if(c<0)return null;const l=a*this.direction.dot(qr.cross(Yn));if(l<0||c+l>o)return null;const h=-a*Yn.dot(Kr);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ke{constructor(e,t,n,i,r,o,a,c,l,h,u,f,p,_,x,g){Ke.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,u,f,p,_,x,g)}set(e,t,n,i,r,o,a,c,l,h,u,f,p,_,x,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=p,m[7]=_,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ke().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Ri.setFromMatrixColumn(e,0).length(),r=1/Ri.setFromMatrixColumn(e,1).length(),o=1/Ri.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=o*h,p=o*u,_=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+_*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=_+p*l,t[10]=o*c}else if(e.order==="YXZ"){const f=c*h,p=c*u,_=l*h,x=l*u;t[0]=f+x*a,t[4]=_*a-p,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-_,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){const f=c*h,p=c*u,_=l*h,x=l*u;t[0]=f-x*a,t[4]=-o*u,t[8]=_+p*a,t[1]=p+_*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const f=o*h,p=o*u,_=a*h,x=a*u;t[0]=c*h,t[4]=_*l-p,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=p*l-_,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const f=o*c,p=o*l,_=a*c,x=a*l;t[0]=c*h,t[4]=x-f*u,t[8]=_*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=p*u+_,t[10]=f-x*u}else if(e.order==="XZY"){const f=o*c,p=o*l,_=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=o*h,t[9]=p*u-_,t[2]=_*u-p,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ru,e,Cu)}lookAt(e,t,n){const i=this.elements;return Qt.subVectors(e,t),Qt.lengthSq()===0&&(Qt.z=1),Qt.normalize(),$n.crossVectors(n,Qt),$n.lengthSq()===0&&(Math.abs(n.z)===1?Qt.x+=1e-4:Qt.z+=1e-4,Qt.normalize(),$n.crossVectors(n,Qt)),$n.normalize(),$s.crossVectors(Qt,$n),i[0]=$n.x,i[4]=$s.x,i[8]=Qt.x,i[1]=$n.y,i[5]=$s.y,i[9]=Qt.y,i[2]=$n.z,i[6]=$s.z,i[10]=Qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],p=n[13],_=n[2],x=n[6],g=n[10],m=n[14],b=n[3],M=n[7],y=n[11],U=n[15],L=i[0],P=i[4],I=i[8],w=i[12],E=i[1],D=i[5],B=i[9],H=i[13],G=i[2],j=i[6],W=i[10],te=i[14],Z=i[3],ce=i[7],ue=i[11],ye=i[15];return r[0]=o*L+a*E+c*G+l*Z,r[4]=o*P+a*D+c*j+l*ce,r[8]=o*I+a*B+c*W+l*ue,r[12]=o*w+a*H+c*te+l*ye,r[1]=h*L+u*E+f*G+p*Z,r[5]=h*P+u*D+f*j+p*ce,r[9]=h*I+u*B+f*W+p*ue,r[13]=h*w+u*H+f*te+p*ye,r[2]=_*L+x*E+g*G+m*Z,r[6]=_*P+x*D+g*j+m*ce,r[10]=_*I+x*B+g*W+m*ue,r[14]=_*w+x*H+g*te+m*ye,r[3]=b*L+M*E+y*G+U*Z,r[7]=b*P+M*D+y*j+U*ce,r[11]=b*I+M*B+y*W+U*ue,r[15]=b*w+M*H+y*te+U*ye,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],p=e[14],_=e[3],x=e[7],g=e[11],m=e[15];return _*(+r*c*u-i*l*u-r*a*f+n*l*f+i*a*p-n*c*p)+x*(+t*c*p-t*l*f+r*o*f-i*o*p+i*l*h-r*c*h)+g*(+t*l*u-t*a*p-r*o*u+n*o*p+r*a*h-n*l*h)+m*(-i*a*h-t*c*u+t*a*f+i*o*u-n*o*f+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],p=e[11],_=e[12],x=e[13],g=e[14],m=e[15],b=u*g*l-x*f*l+x*c*p-a*g*p-u*c*m+a*f*m,M=_*f*l-h*g*l-_*c*p+o*g*p+h*c*m-o*f*m,y=h*x*l-_*u*l+_*a*p-o*x*p-h*a*m+o*u*m,U=_*u*c-h*x*c-_*a*f+o*x*f+h*a*g-o*u*g,L=t*b+n*M+i*y+r*U;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/L;return e[0]=b*P,e[1]=(x*f*r-u*g*r-x*i*p+n*g*p+u*i*m-n*f*m)*P,e[2]=(a*g*r-x*c*r+x*i*l-n*g*l-a*i*m+n*c*m)*P,e[3]=(u*c*r-a*f*r-u*i*l+n*f*l+a*i*p-n*c*p)*P,e[4]=M*P,e[5]=(h*g*r-_*f*r+_*i*p-t*g*p-h*i*m+t*f*m)*P,e[6]=(_*c*r-o*g*r-_*i*l+t*g*l+o*i*m-t*c*m)*P,e[7]=(o*f*r-h*c*r+h*i*l-t*f*l-o*i*p+t*c*p)*P,e[8]=y*P,e[9]=(_*u*r-h*x*r-_*n*p+t*x*p+h*n*m-t*u*m)*P,e[10]=(o*x*r-_*a*r+_*n*l-t*x*l-o*n*m+t*a*m)*P,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*p-t*a*p)*P,e[12]=U*P,e[13]=(h*x*i-_*u*i+_*n*f-t*x*f-h*n*g+t*u*g)*P,e[14]=(_*a*i-o*x*i-_*n*c+t*x*c+o*n*g-t*a*g)*P,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*f+t*a*f)*P,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,p=r*h,_=r*u,x=o*h,g=o*u,m=a*u,b=c*l,M=c*h,y=c*u,U=n.x,L=n.y,P=n.z;return i[0]=(1-(x+m))*U,i[1]=(p+y)*U,i[2]=(_-M)*U,i[3]=0,i[4]=(p-y)*L,i[5]=(1-(f+m))*L,i[6]=(g+b)*L,i[7]=0,i[8]=(_+M)*P,i[9]=(g-b)*P,i[10]=(1-(f+x))*P,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Ri.set(i[0],i[1],i[2]).length();const o=Ri.set(i[4],i[5],i[6]).length(),a=Ri.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],un.copy(this);const l=1/r,h=1/o,u=1/a;return un.elements[0]*=l,un.elements[1]*=l,un.elements[2]*=l,un.elements[4]*=h,un.elements[5]*=h,un.elements[6]*=h,un.elements[8]*=u,un.elements[9]*=u,un.elements[10]*=u,t.setFromRotationMatrix(un),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=kn){const c=this.elements,l=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i);let p,_;if(a===kn)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Ar)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=kn){const c=this.elements,l=1/(t-e),h=1/(n-i),u=1/(o-r),f=(t+e)*l,p=(n+i)*h;let _,x;if(a===kn)_=(o+r)*u,x=-2*u;else if(a===Ar)_=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=x,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ri=new F,un=new Ke,Ru=new F(0,0,0),Cu=new F(1,1,1),$n=new F,$s=new F,Qt=new F,rc=new Ke,oc=new ai;class bn{constructor(e=0,t=0,n=0,i=bn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return rc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return oc.setFromEuler(this),this.setFromQuaternion(oc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bn.DEFAULT_ORDER="XYZ";class Bl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Lu=0;const ac=new F,Ci=new ai,Pn=new Ke,Zs=new F,fs=new F,Pu=new F,Iu=new ai,cc=new F(1,0,0),lc=new F(0,1,0),hc=new F(0,0,1),uc={type:"added"},Du={type:"removed"},Li={type:"childadded",child:null},Yr={type:"childremoved",child:null};class xt extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=_n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xt.DEFAULT_UP.clone();const e=new F,t=new bn,n=new ai,i=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ke},normalMatrix:{value:new $e}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=xt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ci.setFromAxisAngle(e,t),this.quaternion.multiply(Ci),this}rotateOnWorldAxis(e,t){return Ci.setFromAxisAngle(e,t),this.quaternion.premultiply(Ci),this}rotateX(e){return this.rotateOnAxis(cc,e)}rotateY(e){return this.rotateOnAxis(lc,e)}rotateZ(e){return this.rotateOnAxis(hc,e)}translateOnAxis(e,t){return ac.copy(e).applyQuaternion(this.quaternion),this.position.add(ac.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cc,e)}translateY(e){return this.translateOnAxis(lc,e)}translateZ(e){return this.translateOnAxis(hc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Zs.copy(e):Zs.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(fs,Zs,this.up):Pn.lookAt(Zs,fs,this.up),this.quaternion.setFromRotationMatrix(Pn),i&&(Pn.extractRotation(i.matrixWorld),Ci.setFromRotationMatrix(Pn),this.quaternion.premultiply(Ci.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(uc),Li.child=e,this.dispatchEvent(Li),Li.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Du),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(uc),Li.child=e,this.dispatchEvent(Li),Li.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,e,Pu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,Iu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),p=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=i,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}xt.DEFAULT_UP=new F(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const dn=new F,In=new F,$r=new F,Dn=new F,Pi=new F,Ii=new F,dc=new F,Zr=new F,jr=new F,Jr=new F,Qr=new ut,eo=new ut,to=new ut;class gn{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),dn.subVectors(e,t),i.cross(dn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){dn.subVectors(i,t),In.subVectors(n,t),$r.subVectors(e,t);const o=dn.dot(dn),a=dn.dot(In),c=dn.dot($r),l=In.dot(In),h=In.dot($r),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,p=(l*c-a*h)*f,_=(o*h-a*c)*f;return r.set(1-p-_,_,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Dn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Dn.x),c.addScaledVector(o,Dn.y),c.addScaledVector(a,Dn.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return Qr.setScalar(0),eo.setScalar(0),to.setScalar(0),Qr.fromBufferAttribute(e,t),eo.fromBufferAttribute(e,n),to.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Qr,r.x),o.addScaledVector(eo,r.y),o.addScaledVector(to,r.z),o}static isFrontFacing(e,t,n,i){return dn.subVectors(n,t),In.subVectors(e,t),dn.cross(In).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return dn.subVectors(this.c,this.b),In.subVectors(this.a,this.b),dn.cross(In).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return gn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return gn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return gn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return gn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return gn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;Pi.subVectors(i,n),Ii.subVectors(r,n),Zr.subVectors(e,n);const c=Pi.dot(Zr),l=Ii.dot(Zr);if(c<=0&&l<=0)return t.copy(n);jr.subVectors(e,i);const h=Pi.dot(jr),u=Ii.dot(jr);if(h>=0&&u<=h)return t.copy(i);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Pi,o);Jr.subVectors(e,r);const p=Pi.dot(Jr),_=Ii.dot(Jr);if(_>=0&&p<=_)return t.copy(r);const x=p*l-c*_;if(x<=0&&l>=0&&_<=0)return a=l/(l-_),t.copy(n).addScaledVector(Ii,a);const g=h*_-p*u;if(g<=0&&u-h>=0&&p-_>=0)return dc.subVectors(r,i),a=(u-h)/(u-h+(p-_)),t.copy(i).addScaledVector(dc,a);const m=1/(g+x+f);return o=x*m,a=f*m,t.copy(n).addScaledVector(Pi,o).addScaledVector(Ii,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const kl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},js={h:0,s:0,l:0};function no(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Fe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=tt.workingColorSpace){if(e=Ea(e,1),t=kt(t,0,1),n=kt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=no(o,r,e+1/3),this.g=no(o,r,e),this.b=no(o,r,e-1/3)}return tt.toWorkingColorSpace(this,i),this}setStyle(e,t=Tt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){const n=kl[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hn(e.r),this.g=Hn(e.g),this.b=Hn(e.b),this}copyLinearToSRGB(e){return this.r=Wi(e.r),this.g=Wi(e.g),this.b=Wi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return tt.fromWorkingColorSpace(Vt.copy(this),e),Math.round(kt(Vt.r*255,0,255))*65536+Math.round(kt(Vt.g*255,0,255))*256+Math.round(kt(Vt.b*255,0,255))}getHexString(e=Tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.fromWorkingColorSpace(Vt.copy(this),t);const n=Vt.r,i=Vt.g,r=Vt.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.fromWorkingColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=Tt){tt.fromWorkingColorSpace(Vt.copy(this),e);const t=Vt.r,n=Vt.g,i=Vt.b;return e!==Tt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Zn),this.setHSL(Zn.h+e,Zn.s+t,Zn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Zn),e.getHSL(js);const n=As(Zn.h,js.h,t),i=As(Zn.s,js.s,t),r=As(Zn.l,js.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Vt=new Fe;Fe.NAMES=kl;let Nu=0;class Sn extends is{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=_n(),this.name="",this.blending=Gi,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=To,this.blendDst=wo,this.blendEquation=xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$a,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bi,this.stencilZFail=bi,this.stencilZPass=bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Gi&&(n.blending=this.blending),this.side!==Vn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==To&&(n.blendSrc=this.blendSrc),this.blendDst!==wo&&(n.blendDst=this.blendDst),this.blendEquation!==xi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$a&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==bi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==bi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Et extends Sn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Bn=Uu();function Uu(){const s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}const r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function Fu(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=kt(s,-65504,65504),Bn.floatView[0]=s;const e=Bn.uint32View[0],t=e>>23&511;return Bn.baseTable[t]+((e&8388607)>>Bn.shiftTable[t])}function Ou(s){const e=s>>10;return Bn.uint32View[0]=Bn.mantissaTable[Bn.offsetTable[e]+(s&1023)]+Bn.exponentTable[e],Bn.floatView[0]}const ki={toHalfFloat:Fu,fromHalfFloat:Ou},Rt=new F,Js=new nt;class bt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ca,this.updateRanges=[],this.gpuType=Ht,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Js.fromBufferAttribute(this,t),Js.applyMatrix3(e),this.setXY(t,Js.x,Js.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=mn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=mn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=mn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=mn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=mn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array),r=ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ca&&(e.usage=this.usage),e}}class zl extends bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Hl extends bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class At extends bt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Bu=0;const rn=new Ke,io=new xt,Di=new F,en=new ht,ps=new ht,Bt=new F;class Ut extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bu++}),this.uuid=_n(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ul(e)?Hl:zl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return rn.makeRotationFromQuaternion(e),this.applyMatrix4(rn),this}rotateX(e){return rn.makeRotationX(e),this.applyMatrix4(rn),this}rotateY(e){return rn.makeRotationY(e),this.applyMatrix4(rn),this}rotateZ(e){return rn.makeRotationZ(e),this.applyMatrix4(rn),this}translate(e,t,n){return rn.makeTranslation(e,t,n),this.applyMatrix4(rn),this}scale(e,t,n){return rn.makeScale(e,t,n),this.applyMatrix4(rn),this}lookAt(e){return io.lookAt(e),io.updateMatrix(),this.applyMatrix4(io.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Di).negate(),this.translate(Di.x,Di.y,Di.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new At(n,3))}else{for(let n=0,i=t.count;n<i;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ht);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new En);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const n=this.boundingSphere.center;if(en.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];ps.setFromBufferAttribute(a),this.morphTargetsRelative?(Bt.addVectors(en.min,ps.min),en.expandByPoint(Bt),Bt.addVectors(en.max,ps.max),en.expandByPoint(Bt)):(en.expandByPoint(ps.min),en.expandByPoint(ps.max))}en.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Bt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Bt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Bt.fromBufferAttribute(a,l),c&&(Di.fromBufferAttribute(e,l),Bt.add(Di)),i=Math.max(i,n.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new F,c[I]=new F;const l=new F,h=new F,u=new F,f=new nt,p=new nt,_=new nt,x=new F,g=new F;function m(I,w,E){l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,E),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,w),_.fromBufferAttribute(r,E),h.sub(l),u.sub(l),p.sub(f),_.sub(f);const D=1/(p.x*_.y-_.x*p.y);isFinite(D)&&(x.copy(h).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(D),g.copy(u).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(D),a[I].add(x),a[w].add(x),a[E].add(x),c[I].add(g),c[w].add(g),c[E].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let I=0,w=b.length;I<w;++I){const E=b[I],D=E.start,B=E.count;for(let H=D,G=D+B;H<G;H+=3)m(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const M=new F,y=new F,U=new F,L=new F;function P(I){U.fromBufferAttribute(i,I),L.copy(U);const w=a[I];M.copy(w),M.sub(U.multiplyScalar(U.dot(w))).normalize(),y.crossVectors(L,w);const D=y.dot(c[I])<0?-1:1;o.setXYZW(I,M.x,M.y,M.z,D)}for(let I=0,w=b.length;I<w;++I){const E=b[I],D=E.start,B=E.count;for(let H=D,G=D+B;H<G;H+=3)P(e.getX(H+0)),P(e.getX(H+1)),P(e.getX(H+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const i=new F,r=new F,o=new F,a=new F,c=new F,l=new F,h=new F,u=new F;if(e)for(let f=0,p=e.count;f<p;f+=3){const _=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,_),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let p=0,_=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?p=c[x]*a.data.stride+a.offset:p=c[x]*h;for(let m=0;m<h;m++)f[_++]=l[p++]}return new bt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ut,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],p=e(f,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const fc=new Ke,ui=new Nr,Qs=new En,pc=new F,er=new F,tr=new F,nr=new F,so=new F,ir=new F,mc=new F,sr=new F;class Re extends xt{constructor(e=new Ut,t=new Et){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){ir.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(so.fromBufferAttribute(u,e),o?ir.addScaledVector(so,h):ir.addScaledVector(so.sub(t),h))}t.add(ir)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qs.copy(n.boundingSphere),Qs.applyMatrix4(r),ui.copy(e.ray).recast(e.near),!(Qs.containsPoint(ui.origin)===!1&&(ui.intersectSphere(Qs,pc)===null||ui.origin.distanceToSquared(pc)>(e.far-e.near)**2))&&(fc.copy(r).invert(),ui.copy(e.ray).applyMatrix4(fc),!(n.boundingBox!==null&&ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ui)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,x=f.length;_<x;_++){const g=f[_],m=o[g.materialIndex],b=Math.max(g.start,p.start),M=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let y=b,U=M;y<U;y+=3){const L=a.getX(y),P=a.getX(y+1),I=a.getX(y+2);i=rr(this,m,e,n,l,h,u,L,P,I),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const _=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let g=_,m=x;g<m;g+=3){const b=a.getX(g),M=a.getX(g+1),y=a.getX(g+2);i=rr(this,o,e,n,l,h,u,b,M,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,x=f.length;_<x;_++){const g=f[_],m=o[g.materialIndex],b=Math.max(g.start,p.start),M=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let y=b,U=M;y<U;y+=3){const L=y,P=y+1,I=y+2;i=rr(this,m,e,n,l,h,u,L,P,I),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const _=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let g=_,m=x;g<m;g+=3){const b=g,M=g+1,y=g+2;i=rr(this,o,e,n,l,h,u,b,M,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function ku(s,e,t,n,i,r,o,a){let c;if(e.side===Zt?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===Vn,a),c===null)return null;sr.copy(a),sr.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(sr);return l<t.near||l>t.far?null:{distance:l,point:sr.clone(),object:s}}function rr(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,er),s.getVertexPosition(c,tr),s.getVertexPosition(l,nr);const h=ku(s,e,t,n,er,tr,nr,mc);if(h){const u=new F;gn.getBarycoord(mc,er,tr,nr,u),i&&(h.uv=gn.getInterpolatedAttribute(i,a,c,l,u,new nt)),r&&(h.uv1=gn.getInterpolatedAttribute(r,a,c,l,u,new nt)),o&&(h.normal=gn.getInterpolatedAttribute(o,a,c,l,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new F,materialIndex:0};gn.getNormal(er,tr,nr,f.normal),h.face=f,h.barycoord=u}return h}class ot extends Ut{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,p=0;_("z","y","x",-1,-1,n,t,e,o,r,0),_("z","y","x",1,-1,n,t,-e,o,r,1),_("x","z","y",1,1,e,n,t,i,o,2),_("x","z","y",1,-1,e,n,-t,i,o,3),_("x","y","z",1,-1,e,t,n,i,r,4),_("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new At(l,3)),this.setAttribute("normal",new At(h,3)),this.setAttribute("uv",new At(u,2));function _(x,g,m,b,M,y,U,L,P,I,w){const E=y/P,D=U/I,B=y/2,H=U/2,G=L/2,j=P+1,W=I+1;let te=0,Z=0;const ce=new F;for(let ue=0;ue<W;ue++){const ye=ue*D-H;for(let me=0;me<j;me++){const ve=me*E-B;ce[x]=ve*b,ce[g]=ye*M,ce[m]=G,l.push(ce.x,ce.y,ce.z),ce[x]=0,ce[g]=0,ce[m]=L>0?1:-1,h.push(ce.x,ce.y,ce.z),u.push(me/P),u.push(1-ue/I),te+=1}}for(let ue=0;ue<I;ue++)for(let ye=0;ye<P;ye++){const me=f+ye+j*ue,ve=f+ye+j*(ue+1),J=f+(ye+1)+j*(ue+1),le=f+(ye+1)+j*ue;c.push(me,ve,le),c.push(ve,J,le),Z+=6}a.addGroup(p,Z,w),p+=Z,f+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ot(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ji(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Xt(s){const e={};for(let t=0;t<s.length;t++){const n=Ji(s[t]);for(const i in n)e[i]=n[i]}return e}function zu(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Gl(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}const Hu={clone:Ji,merge:Xt};var Gu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class oi extends Sn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gu,this.fragmentShader=Vu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ji(e.uniforms),this.uniformsGroups=zu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Vl extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=kn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const jn=new F,gc=new nt,_c=new nt;class zt extends Vl{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ji*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ws*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ji*2*Math.atan(Math.tan(ws*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(jn.x,jn.y).multiplyScalar(-e/jn.z),jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(jn.x,jn.y).multiplyScalar(-e/jn.z)}getViewSize(e,t){return this.getViewBounds(e,gc,_c),t.subVectors(_c,gc)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ws*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ni=-90,Ui=1;class Wu extends xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new zt(Ni,Ui,e,t);i.layers=this.layers,this.add(i);const r=new zt(Ni,Ui,e,t);r.layers=this.layers,this.add(r);const o=new zt(Ni,Ui,e,t);o.layers=this.layers,this.add(o);const a=new zt(Ni,Ui,e,t);a.layers=this.layers,this.add(a);const c=new zt(Ni,Ui,e,t);c.layers=this.layers,this.add(c);const l=new zt(Ni,Ui,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===kn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Wl extends Pt{constructor(e,t,n,i,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Ki,super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Xu extends ri{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Wl(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ct}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ot(5,5,5),r=new oi({name:"CubemapFromEquirect",uniforms:Ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zt,blending:ii});r.uniforms.tEquirect.value=t;const o=new Re(i,r),a=t.minFilter;return t.minFilter===Mn&&(t.minFilter=Ct),new Wu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}const ro=new F,qu=new F,Ku=new $e;class gi{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=ro.subVectors(n,t).cross(qu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(ro),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Ku.getNormalMatrix(e),i=this.coplanarPoint(ro).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const di=new En,or=new F;class Ta{constructor(e=new gi,t=new gi,n=new gi,i=new gi,r=new gi,o=new gi){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=kn){const n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],f=i[7],p=i[8],_=i[9],x=i[10],g=i[11],m=i[12],b=i[13],M=i[14],y=i[15];if(n[0].setComponents(c-r,f-l,g-p,y-m).normalize(),n[1].setComponents(c+r,f+l,g+p,y+m).normalize(),n[2].setComponents(c+o,f+h,g+_,y+b).normalize(),n[3].setComponents(c-o,f-h,g-_,y-b).normalize(),n[4].setComponents(c-a,f-u,g-x,y-M).normalize(),t===kn)n[5].setComponents(c+a,f+u,g+x,y+M).normalize();else if(t===Ar)n[5].setComponents(a,u,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(di)}intersectsSprite(e){return di.center.set(0,0,0),di.radius=.7071067811865476,di.applyMatrix4(e.matrixWorld),this.intersectsSphere(di)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(or.x=i.normal.x>0?e.max.x:e.min.x,or.y=i.normal.y>0?e.max.y:e.min.y,or.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(or)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Xl(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Yu(s){const e=new WeakMap;function t(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=s.SHORT;else if(l instanceof Uint32Array)p=s.UNSIGNED_INT;else if(l instanceof Int32Array)p=s.INT;else if(l instanceof Int8Array)p=s.BYTE;else if(l instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((p,_)=>p.start-_.start);let f=0;for(let p=1;p<u.length;p++){const _=u[f],x=u[p];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++f,u[f]=x)}u.length=f+1;for(let p=0,_=u.length;p<_;p++){const x=u[p];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}class $t extends Ut{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,f=t/c,p=[],_=[],x=[],g=[];for(let m=0;m<h;m++){const b=m*f-o;for(let M=0;M<l;M++){const y=M*u-r;_.push(y,-b,0),x.push(0,0,1),g.push(M/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let b=0;b<a;b++){const M=b+l*m,y=b+l*(m+1),U=b+1+l*(m+1),L=b+1+l*m;p.push(M,y,L),p.push(y,U,L)}this.setIndex(p),this.setAttribute("position",new At(_,3)),this.setAttribute("normal",new At(x,3)),this.setAttribute("uv",new At(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $t(e.width,e.height,e.widthSegments,e.heightSegments)}}var $u=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zu=`#ifdef USE_ALPHAHASH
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
#endif`,ju=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ju=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ed=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,td=`#ifdef USE_AOMAP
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
#endif`,nd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,id=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,sd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,od=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ad=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cd=`#ifdef USE_IRIDESCENCE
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
#endif`,ld=`#ifdef USE_BUMPMAP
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
#endif`,hd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ud=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,md=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_d=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,xd=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,vd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,yd=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Md=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ed=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Td="gl_FragColor = linearToOutputTexel( gl_FragColor );",wd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ad=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Rd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cd=`#ifdef USE_ENVMAP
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
#endif`,Ld=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Id=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ud=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fd=`#ifdef USE_GRADIENTMAP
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
}`,Od=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zd=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Hd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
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
#endif`,Gd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Kd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Yd=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,$d=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Zd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ef=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rf=`#if defined( USE_POINTS_UV )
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
#endif`,of=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,af=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uf=`#ifdef USE_MORPHTARGETS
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
#endif`,df=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ff=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,pf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,mf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_f=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xf=`#ifdef USE_NORMALMAP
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
#endif`,vf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ef=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Tf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Af=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,If=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Df=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
#endif`,Nf=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Uf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ff=`#ifdef USE_SKINNING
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
#endif`,Of=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bf=`#ifdef USE_SKINNING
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
#endif`,kf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vf=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Wf=`#ifdef USE_TRANSMISSION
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
#endif`,Xf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const $f=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zf=`uniform sampler2D t2D;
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
}`,jf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jf=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ep=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tp=`#include <common>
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
}`,np=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ip=`#define DISTANCE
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
}`,sp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,rp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,op=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ap=`uniform float scale;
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
}`,cp=`uniform vec3 diffuse;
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
}`,lp=`#include <common>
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
}`,hp=`uniform vec3 diffuse;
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
}`,up=`#define LAMBERT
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
}`,dp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,fp=`#define MATCAP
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
}`,pp=`#define MATCAP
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
}`,mp=`#define NORMAL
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
}`,gp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,_p=`#define PHONG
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
}`,xp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,vp=`#define STANDARD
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
}`,yp=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Mp=`#define TOON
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
}`,Sp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,bp=`uniform float size;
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
}`,Ep=`uniform vec3 diffuse;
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
}`,Tp=`#include <common>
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
}`,wp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Ap=`uniform float rotation;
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
}`,Rp=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:$u,alphahash_pars_fragment:Zu,alphamap_fragment:ju,alphamap_pars_fragment:Ju,alphatest_fragment:Qu,alphatest_pars_fragment:ed,aomap_fragment:td,aomap_pars_fragment:nd,batching_pars_vertex:id,batching_vertex:sd,begin_vertex:rd,beginnormal_vertex:od,bsdfs:ad,iridescence_fragment:cd,bumpmap_pars_fragment:ld,clipping_planes_fragment:hd,clipping_planes_pars_fragment:ud,clipping_planes_pars_vertex:dd,clipping_planes_vertex:fd,color_fragment:pd,color_pars_fragment:md,color_pars_vertex:gd,color_vertex:_d,common:xd,cube_uv_reflection_fragment:vd,defaultnormal_vertex:yd,displacementmap_pars_vertex:Md,displacementmap_vertex:Sd,emissivemap_fragment:bd,emissivemap_pars_fragment:Ed,colorspace_fragment:Td,colorspace_pars_fragment:wd,envmap_fragment:Ad,envmap_common_pars_fragment:Rd,envmap_pars_fragment:Cd,envmap_pars_vertex:Ld,envmap_physical_pars_fragment:Hd,envmap_vertex:Pd,fog_vertex:Id,fog_pars_vertex:Dd,fog_fragment:Nd,fog_pars_fragment:Ud,gradientmap_pars_fragment:Fd,lightmap_pars_fragment:Od,lights_lambert_fragment:Bd,lights_lambert_pars_fragment:kd,lights_pars_begin:zd,lights_toon_fragment:Gd,lights_toon_pars_fragment:Vd,lights_phong_fragment:Wd,lights_phong_pars_fragment:Xd,lights_physical_fragment:qd,lights_physical_pars_fragment:Kd,lights_fragment_begin:Yd,lights_fragment_maps:$d,lights_fragment_end:Zd,logdepthbuf_fragment:jd,logdepthbuf_pars_fragment:Jd,logdepthbuf_pars_vertex:Qd,logdepthbuf_vertex:ef,map_fragment:tf,map_pars_fragment:nf,map_particle_fragment:sf,map_particle_pars_fragment:rf,metalnessmap_fragment:of,metalnessmap_pars_fragment:af,morphinstance_vertex:cf,morphcolor_vertex:lf,morphnormal_vertex:hf,morphtarget_pars_vertex:uf,morphtarget_vertex:df,normal_fragment_begin:ff,normal_fragment_maps:pf,normal_pars_fragment:mf,normal_pars_vertex:gf,normal_vertex:_f,normalmap_pars_fragment:xf,clearcoat_normal_fragment_begin:vf,clearcoat_normal_fragment_maps:yf,clearcoat_pars_fragment:Mf,iridescence_pars_fragment:Sf,opaque_fragment:bf,packing:Ef,premultiplied_alpha_fragment:Tf,project_vertex:wf,dithering_fragment:Af,dithering_pars_fragment:Rf,roughnessmap_fragment:Cf,roughnessmap_pars_fragment:Lf,shadowmap_pars_fragment:Pf,shadowmap_pars_vertex:If,shadowmap_vertex:Df,shadowmask_pars_fragment:Nf,skinbase_vertex:Uf,skinning_pars_vertex:Ff,skinning_vertex:Of,skinnormal_vertex:Bf,specularmap_fragment:kf,specularmap_pars_fragment:zf,tonemapping_fragment:Hf,tonemapping_pars_fragment:Gf,transmission_fragment:Vf,transmission_pars_fragment:Wf,uv_pars_fragment:Xf,uv_pars_vertex:qf,uv_vertex:Kf,worldpos_vertex:Yf,background_vert:$f,background_frag:Zf,backgroundCube_vert:jf,backgroundCube_frag:Jf,cube_vert:Qf,cube_frag:ep,depth_vert:tp,depth_frag:np,distanceRGBA_vert:ip,distanceRGBA_frag:sp,equirect_vert:rp,equirect_frag:op,linedashed_vert:ap,linedashed_frag:cp,meshbasic_vert:lp,meshbasic_frag:hp,meshlambert_vert:up,meshlambert_frag:dp,meshmatcap_vert:fp,meshmatcap_frag:pp,meshnormal_vert:mp,meshnormal_frag:gp,meshphong_vert:_p,meshphong_frag:xp,meshphysical_vert:vp,meshphysical_frag:yp,meshtoon_vert:Mp,meshtoon_frag:Sp,points_vert:bp,points_frag:Ep,shadow_vert:Tp,shadow_frag:wp,sprite_vert:Ap,sprite_frag:Rp},Me={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},xn={basic:{uniforms:Xt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Xt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Xt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Xt([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Xt([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Xt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Xt([Me.points,Me.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Xt([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Xt([Me.common,Me.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Xt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Xt([Me.sprite,Me.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:Xt([Me.common,Me.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:Xt([Me.lights,Me.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};xn.physical={uniforms:Xt([xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};const ar={r:0,b:0,g:0},fi=new bn,Cp=new Ke;function Lp(s,e,t,n,i,r,o){const a=new Fe(0);let c=r===!0?0:1,l,h,u=null,f=0,p=null;function _(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?t:e).get(M)),M}function x(b){let M=!1;const y=_(b);y===null?m(a,c):y&&y.isColor&&(m(y,1),M=!0);const U=s.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,o):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(b,M){const y=_(M);y&&(y.isCubeTexture||y.mapping===Pr)?(h===void 0&&(h=new Re(new ot(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:Ji(xn.backgroundCube.uniforms),vertexShader:xn.backgroundCube.vertexShader,fragmentShader:xn.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,L,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),fi.copy(M.backgroundRotation),fi.x*=-1,fi.y*=-1,fi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(fi.y*=-1,fi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Cp.makeRotationFromEuler(fi)),h.material.toneMapped=tt.getTransfer(y.colorSpace)!==gt,(u!==y||f!==y.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,p=s.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Re(new $t(2,2),new oi({name:"BackgroundMaterial",uniforms:Ji(xn.background.uniforms),vertexShader:xn.background.vertexShader,fragmentShader:xn.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=tt.getTransfer(y.colorSpace)!==gt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,u=y,f=y.version,p=s.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function m(b,M){b.getRGB(ar,Gl(s)),n.buffers.color.setClear(ar.r,ar.g,ar.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),c=M,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,m(a,c)},render:x,addToRenderList:g}}function Pp(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,o=!1;function a(E,D,B,H,G){let j=!1;const W=u(H,B,D);r!==W&&(r=W,l(r.object)),j=p(E,H,B,G),j&&_(E,H,B,G),G!==null&&e.update(G,s.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,y(E,D,B,H),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return s.createVertexArray()}function l(E){return s.bindVertexArray(E)}function h(E){return s.deleteVertexArray(E)}function u(E,D,B){const H=B.wireframe===!0;let G=n[E.id];G===void 0&&(G={},n[E.id]=G);let j=G[D.id];j===void 0&&(j={},G[D.id]=j);let W=j[H];return W===void 0&&(W=f(c()),j[H]=W),W}function f(E){const D=[],B=[],H=[];for(let G=0;G<t;G++)D[G]=0,B[G]=0,H[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:B,attributeDivisors:H,object:E,attributes:{},index:null}}function p(E,D,B,H){const G=r.attributes,j=D.attributes;let W=0;const te=B.getAttributes();for(const Z in te)if(te[Z].location>=0){const ue=G[Z];let ye=j[Z];if(ye===void 0&&(Z==="instanceMatrix"&&E.instanceMatrix&&(ye=E.instanceMatrix),Z==="instanceColor"&&E.instanceColor&&(ye=E.instanceColor)),ue===void 0||ue.attribute!==ye||ye&&ue.data!==ye.data)return!0;W++}return r.attributesNum!==W||r.index!==H}function _(E,D,B,H){const G={},j=D.attributes;let W=0;const te=B.getAttributes();for(const Z in te)if(te[Z].location>=0){let ue=j[Z];ue===void 0&&(Z==="instanceMatrix"&&E.instanceMatrix&&(ue=E.instanceMatrix),Z==="instanceColor"&&E.instanceColor&&(ue=E.instanceColor));const ye={};ye.attribute=ue,ue&&ue.data&&(ye.data=ue.data),G[Z]=ye,W++}r.attributes=G,r.attributesNum=W,r.index=H}function x(){const E=r.newAttributes;for(let D=0,B=E.length;D<B;D++)E[D]=0}function g(E){m(E,0)}function m(E,D){const B=r.newAttributes,H=r.enabledAttributes,G=r.attributeDivisors;B[E]=1,H[E]===0&&(s.enableVertexAttribArray(E),H[E]=1),G[E]!==D&&(s.vertexAttribDivisor(E,D),G[E]=D)}function b(){const E=r.newAttributes,D=r.enabledAttributes;for(let B=0,H=D.length;B<H;B++)D[B]!==E[B]&&(s.disableVertexAttribArray(B),D[B]=0)}function M(E,D,B,H,G,j,W){W===!0?s.vertexAttribIPointer(E,D,B,G,j):s.vertexAttribPointer(E,D,B,H,G,j)}function y(E,D,B,H){x();const G=H.attributes,j=B.getAttributes(),W=D.defaultAttributeValues;for(const te in j){const Z=j[te];if(Z.location>=0){let ce=G[te];if(ce===void 0&&(te==="instanceMatrix"&&E.instanceMatrix&&(ce=E.instanceMatrix),te==="instanceColor"&&E.instanceColor&&(ce=E.instanceColor)),ce!==void 0){const ue=ce.normalized,ye=ce.itemSize,me=e.get(ce);if(me===void 0)continue;const ve=me.buffer,J=me.type,le=me.bytesPerElement,de=J===s.INT||J===s.UNSIGNED_INT||ce.gpuType===xa;if(ce.isInterleavedBufferAttribute){const ge=ce.data,Pe=ge.stride,Ue=ce.offset;if(ge.isInstancedInterleavedBuffer){for(let He=0;He<Z.locationSize;He++)m(Z.location+He,ge.meshPerAttribute);E.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let He=0;He<Z.locationSize;He++)g(Z.location+He);s.bindBuffer(s.ARRAY_BUFFER,ve);for(let He=0;He<Z.locationSize;He++)M(Z.location+He,ye/Z.locationSize,J,ue,Pe*le,(Ue+ye/Z.locationSize*He)*le,de)}else{if(ce.isInstancedBufferAttribute){for(let ge=0;ge<Z.locationSize;ge++)m(Z.location+ge,ce.meshPerAttribute);E.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let ge=0;ge<Z.locationSize;ge++)g(Z.location+ge);s.bindBuffer(s.ARRAY_BUFFER,ve);for(let ge=0;ge<Z.locationSize;ge++)M(Z.location+ge,ye/Z.locationSize,J,ue,ye*le,ye/Z.locationSize*ge*le,de)}}else if(W!==void 0){const ue=W[te];if(ue!==void 0)switch(ue.length){case 2:s.vertexAttrib2fv(Z.location,ue);break;case 3:s.vertexAttrib3fv(Z.location,ue);break;case 4:s.vertexAttrib4fv(Z.location,ue);break;default:s.vertexAttrib1fv(Z.location,ue)}}}}b()}function U(){I();for(const E in n){const D=n[E];for(const B in D){const H=D[B];for(const G in H)h(H[G].object),delete H[G];delete D[B]}delete n[E]}}function L(E){if(n[E.id]===void 0)return;const D=n[E.id];for(const B in D){const H=D[B];for(const G in H)h(H[G].object),delete H[G];delete D[B]}delete n[E.id]}function P(E){for(const D in n){const B=n[D];if(B[E.id]===void 0)continue;const H=B[E.id];for(const G in H)h(H[G].object),delete H[G];delete B[E.id]}}function I(){w(),o=!0,r!==i&&(r=i,l(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:w,dispose:U,releaseStatesOfGeometry:L,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function Ip(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let _=0;_<u;_++)p+=h[_];t.update(p,n,1)}function c(l,h,u,f){if(u===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<l.length;_++)o(l[_],h[_],f[_]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let _=0;for(let x=0;x<u;x++)_+=h[x]*f[x];t.update(_,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Dp(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(P){return!(P!==sn&&n.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const I=P===nn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Wn&&n.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Ht&&!I)}function c(P){if(P==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),U=_>0,L=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:U,maxSamples:L}}function Np(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new gi,a=new $e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const p=u.length!==0||f||n!==0||i;return i=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){const _=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!i||_===null||_.length===0||r&&!g)r?h(null):l();else{const b=r?0:n,M=b*4;let y=m.clippingState||null;c.value=y,y=h(_,f,M,p);for(let U=0;U!==M;++U)y[U]=t[U];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,p,_){const x=u!==null?u.length:0;let g=null;if(x!==0){if(g=c.value,_!==!0||g===null){const m=p+x*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,y=p;M!==x;++M,y+=4)o.copy(u[M]).applyMatrix4(b,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function Up(s){let e=new WeakMap;function t(o,a){return a===Ls?o.mapping=Ki:a===No&&(o.mapping=Yi),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ls||a===No)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Xu(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class wa extends Vl{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const zi=4,xc=[.125,.215,.35,.446,.526,.582],vi=20,oo=new wa,vc=new Fe;let ao=null,co=0,lo=0,ho=!1;const _i=(1+Math.sqrt(5))/2,Fi=1/_i,yc=[new F(-_i,Fi,0),new F(_i,Fi,0),new F(-Fi,0,_i),new F(Fi,0,_i),new F(0,_i,-Fi),new F(0,_i,Fi),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)];class la{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){ao=this._renderer.getRenderTarget(),co=this._renderer.getActiveCubeFace(),lo=this._renderer.getActiveMipmapLevel(),ho=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ao,co,lo),this._renderer.xr.enabled=ho,e.scissorTest=!1,cr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ki||e.mapping===Yi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ao=this._renderer.getRenderTarget(),co=this._renderer.getActiveCubeFace(),lo=this._renderer.getActiveMipmapLevel(),ho=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ct,minFilter:Ct,generateMipmaps:!1,type:nn,format:sn,colorSpace:It,depthBuffer:!1},i=Mc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mc(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Fp(r)),this._blurMaterial=Op(r,e,t)}return i}_compileMaterial(e){const t=new Re(this._lodPlanes[0],e);this._renderer.compile(t,oo)}_sceneToCubeUV(e,t,n,i){const a=new zt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(vc),h.toneMapping=si,h.autoClear=!1;const p=new Et({name:"PMREM.Background",side:Zt,depthWrite:!1,depthTest:!1}),_=new Re(new ot,p);let x=!1;const g=e.background;g?g.isColor&&(p.color.copy(g),e.background=null,x=!0):(p.color.copy(vc),x=!0);for(let m=0;m<6;m++){const b=m%3;b===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):b===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));const M=this._cubeSize;cr(i,b*M,m>2?M:0,M,M),h.setRenderTarget(i),x&&h.render(_,a),h.render(e,a)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Ki||e.mapping===Yi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=bc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sc());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new Re(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;cr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,oo)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=yc[(i-r-1)%yc.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Re(this._lodPlanes[i],l),f=l.uniforms,p=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*vi-1),x=r/_,g=isFinite(r)?1+Math.floor(h*x):vi;g>vi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${vi}`);const m=[];let b=0;for(let P=0;P<vi;++P){const I=P/x,w=Math.exp(-I*I/2);m.push(w),P===0?b+=w:P<g&&(b+=2*w)}for(let P=0;P<m.length;P++)m[P]=m[P]/b;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:M}=this;f.dTheta.value=_,f.mipInt.value=M-n;const y=this._sizeLods[i],U=3*y*(i>M-zi?i-M+zi:0),L=4*(this._cubeSize-y);cr(t,U,L,3*y,2*y),c.setRenderTarget(t),c.render(u,oo)}}function Fp(s){const e=[],t=[],n=[];let i=s;const r=s-zi+1+xc.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let c=1/a;o>s-zi?c=xc[o-s+zi-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,_=6,x=3,g=2,m=1,b=new Float32Array(x*_*p),M=new Float32Array(g*_*p),y=new Float32Array(m*_*p);for(let L=0;L<p;L++){const P=L%3*2/3-1,I=L>2?0:-1,w=[P,I,0,P+2/3,I,0,P+2/3,I+1,0,P,I,0,P+2/3,I+1,0,P,I+1,0];b.set(w,x*_*L),M.set(f,g*_*L);const E=[L,L,L,L,L,L];y.set(E,m*_*L)}const U=new Ut;U.setAttribute("position",new bt(b,x)),U.setAttribute("uv",new bt(M,g)),U.setAttribute("faceIndex",new bt(y,m)),e.push(U),i>zi&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Mc(s,e,t){const n=new ri(s,e,t);return n.texture.mapping=Pr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function cr(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Op(s,e,t){const n=new Float32Array(vi),i=new F(0,1,0);return new oi({name:"SphericalGaussianBlur",defines:{n:vi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Aa(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Sc(){return new oi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Aa(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function bc(){return new oi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Aa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function Aa(){return`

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
	`}function Bp(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Ls||c===No,h=c===Ki||c===Yi;if(l||h){let u=e.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new la(s)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const p=a.image;return l&&p&&p.height>0||h&&p&&i(p)?(t===null&&(t=new la(s)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function kp(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Es("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function zp(s,e,t,n){const i={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const _ in f.attributes)e.remove(f.attributes[_]);for(const _ in f.morphAttributes){const x=f.morphAttributes[_];for(let g=0,m=x.length;g<m;g++)e.remove(x[g])}f.removeEventListener("dispose",o),delete i[f.id];const p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function c(u){const f=u.attributes;for(const _ in f)e.update(f[_],s.ARRAY_BUFFER);const p=u.morphAttributes;for(const _ in p){const x=p[_];for(let g=0,m=x.length;g<m;g++)e.update(x[g],s.ARRAY_BUFFER)}}function l(u){const f=[],p=u.index,_=u.attributes.position;let x=0;if(p!==null){const b=p.array;x=p.version;for(let M=0,y=b.length;M<y;M+=3){const U=b[M+0],L=b[M+1],P=b[M+2];f.push(U,L,L,P,P,U)}}else if(_!==void 0){const b=_.array;x=_.version;for(let M=0,y=b.length/3-1;M<y;M+=3){const U=M+0,L=M+1,P=M+2;f.push(U,L,L,P,P,U)}}else return;const g=new(Ul(f)?Hl:zl)(f,1);g.version=x;const m=r.get(u);m&&e.remove(m),r.set(u,g)}function h(u){const f=r.get(u);if(f){const p=u.index;p!==null&&f.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Hp(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,p){s.drawElements(n,p,r,f*o),t.update(p,n,1)}function l(f,p,_){_!==0&&(s.drawElementsInstanced(n,p,r,f*o,_),t.update(p,n,_))}function h(f,p,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,_);let g=0;for(let m=0;m<_;m++)g+=p[m];t.update(g,n,1)}function u(f,p,_,x){if(_===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)l(f[m]/o,p[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,x,0,_);let m=0;for(let b=0;b<_;b++)m+=p[b]*x[b];t.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Gp(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Vp(s,e,t){const n=new WeakMap,i=new ut;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let E=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",E)};var p=E;f!==void 0&&f.texture.dispose();const _=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],b=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let y=0;_===!0&&(y=1),x===!0&&(y=2),g===!0&&(y=3);let U=a.attributes.position.count*y,L=1;U>e.maxTextureSize&&(L=Math.ceil(U/e.maxTextureSize),U=e.maxTextureSize);const P=new Float32Array(U*L*4*u),I=new Ol(P,U,L,u);I.type=Ht,I.needsUpdate=!0;const w=y*4;for(let D=0;D<u;D++){const B=m[D],H=b[D],G=M[D],j=U*L*4*D;for(let W=0;W<B.count;W++){const te=W*w;_===!0&&(i.fromBufferAttribute(B,W),P[j+te+0]=i.x,P[j+te+1]=i.y,P[j+te+2]=i.z,P[j+te+3]=0),x===!0&&(i.fromBufferAttribute(H,W),P[j+te+4]=i.x,P[j+te+5]=i.y,P[j+te+6]=i.z,P[j+te+7]=0),g===!0&&(i.fromBufferAttribute(G,W),P[j+te+8]=i.x,P[j+te+9]=i.y,P[j+te+10]=i.z,P[j+te+11]=G.itemSize===4?i.w:1)}}f={count:u,texture:I,size:new nt(U,L)},n.set(a,f),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let _=0;for(let g=0;g<l.length;g++)_+=l[g];const x=a.morphTargetsRelative?1:1-_;c.getUniforms().setValue(s,"morphTargetBaseInfluence",x),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Wp(s,e,t,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}class ql extends Pt{constructor(e,t,n,i,r,o,a,c,l,h=Vi){if(h!==Vi&&h!==Zi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Vi&&(n=yi),n===void 0&&h===Zi&&(n=$i),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Kt,this.minFilter=c!==void 0?c:Kt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Kl=new Pt,Ec=new ql(1,1),Yl=new Ol,$l=new wu,Zl=new Wl,Tc=[],wc=[],Ac=new Float32Array(16),Rc=new Float32Array(9),Cc=new Float32Array(4);function ss(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Tc[i];if(r===void 0&&(r=new Float32Array(i),Tc[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Dt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Nt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Ur(s,e){let t=wc[e];t===void 0&&(t=new Int32Array(e),wc[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Xp(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function qp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;s.uniform2fv(this.addr,e),Nt(t,e)}}function Kp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;s.uniform3fv(this.addr,e),Nt(t,e)}}function Yp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;s.uniform4fv(this.addr,e),Nt(t,e)}}function $p(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,n))return;Cc.set(n),s.uniformMatrix2fv(this.addr,!1,Cc),Nt(t,n)}}function Zp(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,n))return;Rc.set(n),s.uniformMatrix3fv(this.addr,!1,Rc),Nt(t,n)}}function jp(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,n))return;Ac.set(n),s.uniformMatrix4fv(this.addr,!1,Ac),Nt(t,n)}}function Jp(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Qp(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;s.uniform2iv(this.addr,e),Nt(t,e)}}function em(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;s.uniform3iv(this.addr,e),Nt(t,e)}}function tm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;s.uniform4iv(this.addr,e),Nt(t,e)}}function nm(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function im(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;s.uniform2uiv(this.addr,e),Nt(t,e)}}function sm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;s.uniform3uiv(this.addr,e),Nt(t,e)}}function rm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;s.uniform4uiv(this.addr,e),Nt(t,e)}}function om(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Ec.compareFunction=Nl,r=Ec):r=Kl,t.setTexture2D(e||r,i)}function am(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||$l,i)}function cm(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Zl,i)}function lm(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Yl,i)}function hm(s){switch(s){case 5126:return Xp;case 35664:return qp;case 35665:return Kp;case 35666:return Yp;case 35674:return $p;case 35675:return Zp;case 35676:return jp;case 5124:case 35670:return Jp;case 35667:case 35671:return Qp;case 35668:case 35672:return em;case 35669:case 35673:return tm;case 5125:return nm;case 36294:return im;case 36295:return sm;case 36296:return rm;case 35678:case 36198:case 36298:case 36306:case 35682:return om;case 35679:case 36299:case 36307:return am;case 35680:case 36300:case 36308:case 36293:return cm;case 36289:case 36303:case 36311:case 36292:return lm}}function um(s,e){s.uniform1fv(this.addr,e)}function dm(s,e){const t=ss(e,this.size,2);s.uniform2fv(this.addr,t)}function fm(s,e){const t=ss(e,this.size,3);s.uniform3fv(this.addr,t)}function pm(s,e){const t=ss(e,this.size,4);s.uniform4fv(this.addr,t)}function mm(s,e){const t=ss(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function gm(s,e){const t=ss(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function _m(s,e){const t=ss(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function xm(s,e){s.uniform1iv(this.addr,e)}function vm(s,e){s.uniform2iv(this.addr,e)}function ym(s,e){s.uniform3iv(this.addr,e)}function Mm(s,e){s.uniform4iv(this.addr,e)}function Sm(s,e){s.uniform1uiv(this.addr,e)}function bm(s,e){s.uniform2uiv(this.addr,e)}function Em(s,e){s.uniform3uiv(this.addr,e)}function Tm(s,e){s.uniform4uiv(this.addr,e)}function wm(s,e,t){const n=this.cache,i=e.length,r=Ur(t,i);Dt(n,r)||(s.uniform1iv(this.addr,r),Nt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Kl,r[o])}function Am(s,e,t){const n=this.cache,i=e.length,r=Ur(t,i);Dt(n,r)||(s.uniform1iv(this.addr,r),Nt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||$l,r[o])}function Rm(s,e,t){const n=this.cache,i=e.length,r=Ur(t,i);Dt(n,r)||(s.uniform1iv(this.addr,r),Nt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Zl,r[o])}function Cm(s,e,t){const n=this.cache,i=e.length,r=Ur(t,i);Dt(n,r)||(s.uniform1iv(this.addr,r),Nt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Yl,r[o])}function Lm(s){switch(s){case 5126:return um;case 35664:return dm;case 35665:return fm;case 35666:return pm;case 35674:return mm;case 35675:return gm;case 35676:return _m;case 5124:case 35670:return xm;case 35667:case 35671:return vm;case 35668:case 35672:return ym;case 35669:case 35673:return Mm;case 5125:return Sm;case 36294:return bm;case 36295:return Em;case 36296:return Tm;case 35678:case 36198:case 36298:case 36306:case 35682:return wm;case 35679:case 36299:case 36307:return Am;case 35680:case 36300:case 36308:case 36293:return Rm;case 36289:case 36303:case 36311:case 36292:return Cm}}class Pm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=hm(t.type)}}class Im{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Lm(t.type)}}class Dm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const uo=/(\w+)(\])?(\[|\.)?/g;function Lc(s,e){s.seq.push(e),s.map[e.id]=e}function Nm(s,e,t){const n=s.name,i=n.length;for(uo.lastIndex=0;;){const r=uo.exec(n),o=uo.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Lc(t,l===void 0?new Pm(a,s,e):new Im(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new Dm(a),Lc(t,u)),t=u}}}class Tr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Nm(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function Pc(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const Um=37297;let Fm=0;function Om(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Ic=new $e;function Bm(s){tt._getMatrix(Ic,tt.workingColorSpace,s);const e=`mat3( ${Ic.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(s)){case Dr:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Dc(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+Om(s.getShaderSource(e),o)}else return i}function km(s,e){const t=Bm(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function zm(s,e){let t;switch(e){case Fh:t="Linear";break;case Oh:t="Reinhard";break;case Bh:t="Cineon";break;case yl:t="ACESFilmic";break;case zh:t="AgX";break;case Hh:t="Neutral";break;case kh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const lr=new F;function Hm(){tt.getLuminanceCoefficients(lr);const s=lr.x.toFixed(4),e=lr.y.toFixed(4),t=lr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ts).join(`
`)}function Vm(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Wm(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Ts(s){return s!==""}function Nc(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Uc(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Xm=/^[ \t]*#include +<([\w\d./]+)>/gm;function ha(s){return s.replace(Xm,Km)}const qm=new Map;function Km(s,e){let t=Ze[e];if(t===void 0){const n=qm.get(e);if(n!==void 0)t=Ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ha(t)}const Ym=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fc(s){return s.replace(Ym,$m)}function $m(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Oc(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Zm(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===_l?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===xl?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Un&&(e="SHADOWMAP_TYPE_VSM"),e}function jm(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ki:case Yi:e="ENVMAP_TYPE_CUBE";break;case Pr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Jm(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Yi:e="ENVMAP_MODE_REFRACTION";break}return e}function Qm(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case vl:e="ENVMAP_BLENDING_MULTIPLY";break;case Nh:e="ENVMAP_BLENDING_MIX";break;case Uh:e="ENVMAP_BLENDING_ADD";break}return e}function eg(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function tg(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=Zm(t),l=jm(t),h=Jm(t),u=Qm(t),f=eg(t),p=Gm(t),_=Vm(r),x=i.createProgram();let g,m,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ts).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ts).join(`
`),m.length>0&&(m+=`
`)):(g=[Oc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ts).join(`
`),m=[Oc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==si?"#define TONE_MAPPING":"",t.toneMapping!==si?Ze.tonemapping_pars_fragment:"",t.toneMapping!==si?zm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,km("linearToOutputTexel",t.outputColorSpace),Hm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ts).join(`
`)),o=ha(o),o=Nc(o,t),o=Uc(o,t),a=ha(a),a=Nc(a,t),a=Uc(a,t),o=Fc(o),a=Fc(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Za?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Za?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=b+g+o,y=b+m+a,U=Pc(i,i.VERTEX_SHADER,M),L=Pc(i,i.FRAGMENT_SHADER,y);i.attachShader(x,U),i.attachShader(x,L),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function P(D){if(s.debug.checkShaderErrors){const B=i.getProgramInfoLog(x).trim(),H=i.getShaderInfoLog(U).trim(),G=i.getShaderInfoLog(L).trim();let j=!0,W=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(j=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,U,L);else{const te=Dc(i,U,"vertex"),Z=Dc(i,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+B+`
`+te+`
`+Z)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(H===""||G==="")&&(W=!1);W&&(D.diagnostics={runnable:j,programLog:B,vertexShader:{log:H,prefix:g},fragmentShader:{log:G,prefix:m}})}i.deleteShader(U),i.deleteShader(L),I=new Tr(i,x),w=Wm(i,x)}let I;this.getUniforms=function(){return I===void 0&&P(this),I};let w;this.getAttributes=function(){return w===void 0&&P(this),w};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(x,Um)),E},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Fm++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=U,this.fragmentShader=L,this}let ng=0;class ig{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new sg(e),t.set(e,n)),n}}class sg{constructor(e){this.id=ng++,this.code=e,this.usedTimes=0}}function rg(s,e,t,n,i,r,o){const a=new Bl,c=new ig,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let p=i.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return l.add(w),w===0?"uv":`uv${w}`}function g(w,E,D,B,H){const G=B.fog,j=H.geometry,W=w.isMeshStandardMaterial?B.environment:null,te=(w.isMeshStandardMaterial?t:e).get(w.envMap||W),Z=te&&te.mapping===Pr?te.image.height:null,ce=_[w.type];w.precision!==null&&(p=i.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));const ue=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ye=ue!==void 0?ue.length:0;let me=0;j.morphAttributes.position!==void 0&&(me=1),j.morphAttributes.normal!==void 0&&(me=2),j.morphAttributes.color!==void 0&&(me=3);let ve,J,le,de;if(ce){const lt=xn[ce];ve=lt.vertexShader,J=lt.fragmentShader}else ve=w.vertexShader,J=w.fragmentShader,c.update(w),le=c.getVertexShaderID(w),de=c.getFragmentShaderID(w);const ge=s.getRenderTarget(),Pe=s.state.buffers.depth.getReversed(),Ue=H.isInstancedMesh===!0,He=H.isBatchedMesh===!0,rt=!!w.map,Ve=!!w.matcap,mt=!!te,k=!!w.aoMap,Lt=!!w.lightMap,Te=!!w.bumpMap,ze=!!w.normalMap,we=!!w.displacementMap,Ye=!!w.emissiveMap,Oe=!!w.metalnessMap,C=!!w.roughnessMap,T=w.anisotropy>0,X=w.clearcoat>0,ie=w.dispersion>0,re=w.iridescence>0,ne=w.sheen>0,De=w.transmission>0,Se=T&&!!w.anisotropyMap,Ae=X&&!!w.clearcoatMap,it=X&&!!w.clearcoatNormalMap,pe=X&&!!w.clearcoatRoughnessMap,Le=re&&!!w.iridescenceMap,Ie=re&&!!w.iridescenceThicknessMap,Ne=ne&&!!w.sheenColorMap,Ce=ne&&!!w.sheenRoughnessMap,We=!!w.specularMap,Be=!!w.specularColorMap,Xe=!!w.specularIntensityMap,O=De&&!!w.transmissionMap,$=De&&!!w.thicknessMap,Q=!!w.gradientMap,se=!!w.alphaMap,Ee=w.alphaTest>0,be=!!w.alphaHash,qe=!!w.extensions;let St=si;w.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(St=s.toneMapping);const Ft={shaderID:ce,shaderType:w.type,shaderName:w.name,vertexShader:ve,fragmentShader:J,defines:w.defines,customVertexShaderID:le,customFragmentShaderID:de,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:He,batchingColor:He&&H._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&H.instanceColor!==null,instancingMorph:Ue&&H.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ge===null?s.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:It,alphaToCoverage:!!w.alphaToCoverage,map:rt,matcap:Ve,envMap:mt,envMapMode:mt&&te.mapping,envMapCubeUVHeight:Z,aoMap:k,lightMap:Lt,bumpMap:Te,normalMap:ze,displacementMap:f&&we,emissiveMap:Ye,normalMapObjectSpace:ze&&w.normalMapType===Kh,normalMapTangentSpace:ze&&w.normalMapType===Dl,metalnessMap:Oe,roughnessMap:C,anisotropy:T,anisotropyMap:Se,clearcoat:X,clearcoatMap:Ae,clearcoatNormalMap:it,clearcoatRoughnessMap:pe,dispersion:ie,iridescence:re,iridescenceMap:Le,iridescenceThicknessMap:Ie,sheen:ne,sheenColorMap:Ne,sheenRoughnessMap:Ce,specularMap:We,specularColorMap:Be,specularIntensityMap:Xe,transmission:De,transmissionMap:O,thicknessMap:$,gradientMap:Q,opaque:w.transparent===!1&&w.blending===Gi&&w.alphaToCoverage===!1,alphaMap:se,alphaTest:Ee,alphaHash:be,combine:w.combine,mapUv:rt&&x(w.map.channel),aoMapUv:k&&x(w.aoMap.channel),lightMapUv:Lt&&x(w.lightMap.channel),bumpMapUv:Te&&x(w.bumpMap.channel),normalMapUv:ze&&x(w.normalMap.channel),displacementMapUv:we&&x(w.displacementMap.channel),emissiveMapUv:Ye&&x(w.emissiveMap.channel),metalnessMapUv:Oe&&x(w.metalnessMap.channel),roughnessMapUv:C&&x(w.roughnessMap.channel),anisotropyMapUv:Se&&x(w.anisotropyMap.channel),clearcoatMapUv:Ae&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:it&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&x(w.sheenRoughnessMap.channel),specularMapUv:We&&x(w.specularMap.channel),specularColorMapUv:Be&&x(w.specularColorMap.channel),specularIntensityMapUv:Xe&&x(w.specularIntensityMap.channel),transmissionMapUv:O&&x(w.transmissionMap.channel),thicknessMapUv:$&&x(w.thicknessMap.channel),alphaMapUv:se&&x(w.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(ze||T),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!j.attributes.uv&&(rt||se),fog:!!G,useFog:w.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Pe,skinning:H.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:me,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:St,decodeVideoTexture:rt&&w.map.isVideoTexture===!0&&tt.getTransfer(w.map.colorSpace)===gt,decodeVideoTextureEmissive:Ye&&w.emissiveMap.isVideoTexture===!0&&tt.getTransfer(w.emissiveMap.colorSpace)===gt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===qt,flipSided:w.side===Zt,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:qe&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&w.extensions.multiDraw===!0||He)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ft.vertexUv1s=l.has(1),Ft.vertexUv2s=l.has(2),Ft.vertexUv3s=l.has(3),l.clear(),Ft}function m(w){const E=[];if(w.shaderID?E.push(w.shaderID):(E.push(w.customVertexShaderID),E.push(w.customFragmentShaderID)),w.defines!==void 0)for(const D in w.defines)E.push(D),E.push(w.defines[D]);return w.isRawShaderMaterial===!1&&(b(E,w),M(E,w),E.push(s.outputColorSpace)),E.push(w.customProgramCacheKey),E.join()}function b(w,E){w.push(E.precision),w.push(E.outputColorSpace),w.push(E.envMapMode),w.push(E.envMapCubeUVHeight),w.push(E.mapUv),w.push(E.alphaMapUv),w.push(E.lightMapUv),w.push(E.aoMapUv),w.push(E.bumpMapUv),w.push(E.normalMapUv),w.push(E.displacementMapUv),w.push(E.emissiveMapUv),w.push(E.metalnessMapUv),w.push(E.roughnessMapUv),w.push(E.anisotropyMapUv),w.push(E.clearcoatMapUv),w.push(E.clearcoatNormalMapUv),w.push(E.clearcoatRoughnessMapUv),w.push(E.iridescenceMapUv),w.push(E.iridescenceThicknessMapUv),w.push(E.sheenColorMapUv),w.push(E.sheenRoughnessMapUv),w.push(E.specularMapUv),w.push(E.specularColorMapUv),w.push(E.specularIntensityMapUv),w.push(E.transmissionMapUv),w.push(E.thicknessMapUv),w.push(E.combine),w.push(E.fogExp2),w.push(E.sizeAttenuation),w.push(E.morphTargetsCount),w.push(E.morphAttributeCount),w.push(E.numDirLights),w.push(E.numPointLights),w.push(E.numSpotLights),w.push(E.numSpotLightMaps),w.push(E.numHemiLights),w.push(E.numRectAreaLights),w.push(E.numDirLightShadows),w.push(E.numPointLightShadows),w.push(E.numSpotLightShadows),w.push(E.numSpotLightShadowsWithMaps),w.push(E.numLightProbes),w.push(E.shadowMapType),w.push(E.toneMapping),w.push(E.numClippingPlanes),w.push(E.numClipIntersection),w.push(E.depthPacking)}function M(w,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reverseDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){const E=_[w.type];let D;if(E){const B=xn[E];D=Hu.clone(B.uniforms)}else D=w.uniforms;return D}function U(w,E){let D;for(let B=0,H=h.length;B<H;B++){const G=h[B];if(G.cacheKey===E){D=G,++D.usedTimes;break}}return D===void 0&&(D=new tg(s,E,w,r),h.push(D)),D}function L(w){if(--w.usedTimes===0){const E=h.indexOf(w);h[E]=h[h.length-1],h.pop(),w.destroy()}}function P(w){c.remove(w)}function I(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:U,releaseProgram:L,releaseShaderCache:P,programs:h,dispose:I}}function og(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function ag(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Bc(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function kc(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,f,p,_,x,g){let m=s[e];return m===void 0?(m={id:u.id,object:u,geometry:f,material:p,groupOrder:_,renderOrder:u.renderOrder,z:x,group:g},s[e]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=p,m.groupOrder=_,m.renderOrder=u.renderOrder,m.z=x,m.group=g),e++,m}function a(u,f,p,_,x,g){const m=o(u,f,p,_,x,g);p.transmission>0?n.push(m):p.transparent===!0?i.push(m):t.push(m)}function c(u,f,p,_,x,g){const m=o(u,f,p,_,x,g);p.transmission>0?n.unshift(m):p.transparent===!0?i.unshift(m):t.unshift(m)}function l(u,f){t.length>1&&t.sort(u||ag),n.length>1&&n.sort(f||Bc),i.length>1&&i.sort(f||Bc)}function h(){for(let u=e,f=s.length;u<f;u++){const p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function cg(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new kc,s.set(n,[o])):i>=r.length?(o=new kc,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function lg(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Fe};break;case"SpotLight":t={position:new F,direction:new F,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new F,halfWidth:new F,halfHeight:new F};break}return s[e.id]=t,t}}}function hg(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let ug=0;function dg(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function fg(s){const e=new lg,t=hg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);const i=new F,r=new Ke,o=new Ke;function a(l){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let p=0,_=0,x=0,g=0,m=0,b=0,M=0,y=0,U=0,L=0,P=0;l.sort(dg);for(let w=0,E=l.length;w<E;w++){const D=l[w],B=D.color,H=D.intensity,G=D.distance,j=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=B.r*H,u+=B.g*H,f+=B.b*H;else if(D.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(D.sh.coefficients[W],H);P++}else if(D.isDirectionalLight){const W=e.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const te=D.shadow,Z=t.get(D);Z.shadowIntensity=te.intensity,Z.shadowBias=te.bias,Z.shadowNormalBias=te.normalBias,Z.shadowRadius=te.radius,Z.shadowMapSize=te.mapSize,n.directionalShadow[p]=Z,n.directionalShadowMap[p]=j,n.directionalShadowMatrix[p]=D.shadow.matrix,b++}n.directional[p]=W,p++}else if(D.isSpotLight){const W=e.get(D);W.position.setFromMatrixPosition(D.matrixWorld),W.color.copy(B).multiplyScalar(H),W.distance=G,W.coneCos=Math.cos(D.angle),W.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),W.decay=D.decay,n.spot[x]=W;const te=D.shadow;if(D.map&&(n.spotLightMap[U]=D.map,U++,te.updateMatrices(D),D.castShadow&&L++),n.spotLightMatrix[x]=te.matrix,D.castShadow){const Z=t.get(D);Z.shadowIntensity=te.intensity,Z.shadowBias=te.bias,Z.shadowNormalBias=te.normalBias,Z.shadowRadius=te.radius,Z.shadowMapSize=te.mapSize,n.spotShadow[x]=Z,n.spotShadowMap[x]=j,y++}x++}else if(D.isRectAreaLight){const W=e.get(D);W.color.copy(B).multiplyScalar(H),W.halfWidth.set(D.width*.5,0,0),W.halfHeight.set(0,D.height*.5,0),n.rectArea[g]=W,g++}else if(D.isPointLight){const W=e.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),W.distance=D.distance,W.decay=D.decay,D.castShadow){const te=D.shadow,Z=t.get(D);Z.shadowIntensity=te.intensity,Z.shadowBias=te.bias,Z.shadowNormalBias=te.normalBias,Z.shadowRadius=te.radius,Z.shadowMapSize=te.mapSize,Z.shadowCameraNear=te.camera.near,Z.shadowCameraFar=te.camera.far,n.pointShadow[_]=Z,n.pointShadowMap[_]=j,n.pointShadowMatrix[_]=D.shadow.matrix,M++}n.point[_]=W,_++}else if(D.isHemisphereLight){const W=e.get(D);W.skyColor.copy(D.color).multiplyScalar(H),W.groundColor.copy(D.groundColor).multiplyScalar(H),n.hemi[m]=W,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const I=n.hash;(I.directionalLength!==p||I.pointLength!==_||I.spotLength!==x||I.rectAreaLength!==g||I.hemiLength!==m||I.numDirectionalShadows!==b||I.numPointShadows!==M||I.numSpotShadows!==y||I.numSpotMaps!==U||I.numLightProbes!==P)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=g,n.point.length=_,n.hemi.length=m,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+U-L,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=P,I.directionalLength=p,I.pointLength=_,I.spotLength=x,I.rectAreaLength=g,I.hemiLength=m,I.numDirectionalShadows=b,I.numPointShadows=M,I.numSpotShadows=y,I.numSpotMaps=U,I.numLightProbes=P,n.version=ug++)}function c(l,h){let u=0,f=0,p=0,_=0,x=0;const g=h.matrixWorldInverse;for(let m=0,b=l.length;m<b;m++){const M=l[m];if(M.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),u++}else if(M.isSpotLight){const y=n.spot[p];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),p++}else if(M.isRectAreaLight){const y=n.rectArea[_];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){const y=n.hemi[x];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function zc(s){const e=new fg(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function pg(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new zc(s),e.set(i,[a])):r>=o.length?(a=new zc(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class mg extends Sn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Xh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class gg extends Sn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const _g=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function vg(s,e,t){let n=new Ta;const i=new nt,r=new nt,o=new ut,a=new mg({depthPacking:qh}),c=new gg,l={},h=t.maxTextureSize,u={[Vn]:Zt,[Zt]:Vn,[qt]:qt},f=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:_g,fragmentShader:xg}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const _=new Ut;_.setAttribute("position",new bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Re(_,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_l;let m=this.type;this.render=function(L,P,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||L.length===0)return;const w=s.getRenderTarget(),E=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),B=s.state;B.setBlending(ii),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const H=m!==Un&&this.type===Un,G=m===Un&&this.type!==Un;for(let j=0,W=L.length;j<W;j++){const te=L[j],Z=te.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;i.copy(Z.mapSize);const ce=Z.getFrameExtents();if(i.multiply(ce),r.copy(Z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ce.x),i.x=r.x*ce.x,Z.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ce.y),i.y=r.y*ce.y,Z.mapSize.y=r.y)),Z.map===null||H===!0||G===!0){const ye=this.type!==Un?{minFilter:Kt,magFilter:Kt}:{};Z.map!==null&&Z.map.dispose(),Z.map=new ri(i.x,i.y,ye),Z.map.texture.name=te.name+".shadowMap",Z.camera.updateProjectionMatrix()}s.setRenderTarget(Z.map),s.clear();const ue=Z.getViewportCount();for(let ye=0;ye<ue;ye++){const me=Z.getViewport(ye);o.set(r.x*me.x,r.y*me.y,r.x*me.z,r.y*me.w),B.viewport(o),Z.updateMatrices(te,ye),n=Z.getFrustum(),y(P,I,Z.camera,te,this.type)}Z.isPointLightShadow!==!0&&this.type===Un&&b(Z,I),Z.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(w,E,D)};function b(L,P){const I=e.update(x);f.defines.VSM_SAMPLES!==L.blurSamples&&(f.defines.VSM_SAMPLES=L.blurSamples,p.defines.VSM_SAMPLES=L.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new ri(i.x,i.y)),f.uniforms.shadow_pass.value=L.map.texture,f.uniforms.resolution.value=L.mapSize,f.uniforms.radius.value=L.radius,s.setRenderTarget(L.mapPass),s.clear(),s.renderBufferDirect(P,null,I,f,x,null),p.uniforms.shadow_pass.value=L.mapPass.texture,p.uniforms.resolution.value=L.mapSize,p.uniforms.radius.value=L.radius,s.setRenderTarget(L.map),s.clear(),s.renderBufferDirect(P,null,I,p,x,null)}function M(L,P,I,w){let E=null;const D=I.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(D!==void 0)E=D;else if(E=I.isPointLight===!0?c:a,s.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const B=E.uuid,H=P.uuid;let G=l[B];G===void 0&&(G={},l[B]=G);let j=G[H];j===void 0&&(j=E.clone(),G[H]=j,P.addEventListener("dispose",U)),E=j}if(E.visible=P.visible,E.wireframe=P.wireframe,w===Un?E.side=P.shadowSide!==null?P.shadowSide:P.side:E.side=P.shadowSide!==null?P.shadowSide:u[P.side],E.alphaMap=P.alphaMap,E.alphaTest=P.alphaTest,E.map=P.map,E.clipShadows=P.clipShadows,E.clippingPlanes=P.clippingPlanes,E.clipIntersection=P.clipIntersection,E.displacementMap=P.displacementMap,E.displacementScale=P.displacementScale,E.displacementBias=P.displacementBias,E.wireframeLinewidth=P.wireframeLinewidth,E.linewidth=P.linewidth,I.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const B=s.properties.get(E);B.light=I}return E}function y(L,P,I,w,E){if(L.visible===!1)return;if(L.layers.test(P.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&E===Un)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,L.matrixWorld);const H=e.update(L),G=L.material;if(Array.isArray(G)){const j=H.groups;for(let W=0,te=j.length;W<te;W++){const Z=j[W],ce=G[Z.materialIndex];if(ce&&ce.visible){const ue=M(L,ce,w,E);L.onBeforeShadow(s,L,P,I,H,ue,Z),s.renderBufferDirect(I,null,H,ue,L,Z),L.onAfterShadow(s,L,P,I,H,ue,Z)}}}else if(G.visible){const j=M(L,G,w,E);L.onBeforeShadow(s,L,P,I,H,j,null),s.renderBufferDirect(I,null,H,j,L,null),L.onAfterShadow(s,L,P,I,H,j,null)}}const B=L.children;for(let H=0,G=B.length;H<G;H++)y(B[H],P,I,w,E)}function U(L){L.target.removeEventListener("dispose",U);for(const I in l){const w=l[I],E=L.target.uuid;E in w&&(w[E].dispose(),delete w[E])}}}const yg={[Ao]:Ro,[Co]:Io,[Lo]:Do,[qi]:Po,[Ro]:Ao,[Io]:Co,[Do]:Lo,[Po]:qi};function Mg(s,e){function t(){let O=!1;const $=new ut;let Q=null;const se=new ut(0,0,0,0);return{setMask:function(Ee){Q!==Ee&&!O&&(s.colorMask(Ee,Ee,Ee,Ee),Q=Ee)},setLocked:function(Ee){O=Ee},setClear:function(Ee,be,qe,St,Ft){Ft===!0&&(Ee*=St,be*=St,qe*=St),$.set(Ee,be,qe,St),se.equals($)===!1&&(s.clearColor(Ee,be,qe,St),se.copy($))},reset:function(){O=!1,Q=null,se.set(-1,0,0,0)}}}function n(){let O=!1,$=!1,Q=null,se=null,Ee=null;return{setReversed:function(be){if($!==be){const qe=e.get("EXT_clip_control");$?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT);const St=Ee;Ee=null,this.setClear(St)}$=be},getReversed:function(){return $},setTest:function(be){be?ge(s.DEPTH_TEST):Pe(s.DEPTH_TEST)},setMask:function(be){Q!==be&&!O&&(s.depthMask(be),Q=be)},setFunc:function(be){if($&&(be=yg[be]),se!==be){switch(be){case Ao:s.depthFunc(s.NEVER);break;case Ro:s.depthFunc(s.ALWAYS);break;case Co:s.depthFunc(s.LESS);break;case qi:s.depthFunc(s.LEQUAL);break;case Lo:s.depthFunc(s.EQUAL);break;case Po:s.depthFunc(s.GEQUAL);break;case Io:s.depthFunc(s.GREATER);break;case Do:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}se=be}},setLocked:function(be){O=be},setClear:function(be){Ee!==be&&($&&(be=1-be),s.clearDepth(be),Ee=be)},reset:function(){O=!1,Q=null,se=null,Ee=null,$=!1}}}function i(){let O=!1,$=null,Q=null,se=null,Ee=null,be=null,qe=null,St=null,Ft=null;return{setTest:function(lt){O||(lt?ge(s.STENCIL_TEST):Pe(s.STENCIL_TEST))},setMask:function(lt){$!==lt&&!O&&(s.stencilMask(lt),$=lt)},setFunc:function(lt,jt,ln){(Q!==lt||se!==jt||Ee!==ln)&&(s.stencilFunc(lt,jt,ln),Q=lt,se=jt,Ee=ln)},setOp:function(lt,jt,ln){(be!==lt||qe!==jt||St!==ln)&&(s.stencilOp(lt,jt,ln),be=lt,qe=jt,St=ln)},setLocked:function(lt){O=lt},setClear:function(lt){Ft!==lt&&(s.clearStencil(lt),Ft=lt)},reset:function(){O=!1,$=null,Q=null,se=null,Ee=null,be=null,qe=null,St=null,Ft=null}}}const r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,p=[],_=null,x=!1,g=null,m=null,b=null,M=null,y=null,U=null,L=null,P=new Fe(0,0,0),I=0,w=!1,E=null,D=null,B=null,H=null,G=null;const j=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,te=0;const Z=s.getParameter(s.VERSION);Z.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(Z)[1]),W=te>=1):Z.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),W=te>=2);let ce=null,ue={};const ye=s.getParameter(s.SCISSOR_BOX),me=s.getParameter(s.VIEWPORT),ve=new ut().fromArray(ye),J=new ut().fromArray(me);function le(O,$,Q,se){const Ee=new Uint8Array(4),be=s.createTexture();s.bindTexture(O,be),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let qe=0;qe<Q;qe++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D($,0,s.RGBA,1,1,se,0,s.RGBA,s.UNSIGNED_BYTE,Ee):s.texImage2D($+qe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ee);return be}const de={};de[s.TEXTURE_2D]=le(s.TEXTURE_2D,s.TEXTURE_2D,1),de[s.TEXTURE_CUBE_MAP]=le(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[s.TEXTURE_2D_ARRAY]=le(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),de[s.TEXTURE_3D]=le(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ge(s.DEPTH_TEST),o.setFunc(qi),Te(!1),ze(Ha),ge(s.CULL_FACE),k(ii);function ge(O){h[O]!==!0&&(s.enable(O),h[O]=!0)}function Pe(O){h[O]!==!1&&(s.disable(O),h[O]=!1)}function Ue(O,$){return u[O]!==$?(s.bindFramebuffer(O,$),u[O]=$,O===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=$),O===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=$),!0):!1}function He(O,$){let Q=p,se=!1;if(O){Q=f.get($),Q===void 0&&(Q=[],f.set($,Q));const Ee=O.textures;if(Q.length!==Ee.length||Q[0]!==s.COLOR_ATTACHMENT0){for(let be=0,qe=Ee.length;be<qe;be++)Q[be]=s.COLOR_ATTACHMENT0+be;Q.length=Ee.length,se=!0}}else Q[0]!==s.BACK&&(Q[0]=s.BACK,se=!0);se&&s.drawBuffers(Q)}function rt(O){return _!==O?(s.useProgram(O),_=O,!0):!1}const Ve={[xi]:s.FUNC_ADD,[_h]:s.FUNC_SUBTRACT,[xh]:s.FUNC_REVERSE_SUBTRACT};Ve[vh]=s.MIN,Ve[yh]=s.MAX;const mt={[Mh]:s.ZERO,[Sh]:s.ONE,[bh]:s.SRC_COLOR,[To]:s.SRC_ALPHA,[Ch]:s.SRC_ALPHA_SATURATE,[Ah]:s.DST_COLOR,[Th]:s.DST_ALPHA,[Eh]:s.ONE_MINUS_SRC_COLOR,[wo]:s.ONE_MINUS_SRC_ALPHA,[Rh]:s.ONE_MINUS_DST_COLOR,[wh]:s.ONE_MINUS_DST_ALPHA,[Lh]:s.CONSTANT_COLOR,[Ph]:s.ONE_MINUS_CONSTANT_COLOR,[Ih]:s.CONSTANT_ALPHA,[Dh]:s.ONE_MINUS_CONSTANT_ALPHA};function k(O,$,Q,se,Ee,be,qe,St,Ft,lt){if(O===ii){x===!0&&(Pe(s.BLEND),x=!1);return}if(x===!1&&(ge(s.BLEND),x=!0),O!==gh){if(O!==g||lt!==w){if((m!==xi||y!==xi)&&(s.blendEquation(s.FUNC_ADD),m=xi,y=xi),lt)switch(O){case Gi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ga:s.blendFunc(s.ONE,s.ONE);break;case Va:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Wa:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Gi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ga:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Va:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Wa:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}b=null,M=null,U=null,L=null,P.set(0,0,0),I=0,g=O,w=lt}return}Ee=Ee||$,be=be||Q,qe=qe||se,($!==m||Ee!==y)&&(s.blendEquationSeparate(Ve[$],Ve[Ee]),m=$,y=Ee),(Q!==b||se!==M||be!==U||qe!==L)&&(s.blendFuncSeparate(mt[Q],mt[se],mt[be],mt[qe]),b=Q,M=se,U=be,L=qe),(St.equals(P)===!1||Ft!==I)&&(s.blendColor(St.r,St.g,St.b,Ft),P.copy(St),I=Ft),g=O,w=!1}function Lt(O,$){O.side===qt?Pe(s.CULL_FACE):ge(s.CULL_FACE);let Q=O.side===Zt;$&&(Q=!Q),Te(Q),O.blending===Gi&&O.transparent===!1?k(ii):k(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);const se=O.stencilWrite;a.setTest(se),se&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ye(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ge(s.SAMPLE_ALPHA_TO_COVERAGE):Pe(s.SAMPLE_ALPHA_TO_COVERAGE)}function Te(O){E!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),E=O)}function ze(O){O!==ph?(ge(s.CULL_FACE),O!==D&&(O===Ha?s.cullFace(s.BACK):O===mh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Pe(s.CULL_FACE),D=O}function we(O){O!==B&&(W&&s.lineWidth(O),B=O)}function Ye(O,$,Q){O?(ge(s.POLYGON_OFFSET_FILL),(H!==$||G!==Q)&&(s.polygonOffset($,Q),H=$,G=Q)):Pe(s.POLYGON_OFFSET_FILL)}function Oe(O){O?ge(s.SCISSOR_TEST):Pe(s.SCISSOR_TEST)}function C(O){O===void 0&&(O=s.TEXTURE0+j-1),ce!==O&&(s.activeTexture(O),ce=O)}function T(O,$,Q){Q===void 0&&(ce===null?Q=s.TEXTURE0+j-1:Q=ce);let se=ue[Q];se===void 0&&(se={type:void 0,texture:void 0},ue[Q]=se),(se.type!==O||se.texture!==$)&&(ce!==Q&&(s.activeTexture(Q),ce=Q),s.bindTexture(O,$||de[O]),se.type=O,se.texture=$)}function X(){const O=ue[ce];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function ie(){try{s.compressedTexImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function re(){try{s.compressedTexImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ne(){try{s.texSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function De(){try{s.texSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Se(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ae(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function it(){try{s.texStorage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function pe(){try{s.texStorage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Le(){try{s.texImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ie(){try{s.texImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ne(O){ve.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),ve.copy(O))}function Ce(O){J.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),J.copy(O))}function We(O,$){let Q=l.get($);Q===void 0&&(Q=new WeakMap,l.set($,Q));let se=Q.get(O);se===void 0&&(se=s.getUniformBlockIndex($,O.name),Q.set(O,se))}function Be(O,$){const se=l.get($).get(O);c.get($)!==se&&(s.uniformBlockBinding($,se,O.__bindingPointIndex),c.set($,se))}function Xe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ce=null,ue={},u={},f=new WeakMap,p=[],_=null,x=!1,g=null,m=null,b=null,M=null,y=null,U=null,L=null,P=new Fe(0,0,0),I=0,w=!1,E=null,D=null,B=null,H=null,G=null,ve.set(0,0,s.canvas.width,s.canvas.height),J.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ge,disable:Pe,bindFramebuffer:Ue,drawBuffers:He,useProgram:rt,setBlending:k,setMaterial:Lt,setFlipSided:Te,setCullFace:ze,setLineWidth:we,setPolygonOffset:Ye,setScissorTest:Oe,activeTexture:C,bindTexture:T,unbindTexture:X,compressedTexImage2D:ie,compressedTexImage3D:re,texImage2D:Le,texImage3D:Ie,updateUBOMapping:We,uniformBlockBinding:Be,texStorage2D:it,texStorage3D:pe,texSubImage2D:ne,texSubImage3D:De,compressedTexSubImage2D:Se,compressedTexSubImage3D:Ae,scissor:Ne,viewport:Ce,reset:Xe}}function Hc(s,e,t,n){const i=Sg(n);switch(t){case wl:return s*e;case Rl:return s*e;case Cl:return s*e*2;case Ir:return s*e/i.components*i.byteLength;case Ma:return s*e/i.components*i.byteLength;case Ll:return s*e*2/i.components*i.byteLength;case Sa:return s*e*2/i.components*i.byteLength;case Al:return s*e*3/i.components*i.byteLength;case sn:return s*e*4/i.components*i.byteLength;case ba:return s*e*4/i.components*i.byteLength;case yr:case Mr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Sr:case br:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Fo:case Bo:return Math.max(s,16)*Math.max(e,8)/4;case Uo:case Oo:return Math.max(s,8)*Math.max(e,8)/2;case ko:case zo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ho:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Go:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Vo:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Wo:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Xo:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case qo:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ko:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case $o:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Zo:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case jo:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Jo:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Qo:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case ea:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case ta:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Er:case na:case ia:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Pl:case sa:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ra:case oa:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Sg(s){switch(s){case Wn:case bl:return{byteLength:1,components:1};case Ps:case El:case nn:return{byteLength:2,components:1};case va:case ya:return{byteLength:2,components:4};case yi:case xa:case Ht:return{byteLength:4,components:1};case Tl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function bg(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new nt,h=new WeakMap;let u;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,T){return p?new OffscreenCanvas(C,T):Ns("canvas")}function x(C,T,X){let ie=1;const re=Oe(C);if((re.width>X||re.height>X)&&(ie=X/Math.max(re.width,re.height)),ie<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const ne=Math.floor(ie*re.width),De=Math.floor(ie*re.height);u===void 0&&(u=_(ne,De));const Se=T?_(ne,De):u;return Se.width=ne,Se.height=De,Se.getContext("2d").drawImage(C,0,0,ne,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+ne+"x"+De+")."),Se}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),C;return C}function g(C){return C.generateMipmaps}function m(C){s.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(C,T,X,ie,re=!1){if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ne=T;if(T===s.RED&&(X===s.FLOAT&&(ne=s.R32F),X===s.HALF_FLOAT&&(ne=s.R16F),X===s.UNSIGNED_BYTE&&(ne=s.R8)),T===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(ne=s.R8UI),X===s.UNSIGNED_SHORT&&(ne=s.R16UI),X===s.UNSIGNED_INT&&(ne=s.R32UI),X===s.BYTE&&(ne=s.R8I),X===s.SHORT&&(ne=s.R16I),X===s.INT&&(ne=s.R32I)),T===s.RG&&(X===s.FLOAT&&(ne=s.RG32F),X===s.HALF_FLOAT&&(ne=s.RG16F),X===s.UNSIGNED_BYTE&&(ne=s.RG8)),T===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(ne=s.RG8UI),X===s.UNSIGNED_SHORT&&(ne=s.RG16UI),X===s.UNSIGNED_INT&&(ne=s.RG32UI),X===s.BYTE&&(ne=s.RG8I),X===s.SHORT&&(ne=s.RG16I),X===s.INT&&(ne=s.RG32I)),T===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(ne=s.RGB8UI),X===s.UNSIGNED_SHORT&&(ne=s.RGB16UI),X===s.UNSIGNED_INT&&(ne=s.RGB32UI),X===s.BYTE&&(ne=s.RGB8I),X===s.SHORT&&(ne=s.RGB16I),X===s.INT&&(ne=s.RGB32I)),T===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(ne=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(ne=s.RGBA16UI),X===s.UNSIGNED_INT&&(ne=s.RGBA32UI),X===s.BYTE&&(ne=s.RGBA8I),X===s.SHORT&&(ne=s.RGBA16I),X===s.INT&&(ne=s.RGBA32I)),T===s.RGB&&X===s.UNSIGNED_INT_5_9_9_9_REV&&(ne=s.RGB9_E5),T===s.RGBA){const De=re?Dr:tt.getTransfer(ie);X===s.FLOAT&&(ne=s.RGBA32F),X===s.HALF_FLOAT&&(ne=s.RGBA16F),X===s.UNSIGNED_BYTE&&(ne=De===gt?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT_4_4_4_4&&(ne=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(ne=s.RGB5_A1)}return(ne===s.R16F||ne===s.R32F||ne===s.RG16F||ne===s.RG32F||ne===s.RGBA16F||ne===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function y(C,T){let X;return C?T===null||T===yi||T===$i?X=s.DEPTH24_STENCIL8:T===Ht?X=s.DEPTH32F_STENCIL8:T===Ps&&(X=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===yi||T===$i?X=s.DEPTH_COMPONENT24:T===Ht?X=s.DEPTH_COMPONENT32F:T===Ps&&(X=s.DEPTH_COMPONENT16),X}function U(C,T){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==Kt&&C.minFilter!==Ct?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function L(C){const T=C.target;T.removeEventListener("dispose",L),I(T),T.isVideoTexture&&h.delete(T)}function P(C){const T=C.target;T.removeEventListener("dispose",P),E(T)}function I(C){const T=n.get(C);if(T.__webglInit===void 0)return;const X=C.source,ie=f.get(X);if(ie){const re=ie[T.__cacheKey];re.usedTimes--,re.usedTimes===0&&w(C),Object.keys(ie).length===0&&f.delete(X)}n.remove(C)}function w(C){const T=n.get(C);s.deleteTexture(T.__webglTexture);const X=C.source,ie=f.get(X);delete ie[T.__cacheKey],o.memory.textures--}function E(C){const T=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(T.__webglFramebuffer[ie]))for(let re=0;re<T.__webglFramebuffer[ie].length;re++)s.deleteFramebuffer(T.__webglFramebuffer[ie][re]);else s.deleteFramebuffer(T.__webglFramebuffer[ie]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[ie])}else{if(Array.isArray(T.__webglFramebuffer))for(let ie=0;ie<T.__webglFramebuffer.length;ie++)s.deleteFramebuffer(T.__webglFramebuffer[ie]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ie=0;ie<T.__webglColorRenderbuffer.length;ie++)T.__webglColorRenderbuffer[ie]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[ie]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const X=C.textures;for(let ie=0,re=X.length;ie<re;ie++){const ne=n.get(X[ie]);ne.__webglTexture&&(s.deleteTexture(ne.__webglTexture),o.memory.textures--),n.remove(X[ie])}n.remove(C)}let D=0;function B(){D=0}function H(){const C=D;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),D+=1,C}function G(C){const T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function j(C,T){const X=n.get(C);if(C.isVideoTexture&&we(C),C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){const ie=C.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(X,C,T);return}}t.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+T)}function W(C,T){const X=n.get(C);if(C.version>0&&X.__version!==C.version){J(X,C,T);return}t.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+T)}function te(C,T){const X=n.get(C);if(C.version>0&&X.__version!==C.version){J(X,C,T);return}t.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+T)}function Z(C,T){const X=n.get(C);if(C.version>0&&X.__version!==C.version){le(X,C,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+T)}const ce={[cn]:s.REPEAT,[yn]:s.CLAMP_TO_EDGE,[wr]:s.MIRRORED_REPEAT},ue={[Kt]:s.NEAREST,[Sl]:s.NEAREST_MIPMAP_NEAREST,[bs]:s.NEAREST_MIPMAP_LINEAR,[Ct]:s.LINEAR,[vr]:s.LINEAR_MIPMAP_NEAREST,[Mn]:s.LINEAR_MIPMAP_LINEAR},ye={[Yh]:s.NEVER,[eu]:s.ALWAYS,[$h]:s.LESS,[Nl]:s.LEQUAL,[Zh]:s.EQUAL,[Qh]:s.GEQUAL,[jh]:s.GREATER,[Jh]:s.NOTEQUAL};function me(C,T){if(T.type===Ht&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Ct||T.magFilter===vr||T.magFilter===bs||T.magFilter===Mn||T.minFilter===Ct||T.minFilter===vr||T.minFilter===bs||T.minFilter===Mn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,ce[T.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,ce[T.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,ce[T.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,ue[T.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,ue[T.minFilter]),T.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,ye[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Kt||T.minFilter!==bs&&T.minFilter!==Mn||T.type===Ht&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");s.texParameterf(C,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ve(C,T){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",L));const ie=T.source;let re=f.get(ie);re===void 0&&(re={},f.set(ie,re));const ne=G(T);if(ne!==C.__cacheKey){re[ne]===void 0&&(re[ne]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,X=!0),re[ne].usedTimes++;const De=re[C.__cacheKey];De!==void 0&&(re[C.__cacheKey].usedTimes--,De.usedTimes===0&&w(T)),C.__cacheKey=ne,C.__webglTexture=re[ne].texture}return X}function J(C,T,X){let ie=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ie=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ie=s.TEXTURE_3D);const re=ve(C,T),ne=T.source;t.bindTexture(ie,C.__webglTexture,s.TEXTURE0+X);const De=n.get(ne);if(ne.version!==De.__version||re===!0){t.activeTexture(s.TEXTURE0+X);const Se=tt.getPrimaries(tt.workingColorSpace),Ae=T.colorSpace===vn?null:tt.getPrimaries(T.colorSpace),it=T.colorSpace===vn||Se===Ae?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let pe=x(T.image,!1,i.maxTextureSize);pe=Ye(T,pe);const Le=r.convert(T.format,T.colorSpace),Ie=r.convert(T.type);let Ne=M(T.internalFormat,Le,Ie,T.colorSpace,T.isVideoTexture);me(ie,T);let Ce;const We=T.mipmaps,Be=T.isVideoTexture!==!0,Xe=De.__version===void 0||re===!0,O=ne.dataReady,$=U(T,pe);if(T.isDepthTexture)Ne=y(T.format===Zi,T.type),Xe&&(Be?t.texStorage2D(s.TEXTURE_2D,1,Ne,pe.width,pe.height):t.texImage2D(s.TEXTURE_2D,0,Ne,pe.width,pe.height,0,Le,Ie,null));else if(T.isDataTexture)if(We.length>0){Be&&Xe&&t.texStorage2D(s.TEXTURE_2D,$,Ne,We[0].width,We[0].height);for(let Q=0,se=We.length;Q<se;Q++)Ce=We[Q],Be?O&&t.texSubImage2D(s.TEXTURE_2D,Q,0,0,Ce.width,Ce.height,Le,Ie,Ce.data):t.texImage2D(s.TEXTURE_2D,Q,Ne,Ce.width,Ce.height,0,Le,Ie,Ce.data);T.generateMipmaps=!1}else Be?(Xe&&t.texStorage2D(s.TEXTURE_2D,$,Ne,pe.width,pe.height),O&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,pe.width,pe.height,Le,Ie,pe.data)):t.texImage2D(s.TEXTURE_2D,0,Ne,pe.width,pe.height,0,Le,Ie,pe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Be&&Xe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,$,Ne,We[0].width,We[0].height,pe.depth);for(let Q=0,se=We.length;Q<se;Q++)if(Ce=We[Q],T.format!==sn)if(Le!==null)if(Be){if(O)if(T.layerUpdates.size>0){const Ee=Hc(Ce.width,Ce.height,T.format,T.type);for(const be of T.layerUpdates){const qe=Ce.data.subarray(be*Ee/Ce.data.BYTES_PER_ELEMENT,(be+1)*Ee/Ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,be,Ce.width,Ce.height,1,Le,qe)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,Ce.width,Ce.height,pe.depth,Le,Ce.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Q,Ne,Ce.width,Ce.height,pe.depth,0,Ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Be?O&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,Ce.width,Ce.height,pe.depth,Le,Ie,Ce.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Q,Ne,Ce.width,Ce.height,pe.depth,0,Le,Ie,Ce.data)}else{Be&&Xe&&t.texStorage2D(s.TEXTURE_2D,$,Ne,We[0].width,We[0].height);for(let Q=0,se=We.length;Q<se;Q++)Ce=We[Q],T.format!==sn?Le!==null?Be?O&&t.compressedTexSubImage2D(s.TEXTURE_2D,Q,0,0,Ce.width,Ce.height,Le,Ce.data):t.compressedTexImage2D(s.TEXTURE_2D,Q,Ne,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Be?O&&t.texSubImage2D(s.TEXTURE_2D,Q,0,0,Ce.width,Ce.height,Le,Ie,Ce.data):t.texImage2D(s.TEXTURE_2D,Q,Ne,Ce.width,Ce.height,0,Le,Ie,Ce.data)}else if(T.isDataArrayTexture)if(Be){if(Xe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,$,Ne,pe.width,pe.height,pe.depth),O)if(T.layerUpdates.size>0){const Q=Hc(pe.width,pe.height,T.format,T.type);for(const se of T.layerUpdates){const Ee=pe.data.subarray(se*Q/pe.data.BYTES_PER_ELEMENT,(se+1)*Q/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,se,pe.width,pe.height,1,Le,Ie,Ee)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Le,Ie,pe.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ne,pe.width,pe.height,pe.depth,0,Le,Ie,pe.data);else if(T.isData3DTexture)Be?(Xe&&t.texStorage3D(s.TEXTURE_3D,$,Ne,pe.width,pe.height,pe.depth),O&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Le,Ie,pe.data)):t.texImage3D(s.TEXTURE_3D,0,Ne,pe.width,pe.height,pe.depth,0,Le,Ie,pe.data);else if(T.isFramebufferTexture){if(Xe)if(Be)t.texStorage2D(s.TEXTURE_2D,$,Ne,pe.width,pe.height);else{let Q=pe.width,se=pe.height;for(let Ee=0;Ee<$;Ee++)t.texImage2D(s.TEXTURE_2D,Ee,Ne,Q,se,0,Le,Ie,null),Q>>=1,se>>=1}}else if(We.length>0){if(Be&&Xe){const Q=Oe(We[0]);t.texStorage2D(s.TEXTURE_2D,$,Ne,Q.width,Q.height)}for(let Q=0,se=We.length;Q<se;Q++)Ce=We[Q],Be?O&&t.texSubImage2D(s.TEXTURE_2D,Q,0,0,Le,Ie,Ce):t.texImage2D(s.TEXTURE_2D,Q,Ne,Le,Ie,Ce);T.generateMipmaps=!1}else if(Be){if(Xe){const Q=Oe(pe);t.texStorage2D(s.TEXTURE_2D,$,Ne,Q.width,Q.height)}O&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Le,Ie,pe)}else t.texImage2D(s.TEXTURE_2D,0,Ne,Le,Ie,pe);g(T)&&m(ie),De.__version=ne.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function le(C,T,X){if(T.image.length!==6)return;const ie=ve(C,T),re=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+X);const ne=n.get(re);if(re.version!==ne.__version||ie===!0){t.activeTexture(s.TEXTURE0+X);const De=tt.getPrimaries(tt.workingColorSpace),Se=T.colorSpace===vn?null:tt.getPrimaries(T.colorSpace),Ae=T.colorSpace===vn||De===Se?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);const it=T.isCompressedTexture||T.image[0].isCompressedTexture,pe=T.image[0]&&T.image[0].isDataTexture,Le=[];for(let se=0;se<6;se++)!it&&!pe?Le[se]=x(T.image[se],!0,i.maxCubemapSize):Le[se]=pe?T.image[se].image:T.image[se],Le[se]=Ye(T,Le[se]);const Ie=Le[0],Ne=r.convert(T.format,T.colorSpace),Ce=r.convert(T.type),We=M(T.internalFormat,Ne,Ce,T.colorSpace),Be=T.isVideoTexture!==!0,Xe=ne.__version===void 0||ie===!0,O=re.dataReady;let $=U(T,Ie);me(s.TEXTURE_CUBE_MAP,T);let Q;if(it){Be&&Xe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,$,We,Ie.width,Ie.height);for(let se=0;se<6;se++){Q=Le[se].mipmaps;for(let Ee=0;Ee<Q.length;Ee++){const be=Q[Ee];T.format!==sn?Ne!==null?Be?O&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ee,0,0,be.width,be.height,Ne,be.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ee,We,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ee,0,0,be.width,be.height,Ne,Ce,be.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ee,We,be.width,be.height,0,Ne,Ce,be.data)}}}else{if(Q=T.mipmaps,Be&&Xe){Q.length>0&&$++;const se=Oe(Le[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,$,We,se.width,se.height)}for(let se=0;se<6;se++)if(pe){Be?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Le[se].width,Le[se].height,Ne,Ce,Le[se].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,We,Le[se].width,Le[se].height,0,Ne,Ce,Le[se].data);for(let Ee=0;Ee<Q.length;Ee++){const qe=Q[Ee].image[se].image;Be?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ee+1,0,0,qe.width,qe.height,Ne,Ce,qe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ee+1,We,qe.width,qe.height,0,Ne,Ce,qe.data)}}else{Be?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Ne,Ce,Le[se]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,We,Ne,Ce,Le[se]);for(let Ee=0;Ee<Q.length;Ee++){const be=Q[Ee];Be?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ee+1,0,0,Ne,Ce,be.image[se]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ee+1,We,Ne,Ce,be.image[se])}}}g(T)&&m(s.TEXTURE_CUBE_MAP),ne.__version=re.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function de(C,T,X,ie,re,ne){const De=r.convert(X.format,X.colorSpace),Se=r.convert(X.type),Ae=M(X.internalFormat,De,Se,X.colorSpace),it=n.get(T),pe=n.get(X);if(pe.__renderTarget=T,!it.__hasExternalTextures){const Le=Math.max(1,T.width>>ne),Ie=Math.max(1,T.height>>ne);re===s.TEXTURE_3D||re===s.TEXTURE_2D_ARRAY?t.texImage3D(re,ne,Ae,Le,Ie,T.depth,0,De,Se,null):t.texImage2D(re,ne,Ae,Le,Ie,0,De,Se,null)}t.bindFramebuffer(s.FRAMEBUFFER,C),ze(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ie,re,pe.__webglTexture,0,Te(T)):(re===s.TEXTURE_2D||re>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ie,re,pe.__webglTexture,ne),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ge(C,T,X){if(s.bindRenderbuffer(s.RENDERBUFFER,C),T.depthBuffer){const ie=T.depthTexture,re=ie&&ie.isDepthTexture?ie.type:null,ne=y(T.stencilBuffer,re),De=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Se=Te(T);ze(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Se,ne,T.width,T.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,Se,ne,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,ne,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,De,s.RENDERBUFFER,C)}else{const ie=T.textures;for(let re=0;re<ie.length;re++){const ne=ie[re],De=r.convert(ne.format,ne.colorSpace),Se=r.convert(ne.type),Ae=M(ne.internalFormat,De,Se,ne.colorSpace),it=Te(T);X&&ze(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,it,Ae,T.width,T.height):ze(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,it,Ae,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Ae,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Pe(C,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ie=n.get(T.depthTexture);ie.__renderTarget=T,(!ie.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),j(T.depthTexture,0);const re=ie.__webglTexture,ne=Te(T);if(T.depthTexture.format===Vi)ze(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,re,0,ne):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,re,0);else if(T.depthTexture.format===Zi)ze(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,re,0,ne):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function Ue(C){const T=n.get(C),X=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){const ie=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ie){const re=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ie.removeEventListener("dispose",re)};ie.addEventListener("dispose",re),T.__depthDisposeCallback=re}T.__boundDepthTexture=ie}if(C.depthTexture&&!T.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Pe(T.__webglFramebuffer,C)}else if(X){T.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[ie]),T.__webglDepthbuffer[ie]===void 0)T.__webglDepthbuffer[ie]=s.createRenderbuffer(),ge(T.__webglDepthbuffer[ie],C,!1);else{const re=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ne=T.__webglDepthbuffer[ie];s.bindRenderbuffer(s.RENDERBUFFER,ne),s.framebufferRenderbuffer(s.FRAMEBUFFER,re,s.RENDERBUFFER,ne)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),ge(T.__webglDepthbuffer,C,!1);else{const ie=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,re=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,re),s.framebufferRenderbuffer(s.FRAMEBUFFER,ie,s.RENDERBUFFER,re)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function He(C,T,X){const ie=n.get(C);T!==void 0&&de(ie.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&Ue(C)}function rt(C){const T=C.texture,X=n.get(C),ie=n.get(T);C.addEventListener("dispose",P);const re=C.textures,ne=C.isWebGLCubeRenderTarget===!0,De=re.length>1;if(De||(ie.__webglTexture===void 0&&(ie.__webglTexture=s.createTexture()),ie.__version=T.version,o.memory.textures++),ne){X.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(T.mipmaps&&T.mipmaps.length>0){X.__webglFramebuffer[Se]=[];for(let Ae=0;Ae<T.mipmaps.length;Ae++)X.__webglFramebuffer[Se][Ae]=s.createFramebuffer()}else X.__webglFramebuffer[Se]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){X.__webglFramebuffer=[];for(let Se=0;Se<T.mipmaps.length;Se++)X.__webglFramebuffer[Se]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(De)for(let Se=0,Ae=re.length;Se<Ae;Se++){const it=n.get(re[Se]);it.__webglTexture===void 0&&(it.__webglTexture=s.createTexture(),o.memory.textures++)}if(C.samples>0&&ze(C)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Se=0;Se<re.length;Se++){const Ae=re[Se];X.__webglColorRenderbuffer[Se]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[Se]);const it=r.convert(Ae.format,Ae.colorSpace),pe=r.convert(Ae.type),Le=M(Ae.internalFormat,it,pe,Ae.colorSpace,C.isXRRenderTarget===!0),Ie=Te(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ie,Le,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Se,s.RENDERBUFFER,X.__webglColorRenderbuffer[Se])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),ge(X.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ne){t.bindTexture(s.TEXTURE_CUBE_MAP,ie.__webglTexture),me(s.TEXTURE_CUBE_MAP,T);for(let Se=0;Se<6;Se++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ae=0;Ae<T.mipmaps.length;Ae++)de(X.__webglFramebuffer[Se][Ae],C,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ae);else de(X.__webglFramebuffer[Se],C,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);g(T)&&m(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let Se=0,Ae=re.length;Se<Ae;Se++){const it=re[Se],pe=n.get(it);t.bindTexture(s.TEXTURE_2D,pe.__webglTexture),me(s.TEXTURE_2D,it),de(X.__webglFramebuffer,C,it,s.COLOR_ATTACHMENT0+Se,s.TEXTURE_2D,0),g(it)&&m(s.TEXTURE_2D)}t.unbindTexture()}else{let Se=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Se=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Se,ie.__webglTexture),me(Se,T),T.mipmaps&&T.mipmaps.length>0)for(let Ae=0;Ae<T.mipmaps.length;Ae++)de(X.__webglFramebuffer[Ae],C,T,s.COLOR_ATTACHMENT0,Se,Ae);else de(X.__webglFramebuffer,C,T,s.COLOR_ATTACHMENT0,Se,0);g(T)&&m(Se),t.unbindTexture()}C.depthBuffer&&Ue(C)}function Ve(C){const T=C.textures;for(let X=0,ie=T.length;X<ie;X++){const re=T[X];if(g(re)){const ne=b(C),De=n.get(re).__webglTexture;t.bindTexture(ne,De),m(ne),t.unbindTexture()}}}const mt=[],k=[];function Lt(C){if(C.samples>0){if(ze(C)===!1){const T=C.textures,X=C.width,ie=C.height;let re=s.COLOR_BUFFER_BIT;const ne=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,De=n.get(C),Se=T.length>1;if(Se)for(let Ae=0;Ae<T.length;Ae++)t.bindFramebuffer(s.FRAMEBUFFER,De.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,De.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Ae=0;Ae<T.length;Ae++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(re|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(re|=s.STENCIL_BUFFER_BIT)),Se){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,De.__webglColorRenderbuffer[Ae]);const it=n.get(T[Ae]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,it,0)}s.blitFramebuffer(0,0,X,ie,0,0,X,ie,re,s.NEAREST),c===!0&&(mt.length=0,k.length=0,mt.push(s.COLOR_ATTACHMENT0+Ae),C.depthBuffer&&C.resolveDepthBuffer===!1&&(mt.push(ne),k.push(ne),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,k)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,mt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Se)for(let Ae=0;Ae<T.length;Ae++){t.bindFramebuffer(s.FRAMEBUFFER,De.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.RENDERBUFFER,De.__webglColorRenderbuffer[Ae]);const it=n.get(T[Ae]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,De.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.TEXTURE_2D,it,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const T=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Te(C){return Math.min(i.maxSamples,C.samples)}function ze(C){const T=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function we(C){const T=o.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function Ye(C,T){const X=C.colorSpace,ie=C.format,re=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==It&&X!==vn&&(tt.getTransfer(X)===gt?(ie!==sn||re!==Wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),T}function Oe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=B,this.setTexture2D=j,this.setTexture2DArray=W,this.setTexture3D=te,this.setTextureCube=Z,this.rebindTextures=He,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=Ve,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=de,this.useMultisampledRTT=ze}function Eg(s,e){function t(n,i=vn){let r;const o=tt.getTransfer(i);if(n===Wn)return s.UNSIGNED_BYTE;if(n===va)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ya)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Tl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===bl)return s.BYTE;if(n===El)return s.SHORT;if(n===Ps)return s.UNSIGNED_SHORT;if(n===xa)return s.INT;if(n===yi)return s.UNSIGNED_INT;if(n===Ht)return s.FLOAT;if(n===nn)return s.HALF_FLOAT;if(n===wl)return s.ALPHA;if(n===Al)return s.RGB;if(n===sn)return s.RGBA;if(n===Rl)return s.LUMINANCE;if(n===Cl)return s.LUMINANCE_ALPHA;if(n===Vi)return s.DEPTH_COMPONENT;if(n===Zi)return s.DEPTH_STENCIL;if(n===Ir)return s.RED;if(n===Ma)return s.RED_INTEGER;if(n===Ll)return s.RG;if(n===Sa)return s.RG_INTEGER;if(n===ba)return s.RGBA_INTEGER;if(n===yr||n===Mr||n===Sr||n===br)if(o===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Uo||n===Fo||n===Oo||n===Bo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Uo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Oo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ko||n===zo||n===Ho)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ko||n===zo)return o===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ho)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Go||n===Vo||n===Wo||n===Xo||n===qo||n===Ko||n===Yo||n===$o||n===Zo||n===jo||n===Jo||n===Qo||n===ea||n===ta)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Go)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vo)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wo)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xo)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qo)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ko)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yo)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$o)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zo)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jo)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jo)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qo)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ea)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ta)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Er||n===na||n===ia)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Er)return o===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===na)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ia)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pl||n===sa||n===ra||n===oa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Er)return r.COMPRESSED_RED_RGTC1_EXT;if(n===sa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ra)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===oa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$i?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}class Tg extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class _t extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const wg={type:"move"};class fo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const x of e.hand.values()){const g=t.getJointPose(x,n),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,_=.005;l.inputState.pinching&&f>p+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(wg)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new _t;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Ag=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rg=`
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

}`;class Cg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Pt,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new oi({vertexShader:Ag,fragmentShader:Rg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Re(new $t(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Lg extends is{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,p=null,_=null;const x=new Cg,g=t.getContextAttributes();let m=null,b=null;const M=[],y=[],U=new nt;let L=null;const P=new zt;P.viewport=new ut;const I=new zt;I.viewport=new ut;const w=[P,I],E=new Tg;let D=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let le=M[J];return le===void 0&&(le=new fo,M[J]=le),le.getTargetRaySpace()},this.getControllerGrip=function(J){let le=M[J];return le===void 0&&(le=new fo,M[J]=le),le.getGripSpace()},this.getHand=function(J){let le=M[J];return le===void 0&&(le=new fo,M[J]=le),le.getHandSpace()};function H(J){const le=y.indexOf(J.inputSource);if(le===-1)return;const de=M[le];de!==void 0&&(de.update(J.inputSource,J.frame,l||o),de.dispatchEvent({type:J.type,data:J.inputSource}))}function G(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",j);for(let J=0;J<M.length;J++){const le=y[J];le!==null&&(y[J]=null,M[J].disconnect(le))}D=null,B=null,x.reset(),e.setRenderTarget(m),p=null,f=null,u=null,i=null,b=null,ve.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",G),i.addEventListener("inputsourceschange",j),g.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(U),i.renderState.layers===void 0){const le={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,le),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new ri(p.framebufferWidth,p.framebufferHeight,{format:sn,type:Wn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let le=null,de=null,ge=null;g.depth&&(ge=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=g.stencil?Zi:Vi,de=g.stencil?$i:yi);const Pe={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};u=new XRWebGLBinding(i,t),f=u.createProjectionLayer(Pe),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new ri(f.textureWidth,f.textureHeight,{format:sn,type:Wn,depthTexture:new ql(f.textureWidth,f.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),ve.setContext(i),ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function j(J){for(let le=0;le<J.removed.length;le++){const de=J.removed[le],ge=y.indexOf(de);ge>=0&&(y[ge]=null,M[ge].disconnect(de))}for(let le=0;le<J.added.length;le++){const de=J.added[le];let ge=y.indexOf(de);if(ge===-1){for(let Ue=0;Ue<M.length;Ue++)if(Ue>=y.length){y.push(de),ge=Ue;break}else if(y[Ue]===null){y[Ue]=de,ge=Ue;break}if(ge===-1)break}const Pe=M[ge];Pe&&Pe.connect(de)}}const W=new F,te=new F;function Z(J,le,de){W.setFromMatrixPosition(le.matrixWorld),te.setFromMatrixPosition(de.matrixWorld);const ge=W.distanceTo(te),Pe=le.projectionMatrix.elements,Ue=de.projectionMatrix.elements,He=Pe[14]/(Pe[10]-1),rt=Pe[14]/(Pe[10]+1),Ve=(Pe[9]+1)/Pe[5],mt=(Pe[9]-1)/Pe[5],k=(Pe[8]-1)/Pe[0],Lt=(Ue[8]+1)/Ue[0],Te=He*k,ze=He*Lt,we=ge/(-k+Lt),Ye=we*-k;if(le.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Ye),J.translateZ(we),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Pe[10]===-1)J.projectionMatrix.copy(le.projectionMatrix),J.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{const Oe=He+we,C=rt+we,T=Te-Ye,X=ze+(ge-Ye),ie=Ve*rt/C*Oe,re=mt*rt/C*Oe;J.projectionMatrix.makePerspective(T,X,ie,re,Oe,C),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function ce(J,le){le===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(le.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let le=J.near,de=J.far;x.texture!==null&&(x.depthNear>0&&(le=x.depthNear),x.depthFar>0&&(de=x.depthFar)),E.near=I.near=P.near=le,E.far=I.far=P.far=de,(D!==E.near||B!==E.far)&&(i.updateRenderState({depthNear:E.near,depthFar:E.far}),D=E.near,B=E.far),P.layers.mask=J.layers.mask|2,I.layers.mask=J.layers.mask|4,E.layers.mask=P.layers.mask|I.layers.mask;const ge=J.parent,Pe=E.cameras;ce(E,ge);for(let Ue=0;Ue<Pe.length;Ue++)ce(Pe[Ue],ge);Pe.length===2?Z(E,P,I):E.projectionMatrix.copy(P.projectionMatrix),ue(J,E,ge)};function ue(J,le,de){de===null?J.matrix.copy(le.matrixWorld):(J.matrix.copy(de.matrixWorld),J.matrix.invert(),J.matrix.multiply(le.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(le.projectionMatrix),J.projectionMatrixInverse.copy(le.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=ji*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(J){c=J,f!==null&&(f.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(E)};let ye=null;function me(J,le){if(h=le.getViewerPose(l||o),_=le,h!==null){const de=h.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let ge=!1;de.length!==E.cameras.length&&(E.cameras.length=0,ge=!0);for(let Ue=0;Ue<de.length;Ue++){const He=de[Ue];let rt=null;if(p!==null)rt=p.getViewport(He);else{const mt=u.getViewSubImage(f,He);rt=mt.viewport,Ue===0&&(e.setRenderTargetTextures(b,mt.colorTexture,f.ignoreDepthValues?void 0:mt.depthStencilTexture),e.setRenderTarget(b))}let Ve=w[Ue];Ve===void 0&&(Ve=new zt,Ve.layers.enable(Ue),Ve.viewport=new ut,w[Ue]=Ve),Ve.matrix.fromArray(He.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(He.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(rt.x,rt.y,rt.width,rt.height),Ue===0&&(E.matrix.copy(Ve.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),ge===!0&&E.cameras.push(Ve)}const Pe=i.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")){const Ue=u.getDepthInformation(de[0]);Ue&&Ue.isValid&&Ue.texture&&x.init(e,Ue,i.renderState)}}for(let de=0;de<M.length;de++){const ge=y[de],Pe=M[de];ge!==null&&Pe!==void 0&&Pe.update(ge,le,l||o)}ye&&ye(J,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),_=null}const ve=new Xl;ve.setAnimationLoop(me),this.setAnimationLoop=function(J){ye=J},this.dispose=function(){}}}const pi=new bn,Pg=new Ke;function Ig(s,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Gl(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,b,M,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&p(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),_(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,b,M):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Zt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Zt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const b=e.get(m),M=b.envMap,y=b.envMapRotation;M&&(g.envMap.value=M,pi.copy(y),pi.x*=-1,pi.y*=-1,pi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(pi.y*=-1,pi.z*=-1),g.envMapRotation.value.setFromMatrix4(Pg.makeRotationFromEuler(pi)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,b,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=M*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,b){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Zt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){const b=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Dg(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,M){const y=M.program;n.uniformBlockBinding(b,y)}function l(b,M){let y=i[b.id];y===void 0&&(_(b),y=h(b),i[b.id]=y,b.addEventListener("dispose",g));const U=M.program;n.updateUBOMapping(b,U);const L=e.render.frame;r[b.id]!==L&&(f(b),r[b.id]=L)}function h(b){const M=u();b.__bindingPointIndex=M;const y=s.createBuffer(),U=b.__size,L=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,U,L),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,y),y}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){const M=i[b.id],y=b.uniforms,U=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let L=0,P=y.length;L<P;L++){const I=Array.isArray(y[L])?y[L]:[y[L]];for(let w=0,E=I.length;w<E;w++){const D=I[w];if(p(D,L,w,U)===!0){const B=D.__offset,H=Array.isArray(D.value)?D.value:[D.value];let G=0;for(let j=0;j<H.length;j++){const W=H[j],te=x(W);typeof W=="number"||typeof W=="boolean"?(D.__data[0]=W,s.bufferSubData(s.UNIFORM_BUFFER,B+G,D.__data)):W.isMatrix3?(D.__data[0]=W.elements[0],D.__data[1]=W.elements[1],D.__data[2]=W.elements[2],D.__data[3]=0,D.__data[4]=W.elements[3],D.__data[5]=W.elements[4],D.__data[6]=W.elements[5],D.__data[7]=0,D.__data[8]=W.elements[6],D.__data[9]=W.elements[7],D.__data[10]=W.elements[8],D.__data[11]=0):(W.toArray(D.__data,G),G+=te.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,B,D.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(b,M,y,U){const L=b.value,P=M+"_"+y;if(U[P]===void 0)return typeof L=="number"||typeof L=="boolean"?U[P]=L:U[P]=L.clone(),!0;{const I=U[P];if(typeof L=="number"||typeof L=="boolean"){if(I!==L)return U[P]=L,!0}else if(I.equals(L)===!1)return I.copy(L),!0}return!1}function _(b){const M=b.uniforms;let y=0;const U=16;for(let P=0,I=M.length;P<I;P++){const w=Array.isArray(M[P])?M[P]:[M[P]];for(let E=0,D=w.length;E<D;E++){const B=w[E],H=Array.isArray(B.value)?B.value:[B.value];for(let G=0,j=H.length;G<j;G++){const W=H[G],te=x(W),Z=y%U,ce=Z%te.boundary,ue=Z+ce;y+=ce,ue!==0&&U-ue<te.storage&&(y+=U-ue),B.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=y,y+=te.storage}}}const L=y%U;return L>0&&(y+=U-L),b.__size=y,b.__cache={},this}function x(b){const M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function g(b){const M=b.target;M.removeEventListener("dispose",g);const y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function m(){for(const b in i)s.deleteBuffer(i[b]);o=[],i={},r={}}return{bind:c,update:l,dispose:m}}class Ng{constructor(e={}){const{canvas:t=xu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const _=new Uint32Array(4),x=new Int32Array(4);let g=null,m=null;const b=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Tt,this.toneMapping=si,this.toneMappingExposure=1;const y=this;let U=!1,L=0,P=0,I=null,w=-1,E=null;const D=new ut,B=new ut;let H=null;const G=new Fe(0);let j=0,W=t.width,te=t.height,Z=1,ce=null,ue=null;const ye=new ut(0,0,W,te),me=new ut(0,0,W,te);let ve=!1;const J=new Ta;let le=!1,de=!1;const ge=new Ke,Pe=new Ke,Ue=new F,He=new ut,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ve=!1;function mt(){return I===null?Z:1}let k=n;function Lt(d,v){return t.getContext(d,v)}try{const d={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${_a}`),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",be,!1),k===null){const v="webgl2";if(k=Lt(v,d),k===null)throw Lt(v)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(d){throw console.error("THREE.WebGLRenderer: "+d.message),d}let Te,ze,we,Ye,Oe,C,T,X,ie,re,ne,De,Se,Ae,it,pe,Le,Ie,Ne,Ce,We,Be,Xe,O;function $(){Te=new kp(k),Te.init(),Be=new Eg(k,Te),ze=new Dp(k,Te,e,Be),we=new Mg(k,Te),ze.reverseDepthBuffer&&f&&we.buffers.depth.setReversed(!0),Ye=new Gp(k),Oe=new og,C=new bg(k,Te,we,Oe,ze,Be,Ye),T=new Up(y),X=new Bp(y),ie=new Yu(k),Xe=new Pp(k,ie),re=new zp(k,ie,Ye,Xe),ne=new Wp(k,re,ie,Ye),Ne=new Vp(k,ze,C),pe=new Np(Oe),De=new rg(y,T,X,Te,ze,Xe,pe),Se=new Ig(y,Oe),Ae=new cg,it=new pg(Te),Ie=new Lp(y,T,X,we,ne,p,c),Le=new vg(y,ne,ze),O=new Dg(k,Ye,ze,we),Ce=new Ip(k,Te,Ye),We=new Hp(k,Te,Ye),Ye.programs=De.programs,y.capabilities=ze,y.extensions=Te,y.properties=Oe,y.renderLists=Ae,y.shadowMap=Le,y.state=we,y.info=Ye}$();const Q=new Lg(y,k);this.xr=Q,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const d=Te.get("WEBGL_lose_context");d&&d.loseContext()},this.forceContextRestore=function(){const d=Te.get("WEBGL_lose_context");d&&d.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(d){d!==void 0&&(Z=d,this.setSize(W,te,!1))},this.getSize=function(d){return d.set(W,te)},this.setSize=function(d,v,S=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=d,te=v,t.width=Math.floor(d*Z),t.height=Math.floor(v*Z),S===!0&&(t.style.width=d+"px",t.style.height=v+"px"),this.setViewport(0,0,d,v)},this.getDrawingBufferSize=function(d){return d.set(W*Z,te*Z).floor()},this.setDrawingBufferSize=function(d,v,S){W=d,te=v,Z=S,t.width=Math.floor(d*S),t.height=Math.floor(v*S),this.setViewport(0,0,d,v)},this.getCurrentViewport=function(d){return d.copy(D)},this.getViewport=function(d){return d.copy(ye)},this.setViewport=function(d,v,S,A){d.isVector4?ye.set(d.x,d.y,d.z,d.w):ye.set(d,v,S,A),we.viewport(D.copy(ye).multiplyScalar(Z).round())},this.getScissor=function(d){return d.copy(me)},this.setScissor=function(d,v,S,A){d.isVector4?me.set(d.x,d.y,d.z,d.w):me.set(d,v,S,A),we.scissor(B.copy(me).multiplyScalar(Z).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(d){we.setScissorTest(ve=d)},this.setOpaqueSort=function(d){ce=d},this.setTransparentSort=function(d){ue=d},this.getClearColor=function(d){return d.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor.apply(Ie,arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha.apply(Ie,arguments)},this.clear=function(d=!0,v=!0,S=!0){let A=0;if(d){let R=!1;if(I!==null){const N=I.texture.format;R=N===ba||N===Sa||N===Ma}if(R){const N=I.texture.type,z=N===Wn||N===yi||N===Ps||N===$i||N===va||N===ya,Y=Ie.getClearColor(),V=Ie.getClearAlpha(),K=Y.r,q=Y.g,ee=Y.b;z?(_[0]=K,_[1]=q,_[2]=ee,_[3]=V,k.clearBufferuiv(k.COLOR,0,_)):(x[0]=K,x[1]=q,x[2]=ee,x[3]=V,k.clearBufferiv(k.COLOR,0,x))}else A|=k.COLOR_BUFFER_BIT}v&&(A|=k.DEPTH_BUFFER_BIT),S&&(A|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(A)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Ae.dispose(),it.dispose(),Oe.dispose(),T.dispose(),X.dispose(),ne.dispose(),Xe.dispose(),O.dispose(),De.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",ks),Q.removeEventListener("sessionend",zs),An.stop()};function se(d){d.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;const d=Ye.autoReset,v=Le.enabled,S=Le.autoUpdate,A=Le.needsUpdate,R=Le.type;$(),Ye.autoReset=d,Le.enabled=v,Le.autoUpdate=S,Le.needsUpdate=A,Le.type=R}function be(d){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",d.statusMessage)}function qe(d){const v=d.target;v.removeEventListener("dispose",qe),St(v)}function St(d){Ft(d),Oe.remove(d)}function Ft(d){const v=Oe.get(d).programs;v!==void 0&&(v.forEach(function(S){De.releaseProgram(S)}),d.isShaderMaterial&&De.releaseShaderCache(d))}this.renderBufferDirect=function(d,v,S,A,R,N){v===null&&(v=rt);const z=R.isMesh&&R.matrixWorld.determinant()<0,Y=Br(d,v,S,A,R);we.setMaterial(A,z);let V=S.index,K=1;if(A.wireframe===!0){if(V=re.getWireframeAttribute(S),V===void 0)return;K=2}const q=S.drawRange,ee=S.attributes.position;let ae=q.start*K,he=(q.start+q.count)*K;N!==null&&(ae=Math.max(ae,N.start*K),he=Math.min(he,(N.start+N.count)*K)),V!==null?(ae=Math.max(ae,0),he=Math.min(he,V.count)):ee!=null&&(ae=Math.max(ae,0),he=Math.min(he,ee.count));const xe=he-ae;if(xe<0||xe===1/0)return;Xe.setup(R,A,Y,S,V);let _e,fe=Ce;if(V!==null&&(_e=ie.get(V),fe=We,fe.setIndex(_e)),R.isMesh)A.wireframe===!0?(we.setLineWidth(A.wireframeLinewidth*mt()),fe.setMode(k.LINES)):fe.setMode(k.TRIANGLES);else if(R.isLine){let oe=A.linewidth;oe===void 0&&(oe=1),we.setLineWidth(oe*mt()),R.isLineSegments?fe.setMode(k.LINES):R.isLineLoop?fe.setMode(k.LINE_LOOP):fe.setMode(k.LINE_STRIP)}else R.isPoints?fe.setMode(k.POINTS):R.isSprite&&fe.setMode(k.TRIANGLES);if(R.isBatchedMesh)if(R._multiDrawInstances!==null)fe.renderMultiDrawInstances(R._multiDrawStarts,R._multiDrawCounts,R._multiDrawCount,R._multiDrawInstances);else if(Te.get("WEBGL_multi_draw"))fe.renderMultiDraw(R._multiDrawStarts,R._multiDrawCounts,R._multiDrawCount);else{const oe=R._multiDrawStarts,Je=R._multiDrawCounts,ke=R._multiDrawCount,vt=V?ie.get(V).bytesPerElement:1,ct=Oe.get(A).currentProgram.getUniforms();for(let Ge=0;Ge<ke;Ge++)ct.setValue(k,"_gl_DrawID",Ge),fe.render(oe[Ge]/vt,Je[Ge])}else if(R.isInstancedMesh)fe.renderInstances(ae,xe,R.count);else if(S.isInstancedBufferGeometry){const oe=S._maxInstanceCount!==void 0?S._maxInstanceCount:1/0,Je=Math.min(S.instanceCount,oe);fe.renderInstances(ae,xe,Je)}else fe.render(ae,xe)};function lt(d,v,S){d.transparent===!0&&d.side===qt&&d.forceSinglePass===!1?(d.side=Zt,d.needsUpdate=!0,Si(d,v,S),d.side=Vn,d.needsUpdate=!0,Si(d,v,S),d.side=qt):Si(d,v,S)}this.compile=function(d,v,S=null){S===null&&(S=d),m=it.get(S),m.init(v),M.push(m),S.traverseVisible(function(R){R.isLight&&R.layers.test(v.layers)&&(m.pushLight(R),R.castShadow&&m.pushShadow(R))}),d!==S&&d.traverseVisible(function(R){R.isLight&&R.layers.test(v.layers)&&(m.pushLight(R),R.castShadow&&m.pushShadow(R))}),m.setupLights();const A=new Set;return d.traverse(function(R){if(!(R.isMesh||R.isPoints||R.isLine||R.isSprite))return;const N=R.material;if(N)if(Array.isArray(N))for(let z=0;z<N.length;z++){const Y=N[z];lt(Y,S,R),A.add(Y)}else lt(N,S,R),A.add(N)}),M.pop(),m=null,A},this.compileAsync=function(d,v,S=null){const A=this.compile(d,v,S);return new Promise(R=>{function N(){if(A.forEach(function(z){Oe.get(z).currentProgram.isReady()&&A.delete(z)}),A.size===0){R(d);return}setTimeout(N,10)}Te.get("KHR_parallel_shader_compile")!==null?N():setTimeout(N,10)})};let jt=null;function ln(d){jt&&jt(d)}function ks(){An.stop()}function zs(){An.start()}const An=new Xl;An.setAnimationLoop(ln),typeof self<"u"&&An.setContext(self),this.setAnimationLoop=function(d){jt=d,Q.setAnimationLoop(d),d===null?An.stop():An.start()},Q.addEventListener("sessionstart",ks),Q.addEventListener("sessionend",zs),this.render=function(d,v){if(v!==void 0&&v.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(d.matrixWorldAutoUpdate===!0&&d.updateMatrixWorld(),v.parent===null&&v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(v),v=Q.getCamera()),d.isScene===!0&&d.onBeforeRender(y,d,v,I),m=it.get(d,M.length),m.init(v),M.push(m),Pe.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),J.setFromProjectionMatrix(Pe),de=this.localClippingEnabled,le=pe.init(this.clippingPlanes,de),g=Ae.get(d,b.length),g.init(),b.push(g),Q.enabled===!0&&Q.isPresenting===!0){const N=y.xr.getDepthSensingMesh();N!==null&&as(N,v,-1/0,y.sortObjects)}as(d,v,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(ce,ue),Ve=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,Ve&&Ie.addToRenderList(g,d),this.info.render.frame++,le===!0&&pe.beginShadows();const S=m.state.shadowsArray;Le.render(S,d,v),le===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();const A=g.opaque,R=g.transmissive;if(m.setupLights(),v.isArrayCamera){const N=v.cameras;if(R.length>0)for(let z=0,Y=N.length;z<Y;z++){const V=N[z];Hs(A,R,d,V)}Ve&&Ie.render(d);for(let z=0,Y=N.length;z<Y;z++){const V=N[z];cs(g,d,V,V.viewport)}}else R.length>0&&Hs(A,R,d,v),Ve&&Ie.render(d),cs(g,d,v);I!==null&&(C.updateMultisampleRenderTarget(I),C.updateRenderTargetMipmap(I)),d.isScene===!0&&d.onAfterRender(y,d,v),Xe.resetDefaultState(),w=-1,E=null,M.pop(),M.length>0?(m=M[M.length-1],le===!0&&pe.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function as(d,v,S,A){if(d.visible===!1)return;if(d.layers.test(v.layers)){if(d.isGroup)S=d.renderOrder;else if(d.isLOD)d.autoUpdate===!0&&d.update(v);else if(d.isLight)m.pushLight(d),d.castShadow&&m.pushShadow(d);else if(d.isSprite){if(!d.frustumCulled||J.intersectsSprite(d)){A&&He.setFromMatrixPosition(d.matrixWorld).applyMatrix4(Pe);const z=ne.update(d),Y=d.material;Y.visible&&g.push(d,z,Y,S,He.z,null)}}else if((d.isMesh||d.isLine||d.isPoints)&&(!d.frustumCulled||J.intersectsObject(d))){const z=ne.update(d),Y=d.material;if(A&&(d.boundingSphere!==void 0?(d.boundingSphere===null&&d.computeBoundingSphere(),He.copy(d.boundingSphere.center)):(z.boundingSphere===null&&z.computeBoundingSphere(),He.copy(z.boundingSphere.center)),He.applyMatrix4(d.matrixWorld).applyMatrix4(Pe)),Array.isArray(Y)){const V=z.groups;for(let K=0,q=V.length;K<q;K++){const ee=V[K],ae=Y[ee.materialIndex];ae&&ae.visible&&g.push(d,z,ae,S,He.z,ee)}}else Y.visible&&g.push(d,z,Y,S,He.z,null)}}const N=d.children;for(let z=0,Y=N.length;z<Y;z++)as(N[z],v,S,A)}function cs(d,v,S,A){const R=d.opaque,N=d.transmissive,z=d.transparent;m.setupLightsView(S),le===!0&&pe.setGlobalState(y.clippingPlanes,S),A&&we.viewport(D.copy(A)),R.length>0&&Mi(R,v,S),N.length>0&&Mi(N,v,S),z.length>0&&Mi(z,v,S),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function Hs(d,v,S,A){if((S.isScene===!0?S.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[A.id]===void 0&&(m.state.transmissionRenderTarget[A.id]=new ri(1,1,{generateMipmaps:!0,type:Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float")?nn:Wn,minFilter:Mn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));const N=m.state.transmissionRenderTarget[A.id],z=A.viewport||D;N.setSize(z.z,z.w);const Y=y.getRenderTarget();y.setRenderTarget(N),y.getClearColor(G),j=y.getClearAlpha(),j<1&&y.setClearColor(16777215,.5),y.clear(),Ve&&Ie.render(S);const V=y.toneMapping;y.toneMapping=si;const K=A.viewport;if(A.viewport!==void 0&&(A.viewport=void 0),m.setupLightsView(A),le===!0&&pe.setGlobalState(y.clippingPlanes,A),Mi(d,S,A),C.updateMultisampleRenderTarget(N),C.updateRenderTargetMipmap(N),Te.has("WEBGL_multisampled_render_to_texture")===!1){let q=!1;for(let ee=0,ae=v.length;ee<ae;ee++){const he=v[ee],xe=he.object,_e=he.geometry,fe=he.material,oe=he.group;if(fe.side===qt&&xe.layers.test(A.layers)){const Je=fe.side;fe.side=Zt,fe.needsUpdate=!0,Gs(xe,S,A,_e,fe,oe),fe.side=Je,fe.needsUpdate=!0,q=!0}}q===!0&&(C.updateMultisampleRenderTarget(N),C.updateRenderTargetMipmap(N))}y.setRenderTarget(Y),y.setClearColor(G,j),K!==void 0&&(A.viewport=K),y.toneMapping=V}function Mi(d,v,S){const A=v.isScene===!0?v.overrideMaterial:null;for(let R=0,N=d.length;R<N;R++){const z=d[R],Y=z.object,V=z.geometry,K=A===null?z.material:A,q=z.group;Y.layers.test(S.layers)&&Gs(Y,v,S,V,K,q)}}function Gs(d,v,S,A,R,N){d.onBeforeRender(y,v,S,A,R,N),d.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,d.matrixWorld),d.normalMatrix.getNormalMatrix(d.modelViewMatrix),R.onBeforeRender(y,v,S,A,d,N),R.transparent===!0&&R.side===qt&&R.forceSinglePass===!1?(R.side=Zt,R.needsUpdate=!0,y.renderBufferDirect(S,v,A,R,d,N),R.side=Vn,R.needsUpdate=!0,y.renderBufferDirect(S,v,A,R,d,N),R.side=qt):y.renderBufferDirect(S,v,A,R,d,N),d.onAfterRender(y,v,S,A,R,N)}function Si(d,v,S){v.isScene!==!0&&(v=rt);const A=Oe.get(d),R=m.state.lights,N=m.state.shadowsArray,z=R.state.version,Y=De.getParameters(d,R.state,N,v,S),V=De.getProgramCacheKey(Y);let K=A.programs;A.environment=d.isMeshStandardMaterial?v.environment:null,A.fog=v.fog,A.envMap=(d.isMeshStandardMaterial?X:T).get(d.envMap||A.environment),A.envMapRotation=A.environment!==null&&d.envMap===null?v.environmentRotation:d.envMapRotation,K===void 0&&(d.addEventListener("dispose",qe),K=new Map,A.programs=K);let q=K.get(V);if(q!==void 0){if(A.currentProgram===q&&A.lightsStateVersion===z)return hs(d,Y),q}else Y.uniforms=De.getUniforms(d),d.onBeforeCompile(Y,y),q=De.acquireProgram(Y,V),K.set(V,q),A.uniforms=Y.uniforms;const ee=A.uniforms;return(!d.isShaderMaterial&&!d.isRawShaderMaterial||d.clipping===!0)&&(ee.clippingPlanes=pe.uniform),hs(d,Y),A.needsLights=Xn(d),A.lightsStateVersion=z,A.needsLights&&(ee.ambientLightColor.value=R.state.ambient,ee.lightProbe.value=R.state.probe,ee.directionalLights.value=R.state.directional,ee.directionalLightShadows.value=R.state.directionalShadow,ee.spotLights.value=R.state.spot,ee.spotLightShadows.value=R.state.spotShadow,ee.rectAreaLights.value=R.state.rectArea,ee.ltc_1.value=R.state.rectAreaLTC1,ee.ltc_2.value=R.state.rectAreaLTC2,ee.pointLights.value=R.state.point,ee.pointLightShadows.value=R.state.pointShadow,ee.hemisphereLights.value=R.state.hemi,ee.directionalShadowMap.value=R.state.directionalShadowMap,ee.directionalShadowMatrix.value=R.state.directionalShadowMatrix,ee.spotShadowMap.value=R.state.spotShadowMap,ee.spotLightMatrix.value=R.state.spotLightMatrix,ee.spotLightMap.value=R.state.spotLightMap,ee.pointShadowMap.value=R.state.pointShadowMap,ee.pointShadowMatrix.value=R.state.pointShadowMatrix),A.currentProgram=q,A.uniformsList=null,q}function ls(d){if(d.uniformsList===null){const v=d.currentProgram.getUniforms();d.uniformsList=Tr.seqWithValue(v.seq,d.uniforms)}return d.uniformsList}function hs(d,v){const S=Oe.get(d);S.outputColorSpace=v.outputColorSpace,S.batching=v.batching,S.batchingColor=v.batchingColor,S.instancing=v.instancing,S.instancingColor=v.instancingColor,S.instancingMorph=v.instancingMorph,S.skinning=v.skinning,S.morphTargets=v.morphTargets,S.morphNormals=v.morphNormals,S.morphColors=v.morphColors,S.morphTargetsCount=v.morphTargetsCount,S.numClippingPlanes=v.numClippingPlanes,S.numIntersection=v.numClipIntersection,S.vertexAlphas=v.vertexAlphas,S.vertexTangents=v.vertexTangents,S.toneMapping=v.toneMapping}function Br(d,v,S,A,R){v.isScene!==!0&&(v=rt),C.resetTextureUnits();const N=v.fog,z=A.isMeshStandardMaterial?v.environment:null,Y=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:It,V=(A.isMeshStandardMaterial?X:T).get(A.envMap||z),K=A.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,q=!!S.attributes.tangent&&(!!A.normalMap||A.anisotropy>0),ee=!!S.morphAttributes.position,ae=!!S.morphAttributes.normal,he=!!S.morphAttributes.color;let xe=si;A.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(xe=y.toneMapping);const _e=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,fe=_e!==void 0?_e.length:0,oe=Oe.get(A),Je=m.state.lights;if(le===!0&&(de===!0||d!==E)){const je=d===E&&A.id===w;pe.setState(A,d,je)}let ke=!1;A.version===oe.__version?(oe.needsLights&&oe.lightsStateVersion!==Je.state.version||oe.outputColorSpace!==Y||R.isBatchedMesh&&oe.batching===!1||!R.isBatchedMesh&&oe.batching===!0||R.isBatchedMesh&&oe.batchingColor===!0&&R.colorTexture===null||R.isBatchedMesh&&oe.batchingColor===!1&&R.colorTexture!==null||R.isInstancedMesh&&oe.instancing===!1||!R.isInstancedMesh&&oe.instancing===!0||R.isSkinnedMesh&&oe.skinning===!1||!R.isSkinnedMesh&&oe.skinning===!0||R.isInstancedMesh&&oe.instancingColor===!0&&R.instanceColor===null||R.isInstancedMesh&&oe.instancingColor===!1&&R.instanceColor!==null||R.isInstancedMesh&&oe.instancingMorph===!0&&R.morphTexture===null||R.isInstancedMesh&&oe.instancingMorph===!1&&R.morphTexture!==null||oe.envMap!==V||A.fog===!0&&oe.fog!==N||oe.numClippingPlanes!==void 0&&(oe.numClippingPlanes!==pe.numPlanes||oe.numIntersection!==pe.numIntersection)||oe.vertexAlphas!==K||oe.vertexTangents!==q||oe.morphTargets!==ee||oe.morphNormals!==ae||oe.morphColors!==he||oe.toneMapping!==xe||oe.morphTargetsCount!==fe)&&(ke=!0):(ke=!0,oe.__version=A.version);let vt=oe.currentProgram;ke===!0&&(vt=Si(A,v,R));let ct=!1,Ge=!1,yt=!1;const Qe=vt.getUniforms(),dt=oe.uniforms;if(we.useProgram(vt.program)&&(ct=!0,Ge=!0,yt=!0),A.id!==w&&(w=A.id,Ge=!0),ct||E!==d){we.buffers.depth.getReversed()?(ge.copy(d.projectionMatrix),yu(ge),Mu(ge),Qe.setValue(k,"projectionMatrix",ge)):Qe.setValue(k,"projectionMatrix",d.projectionMatrix),Qe.setValue(k,"viewMatrix",d.matrixWorldInverse);const Ot=Qe.map.cameraPosition;Ot!==void 0&&Ot.setValue(k,Ue.setFromMatrixPosition(d.matrixWorld)),ze.logarithmicDepthBuffer&&Qe.setValue(k,"logDepthBufFC",2/(Math.log(d.far+1)/Math.LN2)),(A.isMeshPhongMaterial||A.isMeshToonMaterial||A.isMeshLambertMaterial||A.isMeshBasicMaterial||A.isMeshStandardMaterial||A.isShaderMaterial)&&Qe.setValue(k,"isOrthographic",d.isOrthographicCamera===!0),E!==d&&(E=d,Ge=!0,yt=!0)}if(R.isSkinnedMesh){Qe.setOptional(k,R,"bindMatrix"),Qe.setOptional(k,R,"bindMatrixInverse");const je=R.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),Qe.setValue(k,"boneTexture",je.boneTexture,C))}R.isBatchedMesh&&(Qe.setOptional(k,R,"batchingTexture"),Qe.setValue(k,"batchingTexture",R._matricesTexture,C),Qe.setOptional(k,R,"batchingIdTexture"),Qe.setValue(k,"batchingIdTexture",R._indirectTexture,C),Qe.setOptional(k,R,"batchingColorTexture"),R._colorsTexture!==null&&Qe.setValue(k,"batchingColorTexture",R._colorsTexture,C));const st=S.morphAttributes;if((st.position!==void 0||st.normal!==void 0||st.color!==void 0)&&Ne.update(R,S,vt),(Ge||oe.receiveShadow!==R.receiveShadow)&&(oe.receiveShadow=R.receiveShadow,Qe.setValue(k,"receiveShadow",R.receiveShadow)),A.isMeshGouraudMaterial&&A.envMap!==null&&(dt.envMap.value=V,dt.flipEnvMap.value=V.isCubeTexture&&V.isRenderTargetTexture===!1?-1:1),A.isMeshStandardMaterial&&A.envMap===null&&v.environment!==null&&(dt.envMapIntensity.value=v.environmentIntensity),Ge&&(Qe.setValue(k,"toneMappingExposure",y.toneMappingExposure),oe.needsLights&&Rn(dt,yt),N&&A.fog===!0&&Se.refreshFogUniforms(dt,N),Se.refreshMaterialUniforms(dt,A,Z,te,m.state.transmissionRenderTarget[d.id]),Tr.upload(k,ls(oe),dt,C)),A.isShaderMaterial&&A.uniformsNeedUpdate===!0&&(Tr.upload(k,ls(oe),dt,C),A.uniformsNeedUpdate=!1),A.isSpriteMaterial&&Qe.setValue(k,"center",R.center),Qe.setValue(k,"modelViewMatrix",R.modelViewMatrix),Qe.setValue(k,"normalMatrix",R.normalMatrix),Qe.setValue(k,"modelMatrix",R.matrixWorld),A.isShaderMaterial||A.isRawShaderMaterial){const je=A.uniformsGroups;for(let Ot=0,Yt=je.length;Ot<Yt;Ot++){const Jt=je[Ot];O.update(Jt,vt),O.bind(Jt,vt)}}return vt}function Rn(d,v){d.ambientLightColor.needsUpdate=v,d.lightProbe.needsUpdate=v,d.directionalLights.needsUpdate=v,d.directionalLightShadows.needsUpdate=v,d.pointLights.needsUpdate=v,d.pointLightShadows.needsUpdate=v,d.spotLights.needsUpdate=v,d.spotLightShadows.needsUpdate=v,d.rectAreaLights.needsUpdate=v,d.hemisphereLights.needsUpdate=v}function Xn(d){return d.isMeshLambertMaterial||d.isMeshToonMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isShadowMaterial||d.isShaderMaterial&&d.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(d,v,S){Oe.get(d.texture).__webglTexture=v,Oe.get(d.depthTexture).__webglTexture=S;const A=Oe.get(d);A.__hasExternalTextures=!0,A.__autoAllocateDepthBuffer=S===void 0,A.__autoAllocateDepthBuffer||Te.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),A.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(d,v){const S=Oe.get(d);S.__webglFramebuffer=v,S.__useDefaultFramebuffer=v===void 0},this.setRenderTarget=function(d,v=0,S=0){I=d,L=v,P=S;let A=!0,R=null,N=!1,z=!1;if(d){const V=Oe.get(d);if(V.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(k.FRAMEBUFFER,null),A=!1;else if(V.__webglFramebuffer===void 0)C.setupRenderTarget(d);else if(V.__hasExternalTextures)C.rebindTextures(d,Oe.get(d.texture).__webglTexture,Oe.get(d.depthTexture).__webglTexture);else if(d.depthBuffer){const ee=d.depthTexture;if(V.__boundDepthTexture!==ee){if(ee!==null&&Oe.has(ee)&&(d.width!==ee.image.width||d.height!==ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(d)}}const K=d.texture;(K.isData3DTexture||K.isDataArrayTexture||K.isCompressedArrayTexture)&&(z=!0);const q=Oe.get(d).__webglFramebuffer;d.isWebGLCubeRenderTarget?(Array.isArray(q[v])?R=q[v][S]:R=q[v],N=!0):d.samples>0&&C.useMultisampledRTT(d)===!1?R=Oe.get(d).__webglMultisampledFramebuffer:Array.isArray(q)?R=q[S]:R=q,D.copy(d.viewport),B.copy(d.scissor),H=d.scissorTest}else D.copy(ye).multiplyScalar(Z).floor(),B.copy(me).multiplyScalar(Z).floor(),H=ve;if(we.bindFramebuffer(k.FRAMEBUFFER,R)&&A&&we.drawBuffers(d,R),we.viewport(D),we.scissor(B),we.setScissorTest(H),N){const V=Oe.get(d.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+v,V.__webglTexture,S)}else if(z){const V=Oe.get(d.texture),K=v||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,V.__webglTexture,S||0,K)}w=-1},this.readRenderTargetPixels=function(d,v,S,A,R,N,z){if(!(d&&d.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Y=Oe.get(d).__webglFramebuffer;if(d.isWebGLCubeRenderTarget&&z!==void 0&&(Y=Y[z]),Y){we.bindFramebuffer(k.FRAMEBUFFER,Y);try{const V=d.texture,K=V.format,q=V.type;if(!ze.textureFormatReadable(K)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ze.textureTypeReadable(q)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}v>=0&&v<=d.width-A&&S>=0&&S<=d.height-R&&k.readPixels(v,S,A,R,Be.convert(K),Be.convert(q),N)}finally{const V=I!==null?Oe.get(I).__webglFramebuffer:null;we.bindFramebuffer(k.FRAMEBUFFER,V)}}},this.readRenderTargetPixelsAsync=async function(d,v,S,A,R,N,z){if(!(d&&d.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Y=Oe.get(d).__webglFramebuffer;if(d.isWebGLCubeRenderTarget&&z!==void 0&&(Y=Y[z]),Y){const V=d.texture,K=V.format,q=V.type;if(!ze.textureFormatReadable(K))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ze.textureTypeReadable(q))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(v>=0&&v<=d.width-A&&S>=0&&S<=d.height-R){we.bindFramebuffer(k.FRAMEBUFFER,Y);const ee=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ee),k.bufferData(k.PIXEL_PACK_BUFFER,N.byteLength,k.STREAM_READ),k.readPixels(v,S,A,R,Be.convert(K),Be.convert(q),0);const ae=I!==null?Oe.get(I).__webglFramebuffer:null;we.bindFramebuffer(k.FRAMEBUFFER,ae);const he=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await vu(k,he,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ee),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,N),k.deleteBuffer(ee),k.deleteSync(he),N}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(d,v=null,S=0){d.isTexture!==!0&&(Es("WebGLRenderer: copyFramebufferToTexture function signature has changed."),v=arguments[0]||null,d=arguments[1]);const A=Math.pow(2,-S),R=Math.floor(d.image.width*A),N=Math.floor(d.image.height*A),z=v!==null?v.x:0,Y=v!==null?v.y:0;C.setTexture2D(d,0),k.copyTexSubImage2D(k.TEXTURE_2D,S,0,0,z,Y,R,N),we.unbindTexture()},this.copyTextureToTexture=function(d,v,S=null,A=null,R=0){d.isTexture!==!0&&(Es("WebGLRenderer: copyTextureToTexture function signature has changed."),A=arguments[0]||null,d=arguments[1],v=arguments[2],R=arguments[3]||0,S=null);let N,z,Y,V,K,q,ee,ae,he;const xe=d.isCompressedTexture?d.mipmaps[R]:d.image;S!==null?(N=S.max.x-S.min.x,z=S.max.y-S.min.y,Y=S.isBox3?S.max.z-S.min.z:1,V=S.min.x,K=S.min.y,q=S.isBox3?S.min.z:0):(N=xe.width,z=xe.height,Y=xe.depth||1,V=0,K=0,q=0),A!==null?(ee=A.x,ae=A.y,he=A.z):(ee=0,ae=0,he=0);const _e=Be.convert(v.format),fe=Be.convert(v.type);let oe;v.isData3DTexture?(C.setTexture3D(v,0),oe=k.TEXTURE_3D):v.isDataArrayTexture||v.isCompressedArrayTexture?(C.setTexture2DArray(v,0),oe=k.TEXTURE_2D_ARRAY):(C.setTexture2D(v,0),oe=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,v.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,v.unpackAlignment);const Je=k.getParameter(k.UNPACK_ROW_LENGTH),ke=k.getParameter(k.UNPACK_IMAGE_HEIGHT),vt=k.getParameter(k.UNPACK_SKIP_PIXELS),ct=k.getParameter(k.UNPACK_SKIP_ROWS),Ge=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,xe.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,xe.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,V),k.pixelStorei(k.UNPACK_SKIP_ROWS,K),k.pixelStorei(k.UNPACK_SKIP_IMAGES,q);const yt=d.isDataArrayTexture||d.isData3DTexture,Qe=v.isDataArrayTexture||v.isData3DTexture;if(d.isRenderTargetTexture||d.isDepthTexture){const dt=Oe.get(d),st=Oe.get(v),je=Oe.get(dt.__renderTarget),Ot=Oe.get(st.__renderTarget);we.bindFramebuffer(k.READ_FRAMEBUFFER,je.__webglFramebuffer),we.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Yt=0;Yt<Y;Yt++)yt&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Oe.get(d).__webglTexture,R,q+Yt),d.isDepthTexture?(Qe&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Oe.get(v).__webglTexture,R,he+Yt),k.blitFramebuffer(V,K,N,z,ee,ae,N,z,k.DEPTH_BUFFER_BIT,k.NEAREST)):Qe?k.copyTexSubImage3D(oe,R,ee,ae,he+Yt,V,K,N,z):k.copyTexSubImage2D(oe,R,ee,ae,he+Yt,V,K,N,z);we.bindFramebuffer(k.READ_FRAMEBUFFER,null),we.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Qe?d.isDataTexture||d.isData3DTexture?k.texSubImage3D(oe,R,ee,ae,he,N,z,Y,_e,fe,xe.data):v.isCompressedArrayTexture?k.compressedTexSubImage3D(oe,R,ee,ae,he,N,z,Y,_e,xe.data):k.texSubImage3D(oe,R,ee,ae,he,N,z,Y,_e,fe,xe):d.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,R,ee,ae,N,z,_e,fe,xe.data):d.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,R,ee,ae,xe.width,xe.height,_e,xe.data):k.texSubImage2D(k.TEXTURE_2D,R,ee,ae,N,z,_e,fe,xe);k.pixelStorei(k.UNPACK_ROW_LENGTH,Je),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ke),k.pixelStorei(k.UNPACK_SKIP_PIXELS,vt),k.pixelStorei(k.UNPACK_SKIP_ROWS,ct),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ge),R===0&&v.generateMipmaps&&k.generateMipmap(oe),we.unbindTexture()},this.copyTextureToTexture3D=function(d,v,S=null,A=null,R=0){return d.isTexture!==!0&&(Es("WebGLRenderer: copyTextureToTexture3D function signature has changed."),S=arguments[0]||null,A=arguments[1]||null,d=arguments[2],v=arguments[3],R=arguments[4]||0),Es('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(d,v,S,A,R)},this.initRenderTarget=function(d){Oe.get(d).__webglFramebuffer===void 0&&C.setupRenderTarget(d)},this.initTexture=function(d){d.isCubeTexture?C.setTextureCube(d,0):d.isData3DTexture?C.setTexture3D(d,0):d.isDataArrayTexture||d.isCompressedArrayTexture?C.setTexture2DArray(d,0):C.setTexture2D(d,0),we.unbindTexture()},this.resetState=function(){L=0,P=0,I=null,we.reset(),Xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}}class Ra{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Fe(e),this.near=t,this.far=n}clone(){return new Ra(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Ug extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Fg{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ca,this.updateRanges=[],this.version=0,this.uuid=_n()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_n()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_n()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Wt=new F;class Ca{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=mn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=mn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=mn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=mn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=mn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array),r=ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ca(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Gc=new F,Vc=new ut,Wc=new ut,Og=new F,Xc=new Ke,hr=new F,po=new En,qc=new Ke,mo=new Nr;class Bg extends Re{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Xa,this.bindMatrix=new Ke,this.bindMatrixInverse=new Ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ht),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,hr),this.boundingBox.expandByPoint(hr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new En),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,hr),this.boundingSphere.expandByPoint(hr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),po.copy(this.boundingSphere),po.applyMatrix4(i),e.ray.intersectsSphere(po)!==!1&&(qc.copy(i).invert(),mo.copy(e.ray).applyMatrix4(qc),!(this.boundingBox!==null&&mo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,mo)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new ut,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Xa?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Gh?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Vc.fromBufferAttribute(i.attributes.skinIndex,e),Wc.fromBufferAttribute(i.attributes.skinWeight,e),Gc.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=Wc.getComponent(r);if(o!==0){const a=Vc.getComponent(r);Xc.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Og.copy(Gc).applyMatrix4(Xc),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class jl extends xt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class La extends Pt{constructor(e=null,t=1,n=1,i,r,o,a,c,l=Kt,h=Kt,u,f){super(null,o,a,c,l,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Kc=new Ke,kg=new Ke;class Pa{constructor(e=[],t=[]){this.uuid=_n(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ke;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:kg;Kc.multiplyMatrices(a,t[r]),Kc.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Pa(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new La(t,e,e,sn,Ht);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new jl),this.bones.push(o),this.boneInverses.push(new Ke().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class ua extends bt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Oi=new Ke,Yc=new Ke,ur=[],$c=new ht,zg=new Ke,ms=new Re,gs=new En;class da extends Re{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ua(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,zg)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ht),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Oi),$c.copy(e.boundingBox).applyMatrix4(Oi),this.boundingBox.union($c)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new En),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Oi),gs.copy(e.boundingSphere).applyMatrix4(Oi),this.boundingSphere.union(gs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(ms.geometry=this.geometry,ms.material=this.material,ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gs.copy(this.boundingSphere),gs.applyMatrix4(n),e.ray.intersectsSphere(gs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Oi),Yc.multiplyMatrices(n,Oi),ms.matrixWorld=Yc,ms.raycast(e,ur);for(let o=0,a=ur.length;o<a;o++){const c=ur[o];c.instanceId=r,c.object=this,t.push(c)}ur.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ua(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new La(new Float32Array(i*this.count),i,this.count,Ir,Ht));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Jl extends Sn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Rr=new F,Cr=new F,Zc=new Ke,_s=new Nr,dr=new En,go=new F,jc=new F;class Ia extends xt{constructor(e=new Ut,t=new Jl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Rr.fromBufferAttribute(t,i-1),Cr.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Rr.distanceTo(Cr);e.setAttribute("lineDistance",new At(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dr.copy(n.boundingSphere),dr.applyMatrix4(i),dr.radius+=r,e.ray.intersectsSphere(dr)===!1)return;Zc.copy(i).invert(),_s.copy(e.ray).applyMatrix4(Zc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const p=Math.max(0,o.start),_=Math.min(h.count,o.start+o.count);for(let x=p,g=_-1;x<g;x+=l){const m=h.getX(x),b=h.getX(x+1),M=fr(this,e,_s,c,m,b);M&&t.push(M)}if(this.isLineLoop){const x=h.getX(_-1),g=h.getX(p),m=fr(this,e,_s,c,x,g);m&&t.push(m)}}else{const p=Math.max(0,o.start),_=Math.min(f.count,o.start+o.count);for(let x=p,g=_-1;x<g;x+=l){const m=fr(this,e,_s,c,x,x+1);m&&t.push(m)}if(this.isLineLoop){const x=fr(this,e,_s,c,_-1,p);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function fr(s,e,t,n,i,r){const o=s.geometry.attributes.position;if(Rr.fromBufferAttribute(o,i),Cr.fromBufferAttribute(o,r),t.distanceSqToSegment(Rr,Cr,go,jc)>n)return;go.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(go);if(!(c<e.near||c>e.far))return{distance:c,point:jc.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const Jc=new F,Qc=new F;class Hg extends Ia{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Jc.fromBufferAttribute(t,i),Qc.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Jc.distanceTo(Qc);e.setAttribute("lineDistance",new At(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Gg extends Ia{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Fr extends Sn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const el=new Ke,fa=new Nr,pr=new En,mr=new F;class Da extends xt{constructor(e=new Ut,t=new Fr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pr.copy(n.boundingSphere),pr.applyMatrix4(i),pr.radius+=r,e.ray.intersectsSphere(pr)===!1)return;el.copy(i).invert(),fa.copy(e.ray).applyMatrix4(el);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let _=f,x=p;_<x;_++){const g=l.getX(_);mr.fromBufferAttribute(u,g),tl(mr,g,c,i,e,t,this)}}else{const f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let _=f,x=p;_<x;_++)mr.fromBufferAttribute(u,_),tl(mr,_,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function tl(s,e,t,n,i,r,o){const a=fa.distanceSqToPoint(s);if(a<t){const c=new F;fa.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Vg extends Pt{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class tn extends Ut{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],f=[],p=[];let _=0;const x=[],g=n/2;let m=0;b(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new At(u,3)),this.setAttribute("normal",new At(f,3)),this.setAttribute("uv",new At(p,2));function b(){const y=new F,U=new F;let L=0;const P=(t-e)/n;for(let I=0;I<=r;I++){const w=[],E=I/r,D=E*(t-e)+e;for(let B=0;B<=i;B++){const H=B/i,G=H*c+a,j=Math.sin(G),W=Math.cos(G);U.x=D*j,U.y=-E*n+g,U.z=D*W,u.push(U.x,U.y,U.z),y.set(j,P,W).normalize(),f.push(y.x,y.y,y.z),p.push(H,1-E),w.push(_++)}x.push(w)}for(let I=0;I<i;I++)for(let w=0;w<r;w++){const E=x[w][I],D=x[w+1][I],B=x[w+1][I+1],H=x[w][I+1];(e>0||w!==0)&&(h.push(E,D,H),L+=3),(t>0||w!==r-1)&&(h.push(D,B,H),L+=3)}l.addGroup(m,L,0),m+=L}function M(y){const U=_,L=new nt,P=new F;let I=0;const w=y===!0?e:t,E=y===!0?1:-1;for(let B=1;B<=i;B++)u.push(0,g*E,0),f.push(0,E,0),p.push(.5,.5),_++;const D=_;for(let B=0;B<=i;B++){const G=B/i*c+a,j=Math.cos(G),W=Math.sin(G);P.x=w*W,P.y=g*E,P.z=w*j,u.push(P.x,P.y,P.z),f.push(0,E,0),L.x=j*.5+.5,L.y=W*.5*E+.5,p.push(L.x,L.y),_++}for(let B=0;B<i;B++){const H=U+B,G=D+B;y===!0?h.push(G,G+1,H):h.push(G+1,G,H),I+=3}l.addGroup(m,I,y===!0?1:2),m+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Na extends tn{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Na(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ua extends Ut{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],l=[],h=[];let u=e;const f=(t-e)/i,p=new F,_=new nt;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){const m=r+g/n*o;p.x=u*Math.cos(m),p.y=u*Math.sin(m),c.push(p.x,p.y,p.z),l.push(0,0,1),_.x=(p.x/t+1)/2,_.y=(p.y/t+1)/2,h.push(_.x,_.y)}u+=f}for(let x=0;x<i;x++){const g=x*(n+1);for(let m=0;m<n;m++){const b=m+g,M=b,y=b+n+1,U=b+n+2,L=b+1;a.push(M,y,L),a.push(y,U,L)}}this.setIndex(a),this.setAttribute("position",new At(c,3)),this.setAttribute("normal",new At(l,3)),this.setAttribute("uv",new At(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ua(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Fa extends Ut{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new F,f=new F,p=[],_=[],x=[],g=[];for(let m=0;m<=n;m++){const b=[],M=m/n;let y=0;m===0&&o===0?y=.5/t:m===n&&c===Math.PI&&(y=-.5/t);for(let U=0;U<=t;U++){const L=U/t;u.x=-e*Math.cos(i+L*r)*Math.sin(o+M*a),u.y=e*Math.cos(o+M*a),u.z=e*Math.sin(i+L*r)*Math.sin(o+M*a),_.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(L+y,1-M),b.push(l++)}h.push(b)}for(let m=0;m<n;m++)for(let b=0;b<t;b++){const M=h[m][b+1],y=h[m][b],U=h[m+1][b],L=h[m+1][b+1];(m!==0||o>0)&&p.push(M,y,L),(m!==n-1||c<Math.PI)&&p.push(y,U,L)}this.setIndex(p),this.setAttribute("position",new At(_,3)),this.setAttribute("normal",new At(x,3)),this.setAttribute("uv",new At(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fa(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Oa extends Ut{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],h=new F,u=new F,f=new F;for(let p=0;p<=n;p++)for(let _=0;_<=i;_++){const x=_/i*r,g=p/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(x),u.y=(e+t*Math.cos(g))*Math.sin(x),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(_/i),l.push(p/n)}for(let p=1;p<=n;p++)for(let _=1;_<=i;_++){const x=(i+1)*p+_-1,g=(i+1)*(p-1)+_-1,m=(i+1)*(p-1)+_,b=(i+1)*p+_;o.push(x,g,b),o.push(g,m,b)}this.setIndex(o),this.setAttribute("position",new At(a,3)),this.setAttribute("normal",new At(c,3)),this.setAttribute("uv",new At(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oa(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class at extends Sn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dl,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Tn extends at{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new nt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}function gr(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Wg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Xg(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function nl(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function Ql(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class Os{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class qg extends Os{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qa,endingEnd:qa}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ka:r=e,a=2*t-n;break;case Ya:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ka:o=e,c=2*n-t;break;case Ya:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}const l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,_=(n-t)/(i-t),x=_*_,g=x*_,m=-f*g+2*f*x-f*_,b=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*_+1,M=(-1-p)*g+(1.5+p)*x+.5*_,y=p*g-p*x;for(let U=0;U!==a;++U)r[U]=m*o[h+U]+b*o[l+U]+M*o[c+U]+y*o[u+U];return r}}class Kg extends Os{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}}class Yg extends Os{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class wn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=gr(t,this.TimeBufferType),this.values=gr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:gr(e.times,Array),values:gr(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Yg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Kg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new qg(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Is:t=this.InterpolantFactoryMethodDiscrete;break;case Ds:t=this.InterpolantFactoryMethodLinear;break;case kr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Is;case this.InterpolantFactoryMethodLinear:return Ds;case this.InterpolantFactoryMethodSmooth:return kr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&Wg(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===kr,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{const u=a*n,f=u-n,p=u+n;for(let _=0;_!==n;++_){const x=t[u+_];if(x!==t[f+_]||x!==t[p+_]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const u=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=Ds;class rs extends wn{constructor(e,t,n){super(e,t,n)}}rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Is;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;class eh extends wn{}eh.prototype.ValueTypeName="color";class Qi extends wn{}Qi.prototype.ValueTypeName="number";class $g extends Os{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t);let l=e*a;for(let h=l+a;l!==h;l+=4)ai.slerpFlat(r,0,o,l-a,o,l,c);return r}}class es extends wn{InterpolantFactoryMethodLinear(e){return new $g(this.times,this.values,this.getValueSize(),e)}}es.prototype.ValueTypeName="quaternion";es.prototype.InterpolantFactoryMethodSmooth=void 0;class os extends wn{constructor(e,t,n){super(e,t,n)}}os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Is;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;class ts extends wn{}ts.prototype.ValueTypeName="vector";class Zg{constructor(e="",t=-1,n=[],i=Vh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=_n(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Jg(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(wn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const h=Xg(c);c=nl(c,1,h),l=nl(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Qi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],h=l.name.match(r);if(h&&h.length>1){const u=h[1];let f=i[u];f||(i[u]=f=[]),f.push(l)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,p,_,x){if(p.length!==0){const g=[],m=[];Ql(p,g,m,_),g.length!==0&&x.push(new u(f,g,m))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let u=0;u<l.length;u++){const f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const p={};let _;for(_=0;_<f.length;_++)if(f[_].morphTargets)for(let x=0;x<f[_].morphTargets.length;x++)p[f[_].morphTargets[x]]=-1;for(const x in p){const g=[],m=[];for(let b=0;b!==f[_].morphTargets.length;++b){const M=f[_];g.push(M.time),m.push(M.morphTarget===x?1:0)}i.push(new Qi(".morphTargetInfluence["+x+"]",g,m))}c=p.length*o}else{const p=".bones["+t[u].name+"]";n(ts,p+".position",f,"pos",i),n(es,p+".quaternion",f,"rot",i),n(ts,p+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function jg(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Qi;case"vector":case"vector2":case"vector3":case"vector4":return ts;case"color":return eh;case"quaternion":return es;case"bool":case"boolean":return rs;case"string":return os}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Jg(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=jg(s.type);if(s.times===void 0){const t=[],n=[];Ql(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const ti={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Qg{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){const p=l[u],_=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return _}return null}}}const e0=new Qg;class ci{constructor(e){this.manager=e!==void 0?e:e0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}ci.DEFAULT_MATERIAL_NAME="__DEFAULT";const Nn={};class t0 extends Error{constructor(e,t){super(e),this.response=t}}class Us extends ci{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=ti.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Nn[e]!==void 0){Nn[e].push({onLoad:t,onProgress:n,onError:i});return}Nn[e]=[],Nn[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=Nn[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=f?parseInt(f):0,_=p!==0;let x=0;const g=new ReadableStream({start(m){b();function b(){u.read().then(({done:M,value:y})=>{if(M)m.close();else{x+=y.byteLength;const U=new ProgressEvent("progress",{lengthComputable:_,loaded:x,total:p});for(let L=0,P=h.length;L<P;L++){const I=h[L];I.onProgress&&I.onProgress(U)}m.enqueue(y),b()}},M=>{m.error(M)})}}});return new Response(g)}else throw new t0(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(f);return l.arrayBuffer().then(_=>p.decode(_))}}}).then(l=>{ti.add(e,l);const h=Nn[e];delete Nn[e];for(let u=0,f=h.length;u<f;u++){const p=h[u];p.onLoad&&p.onLoad(l)}}).catch(l=>{const h=Nn[e];if(h===void 0)throw this.manager.itemError(e),l;delete Nn[e];for(let u=0,f=h.length;u<f;u++){const p=h[u];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class n0 extends ci{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=ti.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=Ns("img");function c(){h(),ti.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class th extends ci{constructor(e){super(e)}load(e,t,n,i){const r=this,o=new La,a=new Us(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(c){let l;try{l=r.parse(c)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}l.image!==void 0?o.image=l.image:l.data!==void 0&&(o.image.width=l.width,o.image.height=l.height,o.image.data=l.data),o.wrapS=l.wrapS!==void 0?l.wrapS:yn,o.wrapT=l.wrapT!==void 0?l.wrapT:yn,o.magFilter=l.magFilter!==void 0?l.magFilter:Ct,o.minFilter=l.minFilter!==void 0?l.minFilter:Ct,o.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(o.colorSpace=l.colorSpace),l.flipY!==void 0&&(o.flipY=l.flipY),l.format!==void 0&&(o.format=l.format),l.type!==void 0&&(o.type=l.type),l.mipmaps!==void 0&&(o.mipmaps=l.mipmaps,o.minFilter=Mn),l.mipmapCount===1&&(o.minFilter=Ct),l.generateMipmaps!==void 0&&(o.generateMipmaps=l.generateMipmaps),o.needsUpdate=!0,t&&t(o,l)},n,i),o}}class nh extends ci{constructor(e){super(e)}load(e,t,n,i){const r=new Pt,o=new n0(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class Or extends xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class i0 extends Or{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const _o=new Ke,il=new F,sl=new F;class Ba{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ta,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;il.setFromMatrixPosition(e.matrixWorld),t.position.copy(il),sl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sl),t.updateMatrixWorld(),_o.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_o),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_o)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class s0 extends Ba{constructor(){super(new zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=ji*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class ih extends Or{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new s0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const rl=new Ke,xs=new F,xo=new F;class r0 extends Ba{constructor(){super(new zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new nt(4,2),this._viewportCount=6,this._viewports=[new ut(2,1,1,1),new ut(0,1,1,1),new ut(3,1,1,1),new ut(1,1,1,1),new ut(3,0,1,1),new ut(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),xs.setFromMatrixPosition(e.matrixWorld),n.position.copy(xs),xo.copy(n.position),xo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(xo),n.updateMatrixWorld(),i.makeTranslation(-xs.x,-xs.y,-xs.z),rl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rl)}}class o0 extends Or{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new r0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class a0 extends Ba{constructor(){super(new wa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class sh extends Or{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new a0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Rs{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class c0 extends ci{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=ti.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ti.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),ti.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});ti.add(e,c),r.manager.itemStart(e)}}const ka="\\[\\]\\.:\\/",l0=new RegExp("["+ka+"]","g"),za="[^"+ka+"]",h0="[^"+ka.replace("\\.","")+"]",u0=/((?:WC+[\/:])*)/.source.replace("WC",za),d0=/(WCOD+)?/.source.replace("WCOD",h0),f0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",za),p0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",za),m0=new RegExp("^"+u0+d0+f0+p0+"$"),g0=["material","materials","bones","map"];class _0{constructor(e,t,n){const i=n||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class pt{constructor(e,t,n){this.path=t,this.parsedPath=n||pt.parseTrackName(t),this.node=pt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new pt.Composite(e,t,n):new pt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(l0,"")}static parseTrackName(e){const t=m0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);g0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=pt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[i];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}pt.Composite=_0;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_a}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_a);class x0{constructor(e){this.container=e,this.scene=new Ug,this.camera=new zt(60,window.innerWidth/window.innerHeight,.1,1400),this.renderer=new Ng({antialias:!0,powerPreference:"high-performance"}),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.outputColorSpace=Tt,this.renderer.toneMapping=yl,this.renderer.toneMappingExposure=1.02,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=xl,e.appendChild(this.renderer.domElement),window.addEventListener("resize",()=>{this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight)})}render(){this.renderer.render(this.scene,this.camera)}}class v0 extends th{constructor(e){super(e),this.type=nn}parse(e){const o=function(I,w){switch(I){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(w||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(w||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(w||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(w||""))}},u=function(I,w,E){w=w||1024;let B=I.pos,H=-1,G=0,j="",W=String.fromCharCode.apply(null,new Uint16Array(I.subarray(B,B+128)));for(;0>(H=W.indexOf(`
`))&&G<w&&B<I.byteLength;)j+=W,G+=W.length,B+=128,W+=String.fromCharCode.apply(null,new Uint16Array(I.subarray(B,B+128)));return-1<H?(I.pos+=G+H+1,j+W.slice(0,H)):!1},f=function(I){const w=/^#\?(\S+)/,E=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,D=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,B=/^\s*FORMAT=(\S+)\s*$/,H=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,G={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let j,W;for((I.pos>=I.byteLength||!(j=u(I)))&&o(1,"no header found"),(W=j.match(w))||o(3,"bad initial token"),G.valid|=1,G.programtype=W[1],G.string+=j+`
`;j=u(I),j!==!1;){if(G.string+=j+`
`,j.charAt(0)==="#"){G.comments+=j+`
`;continue}if((W=j.match(E))&&(G.gamma=parseFloat(W[1])),(W=j.match(D))&&(G.exposure=parseFloat(W[1])),(W=j.match(B))&&(G.valid|=2,G.format=W[1]),(W=j.match(H))&&(G.valid|=4,G.height=parseInt(W[1],10),G.width=parseInt(W[2],10)),G.valid&2&&G.valid&4)break}return G.valid&2||o(3,"missing format specifier"),G.valid&4||o(3,"missing image size specifier"),G},p=function(I,w,E){const D=w;if(D<8||D>32767||I[0]!==2||I[1]!==2||I[2]&128)return new Uint8Array(I);D!==(I[2]<<8|I[3])&&o(3,"wrong scanline width");const B=new Uint8Array(4*w*E);B.length||o(4,"unable to allocate buffer space");let H=0,G=0;const j=4*D,W=new Uint8Array(4),te=new Uint8Array(j);let Z=E;for(;Z>0&&G<I.byteLength;){G+4>I.byteLength&&o(1),W[0]=I[G++],W[1]=I[G++],W[2]=I[G++],W[3]=I[G++],(W[0]!=2||W[1]!=2||(W[2]<<8|W[3])!=D)&&o(3,"bad rgbe scanline format");let ce=0,ue;for(;ce<j&&G<I.byteLength;){ue=I[G++];const me=ue>128;if(me&&(ue-=128),(ue===0||ce+ue>j)&&o(3,"bad scanline data"),me){const ve=I[G++];for(let J=0;J<ue;J++)te[ce++]=ve}else te.set(I.subarray(G,G+ue),ce),ce+=ue,G+=ue}const ye=D;for(let me=0;me<ye;me++){let ve=0;B[H]=te[me+ve],ve+=D,B[H+1]=te[me+ve],ve+=D,B[H+2]=te[me+ve],ve+=D,B[H+3]=te[me+ve],H+=4}Z--}return B},_=function(I,w,E,D){const B=I[w+3],H=Math.pow(2,B-128)/255;E[D+0]=I[w+0]*H,E[D+1]=I[w+1]*H,E[D+2]=I[w+2]*H,E[D+3]=1},x=function(I,w,E,D){const B=I[w+3],H=Math.pow(2,B-128)/255;E[D+0]=ki.toHalfFloat(Math.min(I[w+0]*H,65504)),E[D+1]=ki.toHalfFloat(Math.min(I[w+1]*H,65504)),E[D+2]=ki.toHalfFloat(Math.min(I[w+2]*H,65504)),E[D+3]=ki.toHalfFloat(1)},g=new Uint8Array(e);g.pos=0;const m=f(g),b=m.width,M=m.height,y=p(g.subarray(g.pos),b,M);let U,L,P;switch(this.type){case Ht:P=y.length/4;const I=new Float32Array(P*4);for(let E=0;E<P;E++)_(y,E*4,I,E*4);U=I,L=Ht;break;case nn:P=y.length/4;const w=new Uint16Array(P*4);for(let E=0;E<P;E++)x(y,E*4,w,E*4);U=w,L=nn;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:b,height:M,data:U,header:m.string,gamma:m.gamma,exposure:m.exposure,type:L}}setDataType(e){return this.type=e,this}load(e,t,n,i){function r(o,a){switch(o.type){case Ht:case nn:o.colorSpace=It,o.minFilter=Ct,o.magFilter=Ct,o.generateMipmaps=!1,o.flipY=!0;break}t&&t(o,a)}return super.load(e,r,n,i)}}/*!
fflate - fast JavaScript compression/decompression
<https://101arrowz.github.io/fflate>
Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
version 0.8.2
*/var an=Uint8Array,Hi=Uint16Array,y0=Int32Array,rh=new an([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),oh=new an([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),M0=new an([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),ah=function(s,e){for(var t=new Hi(31),n=0;n<31;++n)t[n]=e+=1<<s[n-1];for(var i=new y0(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)i[r]=r-t[n]<<5|n;return{b:t,r:i}},ch=ah(rh,2),lh=ch.b,S0=ch.r;lh[28]=258,S0[258]=28;var b0=ah(oh,0),E0=b0.b,pa=new Hi(32768);for(var Mt=0;Mt<32768;++Mt){var Jn=(Mt&43690)>>1|(Mt&21845)<<1;Jn=(Jn&52428)>>2|(Jn&13107)<<2,Jn=(Jn&61680)>>4|(Jn&3855)<<4,pa[Mt]=((Jn&65280)>>8|(Jn&255)<<8)>>1}var Cs=(function(s,e,t){for(var n=s.length,i=0,r=new Hi(e);i<n;++i)s[i]&&++r[s[i]-1];var o=new Hi(e);for(i=1;i<e;++i)o[i]=o[i-1]+r[i-1]<<1;var a;if(t){a=new Hi(1<<e);var c=15-e;for(i=0;i<n;++i)if(s[i])for(var l=i<<4|s[i],h=e-s[i],u=o[s[i]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)a[pa[u]>>c]=l}else for(a=new Hi(n),i=0;i<n;++i)s[i]&&(a[i]=pa[o[s[i]-1]++]>>15-s[i]);return a}),Bs=new an(288);for(var Mt=0;Mt<144;++Mt)Bs[Mt]=8;for(var Mt=144;Mt<256;++Mt)Bs[Mt]=9;for(var Mt=256;Mt<280;++Mt)Bs[Mt]=7;for(var Mt=280;Mt<288;++Mt)Bs[Mt]=8;var hh=new an(32);for(var Mt=0;Mt<32;++Mt)hh[Mt]=5;var T0=Cs(Bs,9,1),w0=Cs(hh,5,1),vo=function(s){for(var e=s[0],t=1;t<s.length;++t)s[t]>e&&(e=s[t]);return e},fn=function(s,e,t){var n=e/8|0;return(s[n]|s[n+1]<<8)>>(e&7)&t},yo=function(s,e){var t=e/8|0;return(s[t]|s[t+1]<<8|s[t+2]<<16)>>(e&7)},A0=function(s){return(s+7)/8|0},R0=function(s,e,t){return(t==null||t>s.length)&&(t=s.length),new an(s.subarray(e,t))},C0=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],pn=function(s,e,t){var n=new Error(e||C0[s]);if(n.code=s,Error.captureStackTrace&&Error.captureStackTrace(n,pn),!t)throw n;return n},L0=function(s,e,t,n){var i=s.length,r=0;if(!i||e.f&&!e.l)return t||new an(0);var o=!t,a=o||e.i!=2,c=e.i;o&&(t=new an(i*3));var l=function(rt){var Ve=t.length;if(rt>Ve){var mt=new an(Math.max(Ve*2,rt));mt.set(t),t=mt}},h=e.f||0,u=e.p||0,f=e.b||0,p=e.l,_=e.d,x=e.m,g=e.n,m=i*8;do{if(!p){h=fn(s,u,1);var b=fn(s,u+1,3);if(u+=3,b)if(b==1)p=T0,_=w0,x=9,g=5;else if(b==2){var L=fn(s,u,31)+257,P=fn(s,u+10,15)+4,I=L+fn(s,u+5,31)+1;u+=14;for(var w=new an(I),E=new an(19),D=0;D<P;++D)E[M0[D]]=fn(s,u+D*3,7);u+=P*3;for(var B=vo(E),H=(1<<B)-1,G=Cs(E,B,1),D=0;D<I;){var j=G[fn(s,u,H)];u+=j&15;var M=j>>4;if(M<16)w[D++]=M;else{var W=0,te=0;for(M==16?(te=3+fn(s,u,3),u+=2,W=w[D-1]):M==17?(te=3+fn(s,u,7),u+=3):M==18&&(te=11+fn(s,u,127),u+=7);te--;)w[D++]=W}}var Z=w.subarray(0,L),ce=w.subarray(L);x=vo(Z),g=vo(ce),p=Cs(Z,x,1),_=Cs(ce,g,1)}else pn(1);else{var M=A0(u)+4,y=s[M-4]|s[M-3]<<8,U=M+y;if(U>i){c&&pn(0);break}a&&l(f+y),t.set(s.subarray(M,U),f),e.b=f+=y,e.p=u=U*8,e.f=h;continue}if(u>m){c&&pn(0);break}}a&&l(f+131072);for(var ue=(1<<x)-1,ye=(1<<g)-1,me=u;;me=u){var W=p[yo(s,u)&ue],ve=W>>4;if(u+=W&15,u>m){c&&pn(0);break}if(W||pn(2),ve<256)t[f++]=ve;else if(ve==256){me=u,p=null;break}else{var J=ve-254;if(ve>264){var D=ve-257,le=rh[D];J=fn(s,u,(1<<le)-1)+lh[D],u+=le}var de=_[yo(s,u)&ye],ge=de>>4;de||pn(3),u+=de&15;var ce=E0[ge];if(ge>3){var le=oh[ge];ce+=yo(s,u)&(1<<le)-1,u+=le}if(u>m){c&&pn(0);break}a&&l(f+131072);var Pe=f+J;if(f<ce){var Ue=r-ce,He=Math.min(ce,Pe);for(Ue+f<0&&pn(3);f<He;++f)t[f]=n[Ue+f]}for(;f<Pe;++f)t[f]=t[f-ce]}}e.l=p,e.p=me,e.b=f,e.f=h,p&&(h=1,e.m=x,e.d=_,e.n=g)}while(!h);return f!=t.length&&o?R0(t,0,f):t.subarray(0,f)},P0=new an(0),I0=function(s,e){return((s[0]&15)!=8||s[0]>>4>7||(s[0]<<8|s[1])%31)&&pn(6,"invalid zlib data"),(s[1]>>5&1)==1&&pn(6,"invalid zlib data: "+(s[1]&32?"need":"unexpected")+" dictionary"),(s[1]>>3&4)+2};function _r(s,e){return L0(s.subarray(I0(s),-4),{i:2},e,e)}var D0=typeof TextDecoder<"u"&&new TextDecoder,N0=0;try{D0.decode(P0,{stream:!0}),N0=1}catch{}class U0 extends th{constructor(e){super(e),this.type=nn}parse(e){const w=Math.pow(2.7182818,2.2);function E(d,v){let S=0;for(let R=0;R<65536;++R)(R==0||d[R>>3]&1<<(R&7))&&(v[S++]=R);const A=S-1;for(;S<65536;)v[S++]=0;return A}function D(d){for(let v=0;v<16384;v++)d[v]={},d[v].len=0,d[v].lit=0,d[v].p=null}const B={l:0,c:0,lc:0};function H(d,v,S,A,R){for(;S<d;)v=v<<8|Ce(A,R),S+=8;S-=d,B.l=v>>S&(1<<d)-1,B.c=v,B.lc=S}const G=new Array(59);function j(d){for(let S=0;S<=58;++S)G[S]=0;for(let S=0;S<65537;++S)G[d[S]]+=1;let v=0;for(let S=58;S>0;--S){const A=v+G[S]>>1;G[S]=v,v=A}for(let S=0;S<65537;++S){const A=d[S];A>0&&(d[S]=A|G[A]++<<6)}}function W(d,v,S,A,R,N){const z=v;let Y=0,V=0;for(;A<=R;A++){if(z.value-v.value>S)return!1;H(6,Y,V,d,z);const K=B.l;if(Y=B.c,V=B.lc,N[A]=K,K==63){if(z.value-v.value>S)throw new Error("Something wrong with hufUnpackEncTable");H(8,Y,V,d,z);let q=B.l+6;if(Y=B.c,V=B.lc,A+q>R+1)throw new Error("Something wrong with hufUnpackEncTable");for(;q--;)N[A++]=0;A--}else if(K>=59){let q=K-59+2;if(A+q>R+1)throw new Error("Something wrong with hufUnpackEncTable");for(;q--;)N[A++]=0;A--}}j(N)}function te(d){return d&63}function Z(d){return d>>6}function ce(d,v,S,A){for(;v<=S;v++){const R=Z(d[v]),N=te(d[v]);if(R>>N)throw new Error("Invalid table entry");if(N>14){const z=A[R>>N-14];if(z.len)throw new Error("Invalid table entry");if(z.lit++,z.p){const Y=z.p;z.p=new Array(z.lit);for(let V=0;V<z.lit-1;++V)z.p[V]=Y[V]}else z.p=new Array(1);z.p[z.lit-1]=v}else if(N){let z=0;for(let Y=1<<14-N;Y>0;Y--){const V=A[(R<<14-N)+z];if(V.len||V.p)throw new Error("Invalid table entry");V.len=N,V.lit=v,z++}}}return!0}const ue={c:0,lc:0};function ye(d,v,S,A){d=d<<8|Ce(S,A),v+=8,ue.c=d,ue.lc=v}const me={c:0,lc:0};function ve(d,v,S,A,R,N,z,Y,V){if(d==v){A<8&&(ye(S,A,R,N),S=ue.c,A=ue.lc),A-=8;let K=S>>A;if(K=new Uint8Array([K])[0],Y.value+K>V)return!1;const q=z[Y.value-1];for(;K-- >0;)z[Y.value++]=q}else if(Y.value<V)z[Y.value++]=d;else return!1;me.c=S,me.lc=A}function J(d){return d&65535}function le(d){const v=J(d);return v>32767?v-65536:v}const de={a:0,b:0};function ge(d,v){const S=le(d),R=le(v),N=S+(R&1)+(R>>1),z=N,Y=N-R;de.a=z,de.b=Y}function Pe(d,v){const S=J(d),A=J(v),R=S-(A>>1)&65535,N=A+R-32768&65535;de.a=N,de.b=R}function Ue(d,v,S,A,R,N,z){const Y=z<16384,V=S>R?R:S;let K=1,q,ee;for(;K<=V;)K<<=1;for(K>>=1,q=K,K>>=1;K>=1;){ee=0;const ae=ee+N*(R-q),he=N*K,xe=N*q,_e=A*K,fe=A*q;let oe,Je,ke,vt;for(;ee<=ae;ee+=xe){let ct=ee;const Ge=ee+A*(S-q);for(;ct<=Ge;ct+=fe){const yt=ct+_e,Qe=ct+he,dt=Qe+_e;Y?(ge(d[ct+v],d[Qe+v]),oe=de.a,ke=de.b,ge(d[yt+v],d[dt+v]),Je=de.a,vt=de.b,ge(oe,Je),d[ct+v]=de.a,d[yt+v]=de.b,ge(ke,vt),d[Qe+v]=de.a,d[dt+v]=de.b):(Pe(d[ct+v],d[Qe+v]),oe=de.a,ke=de.b,Pe(d[yt+v],d[dt+v]),Je=de.a,vt=de.b,Pe(oe,Je),d[ct+v]=de.a,d[yt+v]=de.b,Pe(ke,vt),d[Qe+v]=de.a,d[dt+v]=de.b)}if(S&K){const yt=ct+he;Y?ge(d[ct+v],d[yt+v]):Pe(d[ct+v],d[yt+v]),oe=de.a,d[yt+v]=de.b,d[ct+v]=oe}}if(R&K){let ct=ee;const Ge=ee+A*(S-q);for(;ct<=Ge;ct+=fe){const yt=ct+_e;Y?ge(d[ct+v],d[yt+v]):Pe(d[ct+v],d[yt+v]),oe=de.a,d[yt+v]=de.b,d[ct+v]=oe}}q=K,K>>=1}return ee}function He(d,v,S,A,R,N,z,Y,V){let K=0,q=0;const ee=z,ae=Math.trunc(A.value+(R+7)/8);for(;A.value<ae;)for(ye(K,q,S,A),K=ue.c,q=ue.lc;q>=14;){const xe=K>>q-14&16383,_e=v[xe];if(_e.len)q-=_e.len,ve(_e.lit,N,K,q,S,A,Y,V,ee),K=me.c,q=me.lc;else{if(!_e.p)throw new Error("hufDecode issues");let fe;for(fe=0;fe<_e.lit;fe++){const oe=te(d[_e.p[fe]]);for(;q<oe&&A.value<ae;)ye(K,q,S,A),K=ue.c,q=ue.lc;if(q>=oe&&Z(d[_e.p[fe]])==(K>>q-oe&(1<<oe)-1)){q-=oe,ve(_e.p[fe],N,K,q,S,A,Y,V,ee),K=me.c,q=me.lc;break}}if(fe==_e.lit)throw new Error("hufDecode issues")}}const he=8-R&7;for(K>>=he,q-=he;q>0;){const xe=v[K<<14-q&16383];if(xe.len)q-=xe.len,ve(xe.lit,N,K,q,S,A,Y,V,ee),K=me.c,q=me.lc;else throw new Error("hufDecode issues")}return!0}function rt(d,v,S,A,R,N){const z={value:0},Y=S.value,V=Ne(v,S),K=Ne(v,S);S.value+=4;const q=Ne(v,S);if(S.value+=4,V<0||V>=65537||K<0||K>=65537)throw new Error("Something wrong with HUF_ENCSIZE");const ee=new Array(65537),ae=new Array(16384);D(ae);const he=A-(S.value-Y);if(W(d,S,he,V,K,ee),q>8*(A-(S.value-Y)))throw new Error("Something wrong with hufUncompress");ce(ee,V,K,ae),He(ee,ae,d,S,q,K,N,R,z)}function Ve(d,v,S){for(let A=0;A<S;++A)v[A]=d[v[A]]}function mt(d){for(let v=1;v<d.length;v++){const S=d[v-1]+d[v]-128;d[v]=S}}function k(d,v){let S=0,A=Math.floor((d.length+1)/2),R=0;const N=d.length-1;for(;!(R>N||(v[R++]=d[S++],R>N));)v[R++]=d[A++]}function Lt(d){let v=d.byteLength;const S=new Array;let A=0;const R=new DataView(d);for(;v>0;){const N=R.getInt8(A++);if(N<0){const z=-N;v-=z+1;for(let Y=0;Y<z;Y++)S.push(R.getUint8(A++))}else{const z=N;v-=2;const Y=R.getUint8(A++);for(let V=0;V<z+1;V++)S.push(Y)}}return S}function Te(d,v,S,A,R,N){let z=new DataView(N.buffer);const Y=S[d.idx[0]].width,V=S[d.idx[0]].height,K=3,q=Math.floor(Y/8),ee=Math.ceil(Y/8),ae=Math.ceil(V/8),he=Y-(ee-1)*8,xe=V-(ae-1)*8,_e={value:0},fe=new Array(K),oe=new Array(K),Je=new Array(K),ke=new Array(K),vt=new Array(K);for(let Ge=0;Ge<K;++Ge)vt[Ge]=v[d.idx[Ge]],fe[Ge]=Ge<1?0:fe[Ge-1]+ee*ae,oe[Ge]=new Float32Array(64),Je[Ge]=new Uint16Array(64),ke[Ge]=new Uint16Array(ee*64);for(let Ge=0;Ge<ae;++Ge){let yt=8;Ge==ae-1&&(yt=xe);let Qe=8;for(let st=0;st<ee;++st){st==ee-1&&(Qe=he);for(let je=0;je<K;++je)Je[je].fill(0),Je[je][0]=R[fe[je]++],ze(_e,A,Je[je]),we(Je[je],oe[je]),Ye(oe[je]);Oe(oe);for(let je=0;je<K;++je)C(oe[je],ke[je],st*64)}let dt=0;for(let st=0;st<K;++st){const je=S[d.idx[st]].type;for(let Ot=8*Ge;Ot<8*Ge+yt;++Ot){dt=vt[st][Ot];for(let Yt=0;Yt<q;++Yt){const Jt=Yt*64+(Ot&7)*8;z.setUint16(dt+0*je,ke[st][Jt+0],!0),z.setUint16(dt+2*je,ke[st][Jt+1],!0),z.setUint16(dt+4*je,ke[st][Jt+2],!0),z.setUint16(dt+6*je,ke[st][Jt+3],!0),z.setUint16(dt+8*je,ke[st][Jt+4],!0),z.setUint16(dt+10*je,ke[st][Jt+5],!0),z.setUint16(dt+12*je,ke[st][Jt+6],!0),z.setUint16(dt+14*je,ke[st][Jt+7],!0),dt+=16*je}}if(q!=ee)for(let Ot=8*Ge;Ot<8*Ge+yt;++Ot){const Yt=vt[st][Ot]+8*q*2*je,Jt=q*64+(Ot&7)*8;for(let Vs=0;Vs<Qe;++Vs)z.setUint16(Yt+Vs*2*je,ke[st][Jt+Vs],!0)}}}const ct=new Uint16Array(Y);z=new DataView(N.buffer);for(let Ge=0;Ge<K;++Ge){S[d.idx[Ge]].decoded=!0;const yt=S[d.idx[Ge]].type;if(S[Ge].type==2)for(let Qe=0;Qe<V;++Qe){const dt=vt[Ge][Qe];for(let st=0;st<Y;++st)ct[st]=z.getUint16(dt+st*2*yt,!0);for(let st=0;st<Y;++st)z.setFloat32(dt+st*2*yt,$(ct[st]),!0)}}}function ze(d,v,S){let A,R=1;for(;R<64;)A=v[d.value],A==65280?R=64:A>>8==255?R+=A&255:(S[R]=A,R++),d.value++}function we(d,v){v[0]=$(d[0]),v[1]=$(d[1]),v[2]=$(d[5]),v[3]=$(d[6]),v[4]=$(d[14]),v[5]=$(d[15]),v[6]=$(d[27]),v[7]=$(d[28]),v[8]=$(d[2]),v[9]=$(d[4]),v[10]=$(d[7]),v[11]=$(d[13]),v[12]=$(d[16]),v[13]=$(d[26]),v[14]=$(d[29]),v[15]=$(d[42]),v[16]=$(d[3]),v[17]=$(d[8]),v[18]=$(d[12]),v[19]=$(d[17]),v[20]=$(d[25]),v[21]=$(d[30]),v[22]=$(d[41]),v[23]=$(d[43]),v[24]=$(d[9]),v[25]=$(d[11]),v[26]=$(d[18]),v[27]=$(d[24]),v[28]=$(d[31]),v[29]=$(d[40]),v[30]=$(d[44]),v[31]=$(d[53]),v[32]=$(d[10]),v[33]=$(d[19]),v[34]=$(d[23]),v[35]=$(d[32]),v[36]=$(d[39]),v[37]=$(d[45]),v[38]=$(d[52]),v[39]=$(d[54]),v[40]=$(d[20]),v[41]=$(d[22]),v[42]=$(d[33]),v[43]=$(d[38]),v[44]=$(d[46]),v[45]=$(d[51]),v[46]=$(d[55]),v[47]=$(d[60]),v[48]=$(d[21]),v[49]=$(d[34]),v[50]=$(d[37]),v[51]=$(d[47]),v[52]=$(d[50]),v[53]=$(d[56]),v[54]=$(d[59]),v[55]=$(d[61]),v[56]=$(d[35]),v[57]=$(d[36]),v[58]=$(d[48]),v[59]=$(d[49]),v[60]=$(d[57]),v[61]=$(d[58]),v[62]=$(d[62]),v[63]=$(d[63])}function Ye(d){const v=.5*Math.cos(.7853975),S=.5*Math.cos(3.14159/16),A=.5*Math.cos(3.14159/8),R=.5*Math.cos(3*3.14159/16),N=.5*Math.cos(5*3.14159/16),z=.5*Math.cos(3*3.14159/8),Y=.5*Math.cos(7*3.14159/16),V=new Array(4),K=new Array(4),q=new Array(4),ee=new Array(4);for(let ae=0;ae<8;++ae){const he=ae*8;V[0]=A*d[he+2],V[1]=z*d[he+2],V[2]=A*d[he+6],V[3]=z*d[he+6],K[0]=S*d[he+1]+R*d[he+3]+N*d[he+5]+Y*d[he+7],K[1]=R*d[he+1]-Y*d[he+3]-S*d[he+5]-N*d[he+7],K[2]=N*d[he+1]-S*d[he+3]+Y*d[he+5]+R*d[he+7],K[3]=Y*d[he+1]-N*d[he+3]+R*d[he+5]-S*d[he+7],q[0]=v*(d[he+0]+d[he+4]),q[3]=v*(d[he+0]-d[he+4]),q[1]=V[0]+V[3],q[2]=V[1]-V[2],ee[0]=q[0]+q[1],ee[1]=q[3]+q[2],ee[2]=q[3]-q[2],ee[3]=q[0]-q[1],d[he+0]=ee[0]+K[0],d[he+1]=ee[1]+K[1],d[he+2]=ee[2]+K[2],d[he+3]=ee[3]+K[3],d[he+4]=ee[3]-K[3],d[he+5]=ee[2]-K[2],d[he+6]=ee[1]-K[1],d[he+7]=ee[0]-K[0]}for(let ae=0;ae<8;++ae)V[0]=A*d[16+ae],V[1]=z*d[16+ae],V[2]=A*d[48+ae],V[3]=z*d[48+ae],K[0]=S*d[8+ae]+R*d[24+ae]+N*d[40+ae]+Y*d[56+ae],K[1]=R*d[8+ae]-Y*d[24+ae]-S*d[40+ae]-N*d[56+ae],K[2]=N*d[8+ae]-S*d[24+ae]+Y*d[40+ae]+R*d[56+ae],K[3]=Y*d[8+ae]-N*d[24+ae]+R*d[40+ae]-S*d[56+ae],q[0]=v*(d[ae]+d[32+ae]),q[3]=v*(d[ae]-d[32+ae]),q[1]=V[0]+V[3],q[2]=V[1]-V[2],ee[0]=q[0]+q[1],ee[1]=q[3]+q[2],ee[2]=q[3]-q[2],ee[3]=q[0]-q[1],d[0+ae]=ee[0]+K[0],d[8+ae]=ee[1]+K[1],d[16+ae]=ee[2]+K[2],d[24+ae]=ee[3]+K[3],d[32+ae]=ee[3]-K[3],d[40+ae]=ee[2]-K[2],d[48+ae]=ee[1]-K[1],d[56+ae]=ee[0]-K[0]}function Oe(d){for(let v=0;v<64;++v){const S=d[0][v],A=d[1][v],R=d[2][v];d[0][v]=S+1.5747*R,d[1][v]=S-.1873*A-.4682*R,d[2][v]=S+1.8556*A}}function C(d,v,S){for(let A=0;A<64;++A)v[S+A]=ki.toHalfFloat(T(d[A]))}function T(d){return d<=1?Math.sign(d)*Math.pow(Math.abs(d),2.2):Math.sign(d)*Math.pow(w,Math.abs(d)-1)}function X(d){return new DataView(d.array.buffer,d.offset.value,d.size)}function ie(d){const v=d.viewer.buffer.slice(d.offset.value,d.offset.value+d.size),S=new Uint8Array(Lt(v)),A=new Uint8Array(S.length);return mt(S),k(S,A),new DataView(A.buffer)}function re(d){const v=d.array.slice(d.offset.value,d.offset.value+d.size),S=_r(v),A=new Uint8Array(S.length);return mt(S),k(S,A),new DataView(A.buffer)}function ne(d){const v=d.viewer,S={value:d.offset.value},A=new Uint16Array(d.columns*d.lines*(d.inputChannels.length*d.type)),R=new Uint8Array(8192);let N=0;const z=new Array(d.inputChannels.length);for(let xe=0,_e=d.inputChannels.length;xe<_e;xe++)z[xe]={},z[xe].start=N,z[xe].end=z[xe].start,z[xe].nx=d.columns,z[xe].ny=d.lines,z[xe].size=d.type,N+=z[xe].nx*z[xe].ny*z[xe].size;const Y=Q(v,S),V=Q(v,S);if(V>=8192)throw new Error("Something is wrong with PIZ_COMPRESSION BITMAP_SIZE");if(Y<=V)for(let xe=0;xe<V-Y+1;xe++)R[xe+Y]=We(v,S);const K=new Uint16Array(65536),q=E(R,K),ee=Ne(v,S);rt(d.array,v,S,ee,A,N);for(let xe=0;xe<d.inputChannels.length;++xe){const _e=z[xe];for(let fe=0;fe<z[xe].size;++fe)Ue(A,_e.start+fe,_e.nx,_e.size,_e.ny,_e.nx*_e.size,q)}Ve(K,A,N);let ae=0;const he=new Uint8Array(A.buffer.byteLength);for(let xe=0;xe<d.lines;xe++)for(let _e=0;_e<d.inputChannels.length;_e++){const fe=z[_e],oe=fe.nx*fe.size,Je=new Uint8Array(A.buffer,fe.end*2,oe*2);he.set(Je,ae),ae+=oe*2,fe.end+=oe}return new DataView(he.buffer)}function De(d){const v=d.array.slice(d.offset.value,d.offset.value+d.size),S=_r(v),A=d.inputChannels.length*d.lines*d.columns*d.totalBytes,R=new ArrayBuffer(A),N=new DataView(R);let z=0,Y=0;const V=new Array(4);for(let K=0;K<d.lines;K++)for(let q=0;q<d.inputChannels.length;q++){let ee=0;switch(d.inputChannels[q].pixelType){case 1:V[0]=z,V[1]=V[0]+d.columns,z=V[1]+d.columns;for(let he=0;he<d.columns;++he){const xe=S[V[0]++]<<8|S[V[1]++];ee+=xe,N.setUint16(Y,ee,!0),Y+=2}break;case 2:V[0]=z,V[1]=V[0]+d.columns,V[2]=V[1]+d.columns,z=V[2]+d.columns;for(let he=0;he<d.columns;++he){const xe=S[V[0]++]<<24|S[V[1]++]<<16|S[V[2]++]<<8;ee+=xe,N.setUint32(Y,ee,!0),Y+=4}break}}return N}function Se(d){const v=d.viewer,S={value:d.offset.value},A=new Uint8Array(d.columns*d.lines*(d.inputChannels.length*d.type*2)),R={version:Be(v,S),unknownUncompressedSize:Be(v,S),unknownCompressedSize:Be(v,S),acCompressedSize:Be(v,S),dcCompressedSize:Be(v,S),rleCompressedSize:Be(v,S),rleUncompressedSize:Be(v,S),rleRawSize:Be(v,S),totalAcUncompressedCount:Be(v,S),totalDcUncompressedCount:Be(v,S),acCompression:Be(v,S)};if(R.version<2)throw new Error("EXRLoader.parse: "+Rn.compression+" version "+R.version+" is unsupported");const N=new Array;let z=Q(v,S)-2;for(;z>0;){const _e=Ae(v.buffer,S),fe=We(v,S),oe=fe>>2&3,Je=(fe>>4)-1,ke=new Int8Array([Je])[0],vt=We(v,S);N.push({name:_e,index:ke,type:vt,compression:oe}),z-=_e.length+3}const Y=Rn.channels,V=new Array(d.inputChannels.length);for(let _e=0;_e<d.inputChannels.length;++_e){const fe=V[_e]={},oe=Y[_e];fe.name=oe.name,fe.compression=0,fe.decoded=!1,fe.type=oe.pixelType,fe.pLinear=oe.pLinear,fe.width=d.columns,fe.height=d.lines}const K={idx:new Array(3)};for(let _e=0;_e<d.inputChannels.length;++_e){const fe=V[_e];for(let oe=0;oe<N.length;++oe){const Je=N[oe];fe.name==Je.name&&(fe.compression=Je.compression,Je.index>=0&&(K.idx[Je.index]=_e),fe.offset=_e)}}let q,ee,ae;if(R.acCompressedSize>0)switch(R.acCompression){case 0:q=new Uint16Array(R.totalAcUncompressedCount),rt(d.array,v,S,R.acCompressedSize,q,R.totalAcUncompressedCount);break;case 1:const _e=d.array.slice(S.value,S.value+R.totalAcUncompressedCount),fe=_r(_e);q=new Uint16Array(fe.buffer),S.value+=R.totalAcUncompressedCount;break}if(R.dcCompressedSize>0){const _e={array:d.array,offset:S,size:R.dcCompressedSize};ee=new Uint16Array(re(_e).buffer),S.value+=R.dcCompressedSize}if(R.rleRawSize>0){const _e=d.array.slice(S.value,S.value+R.rleCompressedSize),fe=_r(_e);ae=Lt(fe.buffer),S.value+=R.rleCompressedSize}let he=0;const xe=new Array(V.length);for(let _e=0;_e<xe.length;++_e)xe[_e]=new Array;for(let _e=0;_e<d.lines;++_e)for(let fe=0;fe<V.length;++fe)xe[fe].push(he),he+=V[fe].width*d.type*2;Te(K,xe,V,q,ee,A);for(let _e=0;_e<V.length;++_e){const fe=V[_e];if(!fe.decoded)switch(fe.compression){case 2:let oe=0,Je=0;for(let ke=0;ke<d.lines;++ke){let vt=xe[_e][oe];for(let ct=0;ct<fe.width;++ct){for(let Ge=0;Ge<2*fe.type;++Ge)A[vt++]=ae[Je+Ge*fe.width*fe.height];Je++}oe++}break;case 1:default:throw new Error("EXRLoader.parse: unsupported channel compression")}}return new DataView(A.buffer)}function Ae(d,v){const S=new Uint8Array(d);let A=0;for(;S[v.value+A]!=0;)A+=1;const R=new TextDecoder().decode(S.slice(v.value,v.value+A));return v.value=v.value+A+1,R}function it(d,v,S){const A=new TextDecoder().decode(new Uint8Array(d).slice(v.value,v.value+S));return v.value=v.value+S,A}function pe(d,v){const S=Ie(d,v),A=Ne(d,v);return[S,A]}function Le(d,v){const S=Ne(d,v),A=Ne(d,v);return[S,A]}function Ie(d,v){const S=d.getInt32(v.value,!0);return v.value=v.value+4,S}function Ne(d,v){const S=d.getUint32(v.value,!0);return v.value=v.value+4,S}function Ce(d,v){const S=d[v.value];return v.value=v.value+1,S}function We(d,v){const S=d.getUint8(v.value);return v.value=v.value+1,S}const Be=function(d,v){let S;return"getBigInt64"in DataView.prototype?S=Number(d.getBigInt64(v.value,!0)):S=d.getUint32(v.value+4,!0)+Number(d.getUint32(v.value,!0)<<32),v.value+=8,S};function Xe(d,v){const S=d.getFloat32(v.value,!0);return v.value+=4,S}function O(d,v){return ki.toHalfFloat(Xe(d,v))}function $(d){const v=(d&31744)>>10,S=d&1023;return(d>>15?-1:1)*(v?v===31?S?NaN:1/0:Math.pow(2,v-15)*(1+S/1024):6103515625e-14*(S/1024))}function Q(d,v){const S=d.getUint16(v.value,!0);return v.value+=2,S}function se(d,v){return $(Q(d,v))}function Ee(d,v,S,A){const R=S.value,N=[];for(;S.value<R+A-1;){const z=Ae(v,S),Y=Ie(d,S),V=We(d,S);S.value+=3;const K=Ie(d,S),q=Ie(d,S);N.push({name:z,pixelType:Y,pLinear:V,xSampling:K,ySampling:q})}return S.value+=1,N}function be(d,v){const S=Xe(d,v),A=Xe(d,v),R=Xe(d,v),N=Xe(d,v),z=Xe(d,v),Y=Xe(d,v),V=Xe(d,v),K=Xe(d,v);return{redX:S,redY:A,greenX:R,greenY:N,blueX:z,blueY:Y,whiteX:V,whiteY:K}}function qe(d,v){const S=["NO_COMPRESSION","RLE_COMPRESSION","ZIPS_COMPRESSION","ZIP_COMPRESSION","PIZ_COMPRESSION","PXR24_COMPRESSION","B44_COMPRESSION","B44A_COMPRESSION","DWAA_COMPRESSION","DWAB_COMPRESSION"],A=We(d,v);return S[A]}function St(d,v){const S=Ie(d,v),A=Ie(d,v),R=Ie(d,v),N=Ie(d,v);return{xMin:S,yMin:A,xMax:R,yMax:N}}function Ft(d,v){const S=["INCREASING_Y","DECREASING_Y","RANDOM_Y"],A=We(d,v);return S[A]}function lt(d,v){const S=["ENVMAP_LATLONG","ENVMAP_CUBE"],A=We(d,v);return S[A]}function jt(d,v){const S=["ONE_LEVEL","MIPMAP_LEVELS","RIPMAP_LEVELS"],A=["ROUND_DOWN","ROUND_UP"],R=Ne(d,v),N=Ne(d,v),z=We(d,v);return{xSize:R,ySize:N,levelMode:S[z&15],roundingMode:A[z>>4]}}function ln(d,v){const S=Xe(d,v),A=Xe(d,v);return[S,A]}function ks(d,v){const S=Xe(d,v),A=Xe(d,v),R=Xe(d,v);return[S,A,R]}function zs(d,v,S,A,R){if(A==="string"||A==="stringvector"||A==="iccProfile")return it(v,S,R);if(A==="chlist")return Ee(d,v,S,R);if(A==="chromaticities")return be(d,S);if(A==="compression")return qe(d,S);if(A==="box2i")return St(d,S);if(A==="envmap")return lt(d,S);if(A==="tiledesc")return jt(d,S);if(A==="lineOrder")return Ft(d,S);if(A==="float")return Xe(d,S);if(A==="v2f")return ln(d,S);if(A==="v3f")return ks(d,S);if(A==="int")return Ie(d,S);if(A==="rational")return pe(d,S);if(A==="timecode")return Le(d,S);if(A==="preview")return S.value+=R,"skipped";S.value+=R}function An(d,v){const S=Math.log2(d);return v=="ROUND_DOWN"?Math.floor(S):Math.ceil(S)}function as(d,v,S){let A=0;switch(d.levelMode){case"ONE_LEVEL":A=1;break;case"MIPMAP_LEVELS":A=An(Math.max(v,S),d.roundingMode)+1;break;case"RIPMAP_LEVELS":throw new Error("THREE.EXRLoader: RIPMAP_LEVELS tiles currently unsupported.")}return A}function cs(d,v,S,A){const R=new Array(d);for(let N=0;N<d;N++){const z=1<<N;let Y=v/z|0;A=="ROUND_UP"&&Y*z<v&&(Y+=1);const V=Math.max(Y,1);R[N]=(V+S-1)/S|0}return R}function Hs(){const d=this,v=d.offset,S={value:0};for(let A=0;A<d.tileCount;A++){const R=Ie(d.viewer,v),N=Ie(d.viewer,v);v.value+=8,d.size=Ne(d.viewer,v);const z=R*d.blockWidth,Y=N*d.blockHeight;d.columns=z+d.blockWidth>d.width?d.width-z:d.blockWidth,d.lines=Y+d.blockHeight>d.height?d.height-Y:d.blockHeight;const V=d.columns*d.totalBytes,q=d.size<d.lines*V?d.uncompress(d):X(d);v.value+=d.size;for(let ee=0;ee<d.lines;ee++){const ae=ee*d.columns*d.totalBytes;for(let he=0;he<d.inputChannels.length;he++){const xe=Rn.channels[he].name,_e=d.channelByteOffsets[xe]*d.columns,fe=d.decodeChannels[xe];if(fe===void 0)continue;S.value=ae+_e;const oe=(d.height-(1+Y+ee))*d.outLineWidth;for(let Je=0;Je<d.columns;Je++){const ke=oe+(Je+z)*d.outputChannels+fe;d.byteArray[ke]=d.getter(q,S)}}}}}function Mi(){const d=this,v=d.offset,S={value:0};for(let A=0;A<d.height/d.blockHeight;A++){const R=Ie(d.viewer,v)-Rn.dataWindow.yMin;d.size=Ne(d.viewer,v),d.lines=R+d.blockHeight>d.height?d.height-R:d.blockHeight;const N=d.columns*d.totalBytes,Y=d.size<d.lines*N?d.uncompress(d):X(d);v.value+=d.size;for(let V=0;V<d.blockHeight;V++){const K=A*d.blockHeight,q=V+d.scanOrder(K);if(q>=d.height)continue;const ee=V*N,ae=(d.height-1-q)*d.outLineWidth;for(let he=0;he<d.inputChannels.length;he++){const xe=Rn.channels[he].name,_e=d.channelByteOffsets[xe]*d.columns,fe=d.decodeChannels[xe];if(fe!==void 0){S.value=ee+_e;for(let oe=0;oe<d.columns;oe++){const Je=ae+oe*d.outputChannels+fe;d.byteArray[Je]=d.getter(Y,S)}}}}}}function Gs(d,v,S){const A={};if(d.getUint32(0,!0)!=20000630)throw new Error("THREE.EXRLoader: Provided file doesn't appear to be in OpenEXR format.");A.version=d.getUint8(4);const R=d.getUint8(5);A.spec={singleTile:!!(R&2),longName:!!(R&4),deepFormat:!!(R&8),multiPart:!!(R&16)},S.value=8;let N=!0;for(;N;){const z=Ae(v,S);if(z==0)N=!1;else{const Y=Ae(v,S),V=Ne(d,S),K=zs(d,v,S,Y,V);K===void 0?console.warn(`THREE.EXRLoader: Skipped unknown header attribute type '${Y}'.`):A[z]=K}}if((R&-7)!=0)throw console.error("THREE.EXRHeader:",A),new Error("THREE.EXRLoader: Provided file is currently unsupported.");return A}function Si(d,v,S,A,R){const N={size:0,viewer:v,array:S,offset:A,width:d.dataWindow.xMax-d.dataWindow.xMin+1,height:d.dataWindow.yMax-d.dataWindow.yMin+1,inputChannels:d.channels,channelByteOffsets:{},scanOrder:null,totalBytes:null,columns:null,lines:null,type:null,uncompress:null,getter:null,format:null,colorSpace:It};switch(d.compression){case"NO_COMPRESSION":N.blockHeight=1,N.uncompress=X;break;case"RLE_COMPRESSION":N.blockHeight=1,N.uncompress=ie;break;case"ZIPS_COMPRESSION":N.blockHeight=1,N.uncompress=re;break;case"ZIP_COMPRESSION":N.blockHeight=16,N.uncompress=re;break;case"PIZ_COMPRESSION":N.blockHeight=32,N.uncompress=ne;break;case"PXR24_COMPRESSION":N.blockHeight=16,N.uncompress=De;break;case"DWAA_COMPRESSION":N.blockHeight=32,N.uncompress=Se;break;case"DWAB_COMPRESSION":N.blockHeight=256,N.uncompress=Se;break;default:throw new Error("EXRLoader.parse: "+d.compression+" is unsupported")}const z={};for(const q of d.channels)switch(q.name){case"Y":case"R":case"G":case"B":case"A":z[q.name]=!0,N.type=q.pixelType}let Y=!1;if(z.R&&z.G&&z.B)Y=!z.A,N.outputChannels=4,N.decodeChannels={R:0,G:1,B:2,A:3};else if(z.Y)N.outputChannels=1,N.decodeChannels={Y:0};else throw new Error("EXRLoader.parse: file contains unsupported data channels.");if(N.type==1)switch(R){case Ht:N.getter=se;break;case nn:N.getter=Q;break}else if(N.type==2)switch(R){case Ht:N.getter=Xe;break;case nn:N.getter=O}else throw new Error("EXRLoader.parse: unsupported pixelType "+N.type+" for "+d.compression+".");N.columns=N.width;const V=N.width*N.height*N.outputChannels;switch(R){case Ht:N.byteArray=new Float32Array(V),Y&&N.byteArray.fill(1,0,V);break;case nn:N.byteArray=new Uint16Array(V),Y&&N.byteArray.fill(15360,0,V);break;default:console.error("THREE.EXRLoader: unsupported type: ",R);break}let K=0;for(const q of d.channels)N.decodeChannels[q.name]!==void 0&&(N.channelByteOffsets[q.name]=K),K+=q.pixelType*2;if(N.totalBytes=K,N.outLineWidth=N.width*N.outputChannels,d.lineOrder==="INCREASING_Y"?N.scanOrder=q=>q:N.scanOrder=q=>N.height-1-q,N.outputChannels==4?(N.format=sn,N.colorSpace=It):(N.format=Ir,N.colorSpace=vn),d.spec.singleTile){N.blockHeight=d.tiles.ySize,N.blockWidth=d.tiles.xSize;const q=as(d.tiles,N.width,N.height),ee=cs(q,N.width,d.tiles.xSize,d.tiles.roundingMode),ae=cs(q,N.height,d.tiles.ySize,d.tiles.roundingMode);N.tileCount=ee[0]*ae[0];for(let he=0;he<q;he++)for(let xe=0;xe<ae[he];xe++)for(let _e=0;_e<ee[he];_e++)Be(v,A);N.decode=Hs.bind(N)}else{N.blockWidth=N.width;const q=Math.ceil(N.height/N.blockHeight);for(let ee=0;ee<q;ee++)Be(v,A);N.decode=Mi.bind(N)}return N}const ls={value:0},hs=new DataView(e),Br=new Uint8Array(e),Rn=Gs(hs,e,ls),Xn=Si(Rn,hs,Br,ls,this.type);return Xn.decode(),{header:Rn,width:Xn.width,height:Xn.height,data:Xn.byteArray,format:Xn.format,colorSpace:Xn.colorSpace,type:this.type}}setDataType(e){return this.type=e,this}load(e,t,n,i){function r(o,a){o.colorSpace=a.colorSpace,o.minFilter=Ct,o.magFilter=Ct,o.generateMipmaps=!1,o.flipY=!1,t&&t(o,a)}return super.load(e,r,n,i)}}function ol(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new Ut;let l=0;for(let h=0;h<s.length;++h){const u=s[h];let f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(t){let h=0;const u=[];for(let f=0;f<s.length;++f){const p=s[f].index;for(let _=0;_<p.count;++_)u.push(p.getX(_)+h);h+=s[f].attributes.position.count}c.setIndex(u)}for(const h in r){const u=al(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const p=[];for(let x=0;x<o[h].length;++x)p.push(o[h][x][f]);const _=al(p);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(_)}}return c}function al(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){const h=s[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const o=new e(r),a=new bt(o,t,n);let c=0;for(let l=0;l<s.length;++l){const h=s[l];if(h.isInterleavedBufferAttribute){const u=c/t;for(let f=0,p=h.count;f<p;f++)for(let _=0;_<t;_++){const x=h.getComponent(f,_);a.setComponent(f+u,_,x)}}else o.set(h.array,c);c+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function cl(s,e){if(e===Wh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===aa||e===Il){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===aa)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class F0 extends ci{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new H0(t)}),this.register(function(t){return new G0(t)}),this.register(function(t){return new j0(t)}),this.register(function(t){return new J0(t)}),this.register(function(t){return new Q0(t)}),this.register(function(t){return new W0(t)}),this.register(function(t){return new X0(t)}),this.register(function(t){return new q0(t)}),this.register(function(t){return new K0(t)}),this.register(function(t){return new z0(t)}),this.register(function(t){return new Y0(t)}),this.register(function(t){return new V0(t)}),this.register(function(t){return new Z0(t)}),this.register(function(t){return new $0(t)}),this.register(function(t){return new B0(t)}),this.register(function(t){return new e_(t)}),this.register(function(t){return new t_(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=Rs.extractUrlBase(e);o=Rs.resolveURL(l,this.path)}else o=Rs.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Us(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===uh){try{o[et.KHR_BINARY_GLTF]=new n_(e)}catch(u){i&&i(u);return}r=JSON.parse(o[et.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new m_(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case et.KHR_MATERIALS_UNLIT:o[u]=new k0;break;case et.KHR_DRACO_MESH_COMPRESSION:o[u]=new i_(r,this.dracoLoader);break;case et.KHR_TEXTURE_TRANSFORM:o[u]=new s_;break;case et.KHR_MESH_QUANTIZATION:o[u]=new r_;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function O0(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class B0{constructor(e){this.parser=e,this.name=et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const h=new Fe(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],It);const u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new sh(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new o0(h),l.distance=u;break;case"spot":l=new ih(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Fn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class k0{constructor(){this.name=et.KHR_MATERIALS_UNLIT}getMaterialType(){return Et}extendParams(e,t,n){const i=[];e.color=new Fe(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],It),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Tt))}return Promise.all(i)}}class z0{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class H0{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new nt(a,a)}return Promise.all(r)}}class G0{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class V0{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class W0{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Fe(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],It)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Tt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class X0{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class q0{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Fe().setRGB(a[0],a[1],a[2],It),Promise.all(r)}}class K0{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class Y0{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new Fe().setRGB(a[0],a[1],a[2],It),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Tt)),Promise.all(r)}}class $0{constructor(e){this.parser=e,this.name=et.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class Z0{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Tn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class j0{constructor(e){this.parser=e,this.name=et.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class J0{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Q0{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class e_{constructor(e){this.name=et.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(p){return p.buffer}):o.ready.then(function(){const p=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(p),h,u,f,i.mode,i.filter),p})})}else return null}}class t_{constructor(e){this.name=et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==on.TRIANGLES&&l.mode!==on.TRIANGLE_STRIP&&l.mode!==on.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,p=[];for(const _ of u){const x=new Ke,g=new F,m=new ai,b=new F(1,1,1),M=new da(_.geometry,_.material,f);for(let y=0;y<f;y++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,y),c.SCALE&&b.fromBufferAttribute(c.SCALE,y),M.setMatrixAt(y,x.compose(g,m,b));for(const y in c)if(y==="_COLOR_0"){const U=c[y];M.instanceColor=new ua(U.array,U.itemSize,U.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&_.geometry.setAttribute(y,c[y]);xt.prototype.copy.call(M,_),this.parser.assignFinalMaterial(M),p.push(M)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}}const uh="glTF",vs=12,ll={JSON:1313821514,BIN:5130562};class n_{constructor(e){this.name=et.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,vs),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==uh)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-vs,r=new DataView(e,vs);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===ll.JSON){const l=new Uint8Array(e,vs+o,a);this.content=n.decode(l)}else if(c===ll.BIN){const l=vs+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class i_{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const h in o){const u=ma[h]||h.toLowerCase();a[u]=o[h]}for(const h in e.attributes){const u=ma[h]||h.toLowerCase();if(o[h]!==void 0){const f=n.accessors[e.attributes[h]],p=Xi[f.componentType];l[u]=p.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(p){for(const _ in p.attributes){const x=p.attributes[_],g=c[_];g!==void 0&&(x.normalized=g)}u(p)},a,l,It,f)})})}}class s_{constructor(){this.name=et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class r_{constructor(){this.name=et.KHR_MESH_QUANTIZATION}}class dh extends Os{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,f=u*u,p=f*u,_=e*l,x=_-l,g=-2*p+3*f,m=p-f,b=1-g,M=m-f+u;for(let y=0;y!==a;y++){const U=o[x+y+a],L=o[x+y+c]*h,P=o[_+y+a],I=o[_+y]*h;r[y]=b*U+M*L+g*P+m*I}return r}}const o_=new ai;class a_ extends dh{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return o_.fromArray(r).normalize().toArray(r),r}}const on={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Xi={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},hl={9728:Kt,9729:Ct,9984:Sl,9985:vr,9986:bs,9987:Mn},ul={33071:yn,33648:wr,10497:cn},Mo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ma={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Qn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},c_={CUBICSPLINE:void 0,LINEAR:Ds,STEP:Is},So={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function l_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new at({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Vn})),s.DefaultMaterial}function mi(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Fn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function h_(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){const u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){const u=e[l];if(n){const f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(f)}if(i){const f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(f)}if(r){const f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const h=l[0],u=l[1],f=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function u_(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function d_(s){let e;const t=s.extensions&&s.extensions[et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+bo(t.attributes):e=s.indices+":"+bo(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+bo(s.targets[n]);return e}function bo(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function ga(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function f_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const p_=new Ke;class m_{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new O0,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new nh(this.options.manager):this.textureLoader=new c0(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Us(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return mi(r,a,i),Fn(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[et.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(Rs.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=Mo[i.type],a=Xi[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new bt(l,o,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=Mo[i.type],l=Xi[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,_=i.normalized===!0;let x,g;if(p&&p!==u){const m=Math.floor(f/p),b="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count;let M=t.cache.get(b);M||(x=new l(a,m*p,i.count*p/h),M=new Fg(x,p/h),t.cache.add(b,M)),g=new Ca(M,c,f%p/h,_)}else a===null?x=new l(i.count*c):x=new l(a,f,i.count*c),g=new bt(x,c,_);if(i.sparse!==void 0){const m=Mo.SCALAR,b=Xi[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,U=new b(o[1],M,i.sparse.count*m),L=new l(o[2],y,i.sparse.count*c);a!==null&&(g=new bt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let P=0,I=U.length;P<I;P++){const w=U[P];if(g.setX(w,L[P*c]),c>=2&&g.setY(w,L[P*c+1]),c>=3&&g.setZ(w,L[P*c+2]),c>=4&&g.setW(w,L[P*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=_}return g})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const f=(r.samplers||{})[o.sampler]||{};return h.magFilter=hl[f.magFilter]||Ct,h.minFilter=hl[f.minFilter]||Mn,h.wrapS=ul[f.wrapS]||cn,h.wrapT=ul[f.wrapT]||cn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Kt&&h.minFilter!==Ct,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const o=i.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;const f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(u){return new Promise(function(f,p){let _=f;t.isImageBitmapLoader===!0&&(_=function(x){const g=new Pt(x);g.needsUpdate=!0,f(g)}),t.load(Rs.resolveURL(u,r.path),_,void 0,p)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),Fn(u,o),u.userData.mimeType=o.mimeType||f_(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[et.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[et.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[et.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Fr,Sn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Jl,Sn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return at}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[et.KHR_MATERIALS_UNLIT]){const u=i[et.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new Fe(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],It),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,Tt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=qt);const h=r.alphaMode||So.OPAQUE;if(h===So.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===So.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Et&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new nt(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Et&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Et){const u=r.emissiveFactor;a.emissive=new Fe().setRGB(u[0],u[1],u[2],It)}return r.emissiveTexture!==void 0&&o!==Et&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Tt)),Promise.all(l).then(function(){const u=new o(a);return r.name&&(u.name=r.name),Fn(u,r),t.associations.set(u,{materials:e}),r.extensions&&mi(i,u,r),u})}createUniqueName(e){const t=pt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return dl(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],h=d_(l),u=i[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[et.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=dl(new Ut,l,t),i[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const h=o[c].material===void 0?l_(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let p=0,_=h.length;p<_;p++){const x=h[p],g=o[p];let m;const b=l[p];if(g.mode===on.TRIANGLES||g.mode===on.TRIANGLE_STRIP||g.mode===on.TRIANGLE_FAN||g.mode===void 0)m=r.isSkinnedMesh===!0?new Bg(x,b):new Re(x,b),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===on.TRIANGLE_STRIP?m.geometry=cl(m.geometry,Il):g.mode===on.TRIANGLE_FAN&&(m.geometry=cl(m.geometry,aa));else if(g.mode===on.LINES)m=new Hg(x,b);else if(g.mode===on.LINE_STRIP)m=new Ia(x,b);else if(g.mode===on.LINE_LOOP)m=new Gg(x,b);else if(g.mode===on.POINTS)m=new Da(x,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&u_(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Fn(m,r),g.extensions&&mi(i,m,g),t.assignFinalMaterial(m),u.push(m)}for(let p=0,_=u.length;p<_;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return r.extensions&&mi(i,u[0],r),u[0];const f=new _t;r.extensions&&mi(i,f,r),t.associations.set(f,{meshes:e});for(let p=0,_=u.length;p<_;p++)f.add(u[p]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new zt(_u.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new wa(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Fn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){const u=o[l];if(u){a.push(u);const f=new Ke;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Pa(a,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){const p=i.channels[u],_=i.samplers[p.sampler],x=p.target,g=x.node,m=i.parameters!==void 0?i.parameters[_.input]:_.input,b=i.parameters!==void 0?i.parameters[_.output]:_.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",b)),l.push(_),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){const f=u[0],p=u[1],_=u[2],x=u[3],g=u[4],m=[];for(let b=0,M=f.length;b<M;b++){const y=f[b],U=p[b],L=_[b],P=x[b],I=g[b];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();const w=n._createAnimationTracks(y,U,L,P,I);if(w)for(let E=0;E<w.length;E++)m.push(w[E])}return new Zg(r,void 0,m)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(f,p_)});for(let p=0,_=u.length;p<_;p++)h.add(u[p]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new jl:l.length>1?h=new _t:l.length===1?h=l[0]:h=new xt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Fn(h,r),r.extensions&&mi(n,h,r),r.matrix!==void 0){const u=new Ke;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new _t;n.name&&(r.name=i.createUniqueName(n.name)),Fn(r,n),n.extensions&&mi(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);const l=h=>{const u=new Map;for(const[f,p]of i.associations)(f instanceof Sn||f instanceof Pt)&&u.set(f,p);return h.traverse(f=>{const p=i.associations.get(f);p!=null&&u.set(f,p)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,c=[];Qn[r.path]===Qn.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(Qn[r.path]){case Qn.weights:l=Qi;break;case Qn.rotation:l=es;break;case Qn.position:case Qn.scale:l=ts;break;default:switch(n.itemSize){case 1:l=Qi;break;case 2:case 3:default:l=ts;break}break}const h=i.interpolation!==void 0?c_[i.interpolation]:Ds,u=this._getArrayFromAccessor(n);for(let f=0,p=c.length;f<p;f++){const _=new l(c[f]+"."+Qn[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=ga(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof es?a_:dh;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function g_(s,e,t){const n=e.attributes,i=new ht;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new F(c[0],c[1],c[2]),new F(l[0],l[1],l[2])),a.normalized){const h=ga(Xi[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new F,c=new F;for(let l=0,h=r.length;l<h;l++){const u=r[l];if(u.POSITION!==void 0){const f=t.json.accessors[u.POSITION],p=f.min,_=f.max;if(p!==void 0&&_!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(_[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(_[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(_[2]))),f.normalized){const x=ga(Xi[f.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new En;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function dl(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(const o in n){const a=ma[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return tt.workingColorSpace!==It&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${tt.workingColorSpace}" not supported.`),Fn(s,e),g_(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?h_(s,e.targets,t):s})}const Eo=new WeakMap;class __ extends ci{constructor(e){super(e),this.decoderPath="",this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){return this.decoderPath=e,this}setDecoderConfig(e){return this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,i){const r=new Us(this.manager);r.setPath(this.path),r.setResponseType("arraybuffer"),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials),r.load(e,o=>{this.parse(o,t,i)},n,i)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,Tt,n).catch(n)}decodeDracoFile(e,t,n,i,r=It,o=()=>{}){const a={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:i||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:r};return this.decodeGeometry(e,a).then(t).catch(o)}decodeGeometry(e,t){const n=JSON.stringify(t);if(Eo.has(e)){const c=Eo.get(e);if(c.key===n)return c.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let i;const r=this.workerNextTaskID++,o=e.byteLength,a=this._getWorker(r,o).then(c=>(i=c,new Promise((l,h)=>{i._callbacks[r]={resolve:l,reject:h},i.postMessage({type:"decode",id:r,taskConfig:t,buffer:e},[e])}))).then(c=>this._createGeometry(c.geometry));return a.catch(()=>!0).then(()=>{i&&r&&this._releaseTask(i,r)}),Eo.set(e,{key:n,promise:a}),a}_createGeometry(e){const t=new Ut;e.index&&t.setIndex(new bt(e.index.array,1));for(let n=0;n<e.attributes.length;n++){const i=e.attributes[n],r=i.name,o=i.array,a=i.itemSize,c=new bt(o,a);r==="color"&&(this._assignVertexColorSpace(c,i.vertexColorSpace),c.normalized=!(o instanceof Float32Array)),t.setAttribute(r,c)}return t}_assignVertexColorSpace(e,t){if(t!==Tt)return;const n=new Fe;for(let i=0,r=e.count;i<r;i++)n.fromBufferAttribute(e,i),tt.toWorkingColorSpace(n,Tt),e.setXYZ(i,n.r,n.g,n.b)}_loadLibrary(e,t){const n=new Us(this.manager);return n.setPath(this.decoderPath),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((i,r)=>{n.load(e,i,void 0,r)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;const e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[];return e?t.push(this._loadLibrary("draco_decoder.js","text")):(t.push(this._loadLibrary("draco_wasm_wrapper.js","text")),t.push(this._loadLibrary("draco_decoder.wasm","arraybuffer"))),this.decoderPending=Promise.all(t).then(n=>{const i=n[0];e||(this.decoderConfig.wasmBinary=n[1]);const r=x_.toString(),o=["/* draco decoder */",i,"","/* worker */",r.substring(r.indexOf("{")+1,r.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([o]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){const i=new Worker(this.workerSourceURL);i._callbacks={},i._taskCosts={},i._taskLoad=0,i.postMessage({type:"init",decoderConfig:this.decoderConfig}),i.onmessage=function(r){const o=r.data;switch(o.type){case"decode":i._callbacks[o.id].resolve(o);break;case"error":i._callbacks[o.id].reject(o);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+o.type+'"')}},this.workerPool.push(i)}else this.workerPool.sort(function(i,r){return i._taskLoad>r._taskLoad?-1:1});const n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}}function x_(){let s,e;onmessage=function(o){const a=o.data;switch(a.type){case"init":s=a.decoderConfig,e=new Promise(function(h){s.onModuleLoaded=function(u){h({draco:u})},DracoDecoderModule(s)});break;case"decode":const c=a.buffer,l=a.taskConfig;e.then(h=>{const u=h.draco,f=new u.Decoder;try{const p=t(u,f,new Int8Array(c),l),_=p.attributes.map(x=>x.array.buffer);p.index&&_.push(p.index.array.buffer),self.postMessage({type:"decode",id:a.id,geometry:p},_)}catch(p){console.error(p),self.postMessage({type:"error",id:a.id,error:p.message})}finally{u.destroy(f)}});break}};function t(o,a,c,l){const h=l.attributeIDs,u=l.attributeTypes;let f,p;const _=a.GetEncodedGeometryType(c);if(_===o.TRIANGULAR_MESH)f=new o.Mesh,p=a.DecodeArrayToMesh(c,c.byteLength,f);else if(_===o.POINT_CLOUD)f=new o.PointCloud,p=a.DecodeArrayToPointCloud(c,c.byteLength,f);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!p.ok()||f.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+p.error_msg());const x={index:null,attributes:[]};for(const g in h){const m=self[u[g]];let b,M;if(l.useUniqueIDs)M=h[g],b=a.GetAttributeByUniqueId(f,M);else{if(M=a.GetAttributeId(f,o[h[g]]),M===-1)continue;b=a.GetAttribute(f,M)}const y=i(o,a,f,g,m,b);g==="color"&&(y.vertexColorSpace=l.vertexColorSpace),x.attributes.push(y)}return _===o.TRIANGULAR_MESH&&(x.index=n(o,a,f)),o.destroy(f),x}function n(o,a,c){const h=c.num_faces()*3,u=h*4,f=o._malloc(u);a.GetTrianglesUInt32Array(c,u,f);const p=new Uint32Array(o.HEAPF32.buffer,f,h).slice();return o._free(f),{array:p,itemSize:1}}function i(o,a,c,l,h,u){const f=u.num_components(),_=c.num_points()*f,x=_*h.BYTES_PER_ELEMENT,g=r(o,h),m=o._malloc(x);a.GetAttributeDataArrayForAllPoints(c,u,g,x,m);const b=new h(o.HEAPF32.buffer,m,_).slice();return o._free(m),{name:l,array:b,itemSize:f}}function r(o,a){switch(a){case Float32Array:return o.DT_FLOAT32;case Int8Array:return o.DT_INT8;case Int16Array:return o.DT_INT16;case Int32Array:return o.DT_INT32;case Uint8Array:return o.DT_UINT8;case Uint16Array:return o.DT_UINT16;case Uint32Array:return o.DT_UINT32}}}const v_=["/assets/real_racing_3_2016_alfa_romeo_giulietta_tcr.glb","/assets/2018_alfa_romeo_4c_type_960.glb","/assets/2016_alfa_romeo_4c_spider.glb","/assets/2021_alfa_romeo_giulia_gtam_centro_stile.glb"];class y_{constructor(e){this.renderer=e,this.pmremGenerator=new la(e),this.pmremGenerator.compileEquirectangularShader(),this.rgbeLoader=new v0,this.exrLoader=new U0,this.textureLoader=new nh,this.dracoLoader=new __,this.dracoLoader.setDecoderPath("/assets/draco/"),this.gltfLoader=new F0,this.gltfLoader.setDRACOLoader(this.dracoLoader),this.maxAnisotropy=Math.min(8,e.capabilities.getMaxAnisotropy()),this.assets={skyHdr:null,skyEnvMap:null,skyAltExr:null,skyAltEnvMap:null,cityGltf:null,truckGltf:null,trailerGltf:null,treesPackGltf:null,gasStationGltf:null,aiCarGltfs:[],roadTextures:null,grassTextures:null}}async loadAll(e=()=>{}){let t=0;const n=10,i=h=>{t+=1,e(Math.min(100,Math.round(t/n*100)),h)},r=await this._loadHDR("/assets/sky.hdr");r&&(this.assets.skyHdr=r.texture,this.assets.skyEnvMap=r.envMap),i("Đã nạp bầu trời HDRI");const o=await this._loadEXR("/assets/sky_alt.exr");o&&(this.assets.skyAltExr=o.texture,this.assets.skyAltEnvMap=o.envMap),i("Đã nạp bầu trời phụ EXR"),this.assets.cityGltf=await this._loadGLTF("/assets/city.glb"),i("Đã nạp khối thành phố 3D"),this.assets.truckGltf=await this._loadGLTF("/assets/truck.glb"),i("Đã nạp đầu kéo 3D"),this.assets.treesPackGltf=await this._loadGLTF("/assets/lodbillboard_summer_trees_pack.glb"),i("Đã nạp bộ cây xanh 3D"),this.assets.gasStationGltf=await this._loadGLTF("/assets/gas_station.glb"),i("Đã nạp trạm xăng 3D");const a=await Promise.all(v_.map(h=>this._loadGLTF(h)));this.assets.aiCarGltfs=a.filter(Boolean),i(`Đã nạp trước ${this.assets.aiCarGltfs.length}/4 mẫu xe giao thông AI`),this.assets.trailerGltf=await this._loadGLTF("/assets/trailer.glb"),i("Kiểm tra rơ-moóc 3D");const[c,l]=await Promise.all([this._loadPBRSet("/assets/textures/road",["png","jpg"]),this._loadPBRSet("/assets/textures/grass",["jpg","png"])]);return this.assets.roadTextures=c,this.assets.grassTextures=l,i("Đã nạp vật liệu PBR đường & cỏ"),i("Hoàn tất khởi tạo thế giới 3D!"),this.assets}async _loadHDR(e){try{const t=await this.rgbeLoader.loadAsync(e);t.mapping=Ls;const n=this.pmremGenerator.fromEquirectangular(t).texture;return{texture:t,envMap:n}}catch{return null}}async _loadEXR(e){try{const t=await this.exrLoader.loadAsync(e);t.mapping=Ls;const n=this.pmremGenerator.fromEquirectangular(t).texture;return{texture:t,envMap:n}}catch{return null}}async _loadGLTF(e){try{return await this.gltfLoader.loadAsync(e)}catch{return null}}async _loadPBRSet(e,t=["jpg","png"]){const n=async(c,l)=>{for(const h of t){const u=await this._tryLoadTexture(`${e}/${c}.${h}`,l);if(u)return u}return null},[i,r,o,a]=await Promise.all([n("color",!0),n("normal",!1),n("roughness",!1),n("ao",!1)]);return{map:i,normalMap:r,roughnessMap:o,aoMap:a}}async _tryLoadTexture(e,t=!1){try{const n=await this.textureLoader.loadAsync(e);return n.wrapS=cn,n.wrapT=cn,n.anisotropy=this.maxAnisotropy,n.colorSpace=t?Tt:vn,n.needsUpdate=!0,n}catch{return null}}dispose(){this.pmremGenerator.dispose(),this.dracoLoader.dispose()}}const ys={scale:.01,gridX:3,gridZ:3,anchorOffsetX:-243,anchorOffsetZ:-72},ei={minX:-760,maxX:760,minZ:-380,maxZ:380},ni=18,fl=4.5,wt={NW:{id:"NW",x:-558,z:-234,hasTrafficLight:!1},N:{id:"N",x:0,z:-234,hasTrafficLight:!0},NE:{id:"NE",x:558,z:-234,hasTrafficLight:!1},W:{id:"W",x:-558,z:0,hasTrafficLight:!1},C:{id:"C",x:0,z:0,hasTrafficLight:!0},E:{id:"E",x:558,z:0,hasTrafficLight:!1},SW:{id:"SW",x:-558,z:234,hasTrafficLight:!1},S:{id:"S",x:0,z:234,hasTrafficLight:!0},SE:{id:"SE",x:558,z:234,hasTrafficLight:!1},D_EURO:{id:"D_EURO",x:-110,z:0,hasTrafficLight:!1},D_NORDIC:{id:"D_NORDIC",x:-558,z:-130,hasTrafficLight:!1},D_PORT:{id:"D_PORT",x:150,z:234,hasTrafficLight:!1},D_ALPINE:{id:"D_ALPINE",x:150,z:-234,hasTrafficLight:!1},P_GAS:{id:"P_GAS",x:110,z:0,hasTrafficLight:!1},P_REST:{id:"P_REST",x:-160,z:234,hasTrafficLight:!1}},Gn=[{from:"NW",to:"N",speedLimit:80,zone:"Cao tốc Bắc",name:"Đại lộ Bắc"},{from:"N",to:"D_ALPINE",speedLimit:80,zone:"Khu Bắc Alpine",name:"Đại lộ Bắc"},{from:"D_ALPINE",to:"NE",speedLimit:80,zone:"Khu Bắc Alpine",name:"Đại lộ Bắc"},{from:"W",to:"D_EURO",speedLimit:50,zone:"Trung tâm",name:"Đại lộ Trung tâm"},{from:"D_EURO",to:"C",speedLimit:50,zone:"Trung tâm",name:"Đại lộ Trung tâm"},{from:"C",to:"P_GAS",speedLimit:50,zone:"Trung tâm",name:"Đại lộ Trung tâm"},{from:"P_GAS",to:"E",speedLimit:60,zone:"Phía Đông",name:"Đại lộ Đông"},{from:"SW",to:"P_REST",speedLimit:60,zone:"Khu Nam",name:"Đường Vành đai Nam"},{from:"P_REST",to:"S",speedLimit:60,zone:"Khu Nam",name:"Đường Vành đai Nam"},{from:"S",to:"D_PORT",speedLimit:60,zone:"Kho Cảng Nam",name:"Đường Vành đai Nam"},{from:"D_PORT",to:"SE",speedLimit:60,zone:"Kho Cảng Nam",name:"Đường Vành đai Nam"},{from:"NW",to:"D_NORDIC",speedLimit:70,zone:"KCN Tây",name:"Trục Tây"},{from:"D_NORDIC",to:"W",speedLimit:70,zone:"KCN Tây",name:"Trục Tây"},{from:"W",to:"SW",speedLimit:70,zone:"KCN Tây",name:"Trục Tây"},{from:"N",to:"C",speedLimit:50,zone:"Trung tâm",name:"Trục Bắc-Nam"},{from:"C",to:"S",speedLimit:50,zone:"Trung tâm",name:"Trục Bắc-Nam"},{from:"NE",to:"E",speedLimit:80,zone:"Cao tốc Đông",name:"Trục Đông"},{from:"E",to:"SE",speedLimit:80,zone:"Cao tốc Đông",name:"Trục Đông"}],ns=[{id:"eurologix",name:"Kho EuroLogix Trung Tâm",shortName:"EuroLogix",zone:"Trung tâm",accessNode:"D_EURO",yard:{minX:-145,maxX:-75,minZ:12,maxZ:56},bay:{x:-110,z:34,yaw:0}},{id:"nordic_timber",name:"KCN Gỗ & Thép Nordic",shortName:"KCN Nordic",zone:"KCN Tây",accessNode:"D_NORDIC",yard:{minX:-544,maxX:-506,minZ:-162,maxZ:-98},bay:{x:-524,z:-130,yaw:Math.PI/2}},{id:"baltic_port",name:"Trung Tâm Logistics Nam",shortName:"Kho Nam Baltic",zone:"Kho Cảng Nam",accessNode:"D_PORT",yard:{minX:112,maxX:188,minZ:248,maxZ:292},bay:{x:150,z:268,yaw:0}},{id:"alpine_fuel",name:"Kho Nhiên Liệu Bắc Alpine",shortName:"Kho Bắc Alpine",zone:"Khu Bắc Alpine",accessNode:"D_ALPINE",yard:{minX:112,maxX:188,minZ:-218,maxZ:-176},bay:{x:150,z:-198,yaw:0}}],Fs=[{id:"gas_station_central",type:"fuel",name:"Trạm Xăng EuroFuel Trung Tâm",icon:"⛽",x:110,z:32,yaw:0,radius:16,accessNode:"P_GAS",color:"#22c55e"},{id:"gas_station_north",type:"fuel",name:"Trạm Xăng Cao Tốc Bắc",icon:"⛽",x:-240,z:-202,yaw:Math.PI,radius:16,accessNode:"N",color:"#22c55e"},{id:"garage",type:"garage",name:"Gara Sửa Chữa & Độ Xe TruckTech",icon:"🔧",x:-200,z:28,radius:15,accessNode:"D_EURO",color:"#f59e0b"},{id:"rest_stop",type:"rest",name:"Trạm Dừng Nghỉ Cao Tốc",icon:"🛏️",x:-160,z:262,radius:15,accessNode:"P_REST",color:"#8b5cf6"}],fh=[{id:"cam1",x:-240,z:-222,axis:"x",limit:80},{id:"cam2",x:14,z:120,axis:"z",limit:50},{id:"cam3",x:544,z:120,axis:"z",limit:80}],On={x:-55,z:4.5,yaw:-Math.PI/2};function zn(){return 0}function pl(){return 0}function M_(s,e){let t=1/0,n={speedLimit:50,zone:"Nội đô",onRoad:!1};for(const i of Gn){const r=wt[i.from],o=wt[i.to],a=o.x-r.x,c=o.z-r.z,l=a*a+c*c;let h=((s-r.x)*a+(e-r.z)*c)/l;h=Math.max(0,Math.min(1,h));const u=r.x+h*a,f=r.z+h*c,p=Math.hypot(s-u,e-f);p<t&&(t=p,p<=ni*.9?n={speedLimit:i.speedLimit,zone:i.zone,onRoad:!0,seg:i}:n={speedLimit:40,zone:i.zone,onRoad:!1,seg:i})}return n}const xr="eurohaul_3d_save_v2",Ms={money:5e3,xp:0,level:1,completedJobs:0,totalDistanceKm:0,truckColor:"#1d4ed8",upgrades:{engine:1,gearbox:1,fuelTank:1,brakes:1},fuel:100,fatigue:0,truckDamage:0,posX:On.x,posZ:On.z,yaw:On.yaw};class S_{constructor(){this.data=this.load()}hasSave(){try{return localStorage.getItem(xr)!==null}catch{return!1}}load(){try{const e=localStorage.getItem(xr);if(!e)return structuredClone(Ms);const t=JSON.parse(e);return{...structuredClone(Ms),...t,upgrades:{...Ms.upgrades,...t.upgrades||{}}}}catch{return structuredClone(Ms)}}save(e=null){e&&(this.data.posX=Number(e.x.toFixed(2)),this.data.posZ=Number(e.z.toFixed(2)),this.data.yaw=Number(e.yaw.toFixed(4)));try{localStorage.setItem(xr,JSON.stringify(this.data))}catch{}}reset(){try{localStorage.removeItem(xr)}catch{}this.data=structuredClone(Ms),this.save()}getXpForNextLevel(e=this.data.level){return 500+(e-1)*350}addXp(e){this.data.xp+=Math.round(e);let t=!1;for(;this.data.xp>=this.getXpForNextLevel(this.data.level);)this.data.xp-=this.getXpForNextLevel(this.data.level),this.data.level+=1,t=!0;return this.save(),t}addMoney(e){this.data.money=Math.max(0,Math.round(this.data.money+e)),this.save()}}class b_{constructor(e){this.keys=new Set,this.listeners=new Map,this.isModalOpen=!1,this.isDragging=!1,this.lastMouseX=0,this.lastMouseY=0,this.orbitDeltaX=0,this.orbitDeltaY=0,this.wheelDelta=0,window.addEventListener("keydown",t=>this._onKeyDown(t)),window.addEventListener("keyup",t=>this._onKeyUp(t)),window.addEventListener("blur",()=>this.keys.clear()),e.addEventListener("mousedown",t=>{(t.button===0||t.button===2)&&(this.isDragging=!0,this.lastMouseX=t.clientX,this.lastMouseY=t.clientY)}),window.addEventListener("mousemove",t=>{!this.isDragging||this.isModalOpen||(this.orbitDeltaX+=t.clientX-this.lastMouseX,this.orbitDeltaY+=t.clientY-this.lastMouseY,this.lastMouseX=t.clientX,this.lastMouseY=t.clientY)}),window.addEventListener("mouseup",()=>{this.isDragging=!1}),e.addEventListener("wheel",t=>{this.isModalOpen||(this.wheelDelta+=Math.sign(t.deltaY))},{passive:!0}),e.addEventListener("contextmenu",t=>t.preventDefault())}onAction(e,t){this.listeners.has(e)||this.listeners.set(e,[]),this.listeners.get(e).push(t)}_emit(e,t){const n=this.listeners.get(e);if(n)for(const i of n)i(t)}_onKeyDown(e){const t=e.code;if(t==="Escape"){e.preventDefault(),this._emit("escape");return}if(this.isModalOpen)return;["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","F1","F7"].includes(t)&&e.preventDefault();const n=!this.keys.has(t);if(this.keys.add(t),!!n)switch(t){case"Space":this._emit("handbrake");break;case"KeyE":this._emit("engine");break;case"KeyT":this._emit("couple");break;case"Enter":this._emit("interact");break;case"BracketLeft":this._emit("signalLeft");break;case"BracketRight":this._emit("signalRight");break;case"KeyL":this._emit("lights");break;case"KeyH":this._emit("hornDown");break;case"KeyP":this._emit("wiper");break;case"KeyC":this._emit("cruise");break;case"KeyJ":this._emit("jobs");break;case"KeyM":this._emit("gearMode");break;case"KeyQ":this._emit("shiftDown");break;case"KeyR":this._emit("shiftUp");break;case"Digit1":this._emit("camera",1);break;case"Digit2":this._emit("camera",2);break;case"Digit3":this._emit("camera",3);break;case"Digit4":this._emit("camera",4);break;case"F1":this._emit("help");break;case"F7":this._emit("rescue");break}}_onKeyUp(e){const t=e.code;this.keys.delete(t),t==="KeyH"&&this._emit("hornUp")}get throttle(){return this.isModalOpen?0:this.keys.has("KeyW")||this.keys.has("ArrowUp")?1:0}get brake(){return this.isModalOpen?0:this.keys.has("KeyS")||this.keys.has("ArrowDown")?1:0}get steer(){if(this.isModalOpen)return 0;const e=this.keys.has("KeyA")||this.keys.has("ArrowLeft")?1:0,t=this.keys.has("KeyD")||this.keys.has("ArrowRight")?1:0;return e-t}get engineBrake(){return this.isModalOpen?!1:this.keys.has("KeyB")}get holdRefuel(){return this.isModalOpen?!1:this.keys.has("KeyF")}consumeOrbit(){const e={dx:this.orbitDeltaX,dy:this.orbitDeltaY,wheel:this.wheelDelta};return this.orbitDeltaX=0,this.orbitDeltaY=0,this.wheelDelta=0,e}}class E_{constructor(){this.ctx=null,this.initialized=!1,this.muted=!1,this.engineOsc1=null,this.engineOsc2=null,this.engineGain=null,this.engineFilter=null,this.hornOsc1=null,this.hornOsc2=null,this.hornGain=null,this.reverseBeepTimer=0,this.signalClickTimer=0}unlock(){if(this.initialized){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume();return}const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.engineOsc1=this.ctx.createOscillator(),this.engineOsc2=this.ctx.createOscillator(),this.engineFilter=this.ctx.createBiquadFilter(),this.engineGain=this.ctx.createGain(),this.engineOsc1.type="sawtooth",this.engineOsc2.type="triangle",this.engineOsc1.frequency.value=38,this.engineOsc2.frequency.value=76,this.engineFilter.type="lowpass",this.engineFilter.frequency.value=180,this.engineFilter.Q.value=2.2,this.engineGain.gain.value=0,this.engineOsc1.connect(this.engineFilter),this.engineOsc2.connect(this.engineFilter),this.engineFilter.connect(this.engineGain),this.engineGain.connect(this.ctx.destination),this.engineOsc1.start(),this.engineOsc2.start(),this.hornOsc1=this.ctx.createOscillator(),this.hornOsc2=this.ctx.createOscillator(),this.hornGain=this.ctx.createGain();const t=this.ctx.createBiquadFilter();t.type="lowpass",t.frequency.value=950,this.hornOsc1.type="sawtooth",this.hornOsc2.type="sawtooth",this.hornOsc1.frequency.value=185,this.hornOsc2.frequency.value=233,this.hornGain.gain.value=0,this.hornOsc1.connect(t),this.hornOsc2.connect(t),t.connect(this.hornGain),this.hornGain.connect(this.ctx.destination),this.hornOsc1.start(),this.hornOsc2.start(),this.initialized=!0}update(e,{engineOn:t,rpm:n,throttle:i,isReversing:r,blinkerOn:o}){if(!this.initialized||this.muted)return;const a=this.ctx.currentTime;if(t){const c=Math.max(0,Math.min(1,(n-550)/1850)),l=34+c*72;this.engineOsc1.frequency.setTargetAtTime(l,a,.05),this.engineOsc2.frequency.setTargetAtTime(l*2.01,a,.05),this.engineFilter.frequency.setTargetAtTime(140+c*420+i*140,a,.06),this.engineGain.gain.setTargetAtTime(.055+c*.065+i*.03,a,.08)}else this.engineGain.gain.setTargetAtTime(0,a,.12);t&&r?(this.reverseBeepTimer-=e,this.reverseBeepTimer<=0&&(this.reverseBeepTimer=.65,this._beep(1180,.16,.05,"square"))):this.reverseBeepTimer=.05,o?(this.signalClickTimer-=e,this.signalClickTimer<=0&&(this.signalClickTimer=.42,this._beep(760,.02,.035,"triangle"))):this.signalClickTimer=0}setHorn(e){if(!this.initialized||this.muted)return;const t=this.ctx.currentTime;this.hornGain.gain.setTargetAtTime(e?.12:0,t,.03)}playStarter(){if(this.unlock(),!this.initialized)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(60,e),t.frequency.linearRampToValueAtTime(115,e+.18),t.frequency.linearRampToValueAtTime(85,e+.35),t.frequency.linearRampToValueAtTime(140,e+.55),n.gain.setValueAtTime(.09,e),n.gain.exponentialRampToValueAtTime(.001,e+.6),t.connect(n),n.connect(this.ctx.destination),t.start(e),t.stop(e+.62)}playAirBrakeHiss(){if(!this.initialized||this.muted)return;const e=Math.floor(this.ctx.sampleRate*.28),t=this.ctx.createBuffer(1,e,this.ctx.sampleRate),n=t.getChannelData(0);for(let a=0;a<e;a++)n[a]=(Math.random()*2-1)*(1-a/e);const i=this.ctx.createBufferSource();i.buffer=t;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.value=2600,r.Q.value=1.1;const o=this.ctx.createGain();o.gain.setValueAtTime(.11,this.ctx.currentTime),o.gain.exponentialRampToValueAtTime(.001,this.ctx.currentTime+.28),i.connect(r),r.connect(o),o.connect(this.ctx.destination),i.start()}playCouplingClunk(){!this.initialized||this.muted||(this._beep(110,.14,.14,"triangle"),setTimeout(()=>this.playAirBrakeHiss(),120))}playCrash(e=.5){if(!this.initialized||this.muted)return;const t=Math.min(.22,.06+e*.16);this._beep(75,.22,t,"sawtooth")}playFine(){!this.initialized||this.muted||(this._beep(520,.12,.07,"square"),setTimeout(()=>this._beep(390,.18,.07,"square"),130))}playSuccess(){!this.initialized||this.muted||(this._beep(523,.12,.07,"triangle"),setTimeout(()=>this._beep(659,.12,.07,"triangle"),120),setTimeout(()=>this._beep(784,.24,.08,"triangle"),240))}_beep(e,t,n,i="sine"){if(!this.initialized||this.muted)return;const r=this.ctx.currentTime,o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type=i,o.frequency.setValueAtTime(e,r),a.gain.setValueAtTime(n,r),a.gain.exponentialRampToValueAtTime(.001,r+t),o.connect(a),a.connect(this.ctx.destination),o.start(r),o.stop(r+t+.02)}}class T_{constructor(e,t,n){this.camera=e,this.renderer=t,this.scene=n,this.mode=2,this.orbitYaw=0,this.orbitPitch=.26,this.orbitDist=15,this.currentPos=new F,this.currentLook=new F,this.initialized=!1,this.mirrorLeftCam=new zt(48,220/150,.2,320),this.mirrorRightCam=new zt(48,220/150,.2,320),this.mirrorLeftCanvas=document.getElementById("mirror-left-canvas"),this.mirrorRightCanvas=document.getElementById("mirror-right-canvas"),this.mirrorContainer=document.getElementById("cabin-mirrors"),this.mirrorTarget=new ri(220,150),this.mirrorPixels=new Uint8Array(33e3*4),this.mirrorFrameSkip=0}setMode(e,t=null){this.mode=e,this.mirrorContainer&&this.mirrorContainer.classList.toggle("hidden",e!==1),t&&t.setFirstPersonMode(e===1),e===2&&(this.orbitYaw=0,this.orbitPitch=.26)}getModeName(){return{1:"🎥 CAM 1 · CABIN",2:"🎥 CAM 2 · SAU XE",3:"🎥 CAM 3 · TRÊN CAO",4:"🎥 CAM 4 · KHỚP NỐI"}[this.mode]||"🎥 CAM"}update(e,t,n,i=null){var p;const r=n.consumeOrbit();this.mode===2&&((r.dx!==0||r.dy!==0)&&(this.orbitYaw-=r.dx*.0055,this.orbitPitch=Math.max(.08,Math.min(1.15,this.orbitPitch+r.dy*.0045))),r.wheel!==0&&(this.orbitDist=Math.max(8,Math.min(30,this.orbitDist+r.wheel*1.4))));const o=t.yaw,a=-Math.sin(o),c=-Math.cos(o),l=Math.cos(o),h=-Math.sin(o),u=new F,f=new F;if(this.mode===1){const _=((p=i==null?void 0:i.truckRig)==null?void 0:p.cam1LocalPos)||{x:-.55,y:2.7,z:-3.4};u.set(t.x+l*_.x-a*_.z,t.y+_.y,t.z+h*_.x-c*_.z),f.set(u.x+a*40,u.y-1.2+Math.sin(t.pitch)*40,u.z+c*40),this.camera.position.copy(u),this.camera.lookAt(f),this._renderMirrors(t,a,c,l,h,_);return}if(this.mode===2){const _=o+this.orbitYaw,x=t.trailer&&t.trailer.coupled?this.orbitDist+3.5:this.orbitDist,g=x*Math.cos(this.orbitPitch),m=2.8+x*Math.sin(this.orbitPitch),b=t.x+Math.sin(_)*g,M=t.z+Math.cos(_)*g;u.set(b,t.y+m,M),f.set(t.x+a*2.5,t.y+2.2,t.z+c*2.5)}else if(this.mode===3){let _=t.x,x=t.z;t.trailer&&t.trailer.coupled&&(_=(t.x+t.trailer.x)*.5,x=(t.z+t.trailer.z)*.5),u.set(_+Math.sin(o)*10,t.y+34,x+Math.cos(o)*10),f.set(_,t.y+1,x)}else{u.set(t.x-l*6.4+Math.sin(o)*3.8,t.y+2.1,t.z-h*6.4+Math.cos(o)*3.8);const _=t.getFifthWheelWorldPos();f.set(_.x,t.y+1.4,_.z)}if(!this.initialized)this.currentPos.copy(u),this.currentLook.copy(f),this.initialized=!0;else{const _=Math.min(1,e*8.5);this.currentPos.lerp(u,_),this.currentLook.lerp(f,_)}this.camera.position.copy(this.currentPos),this.camera.lookAt(this.currentLook)}_renderMirrors(e,t,n,i,r,o){this.mirrorFrameSkip=(this.mirrorFrameSkip+1)%3,this.mirrorFrameSkip===0&&(this._renderSingleMirror(this.mirrorLeftCam,this.mirrorLeftCanvas,e,t,n,i,r,-1.55,o.y),this._renderSingleMirror(this.mirrorRightCam,this.mirrorRightCanvas,e,t,n,i,r,1.55,o.y))}_renderSingleMirror(e,t,n,i,r,o,a,c,l){if(!t)return;const h=-i,u=-r;e.position.set(n.x+o*c+i*2.4,n.y+l,n.z+a*c+r*2.4),e.lookAt(e.position.x+h*28+o*(c*.42),e.position.y-1.1,e.position.z+u*28+a*(c*.42));const f=this.renderer.getRenderTarget();this.renderer.setRenderTarget(this.mirrorTarget),this.renderer.render(this.scene,e),this.renderer.readRenderTargetPixels(this.mirrorTarget,0,0,220,150,this.mirrorPixels),this.renderer.setRenderTarget(f);const p=t.getContext("2d"),_=p.createImageData(220,150),x=880;for(let g=0;g<150;g++){const m=(149-g)*x,b=g*x;_.data.set(this.mirrorPixels.subarray(m,m+x),b)}p.putImageData(_,0,0)}}class w_{constructor(){this.staticBoxes=[]}addBox(e,t,n,i,r="building"){this.staticBoxes.push({minX:e-n/2,maxX:e+n/2,minZ:t-i/2,maxZ:t+i/2,tag:r})}resolveCircle(e,t,n){let i=0,r=0,o=!1,a=null;e-n<ei.minX?(i+=ei.minX-(e-n),o=!0,a="boundary"):e+n>ei.maxX&&(i+=ei.maxX-(e+n),o=!0,a="boundary"),t-n<ei.minZ?(r+=ei.minZ-(t-n),o=!0,a="boundary"):t+n>ei.maxZ&&(r+=ei.maxZ-(t+n),o=!0,a="boundary");const c=e+i,l=t+r;for(const h of this.staticBoxes){const u=Math.max(h.minX,Math.min(c,h.maxX)),f=Math.max(h.minZ,Math.min(l,h.maxZ)),p=c-u,_=l-f,x=p*p+_*_;if(x<n*n){o=!0,a=h.tag;const g=Math.sqrt(x);if(g>1e-4){const m=n-g;i+=p/g*m,r+=_/g*m}else r+=n}}return{hit:o,pushX:i,pushZ:r,tag:a}}}function Ss(s){for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;return s}class A_{constructor(e){this.collisionWorld=e,this.wheelbase=3.85,this.hitchOffset=1.7,this.maxSteerAngle=.64,this.kingpinLocalZ=-4.6,this.axleLocalZ=4.15,this.trailerLength=this.axleLocalZ-this.kingpinLocalZ,this.maxArticulation=1.38,this.x=0,this.y=0,this.z=0,this.yaw=0,this.pitch=0,this.speed=0,this.steerAngle=0,this.wheelSpin=0,this.trailer=null}setTractorPose(e,t,n){this.x=e,this.z=t,this.yaw=n,this.y=zn(),this.speed=0,this.steerAngle=0}spawnTrailer(e,t,n,i=12e3){this.trailer={x:e,y:zn(),z:t,yaw:n,pitch:0,coupled:!1,cargoMassKg:i,wheelSpin:0}}clearTrailer(){this.trailer=null}getFifthWheelWorldPos(){const e=Math.sin(this.yaw),t=Math.cos(this.yaw);return{x:this.x+e*this.hitchOffset,z:this.z+t*this.hitchOffset}}getTrailerKingpinWorldPos(){if(!this.trailer)return null;const e=-Math.sin(this.trailer.yaw),t=-Math.cos(this.trailer.yaw);return{x:this.trailer.x+e*Math.abs(this.kingpinLocalZ),z:this.trailer.z+t*Math.abs(this.kingpinLocalZ)}}canCouple(){if(!this.trailer||this.trailer.coupled)return{ok:!1,dist:1/0,angleDiff:Math.PI};const e=this.getFifthWheelWorldPos(),t=this.getTrailerKingpinWorldPos(),n=Math.hypot(e.x-t.x,e.z-t.z),i=Math.abs(Ss(this.yaw-this.trailer.yaw));return{ok:n<2.6&&i<.72&&Math.abs(this.speed)<3,dist:n,angleDiff:i}}couple(){return this.trailer?(this.trailer.coupled=!0,this._snapTrailerToFifthWheel(),!0):!1}uncouple(){return this.trailer?(this.trailer.coupled=!1,!0):!1}_snapTrailerToFifthWheel(){if(!this.trailer)return;const e=this.getFifthWheelWorldPos(),t=-Math.sin(this.trailer.yaw),n=-Math.cos(this.trailer.yaw);this.trailer.x=e.x-t*Math.abs(this.kingpinLocalZ),this.trailer.z=e.z-n*Math.abs(this.kingpinLocalZ),this.trailer.y=zn(this.trailer.x,this.trailer.z)}step(e,t,n,i,r=1){const{throttle:o,brake:a,steerInput:c,handbrake:l,engineBrake:h,engineOn:u,gearRatio:f,maxSpeedMs:p}=t,_=8200,x=this.trailer&&this.trailer.coupled?6800+this.trailer.cargoMassKg:0,g=_+x,m=Math.abs(this.speed)*3.6,b=Math.max(.32,1-m/145),M=c*this.maxSteerAngle*b,y=c!==0?2.6:3.8;this.steerAngle+=(M-this.steerAngle)*Math.min(1,y*e);let U=0;if(u&&f!==0&&o>0){const ye=n.engineForce,me=Math.min(1,Math.abs(this.speed)/Math.max(4,p)),ve=Math.max(.28,1-.55*me);U=Math.sign(f)*o*ye*ve*Math.min(1.6,Math.abs(f))}const L=pl(this.x,this.z,this.yaw),P=-g*9.81*L,I=-.5*1.225*6.8*this.speed*Math.abs(this.speed),w=-Math.sign(this.speed)*g*.0085*9.81;let E=0;l&&(E+=n.brakeForce*1.25),a>0&&(E+=a*n.brakeForce),h&&Math.abs(this.speed)>1.5&&(E+=28e3),E*=r;const D=(U+P+I+(Math.abs(this.speed)>.05?w:0))/g;let B=this.speed+D*e;if(E>0){const ye=E/g*e;Math.abs(B)<=ye?B=0:B-=Math.sign(B)*ye}f>0&&B>p&&(B=p),f<0&&B<-9.5&&(B=-9.5),(l||a>.2)&&Math.abs(B)<.12&&Math.abs(o)<.05&&(B=0),this.speed=B;const H=this.x,G=this.z,j=this.yaw,W=this.speed/this.wheelbase*Math.tan(this.steerAngle);this.yaw=Ss(this.yaw+W*e);const te=-Math.sin(this.yaw),Z=-Math.cos(this.yaw);if(this.x+=te*this.speed*e,this.z+=Z*this.speed*e,this.y=zn(this.x,this.z),this.pitch=Math.atan(L),this.wheelSpin+=this.speed*e/.52,this.trailer&&this.trailer.coupled){const ye=H+Math.sin(j)*this.hitchOffset,me=G+Math.cos(j)*this.hitchOffset,ve=this.getFifthWheelWorldPos(),J=(ve.x-ye)/Math.max(e,1e-4),le=(ve.z-me)/Math.max(e,1e-4),de=Math.cos(this.trailer.yaw),ge=-Math.sin(this.trailer.yaw),Ue=-(J*de+le*ge)/this.trailerLength;this.trailer.yaw=Ss(this.trailer.yaw+Ue*e);let He=Ss(this.trailer.yaw-this.yaw);if(Math.abs(He)>this.maxArticulation){const Ve=Math.sign(He)*this.maxArticulation;this.trailer.yaw=Ss(this.yaw+Ve),this.speed*=.85}this._snapTrailerToFifthWheel();const rt=pl(this.trailer.x,this.trailer.z,this.trailer.yaw);this.trailer.pitch=Math.atan(rt),this.trailer.wheelSpin+=this.speed*e/.5}let ce=null;const ue=this._resolveTractorCollisions(i);if(ue&&(ce=ue),this.trailer&&this.trailer.coupled){const ye=this._resolveTrailerCollisions(i);ye&&(!ce||ye.impactSpeed>ce.impactSpeed)&&(ce=ye)}return ce}_resolveTractorCollisions(e){const t=-Math.sin(this.yaw),n=-Math.cos(this.yaw),i=[-1.7,1.4];let r=0,o=null;for(const a of i){const c=this.x+t*a,l=this.z+n*a,h=this.collisionWorld.resolveCircle(c,l,1.45);if(h.hit&&(this.x+=h.pushX,this.z+=h.pushZ,r=Math.max(r,Math.abs(this.speed)),o=h.tag,this.speed*=-.22),e)for(const u of e){const f=c-u.x,p=l-u.z,_=1.45+u.radius,x=f*f+p*p;if(x<_*_&&x>1e-4){const g=Math.sqrt(x),m=_-g;this.x+=f/g*m*.7,this.z+=p/g*m*.7,r=Math.max(r,Math.abs(this.speed-u.speed*.4)),o="traffic",this.speed*=-.2,u.notifyCollision()}}}return o?(this.trailer&&this.trailer.coupled&&this._snapTrailerToFifthWheel(),{impactSpeed:r,tag:o}):null}_resolveTrailerCollisions(e){const t=-Math.sin(this.trailer.yaw),n=-Math.cos(this.trailer.yaw),i=[-3.6,0,3.8];let r=0,o=null;for(const a of i){const c=this.trailer.x+t*a,l=this.trailer.z+n*a,h=this.collisionWorld.resolveCircle(c,l,1.38);if(h.hit&&(this.x+=h.pushX*.65,this.z+=h.pushZ*.65,this._snapTrailerToFifthWheel(),r=Math.max(r,Math.abs(this.speed)),o=h.tag,this.speed*=-.15),e)for(const u of e){const f=c-u.x,p=l-u.z,_=1.38+u.radius,x=f*f+p*p;x<_*_&&x>1e-4&&(r=Math.max(r,Math.abs(this.speed)),o="traffic",u.notifyCollision())}}return o?{impactSpeed:r,tag:o}:null}}class R_{constructor(e,t={}){this.scene=e,this.timeHours=10,this.timeScale=.05,this.weather="sunny",this.skies=[],t.skyHdr&&t.skyEnvMap&&this.skies.push({name:"HDRI Day",bg:t.skyHdr,env:t.skyEnvMap}),t.skyAltExr&&t.skyAltEnvMap&&this.skies.push({name:"Citrus PureSky",bg:t.skyAltExr,env:t.skyAltEnvMap}),this.activeSkyIdx=0,this.fallbackSkyColor=new Fe("#8ecae6"),this.fogColor=new Fe("#c7e1f3"),this.scene.fog=new Ra(this.fogColor,175,560),this._applyActiveSky(),this.hemiLight=new i0(14412542,5078031,.45),this.scene.add(this.hemiLight),this.sunLight=new sh(16775920,2.2),this.sunLight.position.set(120,180,90),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.width=2048,this.sunLight.shadow.mapSize.height=2048,this.sunLight.shadow.camera.near=15,this.sunLight.shadow.camera.far=520;const n=140;this.sunLight.shadow.camera.left=-n,this.sunLight.shadow.camera.right=n,this.sunLight.shadow.camera.top=n,this.sunLight.shadow.camera.bottom=-n,this.sunLight.shadow.bias=-45e-5,this.sunLight.shadow.normalBias=.03,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this._createRainParticles()}_applyActiveSky(){if(this.skies.length>0){const e=this.skies[this.activeSkyIdx];this.scene.background=e.bg,this.scene.environment=e.env,this.scene.backgroundBlurriness=.02,this.scene.backgroundIntensity=1,this.scene.environmentIntensity=.95}else this.scene.background=this.fallbackSkyColor}toggleSkyPreset(){return this.skies.length<2?null:(this.activeSkyIdx=(this.activeSkyIdx+1)%this.skies.length,this._applyActiveSky(),this.skies[this.activeSkyIdx].name)}_createRainParticles(){const t=new Float32Array(2850);for(let r=0;r<950;r++)t[r*3]=(Math.random()-.5)*95,t[r*3+1]=Math.random()*40,t[r*3+2]=(Math.random()-.5)*95;const n=new Ut;n.setAttribute("position",new bt(t,3));const i=new Fr({color:14412542,size:.32,transparent:!0,opacity:.65});this.rainPoints=new Da(n,i),this.rainPoints.visible=!1,this.scene.add(this.rainPoints)}cycleWeatherOrTime(){this.weather==="sunny"&&!this.isNight()&&this.timeHours<17?this.weather="rain":this.weather==="rain"?this.weather="fog":this.weather==="fog"?(this.weather="sunny",this.timeHours=18.2):this.timeHours>=17&&this.timeHours<20?this.timeHours=22:(this.weather="sunny",this.timeHours=10,this.skies.length>1&&this.toggleSkyPreset())}advanceHours(e){this.timeHours=(this.timeHours+e)%24}isNight(){return this.timeHours>=19.5||this.timeHours<5.5}getGripMultiplier(){return this.weather==="rain"?.72:this.weather==="fog"?.9:1}getFormattedTime(){const e=Math.floor(this.timeHours)%24,t=Math.floor(this.timeHours%1*60);return`${String(e).padStart(2,"0")}:${String(t).padStart(2,"0")}`}getWeatherLabel(){return this.weather==="rain"?"🌧️ Mưa":this.weather==="fog"?"🌫️ Sương mù":this.isNight()?"🌙 Đêm":this.timeHours>=17&&this.timeHours<19.5?"🌅 Hoàng hôn":"☀️ Nắng PBR"}update(e,t,n){this.timeHours=(this.timeHours+e*this.timeScale)%24;const i=(this.timeHours-6)/12*Math.PI,r=Math.sin(i),o=Math.max(0,Math.min(1,(r+.14)/.82)),a=Math.max(0,1-Math.abs(r-.12)*4.5),c=this.weather==="rain"?.52:this.weather==="fog"?.65:1;if(this.skies.length>0){const m=(.08+o*.96)*c;this.scene.backgroundIntensity=m,this.scene.environmentIntensity=(.15+o*.85)*c,this.scene.backgroundBlurriness=this.weather==="fog"?.35:this.weather==="rain"?.14:.02}const l=new Fe("#0c172a"),h=new Fe("#fdba74"),u=new Fe("#cfe7f5"),f=new Fe("#64748b"),p=new Fe("#cbd5e1");this.fogColor.copy(l).lerp(u,o),this.fogColor.lerp(h,a*.5),this.weather==="rain"&&this.fogColor.lerp(f,.58),this.weather==="fog"&&this.fogColor.lerp(p,.72),this.scene.fog.color.copy(this.fogColor),this.skies.length===0&&this.fallbackSkyColor.copy(this.fogColor),this.weather==="fog"?(this.scene.fog.near=24,this.scene.fog.far=155):this.weather==="rain"?(this.scene.fog.near=60,this.scene.fog.far=270):(this.scene.fog.near=190,this.scene.fog.far=590);const _=t+Math.cos(i)*145,x=Math.max(38,Math.sin(i)*185),g=n+85;if(this.sunLight.position.set(_,x,g),this.sunLight.target.position.set(t,0,n),this.sunLight.target.updateMatrixWorld(),this.sunLight.color.setHex(16775920).lerp(new Fe(16752222),a*.65),this.sunLight.intensity=(.18+o*2.15)*c,this.hemiLight.intensity=(.16+o*.42)*c,this.rainPoints.visible=this.weather==="rain",this.rainPoints.visible){this.rainPoints.position.set(t,0,n);const m=this.rainPoints.geometry.attributes.position,b=m.array;for(let M=0;M<b.length;M+=3)b[M+1]-=35*e,b[M+1]<0&&(b[M+1]=38);m.needsUpdate=!0}}}class C_{constructor(e,t=null,n=[]){this.scene=e,this.excludedBoxes=n,this.treeTransforms=this._generateTreeTransforms(),this.grassTransforms=this._generateGrassTransforms(),t&&t.scene&&this._buildInstancedTreesFromPack(t),this._buildInstancedGrass()}_isBlocked(e,t,n=11){if(e<-760||e>760||t<-375||t>375)return!0;for(const i of Gn){const r=wt[i.from],o=wt[i.to],a=o.x-r.x,c=o.z-r.z,l=a*a+c*c,h=Math.max(0,Math.min(1,((e-r.x)*a+(t-r.z)*c)/l)),u=r.x+h*a,f=r.z+h*c;if(Math.hypot(e-u,t-f)<ni*.5+n)return!0}for(const i of ns)if(e>i.yard.minX-8&&e<i.yard.maxX+8&&t>i.yard.minZ-8&&t<i.yard.maxZ+8)return!0;for(const i of Fs)if(Math.abs(e-i.x)<34&&Math.abs(t-i.z)<34)return!0;for(const i of this.excludedBoxes)if(e>i.minX-4.5&&e<i.maxX+4.5&&t>i.minZ-4.5&&t<i.maxZ+4.5)return!0;return!1}_seededRand(e){let t=e%2147483647;return t<=0&&(t+=2147483646),()=>(t=t*16807%2147483647,(t-1)/2147483646)}_generateTreeTransforms(){const e=this._seededRand(42077),t=[];for(const n of Gn){const i=wt[n.from],r=wt[n.to],o=r.x-i.x,a=r.z-i.z,c=Math.hypot(o,a),l=o/c,h=a/c,u=-h,f=l,p=Math.floor(c/14);for(let _=0;_<=p;_++){const x=_/Math.max(1,p)*c+(e()-.5)*5;for(const g of[-1,1]){const m=ni*.5+4.5+e()*9.5,b=i.x+l*x+u*g*m,M=i.z+h*x+f*g*m;this._isBlocked(b,M,3.2)||t.push({x:b,y:zn(),z:M,rotY:e()*Math.PI*2,heightM:6.2+e()*5.8,variantSeed:e()})}}}for(let n=0;n<240;n++){const i=(e()-.5)*1440,r=(e()-.5)*700;this._isBlocked(i,r,6)||t.push({x:i,y:zn(),z:r,rotY:e()*Math.PI*2,heightM:6.5+e()*5.5,variantSeed:e()})}return t}_generateGrassTransforms(){const e=this._seededRand(99123),t=[];for(const n of Gn){const i=wt[n.from],r=wt[n.to],o=r.x-i.x,a=r.z-i.z,c=Math.hypot(o,a),l=o/c,h=a/c,u=-h,f=l,p=Math.floor(c/5);for(let _=0;_<p;_++){const x=e()*c;for(const g of[-1,1]){const m=ni*.5+1.5+e()*6.5,b=i.x+l*x+u*g*m,M=i.z+h*x+f*g*m;this._isBlocked(b,M,.9)||t.push({x:b,y:zn(),z:M,rotY:e()*Math.PI*2,scale:.65+e()*.65})}}}return t}_extractTreeVariants(e){const t=e.scene.clone(!0);t.updateMatrixWorld(!0);const n=[];return t.traverse(i=>{if(!i.isMesh||!i.geometry)return;const r=i.geometry.clone();r.applyMatrix4(i.matrixWorld),r.computeBoundingBox();const o=r.boundingBox,a=new F,c=new F;if(o.getSize(a),o.getCenter(c),a.y<.001)return;r.translate(-c.x,-o.min.y,-c.z);const l=1/a.y;r.scale(l,l,l),r.computeBoundingBox();const u=(Array.isArray(i.material)?i.material[0]:i.material).clone();u.side=qt,u.map&&(u.alphaTest=.42,u.transparent=!1),"envMapIntensity"in u&&(u.envMapIntensity=.9),u.needsUpdate=!0,n.push({name:i.name,geometry:r,material:u})}),n}_buildInstancedTreesFromPack(e){const t=this._extractTreeVariants(e);if(t.length===0||this.treeTransforms.length===0)return;const n=t.map(()=>[]);for(const r of this.treeTransforms){const o=Math.min(t.length-1,Math.floor(r.variantSeed*t.length));n[o].push(r)}const i=new xt;for(let r=0;r<t.length;r++){const o=n[r];if(o.length===0)continue;const{geometry:a,material:c}=t[r],l=new da(a,c,o.length);l.castShadow=!0,l.receiveShadow=!0;for(let h=0;h<o.length;h++){const u=o[h];i.position.set(u.x,u.y,u.z),i.rotation.set(0,u.rotY,0),i.scale.setScalar(u.heightM),i.updateMatrix(),l.setMatrixAt(h,i.matrix)}l.instanceMatrix.needsUpdate=!0,this.scene.add(l)}}_buildInstancedGrass(){const e=this.grassTransforms.length;if(e===0)return;const t=new Float32Array([-.45,0,0,.45,0,0,0,.72,.08,-.22,0,-.38,.22,0,.38,-.06,.66,0,-.22,0,.38,.22,0,-.38,.05,.58,-.05]),n=new Ut;n.setAttribute("position",new bt(t,3)),n.computeVertexNormals();const i=new at({color:5078031,roughness:.88,metalness:0,side:qt}),r=new da(n,i,e);r.receiveShadow=!0;const o=new xt,a=new Fe;for(let c=0;c<e;c++){const l=this.grassTransforms[c];o.position.set(l.x,l.y-.02,l.z),o.rotation.set(0,l.rotY,0),o.scale.set(l.scale,l.scale*(.85+c%5*.1),l.scale),o.updateMatrix(),r.setMatrixAt(c,o.matrix);const h=.78+c*53%100/280;a.setRGB(h*.95,h*1.05,h*.85),r.setColorAt(c,a)}r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),this.scene.add(r)}}class L_{constructor(e,t,n={}){this.scene=e,this.collisionWorld=t,this.assets=n,this.trafficLights=[],this.poiRings=[],this.roadMaterials=[],this.parkingZoneGroup=null,this.parkingZoneMat=null,this.pickupBeacon=null,this._buildBaseGround(),this.assets.cityGltf&&this.assets.cityGltf.scene?(this._buildTiledCityFromGLB(this.assets.cityGltf),this._buildAvenueMarkings()):this._buildFallbackRoads(),this._buildDepotBays(),this._buildUtilityPOIs(),this._buildTrafficLights(),this._buildSpeedCameras(),this._buildJobMarkers(),this.foliage=new C_(this.scene,this.assets.treesPackGltf,this.collisionWorld.staticBoxes)}_buildBaseGround(){const e=new $t(3200,3200);e.rotateX(-Math.PI/2);const t=this.assets.grassTextures||{},n=o=>{if(!o)return null;const a=o.clone();return a.wrapS=cn,a.wrapT=cn,a.repeat.set(140,140),a.needsUpdate=!0,a},i=new at({color:t.map?10731156:5601862,map:n(t.map),normalMap:n(t.normalMap),roughnessMap:n(t.roughnessMap),roughness:.94,metalness:0}),r=new Re(e,i);r.position.y=-.26,r.receiveShadow=!0,this.scene.add(r)}_buildTiledCityFromGLB(e){const t=e.scene.clone(!0);t.scale.setScalar(ys.scale),t.updateMatrixWorld(!0);const n=new ht().setFromObject(t),i=new F,r=new F;n.getSize(i),n.getCenter(r);let o=n.min.y,a=!1;const c=[],l=new Map,h=new Ke().makeTranslation(-r.x,0,-r.z);t.traverse(x=>{if(!x.isMesh||!x.geometry)return;const g=Array.isArray(x.material)?x.material[0]:x.material,m=((g==null?void 0:g.name)||x.name||"").toLowerCase(),b=m.includes("road")||m.includes("ground"),M=h.clone().multiply(x.matrixWorld),y=new ht().setFromObject(x);if(b)(!a||y.max.y>o)&&(o=y.max.y,a=!0);else{const P=y.max.y-y.min.y,I=y.max.x-y.min.x,w=y.max.z-y.min.z;P>2.4&&I>2&&w>2&&c.push({cx:(y.min.x+y.max.x)*.5-r.x,cz:(y.min.z+y.max.z)*.5-r.z,w:I,d:w})}const U=x.geometry.index?x.geometry.toNonIndexed():x.geometry.clone();if(U.applyMatrix4(M),U.attributes.normal||U.computeVertexNormals(),!U.attributes.uv){const P=U.attributes.position.count;U.setAttribute("uv",new bt(new Float32Array(P*2),2))}for(const P of Object.keys(U.attributes))P!=="position"&&P!=="normal"&&P!=="uv"&&U.deleteAttribute(P);const L=`${g?g.uuid:"default"}_${b?"road":"bldg"}`;l.has(L)||l.set(L,{material:g,isRoad:b,geos:[]}),l.get(L).geos.push(U)});const u=new _t;u.name="CityMasterTile";for(const x of l.values()){const g=ol(x.geos,!1);if(x.geos.forEach(M=>M.dispose()),!g)continue;g.translate(0,-o,0);const m=x.material;m&&"envMapIntensity"in m&&(m.envMapIntensity=x.isRoad?.9:1.05),x.isRoad&&m&&this.roadMaterials.push(m);const b=new Re(g,m);x.isRoad?(b.receiveShadow=!0,b.castShadow=!1):(b.castShadow=!0,b.receiveShadow=!0),u.add(b)}const f=Math.floor(ys.gridX/2),p=Math.floor(ys.gridZ/2),_=new _t;_.name="TiledCity3x3";for(let x=-f;x<=f;x++)for(let g=-p;g<=p;g++){const m=x===0&&g===0?u:u.clone(),b=ys.anchorOffsetX+x*i.x,M=ys.anchorOffsetZ+g*i.z;m.position.set(b,0,M),_.add(m);for(const y of c){const U=b+y.cx,L=M+y.cz;Math.abs(U)<780&&Math.abs(L)<400&&this.collisionWorld.addBox(U,L,y.w*.96,y.d*.96,"building")}}this.scene.add(_)}_buildAvenueMarkings(){const e=this.assets.roadTextures||{},t=new at({color:16317180,roughness:.7}),n=new at({color:16436245,roughness:.65});for(const i of Gn){const r=wt[i.from],o=wt[i.to],a=o.x-r.x,c=o.z-r.z,l=Math.hypot(a,c),h=Math.atan2(a,c),u=(r.x+o.x)/2,f=(r.z+o.z)/2,p=(M,y,U)=>{if(!M)return null;const L=M.clone();return L.wrapS=cn,L.wrapT=cn,L.repeat.set(y,U),L.needsUpdate=!0,L},_=new at({color:e.map?14410474:2963272,map:p(e.map,1,Math.max(1,Math.round(l/18))),normalMap:p(e.normalMap,1,Math.max(1,Math.round(l/18))),roughnessMap:p(e.roughnessMap,1,Math.max(1,Math.round(l/18))),roughness:.86,metalness:.06,polygonOffset:!0,polygonOffsetFactor:-1});this.roadMaterials.push(_);const x=new Re(new $t(ni,l+ni*.25),_);x.rotation.x=-Math.PI/2,x.rotation.z=-h,x.position.set(u,.025,f),x.receiveShadow=!0,this.scene.add(x);const g=Math.floor(l/14);for(let M=1;M<g;M++){const y=M/g,U=new Re(new $t(.3,5.2),n);U.rotation.x=-Math.PI/2,U.rotation.z=-h,U.position.set(r.x+a*y,.045,r.z+c*y),this.scene.add(U)}const m=Math.cos(h),b=Math.sin(h);for(const M of[-1,1]){const y=new Re(new $t(.24,l),t);y.rotation.x=-Math.PI/2,y.rotation.z=-h,y.position.set(u+m*M*(ni/2-.6),.042,f-b*M*(ni/2-.6)),this.scene.add(y)}}}_buildFallbackRoads(){this._buildAvenueMarkings()}updateWetness(e){const t=e?.24:.86,n=e?.28:.06,i=e?1.55:.95;for(const r of this.roadMaterials)"roughness"in r&&(r.roughness=t),"metalness"in r&&(r.metalness=n),"envMapIntensity"in r&&(r.envMapIntensity=i)}_buildDepotBays(){const e=new at({color:6583435,roughness:.88,metalness:.05}),t=new at({color:3359061,roughness:.82}),n=new at({color:16096779,roughness:.5});for(const i of ns){const r=i.yard.maxX-i.yard.minX,o=i.yard.maxZ-i.yard.minZ,a=(i.yard.minX+i.yard.maxX)/2,c=(i.yard.minZ+i.yard.maxZ)/2,l=new Re(new $t(r,o),e);l.rotation.x=-Math.PI/2,l.position.set(a,.02,c),l.receiveShadow=!0,this.scene.add(l);const h=new Re(new $t(4.8,15.2),t);h.rotation.x=-Math.PI/2,h.rotation.z=i.bay.yaw,h.position.set(i.bay.x,.04,i.bay.z),h.receiveShadow=!0,this.scene.add(h);for(const u of[-2.8,2.8]){const f=new Re(new tn(.14,.14,1.1,8),n);f.position.set(i.bay.x+u,.55,i.bay.z+7.4),f.castShadow=!0,this.scene.add(f)}}}_buildOptimizedGasStationMaster(){if(!this.assets.gasStationGltf||!this.assets.gasStationGltf.scene)return null;const e=this.assets.gasStationGltf.scene.clone(!0);e.scale.setScalar(1.15),e.updateMatrixWorld(!0);const n=new ht;let i=!1,r=0,o=!1;e.traverse(u=>{if(!u.isMesh)return;const f=(u.name||"").toLowerCase();if((f.includes("fuel_pump")||f.includes("the_ceiling"))&&(n.union(new ht().setFromObject(u)),i=!0),f.includes("asphaltdamaged")){const p=new ht().setFromObject(u);o||(r=p.max.y,o=!0)}});const a=i?n.getCenter(new F):new ht().setFromObject(e).getCenter(new F),c=new Ke().makeTranslation(-a.x,-r+.04,-a.z+3.8),l=new Map;e.traverse(u=>{if(!u.isMesh||!u.geometry)return;const f=Array.isArray(u.material)?u.material[0]:u.material,p=(u.name||"").toLowerCase(),_=p.includes("asphalt")||p.includes("sidewalk"),g=new ht().setFromObject(u).getCenter(new F);if(Math.hypot(g.x-a.x,g.z-a.z)>52)return;const m=u.geometry.index?u.geometry.toNonIndexed():u.geometry.clone();m.applyMatrix4(c.clone().multiply(u.matrixWorld)),m.attributes.normal||m.computeVertexNormals(),m.attributes.uv||m.setAttribute("uv",new bt(new Float32Array(m.attributes.position.count*2),2));for(const M of Object.keys(m.attributes))M!=="position"&&M!=="normal"&&M!=="uv"&&m.deleteAttribute(M);const b=`${f?f.uuid:"def"}_${_?"g":"s"}`;l.has(b)||l.set(b,{material:f,isGround:_,geos:[]}),l.get(b).geos.push(m)});const h=new _t;for(const u of l.values()){const f=ol(u.geos,!1);if(u.geos.forEach(_=>_.dispose()),!f)continue;u.material&&"envMapIntensity"in u.material&&(u.material.envMapIntensity=1.05);const p=new Re(f,u.material);p.castShadow=!u.isGround,p.receiveShadow=!0,h.add(p)}return h}_buildUtilityPOIs(){const e=new at({color:4674921,roughness:.88}),t=new at({color:14870768,roughness:.35,metalness:.55}),n=this._buildOptimizedGasStationMaster();for(const i of Fs){if(i.type==="fuel"&&n){const c=n.clone();c.position.set(i.x,0,i.z),c.rotation.y=i.yaw||0,this.scene.add(c);const l=new Et({color:2278750,transparent:!0,opacity:.36,side:qt}),h=new Re(new $t(14,5.2),l);h.rotation.x=-Math.PI/2,h.rotation.z=i.yaw||0,h.position.set(i.x,.08,i.z),this.scene.add(h)}else{const c=new Re(new $t(36,24),e);c.rotation.x=-Math.PI/2,c.position.set(i.x,.02,i.z),c.receiveShadow=!0,this.scene.add(c);const l=new Re(new ot(20,1.3,9),new at({color:i.color,roughness:.32,metalness:.35}));l.position.set(i.x,6.2,i.z+9.5),l.castShadow=!0,this.scene.add(l);for(const h of[-8.5,8.5]){const u=new Re(new ot(.9,6,.9),t);u.position.set(i.x+h,3,i.z+9.5),u.castShadow=!0,this.scene.add(u)}}const r=new Ua(4.4,5.4,32);r.rotateX(-Math.PI/2);const o=new Et({color:i.color,side:qt,transparent:!0,opacity:.9}),a=new Re(r,o);a.position.set(i.x,.09,i.z),this.scene.add(a),this.poiRings.push({mesh:a})}}_buildTrafficLights(){const e=new at({color:3359061,roughness:.45,metalness:.65}),t=new at({color:988970,roughness:.5,metalness:.4});for(const n of Object.values(wt)){if(!n.hasTrafficLight)continue;const i={id:n.id,x:n.x,z:n.z,timer:Math.random()*16,cycleDuration:22,nsState:"green",ewState:"red",bulbs:{ns:[],ew:[]}},r=[{ox:11.5,oz:-11.5,axis:"ns"},{ox:-11.5,oz:11.5,axis:"ns"},{ox:11.5,oz:11.5,axis:"ew"},{ox:-11.5,oz:-11.5,axis:"ew"}];for(const o of r){const a=n.x+o.ox,c=n.z+o.oz,l=new Re(new tn(.18,.22,6.4,10),e);l.position.set(a,3.2,c),l.castShadow=!0,this.scene.add(l);const h=new Re(new ot(.9,2.2,.9),t);h.position.set(a,6,c),h.castShadow=!0,this.scene.add(h);const u=new Re(new Fa(.38,12,12),new Et({color:2278750}));u.position.set(a,6,c),this.scene.add(u),i.bulbs[o.axis].push(u)}this.trafficLights.push(i)}}_buildSpeedCameras(){const e=new at({color:4674921,roughness:.4,metalness:.6}),t=new at({color:16436245,roughness:.35,metalness:.25});for(const n of fh){const i=zn(n.x,n.z),r=new Re(new tn(.16,.18,4.5,10),e);r.position.set(n.x,i+2.25,n.z),r.castShadow=!0,this.scene.add(r);const o=new Re(new ot(.9,1.1,.8),t);o.position.set(n.x,i+4.4,n.z),o.castShadow=!0,this.scene.add(o)}}_buildJobMarkers(){this.parkingZoneGroup=new _t,this.parkingZoneMat=new Et({color:16096779,transparent:!0,opacity:.44,side:qt});const e=new Re(new $t(4.8,14.8),this.parkingZoneMat);e.rotation.x=-Math.PI/2,e.position.y=.09,this.parkingZoneGroup.add(e);const t=new ot(.28,2.8,.28);for(const[i,r]of[[-2.3,-7.1],[2.3,-7.1],[-2.3,7.1],[2.3,7.1]]){const o=new Re(t,this.parkingZoneMat);o.position.set(i,1.4,r),this.parkingZoneGroup.add(o)}this.parkingZoneGroup.visible=!1,this.scene.add(this.parkingZoneGroup);const n=new Na(1.4,3.2,4);n.rotateX(Math.PI),this.pickupBeacon=new Re(n,new Et({color:3718648})),this.pickupBeacon.visible=!1,this.scene.add(this.pickupBeacon)}setParkingZone(e,t,n=!1){if(!t||!e){this.parkingZoneGroup.visible=!1;return}this.parkingZoneGroup.visible=!0,this.parkingZoneGroup.position.set(e.x,0,e.z),this.parkingZoneGroup.rotation.y=e.yaw,this.parkingZoneMat.color.setHex(n?2278750:16096779)}setPickupBeacon(e,t,n){this.pickupBeacon.visible=n,n&&(this.pickupBeacon.position.set(e,6.8+Math.sin(performance.now()*.004)*.8,t),this.pickupBeacon.rotation.y+=.03)}getTrafficLightState(e,t){const n=this.trafficLights.find(i=>i.id===e);return n?t==="ns"?n.nsState:n.ewState:"green"}update(e){const t=performance.now()*.003;for(const n of this.poiRings){const i=1+Math.sin(t)*.06;n.mesh.scale.set(i,i,1)}for(const n of this.trafficLights){n.timer=(n.timer+e)%n.cycleDuration,n.timer<9?(n.nsState="green",n.ewState="red"):n.timer<11?(n.nsState="yellow",n.ewState="red"):n.timer<20?(n.nsState="red",n.ewState="green"):(n.nsState="red",n.ewState="yellow");const i={green:2278750,yellow:16436245,red:15680580};for(const r of n.bulbs.ns)r.material.color.setHex(i[n.nsState]);for(const r of n.bulbs.ew)r.material.color.setHex(i[n.ewState])}}}class P_{static build(e="#1d4ed8",t=null){var ye;const n=new _t,i=new _t;n.add(i);const r=[],o=[],a=[],c=[];let l=new ht(new F(-1.3,0,-3.3),new F(1.3,3.8,3.3)),h=1;if(t&&t.scene){const me=t.scene.clone(!0),ve=[];me.traverse(Te=>{(Te.isLight||Te.isCamera)&&ve.push(Te)});for(const Te of ve)(ye=Te.parent)==null||ye.remove(Te);me.updateMatrixWorld(!0);const J=new ht,le=new ht;let de=!1,ge=!1;me.traverse(Te=>{var Oe;if(!Te.isMesh)return;const ze=(Te.name||"").toLowerCase(),we=(((Oe=Te.parent)==null?void 0:Oe.name)||"").toLowerCase(),Ye=`${ze} ${we}`;Ye.includes("elso")||Ye.includes("wheel")&&Ye.includes("front")?(J.union(new ht().setFromObject(Te)),de=!0):(Ye.includes("hatso")||Ye.includes("wheel")&&Ye.includes("rear"))&&(le.union(new ht().setFromObject(Te)),ge=!0)});let Pe=Math.PI;if(de&&ge){const Te=J.getCenter(new F),ze=le.getCenter(new F),we=Te.x-ze.x,Ye=Te.z-ze.z;Math.hypot(we,Ye)>.01&&(Pe=Math.PI-Math.atan2(we,Ye))}else{const ze=new ht().setFromObject(me).getSize(new F);Pe=ze.x>ze.z*1.15?Math.PI/2:Math.PI}const Ue=new _t;Ue.rotation.y=Pe,Ue.add(me),Ue.updateMatrixWorld(!0);const He=new ht().setFromObject(Ue),rt=He.getSize(new F),Ve=He.getCenter(new F),k=rt.z>.001?6.6/rt.z:1,Lt=new _t;Lt.scale.setScalar(k),Ue.position.set(-Ve.x,-He.min.y,-Ve.z),Lt.add(Ue),i.add(Lt),i.updateMatrixWorld(!0),l=new ht().setFromObject(i),me.traverse(Te=>{if(!Te.isMesh)return;Te.castShadow=!0,Te.receiveShadow=!0;const ze=Array.isArray(Te.material)?Te.material:[Te.material];for(const we of ze){if(!we)continue;"envMapIntensity"in we&&(we.envMapIntensity=1.2);const Ye=(we.name||"").toLowerCase();(Ye.includes("car_paint")||Ye.includes("actros")&&!Te.name.toLowerCase().includes("wheel"))&&(a.includes(we)||a.push(we)),Ye.includes("glass")&&(c.includes(we)||c.push(we))}}),me.traverse(Te=>{const ze=(Te.name||"").toLowerCase();if(ze.includes("suv_wheel")&&!ze.endsWith("_0"))if(ze.includes("front")&&Te.parent){const we=new _t;we.position.copy(Te.position),Te.position.set(0,0,0),Te.parent.add(we),we.add(Te),r.push(we),o.push(Te)}else ze.includes("rear")&&o.push(Te)})}const u=l.getSize(new F),f={x:-u.x*.2,y:l.min.y+u.y*.7,z:l.min.z-.14},p=new _t;p.visible=!1;const _=new at({color:988970,roughness:.72,metalness:.18}),x=new at({color:3359061,roughness:.45,metalness:.55}),g=new Et({color:3718648}),m=new Re(new ot(2.15,.24,.58),_);m.position.set(0,f.y-.58,f.z-.52),p.add(m);const b=new Re(new $t(.46,.08),g);b.position.set(f.x,f.y-.44,f.z-.56),b.rotation.x=-.35,p.add(b);const M=new _t;M.position.set(f.x,f.y-.39,f.z-.44),M.rotation.x=.48;const y=new Re(new Oa(.2,.024,10,22),_),U=new Re(new ot(.36,.04,.025),x),L=new Re(new tn(.055,.055,.04,12),x);L.rotation.x=Math.PI/2,M.add(y,U,L),p.add(M);for(const me of[-1.05,1.05]){const ve=new Re(new ot(.08,1.25,.08),_);ve.position.set(me,f.y+.05,f.z-.72),p.add(ve)}const P=[];for(const me of[-.42,.42]){const ve=new _t;ve.position.set(me,f.y-.48,f.z-.76);const J=new Re(new ot(.03,.62,.02),_);J.position.set(0,.31,0),ve.add(J),p.add(ve),P.push(ve)}n.add(p);const I=l.min.z-.03,w=l.max.z+.03,E=Math.min(1.18,u.x*.42),D=new Et({color:16707722});for(const me of[-E*.85,E*.85]){const ve=new Re(new ot(.3,.16,.05),D);ve.position.set(me,.96,I),i.add(ve)}const B=new ih(16776171,0,105,Math.PI/4,.42,1.15);B.position.set(0,1.5,I);const H=new xt;H.position.set(0,.15,I-38),n.add(B,H),B.target=H;const G=new Et({color:8330525}),j=new Et({color:7877903}),W=new Et({color:7877903});for(const me of[-E*.82,E*.82]){const ve=new Re(new ot(.32,.16,.05),G);ve.position.set(me,.88,w),i.add(ve)}const te=new Re(new ot(.14,.14,.06),j);te.position.set(-E,.96,I);const Z=new Re(new ot(.14,.16,.05),j);Z.position.set(-E,.88,w);const ce=new Re(new ot(.14,.14,.06),W);ce.position.set(E,.96,I);const ue=new Re(new ot(.14,.16,.05),W);return ue.position.set(E,.88,w),i.add(te,Z,ce,ue),{group:n,exteriorGroup:i,cockpitGroup:p,truckBox:l,cam1LocalPos:f,wheelSpinSign:h,steeringPivot:M,frontWheelPivots:r,spinningWheels:o,wipers:P,headBeam:B,headlightMat:D,brakeMat:G,leftSigMat:j,rightSigMat:W,setFirstPersonMode(me){i.visible=!me,p.visible=me;for(const ve of c)ve.transparent=me,ve.opacity=me?.15:1,ve.needsUpdate=!0},setPaintColor(me){const ve=new Fe(me);for(const J of a)J.color&&J.color.copy(ve)}}}}class Lr{static build(e="standard",t="#2563eb",n=null){return n&&n.scene?Lr._buildFromGltf(n):Lr._buildProceduralPBR(e,t)}static _buildFromGltf(e){const t=new _t,n=e.scene.clone(!0);n.traverse(x=>{if(x.isMesh){x.castShadow=!0,x.receiveShadow=!0;const g=Array.isArray(x.material)?x.material:[x.material];for(const m of g)m&&"envMapIntensity"in m&&(m.envMapIntensity=1.15)}}),n.updateMatrixWorld(!0);const i=new ht().setFromObject(n),r=new F,o=new F;i.getSize(r),i.getCenter(o);const c=11.4/Math.max(r.x,r.z,.001),l=new _t;l.rotation.y=r.x>r.z*1.15?Math.PI/2:0,l.scale.setScalar(c),n.position.set(-o.x,-i.min.y,-o.z),l.add(n),t.add(l);const h=new at({color:1976635,roughness:.6,metalness:.6}),u=new _t;for(const x of[-.85,.85]){const g=new Re(new ot(.16,1.05,.16),h);g.position.set(x,.52,-2.5),u.add(g)}t.add(u);const f=new Et({color:8330525}),p=new Et({color:7877903}),_=new Et({color:7877903});for(const x of[-.92,.92]){const g=new Re(new ot(.36,.2,.08),f);g.position.set(x,1.15,5.75),t.add(g)}return{group:t,landingGear:u,spinningWheels:[],brakeMat:f,leftSigMat:p,rightSigMat:_,setLandingGear(x){u.visible=x}}}static _buildProceduralPBR(e="standard",t="#2563eb"){const n=new _t,i=new at({color:1976635,roughness:.58,metalness:.55}),r=new at({color:1120295,roughness:.92,metalness:.04}),o=new at({color:13358561,roughness:.24,metalness:.88}),a=new Re(new ot(2.45,.34,11.4),i);a.position.set(0,1.18,.1),a.castShadow=!0,a.receiveShadow=!0,n.add(a);const c=new at({color:13751771,roughness:.35,metalness:.72});for(const M of[-1.22,1.22]){const y=new Re(new ot(.08,.42,4.8),c);y.position.set(M,.78,.2),y.castShadow=!0,n.add(y)}const l=new Re(new tn(.14,.14,.32,10),new at({color:16436245,roughness:.35,metalness:.7}));l.position.set(0,.92,-4.6),n.add(l);const h=new _t;for(const M of[-.85,.85]){const y=new Re(new ot(.16,1.05,.16),i);y.position.set(M,.52,-2.5),y.castShadow=!0;const U=new Re(new ot(.32,.08,.38),i);U.position.set(M,.04,-2.5),h.add(y,U)}if(n.add(h),e==="hazmat"){const M=new tn(1.18,1.18,10.6,22);M.rotateX(Math.PI/2);const y=new at({color:14870768,roughness:.14,metalness:.92}),U=new Re(M,y);U.position.set(0,2.48,.1),U.castShadow=!0,U.receiveShadow=!0,n.add(U);const L=new tn(1.2,1.2,2.2,22);L.rotateX(Math.PI/2);const P=new Re(L,new at({color:14427686,roughness:.35,metalness:.35}));P.position.set(0,2.48,.1),n.add(P)}else if(e==="heavy"){const M=new Re(new ot(2.3,2.1,6.2),new at({color:13273604,roughness:.42,metalness:.55}));M.position.set(0,2.4,0),M.castShadow=!0,M.receiveShadow=!0,n.add(M);const y=new at({color:4674921,roughness:.36,metalness:.78});for(const U of[-3.9,3.9]){const L=new Re(new tn(.75,.75,2.7,14),y);L.position.set(0,2.7,U),L.castShadow=!0,n.add(L)}}else if(e==="fragile"){const M=new Re(new ot(2.5,2.75,11.2),new at({color:16317180,roughness:.38,metalness:.18}));M.position.set(0,2.72,.1),M.castShadow=!0,M.receiveShadow=!0,n.add(M);const y=new Re(new ot(2.54,.45,11.24),new at({color:16096779,roughness:.35,metalness:.25}));y.position.set(0,2.65,.1),n.add(y)}else{const M=new Re(new ot(2.5,2.7,11.2),new at({color:t,roughness:.48,metalness:.38}));M.position.set(0,2.7,.1),M.castShadow=!0,M.receiveShadow=!0,n.add(M);const y=new Re(new ot(2.54,.16,11.24),new at({color:988970,roughness:.55,metalness:.5}));y.position.set(0,4.02,.1),n.add(y)}const u=new Et({color:8330525}),f=new Et({color:7877903}),p=new Et({color:7877903});for(const M of[-.92,.92]){const y=new Re(new ot(.36,.2,.08),u);y.position.set(M,1.15,5.82),n.add(y)}const _=new Re(new ot(.2,.2,.08),f);_.position.set(-1.16,1.15,5.82);const x=new Re(new ot(.2,.2,.08),p);x.position.set(1.16,1.15,5.82),n.add(_,x);const g=new tn(.5,.5,.34,16);g.rotateZ(Math.PI/2);const m=new tn(.26,.26,.36,12);m.rotateZ(Math.PI/2);const b=[];for(const M of[3.55,4.75])for(const y of[-1.1,1.1]){const U=new _t,L=new Re(g,r);L.castShadow=!0,U.add(L,new Re(m,o)),U.position.set(y,.5,M),n.add(U),b.push(U)}return{group:n,landingGear:h,spinningWheels:b,brakeMat:u,leftSigMat:f,rightSigMat:p,setLandingGear(M){h.visible=M}}}}class I_{constructor(e,t=180){this.maxParticles=t,this.particles=[],this.emitAccum=0,this.positions=new Float32Array(t*3),this.colors=new Float32Array(t*3);for(let r=0;r<t;r++)this.particles.push({alive:!1,x:0,y:-50,z:0,vx:0,vy:0,vz:0,age:0,life:1}),this.positions[r*3+1]=-50;const n=new Ut;n.setAttribute("position",new bt(this.positions,3)),n.setAttribute("color",new bt(this.colors,3));const i=this._createSoftPuffTexture();this.material=new Fr({size:2.35,map:i,vertexColors:!0,transparent:!0,opacity:.42,depthWrite:!1,sizeAttenuation:!0}),this.points=new Da(n,this.material),this.points.frustumCulled=!1,e.add(this.points),this.cursor=0}_createSoftPuffTexture(){const e=document.createElement("canvas");e.width=64,e.height=64;const t=e.getContext("2d"),n=t.createRadialGradient(32,32,4,32,32,30);return n.addColorStop(0,"rgba(255, 255, 255, 0.95)"),n.addColorStop(.45,"rgba(255, 255, 255, 0.45)"),n.addColorStop(1,"rgba(255, 255, 255, 0.0)"),t.fillStyle=n,t.fillRect(0,0,64,64),new Vg(e)}_spawn(e,t,n,i,r,o,a){const c=this.particles[this.cursor];this.cursor=(this.cursor+1)%this.maxParticles,c.alive=!0,c.x=e,c.y=t,c.z=n,c.vx=i,c.vy=r,c.vz=o,c.age=0,c.life=a}update(e,t,n=!1){const i=Math.abs(t.speed)*3.6;if(i>10){const h=Math.min(58,10+(i-10)*.72);this.emitAccum+=e*h;const u=-Math.sin(t.yaw),f=-Math.cos(t.yaw),p=Math.cos(t.yaw),_=-Math.sin(t.yaw),x=Math.sign(t.speed)||1;for(;this.emitAccum>=1;){this.emitAccum-=1;const g=Math.random()<.5?-1.1:1.1,m=t.x+p*g-u*(2.35*x)+(Math.random()-.5)*.35,b=t.z+_*g-f*(2.35*x)+(Math.random()-.5)*.35,M=t.y+.32+Math.random()*.2;if(this._spawn(m,M,b,-u*x*(1.2+Math.random()*1.4)+(Math.random()-.5)*.9,.65+Math.random()*.9,-f*x*(1.2+Math.random()*1.4)+(Math.random()-.5)*.9,.65+Math.random()*.55),t.trailer&&t.trailer.coupled&&Math.random()<.75){const y=t.trailer,U=-Math.sin(y.yaw),L=-Math.cos(y.yaw),P=Math.cos(y.yaw),I=-Math.sin(y.yaw),w=Math.random()<.5?-1.1:1.1;this._spawn(y.x+P*w-U*4.5,y.y+.34,y.z+I*w-L*4.5,-U*(1+Math.random()*1.2)+(Math.random()-.5)*.8,.75+Math.random()*.8,-L*(1+Math.random()*1.2)+(Math.random()-.5)*.8,.75+Math.random()*.6)}}}const r=n?.84:.76,o=n?.89:.7,a=n?.95:.58,c=this.positions,l=this.colors;for(let h=0;h<this.maxParticles;h++){const u=this.particles[h];if(!u.alive)continue;if(u.age+=e,u.age>=u.life){u.alive=!1,c[h*3+1]=-50;continue}u.x+=u.vx*e,u.y+=u.vy*e,u.z+=u.vz*e,u.vx*=.95,u.vz*=.95,u.vy*=.97;const f=1-u.age/u.life;c[h*3]=u.x,c[h*3+1]=u.y,c[h*3+2]=u.z,l[h*3]=r*f,l[h*3+1]=o*f,l[h*3+2]=a*f}this.points.geometry.attributes.position.needsUpdate=!0,this.points.geometry.attributes.color.needsUpdate=!0}}const Bi=[{name:"D1",ratio:1.55,minKmh:0,maxKmh:16},{name:"D2",ratio:1.28,minKmh:12,maxKmh:30},{name:"D3",ratio:1.05,minKmh:24,maxKmh:46},{name:"D4",ratio:.88,minKmh:40,maxKmh:65},{name:"D5",ratio:.74,minKmh:58,maxKmh:84},{name:"D6",ratio:.62,minKmh:76,maxKmh:105}];class D_{constructor(e,t,n,i,r={}){this.scene=e,this.physics=t,this.save=n,this.audio=i,this.assets=r,this.truckRig=P_.build(this.save.data.truckColor,this.assets.truckGltf),this.scene.add(this.truckRig.group),this.physics.setTractorPose(this.save.data.posX??On.x,this.save.data.posZ??On.z,this.save.data.yaw??On.yaw),this.wheelDust=new I_(e),this.trailerRig=null,this.engineOn=!0,this.handbrake=!1,this.lightsOn=!1,this.wipersOn=!1,this.wiperPhase=0,this.signalLeft=!1,this.signalRight=!1,this.blinkerTimer=0,this.blinkerLit=!1,this.cruiseControl=!1,this.cruiseTargetKmh=0,this.manualMode=!1,this.gearMode="D",this.gearIndex=0,this.rpm=650,this.cargoDamage=0,this.collisionCooldown=0,this.distanceAccumulatorM=0,this._syncMeshes()}getSpecs(){const e=this.save.data.upgrades,t=1-this.save.data.truckDamage/100*.42;return{engineHp:420+(e.engine-1)*110,engineForce:(74e3+(e.engine-1)*16e3)*t,maxSpeedMs:(86+(e.gearbox-1)*9)/3.6,fuelCapacityL:600+(e.fuelTank-1)*300,brakeForce:115e3+(e.brakes-1)*22e3}}getSpeedKmh(){return Math.abs(this.physics.speed)*3.6}getCurrentGearLabel(){return this.gearMode==="N"?"N":this.gearMode==="R"?"R":Bi[this.gearIndex].name}setPaintColor(e){this.save.data.truckColor=e,this.truckRig.setPaintColor(e),this.save.save()}setFirstPersonMode(e){this.truckRig&&this.truckRig.setFirstPersonMode&&this.truckRig.setFirstPersonMode(e)}resetToSpawn(){this.removeJobTrailer(),this.physics.setTractorPose(On.x,On.z,On.yaw),this.engineOn=!0,this.handbrake=!1,this.cruiseControl=!1,this.gearMode="D",this.gearIndex=0,this.cargoDamage=0,this.truckRig.setPaintColor(this.save.data.truckColor),this._syncMeshes()}teleportToGasStation(e){this.physics.trailer&&this.physics.trailer.coupled&&(this.physics.uncouple(),this.trailerRig&&this.trailerRig.setLandingGear(!0));const t=e.yaw===Math.PI?Math.PI/2:-Math.PI/2;this.physics.setTractorPose(e.x,e.z,t),this.engineOn=!0,this.handbrake=!1,this.cruiseControl=!1,this.gearMode="D",this.gearIndex=0,this._syncMeshes()}toggleEngine(){return!this.engineOn&&this.save.data.fuel<=.1?{ok:!1,msg:"Hết nhiên liệu! Không thể khởi động động cơ."}:(this.engineOn=!this.engineOn,this.engineOn?(this.audio.playStarter(),{ok:!0,msg:"Động cơ đã khởi động."}):(this.cruiseControl=!1,{ok:!0,msg:"Đã tắt động cơ."}))}toggleHandbrake(){return this.handbrake=!this.handbrake,this.cruiseControl=!1,this.audio.playAirBrakeHiss(),this.handbrake}toggleLights(){return this.lightsOn=!this.lightsOn,this.lightsOn}toggleWipers(){return this.wipersOn=!this.wipersOn,this.wipersOn}toggleSignal(e){e==="left"?(this.signalLeft=!this.signalLeft,this.signalLeft&&(this.signalRight=!1)):(this.signalRight=!this.signalRight,this.signalRight&&(this.signalLeft=!1))}toggleCruise(){const e=this.getSpeedKmh();return this.cruiseControl?(this.cruiseControl=!1,{active:!1}):this.engineOn&&this.gearMode==="D"&&e>=20&&!this.handbrake?(this.cruiseControl=!0,this.cruiseTargetKmh=Math.round(e),{active:!0,target:this.cruiseTargetKmh}):{active:!1}}toggleManualMode(){return this.manualMode=!this.manualMode,this.manualMode}shiftUp(){this.manualMode&&(this.gearMode==="R"?this.gearMode="N":this.gearMode==="N"?(this.gearMode="D",this.gearIndex=0):this.gearIndex<Bi.length-1&&this.gearIndex++)}shiftDown(){this.manualMode&&(this.gearMode==="D"&&this.gearIndex>0?this.gearIndex--:this.gearMode==="D"&&this.gearIndex===0?this.gearMode="N":this.gearMode==="N"&&(this.gearMode="R"))}spawnJobTrailer(e,t,n,i){this.removeJobTrailer(),this.cargoDamage=0,this.trailerRig=Lr.build(t,i,this.assets.trailerGltf),this.trailerRig.setLandingGear(!0),this.scene.add(this.trailerRig.group),this.physics.spawnTrailer(e.x,e.z,e.yaw,n),this._syncMeshes()}removeJobTrailer(){this.trailerRig&&(this.scene.remove(this.trailerRig.group),this.trailerRig=null),this.physics.clearTrailer()}tryCoupleOrUncouple(){if(!this.physics.trailer)return{changed:!1,msg:"Không có rơ-moóc nào trong chuyến hàng hiện tại."};if(this.physics.trailer.coupled)return Math.abs(this.physics.speed)>1.5?{changed:!1,msg:"Hãy dừng xe trước khi tháo rơ-moóc!"}:(this.physics.uncouple(),this.trailerRig&&this.trailerRig.setLandingGear(!0),this.audio.playCouplingClunk(),{changed:!0,coupled:!1,msg:"Đã tháo khớp nối rơ-moóc."});{const e=this.physics.canCouple();return e.ok?(this.physics.couple(),this.trailerRig&&this.trailerRig.setLandingGear(!1),this.audio.playCouplingClunk(),{changed:!0,coupled:!0,msg:"Đã móc rơ-moóc thành công! Theo GPS tới điểm giao."}):{changed:!1,msg:`Lùi đầu kéo sát đầu rơ-moóc hơn (khoảng cách: ${e.dist.toFixed(1)}m).`}}}update(e,t,n,i,r,o,a=!1){const c=this.getSpecs();this.collisionCooldown>0&&(this.collisionCooldown-=e);let l=t.throttle,h=t.brake;(h>0||t.engineBrake||this.handbrake)&&(this.cruiseControl=!1);const u=this.getSpeedKmh();if(!this.manualMode)if(this.gearMode==="D"){if(h>0&&this.physics.speed<=.25&&l===0)this.gearMode="R",l=h,h=0;else for(let b=Bi.length-1;b>=0;b--)if(u>=Bi[b].minKmh){this.gearIndex=b;break}}else this.gearMode==="R"?l>0&&this.physics.speed>=-.25?(this.gearMode="D",this.gearIndex=0):l>0&&this.physics.speed<-.25?(h=l,l=0):h>0&&(l=h,h=0):l>0?(this.gearMode="D",this.gearIndex=0):h>0&&(this.gearMode="R",l=h,h=0);if(this.cruiseControl&&this.gearMode==="D"&&this.engineOn){const b=this.cruiseTargetKmh-u;b>.5&&(l=Math.max(l,Math.min(1,b*.14)))}this.save.data.fuel<=0&&(this.save.data.fuel=0,this.engineOn=!1);let f=0;this.gearMode==="D"?f=Bi[this.gearIndex].ratio:this.gearMode==="R"&&(f=-1.35);const p=this.physics.step(e,{throttle:l,brake:h,steerInput:t.steer,handbrake:this.handbrake,engineBrake:t.engineBrake,engineOn:this.engineOn,gearRatio:f,maxSpeedMs:c.maxSpeedMs},c,n,i);if(p&&p.impactSpeed>2.2&&this.collisionCooldown<=0){this.collisionCooldown=.7;const b=Math.min(1,(p.impactSpeed-1.5)/14),M=Math.max(1.5,b*14);if(this.save.data.truckDamage=Math.min(100,this.save.data.truckDamage+M),r&&this.physics.trailer&&this.physics.trailer.coupled){const y=r.category==="fragile"?2.4:r.category==="hazmat"?1.8:1;this.cargoDamage=Math.min(100,this.cargoDamage+M*y)}this.audio.playCrash(b),o&&o(p)}if(!this.engineOn)this.rpm+=(0-this.rpm)*Math.min(1,5*e);else{const b=Bi[this.gearIndex],y=640+(this.gearMode==="D"?Math.max(0,Math.min(1,(u-b.minKmh*.6)/Math.max(10,b.maxKmh-b.minKmh*.6))):Math.min(1,u/28))*1450+l*260;this.rpm+=(y-this.rpm)*Math.min(1,7*e)}const _=Math.abs(this.physics.speed)*e;if(this.distanceAccumulatorM+=_,this.distanceAccumulatorM>=100&&(this.save.data.totalDistanceKm+=this.distanceAccumulatorM/1e3,this.distanceAccumulatorM=0),this.engineOn){const b=this.physics.trailer&&this.physics.trailer.coupled?1+this.physics.trailer.cargoMassKg/28e3*.65:.7,y=(.012+l*.11*b)*e/c.fuelCapacityL*100*14;this.save.data.fuel=Math.max(0,this.save.data.fuel-y),u>5&&(this.save.data.fatigue=Math.min(100,this.save.data.fatigue+e*.085))}if(this.blinkerTimer+=e,this.blinkerTimer>=.42&&(this.blinkerTimer=0,this.blinkerLit=!this.blinkerLit),this.wipersOn){this.wiperPhase+=e*4.2;const b=Math.sin(this.wiperPhase)*.65;for(const M of this.truckRig.wipers)M.rotation.z=b}else for(const b of this.truckRig.wipers)b.rotation.z*=.85;this.truckRig.headBeam.intensity=this.lightsOn?5.5:0,this.truckRig.headlightMat.color.setHex(this.lightsOn?16710083:9741240);const x=h>.05||this.handbrake?16720418:7017492;this.truckRig.brakeMat.color.setHex(x);const g=this.signalLeft&&this.blinkerLit?16753920:6042640,m=this.signalRight&&this.blinkerLit?16753920:6042640;this.truckRig.leftSigMat.color.setHex(g),this.truckRig.rightSigMat.color.setHex(m),this.trailerRig&&this.physics.trailer&&this.physics.trailer.coupled&&(this.trailerRig.brakeMat.color.setHex(x),this.trailerRig.leftSigMat.color.setHex(g),this.trailerRig.rightSigMat.color.setHex(m)),this.audio.update(e,{engineOn:this.engineOn,rpm:this.rpm,throttle:l,isReversing:this.gearMode==="R"&&this.physics.speed<-.2,blinkerOn:this.signalLeft||this.signalRight}),this.wheelDust.update(e,this.physics,a),this._syncMeshes()}_syncMeshes(){const e=this.physics;this.truckRig.group.position.set(e.x,e.y,e.z),this.truckRig.group.rotation.set(e.pitch,e.yaw,0,"YXZ");for(const n of this.truckRig.frontWheelPivots)n.rotation.y=e.steerAngle;const t=this.truckRig.wheelSpinSign??-1;for(const n of this.truckRig.spinningWheels)n.rotation.x=t*e.wheelSpin;if(this.truckRig.steeringPivot.rotation.z=e.steerAngle*3.8,this.trailerRig&&e.trailer){const n=e.trailer;this.trailerRig.group.position.set(n.x,n.y,n.z),this.trailerRig.group.rotation.set(n.pitch,n.yaw,0,"YXZ");for(const i of this.trailerRig.spinningWheels)i.rotation.x=-n.wheelSpin}}}function N_(){const s={};for(const e of Object.keys(wt))s[e]=[];for(const e of Gn)s[e.from].push({to:e.to,speedLimit:e.speedLimit}),s[e.to].push({to:e.from,speedLimit:e.speedLimit});return s}function U_(s,e=4.35){var m;const t=new _t,n=s.scene.clone(!0),i=[];n.traverse(b=>{(b.isLight||b.isCamera)&&i.push(b)});for(const b of i)(m=b.parent)==null||m.remove(b);n.updateMatrixWorld(!0);const r=new ht,o=new ht;let a=!1,c=!1;n.traverse(b=>{var y;if(!b.isMesh)return;const M=`${b.name||""} ${((y=b.parent)==null?void 0:y.name)||""}`.toLowerCase();/front|headlight|hood|bonnet/.test(M)?(r.union(new ht().setFromObject(b)),a=!0):/rear|taillight|trunk|exhaust/.test(M)&&(o.union(new ht().setFromObject(b)),c=!0)});let l=Math.PI;if(a&&c){const b=r.getCenter(new F),M=o.getCenter(new F),y=b.x-M.x,U=b.z-M.z;Math.hypot(y,U)>5e-4&&(l=Math.PI-Math.atan2(y,U))}else{const b=new ht().setFromObject(n).getSize(new F);l=b.x>b.z*1.15?Math.PI/2:Math.PI}const h=new _t;h.rotation.y=l,h.add(n),h.updateMatrixWorld(!0);const u=new ht().setFromObject(h),f=u.getSize(new F),p=u.getCenter(new F),_=Math.max(f.z,1e-4),x=e/_,g=new _t;return g.scale.setScalar(x),h.position.set(-p.x,-u.min.y,-p.z),g.add(h),n.traverse(b=>{if(b.isMesh){b.castShadow=!0,b.receiveShadow=!0;const M=Array.isArray(b.material)?b.material:[b.material];for(const y of M)y&&"envMapIntensity"in y&&(y.envMapIntensity=1.25)}}),t.add(g),t}class F_{constructor(e,t,n,i,r,o=14.5){this.adj=t,this.radius=2,this.maxSpeed=o,this.fromId=n,this.toId=i,this.t=Math.random()*.65+.15,this.speed=o*.7,this.x=0,this.z=0,this.yaw=0,this.stopTimer=0,this.mesh=r.clone(!0),e.add(this.mesh),this._updateTransformFromSegment()}notifyCollision(){this.speed=0,this.stopTimer=2}_getSegmentInfo(){const e=wt[this.fromId],t=wt[this.toId],n=t.x-e.x,i=t.z-e.z,r=Math.max(1,Math.hypot(n,i)),o=n/r,a=i/r,c=-a;return{a:e,b:t,len:r,ux:o,uz:a,rx:c,rz:o}}_updateTransformFromSegment(){const{a:e,len:t,ux:n,uz:i,rx:r,rz:o}=this._getSegmentInfo(),a=this.t*t;this.x=e.x+n*a+r*fl,this.z=e.z+i*a+o*fl,this.yaw=Math.atan2(-n,-i);const c=zn(this.x,this.z);this.mesh.position.set(this.x,c,this.z),this.mesh.rotation.y=this.yaw}update(e,t,n,i){if(this.stopTimer>0){this.stopTimer-=e,this.speed=0;return}const{b:r,len:o,ux:a,uz:c}=this._getSegmentInfo(),l=(1-this.t)*o;let h=this.maxSpeed;if(r.hasTrafficLight&&l>10&&l<26){const p=Math.abs(c)>Math.abs(a)?"ns":"ew";t.getTrafficLightState(r.id,p)!=="green"&&(h=0)}const u=(p,_,x)=>{const g=p-this.x,m=_-this.z,b=g*a+m*c;b>0&&b<x&&Math.abs(-g*c+m*a)<3.6&&(b<x*.55?h=0:h=Math.min(h,this.maxSpeed*.35))};u(n.x,n.z,20),n.trailer&&u(n.trailer.x,n.trailer.z,21);for(const p of i)p!==this&&u(p.x,p.z,16);const f=h<this.speed?12:4.5;if(this.speed+=(h-this.speed)*Math.min(1,f*e),this.speed<.05&&h===0&&(this.speed=0),this.t+=this.speed*e/o,this.t>=1){const p=this.fromId;this.fromId=this.toId;const _=this.adj[this.fromId].filter(m=>m.to!==p),x=_.length>0?_:this.adj[this.fromId],g=x[Math.floor(Math.random()*x.length)];this.toId=g.to,this.t=.02}this._updateTransformFromSegment()}}class O_{constructor(e,t=[]){this.scene=e,this.adj=N_(),this.vehicles=[];const n=[4.35,4.15,4.15,4.55];this.templates=t.map((i,r)=>U_(i,n[r%n.length])),this.templates.length>0&&this._spawnInitialTraffic(10)}_spawnInitialTraffic(e){const t=Gn.filter(n=>n.from!=="D_EURO"&&n.to!=="D_EURO");for(let n=0;n<e;n++){const i=t[n%t.length],r=n%2===1,o=r?i.to:i.from,a=r?i.from:i.to,c=this.templates[n%this.templates.length],l=12.5+n%4*1.4;this.vehicles.push(new F_(this.scene,this.adj,o,a,c,l))}}update(e,t,n){for(const i of this.vehicles)i.update(e,t,n,this.vehicles)}}class B_{constructor(){this.adj={};for(const e of Object.keys(wt))this.adj[e]=[];for(const e of Gn){const t=wt[e.from],n=wt[e.to],i=Math.hypot(n.x-t.x,n.z-t.z);this.adj[e.from].push({to:e.to,dist:i,speedLimit:e.speedLimit}),this.adj[e.to].push({to:e.from,dist:i,speedLimit:e.speedLimit})}}findNearestNodeId(e,t){let n="C",i=1/0;for(const r of Object.values(wt)){const o=Math.hypot(r.x-e,r.z-t);o<i&&(i=o,n=r.id)}return n}computeRoute(e,t,n,i,r=null){const o=this.findNearestNodeId(e,t),a=r||this.findNearestNodeId(n,i),c={},l={},h=new Set(Object.keys(wt));for(const M of h)c[M]=1/0;for(c[o]=0;h.size>0;){let M=null,y=1/0;for(const U of h)c[U]<y&&(y=c[U],M=U);if(!M||M===a)break;h.delete(M);for(const U of this.adj[M]){if(!h.has(U.to))continue;const L=c[M]+U.dist;L<c[U.to]&&(c[U.to]=L,l[U.to]=M)}}const u=[];let f=a;for(;f&&(u.unshift(f),f!==o);)f=l[f];const p=[{x:e,z:t}],_=(u.length>1,0);for(let M=_;M<u.length;M++){const y=wt[u[M]];p.push({x:y.x,z:y.z})}p.push({x:n,z:i});let x=0;for(let M=0;M<p.length-1;M++)x+=Math.hypot(p[M+1].x-p[M].x,p[M+1].z-p[M].z);const g=x/100,b=x/15.5;return{points:p,totalMeters:x,displayKm:g,etaSec:b}}}class k_{constructor(e,t,n){this.save=e,this.audio=t,this.onFine=n,this.cooldowns={speed:0,redLight:0,headlights:0,crash:0},this.nightNoLightTimer=0}_issueFine(e,t,n,i){this.cooldowns[e]>0||(this.cooldowns[e]=i,this.save.addMoney(-t),this.audio.playFine(),this.onFine&&this.onFine(`🚨 Phạt $${t}: ${n}`))}notifyTrafficCollision(){this._issueFine("crash",500,"Gây va chạm với phương tiện giao thông!",6)}update(e,t,n,i,r){for(const a of Object.keys(this.cooldowns))this.cooldowns[a]>0&&(this.cooldowns[a]-=e);const o=t.getSpeedKmh();if(this.cooldowns.speed<=0){for(const a of fh)if(Math.hypot(n.x-a.x,n.z-a.z)<15&&o>a.limit+8){this._issueFine("speed",350,`Chạy quá tốc độ (${Math.round(o)}/${a.limit} km/h) qua camera phạt nguội!`,12);break}}if(this.cooldowns.redLight<=0&&o>14){const a=-Math.sin(n.yaw),c=-Math.cos(n.yaw),l=Math.abs(c)>Math.abs(a)?"ns":"ew";for(const h of i.trafficLights)if(Math.hypot(n.x-h.x,n.z-h.z)<7.5&&(l==="ns"?h.nsState:h.ewState)==="red"){this._issueFine("redLight",400,"Vượt đèn đỏ tại ngã tư!",10);break}}r.isNight()&&o>18&&!t.lightsOn?(this.nightNoLightTimer+=e,this.nightNoLightTimer>5&&(this.nightNoLightTimer=0,this._issueFine("headlights",200,"Không bật đèn chiếu sáng [L] khi lái ban đêm!",18))):this.nightNoLightTimer=0}}const ml=[{name:"Container Hàng Tiêu Dùng",category:"standard",tag:"Hàng thường",massKg:12500,color:"#2563eb",payMult:1,minLevel:1},{name:"Gỗ Xẻ Công Nghiệp",category:"standard",tag:"Hàng thường",massKg:15e3,color:"#b45309",payMult:1.08,minLevel:1},{name:"Kính Xây Dựng & Gốm Sứ",category:"fragile",tag:"Dễ vỡ",massKg:11e3,color:"#f59e0b",payMult:1.38,minLevel:1},{name:"Linh Kiện Điện Tử Cao Cấp",category:"fragile",tag:"Dễ vỡ",massKg:9500,color:"#0ea5e9",payMult:1.45,minLevel:1},{name:"Máy Biến Áp Công Nghiệp",category:"heavy",tag:"Hàng nặng",massKg:27e3,color:"#9333ea",payMult:1.55,minLevel:1},{name:"Xăng Dầu & Hóa Chất (ADR)",category:"hazmat",tag:"Nguy hiểm",massKg:21500,color:"#dc2626",payMult:1.72,minLevel:1}];function gl(s,e){let t=s-e;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return Math.abs(t)}class z_{constructor(e,t,n,i){this.save=e,this.vehicle=t,this.gps=n,this.audio=i,this.availableJobs=[],this.activeJob=null,this.refreshMarket()}refreshMarket(){this.availableJobs=[];const e=[["eurologix","baltic_port"],["eurologix","nordic_timber"],["eurologix","alpine_fuel"],["nordic_timber","baltic_port"],["baltic_port","alpine_fuel"],["alpine_fuel","eurologix"]];for(let t=0;t<e.length;t++){const[n,i]=e[t],r=ns.find(_=>_.id===n),o=ns.find(_=>_.id===i),a=ml[t%ml.length],c=this.gps.computeRoute(r.bay.x,r.bay.z,o.bay.x,o.bay.z,o.accessNode),l=Math.max(2.8,Number(c.displayKm.toFixed(1))),h=1+(this.save.data.level-1)*.12,u=Math.round((850+l*260)*a.payMult*h),f=Math.round((140+l*35)*a.payMult),p=Math.round(c.etaSec*2.8+90);this.availableJobs.push({id:`job_${Date.now()}_${t}`,name:a.name,category:a.category,tag:a.tag,massKg:a.massKg,color:a.color,fromDepot:r,toDepot:o,distanceKm:l,basePay:u,baseXp:f,deadlineSec:p})}}acceptJob(e){const t=this.availableJobs.find(n=>n.id===e);return t?(this.activeJob={...t,phase:"pickup",timeLeftSec:t.deadlineSec},this.vehicle.spawnJobTrailer(t.fromDepot.bay,t.category,t.massKg,t.color),this.activeJob):null}cancelJob(){this.activeJob=null,this.vehicle.removeJobTrailer()}getActiveTarget(){return this.activeJob?this.activeJob.phase==="pickup"?{label:`Nhận rơ-moóc: ${this.activeJob.fromDepot.shortName}`,x:this.activeJob.fromDepot.bay.x,z:this.activeJob.fromDepot.bay.z,nodeId:this.activeJob.fromDepot.accessNode}:{label:`Giao hàng: ${this.activeJob.toDepot.shortName}`,x:this.activeJob.toDepot.bay.x,z:this.activeJob.toDepot.bay.z,nodeId:this.activeJob.toDepot.accessNode}:null}getDropoffStatus(e){if(!this.activeJob||this.activeJob.phase!=="delivering"||!e.trailer)return{inYard:!1,aligned:!1,dist:1/0};const t=this.activeJob.toDepot,n=e.trailer,i=e.x>=t.yard.minX-6&&e.x<=t.yard.maxX+6&&e.z>=t.yard.minZ-6&&e.z<=t.yard.maxZ+6,r=Math.hypot(n.x-t.bay.x,n.z-t.bay.z),o=gl(n.yaw,t.bay.yaw),a=gl(n.yaw,t.bay.yaw+Math.PI),c=Math.min(o,a)<.45,l=r<3.6&&c&&Math.abs(e.speed)<1.2;return{inYard:i,aligned:l,dist:r}}update(e,t,n){if(!this.activeJob){n.setParkingZone(null,!1),n.setPickupBeacon(0,0,!1);return}if(this.activeJob.timeLeftSec=Math.max(0,this.activeJob.timeLeftSec-e),this.activeJob.phase==="pickup")t.trailer&&t.trailer.coupled?(this.activeJob.phase="delivering",n.setPickupBeacon(0,0,!1)):(n.setPickupBeacon(this.activeJob.fromDepot.bay.x,this.activeJob.fromDepot.bay.z,!0),n.setParkingZone(null,!1));else if(this.activeJob.phase==="delivering"){const i=this.getDropoffStatus(t);n.setParkingZone(this.activeJob.toDepot.bay,!0,i.aligned),n.setPickupBeacon(0,0,!1)}}completeDelivery(e=!0){if(!this.activeJob)return null;const t=this.activeJob,n=Math.round(this.vehicle.cargoDamage),i=t.category==="fragile"?n*1.4:n*.85,r=Math.round(t.basePay*Math.min(.75,i/100)),o=t.timeLeftSec<=0?Math.round(t.basePay*.2):0,a=e?150:0,c=e?250:0,l=Math.max(200,t.basePay+c-r-o),h=Math.max(50,t.baseXp+a-Math.round(n*1.2));this.save.addMoney(l);const u=this.save.addXp(h);return this.save.data.completedJobs+=1,this.save.save(),this.vehicle.removeJobTrailer(),this.activeJob=null,this.refreshMarket(),this.audio.playSuccess(),{jobName:t.name,route:`${t.fromDepot.shortName} → ${t.toDepot.shortName}`,distanceKm:t.distanceKm,basePay:t.basePay,parkingCashBonus:c,parkingXpBonus:a,damagePenalty:r,latePenalty:o,cargoDmg:n,totalPay:l,totalXp:h,manualParked:e,leveledUp:u,newLevel:this.save.data.level}}}class H_{constructor(){this.canvas=document.getElementById("gps-canvas"),this.ctx=this.canvas.getContext("2d"),this.elSpeedLimit=document.getElementById("gps-speed-limit"),this.elDest=document.getElementById("gps-dest"),this.elDist=document.getElementById("gps-dist"),this.elEta=document.getElementById("gps-eta"),this.elZone=document.getElementById("gps-zone")}update(e,t,n,i,r){if(this.elSpeedLimit.textContent=String(t.speedLimit),this.elZone.textContent=t.zone,i&&n){this.elDest.textContent=i.label,this.elDist.textContent=`${n.displayKm.toFixed(1)} km`;const h=Math.floor(n.etaSec/60),u=Math.floor(n.etaSec%60);this.elEta.textContent=`ETA ${h}:${String(u).padStart(2,"0")}`}else this.elDest.textContent="Tự do lái xe · [J] nhận đơn",this.elDist.textContent="-- km",this.elEta.textContent="--:--";const o=this.ctx,a=this.canvas.width,c=this.canvas.height,l=.34;o.clearRect(0,0,a,c),o.fillStyle="#0b1220",o.fillRect(0,0,a,c),o.save(),o.translate(a*.5,c*.66),o.rotate(e.yaw),o.scale(l,l),o.translate(-e.x,-e.z),o.fillStyle="#1e293b";for(const h of ns)o.fillRect(h.yard.minX,h.yard.minZ,h.yard.maxX-h.yard.minX,h.yard.maxZ-h.yard.minZ);o.strokeStyle="#475569",o.lineWidth=16,o.lineCap="round",o.beginPath();for(const h of Gn){const u=wt[h.from],f=wt[h.to];o.moveTo(u.x,u.z),o.lineTo(f.x,f.z)}if(o.stroke(),n&&n.points.length>=2){o.strokeStyle="#38bdf8",o.lineWidth=8,o.lineJoin="round",o.beginPath(),o.moveTo(n.points[0].x,n.points[0].z);for(let h=1;h<n.points.length;h++)o.lineTo(n.points[h].x,n.points[h].z);o.stroke()}for(const h of ns)o.fillStyle="#f59e0b",o.beginPath(),o.arc(h.bay.x,h.bay.z,7.5,0,Math.PI*2),o.fill();for(const h of Fs)o.fillStyle=h.color,o.beginPath(),o.arc(h.x,h.z,7,0,Math.PI*2),o.fill();if(i){const h=9+Math.sin(performance.now()*.008)*3.5;o.strokeStyle="#22c55e",o.lineWidth=3.5,o.beginPath(),o.arc(i.x,i.z,h,0,Math.PI*2),o.stroke()}o.fillStyle="#fde047";for(const h of r)o.beginPath(),o.arc(h.x,h.z,3.2,0,Math.PI*2),o.fill();e.trailer&&(o.save(),o.translate(e.trailer.x,e.trailer.z),o.rotate(-e.trailer.yaw),o.fillStyle=e.trailer.coupled?"#38bdf8":"#f59e0b",o.fillRect(-3.2,-7.5,6.4,15),o.restore()),o.restore(),o.save(),o.translate(a*.5,c*.66),o.fillStyle="#ef4444",o.strokeStyle="#ffffff",o.lineWidth=1.6,o.beginPath(),o.moveTo(0,-10),o.lineTo(7,8),o.lineTo(0,4),o.lineTo(-7,8),o.closePath(),o.fill(),o.stroke(),o.restore()}}class G_{constructor(){this.elLevel=document.getElementById("hud-level"),this.elXp=document.getElementById("hud-xp"),this.elMoney=document.getElementById("hud-money"),this.elTime=document.getElementById("hud-time"),this.elWeather=document.getElementById("hud-weather"),this.elJobStatus=document.getElementById("job-status-text"),this.elSpeed=document.getElementById("hud-speed"),this.elGear=document.getElementById("hud-gear"),this.barRpm=document.getElementById("bar-rpm"),this.valRpm=document.getElementById("val-rpm"),this.barFuel=document.getElementById("bar-fuel"),this.valFuel=document.getElementById("val-fuel"),this.barFatigue=document.getElementById("bar-fatigue"),this.valFatigue=document.getElementById("val-fatigue"),this.barTruckDmg=document.getElementById("bar-truck-dmg"),this.valTruckDmg=document.getElementById("val-truck-dmg"),this.barCargoDmg=document.getElementById("bar-cargo-dmg"),this.valCargoDmg=document.getElementById("val-cargo-dmg"),this.rowCargoDmg=document.getElementById("cargo-dmg-row"),this.indEngine=document.getElementById("ind-engine"),this.indPark=document.getElementById("ind-park"),this.indLeft=document.getElementById("ind-left"),this.indRight=document.getElementById("ind-right"),this.indLights=document.getElementById("ind-lights"),this.indCruise=document.getElementById("ind-cruise"),this.indWiper=document.getElementById("ind-wiper"),this.indTrailer=document.getElementById("ind-trailer"),this.indCam=document.getElementById("ind-cam"),this.elFatigueOverlay=document.getElementById("fatigue-overlay"),this.elPrompt=document.getElementById("action-prompt"),this.elPromptText=document.getElementById("action-prompt-text"),this.elPromptSub=document.getElementById("action-prompt-sub"),this.elPromptButtons=document.getElementById("action-prompt-buttons"),this.elToastContainer=document.getElementById("toast-container"),this._lastPromptKey=""}toast(e,t="info"){const n=document.createElement("div");n.className=`toast ${t}`,n.textContent=e,this.elToastContainer.appendChild(n),setTimeout(()=>{n.style.opacity="0",n.style.transition="opacity 0.3s",setTimeout(()=>n.remove(),320)},3600)}setPrompt(e){if(!e){this._lastPromptKey!==""&&(this._lastPromptKey="",this.elPrompt.classList.add("hidden"));return}const t=`${e.text}|${e.sub||""}|${e.ready?"1":"0"}|${e.buttonLabel||""}`;if(t!==this._lastPromptKey&&(this._lastPromptKey=t,this.elPrompt.classList.remove("hidden"),this.elPrompt.classList.toggle("ready",!!e.ready),this.elPromptText.textContent=e.text,this.elPromptSub.textContent=e.sub||"",this.elPromptButtons.innerHTML="",e.buttonLabel&&e.onButtonClick)){const n=document.createElement("button");n.className="btn-action amber",n.textContent=e.buttonLabel,n.onclick=e.onButtonClick,this.elPromptButtons.appendChild(n)}}update(e,t,n,i,r,o,a){const c=e.data;if(this.elLevel.textContent=String(c.level),this.elXp.textContent=`${c.xp} / ${e.getXpForNextLevel(c.level)}`,this.elMoney.textContent=`$${c.money.toLocaleString("en-US")}`,this.elTime.textContent=i.getFormattedTime(),this.elWeather.textContent=i.getWeatherLabel(),!a)this.elJobStatus.textContent="Chưa nhận đơn hàng — Nhấn [J] để mở Sàn nhận đơn";else if(a.phase==="pickup")this.elJobStatus.textContent=`📦 ${a.name} · Tới ${a.fromDepot.shortName} để móc rơ-moóc [T]`;else{const g=Math.floor(a.timeLeftSec/60),m=Math.floor(a.timeLeftSec%60);this.elJobStatus.textContent=`🚛 ${a.name} (${(a.massKg/1e3).toFixed(1)}t) → ${a.toDepot.shortName} · Hạn: ${g}:${String(m).padStart(2,"0")}`}const l=Math.round(t.getSpeedKmh());this.elSpeed.textContent=String(l),this.elSpeed.classList.toggle("overspeed",l>o.speedLimit+6);const h=t.getCurrentGearLabel();this.elGear.textContent=t.manualMode?`${h} (M)`:h,this.elGear.className="gear-badge",t.gearMode==="R"?this.elGear.classList.add("reverse"):t.gearMode==="N"&&this.elGear.classList.add("neutral");const u=Math.min(100,t.rpm/2400*100);this.barRpm.style.width=`${u}%`,this.valRpm.textContent=String(Math.round(t.rpm));const f=Math.round(c.fuel);this.barFuel.style.width=`${f}%`,this.valFuel.textContent=`${f}%`;const p=Math.round(c.fatigue);this.barFatigue.style.width=`${p}%`,this.valFatigue.textContent=`${p}%`;const _=Math.round(c.truckDamage);this.barTruckDmg.style.width=`${_}%`,this.valTruckDmg.textContent=`${_}%`,this.rowCargoDmg.style.opacity=a?"1":"0.4";const x=Math.round(t.cargoDamage);if(this.barCargoDmg.style.width=`${x}%`,this.valCargoDmg.textContent=`${x}%`,c.fatigue>72){const g=.5+.5*Math.sin(performance.now()*.0025),m=(c.fatigue-72)/28*(.45+g*.45);this.elFatigueOverlay.style.opacity=String(Math.min(.9,m))}else this.elFatigueOverlay.style.opacity="0";this.indEngine.className=`ind ${t.engineOn?"active-green":""}`,this.indPark.className=`ind ${t.handbrake?"active-red":""}`,this.indLeft.className=`ind ${t.signalLeft&&t.blinkerLit?"active-amber":""}`,this.indRight.className=`ind ${t.signalRight&&t.blinkerLit?"active-amber":""}`,this.indLights.className=`ind ${t.lightsOn?"active-blue":""}`,this.indCruise.className=`ind ${t.cruiseControl?"active-green":""}`,this.indCruise.textContent=t.cruiseControl?`CRUISE ${t.cruiseTargetKmh}`:"CRUISE",this.indWiper.className=`ind ${t.wipersOn?"active-blue":""}`,this.indTrailer.className=`ind ${n.trailer&&n.trailer.coupled?"active-green":""}`,this.indCam.textContent=r.getModeName()}}const V_=[{name:"Xanh Euro",hex:"#1d4ed8"},{name:"Đỏ Scania",hex:"#dc2626"},{name:"Vàng Hổ Phách",hex:"#d97706"},{name:"Xanh Lá Rừng",hex:"#15803d"},{name:"Trắng Ngọc Trai",hex:"#f1f5f9"},{name:"Đen Bóng Đêm",hex:"#1e293b"},{name:"Tím Royal",hex:"#7c3aed"}];class W_{constructor(e){this.input=e,this.backdrop=document.getElementById("modal-backdrop"),this.title=document.getElementById("modal-title"),this.body=document.getElementById("modal-body"),this.closeBtn=document.getElementById("modal-close-btn"),this.closeBtn.addEventListener("click",()=>this.close()),this.backdrop.addEventListener("click",t=>{t.target===this.backdrop&&this.close()})}isOpen(){return!this.backdrop.classList.contains("hidden")}open(e,t){this.title.textContent=e,this.body.innerHTML="",t(this.body),this.backdrop.classList.remove("hidden"),this.input.isModalOpen=!0}close(){this.backdrop.classList.add("hidden"),this.input.isModalOpen=!1}openJobMarket(e,t,n){this.open("📋 Sàn Nhận Đơn Hàng (Job Market)",i=>{if(e.activeJob){const r=e.activeJob,o=document.createElement("div");o.className="job-card",o.style.borderColor="#f59e0b",o.innerHTML=`
          <div>
            <div class="job-title">Đang thực hiện: ${r.name} <span class="job-tag tag-${r.category}">${r.tag}</span></div>
            <div class="job-meta">
              Tuyến: <strong>${r.fromDepot.name}</strong> → <strong>${r.toDepot.name}</strong><br/>
              Trọng lượng: ${(r.massKg/1e3).toFixed(1)} tấn · Tiền công dự kiến: $${r.basePay.toLocaleString()}
            </div>
          </div>
          <div>
            <button class="btn-action gray" id="btn-cancel-job">Hủy chuyến</button>
          </div>
        `,i.appendChild(o),o.querySelector("#btn-cancel-job").onclick=()=>{n(),this.close()}}for(const r of e.availableJobs){const o=document.createElement("div");o.className="job-card";const a=Math.floor(r.deadlineSec/60);o.innerHTML=`
          <div>
            <div class="job-title">
              ${r.name}
              <span class="job-tag tag-${r.category}">${r.tag}</span>
            </div>
            <div class="job-meta">
              📍 <strong>${r.fromDepot.shortName}</strong> → 🏁 <strong>${r.toDepot.shortName}</strong><br/>
              📏 ${r.distanceKm} km · ⚖️ ${(r.massKg/1e3).toFixed(1)} tấn · ⏱️ Hạn ${a} phút
            </div>
          </div>
          <div class="job-reward-box">
            <div class="job-pay">$${r.basePay.toLocaleString()}</div>
            <div class="job-xp">+${r.baseXp} XP</div>
            <button class="btn-action green" ${e.activeJob?"disabled":""}>Nhận đơn</button>
          </div>
        `,o.querySelector("button").onclick=()=>{t(r.id),this.close()},i.appendChild(o)}})}openDeliverySummary(e){this.open("🏁 Hoàn Thành Giao Hàng!",t=>{t.innerHTML=`
        <div class="summary-row"><span>Hàng hóa</span><strong>${e.jobName}</strong></div>
        <div class="summary-row"><span>Tuyến đường</span><strong>${e.route} (${e.distanceKm} km)</strong></div>
        <div class="summary-row"><span>Tiền công cơ bản</span><strong>+$${e.basePay.toLocaleString()}</strong></div>
        <div class="summary-row"><span>Thưởng tự lùi đỗ rơ-moóc</span><strong style="color:#4ade80">${e.manualParked?`+$${e.parkingCashBonus} & +${e.parkingXpBonus} XP`:"Bỏ qua đỗ xe ($0)"}</strong></div>
        <div class="summary-row"><span>Phạt hư hại hàng (${e.cargoDmg}%)</span><strong style="color:#f87171">-$${e.damagePenalty.toLocaleString()}</strong></div>
        ${e.latePenalty>0?`<div class="summary-row"><span>Phạt trễ hạn</span><strong style="color:#f87171">-$${e.latePenalty.toLocaleString()}</strong></div>`:""}
        <div class="summary-row total"><span>Tổng thu nhập</span><span>+$${e.totalPay.toLocaleString()} · +${e.totalXp} XP</span></div>
        ${e.leveledUp?`<div style="padding:10px;background:rgba(56,189,248,0.18);border-radius:10px;text-align:center;font-weight:700;color:#7dd3fc;">🎉 CHÚC MỪNG LÊN CẤP ${e.newLevel}! Giá cước đơn hàng tăng +12%!</div>`:""}
        <div style="display:flex;justify-content:flex-end;margin-top:8px;">
          <button class="btn-action green" id="btn-summary-ok">Tiếp tục lái xe</button>
        </div>
      `,t.querySelector("#btn-summary-ok").onclick=()=>this.close()})}openGasStation(e,t,n){const i=t.getSpecs(),r=Math.max(0,100-e.data.fuel),o=Math.round(r/100*i.fuelCapacityL),a=Math.round(o*1.65);this.open("⛽ Trạm Xăng EuroFuel",c=>{c.innerHTML=`
        <div class="summary-row"><span>Dung tích bình dầu</span><strong>${i.fuelCapacityL} Lít</strong></div>
        <div class="summary-row"><span>Nhiên liệu hiện tại</span><strong>${Math.round(e.data.fuel)}%</strong></div>
        <div class="summary-row"><span>Cần đổ thêm</span><strong>${o} Lít ($1.65/L)</strong></div>
        <div class="summary-row total"><span>Chi phí đổ đầy bình</span><span>$${a.toLocaleString()}</span></div>
        <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:10px;">
          <button class="btn-action gray" id="btn-gas-close">Đóng</button>
          <button class="btn-action green" id="btn-gas-fill" ${o<1||e.data.money<a?"disabled":""}>Đổ đầy bình ($${a})</button>
        </div>
      `,c.querySelector("#btn-gas-close").onclick=()=>this.close(),c.querySelector("#btn-gas-fill").onclick=()=>{n(a),this.close()}})}openRestStop(e,t){this.open("🛏️ Trạm Dừng Nghỉ Cao Tốc",n=>{n.innerHTML=`
        <div class="summary-row"><span>Độ mệt mỏi hiện tại</span><strong>${Math.round(e.data.fatigue)}%</strong></div>
        <div class="summary-row"><span>Thời gian nghỉ ngơi</span><strong>+4 giờ (Hồi phục 100% thể lực)</strong></div>
        <div class="summary-row"><span>Phí đỗ xe & nhà nghỉ</span><strong>$80</strong></div>
        <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:12px;">
          <button class="btn-action gray" id="btn-rest-close">Đóng</button>
          <button class="btn-action green" id="btn-rest-go" ${e.data.money<80?"disabled":""}>Ngủ nghỉ ($80)</button>
        </div>
      `,n.querySelector("#btn-rest-close").onclick=()=>this.close(),n.querySelector("#btn-rest-go").onclick=()=>{t(80),this.close()}})}openGarage(e,t,n){const i=()=>{this.open("🔧 Gara Sửa Chữa & Độ Xe TruckTech",r=>{const o=e.data,a=t.getSpecs(),c=Math.round(o.truckDamage*25),l=document.createElement("div");l.className="job-card",l.innerHTML=`
          <div>
            <div class="job-title">🛠️ Sửa chữa thân vỏ & động cơ</div>
            <div class="job-meta">Hư hại hiện tại: <strong>${Math.round(o.truckDamage)}%</strong> (Hư hại cao làm yếu động cơ)</div>
          </div>
          <button class="btn-action green" id="btn-repair" ${c<=0||o.money<c?"disabled":""}>
            ${c<=0?"Xe hoàn hảo":`Sửa toàn bộ ($${c.toLocaleString()})`}
          </button>
        `,l.querySelector("#btn-repair").onclick=()=>{e.addMoney(-c),o.truckDamage=0,e.save(),n("🔧 Đã sửa xe về trạng thái 100%!"),i()},r.appendChild(l);const h=[{key:"engine",label:"⚡ Động cơ",max:4,cost:o.upgrades.engine*2200,desc:`Hiện tại: ${a.engineHp} HP (+110 HP/cấp)`},{key:"gearbox",label:"⚙️ Hộp số",max:3,cost:o.upgrades.gearbox*1800,desc:`Tốc độ tối đa: ${Math.round(a.maxSpeedMs*3.6)} km/h`},{key:"fuelTank",label:"⛽ Bình dầu lớn",max:3,cost:o.upgrades.fuelTank*1400,desc:`Dung tích: ${a.fuelCapacityL} Lít (+300L/cấp)`},{key:"brakes",label:"🛑 Hệ thống phanh",max:3,cost:o.upgrades.brakes*1500,desc:`Cấp ${o.upgrades.brakes}/3 · Giảm quãng đường phanh`}],u=document.createElement("div");u.className="upgrade-grid";for(const _ of h){const x=o.upgrades[_.key],g=x>=_.max,m=document.createElement("div");m.className="upgrade-card",m.innerHTML=`
            <div style="font-weight:700;font-size:14px;">${_.label} (Cấp ${x}/${_.max})</div>
            <div style="font-size:12px;color:#94a3b8;">${_.desc}</div>
            <button class="btn-action" ${g||o.money<_.cost?"disabled":""}>
              ${g?"Đạt tối đa":`Nâng cấp ($${_.cost.toLocaleString()})`}
            </button>
          `,m.querySelector("button").onclick=()=>{e.addMoney(-_.cost),o.upgrades[_.key]+=1,e.save(),n(`✅ Đã nâng cấp ${_.label} lên cấp ${o.upgrades[_.key]}!`),i()},u.appendChild(m)}r.appendChild(u);const f=document.createElement("div");f.className="upgrade-card",f.innerHTML='<div style="font-weight:700;font-size:14px;">🎨 Sơn Ngoại Thất Đầu Kéo (Miễn phí)</div>';const p=document.createElement("div");p.className="color-swatches";for(const _ of V_){const x=document.createElement("button");x.className=`swatch ${o.truckColor.toLowerCase()===_.hex.toLowerCase()?"active":""}`,x.style.background=_.hex,x.title=_.name,x.onclick=()=>{t.setPaintColor(_.hex),n(`🎨 Đã đổi màu sơn: ${_.name}`),i()},p.appendChild(x)}f.appendChild(p),r.appendChild(f)})};i()}openHelp(){this.open("❓ Hướng Dẫn Điều Khiển & Quy Trình Chơi",e=>{e.innerHTML=`
        <div style="font-size:13px;color:#cbd5e1;line-height:1.5;margin-bottom:6px;">
          <strong>Quy trình 1 chuyến hàng:</strong> Nhấn <kbd>J</kbd> chọn đơn → Lái tới kho nhận, lùi đầu kéo vào đầu rơ-moóc và nhấn <kbd>T</kbd> để móc → Chạy theo tuyến xanh trên GPS tới điểm giao → Lùi rơ-moóc vào ô phát sáng (hoặc bấm Bỏ qua đỗ xe) và nhấn <kbd>Enter</kbd> để nhận tiền & XP!
        </div>
        <div class="keys-grid">
          <div class="key-item"><span>Ga / Phanh / Lùi</span><span><kbd>W</kbd> <kbd>S</kbd> / <kbd>↑</kbd> <kbd>↓</kbd></span></div>
          <div class="key-item"><span>Đánh lái trái / phải</span><span><kbd>A</kbd> <kbd>D</kbd> / <kbd>←</kbd> <kbd>→</kbd></span></div>
          <div class="key-item"><span>Phanh tay</span><kbd>Space</kbd></div>
          <div class="key-item"><span>Phanh động cơ</span><kbd>B</kbd></div>
          <div class="key-item"><span>Khởi động / Tắt máy</span><kbd>E</kbd></div>
          <div class="key-item"><span>Móc / Tháo rơ-moóc</span><kbd>T</kbd></div>
          <div class="key-item"><span>Tương tác (Xăng / Gara / Giao hàng)</span><kbd>Enter</kbd></div>
          <div class="key-item"><span>Bơm dầu nhanh tại trạm xăng</span><span>Giữ <kbd>F</kbd></span></div>
          <div class="key-item"><span>Gọi cứu hộ về trạm xăng</span><kbd>F7</kbd></div>
          <div class="key-item"><span>Mở Menu chính (Tiếp tục / Chơi mới)</span><kbd>ESC</kbd></div>
          <div class="key-item"><span>Mở Sàn nhận đơn (Job Market)</span><kbd>J</kbd></div>
          <div class="key-item"><span>Xi-nhan trái / phải</span><span><kbd>[</kbd> <kbd>]</kbd></span></div>
          <div class="key-item"><span>Đèn chiếu sáng (bắt buộc ban đêm)</span><kbd>L</kbd></div>
          <div class="key-item"><span>Còi hơi xe tải</span><kbd>H</kbd></div>
          <div class="key-item"><span>Cần gạt mưa</span><kbd>P</kbd></div>
          <div class="key-item"><span>Ga tự động (Cruise Control)</span><kbd>C</kbd></div>
          <div class="key-item"><span>Đổi Số Tự động / Số Sàn</span><span><kbd>M</kbd> (<kbd>Q</kbd>/<kbd>R</kbd> sang số)</span></div>
          <div class="key-item"><span>Đổi 4 góc nhìn Camera</span><span><kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> <kbd>4</kbd></span></div>
          <div class="key-item"><span>Xoay Camera góc nhìn thứ 3</span><span>Kéo Chuột + Cuộn</span></div>
        </div>
      `})}}class X_{constructor(){this.nearbyPoi=null,this.activeRoute=null,this.routeTimer=0,this.autoSaveTimer=0,this.lastRainState=!1,this.isMenuOpen=!1,this.sessionStarted=!1,this.stuckTimer=0,this.rescueBannerVisible=!1,this.refuelHoldAccum=0}async init(){const e=document.getElementById("game-container"),t=document.getElementById("loading-overlay"),n=document.getElementById("loading-status"),i=document.getElementById("loading-fill");this.engine=new x0(e),this.assetManager=new y_(this.engine.renderer);const r=await this.assetManager.loadAll((o,a)=>{i&&(i.style.width=`${o}%`),n&&(n.textContent=`${a} (${o}%)`)});this.save=new S_,this.input=new b_(this.engine.renderer.domElement),this.audio=new E_,this.hud=new G_,this.modals=new W_(this.input),this.gpsAdvisor=new H_,this.collisionWorld=new w_,this.environment=new R_(this.engine.scene,r),this.world=new L_(this.engine.scene,this.collisionWorld,r),this.physics=new A_(this.collisionWorld),this.vehicle=new D_(this.engine.scene,this.physics,this.save,this.audio,r),this.cameraCtrl=new T_(this.engine.camera,this.engine.renderer,this.engine.scene),this.traffic=new O_(this.engine.scene,r.aiCarGltfs),this.gpsRouter=new B_,this.jobs=new z_(this.save,this.vehicle,this.gpsRouter,this.audio),this.laws=new k_(this.save,this.audio,o=>this.hud.toast(o,"fine")),this._bindActions(),this._bindMainMenu(),this._startLoop(),t&&(t.classList.add("fade-out"),setTimeout(()=>t.remove(),450)),this.openMainMenu(!1),window.addEventListener("beforeunload",()=>{this.sessionStarted&&this.save.save(this.physics)})}_bindMainMenu(){this.elMenuOverlay=document.getElementById("main-menu-overlay"),this.elMenuSummary=document.getElementById("menu-save-summary"),this.btnMenuContinue=document.getElementById("btn-menu-continue"),this.btnMenuNew=document.getElementById("btn-menu-new"),this.btnMenuRescue=document.getElementById("btn-menu-rescue"),this.btnMenuHelp=document.getElementById("btn-menu-help"),this.elRescueBanner=document.getElementById("rescue-banner"),this.elRescueReason=document.getElementById("rescue-reason"),this.btnRescueNow=document.getElementById("btn-rescue-now"),this.btnMenuContinue.onclick=()=>{this.audio.unlock(),this.sessionStarted=!0,this.closeMainMenu(),this.hud.toast("▶ Đã tiếp tục hành trình! Nhấn [J] mở Sàn nhận đơn.","success")},this.btnMenuNew.onclick=()=>{this.audio.unlock(),this.save.reset(),this.jobs.cancelJob(),this.jobs.refreshMarket(),this.activeRoute=null,this.vehicle.resetToSpawn(),this.stuckTimer=0,this._setRescueBanner(!1),this.sessionStarted=!0,this.closeMainMenu(),this.hud.toast("✨ Đã tạo game mới! Chúc bạn thượng lộ bình an.","success")},this.btnMenuRescue.onclick=()=>{this.closeMainMenu(),this.triggerRoadsideAssistance()},this.btnMenuHelp.onclick=()=>{this.closeMainMenu(),this.modals.openHelp()},this.btnRescueNow.onclick=()=>this.triggerRoadsideAssistance()}openMainMenu(e=!0){this.sessionStarted&&this.save.save(this.physics),this.isMenuOpen=!0,this.input.isModalOpen=!0;const t=this.save.hasSave()||this.sessionStarted;if(this.btnMenuContinue.classList.toggle("hidden",!t),this.btnMenuContinue.textContent=e&&this.sessionStarted?"▶ Tiếp tục lái xe (Resume)":"▶ Tiếp tục chơi (Continue)",this.btnMenuRescue.classList.toggle("hidden",!this.sessionStarted),t){const n=this.save.data;this.elMenuSummary.textContent=`💾 Tiến trình đã lưu: Cấp ${n.level} · $${n.money.toLocaleString("en-US")} · ⛽ ${Math.round(n.fuel)}% dầu · ${n.completedJobs} chuyến hoàn thành`,this.elMenuSummary.classList.remove("hidden")}else this.elMenuSummary.classList.add("hidden");this.elMenuOverlay.classList.remove("hidden")}closeMainMenu(){this.isMenuOpen=!1,this.elMenuOverlay.classList.add("hidden"),this.modals.isOpen()||(this.input.isModalOpen=!1)}triggerRoadsideAssistance(){const e=Fs.filter(o=>o.type==="fuel");if(e.length===0)return;let t=e[0],n=1/0;for(const o of e){const a=Math.hypot(this.physics.x-o.x,this.physics.z-o.z);a<n&&(n=a,t=o)}const i=this.save.data.money>=200?200:0;i>0&&this.save.addMoney(-i),this.save.data.fuel=Math.max(this.save.data.fuel,30),this.vehicle.teleportToGasStation(t),this.save.save(this.physics),this.stuckTimer=0,this._setRescueBanner(!1),this.audio.playAirBrakeHiss();const r=i>0?`Phí cứu hộ -$${i}`:"Miễn phí hỗ trợ";this.hud.toast(`🚑 Đã kéo xe về ${t.name}, bơm tạm 30% dầu (${r}). Nhấn [Enter] hoặc giữ [F] để đổ đầy!`,"success")}_setRescueBanner(e,t=""){e===this.rescueBannerVisible&&!t||(this.rescueBannerVisible=e,this.elRescueBanner.classList.toggle("hidden",!e),e&&t&&(this.elRescueReason.textContent=t))}_bindActions(){const e=()=>this.audio.unlock();window.addEventListener("keydown",e,{once:!0}),window.addEventListener("mousedown",e,{once:!0}),document.getElementById("btn-open-jobs").onclick=()=>this._openJobsModal(),document.getElementById("btn-rescue-top").onclick=()=>this.triggerRoadsideAssistance(),document.getElementById("btn-open-menu").onclick=()=>this.openMainMenu(!0),document.getElementById("btn-toggle-weather").onclick=()=>{this.environment.cycleWeatherOrTime(),this.hud.toast(`Thời tiết / Giờ: ${this.environment.getFormattedTime()} · ${this.environment.getWeatherLabel()}`)},this.input.onAction("escape",()=>{this.modals.isOpen()?this.modals.close():this.isMenuOpen&&this.sessionStarted?this.closeMainMenu():this.isMenuOpen||this.openMainMenu(!0)}),this.input.onAction("rescue",()=>this.triggerRoadsideAssistance()),this.input.onAction("jobs",()=>this._openJobsModal()),this.input.onAction("help",()=>this.modals.openHelp()),this.input.onAction("engine",()=>{const t=this.vehicle.toggleEngine();this.hud.toast(t.msg,t.ok?"info":"warn")}),this.input.onAction("handbrake",()=>{const t=this.vehicle.toggleHandbrake();this.hud.toast(t?"🅿️ Đã kéo phanh tay":"🟢 Đã nhả phanh tay")}),this.input.onAction("lights",()=>{const t=this.vehicle.toggleLights();this.hud.toast(t?"💡 Đã bật đèn pha":"Đèn pha: Tắt")}),this.input.onAction("wiper",()=>{const t=this.vehicle.toggleWipers();this.hud.toast(t?"Cần gạt mưa: Bật":"Cần gạt mưa: Tắt")}),this.input.onAction("signalLeft",()=>this.vehicle.toggleSignal("left")),this.input.onAction("signalRight",()=>this.vehicle.toggleSignal("right")),this.input.onAction("hornDown",()=>this.audio.setHorn(!0)),this.input.onAction("hornUp",()=>this.audio.setHorn(!1)),this.input.onAction("cruise",()=>{const t=this.vehicle.toggleCruise();t.active?this.hud.toast(`Ga tự động (Cruise): ${t.target} km/h`,"success"):this.hud.toast("Ga tự động: Tắt")}),this.input.onAction("gearMode",()=>{const t=this.vehicle.toggleManualMode();this.hud.toast(t?"⚙️ Chế độ Số Sàn (Q: Giảm số / R: Tăng số)":"⚙️ Chế độ Hộp Số Tự Động")}),this.input.onAction("shiftUp",()=>this.vehicle.shiftUp()),this.input.onAction("shiftDown",()=>this.vehicle.shiftDown()),this.input.onAction("camera",t=>{this.cameraCtrl.setMode(t,this.vehicle),this.hud.toast(this.cameraCtrl.getModeName())}),this.input.onAction("couple",()=>{if(this.jobs.getDropoffStatus(this.physics).aligned){this._finishDelivery(!0);return}const n=this.vehicle.tryCoupleOrUncouple();this.hud.toast(n.msg,n.changed?"success":"warn"),this.routeTimer=0}),this.input.onAction("interact",()=>{if(this.jobs.getDropoffStatus(this.physics).aligned){this._finishDelivery(!0);return}this.nearbyPoi&&this._openPoiModal(this.nearbyPoi)})}_openJobsModal(){this.modals.openJobMarket(this.jobs,e=>{const t=this.jobs.acceptJob(e);t&&(this.routeTimer=0,this.hud.toast(`📦 Đã nhận đơn: ${t.name}! Đi tới ${t.fromDepot.shortName} để móc rơ-moóc [T].`,"success"))},()=>{this.jobs.cancelJob(),this.activeRoute=null,this.hud.toast("Đã hủy chuyến hàng hiện tại.","warn")})}_finishDelivery(e){const t=this.jobs.completeDelivery(e);t&&(this.activeRoute=null,this.hud.setPrompt(null),this.save.save(this.physics),this.modals.openDeliverySummary(t))}_openPoiModal(e){e.type==="fuel"?this.modals.openGasStation(this.save,this.vehicle,t=>{this.save.addMoney(-t),this.save.data.fuel=100,this.save.save(this.physics),this.hud.toast("⛽ Đã đổ đầy bình nhiên liệu!","success")}):e.type==="garage"?this.modals.openGarage(this.save,this.vehicle,t=>this.hud.toast(t,"success")):e.type==="rest"&&this.modals.openRestStop(this.save,t=>{this.save.addMoney(-t),this.save.data.fatigue=0,this.save.save(this.physics),this.environment.advanceHours(4),this.hud.toast("🛏️ Đã ngủ nghỉ 4 giờ — Thể lực hồi phục 100%!","success")})}_updatePrompts(){if(this.jobs.activeJob&&this.jobs.activeJob.phase==="pickup"&&this.physics.trailer){const e=this.physics.canCouple();if(e.dist<22){e.ok?this.hud.setPrompt({text:"🔗 Sẵn sàng móc rơ-moóc! Nhấn [T] để kết nối",sub:"Khớp nối đầu kéo đã thẳng hàng với chốt rơ-moóc",ready:!0}):this.hud.setPrompt({text:`🚛 Lùi đầu kéo khớp vào đầu rơ-moóc (${e.dist.toFixed(1)}m)`,sub:"Nhấn [3] (Cam trên cao) hoặc [4] (Cam khớp nối) để căn dễ hơn · Sau đó nhấn [T]",ready:!1});return}}if(this.jobs.activeJob&&this.jobs.activeJob.phase==="delivering"){const e=this.jobs.getDropoffStatus(this.physics);if(e.aligned){this.hud.setPrompt({text:"✅ Rơ-moóc đã vào đúng ô đỗ! Nhấn [Enter] hoặc [T] để trả hàng",sub:"Nhận ngay thưởng tự lùi đỗ: +$250 & +150 XP!",ready:!0});return}else if(e.inYard){this.hud.setPrompt({text:`🅿️ Đưa rơ-moóc vào ô phát sáng (còn ${e.dist.toFixed(1)}m)`,sub:"Gợi ý: Nhấn [3] để nhìn từ trên cao khi lùi rơ-moóc",ready:!1,buttonLabel:"⚡ Bỏ qua đỗ xe (Auto-Park)",onButtonClick:()=>this._finishDelivery(!1)});return}}this.nearbyPoi=null;for(const e of Fs)if(Math.hypot(this.physics.x-e.x,this.physics.z-e.z)<e.radius){this.nearbyPoi=e,this.hud.setPrompt({text:`${e.icon} ${e.name} — Nhấn [Enter] để tương tác`,sub:e.type==="fuel"?"Nhấn [Enter] để đổ đầy bình, hoặc giữ phím [F] để bơm dầu trực tiếp":e.type==="garage"?"Sửa xe, nâng cấp động cơ & đổi màu sơn":"Nghỉ ngơi hồi phục thể lực",ready:!0});return}this.hud.setPrompt(null)}_startLoop(){let e=performance.now(),t=0;const n=1/60,i=r=>{requestAnimationFrame(i);const o=Math.min(.05,(r-e)/1e3);if(e=r,this.modals.isOpen()||this.isMenuOpen)this.isMenuOpen&&this.cameraCtrl.mode===2&&(this.cameraCtrl.orbitYaw+=o*.14);else for(t+=o;t>=n;)this._fixedUpdate(n),t-=n;this.cameraCtrl.update(o,this.physics,this.input,this.vehicle),this.engine.render();const c=M_(this.physics.x,this.physics.z),l=this.jobs.getActiveTarget();this.gpsAdvisor.update(this.physics,c,this.activeRoute,l,this.traffic.vehicles),this.hud.update(this.save,this.vehicle,this.physics,this.environment,this.cameraCtrl,c,this.jobs.activeJob)};requestAnimationFrame(i)}_fixedUpdate(e){this.environment.update(e,this.physics.x,this.physics.z);const t=this.environment.weather==="rain";if(t!==this.lastRainState&&(this.lastRainState=t,this.world.updateWetness(t)),this.world.update(e),this.traffic.update(e,this.world,this.physics),this.vehicle.update(e,this.input,this.traffic.vehicles,this.environment.getGripMultiplier(),this.jobs.activeJob,i=>{i.tag==="traffic"?this.laws.notifyTrafficCollision():this.hud.toast("💥 Va chạm! Xe & hàng hóa bị hư hại nhẹ.","warn")},t),this.nearbyPoi&&this.nearbyPoi.type==="fuel"&&this.input.holdRefuel&&this.save.data.fuel<99.9){const i=this.vehicle.getSpecs(),r=28*e,o=Math.min(r,100-this.save.data.fuel),c=o/100*i.fuelCapacityL*1.65;if(this.save.data.money>=Math.ceil(c)&&(this.save.data.fuel=Math.min(100,this.save.data.fuel+o),this.refuelHoldAccum+=c,this.refuelHoldAccum>=1)){const l=Math.floor(this.refuelHoldAccum);this.save.addMoney(-l),this.refuelHoldAccum-=l}}const n=this.vehicle.getSpeedKmh();if(this.save.data.fuel<=.1?this._setRescueBanner(!0,"⛽ Xe đã cạn sạch nhiên liệu! Gọi cứu hộ về trạm xăng gần nhất."):((this.input.throttle>.5||this.input.brake>.5)&&!this.vehicle.handbrake&&this.vehicle.engineOn&&n<1.2?this.stuckTimer+=e:this.stuckTimer=Math.max(0,this.stuckTimer-e*2),this.stuckTimer>4?this._setRescueBanner(!0,"⚠️ Xe đang bị kẹt! Bấm nút hoặc nhấn [F7] để kéo xe về trạm xăng."):this.rescueBannerVisible&&n>6&&this._setRescueBanner(!1)),this.jobs.update(e,this.physics,this.world),this.laws.update(e,this.vehicle,this.physics,this.world,this.environment),this._updatePrompts(),this.routeTimer-=e,this.routeTimer<=0){this.routeTimer=.45;const i=this.jobs.getActiveTarget();i?this.activeRoute=this.gpsRouter.computeRoute(this.physics.x,this.physics.z,i.x,i.z,i.nodeId):this.activeRoute=null}this.autoSaveTimer+=e,this.autoSaveTimer>=6&&(this.autoSaveTimer=0,this.save.save(this.physics))}}window.addEventListener("DOMContentLoaded",()=>{const s=new X_;window.__euroHaul=s,s.init()});
