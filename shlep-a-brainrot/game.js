(()=>{var du=Object.defineProperty;var bp=(i,t,e)=>t in i?du(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var Ap=(i,t)=>{for(var e in t)du(i,e,{get:t[e],enumerable:!0})};var Ut=(i,t,e)=>bp(i,typeof t!="symbol"?t+"":t,e);var Mp=0,pu=1,Sp=2;var vf=1,Ul=2,pi=3,Gi=0,Ye=1,zn=2,ki=0,ir=1,mu=2,gu=3,xu=4,wp=5,hs=100,Ep=101,Tp=102,Cp=103,Rp=104,Dp=200,Lp=201,Ip=202,Pp=203,yc=204,_c=205,Bp=206,Up=207,Np=208,Op=209,zp=210,kp=211,Vp=212,Hp=213,Gp=214,vc=0,Fc=1,bc=2,ar=3,Ac=4,Mc=5,Sc=6,wc=7,Nl=0,Wp=1,Xp=2,Vi=0,qp=1,Yp=2,Zp=3,$p=4,Jp=5,Kp=6,jp=7;var Ff=300,cr=301,lr=302,Ec=303,Tc=304,Va=306,co=1e3,fs=1001,Cc=1002,un=1003,Qp=1004;var Ho=1005;var ti=1006,k0=1007;var ds=1008;var yi=1009,bf=1010,Af=1011,lo=1012,Ol=1013,ps=1014,ei=1015,mo=1016,zl=1017,kl=1018,hr=1020,Mf=35902,Sf=1021,wf=1022,kn=1023,Ef=1024,Tf=1025,sr=1026,ur=1027,Vl=1028,Hl=1029,Cf=1030,Gl=1031;var Wl=1033,pa=33776,ma=33777,ga=33778,xa=33779,Rc=35840,Dc=35841,Lc=35842,Ic=35843,Pc=36196,Bc=37492,Uc=37496,Nc=37808,Oc=37809,zc=37810,kc=37811,Vc=37812,Hc=37813,Gc=37814,Wc=37815,Xc=37816,qc=37817,Yc=37818,Zc=37819,$c=37820,Jc=37821,ya=36492,Kc=36494,jc=36495,Rf=36283,Qc=36284,tl=36285,el=36286;var _a=2300,nl=2301,V0=2302,yu=2400,_u=2401,vu=2402;var t1=3200,e1=3201;var Df=0,n1=1,Oi="",Be="srgb",_r="srgb-linear",Ha="linear",re="srgb";var Ns=7680;var Fu=519,i1=512,s1=513,r1=514,Lf=515,o1=516,a1=517,c1=518,l1=519,il=35044;var bu="300 es",gi=2e3,va=2001,Wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var H0=Math.PI/180,sl=180/Math.PI;function Hi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]).toLowerCase()}function rn(i,t,e){return Math.max(t,Math.min(e,i))}function h1(i,t){return(i%t+t)%t}function G0(i,t,e){return(1-e)*i+e*t}function Qn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function oe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Nt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(rn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],A=s[1],M=s[4],F=s[7],L=s[2],E=s[5],S=s[8];return r[0]=o*x+a*A+c*L,r[3]=o*m+a*M+c*E,r[6]=o*p+a*F+c*S,r[1]=l*x+h*A+u*L,r[4]=l*m+h*M+u*E,r[7]=l*p+h*F+u*S,r[2]=f*x+d*A+g*L,r[5]=f*m+d*M+g*E,r[8]=f*p+d*F+g*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(W0.makeScale(t,e)),this}rotate(t){return this.premultiply(W0.makeRotation(-t)),this}translate(t,e){return this.premultiply(W0.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},W0=new kt;function If(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Fa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function u1(){let i=Fa("canvas");return i.style.display="block",i}var Au={};function ro(i){i in Au||(Au[i]=!0,console.warn(i))}function f1(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function d1(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function p1(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Jt={enabled:!0,workingColorSpace:_r,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===re&&(i.r=xi(i.r),i.g=xi(i.g),i.b=xi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===re&&(i.r=rr(i.r),i.g=rr(i.g),i.b=rr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Oi?Ha:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Mu=[.64,.33,.3,.6,.15,.06],Su=[.2126,.7152,.0722],wu=[.3127,.329],Eu=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tu=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Jt.define({[_r]:{primaries:Mu,whitePoint:wu,transfer:Ha,toXYZ:Eu,fromXYZ:Tu,luminanceCoefficients:Su,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:Mu,whitePoint:wu,transfer:re,toXYZ:Eu,fromXYZ:Tu,luminanceCoefficients:Su,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}});var Os,rl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Os===void 0&&(Os=Fa("canvas")),Os.width=t.width,Os.height=t.height;let n=Os.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Os}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Fa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=xi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(xi(e[n]/255)*255):e[n]=xi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},m1=0,ba=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:m1++}),this.uuid=Hi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(X0(s[o].image)):r.push(X0(s[o]))}else r=X0(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function X0(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?rl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var g1=0,on=class i extends Wi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=fs,s=fs,r=ti,o=ds,a=kn,c=yi,l=i.DEFAULT_ANISOTROPY,h=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:g1++}),this.uuid=Hi(),this.name="",this.source=new ba(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ff)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case co:t.x=t.x-Math.floor(t.x);break;case fs:t.x=t.x<0?0:1;break;case Cc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case co:t.y=t.y-Math.floor(t.y);break;case fs:t.y=t.y<0?0:1;break;case Cc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=Ff;on.DEFAULT_ANISOTROPY=1;var be=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,F=(d+1)/2,L=(p+1)/2,E=(h+f)/4,S=(u+x)/4,T=(g+m)/4;return M>F&&M>L?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=E/n,r=S/n):F>L?F<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(F),n=E/s,r=T/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=S/r,s=T/r),this.set(n,s,r,e),this}let A=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(A)<.001&&(A=1),this.x=(m-g)/A,this.y=(u-x)/A,this.z=(f-h)/A,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ol=class extends Wi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ti,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new on(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ba(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_i=class extends ol{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Aa=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var al=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var an=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*x,A=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let L=Math.sqrt(M),E=Math.atan2(L,p*A);m=Math.sin(m*E)/L,a=Math.sin(a*E)/L}let F=a*A;if(c=c*m+f*F,l=l*m+d*F,h=h*m+g*F,u=u*m+x*F,m===1-a){let L=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=L,l*=L,h*=L,u*=L}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-a*d,t[e+2]=l*g+h*d+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(rn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return q0.copy(this).projectOnVector(t),this.sub(q0)}reflect(t){return this.sub(q0.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(rn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},q0=new I,Cu=new an,Vn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Un):Un.fromBufferAttribute(r,o),Un.applyMatrix4(t.matrixWorld),this.expandByPoint(Un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Go.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Go.copy(n.boundingBox)),Go.applyMatrix4(t.matrixWorld),this.union(Go)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Un),Un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Jr),Wo.subVectors(this.max,Jr),zs.subVectors(t.a,Jr),ks.subVectors(t.b,Jr),Vs.subVectors(t.c,Jr),Li.subVectors(ks,zs),Ii.subVectors(Vs,ks),is.subVectors(zs,Vs);let e=[0,-Li.z,Li.y,0,-Ii.z,Ii.y,0,-is.z,is.y,Li.z,0,-Li.x,Ii.z,0,-Ii.x,is.z,0,-is.x,-Li.y,Li.x,0,-Ii.y,Ii.x,0,-is.y,is.x,0];return!Y0(e,zs,ks,Vs,Wo)||(e=[1,0,0,0,1,0,0,0,1],!Y0(e,zs,ks,Vs,Wo))?!1:(Xo.crossVectors(Li,Ii),e=[Xo.x,Xo.y,Xo.z],Y0(e,zs,ks,Vs,Wo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},li=[new I,new I,new I,new I,new I,new I,new I,new I],Un=new I,Go=new Vn,zs=new I,ks=new I,Vs=new I,Li=new I,Ii=new I,is=new I,Jr=new I,Wo=new I,Xo=new I,ss=new I;function Y0(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ss.fromArray(i,r);let a=s.x*Math.abs(ss.x)+s.y*Math.abs(ss.y)+s.z*Math.abs(ss.z),c=t.dot(ss),l=e.dot(ss),h=n.dot(ss);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var x1=new Vn,Kr=new I,Z0=new I,ms=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):x1.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Kr.subVectors(t,this.center);let e=Kr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Kr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Z0.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Kr.copy(t.center).add(Z0)),this.expandByPoint(Kr.copy(t.center).sub(Z0))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},hi=new I,$0=new I,qo=new I,Pi=new I,J0=new I,Yo=new I,K0=new I,cl=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hi.copy(this.origin).addScaledVector(this.direction,e),hi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){$0.copy(t).add(e).multiplyScalar(.5),qo.copy(e).sub(t).normalize(),Pi.copy(this.origin).sub($0);let r=t.distanceTo(e)*.5,o=-this.direction.dot(qo),a=Pi.dot(this.direction),c=-Pi.dot(qo),l=Pi.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy($0).addScaledVector(qo,f),d}intersectSphere(t,e){hi.subVectors(t.center,this.origin);let n=hi.dot(this.direction),s=hi.dot(hi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,hi)!==null}intersectTriangle(t,e,n,s,r){J0.subVectors(e,t),Yo.subVectors(n,t),K0.crossVectors(J0,Yo);let o=this.direction.dot(K0),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Pi.subVectors(this.origin,t);let c=a*this.direction.dot(Yo.crossVectors(Pi,Yo));if(c<0)return null;let l=a*this.direction.dot(J0.cross(Pi));if(l<0||c+l>o)return null;let h=-a*Pi.dot(K0);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qt=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,x,m)}set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Hs.setFromMatrixColumn(t,0).length(),r=1/Hs.setFromMatrixColumn(t,1).length(),o=1/Hs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(y1,t,_1)}lookAt(t,e,n){let s=this.elements;return ln.subVectors(t,e),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),Bi.crossVectors(n,ln),Bi.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),Bi.crossVectors(n,ln)),Bi.normalize(),Zo.crossVectors(ln,Bi),s[0]=Bi.x,s[4]=Zo.x,s[8]=ln.x,s[1]=Bi.y,s[5]=Zo.y,s[9]=ln.y,s[2]=Bi.z,s[6]=Zo.z,s[10]=ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],A=n[3],M=n[7],F=n[11],L=n[15],E=s[0],S=s[4],T=s[8],v=s[12],_=s[1],C=s[5],O=s[9],U=s[13],R=s[2],k=s[6],z=s[10],Z=s[14],V=s[3],j=s[7],et=s[11],nt=s[15];return r[0]=o*E+a*_+c*R+l*V,r[4]=o*S+a*C+c*k+l*j,r[8]=o*T+a*O+c*z+l*et,r[12]=o*v+a*U+c*Z+l*nt,r[1]=h*E+u*_+f*R+d*V,r[5]=h*S+u*C+f*k+d*j,r[9]=h*T+u*O+f*z+d*et,r[13]=h*v+u*U+f*Z+d*nt,r[2]=g*E+x*_+m*R+p*V,r[6]=g*S+x*C+m*k+p*j,r[10]=g*T+x*O+m*z+p*et,r[14]=g*v+x*U+m*Z+p*nt,r[3]=A*E+M*_+F*R+L*V,r[7]=A*S+M*C+F*k+L*j,r[11]=A*T+M*O+F*z+L*et,r[15]=A*v+M*U+F*Z+L*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+x*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],A=u*m*l-x*f*l+x*c*d-a*m*d-u*c*p+a*f*p,M=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,F=h*x*l-g*u*l+g*a*d-o*x*d-h*a*p+o*u*p,L=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,E=e*A+n*M+s*F+r*L;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/E;return t[0]=A*S,t[1]=(x*f*r-u*m*r-x*s*d+n*m*d+u*s*p-n*f*p)*S,t[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*p+n*c*p)*S,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*S,t[4]=M*S,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*S,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*S,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*S,t[8]=F*S,t[9]=(g*u*r-h*x*r-g*n*d+e*x*d+h*n*p-e*u*p)*S,t[10]=(o*x*r-g*a*r+g*n*l-e*x*l-o*n*p+e*a*p)*S,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*S,t[12]=L*S,t[13]=(h*x*s-g*u*s+g*n*f-e*x*f-h*n*m+e*u*m)*S,t[14]=(g*a*s-o*x*s-g*n*c+e*x*c+o*n*m-e*a*m)*S,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*S,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,A=c*l,M=c*h,F=c*u,L=n.x,E=n.y,S=n.z;return s[0]=(1-(x+p))*L,s[1]=(d+F)*L,s[2]=(g-M)*L,s[3]=0,s[4]=(d-F)*E,s[5]=(1-(f+p))*E,s[6]=(m+A)*E,s[7]=0,s[8]=(g+M)*S,s[9]=(m-A)*S,s[10]=(1-(f+x))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Hs.set(s[0],s[1],s[2]).length(),o=Hs.set(s[4],s[5],s[6]).length(),a=Hs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Nn.copy(this);let l=1/r,h=1/o,u=1/a;return Nn.elements[0]*=l,Nn.elements[1]*=l,Nn.elements[2]*=l,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=u,Nn.elements[9]*=u,Nn.elements[10]*=u,e.setFromRotationMatrix(Nn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=gi){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,g;if(a===gi)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===va)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=gi){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*l,d=(n+s)*h,g,x;if(a===gi)g=(o+r)*u,x=-2*u;else if(a===va)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Hs=new I,Nn=new Qt,y1=new I(0,0,0),_1=new I(1,1,1),Bi=new I,Zo=new I,ln=new I,Ru=new Qt,Du=new an,Fn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(rn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-rn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(rn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-rn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(rn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-rn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ru.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ru,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Du.setFromEuler(this),this.setFromQuaternion(Du,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var Ma=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},v1=0,Lu=new I,Gs=new an,ui=new Qt,$o=new I,jr=new I,F1=new I,b1=new an,Iu=new I(1,0,0),Pu=new I(0,1,0),Bu=new I(0,0,1),Uu={type:"added"},A1={type:"removed"},Ws={type:"childadded",child:null},j0={type:"childremoved",child:null},Ze=class i extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:v1++}),this.uuid=Hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new Fn,n=new an,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qt},normalMatrix:{value:new kt}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ma,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.premultiply(Gs),this}rotateX(t){return this.rotateOnAxis(Iu,t)}rotateY(t){return this.rotateOnAxis(Pu,t)}rotateZ(t){return this.rotateOnAxis(Bu,t)}translateOnAxis(t,e){return Lu.copy(t).applyQuaternion(this.quaternion),this.position.add(Lu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Iu,t)}translateY(t){return this.translateOnAxis(Pu,t)}translateZ(t){return this.translateOnAxis(Bu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$o.copy(t):$o.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(jr,$o,this.up):ui.lookAt($o,jr,this.up),this.quaternion.setFromRotationMatrix(ui),s&&(ui.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(ui),this.quaternion.premultiply(Gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uu),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(A1),j0.child=t,this.dispatchEvent(j0),j0.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uu),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,t,F1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,b1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ze.DEFAULT_UP=new I(0,1,0);Ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var On=new I,fi=new I,Q0=new I,di=new I,Xs=new I,qs=new I,Nu=new I,tc=new I,ec=new I,nc=new I,ic=new be,sc=new be,rc=new be,zi=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),On.subVectors(t,e),s.cross(On);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){On.subVectors(s,e),fi.subVectors(n,e),Q0.subVectors(t,e);let o=On.dot(On),a=On.dot(fi),c=On.dot(Q0),l=fi.dot(fi),h=fi.dot(Q0),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,di.x),c.addScaledVector(o,di.y),c.addScaledVector(a,di.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return ic.setScalar(0),sc.setScalar(0),rc.setScalar(0),ic.fromBufferAttribute(t,e),sc.fromBufferAttribute(t,n),rc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ic,r.x),o.addScaledVector(sc,r.y),o.addScaledVector(rc,r.z),o}static isFrontFacing(t,e,n,s){return On.subVectors(n,e),fi.subVectors(t,e),On.cross(fi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return On.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),On.cross(fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Xs.subVectors(s,n),qs.subVectors(r,n),tc.subVectors(t,n);let c=Xs.dot(tc),l=qs.dot(tc);if(c<=0&&l<=0)return e.copy(n);ec.subVectors(t,s);let h=Xs.dot(ec),u=qs.dot(ec);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Xs,o);nc.subVectors(t,r);let d=Xs.dot(nc),g=qs.dot(nc);if(g>=0&&d<=g)return e.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(qs,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Nu.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Nu,a);let p=1/(m+x+f);return o=x*p,a=f*p,e.copy(n).addScaledVector(Xs,o).addScaledVector(qs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Pf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},Jo={h:0,s:0,l:0};function oc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Lt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Jt.workingColorSpace){if(t=h1(t,1),e=rn(e,0,1),n=rn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=oc(o,r,t+1/3),this.g=oc(o,r,t),this.b=oc(o,r,t-1/3)}return Jt.toWorkingColorSpace(this,s),this}setStyle(t,e=Be){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){let n=Pf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xi(t.r),this.g=xi(t.g),this.b=xi(t.b),this}copyLinearToSRGB(t){return this.r=rr(t.r),this.g=rr(t.g),this.b=rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return Jt.fromWorkingColorSpace(Xe.copy(this),t),Math.round(rn(Xe.r*255,0,255))*65536+Math.round(rn(Xe.g*255,0,255))*256+Math.round(rn(Xe.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.fromWorkingColorSpace(Xe.copy(this),e);let n=Xe.r,s=Xe.g,r=Xe.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.fromWorkingColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=Be){Jt.fromWorkingColorSpace(Xe.copy(this),t);let e=Xe.r,n=Xe.g,s=Xe.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL(Jo);let n=G0(Ui.h,Jo.h,e),s=G0(Ui.s,Jo.s,e),r=G0(Ui.l,Jo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xe=new Lt;Lt.NAMES=Pf;var M1=0,Xi=class extends Wi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:M1++}),this.uuid=Hi(),this.name="",this.blending=ir,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yc,this.blendDst=_c,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ns,this.stencilZFail=Ns,this.stencilZPass=Ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ir&&(n.blending=this.blending),this.side!==Gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==yc&&(n.blendSrc=this.blendSrc),this.blendDst!==_c&&(n.blendDst=this.blendDst),this.blendEquation!==hs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ar&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ns&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ns&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ns&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},fn=class extends Xi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Te=new I,Ko=new Nt,Ae=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=il,this.updateRanges=[],this.gpuType=ei,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ko.fromBufferAttribute(this,e),Ko.applyMatrix3(t),this.setXY(e,Ko.x,Ko.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=oe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Qn(e,this.array)),e}setX(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Qn(e,this.array)),e}setY(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Qn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Qn(e,this.array)),e}setW(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),s=oe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),s=oe(s,this.array),r=oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==il&&(t.usage=this.usage),t}};var Sa=class extends Ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var wa=class extends Ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ge=class extends Ae{constructor(t,e,n){super(new Float32Array(t),e,n)}},S1=0,vn=new Qt,ac=new Ze,Ys=new I,hn=new Vn,Qr=new Vn,Pe=new I,Oe=class i extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:S1++}),this.uuid=Hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(If(t)?wa:Sa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,n){return vn.makeTranslation(t,e,n),this.applyMatrix4(vn),this}scale(t,e,n){return vn.makeScale(t,e,n),this.applyMatrix4(vn),this}lookAt(t){return ac.lookAt(t),ac.updateMatrix(),this.applyMatrix4(ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ge(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Pe.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Pe),Pe.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Pe)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ms);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Qr.setFromBufferAttribute(a),this.morphTargetsRelative?(Pe.addVectors(hn.min,Qr.min),hn.expandByPoint(Pe),Pe.addVectors(hn.max,Qr.max),hn.expandByPoint(Pe)):(hn.expandByPoint(Qr.min),hn.expandByPoint(Qr.max))}hn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Pe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Pe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Pe.fromBufferAttribute(a,l),c&&(Ys.fromBufferAttribute(t,l),Pe.add(Ys)),s=Math.max(s,n.distanceToSquared(Pe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ae(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<n.count;T++)a[T]=new I,c[T]=new I;let l=new I,h=new I,u=new I,f=new Nt,d=new Nt,g=new Nt,x=new I,m=new I;function p(T,v,_){l.fromBufferAttribute(n,T),h.fromBufferAttribute(n,v),u.fromBufferAttribute(n,_),f.fromBufferAttribute(r,T),d.fromBufferAttribute(r,v),g.fromBufferAttribute(r,_),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(C),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(C),a[T].add(x),a[v].add(x),a[_].add(x),c[T].add(m),c[v].add(m),c[_].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let T=0,v=A.length;T<v;++T){let _=A[T],C=_.start,O=_.count;for(let U=C,R=C+O;U<R;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let M=new I,F=new I,L=new I,E=new I;function S(T){L.fromBufferAttribute(s,T),E.copy(L);let v=a[T];M.copy(v),M.sub(L.multiplyScalar(L.dot(v))).normalize(),F.crossVectors(E,v);let C=F.dot(c[T])<0?-1:1;o.setXYZW(T,M.x,M.y,M.z,C)}for(let T=0,v=A.length;T<v;++T){let _=A[T],C=_.start,O=_.count;for(let U=C,R=C+O;U<R;U+=3)S(t.getX(U+0)),S(t.getX(U+1)),S(t.getX(U+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new I,r=new I,o=new I,a=new I,c=new I,l=new I,h=new I,u=new I;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pe.fromBufferAttribute(t,e),Pe.normalize(),t.setXYZ(e,Pe.x,Pe.y,Pe.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new Ae(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ou=new Qt,rs=new cl,jo=new ms,zu=new I,Qo=new I,ta=new I,ea=new I,cc=new I,na=new I,ku=new I,ia=new I,ae=class extends Ze{constructor(t=new Oe,e=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){na.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(cc.fromBufferAttribute(u,t),o?na.addScaledVector(cc,h):na.addScaledVector(cc.sub(e),h))}e.add(na)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jo.copy(n.boundingSphere),jo.applyMatrix4(r),rs.copy(t.ray).recast(t.near),!(jo.containsPoint(rs.origin)===!1&&(rs.intersectSphere(jo,zu)===null||rs.origin.distanceToSquared(zu)>(t.far-t.near)**2))&&(Ou.copy(r).invert(),rs.copy(t.ray).applyMatrix4(Ou),!(n.boundingBox!==null&&rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,rs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],A=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let F=A,L=M;F<L;F+=3){let E=a.getX(F),S=a.getX(F+1),T=a.getX(F+2);s=sa(this,p,t,n,l,h,u,E,S,T),s&&(s.faceIndex=Math.floor(F/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let A=a.getX(m),M=a.getX(m+1),F=a.getX(m+2);s=sa(this,o,t,n,l,h,u,A,M,F),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],A=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let F=A,L=M;F<L;F+=3){let E=F,S=F+1,T=F+2;s=sa(this,p,t,n,l,h,u,E,S,T),s&&(s.faceIndex=Math.floor(F/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let A=m,M=m+1,F=m+2;s=sa(this,o,t,n,l,h,u,A,M,F),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function w1(i,t,e,n,s,r,o,a){let c;if(t.side===Ye?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Gi,a),c===null)return null;ia.copy(a),ia.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ia);return l<e.near||l>e.far?null:{distance:l,point:ia.clone(),object:i}}function sa(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Qo),i.getVertexPosition(c,ta),i.getVertexPosition(l,ea);let h=w1(i,t,e,n,Qo,ta,ea,ku);if(h){let u=new I;zi.getBarycoord(ku,Qo,ta,ea,u),s&&(h.uv=zi.getInterpolatedAttribute(s,a,c,l,u,new Nt)),r&&(h.uv1=zi.getInterpolatedAttribute(r,a,c,l,u,new Nt)),o&&(h.normal=zi.getInterpolatedAttribute(o,a,c,l,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new I,materialIndex:0};zi.getNormal(Qo,ta,ea,f.normal),h.face=f,h.barycoord=u}return h}var dn=class i extends Oe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ge(l,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(u,2));function g(x,m,p,A,M,F,L,E,S,T,v){let _=F/S,C=L/T,O=F/2,U=L/2,R=E/2,k=S+1,z=T+1,Z=0,V=0,j=new I;for(let et=0;et<z;et++){let nt=et*C-U;for(let pt=0;pt<k;pt++){let Mt=pt*_-O;j[x]=Mt*A,j[m]=nt*M,j[p]=R,l.push(j.x,j.y,j.z),j[x]=0,j[m]=0,j[p]=E>0?1:-1,h.push(j.x,j.y,j.z),u.push(pt/S),u.push(1-et/T),Z+=1}}for(let et=0;et<T;et++)for(let nt=0;nt<S;nt++){let pt=f+nt+k*et,Mt=f+nt+k*(et+1),Y=f+(nt+1)+k*(et+1),Q=f+(nt+1)+k*et;c.push(pt,Mt,Q),c.push(Mt,Y,Q),V+=6}a.addGroup(d,V,v),d+=V,f+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function fr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function je(i){let t={};for(let e=0;e<i.length;e++){let n=fr(i[e]);for(let s in n)t[s]=n[s]}return t}function E1(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Bf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}var T1={clone:fr,merge:je},C1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,R1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bn=class extends Xi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=C1,this.fragmentShader=R1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fr(t.uniforms),this.uniformsGroups=E1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ea=class extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=gi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ni=new I,Vu=new Nt,Hu=new Nt,Ne=class extends Ea{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=sl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(H0*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return sl*2*Math.atan(Math.tan(H0*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z)}getViewSize(t,e){return this.getViewBounds(t,Vu,Hu),e.subVectors(Hu,Vu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(H0*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Zs=-90,$s=1,ll=class extends Ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ne(Zs,$s,t,e);s.layers=this.layers,this.add(s);let r=new Ne(Zs,$s,t,e);r.layers=this.layers,this.add(r);let o=new Ne(Zs,$s,t,e);o.layers=this.layers,this.add(o);let a=new Ne(Zs,$s,t,e);a.layers=this.layers,this.add(a);let c=new Ne(Zs,$s,t,e);c.layers=this.layers,this.add(c);let l=new Ne(Zs,$s,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===gi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===va)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ta=class extends on{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:cr,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},hl=class extends _i{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ta(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ti}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new dn(5,5,5),r=new bn({name:"CubemapFromEquirect",uniforms:fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:ki});r.uniforms.tEquirect.value=e;let o=new ae(s,r),a=e.minFilter;return e.minFilter===ds&&(e.minFilter=ti),new ll(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},lc=new I,D1=new I,L1=new kt,mi=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=lc.subVectors(n,e).cross(D1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(lc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||L1.getNormalMatrix(t),s=this.coplanarPoint(lc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},os=new ms,ra=new I,ho=class{constructor(t=new mi,e=new mi,n=new mi,s=new mi,r=new mi,o=new mi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=gi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],x=s[10],m=s[11],p=s[12],A=s[13],M=s[14],F=s[15];if(n[0].setComponents(c-r,f-l,m-d,F-p).normalize(),n[1].setComponents(c+r,f+l,m+d,F+p).normalize(),n[2].setComponents(c+o,f+h,m+g,F+A).normalize(),n[3].setComponents(c-o,f-h,m-g,F-A).normalize(),n[4].setComponents(c-a,f-u,m-x,F-M).normalize(),e===gi)n[5].setComponents(c+a,f+u,m+x,F+M).normalize();else if(e===va)n[5].setComponents(a,u,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(t){return os.center.set(0,0,0),os.radius=.7071067811865476,os.applyMatrix4(t.matrixWorld),this.intersectsSphere(os)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ra.x=s.normal.x>0?t.max.x:t.min.x,ra.y=s.normal.y>0?t.max.y:t.min.y,ra.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ra)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Uf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function I1(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Hn=class i extends Oe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let A=p*f-o;for(let M=0;M<l;M++){let F=M*u-r;g.push(F,-A,0),x.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let A=0;A<a;A++){let M=A+l*p,F=A+l*(p+1),L=A+1+l*(p+1),E=A+1+l*p;d.push(M,F,E),d.push(F,L,E)}this.setIndex(d),this.setAttribute("position",new ge(g,3)),this.setAttribute("normal",new ge(x,3)),this.setAttribute("uv",new ge(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},P1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,B1=`#ifdef USE_ALPHAHASH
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
#endif`,U1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,N1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,O1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,z1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,k1=`#ifdef USE_AOMAP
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
#endif`,V1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,H1=`#ifdef USE_BATCHING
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
#endif`,G1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,W1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,X1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,q1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Y1=`#ifdef USE_IRIDESCENCE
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
#endif`,Z1=`#ifdef USE_BUMPMAP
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
#endif`,$1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,J1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,K1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,j1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Q1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,em=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,nm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,im=`#define PI 3.141592653589793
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
} // validated`,sm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rm=`vec3 transformedNormal = objectNormal;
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
#endif`,om=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,am=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hm="gl_FragColor = linearToOutputTexel( gl_FragColor );",um=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fm=`#ifdef USE_ENVMAP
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
#endif`,dm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gm=`#ifdef USE_ENVMAP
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
#endif`,xm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ym=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_m=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fm=`#ifdef USE_GRADIENTMAP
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
}`,bm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Am=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sm=`uniform bool receiveShadow;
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
#endif`,wm=`#ifdef USE_ENVMAP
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
#endif`,Em=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dm=`PhysicalMaterial material;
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
#endif`,Lm=`struct PhysicalMaterial {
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
}`,Im=`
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
#endif`,Pm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Um=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Om=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,km=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gm=`#if defined( USE_POINTS_UV )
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
#endif`,Wm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ym=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$m=`#ifdef USE_MORPHTARGETS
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
#endif`,Jm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Km=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,n2=`#ifdef USE_NORMALMAP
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
#endif`,i2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,s2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,r2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,o2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,a2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,c2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,l2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,h2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,u2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,f2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,d2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,p2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,m2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,y2=`float getShadowMask() {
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
}`,_2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,v2=`#ifdef USE_SKINNING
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
#endif`,F2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,b2=`#ifdef USE_SKINNING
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
#endif`,A2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,M2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,S2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,E2=`#ifdef USE_TRANSMISSION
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
#endif`,T2=`#ifdef USE_TRANSMISSION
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
#endif`,C2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,I2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P2=`uniform sampler2D t2D;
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
}`,B2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,N2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z2=`#include <common>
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
}`,k2=`#if DEPTH_PACKING == 3200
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
}`,V2=`#define DISTANCE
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
}`,H2=`#define DISTANCE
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
}`,G2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,W2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X2=`uniform float scale;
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
}`,q2=`uniform vec3 diffuse;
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
}`,Y2=`#include <common>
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
}`,Z2=`uniform vec3 diffuse;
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
}`,$2=`#define LAMBERT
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
}`,J2=`#define LAMBERT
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
}`,K2=`#define MATCAP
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
}`,j2=`#define MATCAP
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
}`,Q2=`#define NORMAL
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
}`,tg=`#define NORMAL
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
}`,eg=`#define PHONG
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
}`,ng=`#define PHONG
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
}`,ig=`#define STANDARD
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
}`,sg=`#define STANDARD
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
}`,rg=`#define TOON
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
}`,og=`#define TOON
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
}`,ag=`uniform float size;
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
}`,cg=`uniform vec3 diffuse;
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
}`,lg=`#include <common>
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
}`,hg=`uniform vec3 color;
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
}`,ug=`uniform float rotation;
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
}`,fg=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:P1,alphahash_pars_fragment:B1,alphamap_fragment:U1,alphamap_pars_fragment:N1,alphatest_fragment:O1,alphatest_pars_fragment:z1,aomap_fragment:k1,aomap_pars_fragment:V1,batching_pars_vertex:H1,batching_vertex:G1,begin_vertex:W1,beginnormal_vertex:X1,bsdfs:q1,iridescence_fragment:Y1,bumpmap_pars_fragment:Z1,clipping_planes_fragment:$1,clipping_planes_pars_fragment:J1,clipping_planes_pars_vertex:K1,clipping_planes_vertex:j1,color_fragment:Q1,color_pars_fragment:tm,color_pars_vertex:em,color_vertex:nm,common:im,cube_uv_reflection_fragment:sm,defaultnormal_vertex:rm,displacementmap_pars_vertex:om,displacementmap_vertex:am,emissivemap_fragment:cm,emissivemap_pars_fragment:lm,colorspace_fragment:hm,colorspace_pars_fragment:um,envmap_fragment:fm,envmap_common_pars_fragment:dm,envmap_pars_fragment:pm,envmap_pars_vertex:mm,envmap_physical_pars_fragment:wm,envmap_vertex:gm,fog_vertex:xm,fog_pars_vertex:ym,fog_fragment:_m,fog_pars_fragment:vm,gradientmap_pars_fragment:Fm,lightmap_pars_fragment:bm,lights_lambert_fragment:Am,lights_lambert_pars_fragment:Mm,lights_pars_begin:Sm,lights_toon_fragment:Em,lights_toon_pars_fragment:Tm,lights_phong_fragment:Cm,lights_phong_pars_fragment:Rm,lights_physical_fragment:Dm,lights_physical_pars_fragment:Lm,lights_fragment_begin:Im,lights_fragment_maps:Pm,lights_fragment_end:Bm,logdepthbuf_fragment:Um,logdepthbuf_pars_fragment:Nm,logdepthbuf_pars_vertex:Om,logdepthbuf_vertex:zm,map_fragment:km,map_pars_fragment:Vm,map_particle_fragment:Hm,map_particle_pars_fragment:Gm,metalnessmap_fragment:Wm,metalnessmap_pars_fragment:Xm,morphinstance_vertex:qm,morphcolor_vertex:Ym,morphnormal_vertex:Zm,morphtarget_pars_vertex:$m,morphtarget_vertex:Jm,normal_fragment_begin:Km,normal_fragment_maps:jm,normal_pars_fragment:Qm,normal_pars_vertex:t2,normal_vertex:e2,normalmap_pars_fragment:n2,clearcoat_normal_fragment_begin:i2,clearcoat_normal_fragment_maps:s2,clearcoat_pars_fragment:r2,iridescence_pars_fragment:o2,opaque_fragment:a2,packing:c2,premultiplied_alpha_fragment:l2,project_vertex:h2,dithering_fragment:u2,dithering_pars_fragment:f2,roughnessmap_fragment:d2,roughnessmap_pars_fragment:p2,shadowmap_pars_fragment:m2,shadowmap_pars_vertex:g2,shadowmap_vertex:x2,shadowmask_pars_fragment:y2,skinbase_vertex:_2,skinning_pars_vertex:v2,skinning_vertex:F2,skinnormal_vertex:b2,specularmap_fragment:A2,specularmap_pars_fragment:M2,tonemapping_fragment:S2,tonemapping_pars_fragment:w2,transmission_fragment:E2,transmission_pars_fragment:T2,uv_pars_fragment:C2,uv_pars_vertex:R2,uv_vertex:D2,worldpos_vertex:L2,background_vert:I2,background_frag:P2,backgroundCube_vert:B2,backgroundCube_frag:U2,cube_vert:N2,cube_frag:O2,depth_vert:z2,depth_frag:k2,distanceRGBA_vert:V2,distanceRGBA_frag:H2,equirect_vert:G2,equirect_frag:W2,linedashed_vert:X2,linedashed_frag:q2,meshbasic_vert:Y2,meshbasic_frag:Z2,meshlambert_vert:$2,meshlambert_frag:J2,meshmatcap_vert:K2,meshmatcap_frag:j2,meshnormal_vert:Q2,meshnormal_frag:tg,meshphong_vert:eg,meshphong_frag:ng,meshphysical_vert:ig,meshphysical_frag:sg,meshtoon_vert:rg,meshtoon_frag:og,points_vert:ag,points_frag:cg,shadow_vert:lg,shadow_frag:hg,sprite_vert:ug,sprite_frag:fg},ct={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},jn={basic:{uniforms:je([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:je([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:je([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:je([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:je([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:je([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:je([ct.points,ct.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:je([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:je([ct.common,ct.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:je([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:je([ct.sprite,ct.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distanceRGBA:{uniforms:je([ct.common,ct.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distanceRGBA_vert,fragmentShader:Ht.distanceRGBA_frag},shadow:{uniforms:je([ct.lights,ct.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};jn.physical={uniforms:je([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};var oa={r:0,b:0,g:0},as=new Fn,dg=new Qt;function pg(i,t,e,n,s,r,o){let a=new Lt(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(A){let M=A.isScene===!0?A.background:null;return M&&M.isTexture&&(M=(A.backgroundBlurriness>0?e:t).get(M)),M}function x(A){let M=!1,F=g(A);F===null?p(a,c):F&&F.isColor&&(p(F,1),M=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(A,M){let F=g(M);F&&(F.isCubeTexture||F.mapping===Va)?(h===void 0&&(h=new ae(new dn(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:fr(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,E,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),as.copy(M.backgroundRotation),as.x*=-1,as.y*=-1,as.z*=-1,F.isCubeTexture&&F.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),h.material.uniforms.envMap.value=F,h.material.uniforms.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(dg.makeRotationFromEuler(as)),h.material.toneMapped=Jt.getTransfer(F.colorSpace)!==re,(u!==F||f!==F.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=F,f=F.version,d=i.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):F&&F.isTexture&&(l===void 0&&(l=new ae(new Hn(2,2),new bn({name:"BackgroundMaterial",uniforms:fr(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=F,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(F.colorSpace)!==re,F.matrixAutoUpdate===!0&&F.updateMatrix(),l.material.uniforms.uvTransform.value.copy(F.matrix),(u!==F||f!==F.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=F,f=F.version,d=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function p(A,M){A.getRGB(oa,Bf(i)),n.buffers.color.setClear(oa.r,oa.g,oa.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(A,M=1){a.set(A),c=M,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,p(a,c)},render:x,addToRenderList:m}}function mg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(_,C,O,U,R){let k=!1,z=u(U,O,C);r!==z&&(r=z,l(r.object)),k=d(_,U,O,R),k&&g(_,U,O,R),R!==null&&t.update(R,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,F(_,C,O,U),R!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(R).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function u(_,C,O){let U=O.wireframe===!0,R=n[_.id];R===void 0&&(R={},n[_.id]=R);let k=R[C.id];k===void 0&&(k={},R[C.id]=k);let z=k[U];return z===void 0&&(z=f(c()),k[U]=z),z}function f(_){let C=[],O=[],U=[];for(let R=0;R<e;R++)C[R]=0,O[R]=0,U[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:O,attributeDivisors:U,object:_,attributes:{},index:null}}function d(_,C,O,U){let R=r.attributes,k=C.attributes,z=0,Z=O.getAttributes();for(let V in Z)if(Z[V].location>=0){let et=R[V],nt=k[V];if(nt===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(nt=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(nt=_.instanceColor)),et===void 0||et.attribute!==nt||nt&&et.data!==nt.data)return!0;z++}return r.attributesNum!==z||r.index!==U}function g(_,C,O,U){let R={},k=C.attributes,z=0,Z=O.getAttributes();for(let V in Z)if(Z[V].location>=0){let et=k[V];et===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(et=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(et=_.instanceColor));let nt={};nt.attribute=et,et&&et.data&&(nt.data=et.data),R[V]=nt,z++}r.attributes=R,r.attributesNum=z,r.index=U}function x(){let _=r.newAttributes;for(let C=0,O=_.length;C<O;C++)_[C]=0}function m(_){p(_,0)}function p(_,C){let O=r.newAttributes,U=r.enabledAttributes,R=r.attributeDivisors;O[_]=1,U[_]===0&&(i.enableVertexAttribArray(_),U[_]=1),R[_]!==C&&(i.vertexAttribDivisor(_,C),R[_]=C)}function A(){let _=r.newAttributes,C=r.enabledAttributes;for(let O=0,U=C.length;O<U;O++)C[O]!==_[O]&&(i.disableVertexAttribArray(O),C[O]=0)}function M(_,C,O,U,R,k,z){z===!0?i.vertexAttribIPointer(_,C,O,R,k):i.vertexAttribPointer(_,C,O,U,R,k)}function F(_,C,O,U){x();let R=U.attributes,k=O.getAttributes(),z=C.defaultAttributeValues;for(let Z in k){let V=k[Z];if(V.location>=0){let j=R[Z];if(j===void 0&&(Z==="instanceMatrix"&&_.instanceMatrix&&(j=_.instanceMatrix),Z==="instanceColor"&&_.instanceColor&&(j=_.instanceColor)),j!==void 0){let et=j.normalized,nt=j.itemSize,pt=t.get(j);if(pt===void 0)continue;let Mt=pt.buffer,Y=pt.type,Q=pt.bytesPerElement,rt=Y===i.INT||Y===i.UNSIGNED_INT||j.gpuType===Ol;if(j.isInterleavedBufferAttribute){let ot=j.data,_t=ot.stride,Ct=j.offset;if(ot.isInstancedInterleavedBuffer){for(let Et=0;Et<V.locationSize;Et++)p(V.location+Et,ot.meshPerAttribute);_.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Et=0;Et<V.locationSize;Et++)m(V.location+Et);i.bindBuffer(i.ARRAY_BUFFER,Mt);for(let Et=0;Et<V.locationSize;Et++)M(V.location+Et,nt/V.locationSize,Y,et,_t*Q,(Ct+nt/V.locationSize*Et)*Q,rt)}else{if(j.isInstancedBufferAttribute){for(let ot=0;ot<V.locationSize;ot++)p(V.location+ot,j.meshPerAttribute);_.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ot=0;ot<V.locationSize;ot++)m(V.location+ot);i.bindBuffer(i.ARRAY_BUFFER,Mt);for(let ot=0;ot<V.locationSize;ot++)M(V.location+ot,nt/V.locationSize,Y,et,nt*Q,nt/V.locationSize*ot*Q,rt)}}else if(z!==void 0){let et=z[Z];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(V.location,et);break;case 3:i.vertexAttrib3fv(V.location,et);break;case 4:i.vertexAttrib4fv(V.location,et);break;default:i.vertexAttrib1fv(V.location,et)}}}}A()}function L(){T();for(let _ in n){let C=n[_];for(let O in C){let U=C[O];for(let R in U)h(U[R].object),delete U[R];delete C[O]}delete n[_]}}function E(_){if(n[_.id]===void 0)return;let C=n[_.id];for(let O in C){let U=C[O];for(let R in U)h(U[R].object),delete U[R];delete C[O]}delete n[_.id]}function S(_){for(let C in n){let O=n[C];if(O[_.id]===void 0)continue;let U=O[_.id];for(let R in U)h(U[R].object),delete U[R];delete O[_.id]}}function T(){v(),o=!0,r!==s&&(r=s,l(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:v,dispose:L,releaseStatesOfGeometry:E,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:m,disableUnusedAttributes:A}}function gg(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function xg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==kn&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let T=S===mo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==yi&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==ei&&!T)}function c(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),F=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:A,maxVaryings:M,maxFragmentUniforms:F,vertexTextures:L,maxSamples:E}}function yg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new mi,a=new kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let A=r?0:n,M=A*4,F=p.clippingState||null;c.value=F,F=h(g,f,M,d);for(let L=0;L!==M;++L)F[L]=e[L];p.clippingState=F,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=A}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,A=f.matrixWorldInverse;a.getNormalMatrix(A),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,F=d;M!==x;++M,F+=4)o.copy(u[M]).applyMatrix4(A,a),o.normal.toArray(m,F),m[F+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function _g(i){let t=new WeakMap;function e(o,a){return a===Ec?o.mapping=cr:a===Tc&&(o.mapping=lr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ec||a===Tc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new hl(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ca=class extends Ea{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},nr=4,Gu=[.125,.215,.35,.446,.526,.582],us=20,hc=new Ca,Wu=new Lt,uc=null,fc=0,dc=0,pc=!1,ls=(1+Math.sqrt(5))/2,Js=1/ls,Xu=[new I(-ls,Js,0),new I(ls,Js,0),new I(-Js,0,ls),new I(Js,0,ls),new I(0,ls,-Js),new I(0,ls,Js),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Ra=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){uc=this._renderer.getRenderTarget(),fc=this._renderer.getActiveCubeFace(),dc=this._renderer.getActiveMipmapLevel(),pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(uc,fc,dc),this._renderer.xr.enabled=pc,t.scissorTest=!1,aa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===cr||t.mapping===lr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),uc=this._renderer.getRenderTarget(),fc=this._renderer.getActiveCubeFace(),dc=this._renderer.getActiveMipmapLevel(),pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ti,minFilter:ti,generateMipmaps:!1,type:mo,format:kn,colorSpace:_r,depthBuffer:!1},s=qu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vg(r)),this._blurMaterial=Fg(r,t,e)}return s}_compileMaterial(t){let e=new ae(this._lodPlanes[0],t);this._renderer.compile(e,hc)}_sceneToCubeUV(t,e,n,s){let a=new Ne(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Wu),h.toneMapping=Vi,h.autoClear=!1;let d=new fn({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1}),g=new ae(new dn,d),x=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,x=!0):(d.color.copy(Wu),x=!0);for(let p=0;p<6;p++){let A=p%3;A===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):A===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let M=this._cubeSize;aa(s,A*M,p>2?M:0,M,M),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===cr||t.mapping===lr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ae(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;aa(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,hc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Xu[(s-r-1)%Xu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ae(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*us-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):us;m>us&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${us}`);let p=[],A=0;for(let S=0;S<us;++S){let T=S/x,v=Math.exp(-T*T/2);p.push(v),S===0?A+=v:S<m&&(A+=2*v)}for(let S=0;S<p.length;S++)p[S]=p[S]/A;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;let F=this._sizeLods[s],L=3*F*(s>M-nr?s-M+nr:0),E=4*(this._cubeSize-F);aa(e,L,E,3*F,2*F),c.setRenderTarget(e),c.render(u,hc)}};function vg(i){let t=[],e=[],n=[],s=i,r=i-nr+1+Gu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-nr?c=Gu[o-i+nr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,A=new Float32Array(x*g*d),M=new Float32Array(m*g*d),F=new Float32Array(p*g*d);for(let E=0;E<d;E++){let S=E%3*2/3-1,T=E>2?0:-1,v=[S,T,0,S+2/3,T,0,S+2/3,T+1,0,S,T,0,S+2/3,T+1,0,S,T+1,0];A.set(v,x*g*E),M.set(f,m*g*E);let _=[E,E,E,E,E,E];F.set(_,p*g*E)}let L=new Oe;L.setAttribute("position",new Ae(A,x)),L.setAttribute("uv",new Ae(M,m)),L.setAttribute("faceIndex",new Ae(F,p)),t.push(L),s>nr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function qu(i,t,e){let n=new _i(i,t,e);return n.texture.mapping=Va,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function aa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Fg(i,t,e){let n=new Float32Array(us),s=new I(0,1,0);return new bn({name:"SphericalGaussianBlur",defines:{n:us,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xl(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Yu(){return new bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xl(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Zu(){return new bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Xl(){return`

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
	`}function bg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ec||c===Tc,h=c===cr||c===lr;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Ra(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Ra(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Ag(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ro("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Mg(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let x=d[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],i.ARRAY_BUFFER)}}function l(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let A=d.array;x=d.version;for(let M=0,F=A.length;M<F;M+=3){let L=A[M+0],E=A[M+1],S=A[M+2];f.push(L,E,E,S,S,L)}}else if(g!==void 0){let A=g.array;x=g.version;for(let M=0,F=A.length/3-1;M<F;M+=3){let L=M+0,E=M+1,S=M+2;f.push(L,E,E,S,S,L)}}else return;let m=new(If(f)?wa:Sa)(f,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Sg(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let A=0;A<g;A++)p+=d[A]*x[A];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function wg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Eg(i,t,e){let n=new WeakMap,s=new be;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let v=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",v)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let F=a.attributes.position.count*M,L=1;F>t.maxTextureSize&&(L=Math.ceil(F/t.maxTextureSize),F=t.maxTextureSize);let E=new Float32Array(F*L*4*u),S=new Aa(E,F,L,u);S.type=ei,S.needsUpdate=!0;let T=M*4;for(let _=0;_<u;_++){let C=m[_],O=p[_],U=A[_],R=F*L*4*_;for(let k=0;k<C.count;k++){let z=k*T;d===!0&&(s.fromBufferAttribute(C,k),E[R+z+0]=s.x,E[R+z+1]=s.y,E[R+z+2]=s.z,E[R+z+3]=0),g===!0&&(s.fromBufferAttribute(O,k),E[R+z+4]=s.x,E[R+z+5]=s.y,E[R+z+6]=s.z,E[R+z+7]=0),x===!0&&(s.fromBufferAttribute(U,k),E[R+z+8]=s.x,E[R+z+9]=s.y,E[R+z+10]=s.z,E[R+z+11]=U.itemSize===4?s.w:1)}}f={count:u,texture:S,size:new Nt(F,L)},n.set(a,f),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Tg(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Da=class extends on{constructor(t,e,n,s,r,o,a,c,l,h=sr){if(h!==sr&&h!==ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===sr&&(n=ps),n===void 0&&h===ur&&(n=hr),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:un,this.minFilter=c!==void 0?c:un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Nf=new on,$u=new Da(1,1),Of=new Aa,zf=new al,kf=new Ta,Ju=[],Ku=[],ju=new Float32Array(16),Qu=new Float32Array(9),tf=new Float32Array(4);function vr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ju[s];if(r===void 0&&(r=new Float32Array(s),Ju[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Re(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function De(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ga(i,t){let e=Ku[t];e===void 0&&(e=new Int32Array(t),Ku[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Cg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2fv(this.addr,t),De(e,t)}}function Dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;i.uniform3fv(this.addr,t),De(e,t)}}function Lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4fv(this.addr,t),De(e,t)}}function Ig(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Re(e,n))return;tf.set(n),i.uniformMatrix2fv(this.addr,!1,tf),De(e,n)}}function Pg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Re(e,n))return;Qu.set(n),i.uniformMatrix3fv(this.addr,!1,Qu),De(e,n)}}function Bg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Re(e,n))return;ju.set(n),i.uniformMatrix4fv(this.addr,!1,ju),De(e,n)}}function Ug(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2iv(this.addr,t),De(e,t)}}function Og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3iv(this.addr,t),De(e,t)}}function zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4iv(this.addr,t),De(e,t)}}function kg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2uiv(this.addr,t),De(e,t)}}function Hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3uiv(this.addr,t),De(e,t)}}function Gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4uiv(this.addr,t),De(e,t)}}function Wg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?($u.compareFunction=Lf,r=$u):r=Nf,e.setTexture2D(t||r,s)}function Xg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||zf,s)}function qg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||kf,s)}function Yg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Of,s)}function Zg(i){switch(i){case 5126:return Cg;case 35664:return Rg;case 35665:return Dg;case 35666:return Lg;case 35674:return Ig;case 35675:return Pg;case 35676:return Bg;case 5124:case 35670:return Ug;case 35667:case 35671:return Ng;case 35668:case 35672:return Og;case 35669:case 35673:return zg;case 5125:return kg;case 36294:return Vg;case 36295:return Hg;case 36296:return Gg;case 35678:case 36198:case 36298:case 36306:case 35682:return Wg;case 35679:case 36299:case 36307:return Xg;case 35680:case 36300:case 36308:case 36293:return qg;case 36289:case 36303:case 36311:case 36292:return Yg}}function $g(i,t){i.uniform1fv(this.addr,t)}function Jg(i,t){let e=vr(t,this.size,2);i.uniform2fv(this.addr,e)}function Kg(i,t){let e=vr(t,this.size,3);i.uniform3fv(this.addr,e)}function jg(i,t){let e=vr(t,this.size,4);i.uniform4fv(this.addr,e)}function Qg(i,t){let e=vr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function t3(i,t){let e=vr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function e3(i,t){let e=vr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function n3(i,t){i.uniform1iv(this.addr,t)}function i3(i,t){i.uniform2iv(this.addr,t)}function s3(i,t){i.uniform3iv(this.addr,t)}function r3(i,t){i.uniform4iv(this.addr,t)}function o3(i,t){i.uniform1uiv(this.addr,t)}function a3(i,t){i.uniform2uiv(this.addr,t)}function c3(i,t){i.uniform3uiv(this.addr,t)}function l3(i,t){i.uniform4uiv(this.addr,t)}function h3(i,t,e){let n=this.cache,s=t.length,r=Ga(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Nf,r[o])}function u3(i,t,e){let n=this.cache,s=t.length,r=Ga(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||zf,r[o])}function f3(i,t,e){let n=this.cache,s=t.length,r=Ga(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||kf,r[o])}function d3(i,t,e){let n=this.cache,s=t.length,r=Ga(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Of,r[o])}function p3(i){switch(i){case 5126:return $g;case 35664:return Jg;case 35665:return Kg;case 35666:return jg;case 35674:return Qg;case 35675:return t3;case 35676:return e3;case 5124:case 35670:return n3;case 35667:case 35671:return i3;case 35668:case 35672:return s3;case 35669:case 35673:return r3;case 5125:return o3;case 36294:return a3;case 36295:return c3;case 36296:return l3;case 35678:case 36198:case 36298:case 36306:case 35682:return h3;case 35679:case 36299:case 36307:return u3;case 35680:case 36300:case 36308:case 36293:return f3;case 36289:case 36303:case 36311:case 36292:return d3}}var ul=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Zg(e.type)}},fl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=p3(e.type)}},dl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},mc=/(\w+)(\])?(\[|\.)?/g;function ef(i,t){i.seq.push(t),i.map[t.id]=t}function m3(i,t,e){let n=i.name,s=n.length;for(mc.lastIndex=0;;){let r=mc.exec(n),o=mc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){ef(e,l===void 0?new ul(a,i,t):new fl(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new dl(a),ef(e,u)),e=u}}}var or=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);m3(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function nf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var g3=37297,x3=0;function y3(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var sf=new kt;function _3(i){Jt._getMatrix(sf,Jt.workingColorSpace,i);let t=`mat3( ${sf.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(i)){case Ha:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function rf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+y3(i.getShaderSource(t),o)}else return s}function v3(i,t){let e=_3(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function F3(i,t){let e;switch(t){case qp:e="Linear";break;case Yp:e="Reinhard";break;case Zp:e="Cineon";break;case $p:e="ACESFilmic";break;case Kp:e="AgX";break;case jp:e="Neutral";break;case Jp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ca=new I;function b3(){Jt.getLuminanceCoefficients(ca);let i=ca.x.toFixed(4),t=ca.y.toFixed(4),e=ca.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function A3(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oo).join(`
`)}function M3(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function S3(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function oo(i){return i!==""}function of(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function af(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var w3=/^[ \t]*#include +<([\w\d./]+)>/gm;function pl(i){return i.replace(w3,T3)}var E3=new Map;function T3(i,t){let e=Ht[t];if(e===void 0){let n=E3.get(t);if(n!==void 0)e=Ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return pl(e)}var C3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cf(i){return i.replace(C3,R3)}function R3(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function D3(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===vf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ul?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===pi&&(t="SHADOWMAP_TYPE_VSM"),t}function L3(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case cr:case lr:t="ENVMAP_TYPE_CUBE";break;case Va:t="ENVMAP_TYPE_CUBE_UV";break}return t}function I3(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===lr&&(t="ENVMAP_MODE_REFRACTION"),t}function P3(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Nl:t="ENVMAP_BLENDING_MULTIPLY";break;case Wp:t="ENVMAP_BLENDING_MIX";break;case Xp:t="ENVMAP_BLENDING_ADD";break}return t}function B3(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function U3(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=D3(e),l=L3(e),h=I3(e),u=P3(e),f=B3(e),d=A3(e),g=M3(r),x=s.createProgram(),m,p,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(oo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(oo).join(`
`),p.length>0&&(p+=`
`)):(m=[lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oo).join(`
`),p=[lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vi?"#define TONE_MAPPING":"",e.toneMapping!==Vi?Ht.tonemapping_pars_fragment:"",e.toneMapping!==Vi?F3("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,v3("linearToOutputTexel",e.outputColorSpace),b3(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(oo).join(`
`)),o=pl(o),o=of(o,e),o=af(o,e),a=pl(a),a=of(a,e),a=af(a,e),o=cf(o),a=cf(a),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===bu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=A+m+o,F=A+p+a,L=nf(s,s.VERTEX_SHADER,M),E=nf(s,s.FRAGMENT_SHADER,F);s.attachShader(x,L),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(C){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(x).trim(),U=s.getShaderInfoLog(L).trim(),R=s.getShaderInfoLog(E).trim(),k=!0,z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,L,E);else{let Z=rf(s,L,"vertex"),V=rf(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+Z+`
`+V)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(U===""||R==="")&&(z=!1);z&&(C.diagnostics={runnable:k,programLog:O,vertexShader:{log:U,prefix:m},fragmentShader:{log:R,prefix:p}})}s.deleteShader(L),s.deleteShader(E),T=new or(s,x),v=S3(s,x)}let T;this.getUniforms=function(){return T===void 0&&S(this),T};let v;this.getAttributes=function(){return v===void 0&&S(this),v};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(x,g3)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=x3++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=L,this.fragmentShader=E,this}var N3=0,ml=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new gl(t),e.set(t,n)),n}},gl=class{constructor(t){this.id=N3++,this.code=t,this.usedTimes=0}};function O3(i,t,e,n,s,r,o){let a=new Ma,c=new ml,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,_,C,O,U){let R=O.fog,k=U.geometry,z=v.isMeshStandardMaterial?O.environment:null,Z=(v.isMeshStandardMaterial?e:t).get(v.envMap||z),V=Z&&Z.mapping===Va?Z.image.height:null,j=g[v.type];v.precision!==null&&(d=s.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let et=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,nt=et!==void 0?et.length:0,pt=0;k.morphAttributes.position!==void 0&&(pt=1),k.morphAttributes.normal!==void 0&&(pt=2),k.morphAttributes.color!==void 0&&(pt=3);let Mt,Y,Q,rt;if(j){let ne=jn[j];Mt=ne.vertexShader,Y=ne.fragmentShader}else Mt=v.vertexShader,Y=v.fragmentShader,c.update(v),Q=c.getVertexShaderID(v),rt=c.getFragmentShaderID(v);let ot=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),Ct=U.isInstancedMesh===!0,Et=U.isBatchedMesh===!0,Wt=!!v.map,Zt=!!v.matcap,Se=!!Z,N=!!v.aoMap,yn=!!v.lightMap,Xt=!!v.bumpMap,qt=!!v.normalMap,Rt=!!v.displacementMap,de=!!v.emissiveMap,Tt=!!v.metalnessMap,w=!!v.roughnessMap,y=v.anisotropy>0,G=v.clearcoat>0,J=v.dispersion>0,tt=v.iridescence>0,$=v.sheen>0,St=v.transmission>0,ut=y&&!!v.anisotropyMap,gt=G&&!!v.clearcoatMap,$t=G&&!!v.clearcoatNormalMap,it=G&&!!v.clearcoatRoughnessMap,xt=tt&&!!v.iridescenceMap,Dt=tt&&!!v.iridescenceThicknessMap,Pt=$&&!!v.sheenColorMap,yt=$&&!!v.sheenRoughnessMap,Yt=!!v.specularMap,Vt=!!v.specularColorMap,he=!!v.specularIntensityMap,D=St&&!!v.transmissionMap,lt=St&&!!v.thicknessMap,q=!!v.gradientMap,K=!!v.alphaMap,mt=v.alphaTest>0,ft=!!v.alphaHash,Ot=!!v.extensions,Fe=Vi;v.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Fe=i.toneMapping);let Ge={shaderID:j,shaderType:v.type,shaderName:v.name,vertexShader:Mt,fragmentShader:Y,defines:v.defines,customVertexShaderID:Q,customFragmentShaderID:rt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:Et,batchingColor:Et&&U._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&U.instanceColor!==null,instancingMorph:Ct&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ot===null?i.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:_r,alphaToCoverage:!!v.alphaToCoverage,map:Wt,matcap:Zt,envMap:Se,envMapMode:Se&&Z.mapping,envMapCubeUVHeight:V,aoMap:N,lightMap:yn,bumpMap:Xt,normalMap:qt,displacementMap:f&&Rt,emissiveMap:de,normalMapObjectSpace:qt&&v.normalMapType===n1,normalMapTangentSpace:qt&&v.normalMapType===Df,metalnessMap:Tt,roughnessMap:w,anisotropy:y,anisotropyMap:ut,clearcoat:G,clearcoatMap:gt,clearcoatNormalMap:$t,clearcoatRoughnessMap:it,dispersion:J,iridescence:tt,iridescenceMap:xt,iridescenceThicknessMap:Dt,sheen:$,sheenColorMap:Pt,sheenRoughnessMap:yt,specularMap:Yt,specularColorMap:Vt,specularIntensityMap:he,transmission:St,transmissionMap:D,thicknessMap:lt,gradientMap:q,opaque:v.transparent===!1&&v.blending===ir&&v.alphaToCoverage===!1,alphaMap:K,alphaTest:mt,alphaHash:ft,combine:v.combine,mapUv:Wt&&x(v.map.channel),aoMapUv:N&&x(v.aoMap.channel),lightMapUv:yn&&x(v.lightMap.channel),bumpMapUv:Xt&&x(v.bumpMap.channel),normalMapUv:qt&&x(v.normalMap.channel),displacementMapUv:Rt&&x(v.displacementMap.channel),emissiveMapUv:de&&x(v.emissiveMap.channel),metalnessMapUv:Tt&&x(v.metalnessMap.channel),roughnessMapUv:w&&x(v.roughnessMap.channel),anisotropyMapUv:ut&&x(v.anisotropyMap.channel),clearcoatMapUv:gt&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:$t&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:yt&&x(v.sheenRoughnessMap.channel),specularMapUv:Yt&&x(v.specularMap.channel),specularColorMapUv:Vt&&x(v.specularColorMap.channel),specularIntensityMapUv:he&&x(v.specularIntensityMap.channel),transmissionMapUv:D&&x(v.transmissionMap.channel),thicknessMapUv:lt&&x(v.thicknessMap.channel),alphaMapUv:K&&x(v.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(qt||y),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!k.attributes.uv&&(Wt||K),fog:!!R,useFog:v.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:_t,skinning:U.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:pt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Fe,decodeVideoTexture:Wt&&v.map.isVideoTexture===!0&&Jt.getTransfer(v.map.colorSpace)===re,decodeVideoTextureEmissive:de&&v.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(v.emissiveMap.colorSpace)===re,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===zn,flipSided:v.side===Ye,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ot&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&v.extensions.multiDraw===!0||Et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function p(v){let _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)_.push(C),_.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(A(_,v),M(_,v),_.push(i.outputColorSpace)),_.push(v.customProgramCacheKey),_.join()}function A(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapCubeUVHeight),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.morphAttributeCount),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbes),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function M(v,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),v.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),v.push(a.mask)}function F(v){let _=g[v.type],C;if(_){let O=jn[_];C=T1.clone(O.uniforms)}else C=v.uniforms;return C}function L(v,_){let C;for(let O=0,U=h.length;O<U;O++){let R=h[O];if(R.cacheKey===_){C=R,++C.usedTimes;break}}return C===void 0&&(C=new U3(i,_,v,r),h.push(C)),C}function E(v){if(--v.usedTimes===0){let _=h.indexOf(v);h[_]=h[h.length-1],h.pop(),v.destroy()}}function S(v){c.remove(v)}function T(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:F,acquireProgram:L,releaseProgram:E,releaseShaderCache:S,programs:h,dispose:T}}function z3(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function k3(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function hf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function uf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,g,x,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||k3),n.length>1&&n.sort(f||hf),s.length>1&&s.sort(f||hf)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function V3(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new uf,i.set(n,[o])):s>=r.length?(o=new uf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function H3(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Lt};break;case"SpotLight":e={position:new I,direction:new I,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function G3(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var W3=0;function X3(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function q3(i){let t=new H3,e=G3(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);let s=new I,r=new Qt,o=new Qt;function a(l){let h=0,u=0,f=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,A=0,M=0,F=0,L=0,E=0,S=0;l.sort(X3);for(let v=0,_=l.length;v<_;v++){let C=l[v],O=C.color,U=C.intensity,R=C.distance,k=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=O.r*U,u+=O.g*U,f+=O.b*U;else if(C.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(C.sh.coefficients[z],U);S++}else if(C.isDirectionalLight){let z=t.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Z=C.shadow,V=e.get(C);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=k,n.directionalShadowMatrix[d]=C.shadow.matrix,A++}n.directional[d]=z,d++}else if(C.isSpotLight){let z=t.get(C);z.position.setFromMatrixPosition(C.matrixWorld),z.color.copy(O).multiplyScalar(U),z.distance=R,z.coneCos=Math.cos(C.angle),z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),z.decay=C.decay,n.spot[x]=z;let Z=C.shadow;if(C.map&&(n.spotLightMap[L]=C.map,L++,Z.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[x]=Z.matrix,C.castShadow){let V=e.get(C);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=k,F++}x++}else if(C.isRectAreaLight){let z=t.get(C);z.color.copy(O).multiplyScalar(U),z.halfWidth.set(C.width*.5,0,0),z.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=z,m++}else if(C.isPointLight){let z=t.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),z.distance=C.distance,z.decay=C.decay,C.castShadow){let Z=C.shadow,V=e.get(C);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,V.shadowCameraNear=Z.camera.near,V.shadowCameraFar=Z.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=C.shadow.matrix,M++}n.point[g]=z,g++}else if(C.isHemisphereLight){let z=t.get(C);z.skyColor.copy(C.color).multiplyScalar(U),z.groundColor.copy(C.groundColor).multiplyScalar(U),n.hemi[p]=z,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ct.LTC_FLOAT_1,n.rectAreaLTC2=ct.LTC_FLOAT_2):(n.rectAreaLTC1=ct.LTC_HALF_1,n.rectAreaLTC2=ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let T=n.hash;(T.directionalLength!==d||T.pointLength!==g||T.spotLength!==x||T.rectAreaLength!==m||T.hemiLength!==p||T.numDirectionalShadows!==A||T.numPointShadows!==M||T.numSpotShadows!==F||T.numSpotMaps!==L||T.numLightProbes!==S)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=F,n.spotShadowMap.length=F,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=F+L-E,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=S,T.directionalLength=d,T.pointLength=g,T.spotLength=x,T.rectAreaLength=m,T.hemiLength=p,T.numDirectionalShadows=A,T.numPointShadows=M,T.numSpotShadows=F,T.numSpotMaps=L,T.numLightProbes=S,n.version=W3++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,A=l.length;p<A;p++){let M=l[p];if(M.isDirectionalLight){let F=n.directional[u];F.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),F.direction.sub(s),F.direction.transformDirection(m),u++}else if(M.isSpotLight){let F=n.spot[d];F.position.setFromMatrixPosition(M.matrixWorld),F.position.applyMatrix4(m),F.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),F.direction.sub(s),F.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let F=n.rectArea[g];F.position.setFromMatrixPosition(M.matrixWorld),F.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),F.halfWidth.set(M.width*.5,0,0),F.halfHeight.set(0,M.height*.5,0),F.halfWidth.applyMatrix4(o),F.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let F=n.point[f];F.position.setFromMatrixPosition(M.matrixWorld),F.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let F=n.hemi[x];F.direction.setFromMatrixPosition(M.matrixWorld),F.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function ff(i){let t=new q3(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Y3(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new ff(i),t.set(s,[a])):r>=o.length?(a=new ff(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var xl=class extends Xi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=t1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},yl=class extends Xi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Z3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$3=`uniform sampler2D shadow_pass;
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
}`;function J3(i,t,e){let n=new ho,s=new Nt,r=new Nt,o=new be,a=new xl({depthPacking:e1}),c=new yl,l={},h=e.maxTextureSize,u={[Gi]:Ye,[Ye]:Gi,[zn]:zn},f=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:Z3,fragmentShader:$3}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Oe;g.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ae(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vf;let p=this.type;this.render=function(E,S,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let v=i.getRenderTarget(),_=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),O=i.state;O.setBlending(ki),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let U=p!==pi&&this.type===pi,R=p===pi&&this.type!==pi;for(let k=0,z=E.length;k<z;k++){let Z=E[k],V=Z.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let j=V.getFrameExtents();if(s.multiply(j),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,V.mapSize.y=r.y)),V.map===null||U===!0||R===!0){let nt=this.type!==pi?{minFilter:un,magFilter:un}:{};V.map!==null&&V.map.dispose(),V.map=new _i(s.x,s.y,nt),V.map.texture.name=Z.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let et=V.getViewportCount();for(let nt=0;nt<et;nt++){let pt=V.getViewport(nt);o.set(r.x*pt.x,r.y*pt.y,r.x*pt.z,r.y*pt.w),O.viewport(o),V.updateMatrices(Z,nt),n=V.getFrustum(),F(S,T,V.camera,Z,this.type)}V.isPointLightShadow!==!0&&this.type===pi&&A(V,T),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(v,_,C)};function A(E,S){let T=t.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new _i(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(S,null,T,f,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(S,null,T,d,x,null)}function M(E,S,T,v){let _=null,C=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)_=C;else if(_=T.isPointLight===!0?c:a,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let O=_.uuid,U=S.uuid,R=l[O];R===void 0&&(R={},l[O]=R);let k=R[U];k===void 0&&(k=_.clone(),R[U]=k,S.addEventListener("dispose",L)),_=k}if(_.visible=S.visible,_.wireframe=S.wireframe,v===pi?_.side=S.shadowSide!==null?S.shadowSide:S.side:_.side=S.shadowSide!==null?S.shadowSide:u[S.side],_.alphaMap=S.alphaMap,_.alphaTest=S.alphaTest,_.map=S.map,_.clipShadows=S.clipShadows,_.clippingPlanes=S.clippingPlanes,_.clipIntersection=S.clipIntersection,_.displacementMap=S.displacementMap,_.displacementScale=S.displacementScale,_.displacementBias=S.displacementBias,_.wireframeLinewidth=S.wireframeLinewidth,_.linewidth=S.linewidth,T.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let O=i.properties.get(_);O.light=T}return _}function F(E,S,T,v,_){if(E.visible===!1)return;if(E.layers.test(S.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&_===pi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let U=t.update(E),R=E.material;if(Array.isArray(R)){let k=U.groups;for(let z=0,Z=k.length;z<Z;z++){let V=k[z],j=R[V.materialIndex];if(j&&j.visible){let et=M(E,j,v,_);E.onBeforeShadow(i,E,S,T,U,et,V),i.renderBufferDirect(T,null,U,et,E,V),E.onAfterShadow(i,E,S,T,U,et,V)}}}else if(R.visible){let k=M(E,R,v,_);E.onBeforeShadow(i,E,S,T,U,k,null),i.renderBufferDirect(T,null,U,k,E,null),E.onAfterShadow(i,E,S,T,U,k,null)}}let O=E.children;for(let U=0,R=O.length;U<R;U++)F(O[U],S,T,v,_)}function L(E){E.target.removeEventListener("dispose",L);for(let T in l){let v=l[T],_=E.target.uuid;_ in v&&(v[_].dispose(),delete v[_])}}}var K3={[vc]:Fc,[bc]:Sc,[Ac]:wc,[ar]:Mc,[Fc]:vc,[Sc]:bc,[wc]:Ac,[Mc]:ar};function j3(i,t){function e(){let D=!1,lt=new be,q=null,K=new be(0,0,0,0);return{setMask:function(mt){q!==mt&&!D&&(i.colorMask(mt,mt,mt,mt),q=mt)},setLocked:function(mt){D=mt},setClear:function(mt,ft,Ot,Fe,Ge){Ge===!0&&(mt*=Fe,ft*=Fe,Ot*=Fe),lt.set(mt,ft,Ot,Fe),K.equals(lt)===!1&&(i.clearColor(mt,ft,Ot,Fe),K.copy(lt))},reset:function(){D=!1,q=null,K.set(-1,0,0,0)}}}function n(){let D=!1,lt=!1,q=null,K=null,mt=null;return{setReversed:function(ft){if(lt!==ft){let Ot=t.get("EXT_clip_control");lt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT);let Fe=mt;mt=null,this.setClear(Fe)}lt=ft},getReversed:function(){return lt},setTest:function(ft){ft?ot(i.DEPTH_TEST):_t(i.DEPTH_TEST)},setMask:function(ft){q!==ft&&!D&&(i.depthMask(ft),q=ft)},setFunc:function(ft){if(lt&&(ft=K3[ft]),K!==ft){switch(ft){case vc:i.depthFunc(i.NEVER);break;case Fc:i.depthFunc(i.ALWAYS);break;case bc:i.depthFunc(i.LESS);break;case ar:i.depthFunc(i.LEQUAL);break;case Ac:i.depthFunc(i.EQUAL);break;case Mc:i.depthFunc(i.GEQUAL);break;case Sc:i.depthFunc(i.GREATER);break;case wc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}K=ft}},setLocked:function(ft){D=ft},setClear:function(ft){mt!==ft&&(lt&&(ft=1-ft),i.clearDepth(ft),mt=ft)},reset:function(){D=!1,q=null,K=null,mt=null,lt=!1}}}function s(){let D=!1,lt=null,q=null,K=null,mt=null,ft=null,Ot=null,Fe=null,Ge=null;return{setTest:function(ne){D||(ne?ot(i.STENCIL_TEST):_t(i.STENCIL_TEST))},setMask:function(ne){lt!==ne&&!D&&(i.stencilMask(ne),lt=ne)},setFunc:function(ne,Pn,ai){(q!==ne||K!==Pn||mt!==ai)&&(i.stencilFunc(ne,Pn,ai),q=ne,K=Pn,mt=ai)},setOp:function(ne,Pn,ai){(ft!==ne||Ot!==Pn||Fe!==ai)&&(i.stencilOp(ne,Pn,ai),ft=ne,Ot=Pn,Fe=ai)},setLocked:function(ne){D=ne},setClear:function(ne){Ge!==ne&&(i.clearStencil(ne),Ge=ne)},reset:function(){D=!1,lt=null,q=null,K=null,mt=null,ft=null,Ot=null,Fe=null,Ge=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,A=null,M=null,F=null,L=null,E=null,S=new Lt(0,0,0),T=0,v=!1,_=null,C=null,O=null,U=null,R=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Z=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(V)[1]),z=Z>=1):V.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),z=Z>=2);let j=null,et={},nt=i.getParameter(i.SCISSOR_BOX),pt=i.getParameter(i.VIEWPORT),Mt=new be().fromArray(nt),Y=new be().fromArray(pt);function Q(D,lt,q,K){let mt=new Uint8Array(4),ft=i.createTexture();i.bindTexture(D,ft),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<q;Ot++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,K,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(lt+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return ft}let rt={};rt[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),rt[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),rt[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),rt[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(i.DEPTH_TEST),o.setFunc(ar),Xt(!1),qt(pu),ot(i.CULL_FACE),N(ki);function ot(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function _t(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Ct(D,lt){return u[D]!==lt?(i.bindFramebuffer(D,lt),u[D]=lt,D===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=lt),D===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=lt),!0):!1}function Et(D,lt){let q=d,K=!1;if(D){q=f.get(lt),q===void 0&&(q=[],f.set(lt,q));let mt=D.textures;if(q.length!==mt.length||q[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,Ot=mt.length;ft<Ot;ft++)q[ft]=i.COLOR_ATTACHMENT0+ft;q.length=mt.length,K=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,K=!0);K&&i.drawBuffers(q)}function Wt(D){return g!==D?(i.useProgram(D),g=D,!0):!1}let Zt={[hs]:i.FUNC_ADD,[Ep]:i.FUNC_SUBTRACT,[Tp]:i.FUNC_REVERSE_SUBTRACT};Zt[Cp]=i.MIN,Zt[Rp]=i.MAX;let Se={[Dp]:i.ZERO,[Lp]:i.ONE,[Ip]:i.SRC_COLOR,[yc]:i.SRC_ALPHA,[zp]:i.SRC_ALPHA_SATURATE,[Np]:i.DST_COLOR,[Bp]:i.DST_ALPHA,[Pp]:i.ONE_MINUS_SRC_COLOR,[_c]:i.ONE_MINUS_SRC_ALPHA,[Op]:i.ONE_MINUS_DST_COLOR,[Up]:i.ONE_MINUS_DST_ALPHA,[kp]:i.CONSTANT_COLOR,[Vp]:i.ONE_MINUS_CONSTANT_COLOR,[Hp]:i.CONSTANT_ALPHA,[Gp]:i.ONE_MINUS_CONSTANT_ALPHA};function N(D,lt,q,K,mt,ft,Ot,Fe,Ge,ne){if(D===ki){x===!0&&(_t(i.BLEND),x=!1);return}if(x===!1&&(ot(i.BLEND),x=!0),D!==wp){if(D!==m||ne!==v){if((p!==hs||F!==hs)&&(i.blendEquation(i.FUNC_ADD),p=hs,F=hs),ne)switch(D){case ir:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mu:i.blendFunc(i.ONE,i.ONE);break;case gu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case ir:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mu:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case gu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}A=null,M=null,L=null,E=null,S.set(0,0,0),T=0,m=D,v=ne}return}mt=mt||lt,ft=ft||q,Ot=Ot||K,(lt!==p||mt!==F)&&(i.blendEquationSeparate(Zt[lt],Zt[mt]),p=lt,F=mt),(q!==A||K!==M||ft!==L||Ot!==E)&&(i.blendFuncSeparate(Se[q],Se[K],Se[ft],Se[Ot]),A=q,M=K,L=ft,E=Ot),(Fe.equals(S)===!1||Ge!==T)&&(i.blendColor(Fe.r,Fe.g,Fe.b,Ge),S.copy(Fe),T=Ge),m=D,v=!1}function yn(D,lt){D.side===zn?_t(i.CULL_FACE):ot(i.CULL_FACE);let q=D.side===Ye;lt&&(q=!q),Xt(q),D.blending===ir&&D.transparent===!1?N(ki):N(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let K=D.stencilWrite;a.setTest(K),K&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),de(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ot(i.SAMPLE_ALPHA_TO_COVERAGE):_t(i.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(D){_!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),_=D)}function qt(D){D!==Mp?(ot(i.CULL_FACE),D!==C&&(D===pu?i.cullFace(i.BACK):D===Sp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_t(i.CULL_FACE),C=D}function Rt(D){D!==O&&(z&&i.lineWidth(D),O=D)}function de(D,lt,q){D?(ot(i.POLYGON_OFFSET_FILL),(U!==lt||R!==q)&&(i.polygonOffset(lt,q),U=lt,R=q)):_t(i.POLYGON_OFFSET_FILL)}function Tt(D){D?ot(i.SCISSOR_TEST):_t(i.SCISSOR_TEST)}function w(D){D===void 0&&(D=i.TEXTURE0+k-1),j!==D&&(i.activeTexture(D),j=D)}function y(D,lt,q){q===void 0&&(j===null?q=i.TEXTURE0+k-1:q=j);let K=et[q];K===void 0&&(K={type:void 0,texture:void 0},et[q]=K),(K.type!==D||K.texture!==lt)&&(j!==q&&(i.activeTexture(q),j=q),i.bindTexture(D,lt||rt[D]),K.type=D,K.texture=lt)}function G(){let D=et[j];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function tt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $(){try{i.texSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function St(){try{i.texSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ut(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function gt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $t(){try{i.texStorage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function it(){try{i.texStorage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xt(){try{i.texImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Dt(){try{i.texImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pt(D){Mt.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Mt.copy(D))}function yt(D){Y.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Y.copy(D))}function Yt(D,lt){let q=l.get(lt);q===void 0&&(q=new WeakMap,l.set(lt,q));let K=q.get(D);K===void 0&&(K=i.getUniformBlockIndex(lt,D.name),q.set(D,K))}function Vt(D,lt){let K=l.get(lt).get(D);c.get(lt)!==K&&(i.uniformBlockBinding(lt,K,D.__bindingPointIndex),c.set(lt,K))}function he(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},j=null,et={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,A=null,M=null,F=null,L=null,E=null,S=new Lt(0,0,0),T=0,v=!1,_=null,C=null,O=null,U=null,R=null,Mt.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ot,disable:_t,bindFramebuffer:Ct,drawBuffers:Et,useProgram:Wt,setBlending:N,setMaterial:yn,setFlipSided:Xt,setCullFace:qt,setLineWidth:Rt,setPolygonOffset:de,setScissorTest:Tt,activeTexture:w,bindTexture:y,unbindTexture:G,compressedTexImage2D:J,compressedTexImage3D:tt,texImage2D:xt,texImage3D:Dt,updateUBOMapping:Yt,uniformBlockBinding:Vt,texStorage2D:$t,texStorage3D:it,texSubImage2D:$,texSubImage3D:St,compressedTexSubImage2D:ut,compressedTexSubImage3D:gt,scissor:Pt,viewport:yt,reset:he}}function df(i,t,e,n){let s=Q3(n);switch(e){case Sf:return i*t;case Ef:return i*t;case Tf:return i*t*2;case Vl:return i*t/s.components*s.byteLength;case Hl:return i*t/s.components*s.byteLength;case Cf:return i*t*2/s.components*s.byteLength;case Gl:return i*t*2/s.components*s.byteLength;case wf:return i*t*3/s.components*s.byteLength;case kn:return i*t*4/s.components*s.byteLength;case Wl:return i*t*4/s.components*s.byteLength;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ga:case xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dc:case Ic:return Math.max(i,16)*Math.max(t,8)/4;case Rc:case Lc:return Math.max(i,8)*Math.max(t,8)/2;case Pc:case Bc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case zc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case kc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Vc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Hc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Gc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Wc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Xc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case qc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Yc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Zc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case $c:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Jc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ya:case Kc:case jc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Rf:case Qc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case tl:case el:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Q3(i){switch(i){case yi:case bf:return{byteLength:1,components:1};case lo:case Af:case mo:return{byteLength:2,components:1};case zl:case kl:return{byteLength:2,components:4};case ps:case Ol:case ei:return{byteLength:4,components:1};case Mf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function tx(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Nt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,y){return d?new OffscreenCanvas(w,y):Fa("canvas")}function x(w,y,G){let J=1,tt=Tt(w);if((tt.width>G||tt.height>G)&&(J=G/Math.max(tt.width,tt.height)),J<1)if(typeof HTMLImageElement!="undefined"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&w instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&w instanceof ImageBitmap||typeof VideoFrame!="undefined"&&w instanceof VideoFrame){let $=Math.floor(J*tt.width),St=Math.floor(J*tt.height);u===void 0&&(u=g($,St));let ut=y?g($,St):u;return ut.width=$,ut.height=St,ut.getContext("2d").drawImage(w,0,0,$,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+$+"x"+St+")."),ut}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),w;return w}function m(w){return w.generateMipmaps}function p(w){i.generateMipmap(w)}function A(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(w,y,G,J,tt=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let $=y;if(y===i.RED&&(G===i.FLOAT&&($=i.R32F),G===i.HALF_FLOAT&&($=i.R16F),G===i.UNSIGNED_BYTE&&($=i.R8)),y===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.R8UI),G===i.UNSIGNED_SHORT&&($=i.R16UI),G===i.UNSIGNED_INT&&($=i.R32UI),G===i.BYTE&&($=i.R8I),G===i.SHORT&&($=i.R16I),G===i.INT&&($=i.R32I)),y===i.RG&&(G===i.FLOAT&&($=i.RG32F),G===i.HALF_FLOAT&&($=i.RG16F),G===i.UNSIGNED_BYTE&&($=i.RG8)),y===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RG8UI),G===i.UNSIGNED_SHORT&&($=i.RG16UI),G===i.UNSIGNED_INT&&($=i.RG32UI),G===i.BYTE&&($=i.RG8I),G===i.SHORT&&($=i.RG16I),G===i.INT&&($=i.RG32I)),y===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RGB8UI),G===i.UNSIGNED_SHORT&&($=i.RGB16UI),G===i.UNSIGNED_INT&&($=i.RGB32UI),G===i.BYTE&&($=i.RGB8I),G===i.SHORT&&($=i.RGB16I),G===i.INT&&($=i.RGB32I)),y===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RGBA8UI),G===i.UNSIGNED_SHORT&&($=i.RGBA16UI),G===i.UNSIGNED_INT&&($=i.RGBA32UI),G===i.BYTE&&($=i.RGBA8I),G===i.SHORT&&($=i.RGBA16I),G===i.INT&&($=i.RGBA32I)),y===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),y===i.RGBA){let St=tt?Ha:Jt.getTransfer(J);G===i.FLOAT&&($=i.RGBA32F),G===i.HALF_FLOAT&&($=i.RGBA16F),G===i.UNSIGNED_BYTE&&($=St===re?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function F(w,y){let G;return w?y===null||y===ps||y===hr?G=i.DEPTH24_STENCIL8:y===ei?G=i.DEPTH32F_STENCIL8:y===lo&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ps||y===hr?G=i.DEPTH_COMPONENT24:y===ei?G=i.DEPTH_COMPONENT32F:y===lo&&(G=i.DEPTH_COMPONENT16),G}function L(w,y){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==un&&w.minFilter!==ti?Math.log2(Math.max(y.width,y.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?y.mipmaps.length:1}function E(w){let y=w.target;y.removeEventListener("dispose",E),T(y),y.isVideoTexture&&h.delete(y)}function S(w){let y=w.target;y.removeEventListener("dispose",S),_(y)}function T(w){let y=n.get(w);if(y.__webglInit===void 0)return;let G=w.source,J=f.get(G);if(J){let tt=J[y.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&v(w),Object.keys(J).length===0&&f.delete(G)}n.remove(w)}function v(w){let y=n.get(w);i.deleteTexture(y.__webglTexture);let G=w.source,J=f.get(G);delete J[y.__cacheKey],o.memory.textures--}function _(w){let y=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(y.__webglFramebuffer[J]))for(let tt=0;tt<y.__webglFramebuffer[J].length;tt++)i.deleteFramebuffer(y.__webglFramebuffer[J][tt]);else i.deleteFramebuffer(y.__webglFramebuffer[J]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[J])}else{if(Array.isArray(y.__webglFramebuffer))for(let J=0;J<y.__webglFramebuffer.length;J++)i.deleteFramebuffer(y.__webglFramebuffer[J]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let J=0;J<y.__webglColorRenderbuffer.length;J++)y.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[J]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let G=w.textures;for(let J=0,tt=G.length;J<tt;J++){let $=n.get(G[J]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(G[J])}n.remove(w)}let C=0;function O(){C=0}function U(){let w=C;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),C+=1,w}function R(w){let y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function k(w,y){let G=n.get(w);if(w.isVideoTexture&&Rt(w),w.isRenderTargetTexture===!1&&w.version>0&&G.__version!==w.version){let J=w.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(G,w,y);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+y)}function z(w,y){let G=n.get(w);if(w.version>0&&G.__version!==w.version){Y(G,w,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+y)}function Z(w,y){let G=n.get(w);if(w.version>0&&G.__version!==w.version){Y(G,w,y);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+y)}function V(w,y){let G=n.get(w);if(w.version>0&&G.__version!==w.version){Q(G,w,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+y)}let j={[co]:i.REPEAT,[fs]:i.CLAMP_TO_EDGE,[Cc]:i.MIRRORED_REPEAT},et={[un]:i.NEAREST,[Qp]:i.NEAREST_MIPMAP_NEAREST,[Ho]:i.NEAREST_MIPMAP_LINEAR,[ti]:i.LINEAR,[k0]:i.LINEAR_MIPMAP_NEAREST,[ds]:i.LINEAR_MIPMAP_LINEAR},nt={[i1]:i.NEVER,[l1]:i.ALWAYS,[s1]:i.LESS,[Lf]:i.LEQUAL,[r1]:i.EQUAL,[c1]:i.GEQUAL,[o1]:i.GREATER,[a1]:i.NOTEQUAL};function pt(w,y){if(y.type===ei&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===ti||y.magFilter===k0||y.magFilter===Ho||y.magFilter===ds||y.minFilter===ti||y.minFilter===k0||y.minFilter===Ho||y.minFilter===ds)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,j[y.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,j[y.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,j[y.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,et[y.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,et[y.minFilter]),y.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,nt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===un||y.minFilter!==Ho&&y.minFilter!==ds||y.type===ei&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Mt(w,y){let G=!1;w.__webglInit===void 0&&(w.__webglInit=!0,y.addEventListener("dispose",E));let J=y.source,tt=f.get(J);tt===void 0&&(tt={},f.set(J,tt));let $=R(y);if($!==w.__cacheKey){tt[$]===void 0&&(tt[$]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),tt[$].usedTimes++;let St=tt[w.__cacheKey];St!==void 0&&(tt[w.__cacheKey].usedTimes--,St.usedTimes===0&&v(y)),w.__cacheKey=$,w.__webglTexture=tt[$].texture}return G}function Y(w,y,G){let J=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(J=i.TEXTURE_3D);let tt=Mt(w,y),$=y.source;e.bindTexture(J,w.__webglTexture,i.TEXTURE0+G);let St=n.get($);if($.version!==St.__version||tt===!0){e.activeTexture(i.TEXTURE0+G);let ut=Jt.getPrimaries(Jt.workingColorSpace),gt=y.colorSpace===Oi?null:Jt.getPrimaries(y.colorSpace),$t=y.colorSpace===Oi||ut===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let it=x(y.image,!1,s.maxTextureSize);it=de(y,it);let xt=r.convert(y.format,y.colorSpace),Dt=r.convert(y.type),Pt=M(y.internalFormat,xt,Dt,y.colorSpace,y.isVideoTexture);pt(J,y);let yt,Yt=y.mipmaps,Vt=y.isVideoTexture!==!0,he=St.__version===void 0||tt===!0,D=$.dataReady,lt=L(y,it);if(y.isDepthTexture)Pt=F(y.format===ur,y.type),he&&(Vt?e.texStorage2D(i.TEXTURE_2D,1,Pt,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,Pt,it.width,it.height,0,xt,Dt,null));else if(y.isDataTexture)if(Yt.length>0){Vt&&he&&e.texStorage2D(i.TEXTURE_2D,lt,Pt,Yt[0].width,Yt[0].height);for(let q=0,K=Yt.length;q<K;q++)yt=Yt[q],Vt?D&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,yt.width,yt.height,xt,Dt,yt.data):e.texImage2D(i.TEXTURE_2D,q,Pt,yt.width,yt.height,0,xt,Dt,yt.data);y.generateMipmaps=!1}else Vt?(he&&e.texStorage2D(i.TEXTURE_2D,lt,Pt,it.width,it.height),D&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,it.width,it.height,xt,Dt,it.data)):e.texImage2D(i.TEXTURE_2D,0,Pt,it.width,it.height,0,xt,Dt,it.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Vt&&he&&e.texStorage3D(i.TEXTURE_2D_ARRAY,lt,Pt,Yt[0].width,Yt[0].height,it.depth);for(let q=0,K=Yt.length;q<K;q++)if(yt=Yt[q],y.format!==kn)if(xt!==null)if(Vt){if(D)if(y.layerUpdates.size>0){let mt=df(yt.width,yt.height,y.format,y.type);for(let ft of y.layerUpdates){let Ot=yt.data.subarray(ft*mt/yt.data.BYTES_PER_ELEMENT,(ft+1)*mt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,ft,yt.width,yt.height,1,xt,Ot)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,yt.width,yt.height,it.depth,xt,yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,Pt,yt.width,yt.height,it.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?D&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,yt.width,yt.height,it.depth,xt,Dt,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,q,Pt,yt.width,yt.height,it.depth,0,xt,Dt,yt.data)}else{Vt&&he&&e.texStorage2D(i.TEXTURE_2D,lt,Pt,Yt[0].width,Yt[0].height);for(let q=0,K=Yt.length;q<K;q++)yt=Yt[q],y.format!==kn?xt!==null?Vt?D&&e.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,yt.width,yt.height,xt,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,q,Pt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?D&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,yt.width,yt.height,xt,Dt,yt.data):e.texImage2D(i.TEXTURE_2D,q,Pt,yt.width,yt.height,0,xt,Dt,yt.data)}else if(y.isDataArrayTexture)if(Vt){if(he&&e.texStorage3D(i.TEXTURE_2D_ARRAY,lt,Pt,it.width,it.height,it.depth),D)if(y.layerUpdates.size>0){let q=df(it.width,it.height,y.format,y.type);for(let K of y.layerUpdates){let mt=it.data.subarray(K*q/it.data.BYTES_PER_ELEMENT,(K+1)*q/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,it.width,it.height,1,xt,Dt,mt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,xt,Dt,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Pt,it.width,it.height,it.depth,0,xt,Dt,it.data);else if(y.isData3DTexture)Vt?(he&&e.texStorage3D(i.TEXTURE_3D,lt,Pt,it.width,it.height,it.depth),D&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,xt,Dt,it.data)):e.texImage3D(i.TEXTURE_3D,0,Pt,it.width,it.height,it.depth,0,xt,Dt,it.data);else if(y.isFramebufferTexture){if(he)if(Vt)e.texStorage2D(i.TEXTURE_2D,lt,Pt,it.width,it.height);else{let q=it.width,K=it.height;for(let mt=0;mt<lt;mt++)e.texImage2D(i.TEXTURE_2D,mt,Pt,q,K,0,xt,Dt,null),q>>=1,K>>=1}}else if(Yt.length>0){if(Vt&&he){let q=Tt(Yt[0]);e.texStorage2D(i.TEXTURE_2D,lt,Pt,q.width,q.height)}for(let q=0,K=Yt.length;q<K;q++)yt=Yt[q],Vt?D&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,xt,Dt,yt):e.texImage2D(i.TEXTURE_2D,q,Pt,xt,Dt,yt);y.generateMipmaps=!1}else if(Vt){if(he){let q=Tt(it);e.texStorage2D(i.TEXTURE_2D,lt,Pt,q.width,q.height)}D&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,Dt,it)}else e.texImage2D(i.TEXTURE_2D,0,Pt,xt,Dt,it);m(y)&&p(J),St.__version=$.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function Q(w,y,G){if(y.image.length!==6)return;let J=Mt(w,y),tt=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+G);let $=n.get(tt);if(tt.version!==$.__version||J===!0){e.activeTexture(i.TEXTURE0+G);let St=Jt.getPrimaries(Jt.workingColorSpace),ut=y.colorSpace===Oi?null:Jt.getPrimaries(y.colorSpace),gt=y.colorSpace===Oi||St===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let $t=y.isCompressedTexture||y.image[0].isCompressedTexture,it=y.image[0]&&y.image[0].isDataTexture,xt=[];for(let K=0;K<6;K++)!$t&&!it?xt[K]=x(y.image[K],!0,s.maxCubemapSize):xt[K]=it?y.image[K].image:y.image[K],xt[K]=de(y,xt[K]);let Dt=xt[0],Pt=r.convert(y.format,y.colorSpace),yt=r.convert(y.type),Yt=M(y.internalFormat,Pt,yt,y.colorSpace),Vt=y.isVideoTexture!==!0,he=$.__version===void 0||J===!0,D=tt.dataReady,lt=L(y,Dt);pt(i.TEXTURE_CUBE_MAP,y);let q;if($t){Vt&&he&&e.texStorage2D(i.TEXTURE_CUBE_MAP,lt,Yt,Dt.width,Dt.height);for(let K=0;K<6;K++){q=xt[K].mipmaps;for(let mt=0;mt<q.length;mt++){let ft=q[mt];y.format!==kn?Pt!==null?Vt?D&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt,0,0,ft.width,ft.height,Pt,ft.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt,Yt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt,0,0,ft.width,ft.height,Pt,yt,ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt,Yt,ft.width,ft.height,0,Pt,yt,ft.data)}}}else{if(q=y.mipmaps,Vt&&he){q.length>0&&lt++;let K=Tt(xt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,lt,Yt,K.width,K.height)}for(let K=0;K<6;K++)if(it){Vt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,xt[K].width,xt[K].height,Pt,yt,xt[K].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Yt,xt[K].width,xt[K].height,0,Pt,yt,xt[K].data);for(let mt=0;mt<q.length;mt++){let Ot=q[mt].image[K].image;Vt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt+1,0,0,Ot.width,Ot.height,Pt,yt,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt+1,Yt,Ot.width,Ot.height,0,Pt,yt,Ot.data)}}else{Vt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Pt,yt,xt[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Yt,Pt,yt,xt[K]);for(let mt=0;mt<q.length;mt++){let ft=q[mt];Vt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt+1,0,0,Pt,yt,ft.image[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt+1,Yt,Pt,yt,ft.image[K])}}}m(y)&&p(i.TEXTURE_CUBE_MAP),$.__version=tt.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function rt(w,y,G,J,tt,$){let St=r.convert(G.format,G.colorSpace),ut=r.convert(G.type),gt=M(G.internalFormat,St,ut,G.colorSpace),$t=n.get(y),it=n.get(G);if(it.__renderTarget=y,!$t.__hasExternalTextures){let xt=Math.max(1,y.width>>$),Dt=Math.max(1,y.height>>$);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,$,gt,xt,Dt,y.depth,0,St,ut,null):e.texImage2D(tt,$,gt,xt,Dt,0,St,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),qt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,tt,it.__webglTexture,0,Xt(y)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,tt,it.__webglTexture,$),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(w,y,G){if(i.bindRenderbuffer(i.RENDERBUFFER,w),y.depthBuffer){let J=y.depthTexture,tt=J&&J.isDepthTexture?J.type:null,$=F(y.stencilBuffer,tt),St=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=Xt(y);qt(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,$,y.width,y.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,$,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,$,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,w)}else{let J=y.textures;for(let tt=0;tt<J.length;tt++){let $=J[tt],St=r.convert($.format,$.colorSpace),ut=r.convert($.type),gt=M($.internalFormat,St,ut,$.colorSpace),$t=Xt(y);G&&qt(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t,gt,y.width,y.height):qt(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t,gt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,gt,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _t(w,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(y.depthTexture);J.__renderTarget=y,(!J.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),k(y.depthTexture,0);let tt=J.__webglTexture,$=Xt(y);if(y.depthTexture.format===sr)qt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(y.depthTexture.format===ur)qt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Ct(w){let y=n.get(w),G=w.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==w.depthTexture){let J=w.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),J){let tt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,J.removeEventListener("dispose",tt)};J.addEventListener("dispose",tt),y.__depthDisposeCallback=tt}y.__boundDepthTexture=J}if(w.depthTexture&&!y.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");_t(y.__webglFramebuffer,w)}else if(G){y.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[J]),y.__webglDepthbuffer[J]===void 0)y.__webglDepthbuffer[J]=i.createRenderbuffer(),ot(y.__webglDepthbuffer[J],w,!1);else{let tt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=y.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,$)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),ot(y.__webglDepthbuffer,w,!1);else{let J=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Et(w,y,G){let J=n.get(w);y!==void 0&&rt(J.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Ct(w)}function Wt(w){let y=w.texture,G=n.get(w),J=n.get(y);w.addEventListener("dispose",S);let tt=w.textures,$=w.isWebGLCubeRenderTarget===!0,St=tt.length>1;if(St||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=y.version,o.memory.textures++),$){G.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(y.mipmaps&&y.mipmaps.length>0){G.__webglFramebuffer[ut]=[];for(let gt=0;gt<y.mipmaps.length;gt++)G.__webglFramebuffer[ut][gt]=i.createFramebuffer()}else G.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){G.__webglFramebuffer=[];for(let ut=0;ut<y.mipmaps.length;ut++)G.__webglFramebuffer[ut]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(St)for(let ut=0,gt=tt.length;ut<gt;ut++){let $t=n.get(tt[ut]);$t.__webglTexture===void 0&&($t.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&qt(w)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ut=0;ut<tt.length;ut++){let gt=tt[ut];G.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[ut]);let $t=r.convert(gt.format,gt.colorSpace),it=r.convert(gt.type),xt=M(gt.internalFormat,$t,it,gt.colorSpace,w.isXRRenderTarget===!0),Dt=Xt(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,xt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,G.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),ot(G.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),pt(i.TEXTURE_CUBE_MAP,y);for(let ut=0;ut<6;ut++)if(y.mipmaps&&y.mipmaps.length>0)for(let gt=0;gt<y.mipmaps.length;gt++)rt(G.__webglFramebuffer[ut][gt],w,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,gt);else rt(G.__webglFramebuffer[ut],w,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(y)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let ut=0,gt=tt.length;ut<gt;ut++){let $t=tt[ut],it=n.get($t);e.bindTexture(i.TEXTURE_2D,it.__webglTexture),pt(i.TEXTURE_2D,$t),rt(G.__webglFramebuffer,w,$t,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,0),m($t)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ut=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,J.__webglTexture),pt(ut,y),y.mipmaps&&y.mipmaps.length>0)for(let gt=0;gt<y.mipmaps.length;gt++)rt(G.__webglFramebuffer[gt],w,y,i.COLOR_ATTACHMENT0,ut,gt);else rt(G.__webglFramebuffer,w,y,i.COLOR_ATTACHMENT0,ut,0);m(y)&&p(ut),e.unbindTexture()}w.depthBuffer&&Ct(w)}function Zt(w){let y=w.textures;for(let G=0,J=y.length;G<J;G++){let tt=y[G];if(m(tt)){let $=A(w),St=n.get(tt).__webglTexture;e.bindTexture($,St),p($),e.unbindTexture()}}}let Se=[],N=[];function yn(w){if(w.samples>0){if(qt(w)===!1){let y=w.textures,G=w.width,J=w.height,tt=i.COLOR_BUFFER_BIT,$=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(w),ut=y.length>1;if(ut)for(let gt=0;gt<y.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let gt=0;gt<y.length;gt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[gt]);let $t=n.get(y[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$t,0)}i.blitFramebuffer(0,0,G,J,0,0,G,J,tt,i.NEAREST),c===!0&&(Se.length=0,N.length=0,Se.push(i.COLOR_ATTACHMENT0+gt),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Se.push($),N.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Se))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let gt=0;gt<y.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,St.__webglColorRenderbuffer[gt]);let $t=n.get(y[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,$t,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){let y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Xt(w){return Math.min(s.maxSamples,w.samples)}function qt(w){let y=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Rt(w){let y=o.render.frame;h.get(w)!==y&&(h.set(w,y),w.update())}function de(w,y){let G=w.colorSpace,J=w.format,tt=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||G!==_r&&G!==Oi&&(Jt.getTransfer(G)===re?(J!==kn||tt!==yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),y}function Tt(w){return typeof HTMLImageElement!="undefined"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame!="undefined"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=O,this.setTexture2D=k,this.setTexture2DArray=z,this.setTexture3D=Z,this.setTextureCube=V,this.rebindTextures=Et,this.setupRenderTarget=Wt,this.updateRenderTargetMipmap=Zt,this.updateMultisampleRenderTarget=yn,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=qt}function ex(i,t){function e(n,s=Oi){let r,o=Jt.getTransfer(s);if(n===yi)return i.UNSIGNED_BYTE;if(n===zl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===kl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Mf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bf)return i.BYTE;if(n===Af)return i.SHORT;if(n===lo)return i.UNSIGNED_SHORT;if(n===Ol)return i.INT;if(n===ps)return i.UNSIGNED_INT;if(n===ei)return i.FLOAT;if(n===mo)return i.HALF_FLOAT;if(n===Sf)return i.ALPHA;if(n===wf)return i.RGB;if(n===kn)return i.RGBA;if(n===Ef)return i.LUMINANCE;if(n===Tf)return i.LUMINANCE_ALPHA;if(n===sr)return i.DEPTH_COMPONENT;if(n===ur)return i.DEPTH_STENCIL;if(n===Vl)return i.RED;if(n===Hl)return i.RED_INTEGER;if(n===Cf)return i.RG;if(n===Gl)return i.RG_INTEGER;if(n===Wl)return i.RGBA_INTEGER;if(n===pa||n===ma||n===ga||n===xa)if(o===re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Rc||n===Dc||n===Lc||n===Ic)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Dc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Lc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pc||n===Bc||n===Uc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pc||n===Bc)return o===re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Uc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Nc||n===Oc||n===zc||n===kc||n===Vc||n===Hc||n===Gc||n===Wc||n===Xc||n===qc||n===Yc||n===Zc||n===$c||n===Jc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Nc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===kc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Gc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$c)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jc)return o===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ya||n===Kc||n===jc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ya)return o===re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rf||n===Qc||n===tl||n===el)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ya)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===tl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===el)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var _l=class extends Ne{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},qe=class extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},nx={type:"move"},ao=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(nx)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new qe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ix=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sx=`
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

}`,vl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new on,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new bn({vertexShader:ix,fragmentShader:sx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new Hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fl=class extends Wi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,x=new vl,m=e.getContextAttributes(),p=null,A=null,M=[],F=[],L=new Nt,E=null,S=new Ne;S.viewport=new be;let T=new Ne;T.viewport=new be;let v=[S,T],_=new _l,C=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Q=M[Y];return Q===void 0&&(Q=new ao,M[Y]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Y){let Q=M[Y];return Q===void 0&&(Q=new ao,M[Y]=Q),Q.getGripSpace()},this.getHand=function(Y){let Q=M[Y];return Q===void 0&&(Q=new ao,M[Y]=Q),Q.getHandSpace()};function U(Y){let Q=F.indexOf(Y.inputSource);if(Q===-1)return;let rt=M[Q];rt!==void 0&&(rt.update(Y.inputSource,Y.frame,l||o),rt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function R(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",R),s.removeEventListener("inputsourceschange",k);for(let Y=0;Y<M.length;Y++){let Q=F[Y];Q!==null&&(F[Y]=null,M[Y].disconnect(Q))}C=null,O=null,x.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,A=null,Mt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",R),s.addEventListener("inputsourceschange",k),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){let Q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),A=new _i(d.framebufferWidth,d.framebufferHeight,{format:kn,type:yi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let Q=null,rt=null,ot=null;m.depth&&(ot=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=m.stencil?ur:sr,rt=m.stencil?hr:ps);let _t={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(_t),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),A=new _i(f.textureWidth,f.textureHeight,{format:kn,type:yi,depthTexture:new Da(f.textureWidth,f.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Mt.setContext(s),Mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function k(Y){for(let Q=0;Q<Y.removed.length;Q++){let rt=Y.removed[Q],ot=F.indexOf(rt);ot>=0&&(F[ot]=null,M[ot].disconnect(rt))}for(let Q=0;Q<Y.added.length;Q++){let rt=Y.added[Q],ot=F.indexOf(rt);if(ot===-1){for(let Ct=0;Ct<M.length;Ct++)if(Ct>=F.length){F.push(rt),ot=Ct;break}else if(F[Ct]===null){F[Ct]=rt,ot=Ct;break}if(ot===-1)break}let _t=M[ot];_t&&_t.connect(rt)}}let z=new I,Z=new I;function V(Y,Q,rt){z.setFromMatrixPosition(Q.matrixWorld),Z.setFromMatrixPosition(rt.matrixWorld);let ot=z.distanceTo(Z),_t=Q.projectionMatrix.elements,Ct=rt.projectionMatrix.elements,Et=_t[14]/(_t[10]-1),Wt=_t[14]/(_t[10]+1),Zt=(_t[9]+1)/_t[5],Se=(_t[9]-1)/_t[5],N=(_t[8]-1)/_t[0],yn=(Ct[8]+1)/Ct[0],Xt=Et*N,qt=Et*yn,Rt=ot/(-N+yn),de=Rt*-N;if(Q.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(de),Y.translateZ(Rt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),_t[10]===-1)Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let Tt=Et+Rt,w=Wt+Rt,y=Xt-de,G=qt+(ot-de),J=Zt*Wt/w*Tt,tt=Se*Wt/w*Tt;Y.projectionMatrix.makePerspective(y,G,J,tt,Tt,w),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function j(Y,Q){Q===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Q.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let Q=Y.near,rt=Y.far;x.texture!==null&&(x.depthNear>0&&(Q=x.depthNear),x.depthFar>0&&(rt=x.depthFar)),_.near=T.near=S.near=Q,_.far=T.far=S.far=rt,(C!==_.near||O!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),C=_.near,O=_.far),S.layers.mask=Y.layers.mask|2,T.layers.mask=Y.layers.mask|4,_.layers.mask=S.layers.mask|T.layers.mask;let ot=Y.parent,_t=_.cameras;j(_,ot);for(let Ct=0;Ct<_t.length;Ct++)j(_t[Ct],ot);_t.length===2?V(_,S,T):_.projectionMatrix.copy(S.projectionMatrix),et(Y,_,ot)};function et(Y,Q,rt){rt===null?Y.matrix.copy(Q.matrixWorld):(Y.matrix.copy(rt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Q.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=sl*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let nt=null;function pt(Y,Q){if(h=Q.getViewerPose(l||o),g=Q,h!==null){let rt=h.views;d!==null&&(t.setRenderTargetFramebuffer(A,d.framebuffer),t.setRenderTarget(A));let ot=!1;rt.length!==_.cameras.length&&(_.cameras.length=0,ot=!0);for(let Ct=0;Ct<rt.length;Ct++){let Et=rt[Ct],Wt=null;if(d!==null)Wt=d.getViewport(Et);else{let Se=u.getViewSubImage(f,Et);Wt=Se.viewport,Ct===0&&(t.setRenderTargetTextures(A,Se.colorTexture,f.ignoreDepthValues?void 0:Se.depthStencilTexture),t.setRenderTarget(A))}let Zt=v[Ct];Zt===void 0&&(Zt=new Ne,Zt.layers.enable(Ct),Zt.viewport=new be,v[Ct]=Zt),Zt.matrix.fromArray(Et.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(Et.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),Ct===0&&(_.matrix.copy(Zt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ot===!0&&_.cameras.push(Zt)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")){let Ct=u.getDepthInformation(rt[0]);Ct&&Ct.isValid&&Ct.texture&&x.init(t,Ct,s.renderState)}}for(let rt=0;rt<M.length;rt++){let ot=F[rt],_t=M[rt];ot!==null&&_t!==void 0&&_t.update(ot,Q,l||o)}nt&&nt(Y,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}let Mt=new Uf;Mt.setAnimationLoop(pt),this.setAnimationLoop=function(Y){nt=Y},this.dispose=function(){}}},cs=new Fn,rx=new Qt;function ox(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Bf(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,A,M,F){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,F)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,A,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ye&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ye&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let A=t.get(p),M=A.envMap,F=A.envMapRotation;M&&(m.envMap.value=M,cs.copy(F),cs.x*=-1,cs.y*=-1,cs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),m.envMapRotation.value.setFromMatrix4(rx.makeRotationFromEuler(cs)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,A,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*A,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,A){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ye&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let A=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ax(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,M){let F=M.program;n.uniformBlockBinding(A,F)}function l(A,M){let F=s[A.id];F===void 0&&(g(A),F=h(A),s[A.id]=F,A.addEventListener("dispose",m));let L=M.program;n.updateUBOMapping(A,L);let E=t.render.frame;r[A.id]!==E&&(f(A),r[A.id]=E)}function h(A){let M=u();A.__bindingPointIndex=M;let F=i.createBuffer(),L=A.__size,E=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,F),i.bufferData(i.UNIFORM_BUFFER,L,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,F),F}function u(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(A){let M=s[A.id],F=A.uniforms,L=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let E=0,S=F.length;E<S;E++){let T=Array.isArray(F[E])?F[E]:[F[E]];for(let v=0,_=T.length;v<_;v++){let C=T[v];if(d(C,E,v,L)===!0){let O=C.__offset,U=Array.isArray(C.value)?C.value:[C.value],R=0;for(let k=0;k<U.length;k++){let z=U[k],Z=x(z);typeof z=="number"||typeof z=="boolean"?(C.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,O+R,C.__data)):z.isMatrix3?(C.__data[0]=z.elements[0],C.__data[1]=z.elements[1],C.__data[2]=z.elements[2],C.__data[3]=0,C.__data[4]=z.elements[3],C.__data[5]=z.elements[4],C.__data[6]=z.elements[5],C.__data[7]=0,C.__data[8]=z.elements[6],C.__data[9]=z.elements[7],C.__data[10]=z.elements[8],C.__data[11]=0):(z.toArray(C.__data,R),R+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(A,M,F,L){let E=A.value,S=M+"_"+F;if(L[S]===void 0)return typeof E=="number"||typeof E=="boolean"?L[S]=E:L[S]=E.clone(),!0;{let T=L[S];if(typeof E=="number"||typeof E=="boolean"){if(T!==E)return L[S]=E,!0}else if(T.equals(E)===!1)return T.copy(E),!0}return!1}function g(A){let M=A.uniforms,F=0,L=16;for(let S=0,T=M.length;S<T;S++){let v=Array.isArray(M[S])?M[S]:[M[S]];for(let _=0,C=v.length;_<C;_++){let O=v[_],U=Array.isArray(O.value)?O.value:[O.value];for(let R=0,k=U.length;R<k;R++){let z=U[R],Z=x(z),V=F%L,j=V%Z.boundary,et=V+j;F+=j,et!==0&&L-et<Z.storage&&(F+=L-et),O.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=F,F+=Z.storage}}}let E=F%L;return E>0&&(F+=L-E),A.__size=F,A.__cache={},this}function x(A){let M={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(M.boundary=4,M.storage=4):A.isVector2?(M.boundary=8,M.storage=8):A.isVector3||A.isColor?(M.boundary=16,M.storage=12):A.isVector4?(M.boundary=16,M.storage=16):A.isMatrix3?(M.boundary=48,M.storage=48):A.isMatrix4?(M.boundary=64,M.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),M}function m(A){let M=A.target;M.removeEventListener("dispose",m);let F=o.indexOf(M.__bindingPointIndex);o.splice(F,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let A in s)i.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var dr=class{constructor(t={}){let{canvas:e=u1(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,A=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Be,this.toneMapping=Vi,this.toneMappingExposure=1;let F=this,L=!1,E=0,S=0,T=null,v=-1,_=null,C=new be,O=new be,U=null,R=new Lt(0),k=0,z=e.width,Z=e.height,V=1,j=null,et=null,nt=new be(0,0,z,Z),pt=new be(0,0,z,Z),Mt=!1,Y=new ho,Q=!1,rt=!1,ot=new Qt,_t=new Qt,Ct=new I,Et=new be,Wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Zt=!1;function Se(){return T===null?V:1}let N=n;function yn(b,P){return e.getContext(b,P)}try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),N===null){let P="webgl2";if(N=yn(P,b),N===null)throw yn(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Xt,qt,Rt,de,Tt,w,y,G,J,tt,$,St,ut,gt,$t,it,xt,Dt,Pt,yt,Yt,Vt,he,D;function lt(){Xt=new Ag(N),Xt.init(),Vt=new ex(N,Xt),qt=new xg(N,Xt,t,Vt),Rt=new j3(N,Xt),qt.reverseDepthBuffer&&f&&Rt.buffers.depth.setReversed(!0),de=new wg(N),Tt=new z3,w=new tx(N,Xt,Rt,Tt,qt,Vt,de),y=new _g(F),G=new bg(F),J=new I1(N),he=new mg(N,J),tt=new Mg(N,J,de,he),$=new Tg(N,tt,J,de),Pt=new Eg(N,qt,w),it=new yg(Tt),St=new O3(F,y,G,Xt,qt,he,it),ut=new ox(F,Tt),gt=new V3,$t=new Y3(Xt),Dt=new pg(F,y,G,Rt,$,d,c),xt=new J3(F,$,qt),D=new ax(N,de,qt,Rt),yt=new gg(N,Xt,de),Yt=new Sg(N,Xt,de),de.programs=St.programs,F.capabilities=qt,F.extensions=Xt,F.properties=Tt,F.renderLists=gt,F.shadowMap=xt,F.state=Rt,F.info=de}lt();let q=new Fl(F,N);this.xr=q,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let b=Xt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Xt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(b){b!==void 0&&(V=b,this.setSize(z,Z,!1))},this.getSize=function(b){return b.set(z,Z)},this.setSize=function(b,P,W=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=b,Z=P,e.width=Math.floor(b*V),e.height=Math.floor(P*V),W===!0&&(e.style.width=b+"px",e.style.height=P+"px"),this.setViewport(0,0,b,P)},this.getDrawingBufferSize=function(b){return b.set(z*V,Z*V).floor()},this.setDrawingBufferSize=function(b,P,W){z=b,Z=P,V=W,e.width=Math.floor(b*W),e.height=Math.floor(P*W),this.setViewport(0,0,b,P)},this.getCurrentViewport=function(b){return b.copy(C)},this.getViewport=function(b){return b.copy(nt)},this.setViewport=function(b,P,W,X){b.isVector4?nt.set(b.x,b.y,b.z,b.w):nt.set(b,P,W,X),Rt.viewport(C.copy(nt).multiplyScalar(V).round())},this.getScissor=function(b){return b.copy(pt)},this.setScissor=function(b,P,W,X){b.isVector4?pt.set(b.x,b.y,b.z,b.w):pt.set(b,P,W,X),Rt.scissor(O.copy(pt).multiplyScalar(V).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(b){Rt.setScissorTest(Mt=b)},this.setOpaqueSort=function(b){j=b},this.setTransparentSort=function(b){et=b},this.getClearColor=function(b){return b.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor.apply(Dt,arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha.apply(Dt,arguments)},this.clear=function(b=!0,P=!0,W=!0){let X=0;if(b){let B=!1;if(T!==null){let st=T.texture.format;B=st===Wl||st===Gl||st===Hl}if(B){let st=T.texture.type,dt=st===yi||st===ps||st===lo||st===hr||st===zl||st===kl,Ft=Dt.getClearColor(),bt=Dt.getClearAlpha(),Bt=Ft.r,zt=Ft.g,At=Ft.b;dt?(g[0]=Bt,g[1]=zt,g[2]=At,g[3]=bt,N.clearBufferuiv(N.COLOR,0,g)):(x[0]=Bt,x[1]=zt,x[2]=At,x[3]=bt,N.clearBufferiv(N.COLOR,0,x))}else X|=N.COLOR_BUFFER_BIT}P&&(X|=N.DEPTH_BUFFER_BIT),W&&(X|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),gt.dispose(),$t.dispose(),Tt.dispose(),y.dispose(),G.dispose(),$.dispose(),he.dispose(),D.dispose(),St.dispose(),q.dispose(),q.removeEventListener("sessionstart",ru),q.removeEventListener("sessionend",ou),ns.stop()};function K(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let b=de.autoReset,P=xt.enabled,W=xt.autoUpdate,X=xt.needsUpdate,B=xt.type;lt(),de.autoReset=b,xt.enabled=P,xt.autoUpdate=W,xt.needsUpdate=X,xt.type=B}function ft(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Ot(b){let P=b.target;P.removeEventListener("dispose",Ot),Fe(P)}function Fe(b){Ge(b),Tt.remove(b)}function Ge(b){let P=Tt.get(b).programs;P!==void 0&&(P.forEach(function(W){St.releaseProgram(W)}),b.isShaderMaterial&&St.releaseShaderCache(b))}this.renderBufferDirect=function(b,P,W,X,B,st){P===null&&(P=Wt);let dt=B.isMesh&&B.matrixWorld.determinant()<0,Ft=_p(b,P,W,X,B);Rt.setMaterial(X,dt);let bt=W.index,Bt=1;if(X.wireframe===!0){if(bt=tt.getWireframeAttribute(W),bt===void 0)return;Bt=2}let zt=W.drawRange,At=W.attributes.position,jt=zt.start*Bt,ue=(zt.start+zt.count)*Bt;st!==null&&(jt=Math.max(jt,st.start*Bt),ue=Math.min(ue,(st.start+st.count)*Bt)),bt!==null?(jt=Math.max(jt,0),ue=Math.min(ue,bt.count)):At!=null&&(jt=Math.max(jt,0),ue=Math.min(ue,At.count));let pe=ue-jt;if(pe<0||pe===1/0)return;he.setup(B,X,Ft,W,bt);let sn,te=yt;if(bt!==null&&(sn=J.get(bt),te=Yt,te.setIndex(sn)),B.isMesh)X.wireframe===!0?(Rt.setLineWidth(X.wireframeLinewidth*Se()),te.setMode(N.LINES)):te.setMode(N.TRIANGLES);else if(B.isLine){let wt=X.linewidth;wt===void 0&&(wt=1),Rt.setLineWidth(wt*Se()),B.isLineSegments?te.setMode(N.LINES):B.isLineLoop?te.setMode(N.LINE_LOOP):te.setMode(N.LINE_STRIP)}else B.isPoints?te.setMode(N.POINTS):B.isSprite&&te.setMode(N.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)te.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Xt.get("WEBGL_multi_draw"))te.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let wt=B._multiDrawStarts,ci=B._multiDrawCounts,ee=B._multiDrawCount,Bn=bt?J.get(bt).bytesPerElement:1,Us=Tt.get(X).currentProgram.getUniforms();for(let cn=0;cn<ee;cn++)Us.setValue(N,"_gl_DrawID",cn),te.render(wt[cn]/Bn,ci[cn])}else if(B.isInstancedMesh)te.renderInstances(jt,pe,B.count);else if(W.isInstancedBufferGeometry){let wt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,ci=Math.min(W.instanceCount,wt);te.renderInstances(jt,pe,ci)}else te.render(jt,pe)};function ne(b,P,W){b.transparent===!0&&b.side===zn&&b.forceSinglePass===!1?(b.side=Ye,b.needsUpdate=!0,Vo(b,P,W),b.side=Gi,b.needsUpdate=!0,Vo(b,P,W),b.side=zn):Vo(b,P,W)}this.compile=function(b,P,W=null){W===null&&(W=b),p=$t.get(W),p.init(P),M.push(p),W.traverseVisible(function(B){B.isLight&&B.layers.test(P.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),b!==W&&b.traverseVisible(function(B){B.isLight&&B.layers.test(P.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let X=new Set;return b.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let st=B.material;if(st)if(Array.isArray(st))for(let dt=0;dt<st.length;dt++){let Ft=st[dt];ne(Ft,W,B),X.add(Ft)}else ne(st,W,B),X.add(st)}),M.pop(),p=null,X},this.compileAsync=function(b,P,W=null){let X=this.compile(b,P,W);return new Promise(B=>{function st(){if(X.forEach(function(dt){Tt.get(dt).currentProgram.isReady()&&X.delete(dt)}),X.size===0){B(b);return}setTimeout(st,10)}Xt.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let Pn=null;function ai(b){Pn&&Pn(b)}function ru(){ns.stop()}function ou(){ns.start()}let ns=new Uf;ns.setAnimationLoop(ai),typeof self!="undefined"&&ns.setContext(self),this.setAnimationLoop=function(b){Pn=b,q.setAnimationLoop(b),b===null?ns.stop():ns.start()},q.addEventListener("sessionstart",ru),q.addEventListener("sessionend",ou),this.render=function(b,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(P),P=q.getCamera()),b.isScene===!0&&b.onBeforeRender(F,b,P,T),p=$t.get(b,M.length),p.init(P),M.push(p),_t.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),Y.setFromProjectionMatrix(_t),rt=this.localClippingEnabled,Q=it.init(this.clippingPlanes,rt),m=gt.get(b,A.length),m.init(),A.push(m),q.enabled===!0&&q.isPresenting===!0){let st=F.xr.getDepthSensingMesh();st!==null&&z0(st,P,-1/0,F.sortObjects)}z0(b,P,0,F.sortObjects),m.finish(),F.sortObjects===!0&&m.sort(j,et),Zt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Zt&&Dt.addToRenderList(m,b),this.info.render.frame++,Q===!0&&it.beginShadows();let W=p.state.shadowsArray;xt.render(W,b,P),Q===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,B=m.transmissive;if(p.setupLights(),P.isArrayCamera){let st=P.cameras;if(B.length>0)for(let dt=0,Ft=st.length;dt<Ft;dt++){let bt=st[dt];cu(X,B,b,bt)}Zt&&Dt.render(b);for(let dt=0,Ft=st.length;dt<Ft;dt++){let bt=st[dt];au(m,b,bt,bt.viewport)}}else B.length>0&&cu(X,B,b,P),Zt&&Dt.render(b),au(m,b,P);T!==null&&(w.updateMultisampleRenderTarget(T),w.updateRenderTargetMipmap(T)),b.isScene===!0&&b.onAfterRender(F,b,P),he.resetDefaultState(),v=-1,_=null,M.pop(),M.length>0?(p=M[M.length-1],Q===!0&&it.setGlobalState(F.clippingPlanes,p.state.camera)):p=null,A.pop(),A.length>0?m=A[A.length-1]:m=null};function z0(b,P,W,X){if(b.visible===!1)return;if(b.layers.test(P.layers)){if(b.isGroup)W=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(P);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Y.intersectsSprite(b)){X&&Et.setFromMatrixPosition(b.matrixWorld).applyMatrix4(_t);let dt=$.update(b),Ft=b.material;Ft.visible&&m.push(b,dt,Ft,W,Et.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Y.intersectsObject(b))){let dt=$.update(b),Ft=b.material;if(X&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Et.copy(b.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Et.copy(dt.boundingSphere.center)),Et.applyMatrix4(b.matrixWorld).applyMatrix4(_t)),Array.isArray(Ft)){let bt=dt.groups;for(let Bt=0,zt=bt.length;Bt<zt;Bt++){let At=bt[Bt],jt=Ft[At.materialIndex];jt&&jt.visible&&m.push(b,dt,jt,W,Et.z,At)}}else Ft.visible&&m.push(b,dt,Ft,W,Et.z,null)}}let st=b.children;for(let dt=0,Ft=st.length;dt<Ft;dt++)z0(st[dt],P,W,X)}function au(b,P,W,X){let B=b.opaque,st=b.transmissive,dt=b.transparent;p.setupLightsView(W),Q===!0&&it.setGlobalState(F.clippingPlanes,W),X&&Rt.viewport(C.copy(X)),B.length>0&&ko(B,P,W),st.length>0&&ko(st,P,W),dt.length>0&&ko(dt,P,W),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function cu(b,P,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new _i(1,1,{generateMipmaps:!0,type:Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float")?mo:yi,minFilter:ds,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));let st=p.state.transmissionRenderTarget[X.id],dt=X.viewport||C;st.setSize(dt.z,dt.w);let Ft=F.getRenderTarget();F.setRenderTarget(st),F.getClearColor(R),k=F.getClearAlpha(),k<1&&F.setClearColor(16777215,.5),F.clear(),Zt&&Dt.render(W);let bt=F.toneMapping;F.toneMapping=Vi;let Bt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),Q===!0&&it.setGlobalState(F.clippingPlanes,X),ko(b,W,X),w.updateMultisampleRenderTarget(st),w.updateRenderTargetMipmap(st),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let At=0,jt=P.length;At<jt;At++){let ue=P[At],pe=ue.object,sn=ue.geometry,te=ue.material,wt=ue.group;if(te.side===zn&&pe.layers.test(X.layers)){let ci=te.side;te.side=Ye,te.needsUpdate=!0,lu(pe,W,X,sn,te,wt),te.side=ci,te.needsUpdate=!0,zt=!0}}zt===!0&&(w.updateMultisampleRenderTarget(st),w.updateRenderTargetMipmap(st))}F.setRenderTarget(Ft),F.setClearColor(R,k),Bt!==void 0&&(X.viewport=Bt),F.toneMapping=bt}function ko(b,P,W){let X=P.isScene===!0?P.overrideMaterial:null;for(let B=0,st=b.length;B<st;B++){let dt=b[B],Ft=dt.object,bt=dt.geometry,Bt=X===null?dt.material:X,zt=dt.group;Ft.layers.test(W.layers)&&lu(Ft,P,W,bt,Bt,zt)}}function lu(b,P,W,X,B,st){b.onBeforeRender(F,P,W,X,B,st),b.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),B.onBeforeRender(F,P,W,X,b,st),B.transparent===!0&&B.side===zn&&B.forceSinglePass===!1?(B.side=Ye,B.needsUpdate=!0,F.renderBufferDirect(W,P,X,B,b,st),B.side=Gi,B.needsUpdate=!0,F.renderBufferDirect(W,P,X,B,b,st),B.side=zn):F.renderBufferDirect(W,P,X,B,b,st),b.onAfterRender(F,P,W,X,B,st)}function Vo(b,P,W){P.isScene!==!0&&(P=Wt);let X=Tt.get(b),B=p.state.lights,st=p.state.shadowsArray,dt=B.state.version,Ft=St.getParameters(b,B.state,st,P,W),bt=St.getProgramCacheKey(Ft),Bt=X.programs;X.environment=b.isMeshStandardMaterial?P.environment:null,X.fog=P.fog,X.envMap=(b.isMeshStandardMaterial?G:y).get(b.envMap||X.environment),X.envMapRotation=X.environment!==null&&b.envMap===null?P.environmentRotation:b.envMapRotation,Bt===void 0&&(b.addEventListener("dispose",Ot),Bt=new Map,X.programs=Bt);let zt=Bt.get(bt);if(zt!==void 0){if(X.currentProgram===zt&&X.lightsStateVersion===dt)return uu(b,Ft),zt}else Ft.uniforms=St.getUniforms(b),b.onBeforeCompile(Ft,F),zt=St.acquireProgram(Ft,bt),Bt.set(bt,zt),X.uniforms=Ft.uniforms;let At=X.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(At.clippingPlanes=it.uniform),uu(b,Ft),X.needsLights=Fp(b),X.lightsStateVersion=dt,X.needsLights&&(At.ambientLightColor.value=B.state.ambient,At.lightProbe.value=B.state.probe,At.directionalLights.value=B.state.directional,At.directionalLightShadows.value=B.state.directionalShadow,At.spotLights.value=B.state.spot,At.spotLightShadows.value=B.state.spotShadow,At.rectAreaLights.value=B.state.rectArea,At.ltc_1.value=B.state.rectAreaLTC1,At.ltc_2.value=B.state.rectAreaLTC2,At.pointLights.value=B.state.point,At.pointLightShadows.value=B.state.pointShadow,At.hemisphereLights.value=B.state.hemi,At.directionalShadowMap.value=B.state.directionalShadowMap,At.directionalShadowMatrix.value=B.state.directionalShadowMatrix,At.spotShadowMap.value=B.state.spotShadowMap,At.spotLightMatrix.value=B.state.spotLightMatrix,At.spotLightMap.value=B.state.spotLightMap,At.pointShadowMap.value=B.state.pointShadowMap,At.pointShadowMatrix.value=B.state.pointShadowMatrix),X.currentProgram=zt,X.uniformsList=null,zt}function hu(b){if(b.uniformsList===null){let P=b.currentProgram.getUniforms();b.uniformsList=or.seqWithValue(P.seq,b.uniforms)}return b.uniformsList}function uu(b,P){let W=Tt.get(b);W.outputColorSpace=P.outputColorSpace,W.batching=P.batching,W.batchingColor=P.batchingColor,W.instancing=P.instancing,W.instancingColor=P.instancingColor,W.instancingMorph=P.instancingMorph,W.skinning=P.skinning,W.morphTargets=P.morphTargets,W.morphNormals=P.morphNormals,W.morphColors=P.morphColors,W.morphTargetsCount=P.morphTargetsCount,W.numClippingPlanes=P.numClippingPlanes,W.numIntersection=P.numClipIntersection,W.vertexAlphas=P.vertexAlphas,W.vertexTangents=P.vertexTangents,W.toneMapping=P.toneMapping}function _p(b,P,W,X,B){P.isScene!==!0&&(P=Wt),w.resetTextureUnits();let st=P.fog,dt=X.isMeshStandardMaterial?P.environment:null,Ft=T===null?F.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:_r,bt=(X.isMeshStandardMaterial?G:y).get(X.envMap||dt),Bt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,zt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),At=!!W.morphAttributes.position,jt=!!W.morphAttributes.normal,ue=!!W.morphAttributes.color,pe=Vi;X.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(pe=F.toneMapping);let sn=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,te=sn!==void 0?sn.length:0,wt=Tt.get(X),ci=p.state.lights;if(Q===!0&&(rt===!0||b!==_)){let _n=b===_&&X.id===v;it.setState(X,b,_n)}let ee=!1;X.version===wt.__version?(wt.needsLights&&wt.lightsStateVersion!==ci.state.version||wt.outputColorSpace!==Ft||B.isBatchedMesh&&wt.batching===!1||!B.isBatchedMesh&&wt.batching===!0||B.isBatchedMesh&&wt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&wt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&wt.instancing===!1||!B.isInstancedMesh&&wt.instancing===!0||B.isSkinnedMesh&&wt.skinning===!1||!B.isSkinnedMesh&&wt.skinning===!0||B.isInstancedMesh&&wt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&wt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&wt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&wt.instancingMorph===!1&&B.morphTexture!==null||wt.envMap!==bt||X.fog===!0&&wt.fog!==st||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==it.numPlanes||wt.numIntersection!==it.numIntersection)||wt.vertexAlphas!==Bt||wt.vertexTangents!==zt||wt.morphTargets!==At||wt.morphNormals!==jt||wt.morphColors!==ue||wt.toneMapping!==pe||wt.morphTargetsCount!==te)&&(ee=!0):(ee=!0,wt.__version=X.version);let Bn=wt.currentProgram;ee===!0&&(Bn=Vo(X,P,B));let Us=!1,cn=!1,Zr=!1,me=Bn.getUniforms(),Kn=wt.uniforms;if(Rt.useProgram(Bn.program)&&(Us=!0,cn=!0,Zr=!0),X.id!==v&&(v=X.id,cn=!0),Us||_!==b){Rt.buffers.depth.getReversed()?(ot.copy(b.projectionMatrix),d1(ot),p1(ot),me.setValue(N,"projectionMatrix",ot)):me.setValue(N,"projectionMatrix",b.projectionMatrix),me.setValue(N,"viewMatrix",b.matrixWorldInverse);let Ri=me.map.cameraPosition;Ri!==void 0&&Ri.setValue(N,Ct.setFromMatrixPosition(b.matrixWorld)),qt.logarithmicDepthBuffer&&me.setValue(N,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&me.setValue(N,"isOrthographic",b.isOrthographicCamera===!0),_!==b&&(_=b,cn=!0,Zr=!0)}if(B.isSkinnedMesh){me.setOptional(N,B,"bindMatrix"),me.setOptional(N,B,"bindMatrixInverse");let _n=B.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),me.setValue(N,"boneTexture",_n.boneTexture,w))}B.isBatchedMesh&&(me.setOptional(N,B,"batchingTexture"),me.setValue(N,"batchingTexture",B._matricesTexture,w),me.setOptional(N,B,"batchingIdTexture"),me.setValue(N,"batchingIdTexture",B._indirectTexture,w),me.setOptional(N,B,"batchingColorTexture"),B._colorsTexture!==null&&me.setValue(N,"batchingColorTexture",B._colorsTexture,w));let $r=W.morphAttributes;if(($r.position!==void 0||$r.normal!==void 0||$r.color!==void 0)&&Pt.update(B,W,Bn),(cn||wt.receiveShadow!==B.receiveShadow)&&(wt.receiveShadow=B.receiveShadow,me.setValue(N,"receiveShadow",B.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Kn.envMap.value=bt,Kn.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&P.environment!==null&&(Kn.envMapIntensity.value=P.environmentIntensity),cn&&(me.setValue(N,"toneMappingExposure",F.toneMappingExposure),wt.needsLights&&vp(Kn,Zr),st&&X.fog===!0&&ut.refreshFogUniforms(Kn,st),ut.refreshMaterialUniforms(Kn,X,V,Z,p.state.transmissionRenderTarget[b.id]),or.upload(N,hu(wt),Kn,w)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(or.upload(N,hu(wt),Kn,w),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&me.setValue(N,"center",B.center),me.setValue(N,"modelViewMatrix",B.modelViewMatrix),me.setValue(N,"normalMatrix",B.normalMatrix),me.setValue(N,"modelMatrix",B.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let _n=X.uniformsGroups;for(let Ri=0,Di=_n.length;Ri<Di;Ri++){let fu=_n[Ri];D.update(fu,Bn),D.bind(fu,Bn)}}return Bn}function vp(b,P){b.ambientLightColor.needsUpdate=P,b.lightProbe.needsUpdate=P,b.directionalLights.needsUpdate=P,b.directionalLightShadows.needsUpdate=P,b.pointLights.needsUpdate=P,b.pointLightShadows.needsUpdate=P,b.spotLights.needsUpdate=P,b.spotLightShadows.needsUpdate=P,b.rectAreaLights.needsUpdate=P,b.hemisphereLights.needsUpdate=P}function Fp(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(b,P,W){Tt.get(b.texture).__webglTexture=P,Tt.get(b.depthTexture).__webglTexture=W;let X=Tt.get(b);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||Xt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,P){let W=Tt.get(b);W.__webglFramebuffer=P,W.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(b,P=0,W=0){T=b,E=P,S=W;let X=!0,B=null,st=!1,dt=!1;if(b){let bt=Tt.get(b);if(bt.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(N.FRAMEBUFFER,null),X=!1;else if(bt.__webglFramebuffer===void 0)w.setupRenderTarget(b);else if(bt.__hasExternalTextures)w.rebindTextures(b,Tt.get(b.texture).__webglTexture,Tt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let At=b.depthTexture;if(bt.__boundDepthTexture!==At){if(At!==null&&Tt.has(At)&&(b.width!==At.image.width||b.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(b)}}let Bt=b.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(dt=!0);let zt=Tt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(zt[P])?B=zt[P][W]:B=zt[P],st=!0):b.samples>0&&w.useMultisampledRTT(b)===!1?B=Tt.get(b).__webglMultisampledFramebuffer:Array.isArray(zt)?B=zt[W]:B=zt,C.copy(b.viewport),O.copy(b.scissor),U=b.scissorTest}else C.copy(nt).multiplyScalar(V).floor(),O.copy(pt).multiplyScalar(V).floor(),U=Mt;if(Rt.bindFramebuffer(N.FRAMEBUFFER,B)&&X&&Rt.drawBuffers(b,B),Rt.viewport(C),Rt.scissor(O),Rt.setScissorTest(U),st){let bt=Tt.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+P,bt.__webglTexture,W)}else if(dt){let bt=Tt.get(b.texture),Bt=P||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,bt.__webglTexture,W||0,Bt)}v=-1},this.readRenderTargetPixels=function(b,P,W,X,B,st,dt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=Tt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&dt!==void 0&&(Ft=Ft[dt]),Ft){Rt.bindFramebuffer(N.FRAMEBUFFER,Ft);try{let bt=b.texture,Bt=bt.format,zt=bt.type;if(!qt.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qt.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=b.width-X&&W>=0&&W<=b.height-B&&N.readPixels(P,W,X,B,Vt.convert(Bt),Vt.convert(zt),st)}finally{let bt=T!==null?Tt.get(T).__webglFramebuffer:null;Rt.bindFramebuffer(N.FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(b,P,W,X,B,st,dt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=Tt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&dt!==void 0&&(Ft=Ft[dt]),Ft){let bt=b.texture,Bt=bt.format,zt=bt.type;if(!qt.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qt.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(P>=0&&P<=b.width-X&&W>=0&&W<=b.height-B){Rt.bindFramebuffer(N.FRAMEBUFFER,Ft);let At=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,At),N.bufferData(N.PIXEL_PACK_BUFFER,st.byteLength,N.STREAM_READ),N.readPixels(P,W,X,B,Vt.convert(Bt),Vt.convert(zt),0);let jt=T!==null?Tt.get(T).__webglFramebuffer:null;Rt.bindFramebuffer(N.FRAMEBUFFER,jt);let ue=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await f1(N,ue,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,At),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,st),N.deleteBuffer(At),N.deleteSync(ue),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,P=null,W=0){b.isTexture!==!0&&(ro("WebGLRenderer: copyFramebufferToTexture function signature has changed."),P=arguments[0]||null,b=arguments[1]);let X=Math.pow(2,-W),B=Math.floor(b.image.width*X),st=Math.floor(b.image.height*X),dt=P!==null?P.x:0,Ft=P!==null?P.y:0;w.setTexture2D(b,0),N.copyTexSubImage2D(N.TEXTURE_2D,W,0,0,dt,Ft,B,st),Rt.unbindTexture()},this.copyTextureToTexture=function(b,P,W=null,X=null,B=0){b.isTexture!==!0&&(ro("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,b=arguments[1],P=arguments[2],B=arguments[3]||0,W=null);let st,dt,Ft,bt,Bt,zt,At,jt,ue,pe=b.isCompressedTexture?b.mipmaps[B]:b.image;W!==null?(st=W.max.x-W.min.x,dt=W.max.y-W.min.y,Ft=W.isBox3?W.max.z-W.min.z:1,bt=W.min.x,Bt=W.min.y,zt=W.isBox3?W.min.z:0):(st=pe.width,dt=pe.height,Ft=pe.depth||1,bt=0,Bt=0,zt=0),X!==null?(At=X.x,jt=X.y,ue=X.z):(At=0,jt=0,ue=0);let sn=Vt.convert(P.format),te=Vt.convert(P.type),wt;P.isData3DTexture?(w.setTexture3D(P,0),wt=N.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(w.setTexture2DArray(P,0),wt=N.TEXTURE_2D_ARRAY):(w.setTexture2D(P,0),wt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,P.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,P.unpackAlignment);let ci=N.getParameter(N.UNPACK_ROW_LENGTH),ee=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Bn=N.getParameter(N.UNPACK_SKIP_PIXELS),Us=N.getParameter(N.UNPACK_SKIP_ROWS),cn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,pe.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,pe.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,bt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Bt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,zt);let Zr=b.isDataArrayTexture||b.isData3DTexture,me=P.isDataArrayTexture||P.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){let Kn=Tt.get(b),$r=Tt.get(P),_n=Tt.get(Kn.__renderTarget),Ri=Tt.get($r.__renderTarget);Rt.bindFramebuffer(N.READ_FRAMEBUFFER,_n.__webglFramebuffer),Rt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ri.__webglFramebuffer);for(let Di=0;Di<Ft;Di++)Zr&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Tt.get(b).__webglTexture,B,zt+Di),b.isDepthTexture?(me&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Tt.get(P).__webglTexture,B,ue+Di),N.blitFramebuffer(bt,Bt,st,dt,At,jt,st,dt,N.DEPTH_BUFFER_BIT,N.NEAREST)):me?N.copyTexSubImage3D(wt,B,At,jt,ue+Di,bt,Bt,st,dt):N.copyTexSubImage2D(wt,B,At,jt,ue+Di,bt,Bt,st,dt);Rt.bindFramebuffer(N.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else me?b.isDataTexture||b.isData3DTexture?N.texSubImage3D(wt,B,At,jt,ue,st,dt,Ft,sn,te,pe.data):P.isCompressedArrayTexture?N.compressedTexSubImage3D(wt,B,At,jt,ue,st,dt,Ft,sn,pe.data):N.texSubImage3D(wt,B,At,jt,ue,st,dt,Ft,sn,te,pe):b.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,B,At,jt,st,dt,sn,te,pe.data):b.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,B,At,jt,pe.width,pe.height,sn,pe.data):N.texSubImage2D(N.TEXTURE_2D,B,At,jt,st,dt,sn,te,pe);N.pixelStorei(N.UNPACK_ROW_LENGTH,ci),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ee),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Bn),N.pixelStorei(N.UNPACK_SKIP_ROWS,Us),N.pixelStorei(N.UNPACK_SKIP_IMAGES,cn),B===0&&P.generateMipmaps&&N.generateMipmap(wt),Rt.unbindTexture()},this.copyTextureToTexture3D=function(b,P,W=null,X=null,B=0){return b.isTexture!==!0&&(ro("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,b=arguments[2],P=arguments[3],B=arguments[4]||0),ro('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,P,W,X,B)},this.initRenderTarget=function(b){Tt.get(b).__webglFramebuffer===void 0&&w.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?w.setTextureCube(b,0):b.isData3DTexture?w.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?w.setTexture2DArray(b,0):w.setTexture2D(b,0),Rt.unbindTexture()},this.resetState=function(){E=0,S=0,T=null,Rt.reset(),he.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}};var La=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Lt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},pr=class extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ia=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=il,this.updateRanges=[],this.version=0,this.uuid=Hi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ke=new I,uo=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=oe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Qn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Qn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Qn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Qn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),s=oe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),s=oe(s,this.array),r=oe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ae(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},fo=class extends Xi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ks,to=new I,js=new I,Qs=new I,tr=new Nt,eo=new Nt,Vf=new Qt,la=new I,no=new I,ha=new I,pf=new Nt,gc=new Nt,mf=new Nt,Pa=class extends Ze{constructor(t=new fo){if(super(),this.isSprite=!0,this.type="Sprite",Ks===void 0){Ks=new Oe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ia(e,5);Ks.setIndex([0,1,2,0,2,3]),Ks.setAttribute("position",new uo(n,3,0,!1)),Ks.setAttribute("uv",new uo(n,2,3,!1))}this.geometry=Ks,this.material=t,this.center=new Nt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),js.setFromMatrixScale(this.matrixWorld),Vf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Qs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&js.multiplyScalar(-Qs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ua(la.set(-.5,-.5,0),Qs,o,js,s,r),ua(no.set(.5,-.5,0),Qs,o,js,s,r),ua(ha.set(.5,.5,0),Qs,o,js,s,r),pf.set(0,0),gc.set(1,0),mf.set(1,1);let a=t.ray.intersectTriangle(la,no,ha,!1,to);if(a===null&&(ua(no.set(-.5,.5,0),Qs,o,js,s,r),gc.set(0,1),a=t.ray.intersectTriangle(la,ha,no,!1,to),a===null))return;let c=t.ray.origin.distanceTo(to);c<t.near||c>t.far||e.push({distance:c,point:to.clone(),uv:zi.getInterpolation(to,la,no,ha,pf,gc,mf,new Nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ua(i,t,e,n,s,r){tr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(eo.x=r*tr.x-s*tr.y,eo.y=s*tr.x+r*tr.y):eo.copy(tr),i.copy(t),i.x+=eo.x,i.y+=eo.y,i.applyMatrix4(Vf)}var bl=class extends on{constructor(t=null,e=1,n=1,s,r,o,a,c,l=un,h=un,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var po=class extends Ae{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},er=new Qt,gf=new Qt,fa=[],xf=new Vn,cx=new Qt,io=new ae,so=new ms,Ba=class extends ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new po(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,cx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Vn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,er),xf.copy(t.boundingBox).applyMatrix4(er),this.boundingBox.union(xf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ms),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,er),so.copy(t.boundingSphere).applyMatrix4(er),this.boundingSphere.union(so)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(io.geometry=this.geometry,io.material=this.material,io.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),so.copy(this.boundingSphere),so.applyMatrix4(n),t.ray.intersectsSphere(so)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,er),gf.multiplyMatrices(n,er),io.matrixWorld=gf,io.raycast(t,fa);for(let o=0,a=fa.length;o<a;o++){let c=fa[o];c.instanceId=r,c.object=this,e.push(c)}fa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new po(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new bl(new Float32Array(s*this.count),s,this.count,Vl,ei));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var qi=class extends on{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ua=class i extends Oe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new I,h=new Nt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ge(o,3)),this.setAttribute("normal",new ge(a,3)),this.setAttribute("uv",new ge(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},mr=class i extends Oe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=n/2,p=0;A(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ge(u,3)),this.setAttribute("normal",new ge(f,3)),this.setAttribute("uv",new ge(d,2));function A(){let F=new I,L=new I,E=0,S=(e-t)/n;for(let T=0;T<=r;T++){let v=[],_=T/r,C=_*(e-t)+t;for(let O=0;O<=s;O++){let U=O/s,R=U*c+a,k=Math.sin(R),z=Math.cos(R);L.x=C*k,L.y=-_*n+m,L.z=C*z,u.push(L.x,L.y,L.z),F.set(k,S,z).normalize(),f.push(F.x,F.y,F.z),d.push(U,1-_),v.push(g++)}x.push(v)}for(let T=0;T<s;T++)for(let v=0;v<r;v++){let _=x[v][T],C=x[v+1][T],O=x[v+1][T+1],U=x[v][T+1];(t>0||v!==0)&&(h.push(_,C,U),E+=3),(e>0||v!==r-1)&&(h.push(C,O,U),E+=3)}l.addGroup(p,E,0),p+=E}function M(F){let L=g,E=new Nt,S=new I,T=0,v=F===!0?t:e,_=F===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,m*_,0),f.push(0,_,0),d.push(.5,.5),g++;let C=g;for(let O=0;O<=s;O++){let R=O/s*c+a,k=Math.cos(R),z=Math.sin(R);S.x=v*z,S.y=m*_,S.z=v*k,u.push(S.x,S.y,S.z),f.push(0,_,0),E.x=k*.5+.5,E.y=z*.5*_+.5,d.push(E.x,E.y),g++}for(let O=0;O<s;O++){let U=L+O,R=C+O;F===!0?h.push(R,R+1,U):h.push(R+1,R,U),T+=3}l.addGroup(p,T,F===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Al=class i extends Oe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new ge(r,3)),this.setAttribute("normal",new ge(r.slice(),3)),this.setAttribute("uv",new ge(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(A){let M=new I,F=new I,L=new I;for(let E=0;E<e.length;E+=3)d(e[E+0],M),d(e[E+1],F),d(e[E+2],L),c(M,F,L,A)}function c(A,M,F,L){let E=L+1,S=[];for(let T=0;T<=E;T++){S[T]=[];let v=A.clone().lerp(F,T/E),_=M.clone().lerp(F,T/E),C=E-T;for(let O=0;O<=C;O++)O===0&&T===E?S[T][O]=v:S[T][O]=v.clone().lerp(_,O/C)}for(let T=0;T<E;T++)for(let v=0;v<2*(E-T)-1;v++){let _=Math.floor(v/2);v%2===0?(f(S[T][_+1]),f(S[T+1][_]),f(S[T][_])):(f(S[T][_+1]),f(S[T+1][_+1]),f(S[T+1][_]))}}function l(A){let M=new I;for(let F=0;F<r.length;F+=3)M.x=r[F+0],M.y=r[F+1],M.z=r[F+2],M.normalize().multiplyScalar(A),r[F+0]=M.x,r[F+1]=M.y,r[F+2]=M.z}function h(){let A=new I;for(let M=0;M<r.length;M+=3){A.x=r[M+0],A.y=r[M+1],A.z=r[M+2];let F=m(A)/2/Math.PI+.5,L=p(A)/Math.PI+.5;o.push(F,1-L)}g(),u()}function u(){for(let A=0;A<o.length;A+=6){let M=o[A+0],F=o[A+2],L=o[A+4],E=Math.max(M,F,L),S=Math.min(M,F,L);E>.9&&S<.1&&(M<.2&&(o[A+0]+=1),F<.2&&(o[A+2]+=1),L<.2&&(o[A+4]+=1))}}function f(A){r.push(A.x,A.y,A.z)}function d(A,M){let F=A*3;M.x=t[F+0],M.y=t[F+1],M.z=t[F+2]}function g(){let A=new I,M=new I,F=new I,L=new I,E=new Nt,S=new Nt,T=new Nt;for(let v=0,_=0;v<r.length;v+=9,_+=6){A.set(r[v+0],r[v+1],r[v+2]),M.set(r[v+3],r[v+4],r[v+5]),F.set(r[v+6],r[v+7],r[v+8]),E.set(o[_+0],o[_+1]),S.set(o[_+2],o[_+3]),T.set(o[_+4],o[_+5]),L.copy(A).add(M).add(F).divideScalar(3);let C=m(L);x(E,_+0,A,C),x(S,_+2,M,C),x(T,_+4,F,C)}}function x(A,M,F,L){L<0&&A.x===1&&(o[M]=A.x-1),F.x===0&&F.z===0&&(o[M]=L/2/Math.PI+.5)}function m(A){return Math.atan2(A.z,-A.x)}function p(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Na=class i extends Al{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Gn=class i extends Oe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new I,f=new I,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let A=[],M=p/n,F=0;p===0&&o===0?F=.5/e:p===n&&c===Math.PI&&(F=-.5/e);for(let L=0;L<=e;L++){let E=L/e;u.x=-t*Math.cos(s+E*r)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(s+E*r)*Math.sin(o+M*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(E+F,1-M),A.push(l++)}h.push(A)}for(let p=0;p<n;p++)for(let A=0;A<e;A++){let M=h[p][A+1],F=h[p][A],L=h[p+1][A],E=h[p+1][A+1];(p!==0||o>0)&&d.push(M,F,E),(p!==n-1||c<Math.PI)&&d.push(F,L,E)}this.setIndex(d),this.setAttribute("position",new ge(g,3)),this.setAttribute("normal",new ge(x,3)),this.setAttribute("uv",new ge(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Oa=class i extends Oe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new I,u=new I,f=new I;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,A=(s+1)*d+g;o.push(x,m,A),o.push(m,p,A)}this.setIndex(o),this.setAttribute("position",new ge(a,3)),this.setAttribute("normal",new ge(c,3)),this.setAttribute("uv",new ge(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var An=class extends Xi{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Df,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function da(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function lx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var gr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ml=class extends gr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yu,endingEnd:yu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case _u:r=t,a=2*e-n;break;case vu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case _u:o=t,c=2*n-e;break;case vu:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,A=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,M=(-1-d)*m+(1.5+d)*x+.5*g,F=d*m-d*x;for(let L=0;L!==a;++L)r[L]=p*o[h+L]+A*o[l+L]+M*o[c+L]+F*o[u+L];return r}},Sl=class extends gr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},wl=class extends gr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=da(e,this.TimeBufferType),this.values=da(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:da(t.times,Array),values:da(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ml(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case _a:e=this.InterpolantFactoryMethodDiscrete;break;case nl:e=this.InterpolantFactoryMethodLinear;break;case V0:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _a;case this.InterpolantFactoryMethodLinear:return nl;case this.InterpolantFactoryMethodSmooth:return V0}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&lx(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===V0,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=nl;var gs=class extends Wn{constructor(t,e,n){super(t,e,n)}};gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=_a;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends Wn{};El.prototype.ValueTypeName="color";var Tl=class extends Wn{};Tl.prototype.ValueTypeName="number";var Cl=class extends gr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)an.slerpFlat(r,0,o,l-a,o,l,c);return r}},za=class extends Wn{InterpolantFactoryMethodLinear(t){return new Cl(this.times,this.values,this.getValueSize(),t)}};za.prototype.ValueTypeName="quaternion";za.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends Wn{constructor(t,e,n){super(t,e,n)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=_a;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends Wn{};Rl.prototype.ValueTypeName="vector";var Dl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},hx=new Dl,Ll=class{constructor(t){this.manager=t!==void 0?t:hx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ll.DEFAULT_MATERIAL_NAME="__DEFAULT";var ka=class extends Ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},xr=class extends ka{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},xc=new Qt,yf=new I,_f=new I,Il=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ho,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;yf.setFromMatrixPosition(t.matrixWorld),e.position.copy(yf),_f.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_f),e.updateMatrixWorld(),xc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(xc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Pl=class extends Il{constructor(){super(new Ca(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yr=class extends ka{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new Pl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ql="\\[\\]\\.:\\/",ux=new RegExp("["+ql+"]","g"),Yl="[^"+ql+"]",fx="[^"+ql.replace("\\.","")+"]",dx=/((?:WC+[\/:])*)/.source.replace("WC",Yl),px=/(WCOD+)?/.source.replace("WCOD",fx),mx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yl),gx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yl),xx=new RegExp("^"+dx+px+mx+gx+"$"),yx=["material","materials","bones","map"],Bl=class{constructor(t,e,n){let s=n||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ux,"")}static parseTrackName(t){let e=xx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);yx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=Bl;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var s_=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function go(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Oe,l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Hf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let g=Hf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Hf(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ae(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var _x={solid:new An({vertexColors:!0}),neon:new fn({vertexColors:!0,toneMapped:!1}),glass:new An({vertexColors:!0,transparent:!0,opacity:.32,depthWrite:!1,side:zn})},Gf=new Lt,vx=new Qt,Fx=new an,bx=new Fn,Ax=new I(1,1,1),Mx=new I,pn=class{constructor(){this.parts={solid:[],neon:[],glass:[]},this.cols=[]}add(t,e,n,s,r,o={}){t.index&&(t=t.toNonIndexed()),t.deleteAttribute("uv"),t.applyMatrix4(vx.compose(Mx.set(e,n,s),Fx.setFromEuler(bx.set(o.rx||0,o.ry||0,o.rz||0)),Ax)),Gf.set(r);let a=t.attributes.position.count,c=new Float32Array(a*3);for(let l=0;l<a;l++)Gf.toArray(c,l*3);return t.setAttribute("color",new Ae(c,3)),this.parts[o.m||"solid"].push(t),this}box(t,e,n,s,r,o,a,c={}){return this.add(new dn(s,r,o),t,e+r/2,n,a,c),c.solid&&this.hit(t,e,n,s,r,o,c),this}hit(t,e,n,s,r,o,a={}){return this.cols.push({x0:t-s/2,x1:t+s/2,y0:e,y1:e+r,z0:n-o/2,z1:n+o/2,cam:a.cam,door:a.door}),this}cyl(t,e,n,s,r,o,a={}){return this.add(new mr(a.r2===void 0?s:a.r2,s,r,a.seg||14),t,e+r/2,n,o,a),a.solid&&this.hit(t,e,n,s*1.7,r,s*1.7,a),this}ball(t,e,n,s,r,o={}){return this.add(new Gn(s,12,9),t,e,n,r,o)}gem(t,e,n,s,r,o={}){return this.add(new Na(s),t,e,n,r,o)}ring(t,e,n,s,r,o,a={}){return this.add(new Oa(s,r,6,20),t,e,n,o,a)}mesh(){let t=new qe;for(let e in this.parts){if(!this.parts[e].length)continue;let n=new ae(go(this.parts[e]),_x[e]);n.castShadow=n.receiveShadow=e==="solid",t.add(n)}return t}};function Xn(i,t=4.4,e={}){let n=document.createElement("canvas"),s=i.reduce((c,l)=>c+l[2]*1.15,18);n.width=320,n.height=Math.ceil(s);let r=new qi(n);r.colorSpace=Be;let o=c=>{let l=n.getContext("2d");l.clearRect(0,0,n.width,n.height),e.bg&&(l.fillStyle=e.bg,l.fillRect(0,0,n.width,n.height)),l.textAlign="center",l.textBaseline="middle",l.lineJoin="round";let h=9;for(let[u,f,d]of c)l.font=d+"px Lilita, sans-serif",l.lineWidth=d/4.5,l.strokeStyle="#14233a",l.fillStyle=f,l.strokeText(u,160,h+d*.58,306),l.fillText(u,160,h+d*.58,306),h+=d*1.15;r.needsUpdate=!0};o(i);let a;return e.flat?a=new ae(new Hn(t,t*n.height/320),new fn({map:r,transparent:!e.bg})):(a=new Pa(new fo({map:r,transparent:!0,depthWrite:!1})),a.scale.set(t,t*n.height/320,1)),a.userData.draw=o,a.userData.dispose=()=>{r.dispose(),a.material.dispose(),e.flat&&a.geometry.dispose()},a}var Wf=["","K","M","B","T","Qa","Qi","Sx","Sp","Oc"];function we(i){if(i=Math.floor(i),i<1e3)return""+i;let t=0;for(;i>=999.5&&t<Wf.length-1;)i/=1e3,t++;return+i.toFixed(i<10?2:i<100?1:0)+Wf[t]}var eh={};Ap(eh,{BASE:()=>ie,BASES:()=>Mr,BELT:()=>$e,BY_ID:()=>Le,CHARS:()=>ni,FESTIVALS:()=>vs,FEST_EVERY:()=>Ya,FEST_LEN:()=>$l,GROUND:()=>_s,GUARANTEED:()=>yo,HALF_D:()=>se,HALF_W:()=>Fi,LOCK_CD:()=>bs,LOCK_PAD:()=>Qe,MUT:()=>Fs,MUTATIONS:()=>xo,RARITIES:()=>ys,RARITY:()=>Ar,REBIRTHS:()=>Xf,SLOT:()=>gn,SLOTS:()=>Mn,START_CASH:()=>Xa,TOOL:()=>Sn,TOOLS:()=>Sr,UP:()=>qn,WALK:()=>qa,along:()=>Yf,baseAt:()=>Fo,beltZ:()=>ii,fullSets:()=>$a,inBase:()=>wn,isChar:()=>Wa,isMut:()=>Zl,lengthOf:()=>th,lockTime:()=>Za,multOf:()=>Yi,rateOf:()=>mn,rebirthCheck:()=>wr,rollChar:()=>jl,rollMut:()=>Ql,rollRarity:()=>Kl,route:()=>Ja,sellPrice:()=>vo,slapOf:()=>_o,slotCount:()=>vi,startCash:()=>Jl,stored:()=>Yn,toLocal:()=>As,toWorld:()=>xe,walkerPos:()=>bo});var br={chars:[{about:"Eighteen minutes in the oven and already famous.",id:"matzini",name:"Matzini Crackerini",price:25,rarity:"Common",rate:1},{about:"Nobody agrees whether it should float or sink.",id:"kneidlini",name:"Kneidlini Soupini",price:250,rarity:"Common",rate:3},{about:"Hole in the middle, heart of gold.",id:"bagelini",name:"Bagelini Schmearini",price:500,rarity:"Common",rate:5},{about:"Never seen without its carrot hat.",id:"gefiltini",name:"Gefiltini Fishini",price:1e3,rarity:"Common",rate:8},{about:"Kind of a big dill.",id:"picklino",name:"Picklino Dillino",price:1500,rarity:"Common",rate:12},{about:"Gets dizzy. Does it anyway.",id:"dreidelino",name:"Dreidelino Spinnino",price:2e3,rarity:"Rare",rate:15},{about:"Apple sauce or sour cream? It never forgets.",id:"latkelini",name:"Latkelini Elefantini",price:3500,rarity:"Rare",rate:25},{about:"Slow, swirly, cinnamon.",id:"rugelacho",name:"Rugelacho Snailacho",price:5e3,rarity:"Rare",rate:38},{about:"Three corners has its hat.",id:"hamantaschino",name:"Hamantaschino Poppino",price:7500,rarity:"Rare",rate:60},{about:"Sweet or peppery. Will argue about it.",id:"kugelino",name:"Kugelino Noodelino",price:9500,rarity:"Rare",rate:75},{about:"One bowl and your cold is gone.",id:"chickenino",name:"Penicillino Chickenino",price:1e4,rarity:"Epic",rate:80},{about:"Eight nights of bananas.",id:"chimpanzini",name:"Chanukahnini Chimpanzini",price:17e3,rarity:"Epic",rate:115},{about:"Two humps, extra tahini.",id:"camelo",name:"Falafello Camelo",price:25e3,rarity:"Epic",rate:150},{about:"Carries its own sukkah. Guests welcome.",id:"tartarugah",name:"Sukkah Tartarugah",price:35e3,rarity:"Epic",rate:230},{about:"The noisiest tree in Shushan.",id:"graggerim",name:"Brr Brr Graggerim",price:45e3,rarity:"Epic",rate:300},{about:"Four cups, four questions, four pirouettes.",id:"ballerino",name:"Pessachino Ballerino",price:8e4,rarity:"Legendary",rate:450},{about:"Shakes in all six directions.",id:"giraffini",name:"Lulavini Giraffini",price:13e4,rarity:"Legendary",rate:600},{about:"Twins. On time every Friday.",id:"candelino",name:"Shabbatino Candelino",price:2e5,rarity:"Legendary",rate:850},{about:"Braided neck, smells of cloves.",id:"flamingini",name:"Havdalini Flamingini",price:28e4,rarity:"Legendary",rate:1300},{about:"Have an apple. Have some honey. Have a sweet year.",id:"beeni",name:"Shanah Tovini Beeni",price:34e4,rarity:"Legendary",rate:1800},{about:"Tekiah! You are awake now.",id:"shofar",name:"Tung Tung Tung Shofar",price:4e5,rarity:"Mythic",rate:2e3},{about:"Chocolate swirls all the way down.",id:"babkadilo",name:"Babkadilo Crocodilo",price:9e5,rarity:"Mythic",rate:4500},{about:"On the hotplate since yesterday.",id:"vaca",name:"La Vaca Cholentita",price:18e5,rarity:"Mythic",rate:8e3},{about:"Plays every wedding. Won't stop at midnight.",id:"klezmerino",name:"Klezmerino Gattino",price:32e5,rarity:"Mythic",rate:12e3},{about:"Hidden. The kids are still looking.",id:"afikomanino",name:"Afikomanino Ninjalino",price:45e5,rarity:"Mythic",rate:16e3},{about:"Six-strand shark, three trainers.",id:"challahlero",name:"Challahlero Challahla",price:6e6,rarity:"Brainrot God",rate:2e4},{about:"Straight out of Prague. Takes instructions very literally.",id:"golemino",name:"Golemino Stompino",price:12e6,rarity:"Brainrot God",rate:45e3},{about:"A bird so big its wings hide the sun.",id:"zizzini",name:"Ziz Ziz Zizzini",price:25e6,rarity:"Brainrot God",rate:1e5},{about:"The sea serpent of legend. Likes bath time.",id:"leviatano",name:"Leviatano Splashano",price:45e6,rarity:"Brainrot God",rate:18e4},{about:"Nine burners. One tiny jug of oil. Runs for eight days.",id:"chanukiatron",name:"Chanukiatron Novemila",price:15e7,rarity:"Secret",rate:6e5},{about:"Don't ask how it is. It will tell you.",id:"oyveylama",name:"Oy Oy Oyveylama",price:75e7,rarity:"Secret",rate:3e6},{about:"Everyone came. Everyone brought food.",id:"mishpacha",name:"La Grande Mishpacha",price:25e8,rarity:"Secret",rate:1e7},{about:"Brings its own chuppah and stamps on the glass.",id:"mazeltovo",name:"Mazeltovo Elefanto",price:5e10,rarity:"OG",rate:75e6}],festivals:[{chance:.45,mutation:"Golden",name:"Chanukah Lights",sky:.2,text:"Chanukah Lights! Golden characters are everywhere."},{chance:.3,mutation:"Honey",name:"Honey New Year",sky:17.6,text:"Rosh Hashanah! Characters are arriving dipped in honey."},{chance:.14,mutation:"Ocean",name:"Parting Sea",sky:6.3,text:"Pesach! The sea has parted and Ocean characters are walking through."},{chance:.05,mutation:"Rainbow",name:"Purim Party",sky:19,text:"Purim Party! Rainbow characters are out in costume."}],mutations:[{chance:.05,color:"ffcf3f",mult:1.25,name:"Golden"},{chance:.02,color:"9fe8ff",mult:1.5,name:"Diamond"},{chance:.01,color:"f29a1f",mult:2,name:"Honey"},{chance:.004,color:"2c6bff",mult:4,name:"Ocean"},{chance:.001,color:"ff6ad5",mult:10,name:"Rainbow"}],rarities:[{color:"7ddc6f",name:"Common",weight:50},{color:"4aa8ff",name:"Rare",weight:26},{color:"b36bff",name:"Epic",weight:14},{color:"ffc531",name:"Legendary",weight:6.5},{color:"ff5470",name:"Mythic",weight:2.5},{color:"5ff0e0",name:"Brainrot God",weight:.7},{color:"f4f4ff",name:"Secret",weight:.12},{color:"ff9d2e",name:"OG",weight:.01}],rebirths:[{cash:1e6,need:["chimpanzini","ballerino"]},{cash:5e6,need:["candelino","shofar"]},{cash:2e7,need:["beeni","babkadilo"]},{cash:75e6,need:["vaca","klezmerino"]},{cash:25e7,need:["afikomanino","challahlero"]},{cash:1e9,need:["challahlero","golemino"]},{cash:5e9,need:["golemino","zizzini"]},{cash:2e10,need:["zizzini","leviatano"]},{cash:1e11,need:["leviatano","chanukiatron"]},{cash:5e11,need:["chanukiatron","mishpacha"]}]};var ni=br.chars,ys=br.rarities,xo=br.mutations,vs=br.festivals,Xf=br.rebirths,Le=Object.fromEntries(ni.map(i=>[i.id,i])),Ar=Object.fromEntries(ys.map((i,t)=>[i.name,{...i,i:t}])),Fs=Object.fromEntries(xo.map(i=>[i.name,i])),qf=(i,t)=>Object.prototype.hasOwnProperty.call(i,t),Wa=i=>typeof i=="string"&&qf(Le,i),Zl=i=>i===""||typeof i=="string"&&qf(Fs,i),Mr=6,Mn=18,_s=10,Xa=100,$e={from:-54,to:54,speed:3.6,every:2.2},qa=6.5,bs=5,Ya=420,$l=80,yo=[["Legendary",300],["Mythic",900],["Brainrot God",3600]],Sr=[{id:"pickle",n:"Pickle Slapper",e:"🥒",price:0,reb:0,kind:"slap",range:3.8,stun:1.2,force:13,note:"Slap a shlepper and they drop what they took."},{id:"soda",n:"Sabra Soda",e:"🥤",price:750,reb:0,kind:"passive",note:"Run 25% faster, always."},{id:"honey",n:"Honey Trap",e:"🍯",price:1500,reb:0,kind:"button",cd:15,stun:4,note:"Drop a puddle that sticks the next person to step in it."},{id:"springs",n:"Kneidl Springs",e:"🥣",price:5e3,reb:0,kind:"passive",note:"Jump much higher."},{id:"noodle",n:"Lokshen Whip",e:"🍜",price:25e3,reb:1,kind:"slap",range:5.6,stun:1.6,force:17,note:"A longer reach and a bigger slap."},{id:"gragger",n:"Great Gragger",e:"🎉",price:1e5,reb:1,kind:"button",cd:30,range:9,stun:2.5,note:"Stuns everyone near you."},{id:"disguise",n:"Purim Disguise",e:"🎭",price:5e5,reb:2,kind:"button",cd:45,note:"Nobody can see you for 8 seconds."},{id:"herring",n:"Herring Hammer",e:"🐟",price:5e6,reb:3,kind:"slap",range:6,stun:2.4,force:26,note:"The biggest slap there is."}],Sn=Object.fromEntries(Sr.map(i=>[i.id,i])),_o=i=>Sn[i.includes("herring")?"herring":i.includes("noodle")?"noodle":"pickle"],vi=i=>Math.min(Mn,_s+i*2),Za=i=>60+i*10,Jl=i=>Xa*Math.pow(5,Math.min(i,5)),vo=i=>Math.floor(Le[i].price/2),mn=(i,t)=>Le[i].rate*(t?Fs[t].mult:1),$a=i=>ys.filter(t=>ni.every(e=>e.rarity!==t.name||i.includes(e.id))).length,Yi=(i,t)=>1+i*.5+$a(t)*.1,Yn=(i,t,e)=>i.a+Math.max(0,e-Math.max(i.s,i.arr||0))*mn(i.i,i.m)*Yi(t.reb,t.idx);function Kl(i){let t=i()*ys.reduce((e,n)=>e+n.weight,0);for(let e of ys)if((t-=e.weight)<0)return e.name;return"Common"}function jl(i,t){let e=ni.filter(s=>s.rarity===i),n=t()*e.reduce((s,r,o)=>s+e.length-o+1,0);for(let s=0;s<e.length;s++)if((n-=e.length-s+1)<0)return e[s].id;return e[0].id}function Ql(i,t){if(t&&i()<t.chance)return t.mutation;let e=i();for(let n=xo.length;n--;)if((e-=xo[n].chance)<0)return xo[n].name;return""}function wr(i){let t=Xf[i.reb];if(!t)return{req:null,ok:!1,missing:[]};let e=t.need.filter(n=>!i.items.some(s=>s&&s.i===n&&!s.by));return{req:t,missing:e,ok:i.cash>=t.cash&&!e.length}}var ie=Array.from({length:Mr},(i,t)=>{let e=t<3?-1:1;return{i:t,side:e,x:e*28,z:(t%3-1)*32,theta:-e*Math.PI/2}}),Fi=13,se=15,qn=7;function xe(i,t,e){return i.side<0?{x:i.x+e,z:i.z-t}:{x:i.x-e,z:i.z+t}}function As(i,t,e){return i.side<0?{x:i.z-e,z:t-i.x}:{x:e-i.z,z:i.x-t}}var wn=(i,t,e,n=0)=>{let s=As(i,t,e);return Math.abs(s.x)<Fi+n&&Math.abs(s.z)<se+n},Fo=(i,t)=>ie.find(e=>wn(e,i,t)),wx=[9.5,4.5,-.5,-5.5,-10.5],gn=Array.from({length:Mn},(i,t)=>{let e=t>=_s,n=e?t-_s:t,s=n%2?1:-1;return{x:s*9.8,z:wx[n>>1],y:e?qn:0,px:s*6.2,sx:s,up:e}}),Qe={x:0,z:8};function Ja(i,t,e){let n=ie[i],s=gn[t],r=(c,l,h=0)=>({...xe(n,c,l),y:h}),o=s.sx*3.6,a=[{x:n.side*1.5,y:.3,z:e},r(0,se+3)];return s.up?a.push(r(0,2),r(0,-11.5,qn),r(o,-13,qn),r(o,s.z,qn)):a.push(r(o,12.5),r(o,s.z)),a.push(r(s.x,s.z,s.y)),a}var th=i=>{let t=0;for(let e=1;e<i.length;e++)t+=Math.hypot(i[e].x-i[e-1].x,i[e].z-i[e-1].z);return t};function Yf(i,t){for(let e=1;e<i.length;e++){let n=i[e-1],s=i[e],r=Math.hypot(s.x-n.x,s.z-n.z);if(t<=r||e===i.length-1){let o=r?Math.min(1,t/r):1;return{x:n.x+(s.x-n.x)*o,y:n.y+(s.y-n.y)*o,z:n.z+(s.z-n.z)*o,yaw:Math.atan2(s.x-n.x,s.z-n.z)}}t-=r}}var ii=(i,t)=>{let e=$e.from+(t-i.t)*$e.speed;return e>$e.to?null:e};function bo(i,t,e,n){return Yf(Ja(i,t,e.z0),Math.max(0,n-e.t)*qa)}var ja=["#f2483f","#ffb81f","#35b94f","#2f8bff","#8f5bff","#ff6fb5"],Ao="#efdcb4",Ka="#dcc393",En=47,Tn=64;function nh(i,t,e,n){let s=document.createElement("canvas");s.width=s.height=i,n(s.getContext("2d"));let r=new qi(s);return r.wrapS=r.wrapT=co,r.repeat.set(t,e),r.anisotropy=4,r.colorSpace=Be,r}function Ex(i,t,e,n,s){if(s){for(let r=0;r<5;r++)i.cyl(t+r*.12*n,r*1.1*n,e,.32*n-r*.02,1.15*n,r%2?"#a77b4a":"#94683b",{seg:7});for(let r=0;r<8;r++){let o=r*.785;i.box(t+.6*n+Math.cos(o)*1.4*n,5.3*n,e+Math.sin(o)*1.4*n,2.9*n,.14,.7*n,r%2?"#3f9d45":"#56b957",{ry:-o,rz:-.35})}for(let r=0;r<3;r++)i.ball(t+.6*n+Math.cos(r*2.1)*.4,5.1*n,e+Math.sin(r*2.1)*.4,.27*n,"#7a3f1d")}else{i.cyl(t,0,e,.35*n,2.2*n,"#8a6a4a",{seg:7,r2:.25*n});for(let[r,o,a,c]of[[0,3,0,1.4],[.9,2.6,.3,1],[-.8,2.7,-.4,1.05],[.1,3.8,.2,.95]])i.ball(t+r*n,o*n,e+a*n,c*n,c>1?"#7f9f5a":"#91b069")}i.hit(t,0,e,.9,6,.9)}var Qa=class{constructor(t,e){this.b=e,this.group=new qe,this.group.position.set(e.x,0,e.z),this.group.rotation.y=e.theta,t.add(this.group);let n=ja[e.i],s=new pn,r=(c,l,h,u)=>s.box(c,0,l,h,2.3,u,Ao).box(c,2.3,l,h+.2,.35,u+.2,n).hit(c,0,l,h,60,u).hit(c,0,l,h,2.65,u,{cam:!0});s.box(0,0,0,Fi*2,.07,se*2,"#f6ead0").box(0,.02,3,6,.08,23,n).box(0,.03,3,5.2,.09,23.1,"#fff7e4"),r(-Fi,0,.7,se*2),r(Fi,0,.7,se*2),r(0,-se,Fi*2+.7,.7),r(-8.5,se,9,.7),r(8.5,se,9,.7);for(let c of[-4,4])s.box(c,0,se,1.1,5.6,1.1,Ka).ball(c,6.1,se,.6,n);s.box(0,5.2,se,8.2,.5,.8,n,{solid:!0,cam:!0}),this.cols=this.place(s.cols),this.group.add(s.mesh());let o=new pn;for(let c=0;c<7;c++)o.box(0,.35+c*.7,se,7,.14,.14,"#5ff0ff",{m:"neon"});o.box(0,0,se,7,5.2,.05,"#5ff0ff",{m:"glass"}),this.door=o.mesh(),this.group.add(this.door),this.cols.push(...this.place([{x0:-4,x1:4,y0:0,y1:60,z0:se-.35,z1:se+.35,door:e.i}]));let a=new pn().cyl(Qe.x,.08,Qe.z,1.5,.12,"#3b4657",{seg:20}).cyl(Qe.x,.12,Qe.z,1.2,.14,"#5ff0ff",{seg:20,m:"neon"});this.group.add(a.mesh()),this.sign=Xn([["","#fff",40],["","#fff",30]],8),this.sign.position.set(0,7.9,se),this.group.add(this.sign),this.signText="",this.slots=-1,this.extra=null,this.upCols=[],this.setSlots(_s)}place(t){return t.map(e=>{let n=xe(this.b,e.x0,e.z0),s=xe(this.b,e.x1,e.z1);return{...e,x0:Math.min(n.x,s.x),x1:Math.max(n.x,s.x),z0:Math.min(n.z,s.z),z1:Math.max(n.z,s.z)}})}setSlots(t){if(t===this.slots)return;this.slots=t,this.extra&&(this.group.remove(this.extra),this.extra.traverse(r=>{r.isMesh&&r.geometry.dispose()}));let e=new pn,n=ja[this.b.i],s=t>_s;if(gn.forEach((r,o)=>{o>=t||(e.cyl(r.x,r.y+.05,r.z,1.95,.2,Ka,{seg:18}).cyl(r.x,r.y+.2,r.z,1.7,.1,n,{seg:18}),e.box(r.px,r.y+.05,r.z,2.6,.08,3,"#1b8f43").box(r.px,r.y+.1,r.z,2.3,.08,2.7,"#35d36b"))}),s){let r=(o,a,c,l)=>e.box(o,qn-.4,a,c,.4,l,"#f6ead0",{solid:!0,cam:!0});r(-7.6,-1,10.8,28),r(7.6,-1,10.8,28),r(0,-13.3,4.4,3.4),r(0,7.8,4.4,10.4);for(let o=0;o<14;o++)e.box(0,0,1.5-.93*(o+.5),4,.5*(o+1),.95,o%2?Ao:Ka,{solid:!0});for(let o of[-12.4,12.4])for(let a of[-14.4,0,12.4])e.box(o,0,a,.7,qn,.7,Ka);for(let[o,a,c,l]of[[-12.8,-1,.2,28],[12.8,-1,.2,28],[0,12.9,25.8,.2],[0,-14.9,25.8,.2]])e.box(o,qn+1.3,a,c,.25,l,n).box(o,qn,a,c,.3,l,n);for(let o of[-2.3,2.3])e.box(o,qn,-4.5,.15,1.1,13.5,n)}this.upCols=this.place(e.cols),this.extra=e.mesh(),this.group.add(this.extra),this.up=s}update(t,e,n){let s=t?Math.max(0,t.lock-e):0;this.door.visible=s>0,s>0&&(this.door.scale.y=1+Math.sin(n*4)*.01),t&&this.setSlots(vi(t.reb));let r=t?t.name+"|"+(s>0?"🔒 "+Math.ceil(s)+"s":"Open"):"Empty|";if(r!==this.signText){this.signText=r;let[o,a]=r.split("|");this.sign.userData.draw([[o,"#ffffff",40],[a,s>0?"#7feaff":"#8dff9b",30]])}}};function Zf(i){let t=[],e=new ae(new Gn(420,20,12),new bn({side:Ye,depthWrite:!1,fog:!1,uniforms:{top:{value:new Lt("#3f9df0")},low:{value:new Lt("#cfeeff")}},vertexShader:"varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying float h;uniform vec3 top;uniform vec3 low;void main(){gl_FragColor=vec4(mix(low,top,smoothstep(-.02,.55,h)),1.);
#include <colorspace_fragment>
}`}));i.add(e),i.fog=new La("#cfeeff",90,300);let n=new ae(new Ua(420,40),new An({color:"#2f9fdc"}));n.rotation.x=-Math.PI/2,n.position.y=-2.4,i.add(n);let s=new ae(new dn(En*2,4,Tn*2),new An({color:"#79c95a",map:nh(64,40,54,S=>{S.fillStyle="#fff",S.fillRect(0,0,64,64),S.fillStyle="rgba(0,60,0,.07)";for(let T=0;T<26;T++)S.fillRect(T*37%62,T*23%60,3,6)})}));s.position.y=-2,s.receiveShadow=!0,i.add(s),t.push({x0:-En,x1:En,y0:-4,y1:0,z0:-Tn,z1:Tn,cam:!0});for(let[S,T,v,_]of[[-En-2,-En+.5,-Tn,Tn],[En-.5,En+2,-Tn,Tn],[-En,En,-Tn-2,-Tn+.5],[-En,En,Tn-.5,Tn+2]])t.push({x0:S,x1:T,y0:-2,y1:60,z0:v,z1:_});let r=new ae(new Hn(26,124),new An({color:"#ead7ae",map:nh(128,6,28,S=>{S.fillStyle="#fff",S.fillRect(0,0,128,128),S.strokeStyle="rgba(120,85,40,.32)",S.lineWidth=3;for(let[T,v,_,C]of[[0,0,70,64],[70,0,58,64],[0,64,40,64],[40,64,88,64]])S.strokeRect(T,v,_,C)})}));r.rotation.x=-Math.PI/2,r.position.y=.02,r.receiveShadow=!0,i.add(r);let o=$e.to-$e.from,a=nh(128,1,o/5,S=>{S.fillStyle="#c8203a",S.fillRect(0,0,128,128),S.fillStyle="#ffcf4a",S.fillRect(6,0,7,128),S.fillRect(115,0,7,128),S.fillStyle="#a3142b",S.beginPath(),S.moveTo(64,18),S.lineTo(98,64),S.lineTo(64,110),S.lineTo(30,64),S.fill(),S.fillStyle="#ffcf4a",S.beginPath(),S.moveTo(64,42),S.lineTo(80,64),S.lineTo(64,86),S.lineTo(48,64),S.fill()}),c=new ae(new Hn(5,o),new An({map:a}));c.rotation.x=-Math.PI/2,c.position.y=.2,c.receiveShadow=!0,i.add(c);let l=new pn,h=$e.from,u=$e.to;l.box(0,-3.4,0,En*2+8,2,Tn*2+8,"#f0dca0");for(let S of[-2.75,2.75])l.box(S,0,0,.5,.26,o,"#b98a35");l.box(-5.2,0,h-3,5,8,6,Ao,{solid:!0,cam:!0}).box(5.2,0,h-3,5,8,6,Ao,{solid:!0,cam:!0}).box(0,6,h-3,5.6,2,6,Ao).box(0,0,h-5.5,6,6,.6,"#ff7a1a",{m:"neon"}).box(0,0,h-5,5.4,.5,1,"#ffd34a",{m:"neon"});for(let S=0;S<9;S++){let T=S/8*Math.PI;l.box(Math.cos(T)*3.3,3.4+Math.sin(T)*2.8,h+.15,1.25,1,.7,S%2?"#c9743f":"#b55f2f",{rz:T+Math.PI/2})}l.box(0,8,h-3,16.6,.8,7,"#b55f2f").box(5,8.8,h-3,2,4,2,"#b55f2f").box(-7.9,2.5,h+.1,.2,3,.2,"#6b4728");for(let S=0;S<3;S++)l.ball(-5.2+(S-1)*1.1,4.3,h+.35,.75,S%2?"#c98032":"#dd9a42");l.box(-5.2,3.5,h+.4,4,.2,1,"#8a5a2a").ring(5.2,4.4,h+.3,.8,.36,"#d99448"),l.box(0,0,u+4.5,13,8,5,"#a8622c",{solid:!0,cam:!0}).box(0,0,u+1.95,5.6,5.4,.2,"#2a1408").box(0,8,u+4.5,4.4,.5,1,"#5b3418").box(-1.9,8,u+4.5,.5,1.4,1,"#5b3418").box(1.9,8,u+4.5,.5,1.4,1,"#5b3418").box(0,9.4,u+4.5,4.3,.5,1,"#5b3418");for(let S of[-4.6,4.6])l.box(S,0,u+4.5,.9,8.1,5.1,"#6b3a1c");l.box(-5.6,5.5,u+1.95,1.4,1,.1,"#ffcf33",{rz:.3}).box(5.6,3,u+1.95,1.4,1,.1,"#5ff0e0",{rz:-.2}).box(2.8,6.6,u+1.95,1.5,.9,.1,"#ff6fb5",{rz:.15});for(let S of[-48,-16,16,48]){for(let T of[-11.6,11.6])l.cyl(T,0,S,.22,9,"#3b4657",{seg:8}).cyl(T,0,S,.5,.5,"#3b4657",{seg:8}).ball(T,9.2,S,.45,"#fff1b0",{m:"neon"}).hit(T,0,S,.8,10,.8);for(let T=1;T<16;T++){let v=T/16,_=9-Math.sin(v*Math.PI)*1.6;l.ball(-11.6+23.2*v,_-.25,S,.2,["#ffd34a","#5ff0e0","#ff6fb5","#8dff9b"][T%4],{m:"neon"})}}let f=7,d=()=>(f=f*16807%2147483647)/2147483647;for(let S of[-54,-16,16,54])for(let T of[-1,1])for(let v=0;v<2;v++)Ex(l,T*(v?38:19)+d()*2,S+(Math.abs(S)>20?(d()-.5)*8:0),.85+d()*.35,(v+(S>0))%2);for(let S=0;S<40;S++){let T=(d()<.5?-1:1)*(15+d()*28),v=[-54,-16,16,54][S%4]+(d()-.5)*(S%4%3?2.5:12);l.cyl(T,0,v,.05,.6,"#4a9a40",{seg:4}).ball(T,.7,v,.2,["#ff6fb5","#ffd34a","#ffffff","#8f5bff"][S%4])}t.push(...l.cols),i.add(l.mesh());let g=Xn([["SHLEP A","#ffffff",44],["BRAINROT","#ffcf33",60]],13);g.position.set(0,14.5,h-2),i.add(g);let x=Xn([["","#fff",30]],11);x.position.set(0,10.8,h+1),i.add(x);let m=new yr("#fff3dc",2.1),p=new xr("#eaf6ff","#c9a878",1.75);i.add(m,m.target,p);let A=m.shadow.camera;A.left=A.bottom=-34,A.right=A.top=34,A.near=10,A.far=120,m.shadow.bias=-6e-4,m.shadow.normalBias=.04;let M=[["#3f9df0","#cfeeff","#fff3dc",1],["#0f1c4d","#5a4a8f","#ffd9a0",.62],["#f08a3c","#ffe0a0","#ffd08a",.95],["#0b6fb8","#8ff0f0","#d8ffff",1],["#5b2a9d","#ff9fd8","#ffe0f6",.9]],F=new Lt,L=1,E="";return{cols:t,sun:m,update(S,T,v,_,C){let O=M[_?_.k+1:0],U=Math.min(1,S*1.2),R=e.material.uniforms;R.top.value.lerp(F.set(O[0]),U),R.low.value.lerp(F.set(O[1]),U),i.fog.color.copy(R.low.value),m.color.lerp(F.set(O[2]),U),L+=(O[3]-L)*U,m.intensity=2.1*L,p.intensity=1.75*L,a.offset.y=C.now*$e.speed/5%1,m.target.position.set(T,0,v),m.position.set(T-26,52,v+22);let k=Z=>{let V=Math.max(0,Math.ceil(C.guar[Z]-C.now));return Math.floor(V/60)+":"+String(V%60).padStart(2,"0")},z=k(0)+k(1)+k(2);z!==E&&(E=z,x.userData.draw([["Legendary "+k(0)+"   Mythic "+k(1),"#ffe48a",24]]))}}}var Tx=["Robo-Kugel","Beep Boopka","Mecha-Schnitzel","Bot Mitzvah","Robo-Rugelach","Circuit Cholent"],Ee=i=>Math.round(i*100)/100,Zi=(i,t,e)=>typeof i=="number"&&isFinite(i)?Math.max(t,Math.min(e,i)):t;function ih(i=0){return{now:i,seq:1,belt:[],actors:{},traps:[],fest:null,nextFest:i+Ya,guar:yo.map(t=>i+t[1])}}function sh(i){i=i||{};let t=(Array.isArray(i.items)?i.items:[]).slice(0,Mn),e=Math.floor(Zi(i.reb,0,10)),n=Array(Mn).fill(null);t.forEach((r,o)=>{r&&Wa(r.i)&&Zl(r.m||"")&&o<vi(e)&&(n[o]={i:r.i,m:r.m||"",a:Zi(r.a,0,1e15)})});let s=[...new Set([...(Array.isArray(i.idx)?i.idx:[]).filter(Wa),...n.filter(Boolean).map(r=>r.i)])];return{name:String(i.name||"Player").slice(0,16),cash:Zi(i.cash,0,1e18),reb:e,items:n,idx:s,tools:["pickle",...(Array.isArray(i.tools)?i.tools:[]).filter(r=>r!=="pickle"&&Object.prototype.hasOwnProperty.call(Sn,r))],won:Math.floor(Zi(i.won,0,1e9))}}var Er=class{constructor(t,e,n=Math.random){if(this.S=t,this.emit=e,this.rnd=n,this.spawnT=0,this.brains=new Map,this.nextRaid=t.now+150,!t.belt.length)for(let s=($e.to-$e.from)/$e.speed;s>0;s-=$e.every)this.spawn(null,t.now-s)}list(){return Object.values(this.S.actors)}add(t,e,n=!1){let s=this.S,r=sh(e),o=new Set(this.list().map(h=>h.base));if(o.size>=Mr){let h=this.list().filter(u=>u.bot).pop();if(!h)return null;this.remove(h.id),o=new Set(this.list().map(u=>u.base))}let a=e&&Number.isInteger(e.base)?[e.base]:[],c=[...a,1,4,0,3,2,5].find(h=>h>=0&&h<Mr&&!o.has(h)),l=xe(ie[c],0,11);return s.actors[t]={id:t,bot:n,base:c,name:r.name,cash:r.cash,reb:r.reb,idx:r.idx,tools:r.tools,won:r.won,items:r.items.map(h=>h&&{...h,u:s.seq++,s:Ee(s.now)}),lock:s.now+60,stun:s.now-9,hid:0,carry:null,cd:{},x:l.x,y:0,z:l.z,yaw:ie[c].theta}}remove(t){let e=this.S.actors[t];if(e){e.carry&&this.release(e);for(let n of this.list())n.carry&&n.carry.from===t&&(n.carry=null,this.emit(n.id,"lost",{}));delete this.S.actors[t],this.brains.delete(t)}}fill(){for(;this.list().length<Mr;){let t=Tx.filter(o=>!this.list().some(a=>a.name===o)),e=Math.max(1e3,...this.list().filter(o=>!o.bot).flatMap(o=>o.items.map(a=>a?Le[a.i].price:0))),n=ni.filter(o=>o.price<=e*1.6&&o.price>=e/400),s=Array.from({length:4+Math.floor(this.rnd()*3)},()=>({i:n[Math.floor(this.rnd()*n.length)].id,m:this.rnd()<.08?"Golden":""})),r=this.add("bot"+this.S.seq++,{name:t[Math.floor(this.rnd()*t.length)],cash:e*.3,items:s},!0);r.lock=this.S.now+15+this.rnd()*60}}act(t,e){let n=this.S.actors[t],s=this.S.now;if(!n||!e||["buy","grab","slap","lock","honey","gragger","disguise"].includes(e.k)&&n.stun>s)return!1;let r=this["do_"+e.k];return typeof r=="function"?r.call(this,n,e)!==!1:!1}give(t,e){t.items[e.at]=e.item,t.idx.includes(e.item.i)||(this.settle(t),t.idx.push(e.item.i),this.emit(t.id,"found",{i:e.item.i}))}settle(t){for(let e of t.items)e&&(e.a=Math.round(Yn(e,t,this.S.now)),e.s=Ee(Math.max(this.S.now,e.arr||0)))}free(t){for(let e=0;e<vi(t.reb);e++)if(!t.items[e])return e;return-1}do_buy(t,e){let n=this.S,s=n.belt.findIndex(f=>f.u===e.u),r=s>=0?n.belt[s]:null,o,a=null,c=-1;if(r){if(o=ii(r,n.now),o===null)return!1}else for(let f of this.list())if(c=f.items.findIndex(d=>d&&d.u===e.u&&d.arr>n.now),c>=0){a=f,r=f.items[c];break}if(!r||a===t)return!1;let l=Le[r.i],h=this.free(t);if(h<0)return this.emit(t.id,"no",{why:"full"}),!1;if(t.cash<l.price)return this.emit(t.id,"no",{why:"cash",n:l.price-t.cash}),!1;if(a){let f=bo(a.base,c,r,n.now);if(f.y>.5||wn(ie[a.base],f.x,f.z))return!1;o=f.z,a.items[c]=null,a.cash+=l.price,this.emit(a.id,"outbid",{i:r.i,by:t.name})}else n.belt.splice(s,1);t.cash-=l.price;let u={u:r.u,i:r.i,m:r.m,a:0,t:Ee(n.now),z0:Ee(o)};return u.arr=u.s=Ee(n.now+th(Ja(t.base,h,o))/qa),this.give(t,{at:h,item:u}),this.emit(t.id,"bought",{i:r.i,m:r.m}),!0}do_collect(t,e){let n=t.items[e.n];if(!n)return!1;let s=Math.floor(Yn(n,t,this.S.now));return s<1?!1:(t.cash+=s,n.a=0,n.s=Ee(this.S.now),this.emit(t.id,"cash",{n:s}),!0)}do_sell(t,e){let n=t.items.findIndex(o=>o&&o.u===e.u),s=t.items[n];if(!s||s.by||s.arr>this.S.now)return!1;let r=vo(s.i)+Math.floor(Yn(s,t,this.S.now));return t.items[n]=null,t.cash+=r,this.emit(t.id,"sold",{i:s.i,n:r}),!0}do_lock(t){let e=this.S.now;if(t.lock>e||t.lock+bs>e)return!1;t.lock=Ee(e+Za(t.reb)),this.emit(t.id,"locked",{t:Za(t.reb)});for(let n of this.list())n!==t&&wn(ie[t.base],n.x,n.z)&&(n.carry&&n.carry.from===t.id&&this.release(n,t),n.bot&&this.eject(n,t.base));return!0}do_grab(t,e){let n=this.S,s=Object.prototype.hasOwnProperty.call(n.actors,e.who)&&n.actors[e.who];if(!s||s===t||t.carry)return!1;let r=s.items.findIndex(a=>a&&a.u===e.u),o=s.items[r];return!o||o.by||o.arr>n.now?!1:s.lock>n.now?(this.emit(t.id,"no",{why:"locked"}),!1):this.free(t)<0?(this.emit(t.id,"no",{why:"full"}),!1):(o.by=t.id,t.carry={from:s.id,u:o.u,i:o.i,m:o.m},t.hid=0,this.emit(s.id,"thief",{who:t.name,i:o.i,id:t.id}),this.emit(t.id,"grabbed",{i:o.i,from:s.name}),!0)}do_deliver(t){let e=this.S,n=t.carry;if(!n)return!1;let s=e.actors[n.from];if(!s||!wn(ie[t.base],t.x,t.z,3))return!1;let r=s.items.findIndex(c=>c&&c.u===n.u),o=this.free(t);if(t.carry=null,r<0)return!1;let a=s.items[r];return o<0?(delete a.by,this.emit(t.id,"no",{why:"full"}),!1):(s.cash+=Math.floor(Yn(a,s,e.now)),s.items[r]=null,t.won++,this.give(t,{at:o,item:{u:a.u,i:a.i,m:a.m,a:0,s:Ee(e.now)}}),this.emit(t.id,"won",{i:a.i,m:a.m,from:s.name}),this.emit(s.id,"stolen",{i:a.i,who:t.name}),!0)}release(t,e){let n=t.carry;if(!n)return;t.carry=null;let s=this.S.actors[n.from],r=s&&s.items.find(o=>o&&o.u===n.u);r&&delete r.by,this.emit(t.id,"dropped",{i:n.i,by:e?e.name:""}),s&&this.emit(s.id,"saved",{i:n.i,who:t.name})}do_drop(t){return this.release(t),!0}hit(t,e,n,s){let r=this.S.now;if(t.carry&&this.release(t,e),t.stun+1.2>r)return;t.stun=Ee(r+n);let o=t.x-e.x,a=t.z-e.z,c=Math.hypot(o,a)||1;if(this.emit(t.id,"hit",{x:Ee(o/c*s),z:Ee(a/c*s),stun:n,who:e.name}),t.bot){t.x+=o/c*2,t.z+=a/c*2;let l=this.brains.get(t.id);l&&Object.assign(l,{path:[],mode:"home",wait:.2})}}ready(t,e,n){return(t.cd[e]||0)>this.S.now?!1:(t.cd[e]=Ee(this.S.now+n),!0)}do_slap(t){if(t.carry||!this.ready(t,"slap",.7))return!1;let e=_o(t.tools),n=null,s=e.range+1.2;for(let r of this.list())if(r!==t){let o=Math.hypot(r.x-t.x,r.z-t.z)-(r.carry?1.5:0);o<s&&Math.abs(r.y-t.y)<4&&(n=r,s=o)}return this.emit(null,"swing",{id:t.id,t:n&&n.id}),n&&this.hit(n,t,e.stun,e.force),!0}do_tool(t,e){let n=Object.prototype.hasOwnProperty.call(Sn,e.id)&&Sn[e.id];return!n||t.tools.includes(n.id)||t.reb<n.reb||t.cash<n.price?!1:(t.cash-=n.price,t.tools.push(n.id),this.emit(t.id,"tool",{id:n.id}),!0)}do_honey(t){return!t.tools.includes("honey")||t.carry||!this.ready(t,"honey",Sn.honey.cd)?!1:(this.S.traps=this.S.traps.filter(e=>e.by!==t.id),this.S.traps.push({u:this.S.seq++,by:t.id,x:Ee(t.x),y:Ee(t.y),z:Ee(t.z),until:Ee(this.S.now+90)}),!0)}do_gragger(t){let e=Sn.gragger;if(!t.tools.includes("gragger")||t.carry||!this.ready(t,"gragger",e.cd))return!1;this.emit(null,"boom",{id:t.id});for(let n of this.list())n!==t&&Math.hypot(n.x-t.x,n.z-t.z)<e.range&&this.hit(n,t,e.stun,12);return!0}do_disguise(t){return!t.tools.includes("disguise")||t.carry||!this.ready(t,"disguise",Sn.disguise.cd)?!1:(t.hid=Ee(this.S.now+8),!0)}do_rebirth(t){if(!wr(t).ok)return!1;for(let n of this.list())n.carry&&n.carry.from===t.id&&this.release(n);return t.carry&&this.release(t),t.reb++,t.cash=Jl(t.reb),t.items=Array(Mn).fill(null),t.lock=this.S.now+60,this.emit(null,"reborn",{id:t.id,name:t.name,n:t.reb}),!0}setPos(t,e,n,s,r){let o=this.S.actors[t];o&&(o.x=Zi(e,-100,100),o.y=Zi(n,-10,60),o.z=Zi(s,-100,100),o.yaw=Zi(r,-1e4,1e4))}spawn(t,e=this.S.now){let n=this.S,s=jl(t||Kl(this.rnd),this.rnd),r=Ql(this.rnd,n.fest&&vs[n.fest.k]),o={u:n.seq++,i:s,m:r,t:Ee(e)};return n.belt.push(o),e===n.now&&(Ar[Le[s].rarity].i>=4||r&&Fs[r].mult>=4)&&this.emit(null,"rare",{i:s,m:r}),o}step(t){let e=this.S;e.now+=t;let n=e.now;if(this.spawnT-=t,this.spawnT<=0){this.spawnT+=$e.every;let s=e.guar.findIndex(r=>r<=n);s>=0?(e.guar[s]=Ee(n+yo[s][1]),this.spawn(yo[s][0])):this.spawn()}if(e.belt.length&&ii(e.belt[0],n)===null&&(e.belt=e.belt.filter(s=>ii(s,n)!==null)),e.fest&&n>e.fest.until&&(e.fest=null),n>e.nextFest){let s=Math.floor(this.rnd()*vs.length);e.fest={k:s,until:Ee(n+$l)},e.nextFest=Ee(n+Ya),this.emit(null,"fest",{k:s})}if(e.traps.length)for(let s of[...e.traps]){let r=this.list().find(o=>o.id!==s.by&&Math.abs(o.y-s.y)<2&&Math.hypot(o.x-s.x,o.z-s.z)<1.4);r&&e.actors[s.by]&&(this.emit(s.by,"trapped",{who:r.name}),this.hit(r,{x:r.x,z:r.z,name:"a honey trap"},Sn.honey.stun,0)),(r||n>s.until||!e.actors[s.by])&&(e.traps=e.traps.filter(o=>o!==s))}for(let s of this.list())s.bot&&this.robot(s,t)}eject(t,e){let n=xe(ie[e],0,se+3);t.x=n.x,t.z=n.z,t.y=0;let s=this.brains.get(t.id);s&&Object.assign(s,{path:[],mode:"home",wait:.3})}way(t,e,n){let s=[],r=ie.find(a=>wn(a,t.x,t.z)),o=ie.find(a=>wn(a,e,n));return r!==o&&(r&&s.push(xe(r,0,11),xe(r,0,se+3)),o&&s.push(xe(o,0,se+3),xe(o,0,11))),s.push({x:e,z:n}),s}walk(t,e,n,s){let r=n*s;for(;e.path.length&&r>0;){let o=e.path[0],a=o.x-t.x,c=o.z-t.z,l=Math.hypot(a,c);l>.01&&(t.yaw=Math.atan2(a,c)),l<=r?(t.x=o.x,t.z=o.z,r-=l,e.path.shift()):(t.x+=a/l*r,t.z+=c/l*r,r=0)}return!e.path.length}robot(t,e){let n=this.S,s=n.now,r=this.rnd,o=this.brains.get(t.id);if(o||this.brains.set(t.id,o={mode:"home",path:[],wait:r()*6,tidy:s+r()*10}),t.stun>s)return;if(s>o.tidy){o.tidy=s+8;for(let h=0;h<Mn;h++)t.items[h]&&this.do_collect(t,{n:h})}let a=ie[t.base],c=(h,u)=>{let f=xe(a,h,u);return this.way(t,f.x,f.z)},l=o.mode!=="carry"&&this.list().find(h=>h.carry&&h.carry.from===t.id);if(l&&o.mode!=="chase"?(o.notice=o.notice||s+1.2+r()*1.6,s>o.notice&&(o.mode="chase",o.path=wn(a,t.x,t.z)?[xe(a,0,11),xe(a,0,se+3)]:[])):l||(o.notice=0),o.mode==="chase"){let h=l&&ie.find(f=>wn(f,l.x,l.z));if(!l||h&&h!==a){o.mode="home",o.path=c(0,5);return}let u=Math.hypot(l.x-t.x,l.z-t.z);wn(a,l.x,l.z)?o.path=[{x:l.x,z:l.z}]:o.path.length<2&&!wn(a,t.x,t.z)&&(o.path=[{x:l.x,z:l.z}]),u<2.4?this.ready(t,"slap",2)&&(this.emit(null,"swing",{id:t.id,t:l.id}),r()<.65&&this.hit(l,t,1,10)):this.walk(t,o,8.4,e);return}if(o.mode==="carry"){if(!t.carry){o.mode="home",o.path=c(0,5);return}this.walk(t,o,5.4,e)&&(this.do_deliver(t),o.mode="home",o.wait=3);return}if(o.mode==="raid"){let h=n.actors[o.from],u=h&&h.items.find(f=>f&&f.u===o.u);if(!u||u.by||h.lock>s){o.mode="home",o.path=c(0,5);return}this.walk(t,o,7.5,e)&&(o.wait-=e)<=0&&(this.do_grab(t,{who:o.from,u:o.u})?(o.mode="carry",o.path=c(0,9)):(o.mode="home",o.path=c(0,5)));return}if(o.mode==="shop"){let h=n.belt.find(u=>u.u===o.u);if(!h){o.mode="home",o.path=c(0,5);return}if(this.walk(t,o,7.5,e)){let u=ii(h,s);Math.abs(u-t.z)<5?(this.free(t)>=0&&t.cash>=Le[h.i].price&&this.do_buy(t,{u:h.u}),o.mode="home",o.path=c((r()-.5)*6,5),o.wait=2+r()*5):u>t.z+5&&(o.mode="home",o.path=c(0,5))}return}if(!(!this.walk(t,o,6,e)||(o.wait-=e)>0)){if(o.wait=1.5+r()*4,t.lock+bs<s&&s-t.lock>25+t.base*7%30){o.path=c(Qe.x,Qe.z),Math.hypot(As(a,t.x,t.z).z-Qe.z,As(a,t.x,t.z).x)<1?(this.do_lock(t),o.path=c(0,3)):o.wait=0;return}if(s>this.nextRaid&&this.free(t)>=0){let h=this.list().filter(d=>d!==t&&d.lock<s&&d.items.filter(Boolean).length>=(d.bot?1:4)),u=h.filter(d=>!d.bot),f=u.length&&r()<.6?u[Math.floor(r()*u.length)]:h[Math.floor(r()*h.length)];if(this.nextRaid=s+90+r()*90,f){let d=f.items.map((g,x)=>({it:g,k:x})).filter(g=>g.it&&!g.it.by&&!(g.it.arr>s)&&!gn[g.k].up);if(d.length){let g=d[Math.floor(r()*d.length)],x=xe(ie[f.base],gn[g.k].px,gn[g.k].z);Object.assign(o,{mode:"raid",from:f.id,u:g.it.u,path:this.way(t,x.x,x.z),wait:1.6}),f.bot||this.emit(f.id,"warn",{who:t.name});return}}}if(r()<.55){let h=this.free(t)<0,u=t.items.map((d,g)=>({it:d,k:g})).filter(d=>d.it&&!d.it.by&&!(d.it.arr>s)).sort((d,g)=>mn(d.it.i,d.it.m)-mn(g.it.i,g.it.m))[0],f=n.belt.filter(d=>{let g=ii(d,s);return g<a.z-4&&g>a.z-40&&Le[d.i].price<=t.cash&&(!h||u&&mn(d.i,d.m)>mn(u.it.i,u.it.m)*1.5)}).sort((d,g)=>mn(g.i,g.m)-mn(d.i,d.m))[0];if(f){h&&this.do_sell(t,{u:u.it.u}),Object.assign(o,{mode:"shop",u:f.u,path:this.way(t,a.side*4.5,a.z)});return}}o.path=c((r()-.5)*7,1+r()*9)}}};var rh={afikomanino:[[2,1.5,.6,.6,-.8,1.05,0,0,0,.707,.707,"23233A",0,"LegL",-.8,1.8,0],[1,1.02,.8,1.56,-.8,.42,-.24,0,0,0,1,"23233A",0,"LegL",-.8,1.8,0],[0,.9,.22,1.44,-.8,.12,-.24,0,0,0,1,"FFFFFF",0,"LegL",-.8,1.8,0],[2,1.5,.6,.6,.8,1.05,0,0,0,.707,.707,"23233A",0,"LegR",.8,1.8,0],[1,1.02,.8,1.56,.8,.42,-.24,0,0,0,1,"23233A",0,"LegR",.8,1.8,0],[0,.9,.22,1.44,.8,.12,-.24,0,0,0,1,"FFFFFF",0,"LegR",.8,1.8,0],[0,3,3.3,.8,0,3.4,0,0,0,0,1,"F0D9A4",0],[0,3.1,1.2,.9,0,2.3,0,0,0,0,1,"23233A",0],[0,3.15,.35,.95,0,3,0,0,0,0,1,"E2353F",0],[0,.6,3.6,.95,0,3.6,0,0,0,.326,.946,"23233A",0],[0,3.4,2.9,.9,0,6.5,0,0,0,0,1,"F0D9A4",0],[0,3.5,.8,1,0,7.45,0,0,0,0,1,"2F2F4D",0],[0,3.5,1.15,1,0,5.6,0,0,0,0,1,"2F2F4D",0],[0,3.55,.3,1.05,0,7.15,0,0,0,0,1,"3570E8",0],[0,1.6,.4,.12,2.4,7.3,.7,.027,.172,.154,.973,"3570E8",0,"Tail",1.6,7.1,.4],[0,1.6,.4,.12,2.4,6.7,.7,-.021,.172,-.12,.977,"3570E8",0,"Tail",1.6,7.1,.4],[1,.85,.98,.51,-.75,6.6,-.42,0,0,0,1,"FFFFFF",0],[1,.44,.51,.26,-.68,6.57,-.61,0,0,0,1,"1D1A26",0],[1,.14,.14,.1,-.59,6.71,-.71,0,0,0,1,"FFFFFF",1],[0,.89,.19,.21,-.75,7.26,-.51,0,0,-.139,.99,"23233A",0],[1,.85,.98,.51,.75,6.6,-.42,0,0,0,1,"FFFFFF",0],[1,.44,.51,.26,.68,6.57,-.61,0,0,0,1,"1D1A26",0],[1,.14,.14,.1,.76,6.71,-.71,0,0,0,1,"FFFFFF",1],[0,.89,.19,.21,.75,7.26,-.51,0,0,.139,.99,"23233A",0],[1,.7,.5,.6,-1.6,8.05,0,0,0,0,1,"D9B46C",0],[1,.7,.5,.6,-.9,8.15,0,0,0,0,1,"D9B46C",0],[1,.7,.5,.6,.5,8.05,0,0,0,0,1,"D9B46C",0],[1,.7,.5,.6,1.4,8.1,0,0,0,0,1,"D9B46C",0],[2,1.94,.5,.5,-2.2,4.05,-.5,-.049,-.602,.705,-.37,"23233A",0,"ArmL",-1.5,4.5,0],[1,.77,.77,.77,-2.9,3.6,-1,0,0,0,1,"F0D9A4",0,"ArmL",-1.5,4.5,0],[2,1.79,.5,.5,2.2,4.75,-.5,.697,.309,-.119,.636,"23233A",0,"ArmR",1.5,4.5,0],[1,.77,.77,.77,2.9,5,-1,0,0,0,1,"F0D9A4",0,"ArmR",1.5,4.5,0],[2,5.4,.3,.3,.1,5.1,.75,.638,.304,.304,.638,"C9D2DC",0],[2,1,.5,.5,1.6,7,.75,.632,.316,.316,.632,"E2353F",0],[0,1,1,.12,2.9,5.1,-1.7,.081,-.033,.381,.92,"F0D9A4",0,"ArmR",1.5,4.5,0]],babkadilo:[[2,1.4,.9,.9,-1.4,.7,-2,0,0,.707,.707,"A8662F",0,"LegL",-1.4,1.4,-2],[2,.45,1.01,1.01,-1.4,.23,-2,0,0,.707,.707,"6B3A1C",0,"LegL",-1.4,1.4,-2],[2,1.4,.9,.9,1.4,.7,-2,0,0,.707,.707,"A8662F",0,"LegR",1.4,1.4,-2],[2,.45,1.01,1.01,1.4,.23,-2,0,0,.707,.707,"6B3A1C",0,"LegR",1.4,1.4,-2],[2,1.4,.9,.9,-1.4,.7,2,0,0,.707,.707,"A8662F",0,"LegR",-1.4,1.4,2],[2,.45,1.01,1.01,-1.4,.23,2,0,0,.707,.707,"6B3A1C",0,"LegR",-1.4,1.4,2],[2,1.4,.9,.9,1.4,.7,2,0,0,.707,.707,"A8662F",0,"LegL",1.4,1.4,2],[2,.45,1.01,1.01,1.4,.23,2,0,0,.707,.707,"6B3A1C",0,"LegL",1.4,1.4,2],[1,2.94,2.3,1.7,0,2.5,-2.2,0,.191,0,.982,"C98242",0],[1,3.16,2.5,1.7,0,2.5,-1.45,0,.191,0,.982,"4A2512",0],[1,3.38,2.7,1.7,0,2.5,-.7,0,.191,0,.982,"C98242",0],[1,3.6,2.9,1.7,0,2.5,.05,0,.191,0,.982,"4A2512",0],[1,3.38,2.7,1.7,0,2.5,.8,0,.191,0,.982,"C98242",0],[1,3.16,2.5,1.7,0,2.5,1.55,0,.191,0,.982,"4A2512",0],[1,2.94,2.3,1.7,0,2.5,2.3,0,.191,0,.982,"C98242",0],[1,2.72,2.1,1.7,0,2.5,3.05,0,.191,0,.982,"4A2512",0],[1,2.9,1.9,2.4,0,3,-3.2,0,0,0,1,"C98242",0],[0,1.9,.75,3.4,0,3.1,-5,0,0,0,1,"C98242",0],[1,2,.9,1.2,0,3.15,-6.6,0,0,0,1,"C98242",0],[0,1.8,.5,3.4,0,2.15,-4.9,-.061,0,0,.998,"A8662F",0,"Jaw",0,2.5,-3.4],[1,.25,.55,.25,-.75,2.55,-3.9,0,0,0,1,"FFF6E0",0,"Jaw",0,2.5,-3.4],[1,.25,.55,.25,-.75,2.55,-4.5,0,0,0,1,"FFF6E0",0,"Jaw",0,2.5,-3.4],[1,.25,.55,.25,-.75,2.55,-5.1,0,0,0,1,"FFF6E0",0,"Jaw",0,2.5,-3.4],[1,.25,.55,.25,-.75,2.55,-5.7,0,0,0,1,"FFF6E0",0,"Jaw",0,2.5,-3.4],[1,.25,.55,.25,-.75,2.55,-6.3,0,0,0,1,"FFF6E0",0,"Jaw",0,2.5,-3.4],[1,.25,.55,.25,.75,2.55,-3.9,0,0,0,1,"FFF6E0",0,"Jaw",0,2.5,-3.4],[1,.25,.55,.25,.75,2.55,-4.5,0,0,0,1,"FFF6E0",0,"Jaw",0,2.5,-3.4],[1,.25,.55,.25,.75,2.55,-5.1,0,0,0,1,"FFF6E0",0,"Jaw",0,2.5,-3.4],[1,.25,.55,.25,.75,2.55,-5.7,0,0,0,1,"FFF6E0",0,"Jaw",0,2.5,-3.4],[1,.25,.55,.25,.75,2.55,-6.3,0,0,0,1,"FFF6E0",0,"Jaw",0,2.5,-3.4],[1,.25,.55,.25,-.8,2.72,-4.2,0,0,0,1,"FFF6E0",0],[1,.25,.55,.25,-.8,2.72,-4.8,0,0,0,1,"FFF6E0",0],[1,.25,.55,.25,-.8,2.72,-5.4,0,0,0,1,"FFF6E0",0],[1,.25,.55,.25,-.8,2.72,-6,0,0,0,1,"FFF6E0",0],[1,.25,.55,.25,-.8,2.72,-6.6,0,0,0,1,"FFF6E0",0],[1,.25,.55,.25,.8,2.72,-4.2,0,0,0,1,"FFF6E0",0],[1,.25,.55,.25,.8,2.72,-4.8,0,0,0,1,"FFF6E0",0],[1,.25,.55,.25,.8,2.72,-5.4,0,0,0,1,"FFF6E0",0],[1,.25,.55,.25,.8,2.72,-6,0,0,0,1,"FFF6E0",0],[1,.25,.55,.25,.8,2.72,-6.6,0,0,0,1,"FFF6E0",0],[1,1,1.1,1,-.75,4.1,-3.6,0,0,0,1,"FFFFFF",0],[1,.45,.6,.35,-.72,4.15,-4.02,0,0,0,1,"1D1A26",0],[1,1,1.1,1,.75,4.1,-3.6,0,0,0,1,"FFFFFF",0],[1,.45,.6,.35,.72,4.15,-4.02,0,0,0,1,"1D1A26",0],[2,.92,1.57,1.57,.03,2.34,3.43,.594,-.565,.383,.425,"C98242",0,"Tail",0,2.5,3],[1,1.57,1.57,1.57,.06,2.22,3.77,0,0,0,1,"C98242",0,"Tail",0,2.5,3],[2,.82,1.31,1.31,.15,2.14,4.16,.592,-.486,.386,.513,"C98242",0,"Tail",0,2.5,3],[1,1.31,1.31,1.31,.22,2.08,4.47,0,0,0,1,"C98242",0,"Tail",0,2.5,3],[2,.78,1.05,1.05,.38,2.1,4.83,.586,-.379,.395,.597,"C98242",0,"Tail",0,2.5,3],[1,1.05,1.05,1.05,.5,2.1,5.11,0,0,0,1,"C98242",0,"Tail",0,2.5,3],[2,.8,.79,.79,.72,2.2,5.43,.581,-.253,.404,.66,"C98242",0,"Tail",0,2.5,3],[1,.79,.79,.79,.9,2.28,5.69,0,0,0,1,"C98242",0,"Tail",0,2.5,3],[2,.88,.53,.53,1.18,2.46,5.97,.58,-.13,.404,.695,"C98242",0,"Tail",0,2.5,3],[1,.53,.53,.53,1.4,2.6,6.2,0,0,0,1,"C98242",0,"Tail",0,2.5,3],[1,.6,.45,.6,-.77,3.95,-1.28,0,0,0,1,"E0B36A",0],[1,.6,.45,.6,-.44,3.95,-.76,0,0,0,1,"F5DFB0",0],[1,.6,.45,.6,.52,3.95,-.24,0,0,0,1,"E0B36A",0],[1,.6,.45,.6,.73,3.95,.28,0,0,0,1,"F5DFB0",0],[1,.6,.45,.6,-.11,3.95,.8,0,0,0,1,"E0B36A",0],[1,.6,.45,.6,-.79,3.95,1.32,0,0,0,1,"F5DFB0",0],[1,.6,.45,.6,-.34,3.95,1.84,0,0,0,1,"E0B36A",0],[1,.6,.45,.6,.6,3.95,2.36,0,0,0,1,"F5DFB0",0]],bagelini:[[2,1.5,.5,.5,-.8,1.05,0,0,0,.707,.707,"D99448",0,"LegL",-.8,1.8,0],[1,.85,.8,1.3,-.8,.42,-.2,0,0,0,1,"6D4BD1",0,"LegL",-.8,1.8,0],[0,.75,.22,1.2,-.8,.12,-.2,0,0,0,1,"FFFFFF",0,"LegL",-.8,1.8,0],[2,1.5,.5,.5,.8,1.05,0,0,0,.707,.707,"D99448",0,"LegR",.8,1.8,0],[1,.85,.8,1.3,.8,.42,-.2,0,0,0,1,"6D4BD1",0,"LegR",.8,1.8,0],[0,.75,.22,1.2,.8,.12,-.2,0,0,0,1,"FFFFFF",0,"LegR",.8,1.8,0],[1,1.7,1.22,1.7,1.44,4.79,.1,0,0,.223,.975,"D18A3D",0],[1,1.7,1.22,1.7,1,5.35,.1,0,0,.434,.901,"D18A3D",0],[1,1.7,1.22,1.7,.36,5.66,.1,0,0,.623,.782,"D18A3D",0],[1,1.7,1.22,1.7,-.36,5.66,.1,0,0,.782,.623,"D18A3D",0],[1,1.7,1.22,1.7,-1,5.35,.1,0,0,.901,.434,"D18A3D",0],[1,1.7,1.22,1.7,-1.44,4.79,.1,0,0,.975,.223,"D18A3D",0],[1,1.7,1.22,1.7,-1.6,4.1,.1,0,0,1,0,"D18A3D",0],[1,1.7,1.22,1.7,-1.44,3.41,.1,0,0,.975,-.223,"D18A3D",0],[1,1.7,1.22,1.7,-1,2.85,.1,0,0,.901,-.434,"D18A3D",0],[1,1.7,1.22,1.7,-.36,2.54,.1,0,0,-.782,.623,"D18A3D",0],[1,1.7,1.22,1.7,.36,2.54,.1,0,0,-.623,.782,"D18A3D",0],[1,1.7,1.22,1.7,1,2.85,.1,0,0,-.434,.901,"D18A3D",0],[1,1.7,1.22,1.7,1.44,3.41,.1,0,0,-.223,.975,"D18A3D",0],[1,1.7,1.22,1.7,1.6,4.1,.1,0,0,0,1,"D18A3D",0],[1,1.35,1.42,1.35,1.39,4.9,-.35,0,0,.259,.966,"FFFAF0",0],[1,1.35,1.42,1.35,.8,5.49,-.35,0,0,.5,.866,"FFFAF0",0],[1,1.35,1.42,1.35,0,5.7,-.35,0,0,.707,.707,"FFFAF0",0],[1,1.35,1.42,1.35,-.8,5.49,-.35,0,0,.866,.5,"FFFAF0",0],[1,1.35,1.42,1.35,-1.39,4.9,-.35,0,0,.966,.259,"FFFAF0",0],[1,1.35,1.42,1.35,-1.6,4.1,-.35,0,0,1,0,"FFFAF0",0],[1,1.35,1.42,1.35,-1.39,3.3,-.35,0,0,.966,-.259,"FFFAF0",0],[1,1.35,1.42,1.35,-.8,2.71,-.35,0,0,.866,-.5,"FFFAF0",0],[1,1.35,1.42,1.35,0,2.5,-.35,0,0,-.707,.707,"FFFAF0",0],[1,1.35,1.42,1.35,.8,2.71,-.35,0,0,-.5,.866,"FFFAF0",0],[1,1.35,1.42,1.35,1.39,3.3,-.35,0,0,-.259,.966,"FFFAF0",0],[1,1.35,1.42,1.35,1.6,4.1,-.35,0,0,0,1,"FFFAF0",0],[1,1.4,1.22,1.4,1.44,4.79,-.7,0,0,.223,.975,"DD9C4E",0],[1,1.4,1.22,1.4,1,5.35,-.7,0,0,.434,.901,"DD9C4E",0],[1,1.4,1.22,1.4,.36,5.66,-.7,0,0,.623,.782,"DD9C4E",0],[1,1.4,1.22,1.4,-.36,5.66,-.7,0,0,.782,.623,"DD9C4E",0],[1,1.4,1.22,1.4,-1,5.35,-.7,0,0,.901,.434,"DD9C4E",0],[1,1.4,1.22,1.4,-1.44,4.79,-.7,0,0,.975,.223,"DD9C4E",0],[1,1.4,1.22,1.4,-1.6,4.1,-.7,0,0,1,0,"DD9C4E",0],[1,1.4,1.22,1.4,-1.44,3.41,-.7,0,0,.975,-.223,"DD9C4E",0],[1,1.4,1.22,1.4,-1,2.85,-.7,0,0,.901,-.434,"DD9C4E",0],[1,1.4,1.22,1.4,-.36,2.54,-.7,0,0,-.782,.623,"DD9C4E",0],[1,1.4,1.22,1.4,.36,2.54,-.7,0,0,-.623,.782,"DD9C4E",0],[1,1.4,1.22,1.4,1,2.85,-.7,0,0,-.434,.901,"DD9C4E",0],[1,1.4,1.22,1.4,1.44,3.41,-.7,0,0,-.223,.975,"DD9C4E",0],[1,1.4,1.22,1.4,1.6,4.1,-.7,0,0,0,1,"DD9C4E",0],[1,.14,.24,.12,-.86,4.89,-1.36,0,0,.423,.906,"FFF4D6",0],[1,.14,.24,.12,.12,2.75,-1.36,0,0,.766,.643,"FFF4D6",0],[1,.14,.24,.12,1.15,5.6,-1.36,0,0,.966,.259,"FFF4D6",0],[1,.14,.24,.12,-1.98,3.75,-1.36,0,0,.985,-.174,"FFF4D6",0],[1,.14,.24,.12,1.3,3.27,-1.36,0,0,-.819,.574,"FFF4D6",0],[1,.14,.24,.12,-.3,5.22,-1.36,0,0,-.5,.866,"FFF4D6",0],[1,.14,.24,.12,-.65,2.85,-1.36,0,0,-.087,.996,"FFF4D6",0],[1,.14,.24,.12,1.82,4.76,-1.36,0,0,.342,.94,"FFF4D6",0],[1,.14,.24,.12,-1.83,4.86,-1.36,0,0,.707,.707,"FFF4D6",0],[1,.14,.24,.12,.63,2.76,-1.36,0,0,.94,.342,"FFF4D6",0],[1,.14,.24,.12,.34,5.2,-1.36,0,0,.996,-.087,"FFF4D6",0],[1,.14,.24,.12,-1.27,3.37,-1.36,0,0,.866,-.5,"FFF4D6",0],[1,.14,.24,.12,1.93,3.68,-1.36,0,0,-.574,.819,"FFF4D6",0],[1,.14,.24,.12,-1.12,5.69,-1.36,0,0,-.174,.985,"FFF4D6",0],[1,1.5,.35,1,1.4,2.95,-.35,0,0,0,1,"FF8F70",0],[1,1,1.15,.6,-.75,5.5,-1.35,0,0,0,1,"FFFFFF",0],[1,.52,.6,.3,-.68,5.46,-1.57,0,0,0,1,"1D1A26",0],[1,.17,.17,.12,-.57,5.63,-1.69,0,0,0,1,"FFFFFF",1],[1,1,1.15,.6,.75,5.5,-1.35,0,0,0,1,"FFFFFF",0],[1,.52,.6,.3,.68,5.46,-1.57,0,0,0,1,"1D1A26",0],[1,.17,.17,.12,.77,5.63,-1.69,0,0,0,1,"FFFFFF",1],[1,.3,.11,.11,-.5,2.95,-1.4,0,0,-.326,.946,"3A1720",0],[1,.3,.11,.11,-.25,2.8,-1.4,0,0,-.165,.986,"3A1720",0],[1,.3,.11,.11,0,2.75,-1.4,0,0,0,1,"3A1720",0],[1,.3,.11,.11,.25,2.8,-1.4,0,0,.165,.986,"3A1720",0],[1,.3,.11,.11,.5,2.95,-1.4,0,0,.326,.946,"3A1720",0],[2,1.7,.42,.42,-2.65,3.15,-.2,-.195,.493,-.68,.506,"D99448",0,"ArmL",-2.3,3.9,0],[1,.65,.65,.65,-3,2.4,-.4,0,0,0,1,"FFFFFF",0,"ArmL",-2.3,3.9,0],[2,1.7,.42,.42,2.65,3.15,-.2,.493,-.195,-.506,.68,"D99448",0,"ArmR",2.3,3.9,0],[1,.65,.65,.65,3,2.4,-.4,0,0,0,1,"FFFFFF",0,"ArmR",2.3,3.9,0]],ballerino:[[2,2.4,.5,.5,-.35,1.8,0,.51,-.489,-.489,.51,"F7D3C4",0,"LegL",-.4,3,0],[1,.6,.9,.7,-.3,.45,0,0,0,0,1,"FF7FB0",0,"LegL",-.4,3,0],[2,1.58,.5,.5,1.05,2.55,0,.675,-.211,-.211,.675,"F7D3C4",0,"LegR",.4,3,0],[2,1.84,.45,.45,.85,1.75,0,.137,-.694,.694,-.137,"F7D3C4",0,"LegR",.4,3,0],[1,.9,.55,.6,0,1.4,0,0,0,0,1,"FF7FB0",0,"LegR",.4,3,0],[0,1.7,.18,1.7,-1,3.2,-1.38,.099,.307,-.032,.946,"E3C27E",0,"Spin",0,3.2,0],[0,1.7,.18,1.7,-1.62,3.2,-.53,.085,.585,-.061,.805,"F0D9A4",0,"Spin",0,3.2,0],[0,1.7,.18,1.7,-1.62,3.2,.53,.061,.805,-.085,.585,"E3C27E",0,"Spin",0,3.2,0],[0,1.7,.18,1.7,-1,3.2,1.38,.032,.946,-.099,.307,"F0D9A4",0,"Spin",0,3.2,0],[0,1.7,.18,1.7,0,3.2,1.7,0,.995,-.105,0,"E3C27E",0,"Spin",0,3.2,0],[0,1.7,.18,1.7,1,3.2,1.38,-.032,.946,-.099,-.307,"F0D9A4",0,"Spin",0,3.2,0],[0,1.7,.18,1.7,1.62,3.2,.53,.061,-.805,.085,.585,"E3C27E",0,"Spin",0,3.2,0],[0,1.7,.18,1.7,1.62,3.2,-.53,.085,-.585,.061,.805,"F0D9A4",0,"Spin",0,3.2,0],[0,1.7,.18,1.7,1,3.2,-1.38,.099,-.307,.032,.946,"E3C27E",0,"Spin",0,3.2,0],[0,1.7,.18,1.7,0,3.2,-1.7,.105,0,0,.995,"F0D9A4",0,"Spin",0,3.2,0],[1,1.6,2.2,1.3,0,4.1,0,0,0,0,1,"7A1F4A",0],[2,.7,.45,.45,0,5.2,0,0,0,.707,.707,"F7D3C4",0],[1,3,2.6,3,0,6.6,0,0,0,0,1,"DFE5EE",0],[2,1.3,3,3,0,7.2,0,0,0,.707,.707,"DFE5EE",0],[2,.2,3.2,3.2,0,7.9,0,0,0,.707,.707,"FFD23F",0],[2,.16,2.7,2.7,0,7.95,0,0,0,.707,.707,"6B1238",0],[2,.3,3.1,3.1,0,6.55,0,0,0,.707,.707,"FFD23F",0],[1,.85,.98,.51,-.6,7.25,-1.4,0,0,0,1,"FFFFFF",0],[1,.44,.51,.26,-.54,7.22,-1.59,0,0,0,1,"1D1A26",0],[1,.14,.14,.1,-.46,7.36,-1.69,0,0,0,1,"FFFFFF",1],[1,.85,.98,.51,.6,7.25,-1.4,0,0,0,1,"FFFFFF",0],[1,.44,.51,.26,.54,7.22,-1.59,0,0,0,1,"1D1A26",0],[1,.14,.14,.1,.63,7.36,-1.69,0,0,0,1,"FFFFFF",1],[1,.24,.09,.09,-.4,6.16,-1.45,0,0,-.326,.946,"3A1720",0],[1,.24,.09,.09,-.2,6.04,-1.45,0,0,-.165,.986,"3A1720",0],[1,.24,.09,.09,0,6,-1.45,0,0,0,1,"3A1720",0],[1,.24,.09,.09,.2,6.04,-1.45,0,0,.165,.986,"3A1720",0],[1,.24,.09,.09,.4,6.16,-1.45,0,0,.326,.946,"3A1720",0],[1,.5,.3,.2,-1,6.3,-1.2,0,0,0,1,"FF9DB5",0],[1,.5,.3,.2,1,6.3,-1.2,0,0,0,1,"FF9DB5",0],[2,2.16,.36,.36,-1.35,5.55,-.15,.379,.667,-.597,-.235,"F7D3C4",0,"ArmL",-.7,4.7,0],[1,.56,.56,.56,-2,6.4,-.3,0,0,0,1,"F7D3C4",0,"ArmL",-.7,4.7,0],[2,2.16,.36,.36,1.35,5.55,-.15,.667,.379,.235,.597,"F7D3C4",0,"ArmR",.7,4.7,0],[1,.56,.56,.56,2,6.4,-.3,0,0,0,1,"F7D3C4",0,"ArmR",.7,4.7,0],[2,.1,1.6,1.6,2.1,7,-.3,0,0,.707,.707,"8FC1E8",0],[1,.35,.3,.35,2.1,7.15,.15,0,0,0,1,"6BBF4B",0],[1,.35,.3,.35,1.65,7.15,-.3,0,0,0,1,"FFFFFF",0],[1,.35,.3,.35,2.1,7.15,-.75,0,0,0,1,"8A5A2A",0],[1,.35,.3,.35,2.55,7.15,-.3,0,0,0,1,"E2353F",0]],beeni:[[2,1.2,.35,.35,-.65,.9,0,0,0,.707,.707,"2D2433",0,"LegL",-.65,1.5,0],[1,.6,.8,.91,-.65,.42,-.14,0,0,0,1,"E2353F",0,"LegL",-.65,1.5,0],[0,.52,.22,.84,-.65,.12,-.14,0,0,0,1,"FFFFFF",0,"LegL",-.65,1.5,0],[2,1.2,.35,.35,.65,.9,0,0,0,.707,.707,"2D2433",0,"LegR",.65,1.5,0],[1,.6,.8,.91,.65,.42,-.14,0,0,0,1,"E2353F",0,"LegR",.65,1.5,0],[0,.52,.22,.84,.65,.12,-.14,0,0,0,1,"FFFFFF",0,"LegR",.65,1.5,0],[1,4.2,3.9,4,0,3.4,0,0,0,0,1,"E2353F",0],[1,1.2,.5,1.2,0,5.2,0,0,0,0,1,"A81F2B",0],[1,1.1,3.2,.8,1.3,4.12,.8,0,.479,0,.878,"F5A81C",0],[1,1.1,2.8,.8,.64,4.24,1.34,0,.213,0,.977,"F5A81C",0],[1,1.1,2.4,.8,-.22,4.36,1.46,0,-.071,0,.997,"F5A81C",0],[1,1.1,2,.8,-1.02,4.48,1.11,0,-.349,0,.937,"F5A81C",0],[1,1.1,3.2,.8,-1.49,4.12,.41,0,-.599,0,.801,"F5A81C",0],[1,1.1,2.8,.8,-1.49,4.24,-.41,0,-.801,0,.599,"F5A81C",0],[1,1.1,2.4,.8,-1.02,4.36,-1.11,0,.937,0,-.349,"F5A81C",0],[1,1.1,2,.8,-.22,4.48,-1.46,0,.997,0,-.071,"F5A81C",0],[1,1.1,3.2,.8,.64,4.12,-1.34,0,.977,0,.213,"F5A81C",0],[1,1.1,2.8,.8,1.3,4.24,-.8,0,.878,0,.479,"F5A81C",0],[1,1.1,2.4,.8,1.55,4.36,0,0,.707,0,.707,"F5A81C",0],[1,3,1.1,3,0,5.1,0,0,0,0,1,"F5A81C",0],[1,2.2,2,2,0,6.2,-.4,0,0,0,1,"FFD23F",0],[1,2.25,.45,2.05,0,6.8,-.3,0,0,0,1,"2D2433",0],[2,.94,.15,.15,-.51,7.45,-.58,.578,.673,-.408,-.217,"2D2433",0],[1,.15,.15,.15,-.6,7.8,-.65,0,0,0,1,"2D2433",0],[2,.69,.15,.15,-.82,8.02,-.79,.417,.705,-.571,-.051,"2D2433",0],[1,.15,.15,.15,-1,8.2,-.9,0,0,0,1,"2D2433",0],[1,.4,.4,.4,-1,8.25,-.9,0,0,0,1,"2D2433",0],[1,3,1.7,.2,-2.4,6.6,.9,-.028,.127,-.215,.968,"DFF4FF",2,"WingL",-.8,5.9,.6],[1,2.1,1.2,.2,-2.1,5.6,.9,.017,.129,.129,.983,"DFF4FF",2,"WingL",-.8,5.9,.6],[2,.94,.15,.15,.51,7.45,-.58,.673,.578,.217,.408,"2D2433",0],[1,.15,.15,.15,.6,7.8,-.65,0,0,0,1,"2D2433",0],[2,.69,.15,.15,.82,8.02,-.79,.705,.417,.051,.571,"2D2433",0],[1,.15,.15,.15,1,8.2,-.9,0,0,0,1,"2D2433",0],[1,.4,.4,.4,1,8.25,-.9,0,0,0,1,"2D2433",0],[1,3,1.7,.2,2.4,6.6,.9,-.028,-.127,.215,.968,"DFF4FF",2,"WingR",.8,5.9,.6],[1,2.1,1.2,.2,2.1,5.6,.9,.017,-.129,-.129,.983,"DFF4FF",2,"WingR",.8,5.9,.6],[1,.9,1.04,.54,-.55,6.3,-1.3,0,0,0,1,"FFFFFF",0],[1,.47,.54,.27,-.49,6.26,-1.5,0,0,0,1,"1D1A26",0],[1,.15,.15,.11,-.4,6.42,-1.61,0,0,0,1,"FFFFFF",1],[1,.9,1.04,.54,.55,6.3,-1.3,0,0,0,1,"FFFFFF",0],[1,.47,.54,.27,.49,6.26,-1.5,0,0,0,1,"1D1A26",0],[1,.15,.15,.11,.59,6.42,-1.61,0,0,0,1,"FFFFFF",1],[1,.21,.08,.08,-.35,5.74,-1.25,0,0,-.326,.946,"3A1720",0],[1,.21,.08,.08,-.18,5.63,-1.25,0,0,-.165,.986,"3A1720",0],[1,.21,.08,.08,0,5.6,-1.25,0,0,0,1,"3A1720",0],[1,.21,.08,.08,.18,5.63,-1.25,0,0,.165,.986,"3A1720",0],[1,.21,.08,.08,.35,5.74,-1.25,0,0,.326,.946,"3A1720",0],[2,1.69,.22,.22,2.4,4.15,-.8,.685,.416,.174,.571,"9A6A3A",0],[2,.16,.63,.63,2.95,4.95,-1,0,0,.454,.891,"B9813F",0],[2,.16,.81,.81,3.11,5.17,-1,0,0,.454,.891,"B9813F",0],[2,.16,.81,.81,3.27,5.39,-1,0,0,.454,.891,"B9813F",0],[2,.16,.63,.63,3.43,5.61,-1,0,0,.454,.891,"B9813F",0]],camelo:[[2,2.6,.6,.6,-.85,1.3,-1.6,0,0,.707,.707,"D3A263",0,"LegL",-.85,2.6,-1.6],[2,.45,.67,.67,-.85,.23,-1.6,0,0,.707,.707,"6B4A2B",0,"LegL",-.85,2.6,-1.6],[2,2.6,.6,.6,.85,1.3,-1.6,0,0,.707,.707,"D3A263",0,"LegR",.85,2.6,-1.6],[2,.45,.67,.67,.85,.23,-1.6,0,0,.707,.707,"6B4A2B",0,"LegR",.85,2.6,-1.6],[2,2.6,.6,.6,-.85,1.3,1.6,0,0,.707,.707,"D3A263",0,"LegR",-.85,2.6,1.6],[2,.45,.67,.67,-.85,.23,1.6,0,0,.707,.707,"6B4A2B",0,"LegR",-.85,2.6,1.6],[2,2.6,.6,.6,.85,1.3,1.6,0,0,.707,.707,"D3A263",0,"LegL",.85,2.6,1.6],[2,.45,.67,.67,.85,.23,1.6,0,0,.707,.707,"6B4A2B",0,"LegL",.85,2.6,1.6],[1,2.7,2.5,5,0,3.4,.2,0,0,0,1,"DFB072",0],[1,2,1.9,1.9,0,4.8,-.7,0,0,0,1,"8A5A2A",0],[1,1.3,.5,1.3,0,5.7,-.7,0,0,0,1,"F7F0D8",0],[1,2,1.9,1.9,0,4.8,1.3,0,0,0,1,"8A5A2A",0],[1,1.3,.5,1.3,0,5.7,1.3,0,0,0,1,"F7F0D8",0],[2,.67,1.18,1.18,0,3.58,-2.54,.487,.487,-.513,.513,"DFB072",0],[1,1.18,1.18,1.18,0,3.57,-2.8,0,0,0,1,"DFB072",0],[2,.55,1.13,1.13,0,3.69,-3.05,.603,.603,-.37,.37,"DFB072",0],[1,1.13,1.13,1.13,0,3.79,-3.24,0,0,0,1,"DFB072",0],[2,.62,1.07,1.07,0,4.06,-3.4,.683,.683,-.185,.185,"DFB072",0],[1,1.07,1.07,1.07,0,4.27,-3.52,0,0,0,1,"DFB072",0],[2,.84,1.02,1.02,0,4.68,-3.59,.705,.705,-.057,.057,"DFB072",0],[1,1.02,1.02,1.02,0,5.01,-3.64,0,0,0,1,"DFB072",0],[2,1.11,.98,.98,0,5.56,-3.62,-.49,-.51,.49,.51,"DFB072",0],[1,.98,.98,.98,0,6,-3.6,0,0,0,1,"DFB072",0],[1,1.5,1.4,2.4,0,6.4,-4.1,0,0,0,1,"DFB072",0],[1,1.3,.95,1,0,6.1,-5,0,0,0,1,"F0CF9D",0],[1,.21,.08,.08,-.35,6.09,-5.45,0,0,-.326,.946,"3A1720",0],[1,.21,.08,.08,-.18,5.99,-5.45,0,0,-.165,.986,"3A1720",0],[1,.21,.08,.08,0,5.95,-5.45,0,0,0,1,"3A1720",0],[1,.21,.08,.08,.18,5.99,-5.45,0,0,.165,.986,"3A1720",0],[1,.21,.08,.08,.35,6.09,-5.45,0,0,.326,.946,"3A1720",0],[1,.75,.86,.45,-.48,6.95,-4.65,0,0,0,1,"FFFFFF",0],[1,.39,.45,.23,-.43,6.92,-4.82,0,0,0,1,"1D1A26",0],[1,.13,.13,.09,-.35,7.05,-4.9,0,0,0,1,"FFFFFF",1],[0,.79,.16,.19,-.48,7.54,-4.73,0,0,.087,.996,"6B4A2B",0],[1,.75,.86,.45,.48,6.95,-4.65,0,0,0,1,"FFFFFF",0],[1,.39,.45,.23,.43,6.92,-4.82,0,0,0,1,"1D1A26",0],[1,.13,.13,.09,.5,7.05,-4.9,0,0,0,1,"FFFFFF",1],[0,.79,.16,.19,.48,7.54,-4.73,0,0,-.087,.996,"6B4A2B",0],[1,.35,.8,.4,-.75,7.1,-3.4,0,0,0,1,"C4914F",0],[1,.35,.8,.4,.75,7.1,-3.4,0,0,0,1,"C4914F",0],[0,2.8,.15,1,0,4.55,.3,0,0,0,1,"E2353F",0],[1,1,.3,1,-.9,5.2,.3,0,0,0,1,"6BBF4B",0],[2,.2,.7,.7,.9,5,.3,0,0,.423,.906,"E2353F",0],[2,1.44,.22,.22,0,3.2,3,-.677,.677,-.205,-.205,"C4914F",0,"Tail",0,3.8,2.6],[1,.4,.7,.4,0,2.4,3.5,0,0,0,1,"6B4A2B",0,"Tail",0,3.8,2.6]],candelino:[[2,.9,.5,.5,-1.6,.75,0,0,0,.707,.707,"D4AF37",0,"LegL",-1.6,1.2,0],[1,.85,.8,1.3,-1.6,.42,-.2,0,0,0,1,"FFFFFF",0,"LegL",-1.6,1.2,0],[0,.75,.22,1.2,-1.6,.12,-.2,0,0,0,1,"FFFFFF",0,"LegL",-1.6,1.2,0],[2,.4,2.6,2.6,-1.6,1.3,0,0,0,.707,.707,"E8C34A",0],[1,1,1,1,-1.6,1.9,0,0,0,0,1,"E8C34A",0],[2,.6,2,2,-1.6,2.5,0,0,0,.707,.707,"E8C34A",0],[2,3.1,1.6,1.6,-1.6,4.25,0,0,0,.707,.707,"FFFAF0",0],[1,.5,1.2,.3,-1.15,5.3,-.65,0,0,0,1,"F1E6CF",0],[2,.4,.12,.12,-1.6,6,0,-.5,-.5,.5,.5,"3A3A3A",0],[1,.8,1.52,.8,-1.6,6.97,0,0,0,0,1,"FF9A1F",1,"Flame",-1.6,6.97,0],[1,.42,.85,.87,-1.6,6.82,0,0,0,0,1,"FFF3B0",1,"Flame",-1.6,6.82,0],[1,.6,.7,.35,-1.96,4.9,-.72,0,0,0,1,"FFFFFF",0],[1,.3,.36,.2,-1.88,4.88,-.88,0,0,0,1,"1D1A26",0],[1,.35,.22,.15,-2.15,4.35,-.62,0,0,0,1,"FF9DB5",0],[1,.6,.7,.35,-1.24,4.9,-.72,0,0,0,1,"FFFFFF",0],[1,.3,.36,.2,-1.22,4.88,-.88,0,0,0,1,"1D1A26",0],[1,.35,.22,.15,-1.05,4.35,-.62,0,0,0,1,"FF9DB5",0],[1,.55,.32,.25,-1.6,4.05,-.8,0,0,0,1,"8A2F3C",0],[2,.9,.5,.5,1.6,.75,0,0,0,.707,.707,"D4AF37",0,"LegR",1.6,1.2,0],[1,.85,.8,1.3,1.6,.42,-.2,0,0,0,1,"FFFFFF",0,"LegR",1.6,1.2,0],[0,.75,.22,1.2,1.6,.12,-.2,0,0,0,1,"FFFFFF",0,"LegR",1.6,1.2,0],[2,.4,2.6,2.6,1.6,1.3,0,0,0,.707,.707,"E8C34A",0],[1,1,1,1,1.6,1.9,0,0,0,0,1,"E8C34A",0],[2,.6,2,2,1.6,2.5,0,0,0,.707,.707,"E8C34A",0],[2,4.1,1.6,1.6,1.6,4.75,0,0,0,.707,.707,"FFFAF0",0],[1,.5,1.2,.3,2.05,6.1,-.65,0,0,0,1,"F1E6CF",0],[2,.4,.12,.12,1.6,7,0,-.5,-.5,.5,.5,"3A3A3A",0],[1,.8,1.52,.8,1.6,7.97,0,0,0,0,1,"FF9A1F",1,"Flame",1.6,7.97,0],[1,.42,.85,.87,1.6,7.82,0,0,0,0,1,"FFF3B0",1,"Flame",1.6,7.82,0],[1,.6,.7,.35,1.24,4.9,-.72,0,0,0,1,"FFFFFF",0],[1,.3,.36,.2,1.22,4.88,-.88,0,0,0,1,"1D1A26",0],[1,.35,.22,.15,1.05,4.35,-.62,0,0,0,1,"FF9DB5",0],[1,.6,.7,.35,1.96,4.9,-.72,0,0,0,1,"FFFFFF",0],[1,.3,.36,.2,1.88,4.88,-.88,0,0,0,1,"1D1A26",0],[1,.35,.22,.15,2.15,4.35,-.62,0,0,0,1,"FF9DB5",0],[1,.55,.32,.25,1.6,4.05,-.8,0,0,0,1,"8A2F3C",0],[2,1.8,.35,.35,0,3.7,-.1,.707,0,0,.707,"FFFAF0",0],[2,1.5,.35,.35,-2.8,4.45,-.1,.345,.673,-.617,-.218,"FFFAF0",0,"ArmL",-2.3,3.9,0],[1,.54,.54,.54,-3.3,5,-.2,0,0,0,1,"FFFAF0",0,"ArmL",-2.3,3.9,0],[2,1.5,.35,.35,2.8,4.45,-.1,.673,.345,.218,.617,"FFFAF0",0,"ArmR",2.3,3.9,0],[1,.54,.54,.54,3.3,5,-.2,0,0,0,1,"FFFAF0",0,"ArmR",2.3,3.9,0]],challahlero:[[2,1.9,.65,.65,-1.6,1.25,.6,0,0,.707,.707,"C98032",0,"LegL",-1.6,2.2,.6],[1,1.1,.8,1.69,-1.6,.42,.34,0,0,0,1,"2F7DE0",0,"LegL",-1.6,2.2,.6],[0,.98,.22,1.56,-1.6,.12,.34,0,0,0,1,"FFFFFF",0,"LegL",-1.6,2.2,.6],[2,1.9,.65,.65,0,1.25,-1,0,0,.707,.707,"C98032",0,"LegR",0,2.2,-1],[1,1.1,.8,1.69,0,.42,-1.26,0,0,0,1,"2F7DE0",0,"LegR",0,2.2,-1],[0,.98,.22,1.56,0,.12,-1.26,0,0,0,1,"FFFFFF",0,"LegR",0,2.2,-1],[2,1.9,.65,.65,1.6,1.25,.6,0,0,.707,.707,"C98032",0,"LegL",1.6,2.2,.6],[1,1.1,.8,1.69,1.6,.42,.34,0,0,0,1,"2F7DE0",0,"LegL",1.6,2.2,.6],[0,.98,.22,1.56,1.6,.12,.34,0,0,0,1,"FFFFFF",0,"LegL",1.6,2.2,.6],[1,1.28,1.1,1.46,-.37,3.9,-3,0,.276,0,.961,"B9711F",0],[1,1.28,1.1,1.46,0,4.08,-3,0,.276,0,.961,"DD9A42",0],[1,1.28,1.1,1.46,.37,3.9,-3,0,.276,0,.961,"B9711F",0],[1,1.49,1.28,1.71,-.63,3.9,-2.15,0,-.276,0,.961,"DD9A42",0],[1,1.49,1.28,1.71,0,4.2,-2.15,0,-.276,0,.961,"B9711F",0],[1,1.49,1.28,1.71,.63,3.9,-2.15,0,-.276,0,.961,"DD9A42",0],[1,1.67,1.43,1.91,-.84,3.9,-1.3,0,.276,0,.961,"B9711F",0],[1,1.67,1.43,1.91,0,4.31,-1.3,0,.276,0,.961,"DD9A42",0],[1,1.67,1.43,1.91,.84,3.9,-1.3,0,.276,0,.961,"B9711F",0],[1,1.8,1.54,2.06,-.99,3.9,-.45,0,-.276,0,.961,"DD9A42",0],[1,1.8,1.54,2.06,0,4.38,-.45,0,-.276,0,.961,"B9711F",0],[1,1.8,1.54,2.06,.99,3.9,-.45,0,-.276,0,.961,"DD9A42",0],[1,1.87,1.6,2.14,-1.07,3.9,.4,0,.276,0,.961,"B9711F",0],[1,1.87,1.6,2.14,0,4.42,.4,0,.276,0,.961,"DD9A42",0],[1,1.87,1.6,2.14,1.07,3.9,.4,0,.276,0,.961,"B9711F",0],[1,1.88,1.61,2.14,-1.08,3.9,1.25,0,-.276,0,.961,"DD9A42",0],[1,1.88,1.61,2.14,0,4.42,1.25,0,-.276,0,.961,"B9711F",0],[1,1.88,1.61,2.14,1.08,3.9,1.25,0,-.276,0,.961,"DD9A42",0],[1,1.82,1.56,2.08,-1.01,3.9,2.1,0,.276,0,.961,"B9711F",0],[1,1.82,1.56,2.08,0,4.39,2.1,0,.276,0,.961,"DD9A42",0],[1,1.82,1.56,2.08,1.01,3.9,2.1,0,.276,0,.961,"B9711F",0],[1,1.7,1.45,1.94,-.87,3.9,2.95,0,-.276,0,.961,"DD9A42",0],[1,1.7,1.45,1.94,0,4.32,2.95,0,-.276,0,.961,"B9711F",0],[1,1.7,1.45,1.94,.87,3.9,2.95,0,-.276,0,.961,"DD9A42",0],[1,1.52,1.31,1.74,-.66,3.9,3.8,0,.276,0,.961,"B9711F",0],[1,1.52,1.31,1.74,0,4.22,3.8,0,.276,0,.961,"DD9A42",0],[1,1.52,1.31,1.74,.66,3.9,3.8,0,.276,0,.961,"B9711F",0],[1,1.31,1.13,1.5,-.41,3.9,4.65,0,-.276,0,.961,"DD9A42",0],[1,1.31,1.13,1.5,0,4.1,4.65,0,-.276,0,.961,"B9711F",0],[1,1.31,1.13,1.5,.41,3.9,4.65,0,-.276,0,.961,"DD9A42",0],[1,3.4,2.7,3.6,0,4,-3.6,0,0,0,1,"DD9A42",0],[1,3,1.8,3.2,0,3.3,-3.7,0,0,0,1,"F7E3B5",0],[1,2,1.2,1.8,0,4.4,-5.1,0,0,0,1,"DD9A42",0],[1,2.3,.7,1,0,3.4,-4.95,0,0,0,1,"6B2430",0],[1,.3,.45,.25,-.96,3.6,-5.11,0,0,0,1,"FFFFFF",0],[1,.3,.45,.25,-.64,3.6,-5.19,0,0,0,1,"FFFFFF",0],[1,.3,.45,.25,-.32,3.6,-5.27,0,0,0,1,"FFFFFF",0],[1,.3,.45,.25,0,3.6,-5.35,0,0,0,1,"FFFFFF",0],[1,.3,.45,.25,.32,3.6,-5.27,0,0,0,1,"FFFFFF",0],[1,.3,.45,.25,.64,3.6,-5.19,0,0,0,1,"FFFFFF",0],[1,.3,.45,.25,.96,3.6,-5.11,0,0,0,1,"FFFFFF",0],[1,.6,.9,.9,-1.45,4.7,-4.1,0,0,0,1,"FFFFFF",0],[1,.35,.55,.5,-1.68,4.7,-4.3,0,0,0,1,"1D1A26",0],[1,2.6,.5,1.4,-2.7,3.4,-1.1,-.038,-.213,.17,.961,"B9711F",0,"ArmL",-1.5,3.8,-1.4],[1,.6,.9,.9,1.45,4.7,-4.1,0,0,0,1,"FFFFFF",0],[1,.35,.55,.5,1.68,4.7,-4.3,0,0,0,1,"1D1A26",0],[1,2.6,.5,1.4,2.7,3.4,-1.1,-.038,.213,-.17,.961,"B9711F",0,"ArmR",1.5,3.8,-1.4],[3,.6,2.3,2.2,0,6.2,0,0,1,0,0,"B9711F",0],[1,.6,3,1.3,0,5.2,5.6,.259,0,0,.966,"B9711F",0,"Tail",0,4,4.4],[1,.6,2.2,1.1,0,3.2,5.5,-.301,0,0,.954,"B9711F",0,"Tail",0,4,4.4],[1,.2,.12,.3,.94,5.05,-3.49,0,.5,0,.866,"FFF6DF",0],[1,.2,.12,.3,.98,5.04,-3.18,0,.866,0,.5,"FFF6DF",0],[1,.2,.12,.3,.1,5.32,-2.87,0,1,0,0,"FFF6DF",0],[1,.2,.12,.3,-.88,5.07,-2.56,0,.866,0,-.5,"FFF6DF",0],[1,.2,.12,.3,-1.02,5.02,-2.25,0,-.5,0,.866,"FFF6DF",0],[1,.2,.12,.3,-.2,5.29,-1.94,0,0,0,1,"FFF6DF",0],[1,.2,.12,.3,.82,5.09,-1.63,0,.5,0,.866,"FFF6DF",0],[1,.2,.12,.3,1.06,5.01,-1.32,0,.866,0,.5,"FFF6DF",0],[1,.2,.12,.3,.3,5.26,-1.01,0,1,0,0,"FFF6DF",0],[1,.2,.12,.3,-.74,5.11,-.7,0,.866,0,-.5,"FFF6DF",0],[1,.2,.12,.3,-1.08,5.01,-.39,0,-.5,0,.866,"FFF6DF",0],[1,.2,.12,.3,-.39,5.23,-.08,0,0,0,1,"FFF6DF",0],[1,.2,.12,.3,.67,5.14,.23,0,.5,0,.866,"FFF6DF",0],[1,.2,.12,.3,1.09,5,.54,0,.866,0,.5,"FFF6DF",0],[1,.2,.12,.3,.48,5.2,.85,0,1,0,0,"FFF6DF",0],[1,.2,.12,.3,-.59,5.16,1.16,0,.866,0,-.5,"FFF6DF",0],[1,.2,.12,.3,-1.1,5,1.47,0,-.5,0,.866,"FFF6DF",0],[1,.2,.12,.3,-.57,5.17,1.78,0,0,0,1,"FFF6DF",0],[1,.2,.12,.3,.5,5.19,2.09,0,.5,0,.866,"FFF6DF",0],[1,.2,.12,.3,1.1,5,2.4,0,.866,0,.5,"FFF6DF",0],[1,.2,.12,.3,.66,5.14,2.71,0,1,0,0,"FFF6DF",0],[1,.2,.12,.3,-.41,5.22,3.02,0,.866,0,-.5,"FFF6DF",0]],chanukiatron:[[0,1.2,2,1.3,-1.2,1.7,0,0,0,0,1,"3B4560",0,"LegL",-1.2,2.6,0],[0,1.7,.7,2.4,-1.2,.35,-.3,0,0,0,1,"FFCF3F",0,"LegL",-1.2,2.6,0],[0,1.2,2,1.3,1.2,1.7,0,0,0,0,1,"3B4560",0,"LegR",1.2,2.6,0],[0,1.7,.7,2.4,1.2,.35,-.3,0,0,0,1,"FFCF3F",0,"LegR",1.2,2.6,0],[0,4.4,3.2,2.6,0,4.2,0,0,0,0,1,"3B4560",0],[0,4.7,.35,2.8,0,5.8,0,0,0,0,1,"FFCF3F",0],[0,4.7,.35,2.8,0,2.7,0,0,0,0,1,"FFCF3F",0],[2,.5,1.7,1.7,0,4.3,-1.3,.5,-.5,.5,.5,"0D1322",0],[1,.75,1,.5,0,4.2,-1.5,0,0,0,1,"A8E05A",1],[0,.35,.35,.3,0,4.85,-1.5,0,0,0,1,"A8E05A",1],[0,3,2.1,2.3,0,7.1,0,0,0,0,1,"4C5878",0],[0,2.6,.95,.2,0,7.25,-1.15,0,0,0,1,"0D1322",0],[1,.65,.65,.25,-.6,7.25,-1.25,0,0,0,1,"5FF0FF",1],[1,.65,.65,.25,.6,7.25,-1.25,0,0,0,1,"5FF0FF",1],[0,.3,.3,.15,-.84,6.35,-1.15,0,0,0,1,"FFCF3F",0],[0,.3,.3,.15,-.42,6.35,-1.15,0,0,0,1,"FFCF3F",0],[0,.3,.3,.15,0,6.35,-1.15,0,0,0,1,"FFCF3F",0],[0,.3,.3,.15,.42,6.35,-1.15,0,0,0,1,"FFCF3F",0],[0,.3,.3,.15,.84,6.35,-1.15,0,0,0,1,"FFCF3F",0],[2,2.2,.45,.45,0,9.1,0,0,0,.707,.707,"FFCF3F",0],[2,.47,.34,.34,-.23,8.33,0,-.048,-.706,.706,.048,"FFCF3F",0],[1,.34,.34,.34,-.42,8.36,0,0,0,0,1,"FFCF3F",0],[2,.45,.34,.34,-.58,8.51,0,-.254,-.66,.66,.254,"FFCF3F",0],[1,.34,.34,.34,-.71,8.63,0,0,0,0,1,"FFCF3F",0],[2,.57,.34,.34,-.81,8.89,0,-.404,-.58,.58,.404,"FFCF3F",0],[1,.34,.34,.34,-.89,9.11,0,0,0,0,1,"FFCF3F",0],[2,.78,.34,.34,-.92,9.49,0,-.478,-.521,.521,.478,"FFCF3F",0],[1,.34,.34,.34,-.95,9.8,0,0,0,0,1,"FFCF3F",0],[2,.3,.65,.65,-.95,9.9,0,0,0,.707,.707,"FFCF3F",0],[1,.5,.96,.5,-.95,10.56,0,0,0,0,1,"FF9A1F",1,"Flame",-.95,10.56,0],[1,.26,.54,.55,-.95,10.46,0,0,0,0,1,"FFF3B0",1,"Flame",-.95,10.46,0],[2,.47,.34,.34,.23,8.33,0,.706,.048,.048,.706,"FFCF3F",0],[1,.34,.34,.34,.42,8.36,0,0,0,0,1,"FFCF3F",0],[2,.45,.34,.34,.58,8.51,0,.66,.254,.254,.66,"FFCF3F",0],[1,.34,.34,.34,.71,8.63,0,0,0,0,1,"FFCF3F",0],[2,.57,.34,.34,.81,8.89,0,.58,.404,.404,.58,"FFCF3F",0],[1,.34,.34,.34,.89,9.11,0,0,0,0,1,"FFCF3F",0],[2,.78,.34,.34,.92,9.49,0,-.521,-.478,.478,.521,"FFCF3F",0],[1,.34,.34,.34,.95,9.8,0,0,0,0,1,"FFCF3F",0],[2,.3,.65,.65,.95,9.9,0,0,0,.707,.707,"FFCF3F",0],[1,.5,.96,.5,.95,10.56,0,0,0,0,1,"FF9A1F",1,"Flame",.95,10.56,0],[1,.26,.54,.55,.95,10.46,0,0,0,0,1,"FFF3B0",1,"Flame",.95,10.46,0],[2,.93,.34,.34,-.47,8.33,0,-.024,-.707,.707,.024,"FFCF3F",0],[1,.34,.34,.34,-.83,8.36,0,0,0,0,1,"FFCF3F",0],[2,.73,.34,.34,-1.16,8.51,0,-.149,-.691,.691,.149,"FFCF3F",0],[1,.34,.34,.34,-1.43,8.63,0,0,0,0,1,"FFCF3F",0],[2,.67,.34,.34,-1.62,8.89,0,-.318,-.631,.631,.318,"FFCF3F",0],[1,.34,.34,.34,-1.78,9.11,0,0,0,0,1,"FFCF3F",0],[2,.79,.34,.34,-1.85,9.49,0,-.456,-.541,.541,.456,"FFCF3F",0],[1,.34,.34,.34,-1.9,9.8,0,0,0,0,1,"FFCF3F",0],[2,.3,.65,.65,-1.9,9.9,0,0,0,.707,.707,"FFCF3F",0],[1,.5,.96,.5,-1.9,10.56,0,0,0,0,1,"FF9A1F",1,"Flame",-1.9,10.56,0],[1,.26,.54,.55,-1.9,10.46,0,0,0,0,1,"FFF3B0",1,"Flame",-1.9,10.46,0],[2,.93,.34,.34,.47,8.33,0,.707,.024,.024,.707,"FFCF3F",0],[1,.34,.34,.34,.83,8.36,0,0,0,0,1,"FFCF3F",0],[2,.73,.34,.34,1.16,8.51,0,.691,.149,.149,.691,"FFCF3F",0],[1,.34,.34,.34,1.43,8.63,0,0,0,0,1,"FFCF3F",0],[2,.67,.34,.34,1.62,8.89,0,.631,.318,.318,.631,"FFCF3F",0],[1,.34,.34,.34,1.78,9.11,0,0,0,0,1,"FFCF3F",0],[2,.79,.34,.34,1.85,9.49,0,.541,.456,.456,.541,"FFCF3F",0],[1,.34,.34,.34,1.9,9.8,0,0,0,0,1,"FFCF3F",0],[2,.3,.65,.65,1.9,9.9,0,0,0,.707,.707,"FFCF3F",0],[1,.5,.96,.5,1.9,10.56,0,0,0,0,1,"FF9A1F",1,"Flame",1.9,10.56,0],[1,.26,.54,.55,1.9,10.46,0,0,0,0,1,"FFF3B0",1,"Flame",1.9,10.46,0],[2,1.4,.34,.34,-.7,8.33,0,-.016,-.707,.707,.016,"FFCF3F",0],[1,.34,.34,.34,-1.25,8.36,0,0,0,0,1,"FFCF3F",0],[2,1.04,.34,.34,-1.75,8.51,0,-.103,-.7,.7,.103,"FFCF3F",0],[1,.34,.34,.34,-2.14,8.63,0,0,0,0,1,"FFCF3F",0],[2,.81,.34,.34,-2.44,8.89,0,-.253,-.66,.66,.253,"FFCF3F",0],[1,.34,.34,.34,-2.67,9.11,0,0,0,0,1,"FFCF3F",0],[2,.8,.34,.34,-2.77,9.49,0,-.433,-.559,.559,.433,"FFCF3F",0],[1,.34,.34,.34,-2.85,9.8,0,0,0,0,1,"FFCF3F",0],[2,.3,.65,.65,-2.85,9.9,0,0,0,.707,.707,"FFCF3F",0],[1,.5,.96,.5,-2.85,10.56,0,0,0,0,1,"FF9A1F",1,"Flame",-2.85,10.56,0],[1,.26,.54,.55,-2.85,10.46,0,0,0,0,1,"FFF3B0",1,"Flame",-2.85,10.46,0],[2,1.4,.34,.34,.7,8.33,0,.707,.016,.016,.707,"FFCF3F",0],[1,.34,.34,.34,1.25,8.36,0,0,0,0,1,"FFCF3F",0],[2,1.04,.34,.34,1.75,8.51,0,.7,.103,.103,.7,"FFCF3F",0],[1,.34,.34,.34,2.14,8.63,0,0,0,0,1,"FFCF3F",0],[2,.81,.34,.34,2.44,8.89,0,.66,.253,.253,.66,"FFCF3F",0],[1,.34,.34,.34,2.67,9.11,0,0,0,0,1,"FFCF3F",0],[2,.8,.34,.34,2.77,9.49,0,.559,.433,.433,.559,"FFCF3F",0],[1,.34,.34,.34,2.85,9.8,0,0,0,0,1,"FFCF3F",0],[2,.3,.65,.65,2.85,9.9,0,0,0,.707,.707,"FFCF3F",0],[1,.5,.96,.5,2.85,10.56,0,0,0,0,1,"FF9A1F",1,"Flame",2.85,10.56,0],[1,.26,.54,.55,2.85,10.46,0,0,0,0,1,"FFF3B0",1,"Flame",2.85,10.46,0],[2,1.86,.34,.34,-.93,8.33,0,-.012,-.707,.707,.012,"FFCF3F",0],[1,.34,.34,.34,-1.66,8.36,0,0,0,0,1,"FFCF3F",0],[2,1.36,.34,.34,-2.33,8.51,0,-.079,-.703,.703,.079,"FFCF3F",0],[1,.34,.34,.34,-2.85,8.63,0,0,0,0,1,"FFCF3F",0],[2,.96,.34,.34,-3.25,8.89,0,-.207,-.676,.676,.207,"FFCF3F",0],[1,.34,.34,.34,-3.56,9.11,0,0,0,0,1,"FFCF3F",0],[2,.82,.34,.34,-3.7,9.49,0,-.411,-.575,.575,.411,"FFCF3F",0],[1,.34,.34,.34,-3.8,9.8,0,0,0,0,1,"FFCF3F",0],[2,.3,.65,.65,-3.8,9.9,0,0,0,.707,.707,"FFCF3F",0],[1,.5,.96,.5,-3.8,10.56,0,0,0,0,1,"FF9A1F",1,"Flame",-3.8,10.56,0],[1,.26,.54,.55,-3.8,10.46,0,0,0,0,1,"FFF3B0",1,"Flame",-3.8,10.46,0],[2,1.86,.34,.34,.93,8.33,0,.707,.012,.012,.707,"FFCF3F",0],[1,.34,.34,.34,1.66,8.36,0,0,0,0,1,"FFCF3F",0],[2,1.36,.34,.34,2.33,8.51,0,.703,.079,.079,.703,"FFCF3F",0],[1,.34,.34,.34,2.85,8.63,0,0,0,0,1,"FFCF3F",0],[2,.96,.34,.34,3.25,8.89,0,.676,.207,.207,.676,"FFCF3F",0],[1,.34,.34,.34,3.56,9.11,0,0,0,0,1,"FFCF3F",0],[2,.82,.34,.34,3.7,9.49,0,.575,.411,.411,.575,"FFCF3F",0],[1,.34,.34,.34,3.8,9.8,0,0,0,0,1,"FFCF3F",0],[2,.3,.65,.65,3.8,9.9,0,0,0,.707,.707,"FFCF3F",0],[1,.5,.96,.5,3.8,10.56,0,0,0,0,1,"FF9A1F",1,"Flame",3.8,10.56,0],[1,.26,.54,.55,3.8,10.46,0,0,0,0,1,"FFF3B0",1,"Flame",3.8,10.46,0],[2,.3,.7,.7,0,10.3,0,0,0,.707,.707,"FFCF3F",0],[1,.71,1.36,.71,0,11.11,0,0,0,0,1,"FF9A1F",1,"Flame",0,11.11,0],[1,.37,.76,.78,0,10.97,0,0,0,0,1,"FFF3B0",1,"Flame",0,10.97,0],[1,1.5,1.5,1.5,-2.7,5.2,0,0,0,0,1,"FFCF3F",0,"ArmL",-2.4,5.2,0],[2,2,.7,.7,-3.2,4,-.2,0,0,.629,.777,"3B4560",0,"ArmL",-2.4,5.2,0],[0,1.2,1.1,1.3,-3.4,2.7,-.3,0,0,0,1,"FFCF3F",0,"ArmL",-2.4,5.2,0],[1,1.5,1.5,1.5,2.7,5.2,0,0,0,0,1,"FFCF3F",0,"ArmR",2.4,5.2,0],[2,2,.7,.7,3.2,4,-.2,0,0,.777,.629,"3B4560",0,"ArmR",2.4,5.2,0],[0,1.2,1.1,1.3,3.4,2.7,-.3,0,0,0,1,"FFCF3F",0,"ArmR",2.4,5.2,0]],chickenino:[[2,1.4,.35,.35,-.7,1,0,0,0,.707,.707,"F5A623",0,"LegL",-.7,1.7,0],[1,.6,.8,.91,-.7,.42,-.14,0,0,0,1,"F5A623",0,"LegL",-.7,1.7,0],[0,.52,.22,.84,-.7,.12,-.14,0,0,0,1,"FFFFFF",0,"LegL",-.7,1.7,0],[2,1.4,.35,.35,.7,1,0,0,0,.707,.707,"F5A623",0,"LegR",.7,1.7,0],[1,.6,.8,.91,.7,.42,-.14,0,0,0,1,"F5A623",0,"LegR",.7,1.7,0],[0,.52,.22,.84,.7,.12,-.14,0,0,0,1,"FFFFFF",0,"LegR",.7,1.7,0],[2,2.8,4.2,4.2,0,3.1,0,0,0,.707,.707,"C9D2DC",0],[2,.35,4.5,4.5,0,4.5,0,0,0,.707,.707,"AAB5C1",0],[2,.2,4,4,0,4.65,0,0,0,.707,.707,"F3B83C",0],[1,.3,.67,.3,-2.05,4.15,0,0,0,.383,.924,"8A95A1",0],[1,.3,.67,.3,-2.4,4.3,0,0,0,.707,.707,"8A95A1",0],[1,.3,.67,.3,-2.75,4.15,0,0,0,.924,.383,"8A95A1",0],[1,.3,.67,.3,-2.9,3.8,0,0,0,1,0,"8A95A1",0],[1,.3,.67,.3,-2.75,3.45,0,0,0,.924,-.383,"8A95A1",0],[1,.3,.67,.3,-2.4,3.3,0,0,0,-.707,.707,"8A95A1",0],[1,.3,.67,.3,-2.05,3.45,0,0,0,-.383,.924,"8A95A1",0],[1,.3,.67,.3,-1.9,3.8,0,0,0,0,1,"8A95A1",0],[1,.3,.67,.3,2.75,4.15,0,0,0,.383,.924,"8A95A1",0],[1,.3,.67,.3,2.4,4.3,0,0,0,.707,.707,"8A95A1",0],[1,.3,.67,.3,2.05,4.15,0,0,0,.924,.383,"8A95A1",0],[1,.3,.67,.3,1.9,3.8,0,0,0,1,0,"8A95A1",0],[1,.3,.67,.3,2.05,3.45,0,0,0,.924,-.383,"8A95A1",0],[1,.3,.67,.3,2.4,3.3,0,0,0,-.707,.707,"8A95A1",0],[1,.3,.67,.3,2.75,3.45,0,0,0,-.383,.924,"8A95A1",0],[1,.3,.67,.3,2.9,3.8,0,0,0,0,1,"8A95A1",0],[1,2.7,3.2,2.7,0,5.8,0,0,0,0,1,"FFFFFF",0],[1,1.9,1.9,1.9,0,7.3,-.3,0,0,0,1,"FFFFFF",0],[1,.45,.9,.7,0,8.2,-.8,0,0,0,1,"E2353F",0],[1,.45,.9,.7,0,8.35,-.3,0,0,0,1,"E2353F",0],[1,.45,.9,.7,0,8.2,.2,0,0,0,1,"E2353F",0],[1,.6,.45,.9,0,7.1,-1.4,0,0,0,1,"F5A623",0],[1,.35,.7,.3,0,6.6,-1.2,0,0,0,1,"E2353F",0],[1,.65,.75,.39,-.48,7.6,-1.08,0,0,0,1,"FFFFFF",0],[1,.34,.39,.2,-.43,7.57,-1.22,0,0,0,1,"1D1A26",0],[1,.11,.11,.08,-.36,7.68,-1.3,0,0,0,1,"FFFFFF",1],[1,.65,.75,.39,.48,7.6,-1.08,0,0,0,1,"FFFFFF",0],[1,.34,.39,.2,.43,7.57,-1.22,0,0,0,1,"1D1A26",0],[1,.11,.11,.08,.49,7.68,-1.3,0,0,0,1,"FFFFFF",1],[1,.7,2,1.6,-1.6,5.5,0,0,0,-.174,.985,"F0F0F0",0,"ArmL",-1.2,6,0],[1,.7,2,1.6,1.6,5.5,0,0,0,.174,.985,"F0F0F0",0,"ArmR",1.2,6,0],[2,.3,.8,.8,-1.4,4.75,-.9,0,0,.707,.707,"FF8A2B",0],[2,.3,.8,.8,1.2,4.75,-1.2,0,0,.707,.707,"FF8A2B",0],[2,.12,1.1,1.1,.9,8.1,-.6,.218,-.139,.519,.815,"E8F4FF",0]],chimpanzini:[[2,1.5,.65,.65,-.8,1.05,0,0,0,.707,.707,"5B3A24",0,"LegL",-.8,1.8,0],[1,1.1,.8,1.69,-.8,.42,-.26,0,0,0,1,"2D62CF",0,"LegL",-.8,1.8,0],[0,.98,.22,1.56,-.8,.12,-.26,0,0,0,1,"FFFFFF",0,"LegL",-.8,1.8,0],[2,1.5,.65,.65,.8,1.05,0,0,0,.707,.707,"5B3A24",0,"LegR",.8,1.8,0],[1,1.1,.8,1.69,.8,.42,-.26,0,0,0,1,"2D62CF",0,"LegR",.8,1.8,0],[0,.98,.22,1.56,.8,.12,-.26,0,0,0,1,"FFFFFF",0,"LegR",.8,1.8,0],[1,3,3.4,2.5,0,3.1,0,0,0,0,1,"6B452B",0],[1,2,2.4,1,0,2.9,-.95,0,0,0,1,"E3B98C",0],[1,3.2,2.9,2.8,0,5.8,0,0,0,0,1,"6B452B",0],[1,2.5,1.5,1,0,5.25,-1.1,0,0,0,1,"E3B98C",0],[1,2.3,1.2,.9,0,6.1,-1.05,0,0,0,1,"E3B98C",0],[1,1.1,1.2,.5,-1.8,5.9,0,0,0,0,1,"6B452B",0],[1,.7,.8,.4,-1.85,5.9,-.15,0,0,0,1,"E3B98C",0],[1,1.1,1.2,.5,1.8,5.9,0,0,0,0,1,"6B452B",0],[1,.7,.8,.4,1.85,5.9,-.15,0,0,0,1,"E3B98C",0],[1,.85,.98,.51,-.52,6.15,-1.38,0,0,0,1,"FFFFFF",0],[1,.44,.51,.26,-.47,6.12,-1.57,0,0,0,1,"1D1A26",0],[1,.14,.14,.1,-.39,6.26,-1.67,0,0,0,1,"FFFFFF",1],[1,.85,.98,.51,.52,6.15,-1.38,0,0,0,1,"FFFFFF",0],[1,.44,.51,.26,.47,6.12,-1.57,0,0,0,1,"1D1A26",0],[1,.14,.14,.1,.56,6.26,-1.67,0,0,0,1,"FFFFFF",1],[1,.39,.14,.14,-.65,5.26,-1.62,0,0,-.326,.946,"3A1720",0],[1,.39,.14,.14,-.32,5.07,-1.62,0,0,-.165,.986,"3A1720",0],[1,.39,.14,.14,0,5,-1.62,0,0,0,1,"3A1720",0],[1,.39,.14,.14,.32,5.07,-1.62,0,0,.165,.986,"3A1720",0],[1,.39,.14,.14,.65,5.26,-1.62,0,0,.326,.946,"3A1720",0],[2,.35,2.4,2.4,0,7.2,0,0,0,.707,.707,"FFD23F",0],[2,.67,.28,.28,-.57,8.07,0,.539,-.458,-.458,.539,"FFE15C",0],[1,.28,.28,.28,-.52,7.81,0,0,0,0,1,"FFE15C",0],[2,.47,.29,.29,-.41,7.61,0,.611,-.357,-.357,.611,"FFE15C",0],[1,.29,.29,.29,-.32,7.44,0,0,0,0,1,"FFE15C",0],[2,.39,.3,.3,-.14,7.36,0,.691,-.15,-.15,.691,"FFE15C",0],[1,.3,.3,.3,0,7.3,0,0,0,0,1,"FFE15C",0],[2,.67,.28,.28,.57,8.07,0,.458,-.539,.539,-.458,"FFE15C",0],[1,.28,.28,.28,.52,7.81,0,0,0,0,1,"FFE15C",0],[2,.47,.29,.29,.41,7.61,0,.357,-.611,.611,-.357,"FFE15C",0],[1,.29,.29,.29,.32,7.44,0,0,0,0,1,"FFE15C",0],[2,.39,.3,.3,.14,7.36,0,.15,-.691,.691,-.15,"FFE15C",0],[1,.3,.3,.3,0,7.3,0,0,0,0,1,"FFE15C",0],[2,.69,.28,.28,-1.13,8.07,0,.573,-.415,-.415,.573,"FFE15C",0],[1,.28,.28,.28,-1.05,7.81,0,0,0,0,1,"FFE15C",0],[2,.62,.29,.29,-.82,7.61,0,.661,-.251,-.251,.661,"FFE15C",0],[1,.29,.29,.29,-.63,7.44,0,0,0,0,1,"FFE15C",0],[2,.73,.3,.3,-.28,7.36,0,.703,-.079,-.079,.703,"FFE15C",0],[1,.3,.3,.3,0,7.3,0,0,0,0,1,"FFE15C",0],[2,.69,.28,.28,1.13,8.07,0,.415,-.573,.573,-.415,"FFE15C",0],[1,.28,.28,.28,1.05,7.81,0,0,0,0,1,"FFE15C",0],[2,.62,.29,.29,.82,7.61,0,.251,-.661,.661,-.251,"FFE15C",0],[1,.29,.29,.29,.63,7.44,0,0,0,0,1,"FFE15C",0],[2,.73,.3,.3,.28,7.36,0,.079,-.703,.703,-.079,"FFE15C",0],[1,.3,.3,.3,0,7.3,0,0,0,0,1,"FFE15C",0],[2,.73,.28,.28,-1.7,8.07,0,.6,-.374,-.374,.6,"FFE15C",0],[1,.28,.28,.28,-1.57,7.81,0,0,0,0,1,"FFE15C",0],[2,.81,.29,.29,-1.22,7.61,0,.682,-.187,-.187,.682,"FFE15C",0],[1,.29,.29,.29,-.95,7.44,0,0,0,0,1,"FFE15C",0],[2,1.08,.3,.3,-.42,7.36,0,.705,-.053,-.053,.705,"FFE15C",0],[1,.3,.3,.3,0,7.3,0,0,0,0,1,"FFE15C",0],[2,.73,.28,.28,1.7,8.07,0,.374,-.6,.6,-.374,"FFE15C",0],[1,.28,.28,.28,1.57,7.81,0,0,0,0,1,"FFE15C",0],[2,.81,.29,.29,1.22,7.61,0,.187,-.682,.682,-.187,"FFE15C",0],[1,.29,.29,.29,.95,7.44,0,0,0,0,1,"FFE15C",0],[2,1.08,.3,.3,.42,7.36,0,.053,-.705,.705,-.053,"FFE15C",0],[1,.3,.3,.3,0,7.3,0,0,0,0,1,"FFE15C",0],[2,.79,.28,.28,-2.26,8.07,0,.622,-.336,-.336,.622,"FFE15C",0],[1,.28,.28,.28,-2.09,7.81,0,0,0,0,1,"FFE15C",0],[2,1.01,.29,.29,-1.63,7.61,0,.692,-.147,-.147,.692,"FFE15C",0],[1,.29,.29,.29,-1.27,7.44,0,0,0,0,1,"FFE15C",0],[2,1.43,.3,.3,-.56,7.36,0,.706,-.04,-.04,.706,"FFE15C",0],[1,.3,.3,.3,0,7.3,0,0,0,0,1,"FFE15C",0],[2,.79,.28,.28,2.26,8.07,0,.336,-.622,.622,-.336,"FFE15C",0],[1,.28,.28,.28,2.09,7.81,0,0,0,0,1,"FFE15C",0],[2,1.01,.29,.29,1.63,7.61,0,.147,-.692,.692,-.147,"FFE15C",0],[1,.29,.29,.29,1.27,7.44,0,0,0,0,1,"FFE15C",0],[2,1.43,.3,.3,.56,7.36,0,.04,-.706,.706,-.04,"FFE15C",0],[1,.3,.3,.3,0,7.3,0,0,0,0,1,"FFE15C",0],[2,1.9,.3,.3,0,8.2,0,0,0,.707,.707,"FFE15C",0],[1,.32,.6,.32,-2.48,8.73,0,0,0,0,1,"FF9A1F",1,"Flame",-2.48,8.73,0],[1,.16,.34,.35,-2.48,8.66,0,0,0,0,1,"FFF3B0",1,"Flame",-2.48,8.66,0],[1,.32,.6,.32,-1.86,8.73,0,0,0,0,1,"FF9A1F",1,"Flame",-1.86,8.73,0],[1,.16,.34,.35,-1.86,8.66,0,0,0,0,1,"FFF3B0",1,"Flame",-1.86,8.66,0],[1,.32,.6,.32,-1.24,8.73,0,0,0,0,1,"FF9A1F",1,"Flame",-1.24,8.73,0],[1,.16,.34,.35,-1.24,8.66,0,0,0,0,1,"FFF3B0",1,"Flame",-1.24,8.66,0],[1,.32,.6,.32,-.62,8.73,0,0,0,0,1,"FF9A1F",1,"Flame",-.62,8.73,0],[1,.16,.34,.35,-.62,8.66,0,0,0,0,1,"FFF3B0",1,"Flame",-.62,8.66,0],[1,.32,.6,.32,0,9.43,0,0,0,0,1,"FF9A1F",1,"Flame",0,9.43,0],[1,.16,.34,.35,0,9.37,0,0,0,0,1,"FFF3B0",1,"Flame",0,9.37,0],[1,.32,.6,.32,.62,8.73,0,0,0,0,1,"FF9A1F",1,"Flame",.62,8.73,0],[1,.16,.34,.35,.62,8.66,0,0,0,0,1,"FFF3B0",1,"Flame",.62,8.66,0],[1,.32,.6,.32,1.24,8.73,0,0,0,0,1,"FF9A1F",1,"Flame",1.24,8.73,0],[1,.16,.34,.35,1.24,8.66,0,0,0,0,1,"FFF3B0",1,"Flame",1.24,8.66,0],[1,.32,.6,.32,1.86,8.73,0,0,0,0,1,"FF9A1F",1,"Flame",1.86,8.73,0],[1,.16,.34,.35,1.86,8.66,0,0,0,0,1,"FFF3B0",1,"Flame",1.86,8.66,0],[1,.32,.6,.32,2.48,8.73,0,0,0,0,1,"FF9A1F",1,"Flame",2.48,8.73,0],[1,.16,.34,.35,2.48,8.66,0,0,0,0,1,"FFF3B0",1,"Flame",2.48,8.66,0],[2,1.7,.6,.6,-1.85,3.15,-.2,-.195,.493,-.68,.506,"5B3A24",0,"ArmL",-1.5,3.9,0],[1,.93,.93,.93,-2.2,2.4,-.4,0,0,0,1,"E3B98C",0,"ArmL",-1.5,3.9,0],[2,1.7,.6,.6,1.85,3.15,-.2,.493,-.195,-.506,.68,"5B3A24",0,"ArmR",1.5,3.9,0],[1,.93,.93,.93,2.2,2.4,-.4,0,0,0,1,"E3B98C",0,"ArmR",1.5,3.9,0]],dreidelino:[[2,1.3,.42,.42,-.65,.95,0,0,0,.707,.707,"2D5FC4",0,"LegL",-.65,1.6,0],[1,.71,.8,1.09,-.65,.42,-.17,0,0,0,1,"FFFFFF",0,"LegL",-.65,1.6,0],[0,.63,.22,1.01,-.65,.12,-.17,0,0,0,1,"FFFFFF",0,"LegL",-.65,1.6,0],[2,1.3,.42,.42,.65,.95,0,0,0,.707,.707,"2D5FC4",0,"LegR",.65,1.6,0],[1,.71,.8,1.09,.65,.42,-.17,0,0,0,1,"FFFFFF",0,"LegR",.65,1.6,0],[0,.63,.22,1.01,.65,.12,-.17,0,0,0,1,"FFFFFF",0,"LegR",.65,1.6,0],[2,.5,1,1,0,1.75,0,0,0,.707,.707,"2450AB",0,"Spin",0,3.6,0],[2,.5,2,2,0,2.15,0,0,0,.707,.707,"2959BD",0,"Spin",0,3.6,0],[2,.5,3,3,0,2.6,0,0,0,.707,.707,"2D62CF",0,"Spin",0,3.6,0],[2,1.7,.6,.6,0,7,0,0,0,.707,.707,"FFD23F",0,"Spin",0,3.6,0],[1,.95,.95,.95,0,7.9,0,0,0,0,1,"FFD23F",0,"Spin",0,3.6,0],[0,3.4,3.3,3.4,0,4.5,0,0,0,0,1,"3570E8",0],[0,3.5,.3,3.5,0,6.05,0,0,0,0,1,"FFD23F",0],[0,3.5,.3,3.5,0,2.95,0,0,0,0,1,"FFD23F",0],[0,.1,.3,1.8,-1.74,3.7,0,0,0,0,1,"FFFFFF",0],[0,.1,1.5,.3,-1.74,4.45,-.75,0,0,0,1,"FFFFFF",0],[0,.1,1.5,.3,-1.74,4.45,0,0,0,0,1,"FFFFFF",0],[0,.1,1.5,.3,-1.74,4.45,.75,0,0,0,1,"FFFFFF",0],[0,.1,.3,1.8,1.74,3.7,0,0,0,0,1,"FFFFFF",0],[0,.1,1.5,.3,1.74,4.45,-.75,0,0,0,1,"FFFFFF",0],[0,.1,1.5,.3,1.74,4.45,0,0,0,0,1,"FFFFFF",0],[0,.1,1.5,.3,1.74,4.45,.75,0,0,0,1,"FFFFFF",0],[1,1.1,1.26,.66,-.75,5,-1.75,0,0,0,1,"FFFFFF",0],[1,.57,.66,.33,-.68,4.96,-1.99,0,0,0,1,"1D1A26",0],[1,.19,.19,.13,-.57,5.14,-2.12,0,0,0,1,"FFFFFF",1],[1,1.1,1.26,.66,.75,5,-1.75,0,0,0,1,"FFFFFF",0],[1,.57,.66,.33,.68,4.96,-1.99,0,0,0,1,"1D1A26",0],[1,.19,.19,.13,.79,5.14,-2.12,0,0,0,1,"FFFFFF",1],[1,.36,.13,.13,-.6,4.04,-1.74,0,0,-.326,.946,"FFFFFF",0],[1,.36,.13,.13,-.3,3.86,-1.74,0,0,-.165,.986,"FFFFFF",0],[1,.36,.13,.13,0,3.8,-1.74,0,0,0,1,"FFFFFF",0],[1,.36,.13,.13,.3,3.86,-1.74,0,0,.165,.986,"FFFFFF",0],[1,.36,.13,.13,.6,4.04,-1.74,0,0,.326,.946,"FFFFFF",0],[2,1.7,.36,.36,-2.15,3.75,-.2,-.195,.493,-.68,.506,"2D5FC4",0,"ArmL",-1.8,4.5,0],[1,.56,.56,.56,-2.5,3,-.4,0,0,0,1,"FFFFFF",0,"ArmL",-1.8,4.5,0],[2,1.7,.36,.36,2.15,3.75,-.2,.493,-.195,-.506,.68,"2D5FC4",0,"ArmR",1.8,4.5,0],[1,.56,.56,.56,2.5,3,-.4,0,0,0,1,"FFFFFF",0,"ArmR",1.8,4.5,0]],flamingini:[[2,3.1,.28,.28,-.5,1.85,0,0,0,.707,.707,"FF8FB3",0,"LegL",-.5,3.4,0],[1,.48,.8,.73,-.5,.42,-.11,0,0,0,1,"FF5C93",0,"LegL",-.5,3.4,0],[0,.42,.22,.67,-.5,.12,-.11,0,0,0,1,"FFFFFF",0,"LegL",-.5,3.4,0],[2,1.67,.28,.28,.55,2.7,-.45,.237,.162,-.666,.688,"FF8FB3",0,"LegR",.5,3.4,0],[2,1.52,.28,.28,.55,1.9,-.15,-.516,.547,-.483,-.448,"FF8FB3",0,"LegR",.5,3.4,0],[1,2.5,2.4,3.6,0,4.3,.2,0,0,0,1,"FF7FA9",0],[1,.6,1.7,2.7,-1.3,4.3,.4,0,0,0,1,"FF5C93",0,"ArmL",-1.1,4.7,0],[1,.6,1.7,2.7,1.3,4.3,.4,0,0,0,1,"FF5C93",0,"ArmR",1.1,4.7,0],[1,.6,.5,1.8,-.5,4.8,2.1,.215,-.127,-.028,.968,"FF9DBF",0],[1,.6,.5,1.8,0,4.8,2.1,.216,0,0,.976,"FF9DBF",0],[1,.6,.5,1.8,.5,4.8,2.1,.215,.127,.028,.968,"FF9DBF",0],[1,.62,.62,.62,-.16,4.9,-1.04,0,0,0,1,"3570E8",0],[1,.62,.62,.62,-.16,4.7,-1.56,0,0,0,1,"FFFAF0",0],[1,.62,.62,.62,.32,4.8,-1.3,0,0,0,1,"FF5C93",0],[1,.62,.62,.62,-.3,4.96,-1.41,0,0,0,1,"3570E8",0],[1,.62,.62,.62,.06,4.8,-1.81,0,0,0,1,"FFFAF0",0],[1,.62,.62,.62,.24,5,-1.32,0,0,0,1,"FF5C93",0],[1,.62,.62,.62,-.3,5.01,-1.81,0,0,0,1,"3570E8",0],[1,.62,.62,.62,.25,4.98,-1.89,0,0,0,1,"FFFAF0",0],[1,.62,.62,.62,.05,5.17,-1.4,0,0,0,1,"FF5C93",0],[1,.62,.62,.62,-.15,5.09,-2.12,0,0,0,1,"3570E8",0],[1,.62,.62,.62,.32,5.2,-1.85,0,0,0,1,"FFFAF0",0],[1,.62,.62,.62,-.17,5.3,-1.61,0,0,0,1,"FF5C93",0],[1,.62,.62,.62,.07,5.23,-2.29,0,0,0,1,"3570E8",0],[1,.62,.62,.62,.24,5.43,-1.8,0,0,0,1,"FFFAF0",0],[1,.62,.62,.62,-.3,5.39,-1.91,0,0,0,1,"FF5C93",0],[1,.62,.62,.62,.25,5.44,-2.3,0,0,0,1,"3570E8",0],[1,.62,.62,.62,.04,5.63,-1.82,0,0,0,1,"FFFAF0",0],[1,.62,.62,.62,-.3,5.46,-2.23,0,0,0,1,"FF5C93",0],[1,.62,.62,.62,.32,5.69,-2.19,0,0,0,1,"3570E8",0],[1,.62,.62,.62,-.17,5.78,-1.95,0,0,0,1,"FFFAF0",0],[1,.62,.62,.62,-.15,5.57,-2.47,0,0,0,1,"FF5C93",0],[1,.62,.62,.62,.23,5.94,-2.07,0,0,0,1,"3570E8",0],[1,.62,.62,.62,-.31,5.9,-2.18,0,0,0,1,"FFFAF0",0],[1,.62,.62,.62,.07,5.74,-2.56,0,0,0,1,"FF5C93",0],[1,.62,.62,.62,.04,6.17,-2.02,0,0,0,1,"3570E8",0],[1,.62,.62,.62,-.29,6,-2.43,0,0,0,1,"FFFAF0",0],[1,.62,.62,.62,.26,5.98,-2.49,0,0,0,1,"FF5C93",0],[1,.62,.62,.62,-.18,6.35,-2.08,0,0,0,1,"3570E8",0],[1,.62,.62,.62,-.14,6.14,-2.6,0,0,0,1,"FFFAF0",0],[1,.62,.62,.62,.32,6.26,-2.31,0,0,0,1,"FF5C93",0],[1,.62,.62,.62,-.31,6.49,-2.24,0,0,0,1,"3570E8",0],[1,.62,.62,.62,.08,6.34,-2.61,0,0,0,1,"FFFAF0",0],[1,.62,.62,.62,.23,6.54,-2.11,0,0,0,1,"FF5C93",0],[1,.62,.62,.62,-.29,6.63,-2.42,0,0,0,1,"3570E8",0],[1,.62,.62,.62,.26,6.61,-2.47,0,0,0,1,"FFFAF0",0],[1,.62,.62,.62,.03,6.8,-1.99,0,0,0,1,"FF5C93",0],[1,.62,.62,.62,-.13,6.8,-2.51,0,0,0,1,"3570E8",0],[1,.62,.62,.62,.32,6.92,-2.21,0,0,0,1,"FFFAF0",0],[1,.62,.62,.62,-.18,7.01,-1.99,0,0,0,1,"FF5C93",0],[1,.62,.62,.62,.09,7.03,-2.45,0,0,0,1,"3570E8",0],[1,.62,.62,.62,.22,7.23,-1.94,0,0,0,1,"FFFAF0",0],[1,.62,.62,.62,-.31,7.18,-2.09,0,0,0,1,"FF5C93",0],[1,.62,.62,.62,.27,7.33,-2.22,0,0,0,1,"3570E8",0],[1,.62,.62,.62,.02,7.52,-1.76,0,0,0,1,"FFFAF0",0],[1,.62,.62,.62,-.29,7.34,-2.19,0,0,0,1,"FF5C93",0],[1,.62,.62,.62,.32,7.67,-1.89,0,0,0,1,"3570E8",0],[1,.62,.62,.62,-.19,7.75,-1.69,0,0,0,1,"FFFAF0",0],[1,.62,.62,.62,-.13,7.54,-2.2,0,0,0,1,"FF5C93",0],[1,.62,.62,.62,.22,8.01,-1.56,0,0,0,1,"3570E8",0],[1,.62,.62,.62,-.31,7.95,-1.71,0,0,0,1,"FFFAF0",0],[1,.62,.62,.62,.09,7.81,-2.06,0,0,0,1,"FF5C93",0],[1,.62,.62,.62,.01,8.32,-1.3,0,0,0,1,"3570E8",0],[1,.62,.62,.62,-.28,8.14,-1.74,0,0,0,1,"FFFAF0",0],[1,.62,.62,.62,.27,8.14,-1.76,0,0,0,1,"FF5C93",0],[1,1.6,1.5,1.7,0,8.7,-1.8,0,0,0,1,"FF7FA9",0],[2,.7,.64,.64,0,8.57,-2.85,.477,.477,-.522,.522,"2D2433",0],[1,.64,.64,.64,0,8.54,-3.12,0,0,0,1,"2D2433",0],[2,.56,.52,.52,0,8.38,-3.35,.316,.316,-.632,.632,"2D2433",0],[1,.52,.52,.52,0,8.24,-3.52,0,0,0,1,"2D2433",0],[2,.64,.41,.41,0,7.94,-3.62,.111,.111,-.698,.698,"2D2433",0],[1,.41,.41,.41,0,7.7,-3.7,0,0,0,1,"2D2433",0],[1,.7,.8,.42,-.48,9,-2.45,0,0,0,1,"FFFFFF",0],[1,.36,.42,.21,-.43,8.97,-2.6,0,0,0,1,"1D1A26",0],[1,.12,.12,.08,-.36,9.09,-2.69,0,0,0,1,"FFFFFF",1],[1,.7,.8,.42,.48,9,-2.45,0,0,0,1,"FFFFFF",0],[1,.36,.42,.21,.43,8.97,-2.6,0,0,0,1,"1D1A26",0],[1,.12,.12,.08,.5,9.09,-2.69,0,0,0,1,"FFFFFF",1],[2,.5,.15,.15,0,9.55,-1.7,-.5,-.5,.5,.5,"3A3A3A",0],[1,.67,1.28,.67,0,10.38,-1.7,0,0,0,1,"FF9A1F",1,"Flame",0,10.38,-1.7],[1,.35,.72,.74,0,10.25,-1.7,0,0,0,1,"FFF3B0",1,"Flame",0,10.25,-1.7],[0,1.1,1.1,1.1,0,6.1,.4,0,0,0,1,"C9D2DC",0],[0,.7,.7,.7,0,7,.4,0,0,0,1,"C9D2DC",0],[1,.4,.6,.4,0,7.6,.4,0,0,0,1,"FFD23F",0]],gefiltini:[[2,1.3,.45,.45,-.65,.95,0,0,0,.707,.707,"B9C3C9",0,"LegL",-.65,1.6,0],[1,.76,.8,1.17,-.65,.42,-.18,0,0,0,1,"2FA39B",0,"LegL",-.65,1.6,0],[0,.68,.22,1.08,-.65,.12,-.18,0,0,0,1,"FFFFFF",0,"LegL",-.65,1.6,0],[2,1.3,.45,.45,.65,.95,0,0,0,.707,.707,"B9C3C9",0,"LegR",.65,1.6,0],[1,.76,.8,1.17,.65,.42,-.18,0,0,0,1,"2FA39B",0,"LegR",.65,1.6,0],[0,.68,.22,1.08,.65,.12,-.18,0,0,0,1,"FFFFFF",0,"LegR",.65,1.6,0],[1,3.4,4.4,3,0,3.6,0,0,0,0,1,"CFD6D2",0],[1,2.6,3.2,2.2,0,3.3,-.55,0,0,0,1,"EEF0E6",0],[1,.4,2.2,1.3,0,3.6,2.2,-.301,0,0,.954,"8FA3AB",0,"Tail",0,3,1.4],[1,.4,2.2,1.3,0,2.3,2.2,.301,0,0,.954,"8FA3AB",0,"Tail",0,3,1.4],[1,1.6,.4,1,-2.3,3.4,0,0,0,.301,.954,"8FA3AB",0,"ArmL",-1.6,3.8,0],[1,1.6,.4,1,2.3,3.4,0,0,0,-.301,.954,"8FA3AB",0,"ArmR",1.6,3.8,0],[2,.45,2.2,2.2,0,5.9,0,0,0,.707,.707,"FF8A2B",0],[2,.5,1,1,0,5.95,0,0,0,.707,.707,"FFA552",0],[2,1.03,.18,.18,-.25,6.55,0,-.359,-.609,.609,.359,"4FAE4B",0],[2,.9,.18,.18,0,6.55,0,-.5,-.5,.5,.5,"4FAE4B",0],[2,1.03,.18,.18,.25,6.55,0,.609,.359,.359,.609,"4FAE4B",0],[1,1.1,1.26,.66,-.75,4.5,-1.35,0,0,0,1,"FFFFFF",0],[1,.57,.66,.33,-.68,4.46,-1.59,0,0,0,1,"1D1A26",0],[1,.19,.19,.13,-.57,4.64,-1.72,0,0,0,1,"FFFFFF",1],[1,1.1,1.26,.66,.75,4.5,-1.35,0,0,0,1,"FFFFFF",0],[1,.57,.66,.33,.68,4.46,-1.59,0,0,0,1,"1D1A26",0],[1,.19,.19,.13,.79,4.64,-1.72,0,0,0,1,"FFFFFF",1],[1,1.1,.6,.6,0,3.5,-1.6,0,0,0,1,"F2A6A0",0],[1,.8,.22,.4,0,3.5,-1.8,0,0,0,1,"8A3B45",0]],giraffini:[[2,2.8,.5,.5,-.75,1.4,-1.2,0,0,.707,.707,"F0CF5A",0,"LegL",-.75,2.8,-1.2],[2,.45,.56,.56,-.75,.23,-1.2,0,0,.707,.707,"5A4A1C",0,"LegL",-.75,2.8,-1.2],[2,2.8,.5,.5,.75,1.4,-1.2,0,0,.707,.707,"F0CF5A",0,"LegR",.75,2.8,-1.2],[2,.45,.56,.56,.75,.23,-1.2,0,0,.707,.707,"5A4A1C",0,"LegR",.75,2.8,-1.2],[2,2.8,.5,.5,-.75,1.4,1.2,0,0,.707,.707,"F0CF5A",0,"LegR",-.75,2.8,1.2],[2,.45,.56,.56,-.75,.23,1.2,0,0,.707,.707,"5A4A1C",0,"LegR",-.75,2.8,1.2],[2,2.8,.5,.5,.75,1.4,1.2,0,0,.707,.707,"F0CF5A",0,"LegL",.75,2.8,1.2],[2,.45,.56,.56,.75,.23,1.2,0,0,.707,.707,"5A4A1C",0,"LegL",.75,2.8,1.2],[1,2.2,2.1,3.8,0,3.4,0,0,0,0,1,"F5D85F",0],[2,1,.98,.98,0,4.29,-1.37,-.534,-.464,.534,.464,"F5D85F",0],[1,.98,.98,.98,0,4.68,-1.42,0,0,0,1,"F5D85F",0],[2,1,.94,.94,0,5.17,-1.5,.705,.705,-.053,.053,"F5D85F",0],[1,.94,.94,.94,0,5.56,-1.56,0,0,0,1,"F5D85F",0],[2,1,.9,.9,0,6.05,-1.63,.705,.705,-.056,.056,"F5D85F",0],[1,.9,.9,.9,0,6.44,-1.7,0,0,0,1,"F5D85F",0],[2,1,.86,.86,0,6.93,-1.78,.705,.705,-.059,.059,"F5D85F",0],[1,.86,.86,.86,0,7.32,-1.84,0,0,0,1,"F5D85F",0],[2,1,.82,.82,0,7.81,-1.93,.704,.704,-.062,.062,"F5D85F",0],[1,.82,.82,.82,0,8.2,-2,0,0,0,1,"F5D85F",0],[1,.5,.5,.35,.05,4.85,-1.89,0,0,0,1,"8BBF3F",0],[1,.5,.5,.35,-.1,5.3,-1.93,0,0,0,1,"8BBF3F",0],[1,.5,.5,.35,.14,5.75,-1.97,0,0,0,1,"8BBF3F",0],[1,.5,.5,.35,-.19,6.2,-2.01,0,0,0,1,"8BBF3F",0],[1,.5,.5,.35,.23,6.65,-2.05,0,0,0,1,"8BBF3F",0],[1,.5,.5,.35,-.26,7.1,-2.09,0,0,0,1,"8BBF3F",0],[1,.5,.5,.35,.29,7.55,-2.13,0,0,0,1,"8BBF3F",0],[1,.5,.5,.35,-.32,8,-2.17,0,0,0,1,"8BBF3F",0],[1,.3,.8,.8,-.98,3.85,-1,0,0,0,1,"8BBF3F",0],[1,.3,.8,.8,.98,3.02,-.6,0,0,0,1,"8BBF3F",0],[1,.3,.8,.8,-.98,3.26,-.2,0,0,0,1,"8BBF3F",0],[1,.3,.8,.8,.98,3.89,.2,0,0,0,1,"8BBF3F",0],[1,.3,.8,.8,-.98,3.13,.6,0,0,0,1,"8BBF3F",0],[1,.3,.8,.8,.98,3.13,1,0,0,0,1,"8BBF3F",0],[1,.3,.8,.8,-.98,3.9,1.4,0,0,0,1,"8BBF3F",0],[1,1.4,1.3,2.2,0,8.7,-2.6,0,0,0,1,"F5D85F",0],[1,1.2,.8,.8,0,8.4,-3.5,0,0,0,1,"FBEBA8",0],[1,.7,.8,.42,-.48,9.1,-3.1,0,0,0,1,"FFFFFF",0],[1,.36,.42,.21,-.43,9.07,-3.25,0,0,0,1,"1D1A26",0],[1,.12,.12,.08,-.36,9.19,-3.34,0,0,0,1,"FFFFFF",1],[1,.7,.8,.42,.48,9.1,-3.1,0,0,0,1,"FFFFFF",0],[1,.36,.42,.21,.43,9.07,-3.25,0,0,0,1,"1D1A26",0],[1,.12,.12,.08,.5,9.19,-3.34,0,0,0,1,"FFFFFF",1],[1,.18,.07,.07,-.3,8.37,-3.88,0,0,-.326,.946,"3A1720",0],[1,.18,.07,.07,-.15,8.28,-3.88,0,0,-.165,.986,"3A1720",0],[1,.18,.07,.07,0,8.25,-3.88,0,0,0,1,"3A1720",0],[1,.18,.07,.07,.15,8.28,-3.88,0,0,.165,.986,"3A1720",0],[1,.18,.07,.07,.3,8.37,-3.88,0,0,.326,.946,"3A1720",0],[2,2.5,.26,.26,-.52,10.2,-1.8,-.233,-.408,.668,.578,"5DA33A",0],[2,2.94,.26,.26,-.26,10.45,-1.8,-.156,-.268,.69,.654,"5DA33A",0],[2,3.42,.26,.26,0,10.7,-1.8,-.47,-.528,.47,.528,"5DA33A",0],[2,2.94,.26,.26,.26,10.45,-1.8,.268,.156,.654,.69,"5DA33A",0],[2,2.5,.26,.26,.52,10.2,-1.8,.408,.233,.578,.668,"5DA33A",0],[2,2.24,.2,.2,-.9,10,-1.9,-.308,-.564,.636,.427,"2F7A3A",0],[2,2.24,.2,.2,.9,10,-1.9,.564,.308,.427,.636,"9CC46A",0],[1,.7,.28,.4,-.72,9.72,-1.9,0,0,.342,.94,"2F7A3A",0],[1,.8,.22,.3,.72,9.72,-1.9,0,0,-.342,.94,"9CC46A",0],[1,.7,.28,.4,-.94,10.14,-1.9,0,0,.342,.94,"2F7A3A",0],[1,.8,.22,.3,.94,10.14,-1.9,0,0,-.342,.94,"9CC46A",0],[1,.7,.28,.4,-1.16,10.56,-1.9,0,0,.342,.94,"2F7A3A",0],[1,.8,.22,.3,1.16,10.56,-1.9,0,0,-.342,.94,"9CC46A",0],[1,.7,.28,.4,-1.38,10.98,-1.9,0,0,.342,.94,"2F7A3A",0],[1,.8,.22,.3,1.38,10.98,-1.9,0,0,-.342,.94,"9CC46A",0],[2,1.28,.2,.2,0,3.4,2.3,-.637,.637,-.306,-.306,"D8B83C",0,"Tail",0,3.8,1.8],[1,.9,1.2,.9,0,2.7,3,0,0,0,1,"FFE135",0,"Tail",0,3.8,1.8]],golemino:[[0,1.7,2.6,1.9,-1.2,1.3,0,0,0,0,1,"8A6E53",0,"LegL",-1.2,2.6,0],[0,1.7,2.6,1.9,1.2,1.3,0,0,0,0,1,"8A6E53",0,"LegR",1.2,2.6,0],[0,4.8,3.8,2.8,0,4.4,0,0,0,0,1,"A88A6C",0],[0,5.8,1.3,3,0,6.2,0,0,0,0,1,"8A6E53",0],[0,2.6,2.2,2.3,0,7.6,-.3,0,0,0,1,"A88A6C",0],[0,2.7,.5,.6,0,8.1,-1.4,0,0,0,1,"8A6E53",0],[1,.65,.45,.3,-.6,7.65,-1.45,0,0,0,1,"FFE27A",1],[0,1.6,2.4,1.8,-3.5,5,0,0,0,0,1,"A88A6C",0,"ArmL",-3.2,6,0],[0,1.9,2.4,2.1,-3.6,2.8,-.2,0,0,0,1,"8A6E53",0,"ArmL",-3.2,6,0],[1,.65,.45,.3,.6,7.65,-1.45,0,0,0,1,"FFE27A",1],[0,1.6,2.4,1.8,3.5,5,0,0,0,0,1,"A88A6C",0,"ArmR",3.2,6,0],[0,1.9,2.4,2.1,3.6,2.8,-.2,0,0,0,1,"8A6E53",0,"ArmR",3.2,6,0],[0,1.4,.25,.3,0,6.95,-1.45,0,0,0,1,"5A4634",0],[1,1.1,.4,.9,-1.85,6.9,.86,0,0,0,1,"6D9A4A",0],[1,1.1,.4,.9,-1.1,6.9,.69,0,0,0,1,"6D9A4A",0],[1,1.1,.4,.9,-.35,6.9,.96,0,0,0,1,"6D9A4A",0],[1,1.1,.4,.9,.4,6.9,.59,0,0,0,1,"6D9A4A",0],[1,1.1,.4,.9,1.15,6.9,1.06,0,0,0,1,"6D9A4A",0],[1,1.1,.4,.9,1.9,6.9,.5,0,0,0,1,"6D9A4A",0],[2,1.02,.12,.12,2,7.3,-.85,.639,.557,.303,.436,"4FAE4B",0],[1,.4,.4,.2,2.19,8.29,-.95,0,0,0,1,"FF8FB3",0],[1,.4,.4,.2,1.86,8.18,-.95,0,0,0,1,"FF8FB3",0],[1,.4,.4,.2,1.86,7.82,-.95,0,0,0,1,"FF8FB3",0],[1,.4,.4,.2,2.19,7.71,-.95,0,0,0,1,"FF8FB3",0],[1,.4,.4,.2,2.4,8,-.95,0,0,0,1,"FF8FB3",0],[1,.3,.3,.3,2.1,8,-1.05,0,0,0,1,"FFD23F",0],[2,.58,.12,.12,-.85,4.85,-1.42,.615,-.348,-.348,.615,"5A4634",0],[2,.5,.12,.12,-.25,4.4,-1.42,.632,-.316,-.316,.632,"5A4634",0],[2,.42,.12,.12,.35,3.95,-1.42,.653,-.271,-.271,.653,"5A4634",0],[2,.36,.12,.12,.95,3.5,-1.42,.677,-.205,-.205,.677,"5A4634",0]],graggerim:[[2,1.2,.8,.8,-.9,.9,0,0,0,.707,.707,"6B4728",0,"LegL",-.9,1.5,0],[1,1.36,.8,2.08,-.9,.42,-.32,0,0,0,1,"6B4728",0,"LegL",-.9,1.5,0],[0,1.2,.22,1.92,-.9,.12,-.32,0,0,0,1,"FFFFFF",0,"LegL",-.9,1.5,0],[2,1.2,.8,.8,.9,.9,0,0,0,.707,.707,"6B4728",0,"LegR",.9,1.5,0],[1,1.36,.8,2.08,.9,.42,-.32,0,0,0,1,"6B4728",0,"LegR",.9,1.5,0],[0,1.2,.22,1.92,.9,.12,-.32,0,0,0,1,"FFFFFF",0,"LegR",.9,1.5,0],[2,4,2.6,2.6,0,3.3,0,0,0,.707,.707,"7D5533",0],[1,3.3,1.4,3,0,1.7,0,0,0,0,1,"6B4728",0],[1,2.4,1.9,2.4,-1.03,6.55,.95,0,0,0,1,"3A8A3C",0],[1,2.4,1.9,2.4,.12,7.1,-1.39,0,0,0,1,"69C45C",0],[1,2.4,1.9,2.4,.85,7.65,1.11,0,0,0,1,"4FAE4B",0],[1,2.4,1.9,2.4,-1.38,6,-.24,0,0,0,1,"3A8A3C",0],[1,2.4,1.9,2.4,1.18,6.55,-.75,0,0,0,1,"69C45C",0],[1,2.4,1.9,2.4,-.36,7.1,1.35,0,0,0,1,"4FAE4B",0],[1,2.4,1.9,2.4,-.64,7.65,-1.24,0,0,0,1,"3A8A3C",0],[1,2.4,1.9,2.4,1.31,6,.48,0,0,0,1,"69C45C",0],[1,2.4,1.9,2.4,-1.29,6.55,.53,0,0,0,1,"4FAE4B",0],[1,2.4,1.9,2.4,.59,7.1,-1.27,0,0,0,1,"3A8A3C",0],[1,2.4,1.9,2.4,.42,7.65,1.34,0,0,0,1,"69C45C",0],[1,1.3,1.9,1,0,3.6,-1.5,0,0,0,1,"A3734A",0],[1,.95,1.09,.57,-.7,4.6,-1.25,0,0,0,1,"FFFFFF",0],[1,.49,.57,.29,-.63,4.56,-1.46,0,0,0,1,"1D1A26",0],[1,.16,.16,.11,-.54,4.72,-1.57,0,0,0,1,"FFFFFF",1],[0,1,.21,.24,-.7,5.34,-1.35,0,0,.087,.996,"4A2F1A",0],[1,.95,1.09,.57,.7,4.6,-1.25,0,0,0,1,"FFFFFF",0],[1,.49,.57,.29,.63,4.56,-1.46,0,0,0,1,"1D1A26",0],[1,.16,.16,.11,.73,4.72,-1.57,0,0,0,1,"FFFFFF",1],[0,1,.21,.24,.7,5.34,-1.35,0,0,-.087,.996,"4A2F1A",0],[1,.33,.12,.12,-.55,2.77,-1.4,0,0,-.326,.946,"3A1720",0],[1,.33,.12,.12,-.27,2.6,-1.4,0,0,-.165,.986,"3A1720",0],[1,.33,.12,.12,0,2.55,-1.4,0,0,0,1,"3A1720",0],[1,.33,.12,.12,.27,2.6,-1.4,0,0,.165,.986,"3A1720",0],[1,.33,.12,.12,.55,2.77,-1.4,0,0,.326,.946,"3A1720",0],[2,1.72,.5,.5,-2.05,3.7,-.3,-.009,-.66,.707,-.254,"6B4728",0,"ArmL",-1.3,4,0],[2,2.2,.25,.25,-2.9,4,-.7,0,0,.707,.707,"FFD23F",0,"ArmL",-1.3,4,0],[0,1.9,.9,.35,-3.3,5,-.7,0,0,0,1,"E2353F",0,"ArmL",-1.3,4,0],[2,.45,.7,.7,-2.9,5,-.7,.5,-.5,.5,.5,"FFD23F",0,"ArmL",-1.3,4,0],[2,1.72,.5,.5,2.05,3.7,-.3,.66,.009,-.254,.707,"6B4728",0,"ArmR",1.3,4,0],[2,2.2,.25,.25,2.9,4,-.7,0,0,.707,.707,"FFD23F",0,"ArmR",1.3,4,0],[0,1.9,.9,.35,3.3,5,-.7,0,0,0,1,"3570E8",0,"ArmR",1.3,4,0],[2,.45,.7,.7,2.9,5,-.7,.5,-.5,.5,.5,"FFD23F",0,"ArmR",1.3,4,0],[1,.45,.45,.45,-1.05,7.3,-2.2,0,0,0,1,"FF4FA0",0],[1,.45,.45,.45,-.3,6.6,-2.2,0,0,0,1,"FFD23F",0],[1,.45,.45,.45,.45,7.3,-2.2,0,0,0,1,"5FF0E0",0],[1,.45,.45,.45,1.2,6.6,-2.2,0,0,0,1,"FFFFFF",0]],hamantaschino:[[2,1.3,.48,.48,-.8,.95,0,0,0,.707,.707,"E0AC60",0,"LegL",-.8,1.6,0],[1,.82,.8,1.25,-.8,.42,-.19,0,0,0,1,"C43D8E",0,"LegL",-.8,1.6,0],[0,.72,.22,1.15,-.8,.12,-.19,0,0,0,1,"FFFFFF",0,"LegL",-.8,1.6,0],[2,1.3,.48,.48,.8,.95,0,0,0,.707,.707,"E0AC60",0,"LegR",.8,1.6,0],[1,.82,.8,1.25,.8,.42,-.19,0,0,0,1,"C43D8E",0,"LegR",.8,1.6,0],[0,.72,.22,1.15,.8,.12,-.19,0,0,0,1,"FFFFFF",0,"LegR",.8,1.6,0],[2,4.68,1.45,1.45,-1.17,4.48,0,.354,-.612,.612,-.354,"E6B567",0],[1,1.6,1.6,1.5,0,6.5,0,0,0,0,1,"DBA655",0],[2,4.68,1.45,1.45,0,2.45,0,.707,0,0,.707,"E6B567",0],[1,1.6,1.6,1.5,-2.34,2.45,0,0,0,0,1,"DBA655",0],[2,4.68,1.45,1.45,1.17,4.48,0,-.354,-.612,.612,.354,"E6B567",0],[1,1.6,1.6,1.5,2.34,2.45,0,0,0,0,1,"DBA655",0],[2,1,2.9,2.9,0,3.7,0,.5,-.5,.5,.5,"2C2136",0],[1,2.5,2.5,1.5,0,3.7,-.1,0,0,0,1,"3A2B48",0],[1,.13,.13,.13,-.7,4.34,-.7,0,0,0,1,"8B7A9C",0],[1,.13,.13,.13,.08,2.75,-.7,0,0,0,1,"8B7A9C",0],[1,.13,.13,.13,.58,4.45,-.7,0,0,0,1,"8B7A9C",0],[1,.13,.13,.13,-.94,3.53,-.7,0,0,0,1,"8B7A9C",0],[1,.13,.13,.13,.8,3.19,-.7,0,0,0,1,"8B7A9C",0],[1,.13,.13,.13,-.25,4.62,-.7,0,0,0,1,"8B7A9C",0],[1,.13,.13,.13,-.44,2.86,-.7,0,0,0,1,"8B7A9C",0],[1,.13,.13,.13,.89,4.03,-.7,0,0,0,1,"8B7A9C",0],[1,.13,.13,.13,-.88,4.06,-.7,0,0,0,1,"8B7A9C",0],[1,.95,1.09,.57,-.55,4,-.85,0,0,0,1,"FFFFFF",0],[1,.49,.57,.29,-.49,3.96,-1.06,0,0,0,1,"1D1A26",0],[1,.16,.16,.11,-.4,4.12,-1.17,0,0,0,1,"FFFFFF",1],[1,.95,1.09,.57,.55,4,-.85,0,0,0,1,"FFFFFF",0],[1,.49,.57,.29,.49,3.96,-1.06,0,0,0,1,"1D1A26",0],[1,.16,.16,.11,.59,4.12,-1.17,0,0,0,1,"FFFFFF",1],[1,.27,.1,.1,-.45,3.18,-.82,0,0,-.326,.946,"FFFFFF",0],[1,.27,.1,.1,-.23,3.04,-.82,0,0,-.165,.986,"FFFFFF",0],[1,.27,.1,.1,0,3,-.82,0,0,0,1,"FFFFFF",0],[1,.27,.1,.1,.23,3.04,-.82,0,0,.165,.986,"FFFFFF",0],[1,.27,.1,.1,.45,3.18,-.82,0,0,.326,.946,"FFFFFF",0],[1,.6,.6,.6,0,7.4,0,0,0,0,1,"FF4FA0",0],[2,1.7,.38,.38,-2.25,2.65,-.2,-.195,.493,-.68,.506,"E0AC60",0,"ArmL",-1.9,3.4,0],[1,.59,.59,.59,-2.6,1.9,-.4,0,0,0,1,"FFFFFF",0,"ArmL",-1.9,3.4,0],[2,1.7,.38,.38,2.25,2.65,-.2,.493,-.195,-.506,.68,"E0AC60",0,"ArmR",1.9,3.4,0],[1,.59,.59,.59,2.6,1.9,-.4,0,0,0,1,"FFFFFF",0,"ArmR",1.9,3.4,0]],klezmerino:[[2,1.5,.55,.55,-.7,1.05,0,0,0,.707,.707,"22222C",0,"LegL",-.7,1.8,0],[1,.93,.8,1.43,-.7,.42,-.22,0,0,0,1,"FFFFFF",0,"LegL",-.7,1.8,0],[0,.82,.22,1.32,-.7,.12,-.22,0,0,0,1,"FFFFFF",0,"LegL",-.7,1.8,0],[2,1.5,.55,.55,.7,1.05,0,0,0,.707,.707,"22222C",0,"LegR",.7,1.8,0],[1,.93,.8,1.43,.7,.42,-.22,0,0,0,1,"FFFFFF",0,"LegR",.7,1.8,0],[0,.82,.22,1.32,.7,.12,-.22,0,0,0,1,"FFFFFF",0,"LegR",.7,1.8,0],[1,2.7,3.4,2.3,0,3.4,0,0,0,0,1,"F29A3A",0],[1,2.8,2.6,2.4,0,3.4,.05,0,0,0,1,"2D2D3B",0],[1,1.5,2.5,.8,0,3.5,-.95,0,0,0,1,"FFFFFF",0],[1,.55,.4,.3,-.32,4.55,-1.2,0,0,0,1,"E2353F",0],[1,.55,.4,.3,.32,4.55,-1.2,0,0,0,1,"E2353F",0],[1,3.2,2.7,2.6,0,6,0,0,0,0,1,"F29A3A",0],[3,.5,1.2,.9,-1.05,7.4,0,0,-.707,0,.707,"F29A3A",0],[1,.95,.75,.6,-.4,5.45,-1.15,0,0,0,1,"FFE3BD",0],[2,1.41,.06,.06,-1.4,5.32,-1.23,-.045,.707,-.706,.02,"FFFFFF",0],[2,1.4,.06,.06,-1.4,5.55,-1.23,-.013,-.706,.707,.038,"FFFFFF",0],[2,1.44,.06,.06,-1.4,5.79,-1.23,-.069,-.701,.704,.094,"FFFFFF",0],[0,.25,.7,.2,-.5,7.05,-.85,-.259,0,0,.966,"C9702A",0],[3,.5,1.2,.9,1.05,7.4,0,0,.707,0,.707,"F29A3A",0],[1,.95,.75,.6,.4,5.45,-1.15,0,0,0,1,"FFE3BD",0],[2,1.41,.06,.06,1.4,5.32,-1.23,.707,-.045,-.02,.706,"FFFFFF",0],[2,1.4,.06,.06,1.4,5.55,-1.23,.706,.013,.038,.707,"FFFFFF",0],[2,1.44,.06,.06,1.4,5.79,-1.23,.701,.069,.094,.704,"FFFFFF",0],[0,.25,.7,.2,.5,7.05,-.85,-.259,0,0,.966,"C9702A",0],[1,.4,.3,.3,0,5.75,-1.5,0,0,0,1,"FF7F8F",0],[1,.95,1.09,.57,-.7,6.35,-1.05,0,0,0,1,"FFFFFF",0],[1,.49,.57,.29,-.63,6.31,-1.26,0,0,0,1,"2B6B3F",0],[1,.16,.16,.11,-.54,6.47,-1.37,0,0,0,1,"FFFFFF",1],[1,.95,1.09,.57,.7,6.35,-1.05,0,0,0,1,"FFFFFF",0],[1,.49,.57,.29,.63,6.31,-1.26,0,0,0,1,"2B6B3F",0],[1,.16,.16,.11,.73,6.47,-1.37,0,0,0,1,"FFFFFF",1],[2,.7,2,2,0,7.5,.1,0,0,.707,.707,"3A3A4A",0],[1,2.4,.4,2.6,0,7.25,-.3,0,0,0,1,"3A3A4A",0],[2,3.75,.42,.42,0,3.8,-2.75,.252,.252,-.661,.661,"17171D",0],[2,.67,.8,.8,0,2.15,-4.23,.253,.253,-.66,.66,"17171D",0],[2,.21,1.15,1.15,0,1.88,-4.47,.259,.259,-.658,.658,"2A2A33",0],[1,.3,.25,.25,0,4.9,-2.11,0,0,0,1,"D8DDE6",0],[1,.3,.25,.25,0,4.42,-2.54,0,0,0,1,"D8DDE6",0],[1,.3,.25,.25,0,3.94,-2.97,0,0,0,1,"D8DDE6",0],[1,.3,.25,.25,0,3.46,-3.4,0,0,0,1,"D8DDE6",0],[1,.3,.25,.25,0,2.98,-3.83,0,0,0,1,"D8DDE6",0],[2,2.72,.5,.5,-.8,4.15,-1.3,.561,.41,-.43,.576,"2D2D3B",0,"ArmL",-1.2,4.2,0],[1,.77,.77,.77,-.4,4.1,-2.6,0,0,0,1,"F29A3A",0,"ArmL",-1.2,4.2,0],[2,3.54,.5,.5,.8,3.7,-1.65,.353,.488,-.612,.512,"2D2D3B",0,"ArmR",1.2,4.2,0],[1,.77,.77,.77,.4,3.2,-3.3,0,0,0,1,"F29A3A",0,"ArmR",1.2,4.2,0],[2,.9,.54,.54,.01,2.5,1.44,.557,-.548,.436,.447,"F29A3A",0,"Tail",0,2.6,1],[1,.54,.54,.54,.02,2.42,1.78,0,0,0,1,"F29A3A",0,"Tail",0,2.6,1],[2,.68,.51,.51,.04,2.49,2.12,.473,-.429,.526,.562,"F29A3A",0,"Tail",0,2.6,1],[1,.51,.51,.51,.06,2.54,2.38,0,0,0,1,"F29A3A",0,"Tail",0,2.6,1],[2,.64,.48,.48,.11,2.76,2.6,.337,-.208,.622,.676,"F29A3A",0,"Tail",0,2.6,1],[1,.48,.48,.48,.14,2.94,2.78,0,0,0,1,"F29A3A",0,"Tail",0,2.6,1],[2,.81,.45,.45,.21,3.32,2.89,.283,.058,.648,.705,"F29A3A",0,"Tail",0,2.6,1],[1,.45,.45,.45,.26,3.62,2.98,0,0,0,1,"F29A3A",0,"Tail",0,2.6,1],[2,1.11,.41,.41,.34,4.17,2.99,.509,.432,.491,.56,"F29A3A",0,"Tail",0,2.6,1],[1,.41,.41,.41,.4,4.6,3,0,0,0,1,"F29A3A",0,"Tail",0,2.6,1],[1,.5,.4,.2,2.2,7.3,-2,0,0,0,1,"5FF0E0",1],[2,.9,.1,.1,2.4,7.75,-2,-.5,-.5,.5,.5,"5FF0E0",1],[1,.5,.4,.2,2.8,8,-2,0,0,0,1,"5FF0E0",1],[2,.9,.1,.1,3,8.45,-2,-.5,-.5,.5,.5,"5FF0E0",1]],kneidlini:[[2,1.1,.5,.5,-.8,.85,0,0,0,.707,.707,"F3E4BD",0,"LegL",-.8,1.4,0],[1,.85,.8,1.3,-.8,.42,-.2,0,0,0,1,"E2574C",0,"LegL",-.8,1.4,0],[0,.75,.22,1.2,-.8,.12,-.2,0,0,0,1,"FFFFFF",0,"LegL",-.8,1.4,0],[2,1.1,.5,.5,.8,.85,0,0,0,.707,.707,"F3E4BD",0,"LegR",.8,1.4,0],[1,.85,.8,1.3,.8,.42,-.2,0,0,0,1,"E2574C",0,"LegR",.8,1.4,0],[0,.75,.22,1.2,.8,.12,-.2,0,0,0,1,"FFFFFF",0,"LegR",.8,1.4,0],[1,5,3.2,5,0,2.4,0,0,0,0,1,"4B8FD6",0],[2,.5,5.2,5.2,0,3.3,0,0,0,.707,.707,"FFFFFF",0],[2,.2,4.6,4.6,0,3.52,0,0,0,.707,.707,"F3B83C",0],[1,3.4,3.2,3.4,0,4.7,0,0,0,0,1,"F1DFAE",0],[1,1,1.15,.6,-.65,5,-1.55,0,0,0,1,"FFFFFF",0],[1,.52,.6,.3,-.59,4.96,-1.77,0,0,0,1,"1D1A26",0],[1,.17,.17,.12,-.49,5.13,-1.89,0,0,0,1,"FFFFFF",1],[1,1,1.15,.6,.65,5,-1.55,0,0,0,1,"FFFFFF",0],[1,.52,.6,.3,.59,4.96,-1.77,0,0,0,1,"1D1A26",0],[1,.17,.17,.12,.68,5.13,-1.89,0,0,0,1,"FFFFFF",1],[1,.3,.11,.11,-.5,4.35,-1.62,0,0,-.326,.946,"3A1720",0],[1,.3,.11,.11,-.25,4.2,-1.62,0,0,-.165,.986,"3A1720",0],[1,.3,.11,.11,0,4.15,-1.62,0,0,0,1,"3A1720",0],[1,.3,.11,.11,.25,4.2,-1.62,0,0,.165,.986,"3A1720",0],[1,.3,.11,.11,.5,4.35,-1.62,0,0,.326,.946,"3A1720",0],[2,.3,.8,.8,-1.7,3.65,-1,0,0,.707,.707,"FF8A2B",0],[2,.3,.8,.8,1.8,3.65,-.6,0,0,.707,.707,"FF8A2B",0],[2,1.06,.16,.16,-.01,6.6,.35,.239,-.258,.665,.658,"4FAE4B",0],[2,1.06,.16,.16,-.35,6.6,-.02,.311,.652,-.635,-.273,"4FAE4B",0],[2,1.06,.16,.16,.03,6.6,-.35,.672,.65,-.219,.277,"4FAE4B",0],[2,1.06,.16,.16,.35,6.6,.04,.626,.254,.329,.66,"4FAE4B",0],[2,1.7,.42,.42,-2.75,2.35,-.2,-.195,.493,-.68,.506,"F3E4BD",0,"ArmL",-2.4,3.1,0],[1,.65,.65,.65,-3.1,1.6,-.4,0,0,0,1,"F3E4BD",0,"ArmL",-2.4,3.1,0],[2,1.7,.42,.42,2.75,2.35,-.2,.493,-.195,-.506,.68,"F3E4BD",0,"ArmR",2.4,3.1,0],[1,.65,.65,.65,3.1,1.6,-.4,0,0,0,1,"F3E4BD",0,"ArmR",2.4,3.1,0]],kugelino:[[2,1.2,.5,.5,-.95,.9,0,0,0,.707,.707,"E8C25A",0,"LegL",-.95,1.5,0],[1,.85,.8,1.3,-.95,.42,-.2,0,0,0,1,"E2574C",0,"LegL",-.95,1.5,0],[0,.75,.22,1.2,-.95,.12,-.2,0,0,0,1,"FFFFFF",0,"LegL",-.95,1.5,0],[2,1.2,.5,.5,.95,.9,0,0,0,.707,.707,"E8C25A",0,"LegR",.95,1.5,0],[1,.85,.8,1.3,.95,.42,-.2,0,0,0,1,"E2574C",0,"LegR",.95,1.5,0],[0,.75,.22,1.2,.95,.12,-.2,0,0,0,1,"FFFFFF",0,"LegR",.95,1.5,0],[0,4.4,2.6,3,0,2.9,0,0,0,0,1,"EEC65C",0],[0,4.7,1.1,3.3,0,2,0,0,0,0,1,"7FB7D9",2],[2,1.08,.42,.42,-1.55,4.3,-.75,.354,-.31,.612,.636,"F7DD84",0],[1,.42,.42,.42,-1.52,4.54,-.4,0,0,0,1,"F7DD84",0],[2,.9,.42,.42,-1.55,4.54,.05,.482,-.517,.517,.482,"F7DD84",0],[1,.42,.42,.42,-1.58,4.54,.4,0,0,0,1,"F7DD84",0],[2,1.1,.42,.42,-1.67,4.24,.85,-.585,.654,-.397,-.269,"F7DD84",0],[1,.42,.42,.42,-1.75,4,1.2,0,0,0,1,"F7DD84",0],[2,1.01,.42,.42,-1.26,4.21,-.75,.316,-.446,.632,.549,"F7DD84",0],[1,.42,.42,.42,-1.34,4.37,-.4,0,0,0,1,"F7DD84",0],[2,.9,.42,.42,-1.39,4.37,.05,.472,-.526,.526,.472,"F7DD84",0],[1,.42,.42,.42,-1.43,4.37,.4,0,0,0,1,"F7DD84",0],[2,.99,.42,.42,-1.42,4.16,.85,.597,-.595,.379,.382,"F7DD84",0],[1,.42,.42,.42,-1.42,4,1.2,0,0,0,1,"F7DD84",0],[2,.99,.42,.42,-.59,4.15,-.75,.502,-.322,.498,.63,"C98A32",0],[1,.42,.42,.42,-.48,4.27,-.4,0,0,0,1,"C98A32",0],[2,.91,.42,.42,-.41,4.27,.05,.538,-.459,.459,.538,"C98A32",0],[1,.42,.42,.42,-.35,4.27,.4,0,0,0,1,"C98A32",0],[2,.95,.42,.42,-.35,4.12,.85,-.572,.576,-.415,-.411,"C98A32",0],[1,.42,.42,.42,-.36,4,1.2,0,0,0,1,"C98A32",0],[2,1.02,.42,.42,-.48,4.18,-.75,.292,-.496,.644,.504,"F7DD84",0],[1,.42,.42,.42,-.61,4.33,-.4,0,0,0,1,"F7DD84",0],[2,.9,.42,.42,-.62,4.33,.05,.494,-.506,.506,.494,"F7DD84",0],[1,.42,.42,.42,-.63,4.33,.4,0,0,0,1,"F7DD84",0],[2,1.01,.42,.42,-.49,4.14,.85,.638,-.516,.305,.483,"F7DD84",0],[1,.42,.42,.42,-.38,4,1.2,0,0,0,1,"F7DD84",0],[2,1.11,.42,.42,.27,4.28,-.75,.46,-.235,.537,.667,"F7DD84",0],[1,.42,.42,.42,.41,4.49,-.4,0,0,0,1,"F7DD84",0],[2,.9,.42,.42,.35,4.49,.05,.464,-.534,.534,.464,"F7DD84",0],[1,.42,.42,.42,.3,4.49,.4,0,0,0,1,"F7DD84",0],[2,1.21,.42,.42,0,4.22,.85,-.471,.684,-.527,-.178,"F7DD84",0],[1,.42,.42,.42,-.24,4,1.2,0,0,0,1,"F7DD84",0],[2,1.2,.42,.42,.32,4.34,-.75,.187,-.452,.682,.544,"C98A32",0],[1,.42,.42,.42,.16,4.62,-.4,0,0,0,1,"C98A32",0],[2,.9,.42,.42,.22,4.62,.05,.534,-.464,.464,.534,"C98A32",0],[1,.42,.42,.42,.27,4.62,.4,0,0,0,1,"C98A32",0],[2,1.31,.42,.42,.6,4.27,.85,.694,-.48,.134,.519,"C98A32",0],[1,.42,.42,.42,.86,4,1.2,0,0,0,1,"C98A32",0],[2,1.22,.42,.42,1.19,4.32,-.75,.488,-.173,.512,.686,"F7DD84",0],[1,.42,.42,.42,1.39,4.58,-.4,0,0,0,1,"F7DD84",0],[2,.9,.42,.42,1.4,4.58,.05,.506,-.494,.494,.506,"F7DD84",0],[1,.42,.42,.42,1.41,4.58,.4,0,0,0,1,"F7DD84",0],[2,1.2,.42,.42,1.18,4.25,.85,-.522,.683,-.477,-.182,"F7DD84",0],[1,.42,.42,.42,.99,4,1.2,0,0,0,1,"F7DD84",0],[2,1.17,.42,.42,1.07,4.23,-.75,.201,-.54,.678,.456,"F7DD84",0],[1,.42,.42,.42,.83,4.42,-.4,0,0,0,1,"F7DD84",0],[2,.91,.42,.42,.76,4.42,.05,.459,-.538,.538,.459,"F7DD84",0],[1,.42,.42,.42,.71,4.42,.4,0,0,0,1,"F7DD84",0],[2,1.06,.42,.42,.86,4.18,.85,.653,-.532,.27,.465,"F7DD84",0],[1,.42,.42,.42,.98,4,1.2,0,0,0,1,"F7DD84",0],[2,1.13,.42,.42,2.08,4.16,-.75,.571,-.24,.417,.665,"C98A32",0],[1,.42,.42,.42,2.32,4.28,-.4,0,0,0,1,"C98A32",0],[2,.9,.42,.42,2.37,4.28,.05,.527,-.472,.472,.527,"C98A32",0],[1,.42,.42,.42,2.41,4.28,.4,0,0,0,1,"C98A32",0],[2,1.03,.42,.42,2.2,4.12,.85,-.47,.647,-.528,-.286,"C98A32",0],[1,.42,.42,.42,2.04,4,1.2,0,0,0,1,"C98A32",0],[1,.45,.35,.45,-1.25,4.75,.4,0,0,0,1,"5A2F1A",0],[1,.45,.35,.45,-.6,4.75,-.6,0,0,0,1,"5A2F1A",0],[1,.45,.35,.45,.05,4.75,.4,0,0,0,1,"5A2F1A",0],[1,.45,.35,.45,.7,4.75,-.6,0,0,0,1,"5A2F1A",0],[1,.45,.35,.45,1.35,4.75,.4,0,0,0,1,"5A2F1A",0],[1,1.05,1.21,.63,-.85,3.6,-1.5,0,0,0,1,"FFFFFF",0],[1,.55,.63,.32,-.76,3.56,-1.73,0,0,0,1,"1D1A26",0],[1,.18,.18,.13,-.66,3.74,-1.86,0,0,0,1,"FFFFFF",1],[1,1.05,1.21,.63,.85,3.6,-1.5,0,0,0,1,"FFFFFF",0],[1,.55,.63,.32,.76,3.56,-1.73,0,0,0,1,"1D1A26",0],[1,.18,.18,.13,.87,3.74,-1.86,0,0,0,1,"FFFFFF",1],[1,.36,.13,.13,-.6,2.94,-1.6,0,0,-.326,.946,"3A1720",0],[1,.36,.13,.13,-.3,2.76,-1.6,0,0,-.165,.986,"3A1720",0],[1,.36,.13,.13,0,2.7,-1.6,0,0,0,1,"3A1720",0],[1,.36,.13,.13,.3,2.76,-1.6,0,0,.165,.986,"3A1720",0],[1,.36,.13,.13,.6,2.94,-1.6,0,0,.326,.946,"3A1720",0],[2,.58,.44,.44,-2.49,3.19,-.02,-.013,-.706,.707,-.03,"F7DD84",0,"ArmL",-2.2,3.2,0],[1,.44,.44,.44,-2.72,3.19,-.03,0,0,0,1,"F7DD84",0,"ArmL",-2.2,3.2,0],[2,.49,.43,.43,-2.92,3.05,-.08,.111,-.647,.698,-.285,"F7DD84",0,"ArmL",-2.2,3.2,0],[1,.43,.43,.43,-3.07,2.95,-.12,0,0,0,1,"F7DD84",0,"ArmL",-2.2,3.2,0],[2,.59,.42,.42,-3.18,2.69,-.21,-.14,.452,-.693,.544,"F7DD84",0,"ArmL",-2.2,3.2,0],[1,.42,.42,.42,-3.27,2.49,-.28,0,0,0,1,"F7DD84",0,"ArmL",-2.2,3.2,0],[2,.81,.41,.41,-3.29,2.1,-.4,.06,.159,-.705,.689,"F7DD84",0,"ArmL",-2.2,3.2,0],[1,.41,.41,.41,-3.3,1.8,-.5,0,0,0,1,"F7DD84",0,"ArmL",-2.2,3.2,0],[2,.58,.44,.44,2.49,3.19,-.02,.706,.013,-.03,.707,"F7DD84",0,"ArmR",2.2,3.2,0],[1,.44,.44,.44,2.72,3.19,-.03,0,0,0,1,"F7DD84",0,"ArmR",2.2,3.2,0],[2,.49,.43,.43,2.92,3.05,-.08,.647,-.111,-.285,.698,"F7DD84",0,"ArmR",2.2,3.2,0],[1,.43,.43,.43,3.07,2.95,-.12,0,0,0,1,"F7DD84",0,"ArmR",2.2,3.2,0],[2,.59,.42,.42,3.18,2.69,-.21,.452,-.14,-.544,.693,"F7DD84",0,"ArmR",2.2,3.2,0],[1,.42,.42,.42,3.27,2.49,-.28,0,0,0,1,"F7DD84",0,"ArmR",2.2,3.2,0],[2,.81,.41,.41,3.29,2.1,-.4,.159,.06,-.689,.705,"F7DD84",0,"ArmR",2.2,3.2,0],[1,.41,.41,.41,3.3,1.8,-.5,0,0,0,1,"F7DD84",0,"ArmR",2.2,3.2,0]],latkelini:[[2,1.8,.95,.95,-1.1,.9,-.8,0,0,.707,.707,"B8742C",0,"LegL",-1.1,1.8,-.8],[2,.45,1.06,1.06,-1.1,.23,-.8,0,0,.707,.707,"F0DCC0",0,"LegL",-1.1,1.8,-.8],[2,1.8,.95,.95,1.1,.9,-.8,0,0,.707,.707,"B8742C",0,"LegR",1.1,1.8,-.8],[2,.45,1.06,1.06,1.1,.23,-.8,0,0,.707,.707,"F0DCC0",0,"LegR",1.1,1.8,-.8],[2,1.8,.95,.95,-1.1,.9,.8,0,0,.707,.707,"B8742C",0,"LegR",-1.1,1.8,.8],[2,.45,1.06,1.06,-1.1,.23,.8,0,0,.707,.707,"F0DCC0",0,"LegR",-1.1,1.8,.8],[2,1.8,.95,.95,1.1,.9,.8,0,0,.707,.707,"B8742C",0,"LegL",1.1,1.8,.8],[2,.45,1.06,1.06,1.1,.23,.8,0,0,.707,.707,"F0DCC0",0,"LegL",1.1,1.8,.8],[1,4.6,4.4,2.6,0,3.7,0,0,0,0,1,"D18F38",0],[2,.96,.28,.28,1.8,4.86,.1,.221,.063,.672,.704,"E0A850",0],[2,.97,.28,.28,1.2,5.42,.1,-.207,-.438,.676,.555,"9D5F20",0],[2,.98,.28,.28,.42,5.73,.1,-.186,-.592,.682,.387,"E0A850",0],[2,.99,.28,.28,-.43,5.73,.1,-.087,-.664,.702,.244,"9D5F20",0],[2,.99,.28,.28,-1.21,5.42,.1,.035,-.699,.706,.109,"E0A850",0],[2,.98,.28,.28,-1.81,4.84,.1,-.169,.707,-.687,.02,"9D5F20",0],[2,.97,.28,.28,-2.13,4.1,.1,-.312,.694,-.634,.136,"E0A850",0],[2,.96,.28,.28,-2.12,3.29,.1,-.47,.674,-.529,.213,"9D5F20",0],[2,.96,.28,.28,-1.8,2.54,.1,-.672,.704,-.221,.063,"E0A850",0],[2,.97,.28,.28,-1.2,1.98,.1,.676,-.555,-.207,.438,"9D5F20",0],[2,.98,.28,.28,-.42,1.67,.1,.682,-.387,-.186,.592,"E0A850",0],[2,.99,.28,.28,.43,1.67,.1,.702,-.244,-.087,.664,"9D5F20",0],[2,.99,.28,.28,1.21,1.98,.1,.706,-.109,.035,.699,"E0A850",0],[2,.98,.28,.28,1.81,2.56,.1,.687,.02,.169,.707,"9D5F20",0],[2,.97,.28,.28,2.13,3.3,.1,.634,.136,.312,.694,"E0A850",0],[2,.96,.28,.28,2.12,4.11,.1,.529,.213,.47,.674,"9D5F20",0],[1,2.2,2.4,.5,-2.6,4.3,-.4,0,.216,0,.976,"C07F30",0,"ArmL",-1.6,4.3,-.4],[1,2.2,2.4,.5,2.6,4.3,-.4,0,-.216,0,.976,"C07F30",0,"ArmR",1.6,4.3,-.4],[2,1.01,.91,.91,0,3.23,-1.39,.133,.133,-.695,.695,"C07F30",0,"Trunk",0,3.7,-1.3],[1,.91,.91,.91,0,2.86,-1.53,0,0,0,1,"C07F30",0,"Trunk",0,3.7,-1.3],[2,.77,.83,.83,0,2.53,-1.73,.19,.19,-.681,.681,"C07F30",0,"Trunk",0,3.7,-1.3],[1,.83,.83,.83,0,2.28,-1.89,0,0,0,1,"C07F30",0,"Trunk",0,3.7,-1.3],[2,.57,.75,.75,0,2.09,-2.1,.289,.289,-.646,.646,"C07F30",0,"Trunk",0,3.7,-1.3],[1,.75,.75,.75,0,1.94,-2.27,0,0,0,1,"C07F30",0,"Trunk",0,3.7,-1.3],[2,.46,.67,.67,0,1.88,-2.49,.441,.441,-.553,.553,"C07F30",0,"Trunk",0,3.7,-1.3],[1,.67,.67,.67,0,1.84,-2.67,0,0,0,1,"C07F30",0,"Trunk",0,3.7,-1.3],[2,.51,.59,.59,0,1.93,-2.91,.579,.579,-.405,.405,"C07F30",0,"Trunk",0,3.7,-1.3],[1,.59,.59,.59,0,2,-3.1,0,0,0,1,"C07F30",0,"Trunk",0,3.7,-1.3],[1,1,1.15,.6,-.85,4.7,-1.1,0,0,0,1,"FFFFFF",0],[1,.52,.6,.3,-.76,4.66,-1.32,0,0,0,1,"1D1A26",0],[1,.17,.17,.12,-.66,4.83,-1.44,0,0,0,1,"FFFFFF",1],[1,1,1.15,.6,.85,4.7,-1.1,0,0,0,1,"FFFFFF",0],[1,.52,.6,.3,.76,4.66,-1.32,0,0,0,1,"1D1A26",0],[1,.17,.17,.12,.87,4.83,-1.44,0,0,0,1,"FFFFFF",1],[1,2.6,.9,1.9,0,5.8,0,0,0,0,1,"FFFFFF",0],[1,1.3,.8,1.2,.2,6.3,0,0,0,0,1,"FFFFFF",0],[1,.4,.4,.4,-.7,6.3,-.5,0,0,0,1,"6BBF4B",0]],leviatano:[[2,1.44,1.89,1.89,0,1.09,-.58,.111,-.111,.698,.698,"1FA3A8",0],[1,1.89,1.89,1.89,0,1.62,-.4,0,0,0,1,"1FA3A8",0],[2,1.02,1.86,1.86,0,2.08,-.18,.16,-.16,.689,.689,"1FA3A8",0],[1,1.86,1.86,1.86,0,2.44,0,0,0,0,1,"1FA3A8",0],[2,.64,1.83,1.83,0,2.67,.22,.267,-.267,.655,.655,"1FA3A8",0],[1,1.83,1.83,1.83,0,2.85,.4,0,0,0,1,"1FA3A8",0],[2,.45,1.8,1.8,0,2.85,.62,.5,-.5,.5,.5,"1FA3A8",0],[1,1.8,1.8,1.8,0,2.85,.8,0,0,0,1,"1FA3A8",0],[2,.64,1.77,1.77,0,2.62,1.02,-.655,.655,-.267,-.267,"1FA3A8",0],[1,1.77,1.77,1.77,0,2.44,1.2,0,0,0,1,"1FA3A8",0],[2,1.02,1.74,1.74,0,1.98,1.42,-.689,.689,-.16,-.16,"1FA3A8",0],[1,1.74,1.74,1.74,0,1.62,1.6,0,0,0,1,"1FA3A8",0],[2,1.44,1.71,1.71,0,.94,1.82,-.698,.698,-.111,-.111,"1FA3A8",0],[1,1.71,1.71,1.71,0,.4,2,0,0,0,1,"1FA3A8",0],[3,.3,1.1,1.2,0,4.3,.6,0,1,0,0,"FF9A5C",0],[2,1.19,1.48,1.48,0,.95,2.42,.136,-.136,.694,.694,"157A86",0],[1,1.48,1.48,1.48,0,1.38,2.6,0,0,0,1,"157A86",0],[2,.86,1.44,1.44,0,1.75,2.82,.192,-.192,.681,.681,"157A86",0],[1,1.44,1.44,1.44,0,2.03,3,0,0,0,1,"157A86",0],[2,.58,1.39,1.39,0,2.22,3.22,.303,-.303,.639,.639,"157A86",0],[1,1.39,1.39,1.39,0,2.36,3.4,0,0,0,1,"157A86",0],[2,.45,1.35,1.35,0,2.36,3.62,.5,-.5,.5,.5,"157A86",0],[1,1.35,1.35,1.35,0,2.36,3.8,0,0,0,1,"157A86",0],[2,.58,1.31,1.31,0,2.18,4.02,-.639,.639,-.303,-.303,"157A86",0],[1,1.31,1.31,1.31,0,2.03,4.2,0,0,0,1,"157A86",0],[2,.86,1.26,1.26,0,1.67,4.42,-.681,.681,-.192,-.192,"157A86",0],[1,1.26,1.26,1.26,0,1.38,4.6,0,0,0,1,"157A86",0],[2,1.19,1.22,1.22,0,.83,4.82,-.694,.694,-.136,-.136,"157A86",0],[1,1.22,1.22,1.22,0,.4,5,0,0,0,1,"157A86",0],[3,.3,1.1,1.2,0,3.5,3.6,0,1,0,0,"FF9A5C",0],[2,1.11,1.96,1.96,0,1.14,-1.47,.082,-.082,.702,.702,"1FA3A8",0],[1,1.96,1.96,1.96,0,1.57,-1.37,0,0,0,1,"1FA3A8",0],[2,1.08,1.89,1.89,0,2.1,-1.31,-.469,-.529,.469,.529,"1FA3A8",0],[1,1.89,1.89,1.89,0,2.53,-1.26,0,0,0,1,"1FA3A8",0],[2,1.07,1.82,1.82,0,3.06,-1.26,-.5,-.5,.5,.5,"1FA3A8",0],[1,1.82,1.82,1.82,0,3.48,-1.26,0,0,0,1,"1FA3A8",0],[2,1.06,1.75,1.75,0,4.01,-1.32,-.529,-.469,.529,.469,"1FA3A8",0],[1,1.75,1.75,1.75,0,4.42,-1.37,0,0,0,1,"1FA3A8",0],[2,1.08,1.68,1.68,0,4.94,-1.5,.702,.702,-.085,.085,"1FA3A8",0],[1,1.68,1.68,1.68,0,5.36,-1.6,0,0,0,1,"1FA3A8",0],[2,1.11,1.61,1.61,0,5.87,-1.79,.696,.696,-.125,.125,"1FA3A8",0],[1,1.61,1.61,1.61,0,6.28,-1.94,0,0,0,1,"1FA3A8",0],[2,1.15,1.54,1.54,0,6.8,-2.2,.688,.688,-.162,.162,"1FA3A8",0],[1,1.54,1.54,1.54,0,7.2,-2.4,0,0,0,1,"1FA3A8",0],[1,1.2,.8,.5,0,1.4,-1.7,0,0,0,1,"C9F2D8",0],[1,1.2,.8,.5,0,2.35,-1.84,0,0,0,1,"C9F2D8",0],[1,1.2,.8,.5,0,3.3,-1.98,0,0,0,1,"C9F2D8",0],[1,1.2,.8,.5,0,4.25,-1.98,0,0,0,1,"C9F2D8",0],[1,1.2,.8,.5,0,5.2,-1.84,0,0,0,1,"C9F2D8",0],[1,1.2,.8,.5,0,6.15,-2.1,0,0,0,1,"C9F2D8",0],[1,2.7,2.3,3.2,0,7.6,-3,0,0,0,1,"1FA3A8",0],[1,2.1,1.2,1.7,0,7.2,-4.4,0,0,0,1,"4CC4C0",0],[1,1.6,.5,.9,0,6.75,-4.7,0,0,0,1,"7A2436",0],[1,.22,.4,.2,-.6,6.95,-4.89,0,0,0,1,"FFFFFF",0],[1,.22,.4,.2,-.3,6.95,-4.97,0,0,0,1,"FFFFFF",0],[1,.22,.4,.2,0,6.95,-5.05,0,0,0,1,"FFFFFF",0],[1,.22,.4,.2,.3,6.95,-4.97,0,0,0,1,"FFFFFF",0],[1,.22,.4,.2,.6,6.95,-4.89,0,0,0,1,"FFFFFF",0],[1,1.05,1.21,.63,-.75,8.3,-4,0,0,0,1,"FFFFFF",0],[1,.55,.63,.32,-.68,8.26,-4.23,0,0,0,1,"1D1A26",0],[1,.18,.18,.13,-.57,8.44,-4.36,0,0,0,1,"FFFFFF",1],[1,1.05,1.21,.63,.75,8.3,-4,0,0,0,1,"FFFFFF",0],[1,.55,.63,.32,.68,8.26,-4.23,0,0,0,1,"1D1A26",0],[1,.18,.18,.13,.78,8.44,-4.36,0,0,0,1,"FFFFFF",1],[1,1.8,.35,.7,-1.9,7.3,-2.2,0,0,.259,.966,"FF9A5C",0,"ArmL",-1.2,7.8,-2.4],[1,1.8,.35,.7,-1.9,7.9,-2.2,0,0,0,1,"FF9A5C",0,"ArmL",-1.2,7.8,-2.4],[1,1.8,.35,.7,-1.9,8.5,-2.2,0,0,-.259,.966,"FF9A5C",0,"ArmL",-1.2,7.8,-2.4],[2,.76,.32,.32,-.71,8.95,-2.5,-.154,-.414,.69,.573,"FFE08A",0],[1,.32,.32,.32,-.8,9.22,-2.42,0,0,0,1,"FFE08A",0],[2,.67,.25,.25,-.84,9.52,-2.27,.081,-.249,.702,.662,"FFE08A",0],[1,.25,.25,.25,-.87,9.76,-2.16,0,0,0,1,"FFE08A",0],[2,.64,.18,.18,-.83,10,-1.96,.298,-.174,.641,.685,"FFE08A",0],[1,.18,.18,.18,-.8,10.2,-1.8,0,0,0,1,"FFE08A",0],[1,1.8,.35,.7,1.9,7.3,-2.2,0,0,-.259,.966,"FF9A5C",0,"ArmR",1.2,7.8,-2.4],[1,1.8,.35,.7,1.9,7.9,-2.2,0,0,0,1,"FF9A5C",0,"ArmR",1.2,7.8,-2.4],[1,1.8,.35,.7,1.9,8.5,-2.2,0,0,.259,.966,"FF9A5C",0,"ArmR",1.2,7.8,-2.4],[2,.76,.32,.32,.71,8.95,-2.5,.414,.154,.573,.69,"FFE08A",0],[1,.32,.32,.32,.8,9.22,-2.42,0,0,0,1,"FFE08A",0],[2,.67,.25,.25,.84,9.52,-2.27,.249,-.081,.662,.702,"FFE08A",0],[1,.25,.25,.25,.87,9.76,-2.16,0,0,0,1,"FFE08A",0],[2,.64,.18,.18,.83,10,-1.96,.174,-.298,.685,.641,"FFE08A",0],[1,.18,.18,.18,.8,10.2,-1.8,0,0,0,1,"FFE08A",0],[1,2,.4,1.4,-.8,2.6,5.6,.078,.247,.29,.921,"FF9A5C",0,"Tail",0,1,5],[1,2,.4,1.4,.8,2.6,5.6,.078,-.247,-.29,.921,"FF9A5C",0,"Tail",0,1,5],[2,.74,.93,.93,0,.72,5.18,.178,-.178,.684,.684,"157A86",0,"Tail",0,1,5],[1,.93,.93,.93,0,.98,5.32,0,0,0,1,"157A86",0,"Tail",0,1,5],[2,.77,.8,.8,0,1.35,5.42,.086,-.086,.702,.702,"157A86",0,"Tail",0,1,5],[1,.8,.8,.8,0,1.64,5.49,0,0,0,1,"157A86",0,"Tail",0,1,5],[2,.85,.67,.67,0,2.07,5.5,-.496,-.504,.496,.504,"157A86",0,"Tail",0,1,5],[1,.67,.67,.67,0,2.4,5.5,0,0,0,1,"157A86",0,"Tail",0,1,5],[2,.35,6.4,6.4,0,.2,-.4,0,0,.707,.707,"8FDCF5",2],[1,.6,2.44,.6,2.88,.35,.99,.689,-.157,.157,.689,"FFFFFF",2],[1,.6,2.44,.6,2,.35,2.1,.637,-.307,.307,.637,"FFFFFF",2],[1,.6,2.44,.6,.71,.35,2.72,.553,-.441,.441,.553,"FFFFFF",2],[1,.6,2.44,.6,-.71,.35,2.72,.441,-.553,.553,.441,"FFFFFF",2],[1,.6,2.44,.6,-2,.35,2.1,.307,-.637,.637,.307,"FFFFFF",2],[1,.6,2.44,.6,-2.88,.35,.99,.157,-.689,.689,.157,"FFFFFF",2],[1,.6,2.44,.6,-3.2,.35,-.4,0,-.707,.707,0,"FFFFFF",2],[1,.6,2.44,.6,-2.88,.35,-1.79,-.157,-.689,.689,-.157,"FFFFFF",2],[1,.6,2.44,.6,-2,.35,-2.9,-.307,-.637,.637,-.307,"FFFFFF",2],[1,.6,2.44,.6,-.71,.35,-3.52,-.441,-.553,.553,-.441,"FFFFFF",2],[1,.6,2.44,.6,.71,.35,-3.52,.553,.441,-.441,.553,"FFFFFF",2],[1,.6,2.44,.6,2,.35,-2.9,.637,.307,-.307,.637,"FFFFFF",2],[1,.6,2.44,.6,2.88,.35,-1.79,.689,.157,-.157,.689,"FFFFFF",2],[1,.6,2.44,.6,3.2,.35,-.4,.707,0,0,.707,"FFFFFF",2],[1,.8,.8,1,2,.8,-2,0,0,0,1,"FFD23F",0],[1,.55,.55,.55,2,1.4,-2.3,0,0,0,1,"FFD23F",0],[1,.3,.15,.3,2,1.36,-2.62,0,0,0,1,"FF8A2B",0]],matzini:[[2,1.4,.45,.45,-.75,1,0,0,0,.707,.707,"E9C98A",0,"LegL",-.75,1.7,0],[1,.76,.8,1.17,-.75,.42,-.18,0,0,0,1,"3B7DD8",0,"LegL",-.75,1.7,0],[0,.68,.22,1.08,-.75,.12,-.18,0,0,0,1,"FFFFFF",0,"LegL",-.75,1.7,0],[2,1.4,.45,.45,.75,1,0,0,0,.707,.707,"E9C98A",0,"LegR",.75,1.7,0],[1,.76,.8,1.17,.75,.42,-.18,0,0,0,1,"3B7DD8",0,"LegR",.75,1.7,0],[0,.68,.22,1.08,.75,.12,-.18,0,0,0,1,"FFFFFF",0,"LegR",.75,1.7,0],[0,4,4,.7,0,3.6,0,0,0,0,1,"F0D9A4",0],[2,.08,.26,.26,-1.6,2,-.35,.5,-.5,.5,.5,"C59A55",0],[2,.08,.26,.26,-1.6,2.8,-.35,.5,-.5,.5,.5,"C59A55",0],[2,.08,.26,.26,-1.6,3.6,-.35,.5,-.5,.5,.5,"C59A55",0],[2,.08,.26,.26,-1.6,4.4,-.35,.5,-.5,.5,.5,"C59A55",0],[2,.08,.26,.26,-1.6,5.2,-.35,.5,-.5,.5,.5,"C59A55",0],[2,.08,.26,.26,-.8,2,-.35,.5,-.5,.5,.5,"C59A55",0],[2,.08,.26,.26,-.8,5.2,-.35,.5,-.5,.5,.5,"C59A55",0],[2,.08,.26,.26,0,2,-.35,.5,-.5,.5,.5,"C59A55",0],[2,.08,.26,.26,0,5.2,-.35,.5,-.5,.5,.5,"C59A55",0],[2,.08,.26,.26,.8,2,-.35,.5,-.5,.5,.5,"C59A55",0],[2,.08,.26,.26,.8,5.2,-.35,.5,-.5,.5,.5,"C59A55",0],[2,.08,.26,.26,1.6,2,-.35,.5,-.5,.5,.5,"C59A55",0],[2,.08,.26,.26,1.6,2.8,-.35,.5,-.5,.5,.5,"C59A55",0],[2,.08,.26,.26,1.6,3.6,-.35,.5,-.5,.5,.5,"C59A55",0],[2,.08,.26,.26,1.6,4.4,-.35,.5,-.5,.5,.5,"C59A55",0],[2,.08,.26,.26,1.6,5.2,-.35,.5,-.5,.5,.5,"C59A55",0],[1,.9,.6,.12,-1.6,4.9,-.34,0,0,0,1,"B87D38",0],[1,.9,.6,.12,1.5,2.2,-.34,0,0,0,1,"B87D38",0],[1,.9,.6,.12,1.3,5.2,-.34,0,0,0,1,"B87D38",0],[1,.9,.6,.12,-1.4,2,-.34,0,0,0,1,"B87D38",0],[1,1,1.15,.6,-.65,4.1,-.42,0,0,0,1,"FFFFFF",0],[1,.52,.6,.3,-.59,4.06,-.64,0,0,0,1,"1D1A26",0],[1,.17,.17,.12,-.49,4.23,-.76,0,0,0,1,"FFFFFF",1],[1,1,1.15,.6,.65,4.1,-.42,0,0,0,1,"FFFFFF",0],[1,.52,.6,.3,.59,4.06,-.64,0,0,0,1,"1D1A26",0],[1,.17,.17,.12,.68,4.23,-.76,0,0,0,1,"FFFFFF",1],[1,.36,.13,.13,-.6,3.24,-.42,0,0,-.326,.946,"3A1720",0],[1,.36,.13,.13,-.3,3.06,-.42,0,0,-.165,.986,"3A1720",0],[1,.36,.13,.13,0,3,-.42,0,0,0,1,"3A1720",0],[1,.36,.13,.13,.3,3.06,-.42,0,0,.165,.986,"3A1720",0],[1,.36,.13,.13,.6,3.24,-.42,0,0,.326,.946,"3A1720",0],[2,1.7,.36,.36,-2.35,3.05,-.2,-.195,.493,-.68,.506,"E9C98A",0,"ArmL",-2,3.8,0],[1,.56,.56,.56,-2.7,2.3,-.4,0,0,0,1,"FFFFFF",0,"ArmL",-2,3.8,0],[2,1.7,.36,.36,2.35,3.05,-.2,.493,-.195,-.506,.68,"E9C98A",0,"ArmR",2,3.8,0],[1,.56,.56,.56,2.7,2.3,-.4,0,0,0,1,"FFFFFF",0,"ArmR",2,3.8,0]],mazeltovo:[[2,2.4,1.3,1.3,-1.4,1.2,-1.6,0,0,.707,.707,"9A85D0",0,"LegL",-1.4,2.4,-1.6],[2,.45,1.46,1.46,-1.4,.23,-1.6,0,0,.707,.707,"FFE9B8",0,"LegL",-1.4,2.4,-1.6],[2,2.4,1.3,1.3,1.4,1.2,-1.6,0,0,.707,.707,"9A85D0",0,"LegR",1.4,2.4,-1.6],[2,.45,1.46,1.46,1.4,.23,-1.6,0,0,.707,.707,"FFE9B8",0,"LegR",1.4,2.4,-1.6],[2,2.4,1.3,1.3,-1.4,1.2,1.6,0,0,.707,.707,"9A85D0",0,"LegR",-1.4,2.4,1.6],[2,.45,1.46,1.46,-1.4,.23,1.6,0,0,.707,.707,"FFE9B8",0,"LegR",-1.4,2.4,1.6],[2,2.4,1.3,1.3,1.4,1.2,1.6,0,0,.707,.707,"9A85D0",0,"LegL",1.4,2.4,1.6],[2,.45,1.46,1.46,1.4,.23,1.6,0,0,.707,.707,"FFE9B8",0,"LegL",1.4,2.4,1.6],[1,4.4,3.8,5.4,0,4,.3,0,0,0,1,"B9A6E8",0],[1,3.3,3.1,2.9,0,5.4,-2.9,0,0,0,1,"B9A6E8",0],[1,2.8,3.2,.5,-2.7,5.5,-2.4,0,.191,0,.982,"9A85D0",0,"ArmL",-1.4,5.8,-2.6],[1,2,2.4,.4,-2.65,5.45,-2.6,0,.191,0,.982,"FFC4DC",0,"ArmL",-1.4,5.8,-2.6],[2,.79,.41,.41,-.89,4.15,-4.29,.202,.399,-.678,.584,"FFFAF0",0],[1,.41,.41,.41,-.97,3.96,-4.52,0,0,0,1,"FFFAF0",0],[2,.59,.32,.32,-1.02,3.88,-4.8,.375,.485,-.6,.514,"FFFAF0",0],[1,.32,.32,.32,-1.07,3.82,-5.02,0,0,0,1,"FFFAF0",0],[2,.57,.24,.24,-1.09,3.92,-5.29,.566,.594,-.424,.383,"FFFAF0",0],[1,.24,.24,.24,-1.1,4,-5.5,0,0,0,1,"FFFAF0",0],[1,.6,.35,.2,-1.15,4.8,-4,0,0,0,1,"FF9DBF",0],[1,2.8,3.2,.5,2.7,5.5,-2.4,0,-.191,0,.982,"9A85D0",0,"ArmR",1.4,5.8,-2.6],[1,2,2.4,.4,2.65,5.45,-2.6,0,-.191,0,.982,"FFC4DC",0,"ArmR",1.4,5.8,-2.6],[2,.79,.41,.41,.89,4.15,-4.29,.399,.202,-.584,.678,"FFFAF0",0],[1,.41,.41,.41,.97,3.96,-4.52,0,0,0,1,"FFFAF0",0],[2,.59,.32,.32,1.02,3.88,-4.8,.485,.375,-.514,.6,"FFFAF0",0],[1,.32,.32,.32,1.07,3.82,-5.02,0,0,0,1,"FFFAF0",0],[2,.57,.24,.24,1.09,3.92,-5.29,.594,.566,-.383,.424,"FFFAF0",0],[1,.24,.24,.24,1.1,4,-5.5,0,0,0,1,"FFFAF0",0],[1,.6,.35,.2,1.15,4.8,-4,0,0,0,1,"FF9DBF",0],[2,.93,1.16,1.16,0,4.63,-4.38,.222,.222,-.671,.671,"B9A6E8",0,"Trunk",0,5,-4.1],[1,1.16,1.16,1.16,0,4.33,-4.6,0,0,0,1,"B9A6E8",0,"Trunk",0,5,-4.1],[2,.69,1.08,1.08,0,4.1,-4.85,.29,.29,-.645,.645,"B9A6E8",0,"Trunk",0,5,-4.1],[1,1.08,1.08,1.08,0,3.92,-5.06,0,0,0,1,"B9A6E8",0,"Trunk",0,5,-4.1],[2,.5,1,1,0,3.84,-5.29,.41,.41,-.576,.576,"B9A6E8",0,"Trunk",0,5,-4.1],[1,1,1,1,0,3.78,-5.48,0,0,0,1,"B9A6E8",0,"Trunk",0,5,-4.1],[2,.45,.93,.93,0,3.84,-5.69,.567,.567,-.423,.423,"B9A6E8",0,"Trunk",0,5,-4.1],[1,.93,.93,.93,0,3.89,-5.86,0,0,0,1,"B9A6E8",0,"Trunk",0,5,-4.1],[2,.57,.85,.85,0,4.1,-6.06,.658,.658,-.259,.259,"B9A6E8",0,"Trunk",0,5,-4.1],[1,.85,.85,.85,0,4.27,-6.21,0,0,0,1,"B9A6E8",0,"Trunk",0,5,-4.1],[2,.79,.77,.77,0,4.62,-6.39,.689,.689,-.16,.16,"B9A6E8",0,"Trunk",0,5,-4.1],[1,.77,.77,.77,0,4.9,-6.52,0,0,0,1,"B9A6E8",0,"Trunk",0,5,-4.1],[2,1.05,.69,.69,0,5.4,-6.68,.699,.699,-.105,.105,"B9A6E8",0,"Trunk",0,5,-4.1],[1,.69,.69,.69,0,5.8,-6.8,0,0,0,1,"B9A6E8",0,"Trunk",0,5,-4.1],[2,1,.9,.9,0,6.6,-6.9,0,0,.707,.707,"FFE9A8",0,"Trunk",0,5,-4.1],[2,.12,.95,.95,0,7.1,-6.9,0,0,.707,.707,"6B1238",0,"Trunk",0,5,-4.1],[1,.95,1.09,.57,-.75,6,-4.15,0,0,0,1,"FFFFFF",0],[1,.49,.57,.29,-.68,5.96,-4.36,0,0,0,1,"1D1A26",0],[1,.16,.16,.11,-.58,6.12,-4.47,0,0,0,1,"FFFFFF",1],[1,.95,1.09,.57,.75,6,-4.15,0,0,0,1,"FFFFFF",0],[1,.49,.57,.29,.68,5.96,-4.36,0,0,0,1,"1D1A26",0],[1,.16,.16,.11,.77,6.12,-4.47,0,0,0,1,"FFFFFF",1],[2,5,.26,.26,-1.8,7.8,-1.4,0,0,.707,.707,"E8C34A",0],[2,5,.26,.26,-1.8,7.8,2.2,0,0,.707,.707,"E8C34A",0],[2,5,.26,.26,1.8,7.8,-1.4,0,0,.707,.707,"E8C34A",0],[2,5,.26,.26,1.8,7.8,2.2,0,0,.707,.707,"E8C34A",0],[0,4.5,.25,4.4,0,10.3,.4,0,0,0,1,"FFFFFF",0],[0,4.6,.7,.15,0,10,-1.8,0,0,0,1,"FFD23F",0],[0,4.6,.7,.15,0,10,2.6,0,0,0,1,"FFD23F",0],[0,.15,.7,4.4,-2.3,10,.4,0,0,0,1,"FFD23F",0],[0,.15,.7,4.4,2.3,10,.4,0,0,0,1,"FFD23F",0],[1,.7,.6,.7,2.2,10.55,1.7,0,0,0,1,"FFFFFF",0],[1,.7,.6,.7,1.87,10.55,2.5,0,0,0,1,"FF5C93",0],[1,.7,.6,.7,.67,10.55,2.5,0,0,0,1,"FF8FB3",0],[1,.7,.6,.7,-.67,10.55,2.5,0,0,0,1,"FFFFFF",0],[1,.7,.6,.7,-1.87,10.55,2.5,0,0,0,1,"FF5C93",0],[1,.7,.6,.7,-2.2,10.55,1.7,0,0,0,1,"FF8FB3",0],[1,.7,.6,.7,-2.2,10.55,.4,0,0,0,1,"FFFFFF",0],[1,.7,.6,.7,-2.2,10.55,-.9,0,0,0,1,"FF5C93",0],[1,.7,.6,.7,-1.87,10.55,-1.7,0,0,0,1,"FF8FB3",0],[1,.7,.6,.7,-.67,10.55,-1.7,0,0,0,1,"FFFFFF",0],[1,.7,.6,.7,.67,10.55,-1.7,0,0,0,1,"FF5C93",0],[1,.7,.6,.7,1.87,10.55,-1.7,0,0,0,1,"FF8FB3",0],[1,.7,.6,.7,2.2,10.55,-.9,0,0,0,1,"FFFFFF",0],[1,.7,.6,.7,2.2,10.55,.4,0,0,0,1,"FF5C93",0],[2,.5,1.8,1.8,0,7.1,-2.9,0,0,.707,.707,"2D2433",0],[2,1.5,1.2,1.2,0,7.9,-2.9,0,0,.707,.707,"2D2433",0],[2,.3,1.25,1.25,0,7.5,-2.9,0,0,.707,.707,"E2353F",0],[0,.5,.08,.3,-.81,.1,-2.41,0,.423,0,.906,"DFF4FF",2],[0,.5,.08,.3,-1.86,.1,-2.36,0,.766,0,.643,"DFF4FF",2],[0,.5,.08,.3,-2.49,.1,-2.9,0,.966,0,.259,"DFF4FF",2],[0,.5,.08,.3,-2.12,.1,-3.53,0,.985,0,-.174,"DFF4FF",2],[0,.5,.08,.3,-1.09,.1,-3.67,0,-.819,0,.574,"DFF4FF",2],[0,.5,.08,.3,-.34,.1,-3.2,0,-.5,0,.866,"DFF4FF",2],[2,1.88,.28,.28,0,3.75,3.3,-.69,.69,-.154,-.154,"9A85D0",0,"Tail",0,4.6,2.9],[1,.5,.8,.5,0,2.8,3.75,0,0,0,1,"FFD23F",0,"Tail",0,4.6,2.9]],mishpacha:[[2,1.2,.75,.75,-1,.9,0,0,0,.707,.707,"8B5A2B",0,"LegL",-1,1.5,0],[1,1.27,.8,1.95,-1,.42,-.3,0,0,0,1,"2D62CF",0,"LegL",-1,1.5,0],[0,1.13,.22,1.8,-1,.12,-.3,0,0,0,1,"FFFFFF",0,"LegL",-1,1.5,0],[2,1.2,.75,.75,1,.9,0,0,0,.707,.707,"8B5A2B",0,"LegR",1,1.5,0],[1,1.27,.8,1.95,1,.42,-.3,0,0,0,1,"2D62CF",0,"LegR",1,1.5,0],[0,1.13,.22,1.8,1,.12,-.3,0,0,0,1,"FFFFFF",0,"LegR",1,1.5,0],[2,3,3,3,0,3,0,0,0,.707,.707,"B9814A",0],[1,1,1.15,.6,-.65,3.6,-1.35,0,0,0,1,"FFFFFF",0],[1,.52,.6,.3,-.59,3.56,-1.57,0,0,0,1,"1D1A26",0],[1,.17,.17,.12,-.49,3.73,-1.69,0,0,0,1,"FFFFFF",1],[0,1.05,.22,.25,-.65,4.38,-1.45,0,0,.087,.996,"5B3A1C",0],[1,1,1.15,.6,.65,3.6,-1.35,0,0,0,1,"FFFFFF",0],[1,.52,.6,.3,.59,3.56,-1.57,0,0,0,1,"1D1A26",0],[1,.17,.17,.12,.68,3.73,-1.69,0,0,0,1,"FFFFFF",1],[0,1.05,.22,.25,.65,4.38,-1.45,0,0,-.087,.996,"5B3A1C",0],[1,.39,.14,.14,-.65,2.66,-1.5,0,0,-.326,.946,"3A1720",0],[1,.39,.14,.14,-.32,2.46,-1.5,0,0,-.165,.986,"3A1720",0],[1,.39,.14,.14,0,2.4,-1.5,0,0,0,1,"3A1720",0],[1,.39,.14,.14,.32,2.46,-1.5,0,0,.165,.986,"3A1720",0],[1,.39,.14,.14,.65,2.66,-1.5,0,0,.326,.946,"3A1720",0],[2,1.7,.5,.5,-1.95,2.65,-.2,-.195,.493,-.68,.506,"A9713D",0,"ArmL",-1.6,3.4,0],[1,.77,.77,.77,-2.3,1.9,-.4,0,0,0,1,"A9713D",0,"ArmL",-1.6,3.4,0],[2,1.7,.5,.5,1.95,2.65,-.2,.493,-.195,-.506,.68,"A9713D",0,"ArmR",1.6,3.4,0],[1,.77,.77,.77,2.3,1.9,-.4,0,0,0,1,"A9713D",0,"ArmR",1.6,3.4,0],[0,3,2.7,1.1,-1.1,5.9,0,0,0,.044,.999,"F0D9A4",0],[1,.75,.85,.45,-1.7,6.2,-.6,0,0,0,1,"FFFFFF",0],[1,.38,.45,.25,-1.62,6.18,-.8,0,0,0,1,"1D1A26",0],[1,.7,.8,.45,1.3,6.6,-1.05,0,0,0,1,"FFFFFF",0],[1,.36,.42,.25,1.35,6.58,-1.25,0,0,0,1,"1D1A26",0],[1,.75,.85,.45,-.6,6.2,-.6,0,0,0,1,"FFFFFF",0],[1,.38,.45,.25,-.62,6.18,-.8,0,0,0,1,"1D1A26",0],[1,.7,.8,.45,2.2,6.6,-1.05,0,0,0,1,"FFFFFF",0],[1,.36,.42,.25,2.15,6.58,-1.25,0,0,0,1,"1D1A26",0],[1,.8,.35,.25,-1.1,5.3,-.6,0,0,0,1,"8A3B45",0],[1,2.4,3.6,2.4,1.75,6.1,0,0,0,0,1,"6FAE3D",0],[1,.7,.4,.25,1.75,5.7,-1.18,0,0,0,1,"2A4A16",0],[1,1.25,1.07,1.25,1.04,9.6,0,0,0,.259,.966,"DD9C4E",0],[1,1.25,1.07,1.25,.6,10.04,0,0,0,.5,.866,"DD9C4E",0],[1,1.25,1.07,1.25,0,10.2,0,0,0,.707,.707,"DD9C4E",0],[1,1.25,1.07,1.25,-.6,10.04,0,0,0,.866,.5,"DD9C4E",0],[1,1.25,1.07,1.25,-1.04,9.6,0,0,0,.966,.259,"DD9C4E",0],[1,1.25,1.07,1.25,-1.2,9,0,0,0,1,0,"DD9C4E",0],[1,1.25,1.07,1.25,-1.04,8.4,0,0,0,.966,-.259,"DD9C4E",0],[1,1.25,1.07,1.25,-.6,7.96,0,0,0,.866,-.5,"DD9C4E",0],[1,1.25,1.07,1.25,0,7.8,0,0,0,-.707,.707,"DD9C4E",0],[1,1.25,1.07,1.25,.6,7.96,0,0,0,-.5,.866,"DD9C4E",0],[1,1.25,1.07,1.25,1.04,8.4,0,0,0,-.259,.966,"DD9C4E",0],[1,1.25,1.07,1.25,1.2,9,0,0,0,0,1,"DD9C4E",0],[1,.85,.98,.51,-.6,10,-.55,0,0,0,1,"FFFFFF",0],[1,.44,.51,.26,-.54,9.97,-.74,0,0,0,1,"1D1A26",0],[1,.14,.14,.1,-.46,10.11,-.84,0,0,0,1,"FFFFFF",1],[1,.85,.98,.51,.6,10,-.55,0,0,0,1,"FFFFFF",0],[1,.44,.51,.26,.54,9.97,-.74,0,0,0,1,"1D1A26",0],[1,.14,.14,.1,.63,10.11,-.84,0,0,0,1,"FFFFFF",1],[1,.24,.09,.09,-.4,7.91,-.65,0,0,-.326,.946,"3A1720",0],[1,.24,.09,.09,-.2,7.79,-.65,0,0,-.165,.986,"3A1720",0],[1,.24,.09,.09,0,7.75,-.65,0,0,0,1,"3A1720",0],[1,.24,.09,.09,.2,7.79,-.65,0,0,.165,.986,"3A1720",0],[1,.24,.09,.09,.4,7.91,-.65,0,0,.326,.946,"3A1720",0],[0,1.6,1.6,1.6,-2.2,8.3,0,0,0,0,1,"3570E8",0],[2,.8,.35,.35,-2.2,9.4,0,0,0,.707,.707,"FFD23F",0],[1,.5,.55,.3,-2.55,8.5,-.82,0,0,0,1,"FFFFFF",0],[1,.25,.3,.2,-2.52,8.5,-.95,0,0,0,1,"1D1A26",0],[1,.5,.55,.3,-1.85,8.5,-.82,0,0,0,1,"FFFFFF",0],[1,.25,.3,.2,-1.88,8.5,-.95,0,0,0,1,"1D1A26",0],[1,1.7,1.6,1.7,2.4,8.6,0,0,0,0,1,"F1DFAE",0],[1,.45,.5,.3,2.08,8.8,-.72,0,0,0,1,"FFFFFF",0],[1,.22,.28,.2,2.1,8.8,-.85,0,0,0,1,"1D1A26",0],[1,.45,.5,.3,2.72,8.8,-.72,0,0,0,1,"FFFFFF",0],[1,.22,.28,.2,2.7,8.8,-.85,0,0,0,1,"1D1A26",0],[2,1.81,.4,.4,-3.15,6.6,-.2,.346,.691,-.617,-.149,"E9C98A",0,"ArmL",-2.5,6,0],[1,.62,.62,.62,-3.8,7.2,-.4,0,0,0,1,"FFFFFF",0,"ArmL",-2.5,6,0],[2,1.75,.4,.4,3.45,6.95,-.2,.686,.395,.171,.586,"5F9A35",0,"ArmR",2.9,6.3,0],[1,.62,.62,.62,4,7.6,-.4,0,0,0,1,"FFFFFF",0,"ArmR",2.9,6.3,0],[1,.4,.4,.4,-1.95,11.9,0,0,0,0,1,"E2353F",1],[1,.4,.4,.4,-.9,11.4,0,0,0,0,1,"FFD23F",1],[1,.4,.4,.4,.15,11.9,0,0,0,0,1,"5FF0E0",1],[1,.4,.4,.4,1.2,11.4,0,0,0,0,1,"FF4FA0",1],[1,.4,.4,.4,2.25,11.9,0,0,0,0,1,"6BBF4B",1]],neighbour:[[2,1.3,.5,.5,-.65,.95,0,0,0,.707,.707,"8F9BB0",0,"LegL",-.65,1.6,0],[1,.85,.8,1.3,-.65,.42,-.2,0,0,0,1,"3B4560",0,"LegL",-.65,1.6,0],[0,.75,.22,1.2,-.65,.12,-.2,0,0,0,1,"FFFFFF",0,"LegL",-.65,1.6,0],[2,1.3,.5,.5,.65,.95,0,0,0,.707,.707,"8F9BB0",0,"LegR",.65,1.6,0],[1,.85,.8,1.3,.65,.42,-.2,0,0,0,1,"3B4560",0,"LegR",.65,1.6,0],[0,.75,.22,1.2,.65,.12,-.2,0,0,0,1,"FFFFFF",0,"LegR",.65,1.6,0],[0,2.6,2.4,1.6,0,2.8,0,0,0,0,1,"E8EDF5",0],[0,1.4,.9,.1,0,2.9,-.82,0,0,0,1,"5FF0E0",1],[0,2.8,2,2,0,5.1,0,0,0,0,1,"CFD8E6",0],[0,2.3,1.2,.15,0,5.1,-1,0,0,0,1,"1A2036",0],[1,.55,.65,.2,-.55,5.15,-1.1,0,0,0,1,"5FF0FF",1],[1,.55,.65,.2,.55,5.15,-1.1,0,0,0,1,"5FF0FF",1],[2,1,.15,.15,0,6.5,0,-.5,-.5,.5,.5,"8F9BB0",0],[1,.55,.55,.55,0,7.1,0,0,0,0,1,"FF5470",1],[2,1.7,.42,.42,-1.85,2.85,-.2,-.195,.493,-.68,.506,"8F9BB0",0,"ArmL",-1.5,3.6,0],[1,.65,.65,.65,-2.2,2.1,-.4,0,0,0,1,"3B4560",0,"ArmL",-1.5,3.6,0],[2,1.7,.42,.42,1.85,2.85,-.2,.493,-.195,-.506,.68,"8F9BB0",0,"ArmR",1.5,3.6,0],[1,.65,.65,.65,2.2,2.1,-.4,0,0,0,1,"3B4560",0,"ArmR",1.5,3.6,0]],oyveylama:[[2,2,.65,.65,-.9,1,-1.2,0,0,.707,.707,"F3EAD9",0,"LegL",-.9,2,-1.2],[2,.45,.73,.73,-.9,.23,-1.2,0,0,.707,.707,"6B5A48",0,"LegL",-.9,2,-1.2],[2,2,.65,.65,.9,1,-1.2,0,0,.707,.707,"F3EAD9",0,"LegR",.9,2,-1.2],[2,.45,.73,.73,.9,.23,-1.2,0,0,.707,.707,"6B5A48",0,"LegR",.9,2,-1.2],[2,2,.65,.65,-.9,1,1.2,0,0,.707,.707,"F3EAD9",0,"LegR",-.9,2,1.2],[2,.45,.73,.73,-.9,.23,1.2,0,0,.707,.707,"6B5A48",0,"LegR",-.9,2,1.2],[2,2,.65,.65,.9,1,1.2,0,0,.707,.707,"F3EAD9",0,"LegL",.9,2,1.2],[2,.45,.73,.73,.9,.23,1.2,0,0,.707,.707,"6B5A48",0,"LegL",.9,2,1.2],[1,1.8,1.8,1.8,-.59,3.99,-.8,0,0,0,1,"F3EAD9",0],[1,1.8,1.8,1.8,.07,3.25,-.2,0,0,0,1,"FFFAF0",0],[1,1.8,1.8,1.8,.49,2.84,.4,0,0,0,1,"F3EAD9",0],[1,1.8,1.8,1.8,-.79,3.7,1,0,0,0,1,"FFFAF0",0],[1,1.8,1.8,1.8,.68,3.88,1.6,0,0,0,1,"F3EAD9",0],[1,1.8,1.8,1.8,-.21,2.98,-1.4,0,0,0,1,"FFFAF0",0],[1,1.8,1.8,1.8,-.37,3.03,-.8,0,0,0,1,"F3EAD9",0],[1,1.8,1.8,1.8,.75,3.92,-.2,0,0,0,1,"FFFAF0",0],[1,1.8,1.8,1.8,-.74,3.64,.4,0,0,0,1,"F3EAD9",0],[1,1.8,1.8,1.8,.34,2.82,1,0,0,0,1,"FFFAF0",0],[1,1.8,1.8,1.8,.24,3.31,1.6,0,0,0,1,"F3EAD9",0],[1,1.8,1.8,1.8,-.69,4,-1.4,0,0,0,1,"FFFAF0",0],[1,1.8,1.8,1.8,.78,3.33,-.8,0,0,0,1,"F3EAD9",0],[1,1.8,1.8,1.8,-.46,2.82,-.2,0,0,0,1,"FFFAF0",0],[2,.76,1.58,1.58,0,4.36,-1.72,.699,.699,-.109,.109,"FFFAF0",0],[1,1.58,1.58,1.58,0,4.65,-1.81,0,0,0,1,"FFFAF0",0],[2,.76,1.54,1.54,0,5.02,-1.89,.703,.703,-.075,.075,"FFFAF0",0],[1,1.54,1.54,1.54,0,5.31,-1.95,0,0,0,1,"FFFAF0",0],[2,.77,1.5,1.5,0,5.69,-2,-.528,-.47,.528,.47,"FFFAF0",0],[1,1.5,1.5,1.5,0,5.99,-2.03,0,0,0,1,"FFFAF0",0],[2,.78,1.46,1.46,0,6.38,-2.04,-.506,-.494,.506,.494,"FFFAF0",0],[1,1.46,1.46,1.46,0,6.69,-2.05,0,0,0,1,"FFFAF0",0],[2,.8,1.42,1.42,0,7.09,-2.02,-.483,-.517,.483,.517,"FFFAF0",0],[1,1.42,1.42,1.42,0,7.4,-2,0,0,0,1,"FFFAF0",0],[1,2,1.9,2,0,8,-2.2,0,0,0,1,"FFFAF0",0],[1,1.3,1,1.3,0,7.6,-3.2,0,0,0,1,"F3DFC4",0],[1,.4,.25,.2,0,7.85,-3.8,0,0,0,1,"6B4A3A",0],[1,.25,.14,.14,-.36,7.19,-3.67,0,0,0,1,"5A2430",0],[1,.25,.14,.14,-.18,7.27,-3.71,0,0,0,1,"5A2430",0],[1,.25,.14,.14,0,7.35,-3.75,0,0,0,1,"5A2430",0],[1,.25,.14,.14,.18,7.27,-3.71,0,0,0,1,"5A2430",0],[1,.25,.14,.14,.36,7.19,-3.67,0,0,0,1,"5A2430",0],[1,.85,.98,.51,-.6,8.25,-2.95,0,0,0,1,"FFFFFF",0],[1,.44,.51,.26,-.54,8.22,-3.14,0,0,0,1,"1D1A26",0],[1,.14,.14,.1,-.46,8.36,-3.24,0,0,0,1,"FFFFFF",1],[0,.89,.19,.21,-.6,8.91,-3.04,0,0,.208,.978,"6B5A48",0],[1,.85,.98,.51,.6,8.25,-2.95,0,0,0,1,"FFFFFF",0],[1,.44,.51,.26,.54,8.22,-3.14,0,0,0,1,"1D1A26",0],[1,.14,.14,.1,.63,8.36,-3.24,0,0,0,1,"FFFFFF",1],[0,.89,.19,.21,.6,8.91,-3.04,0,0,-.208,.978,"6B5A48",0],[1,.5,1.4,.4,-.7,9.3,-1.9,0,0,.122,.993,"F3DFC4",0],[1,.5,1.4,.4,.7,9.3,-1.9,0,0,-.122,.993,"F3DFC4",0],[1,.9,.8,.9,.13,9.3,-1.91,0,0,0,1,"FFFAF0",0],[1,.9,.8,.9,-.43,9,-2.09,0,0,0,1,"FFFAF0",0],[1,.9,.8,.9,-.36,9.3,-2.58,0,0,0,1,"FFFAF0",0],[1,.9,.8,.9,.23,9,-2.65,0,0,0,1,"FFFAF0",0],[1,.9,.8,.9,.49,9.3,-2.21,0,0,0,1,"FFFAF0",0],[2,2.48,.6,.6,1.65,5.5,-2.6,.698,.429,.114,.562,"F3EAD9",0,"ArmR",.9,4.6,-2.2],[2,2.87,.55,.55,1.7,7.65,-3,-.358,-.61,.61,.358,"F3EAD9",0,"ArmR",.9,4.6,-2.2],[1,.75,.6,.75,.9,9,-3,0,0,0,1,"6B5A48",0,"ArmR",.9,4.6,-2.2],[2,.5,1.9,1.9,0,5.4,-1.95,-.086,.086,.702,.702,"8B4FD1",0],[0,.6,1.9,.3,-.5,4.6,-2.75,-.07,.005,.07,.995,"8B4FD1",0],[1,.3,.5,.25,-.75,7.75,-3.05,0,0,0,1,"6FC8FF",1],[1,2.1,1.1,.4,2.7,10.7,-2.4,0,0,0,1,"FFFFFF",0],[1,.4,.4,.3,1.6,9.9,-2.5,0,0,0,1,"FFFFFF",0],[1,.14,.35,.14,3.23,10.88,-2.65,0,0,.383,.924,"2D2433",0],[1,.14,.35,.14,3.05,10.96,-2.65,0,0,.707,.707,"2D2433",0],[1,.14,.35,.14,2.87,10.88,-2.65,0,0,.924,.383,"2D2433",0],[1,.14,.35,.14,2.79,10.7,-2.65,0,0,1,0,"2D2433",0],[1,.14,.35,.14,2.87,10.52,-2.65,0,0,.924,-.383,"2D2433",0],[1,.14,.35,.14,3.05,10.44,-2.65,0,0,-.707,.707,"2D2433",0],[1,.14,.35,.14,3.23,10.52,-2.65,0,0,-.383,.924,"2D2433",0],[1,.14,.35,.14,3.31,10.7,-2.65,0,0,0,1,"2D2433",0],[2,.3,.13,.13,2.46,10.82,-2.65,.331,-.625,.625,-.331,"2D2433",0],[2,.68,.13,.13,2.36,10.65,-2.65,.606,-.364,-.364,.606,"2D2433",0]],picklino:[[2,1.2,.45,.45,-.6,.9,0,0,0,.707,.707,"5F9A35",0,"LegL",-.6,1.5,0],[1,.76,.8,1.17,-.6,.42,-.18,0,0,0,1,"FFD23F",0,"LegL",-.6,1.5,0],[0,.68,.22,1.08,-.6,.12,-.18,0,0,0,1,"FFFFFF",0,"LegL",-.6,1.5,0],[2,1.2,.45,.45,.6,.9,0,0,0,.707,.707,"5F9A35",0,"LegR",.6,1.5,0],[1,.76,.8,1.17,.6,.42,-.18,0,0,0,1,"FFD23F",0,"LegR",.6,1.5,0],[0,.68,.22,1.08,.6,.12,-.18,0,0,0,1,"FFFFFF",0,"LegR",.6,1.5,0],[1,2.8,5.4,2.8,0,4,0,0,0,0,1,"6FAE3D",0],[1,.35,.35,.35,-.85,2.46,.78,0,0,0,1,"4D8428",0],[1,.35,.35,.35,.79,2.98,1.03,0,0,0,1,"4D8428",0],[1,.35,.35,.35,-1.32,3.24,-.23,0,0,0,1,"4D8428",0],[1,.35,.35,.35,1.16,3.5,-.74,0,0,0,1,"4D8428",0],[1,.35,.35,.35,-.36,3.76,1.35,0,0,0,1,"4D8428",0],[1,.35,.35,.35,1.31,4.28,.48,0,0,0,1,"4D8428",0],[1,.35,.35,.35,-1.27,4.54,.52,0,0,0,1,"4D8428",0],[1,.35,.35,.35,.38,5.06,1.23,0,0,0,1,"4D8428",0],[1,.35,.35,.35,-1.06,5.32,-.61,0,0,0,1,"4D8428",0],[1,.35,.35,.35,1.11,5.58,-.24,0,0,0,1,"4D8428",0],[1,.35,.35,.35,-.59,5.84,.84,0,0,0,1,"4D8428",0],[2,.76,.25,.25,.15,6.85,0,.59,.389,.389,.59,"3F6D22",0],[1,.95,1.09,.57,-.6,4.9,-1.15,0,0,0,1,"FFFFFF",0],[1,.49,.57,.29,-.54,4.86,-1.36,0,0,0,1,"1D1A26",0],[1,.16,.16,.11,-.45,5.02,-1.47,0,0,0,1,"FFFFFF",1],[0,1,.21,.24,-.6,5.64,-1.24,0,0,.087,.996,"3F6D22",0],[1,.95,1.09,.57,.6,4.9,-1.15,0,0,0,1,"FFFFFF",0],[1,.49,.57,.29,.54,4.86,-1.36,0,0,0,1,"1D1A26",0],[1,.16,.16,.11,.63,5.02,-1.47,0,0,0,1,"FFFFFF",1],[0,1,.21,.24,.6,5.64,-1.24,0,0,-.087,.996,"3F6D22",0],[1,1.2,.7,.4,0,3.7,-1.32,0,0,0,1,"2A4A16",0],[1,.7,.35,.3,0,3.52,-1.42,0,0,0,1,"FF7A86",0],[2,1.7,.36,.36,-1.65,3.25,-.2,-.195,.493,-.68,.506,"5F9A35",0,"ArmL",-1.3,4,0],[1,.56,.56,.56,-2,2.5,-.4,0,0,0,1,"FFFFFF",0,"ArmL",-1.3,4,0],[2,1.7,.36,.36,1.65,3.25,-.2,.493,-.195,-.506,.68,"5F9A35",0,"ArmR",1.3,4,0],[1,.56,.56,.56,2,2.5,-.4,0,0,0,1,"FFFFFF",0,"ArmR",1.3,4,0]],rugelacho:[[1,2.3,1.4,6,0,.75,0,0,0,0,1,"F0D6A6",0],[2,.81,1.49,1.49,0,1.3,-2.47,.66,.66,-.255,.255,"F0D6A6",0],[1,1.49,1.49,1.49,0,1.54,-2.69,0,0,0,1,"F0D6A6",0],[2,.75,1.46,1.46,0,1.88,-2.83,.693,.693,-.142,.142,"F0D6A6",0],[1,1.46,1.46,1.46,0,2.15,-2.95,0,0,0,1,"F0D6A6",0],[2,.77,1.44,1.44,0,2.54,-2.97,-.513,-.486,.513,.486,"F0D6A6",0],[1,1.44,1.44,1.44,0,2.84,-2.99,0,0,0,1,"F0D6A6",0],[2,.88,1.41,1.41,0,3.26,-2.88,.085,-.085,.702,.702,"F0D6A6",0],[1,1.41,1.41,1.41,0,3.6,-2.8,0,0,0,1,"F0D6A6",0],[1,1.9,1.8,1.8,0,3.8,-2.8,0,0,0,1,"F0D6A6",0],[2,1.92,4.4,4.4,0,3,.6,0,0,1,0,"D9A257",0],[2,2.14,3.4,3.4,0,3,.6,0,0,1,0,"6B3A1C",0],[2,2.36,2.4,2.4,0,3,.6,0,0,1,0,"D9A257",0],[2,2.58,1.4,1.4,0,3,.6,0,0,1,0,"6B3A1C",0],[2,2.7,.6,.6,0,3,.6,0,0,1,0,"D9A257",0],[1,.3,.2,.3,.46,4.42,2.28,0,0,0,1,"FFF6E0",0],[1,.3,.2,.3,.69,5.17,.97,0,0,0,1,"FFF6E0",0],[1,.3,.2,.3,.59,4.9,-.51,0,0,0,1,"FFF6E0",0],[1,.3,.2,.3,.19,3.74,-1.47,0,0,0,1,"FFF6E0",0],[1,.3,.2,.3,-.3,2.23,-1.46,0,0,0,1,"FFF6E0",0],[1,.3,.2,.3,-.64,1.08,-.48,0,0,0,1,"FFF6E0",0],[1,.3,.2,.3,-.67,.84,1.01,0,0,0,1,"FFF6E0",0],[1,.3,.2,.3,-.37,1.61,2.31,0,0,0,1,"FFF6E0",0],[1,.3,.2,.3,.12,3.04,2.8,0,0,0,1,"FFF6E0",0],[2,1.28,.28,.28,-.6,5,-2.9,.526,.658,-.473,-.259,"E0BF88",0],[2,1.28,.28,.28,.6,5,-2.9,.658,.526,.259,.473,"E0BF88",0],[1,.9,.95,.8,-.8,5.8,-3,0,0,0,1,"FFFFFF",0],[1,.45,.5,.3,-.78,5.8,-3.34,0,0,0,1,"1D1A26",0],[1,.9,.95,.8,.8,5.8,-3,0,0,0,1,"FFFFFF",0],[1,.45,.5,.3,.78,5.8,-3.34,0,0,0,1,"1D1A26",0],[1,.27,.1,.1,-.45,3.68,-3.65,0,0,-.326,.946,"3A1720",0],[1,.27,.1,.1,-.23,3.54,-3.65,0,0,-.165,.986,"3A1720",0],[1,.27,.1,.1,0,3.5,-3.65,0,0,0,1,"3A1720",0],[1,.27,.1,.1,.23,3.54,-3.65,0,0,.165,.986,"3A1720",0],[1,.27,.1,.1,.45,3.68,-3.65,0,0,.326,.946,"3A1720",0]],shofar:[[2,1.4,.6,.6,-.75,1,0,0,0,.707,.707,"A9713D",0,"LegL",-.75,1.7,0],[1,1.02,.8,1.56,-.75,.42,-.24,0,0,0,1,"A9713D",0,"LegL",-.75,1.7,0],[0,.9,.22,1.44,-.75,.12,-.24,0,0,0,1,"FFFFFF",0,"LegL",-.75,1.7,0],[2,1.4,.6,.6,.75,1,0,0,0,.707,.707,"A9713D",0,"LegR",.75,1.7,0],[1,1.02,.8,1.56,.75,.42,-.24,0,0,0,1,"A9713D",0,"LegR",.75,1.7,0],[0,.9,.22,1.44,.75,.12,-.24,0,0,0,1,"FFFFFF",0,"LegR",.75,1.7,0],[2,5.4,2.7,2.7,0,4.3,0,0,0,.707,.707,"B9814A",0],[1,2.7,1.2,2.7,0,7,0,0,0,0,1,"C99358",0],[1,2.7,1,2.7,0,1.7,0,0,0,0,1,"A9713D",0],[2,.08,2.76,2.76,0,2.95,0,0,0,.707,.707,"9B6633",0],[2,.08,2.76,2.76,0,4.1,0,0,0,.707,.707,"9B6633",0],[2,.08,2.76,2.76,0,5.25,0,0,0,.707,.707,"9B6633",0],[2,.08,2.76,2.76,0,6.4,0,0,0,.707,.707,"9B6633",0],[1,1.15,1.32,.69,-.68,5.7,-1.2,0,0,0,1,"FFFFFF",0],[1,.6,.69,.35,-.61,5.65,-1.45,0,0,0,1,"1D1A26",0],[1,.2,.2,.14,-.49,5.85,-1.59,0,0,0,1,"FFFFFF",1],[0,1.21,.25,.29,-.68,6.6,-1.32,0,0,.052,.999,"5B3A1C",0],[1,1.15,1.32,.69,.68,5.7,-1.2,0,0,0,1,"FFFFFF",0],[1,.6,.69,.35,.61,5.65,-1.45,0,0,0,1,"1D1A26",0],[1,.2,.2,.14,.72,5.85,-1.59,0,0,0,1,"FFFFFF",1],[0,1.21,.25,.29,.68,6.6,-1.32,0,0,-.052,.999,"5B3A1C",0],[1,.5,.9,.5,0,4.9,-1.45,0,0,0,1,"A9713D",0],[1,1,.75,.4,0,4,-1.25,0,0,0,1,"3A1C10",0],[2,.93,.4,.4,.3,3.87,-1.73,.597,.191,-.378,.681,"D8C19A",0,"ArmR",1.3,4.3,0],[1,.4,.4,.4,.53,3.76,-1.99,0,0,0,1,"D8C19A",0,"ArmR",1.3,4.3,0],[2,.79,.49,.49,.83,3.7,-2.24,.643,.183,-.294,.683,"D8C19A",0,"ArmR",1.3,4.3,0],[1,.49,.49,.49,1.07,3.64,-2.43,0,0,0,1,"D8C19A",0,"ArmR",1.3,4.3,0],[2,.68,.58,.58,1.37,3.65,-2.6,.686,.178,-.172,.684,"D8C19A",0,"ArmR",1.3,4.3,0],[1,.58,.58,.58,1.6,3.65,-2.73,0,0,0,1,"D8C19A",0,"ArmR",1.3,4.3,0],[2,.63,.67,.67,1.9,3.72,-2.8,.707,.171,-.011,.686,"D8C19A",0,"ArmR",1.3,4.3,0],[1,.67,.67,.67,2.13,3.78,-2.87,0,0,0,1,"D8C19A",0,"ArmR",1.3,4.3,0],[2,.66,.76,.76,2.43,3.92,-2.86,.689,.148,.159,.691,"D8C19A",0,"ArmR",1.3,4.3,0],[1,.76,.76,.76,2.67,4.03,-2.86,0,0,0,1,"D8C19A",0,"ArmR",1.3,4.3,0],[2,.75,.85,.85,2.97,4.24,-2.77,.64,.106,.301,.699,"D8C19A",0,"ArmR",1.3,4.3,0],[1,.85,.85,.85,3.2,4.4,-2.7,0,0,0,1,"D8C19A",0,"ArmR",1.3,4.3,0],[2,.64,.97,.97,3.42,4.62,-2.63,.604,.153,.367,.69,"8A6A48",0,"ArmR",1.3,4.3,0],[1,.97,.97,.97,3.59,4.79,-2.57,0,0,0,1,"8A6A48",0,"ArmR",1.3,4.3,0],[2,.61,1.11,1.11,3.75,5.05,-2.53,.571,.255,.416,.66,"8A6A48",0,"ArmR",1.3,4.3,0],[1,1.11,1.11,1.11,3.87,5.25,-2.49,0,0,0,1,"8A6A48",0,"ArmR",1.3,4.3,0],[2,.62,1.25,1.25,3.97,5.54,-2.48,.553,.377,.441,.598,"8A6A48",0,"ArmR",1.3,4.3,0],[1,1.25,1.25,1.25,4.05,5.77,-2.47,0,0,0,1,"8A6A48",0,"ArmR",1.3,4.3,0],[2,.66,1.39,1.39,4.09,6.1,-2.49,.623,.569,.334,.42,"8A6A48",0,"ArmR",1.3,4.3,0],[1,1.39,1.39,1.39,4.13,6.35,-2.51,0,0,0,1,"8A6A48",0,"ArmR",1.3,4.3,0],[2,.73,1.53,1.53,4.11,6.71,-2.56,.69,.705,-.155,-.052,"8A6A48",0,"ArmR",1.3,4.3,0],[1,1.53,1.53,1.53,4.1,7,-2.6,0,0,0,1,"8A6A48",0,"ArmR",1.3,4.3,0],[2,.3,1.9,1.9,4.08,7.15,-2.62,.048,-.051,.73,.68,"5B4330",0,"ArmR",1.3,4.3,0],[2,.1,1.5,1.5,4.07,7.32,-2.64,.048,-.051,.73,.68,"1F140C",0,"ArmR",1.3,4.3,0],[2,2.97,.45,.45,1.95,4.3,-1.3,.561,.309,-.431,.636,"A9713D",0,"ArmR",1.3,4.3,0],[1,.75,.75,.75,2.6,4,-2.7,0,0,0,1,"C99358",0,"ArmR",1.3,4.3,0],[2,1.84,.45,.45,-1.95,4,-.25,.121,-.607,.697,-.363,"A9713D",0,"ArmL",-1.3,4.4,0],[1,.75,.75,.75,-2.6,3.4,-.5,0,0,0,1,"C99358",0,"ArmL",-1.3,4.4,0],[2,3.75,.55,.55,-2.85,4.75,-.7,.609,.661,-.36,-.251,"E6C087",0,"ArmL",-1.3,4.4,0],[1,.8,1.4,.8,-3.12,6.6,-.92,0,0,0,1,"E6C087",0,"ArmL",-1.3,4.4,0]],tartarugah:[[2,1.2,1,1,-1.5,.6,-1.4,0,0,.707,.707,"7CB35A",0,"LegL",-1.5,1.2,-1.4],[2,.45,1.12,1.12,-1.5,.23,-1.4,0,0,.707,.707,"5B8A40",0,"LegL",-1.5,1.2,-1.4],[2,1.2,1,1,1.5,.6,-1.4,0,0,.707,.707,"7CB35A",0,"LegR",1.5,1.2,-1.4],[2,.45,1.12,1.12,1.5,.23,-1.4,0,0,.707,.707,"5B8A40",0,"LegR",1.5,1.2,-1.4],[2,1.2,1,1,-1.5,.6,1.4,0,0,.707,.707,"7CB35A",0,"LegR",-1.5,1.2,1.4],[2,.45,1.12,1.12,-1.5,.23,1.4,0,0,.707,.707,"5B8A40",0,"LegR",-1.5,1.2,1.4],[2,1.2,1,1,1.5,.6,1.4,0,0,.707,.707,"7CB35A",0,"LegL",1.5,1.2,1.4],[2,.45,1.12,1.12,1.5,.23,1.4,0,0,.707,.707,"5B8A40",0,"LegL",1.5,1.2,1.4],[1,4.6,1.8,5,0,1.8,0,0,0,0,1,"5F9545",0],[1,4.2,1.2,4.6,0,1.3,0,0,0,0,1,"E8DCA0",0],[2,3,.3,.3,-1.7,3.9,-1.7,0,0,.707,.707,"9A6A3A",0],[2,3,.3,.3,-1.7,3.9,1.9,0,0,.707,.707,"9A6A3A",0],[2,3,.3,.3,1.7,3.9,-1.7,0,0,.707,.707,"9A6A3A",0],[2,3,.3,.3,1.7,3.9,1.9,0,0,.707,.707,"9A6A3A",0],[0,.12,2.3,3.3,-1.7,3.8,.1,0,0,0,1,"F7F0E0",0],[0,.12,2.3,3.3,1.7,3.8,.1,0,0,0,1,"F7F0E0",0],[0,3.3,2.3,.12,0,3.8,1.9,0,0,0,1,"F7F0E0",0],[2,4.6,.22,.22,-1.8,5.45,.1,.5,-.5,.5,.5,"9A6A3A",0],[2,4.6,.22,.22,-.9,5.45,.1,.5,-.5,.5,.5,"9A6A3A",0],[2,4.6,.22,.22,0,5.45,.1,.5,-.5,.5,.5,"9A6A3A",0],[2,4.6,.22,.22,.9,5.45,.1,.5,-.5,.5,.5,"9A6A3A",0],[2,4.6,.22,.22,1.8,5.45,.1,.5,-.5,.5,.5,"9A6A3A",0],[1,2,.25,.6,-1.14,5.65,-1.7,.021,.398,.048,.916,"3A8A3C",0],[1,2,.25,.6,1.48,5.65,-1.4,.038,.73,.036,.681,"4FAE4B",0],[1,2,.25,.6,-.8,5.65,-1.1,.049,.941,.017,.333,"3A8A3C",0],[1,2,.25,.6,-.43,5.65,-.8,.052,.996,-.004,-.07,"4FAE4B",0],[1,2,.25,.6,1.37,5.65,-.5,.046,.886,-.024,-.461,"3A8A3C",0],[1,2,.25,.6,-1.36,5.65,-.2,-.033,-.628,.041,.776,"4FAE4B",0],[1,2,.25,.6,.41,5.65,.1,-.014,-.267,.05,.962,"3A8A3C",0],[1,2,.25,.6,.83,5.65,.4,.007,.139,.052,.989,"4FAE4B",0],[1,2,.25,.6,-1.49,5.65,.7,.027,.522,.045,.851,"3A8A3C",0],[1,2,.25,.6,1.12,5.65,1,.043,.818,.03,.573,"4FAE4B",0],[1,2,.25,.6,.03,5.65,1.3,.051,.979,.01,.199,"3A8A3C",0],[1,2,.25,.6,-1.15,5.65,1.6,.051,.977,-.011,-.208,"4FAE4B",0],[1,2,.25,.6,1.48,5.65,1.9,-.043,-.813,.03,.58,"3A8A3C",0],[1,2,.25,.6,-.78,5.65,2.2,-.027,-.514,.045,.856,"4FAE4B",0],[2,.5,.06,.06,-1.2,5.15,-1.9,-.5,.5,.5,-.5,"FFFFFF",0],[1,.5,.5,.5,-1.2,4.7,-1.9,0,0,0,1,"E2353F",0],[2,.5,.06,.06,-.4,5.15,-1.9,-.5,.5,.5,-.5,"FFFFFF",0],[1,.5,.5,.5,-.4,4.7,-1.9,0,0,0,1,"FFB02E",0],[2,.5,.06,.06,.4,5.15,-1.9,-.5,.5,.5,-.5,"FFFFFF",0],[1,.5,.5,.5,.4,4.7,-1.9,0,0,0,1,"8B4FD1",0],[2,.5,.06,.06,1.2,5.15,-1.9,-.5,.5,.5,-.5,"FFFFFF",0],[1,.5,.5,.5,1.2,4.7,-1.9,0,0,0,1,"6BBF4B",0],[2,.65,1.08,1.08,0,1.96,-2.52,.546,.546,-.449,.449,"7CB35A",0],[1,1.08,1.08,1.08,0,2.01,-2.77,0,0,0,1,"7CB35A",0],[2,.55,1.05,1.05,0,2.2,-2.97,.647,.647,-.286,.286,"7CB35A",0],[1,1.05,1.05,1.05,0,2.34,-3.13,0,0,0,1,"7CB35A",0],[2,.65,1.02,1.02,0,2.66,-3.23,.7,.7,-.103,.103,"7CB35A",0],[1,1.02,1.02,1.02,0,2.9,-3.3,0,0,0,1,"7CB35A",0],[1,1.9,1.7,1.9,0,3.3,-3.5,0,0,0,1,"8CC468",0],[1,.75,.86,.45,-.5,3.7,-4.2,0,0,0,1,"FFFFFF",0],[1,.39,.45,.23,-.45,3.67,-4.37,0,0,0,1,"1D1A26",0],[1,.13,.13,.09,-.37,3.8,-4.46,0,0,0,1,"FFFFFF",1],[1,.75,.86,.45,.5,3.7,-4.2,0,0,0,1,"FFFFFF",0],[1,.39,.45,.23,.45,3.67,-4.37,0,0,0,1,"1D1A26",0],[1,.13,.13,.09,.52,3.8,-4.46,0,0,0,1,"FFFFFF",1],[1,.27,.1,.1,-.45,3.08,-4.35,0,0,-.326,.946,"3A1720",0],[1,.27,.1,.1,-.23,2.95,-4.35,0,0,-.165,.986,"3A1720",0],[1,.27,.1,.1,0,2.9,-4.35,0,0,0,1,"3A1720",0],[1,.27,.1,.1,.23,2.95,-4.35,0,0,.165,.986,"3A1720",0],[1,.27,.1,.1,.45,3.08,-4.35,0,0,.326,.946,"3A1720",0]],vaca:[[2,1.1,.75,.75,-.9,.85,0,0,0,.707,.707,"FFFFFF",0,"LegL",-.9,1.4,0],[1,1.27,.8,1.95,-.9,.42,-.3,0,0,0,1,"2D2433",0,"LegL",-.9,1.4,0],[0,1.13,.22,1.8,-.9,.12,-.3,0,0,0,1,"FFFFFF",0,"LegL",-.9,1.4,0],[2,1.1,.75,.75,.9,.85,0,0,0,.707,.707,"FFFFFF",0,"LegR",.9,1.4,0],[1,1.27,.8,1.95,.9,.42,-.3,0,0,0,1,"2D2433",0,"LegR",.9,1.4,0],[0,1.13,.22,1.8,.9,.12,-.3,0,0,0,1,"FFFFFF",0,"LegR",.9,1.4,0],[2,2.9,5,5,0,2.7,0,0,0,.707,.707,"D9482F",0],[2,.4,5.3,5.3,0,4.1,0,0,0,.707,.707,"B8361F",0],[2,.2,4.7,4.7,0,4.25,0,0,0,.707,.707,"7A4A24",0],[1,.65,.45,.5,-.94,4.4,.86,0,0,0,1,"F0DCB0",0],[1,.65,.45,.5,.12,4.4,-1.35,0,0,0,1,"5A2F1A",0],[1,.65,.45,.5,.88,4.4,1.14,0,0,0,1,"E6C25A",0],[1,.65,.45,.5,-1.5,4.4,-.26,0,0,0,1,"A83A28",0],[1,.65,.45,.5,1.35,4.4,-.86,0,0,0,1,"F0DCB0",0],[1,.65,.45,.5,-.44,4.4,1.62,0,0,0,1,"5A2F1A",0],[1,.65,.45,.5,-.81,4.4,-1.56,0,0,0,1,"E6C25A",0],[1,.65,.45,.5,1.73,4.4,.63,0,0,0,1,"A83A28",0],[1,.65,.45,.5,-1.77,4.4,.73,0,0,0,1,"F0DCB0",0],[1,.65,.45,.5,.85,4.4,-1.81,0,0,0,1,"5A2F1A",0],[1,.65,.45,.5,.62,4.4,1.98,0,0,0,1,"E6C25A",0],[1,.65,.45,.5,-1.87,4.4,-1.08,0,0,0,1,"A83A28",0],[2,1.4,.4,.4,-2.5,3.5,0,.5,-.5,.5,.5,"2D2433",0],[1,.9,.4,.9,-2.7,3.5,0,0,0,0,1,"2D2433",0],[2,1.4,.4,.4,2.5,3.5,0,.5,-.5,.5,.5,"2D2433",0],[1,.9,.4,.9,2.7,3.5,0,0,0,0,1,"2D2433",0],[1,2.6,2.4,2.4,0,5,.2,0,0,0,1,"FFFFFF",0],[1,2.5,2.3,2.3,0,6.8,-.3,0,0,0,1,"FFFFFF",0],[1,1.2,1.3,1,-.8,7.2,-.7,0,0,0,1,"2D2433",0],[1,2,1.2,1.2,0,6.2,-1.3,0,0,0,1,"FFB3BD",0],[1,.28,.35,.2,-.42,6.35,-1.86,0,0,0,1,"A85A68",0],[1,1.3,.7,.4,-1.7,7,0,0,0,.174,.985,"2D2433",0,"ArmL",-1.1,7.1,0],[2,.52,.41,.41,-1.01,7.85,-.07,-.162,-.657,.688,.261,"F0DCB0",0],[1,.41,.41,.41,-1.18,7.97,-.04,0,0,0,1,"F0DCB0",0],[2,.5,.32,.32,-1.29,8.19,-.03,-.319,-.57,.631,.419,"F0DCB0",0],[1,.32,.32,.32,-1.38,8.37,-.01,0,0,0,1,"F0DCB0",0],[2,.6,.24,.24,-1.39,8.67,0,.484,.516,-.505,-.495,"F0DCB0",0],[1,.24,.24,.24,-1.4,8.9,0,0,0,0,1,"F0DCB0",0],[1,.28,.35,.2,.42,6.35,-1.86,0,0,0,1,"A85A68",0],[1,1.3,.7,.4,1.7,7,0,0,0,-.174,.985,"2D2433",0,"ArmR",1.1,7.1,0],[2,.52,.41,.41,1.01,7.85,-.07,.657,.162,.261,.688,"F0DCB0",0],[1,.41,.41,.41,1.18,7.97,-.04,0,0,0,1,"F0DCB0",0],[2,.5,.32,.32,1.29,8.19,-.03,.57,.319,.419,.631,"F0DCB0",0],[1,.32,.32,.32,1.38,8.37,-.01,0,0,0,1,"F0DCB0",0],[2,.6,.24,.24,1.39,8.67,0,-.505,-.495,.484,.516,"F0DCB0",0],[1,.24,.24,.24,1.4,8.9,0,0,0,0,1,"F0DCB0",0],[1,.85,.98,.51,-.6,7.35,-1.25,0,0,0,1,"FFFFFF",0],[1,.44,.51,.26,-.54,7.32,-1.44,0,0,0,1,"1D1A26",0],[1,.14,.14,.1,-.46,7.46,-1.54,0,0,0,1,"FFFFFF",1],[1,.85,.98,.51,.6,7.35,-1.25,0,0,0,1,"FFFFFF",0],[1,.44,.51,.26,.54,7.32,-1.44,0,0,0,1,"1D1A26",0],[1,.14,.14,.1,.63,7.46,-1.54,0,0,0,1,"FFFFFF",1],[1,.24,.09,.09,-.4,5.91,-1.8,0,0,-.326,.946,"3A1720",0],[1,.24,.09,.09,-.2,5.79,-1.8,0,0,-.165,.986,"3A1720",0],[1,.24,.09,.09,0,5.75,-1.8,0,0,0,1,"3A1720",0],[1,.24,.09,.09,.2,5.79,-1.8,0,0,.165,.986,"3A1720",0],[1,.24,.09,.09,.4,5.91,-1.8,0,0,.326,.946,"3A1720",0],[2,3.03,.25,.25,1.9,5.8,-1.1,.672,.535,.221,.462,"9A6A3A",0],[1,.5,.8,.5,-1.3,6.4,1.6,0,0,0,1,"F2F2F2",2],[1,.5,.8,.5,-.9,7.2,1.6,0,0,0,1,"F2F2F2",2],[1,.5,.8,.5,-.5,8,1.6,0,0,0,1,"F2F2F2",2]],zizzini:[[2,1.7,.4,.4,-.8,1.15,0,0,0,.707,.707,"F5A623",0,"LegL",-.8,2,0],[1,.68,.8,1.04,-.8,.42,-.16,0,0,0,1,"F5A623",0,"LegL",-.8,2,0],[0,.6,.22,.96,-.8,.12,-.16,0,0,0,1,"FFFFFF",0,"LegL",-.8,2,0],[2,1.7,.4,.4,.8,1.15,0,0,0,.707,.707,"F5A623",0,"LegR",.8,2,0],[1,.68,.8,1.04,.8,.42,-.16,0,0,0,1,"F5A623",0,"LegR",.8,2,0],[0,.6,.22,.96,.8,.12,-.16,0,0,0,1,"FFFFFF",0,"LegR",.8,2,0],[1,3.8,4.2,4,0,4.2,0,0,0,0,1,"2856C8",0],[1,2.8,3.2,1.6,0,4,-1.4,0,0,0,1,"FFE08A",0],[1,2.8,2.7,2.7,0,7.2,-.5,0,0,0,1,"3570E8",0],[1,4.6,.4,1.2,-3.7,6.7,.3,0,0,-.276,.961,"2856C8",0,"WingL",-1.6,5.4,.2],[1,4.25,.4,1.2,-3.55,6.08,.42,0,0,-.199,.98,"3F8BFF",0,"WingL",-1.6,5.4,.2],[1,3.9,.4,1.2,-3.4,5.46,.54,0,0,-.122,.993,"5FF0E0",0,"WingL",-1.6,5.4,.2],[1,3.55,.4,1.2,-3.25,4.84,.66,0,0,-.044,.999,"FFD23F",0,"WingL",-1.6,5.4,.2],[1,3.2,.4,1.2,-3.1,4.22,.78,0,0,.035,.999,"FF9A1F",0,"WingL",-1.6,5.4,.2],[1,2.85,.4,1.2,-2.95,3.6,.9,0,0,.113,.994,"E2353F",0,"WingL",-1.6,5.4,.2],[1,4.6,.4,1.2,3.7,6.7,.3,0,0,.276,.961,"2856C8",0,"WingR",1.6,5.4,.2],[1,4.25,.4,1.2,3.55,6.08,.42,0,0,.199,.98,"3F8BFF",0,"WingR",1.6,5.4,.2],[1,3.9,.4,1.2,3.4,5.46,.54,0,0,.122,.993,"5FF0E0",0,"WingR",1.6,5.4,.2],[1,3.55,.4,1.2,3.25,4.84,.66,0,0,.044,.999,"FFD23F",0,"WingR",1.6,5.4,.2],[1,3.2,.4,1.2,3.1,4.22,.78,0,0,-.035,.999,"FF9A1F",0,"WingR",1.6,5.4,.2],[1,2.85,.4,1.2,2.95,3.6,.9,0,0,-.113,.994,"E2353F",0,"WingR",1.6,5.4,.2],[2,.73,1.01,1.01,0,7.06,-1.96,.47,.47,-.528,.528,"FFB02E",0],[1,1.01,1.01,1.01,0,7.02,-2.25,0,0,0,1,"FFB02E",0],[2,.56,.84,.84,0,6.9,-2.5,.372,.372,-.602,.602,"FFB02E",0],[1,.84,.84,.84,0,6.8,-2.7,0,0,0,1,"FFB02E",0],[2,.5,.66,.66,0,6.59,-2.84,.205,.205,-.677,.677,"FFB02E",0],[1,.66,.66,.66,0,6.43,-2.95,0,0,0,1,"FFB02E",0],[2,.59,.49,.49,0,6.13,-2.98,-.523,.476,.523,-.476,"FFB02E",0],[1,.49,.49,.49,0,5.9,-3,0,0,0,1,"FFB02E",0],[1,1,1.15,.6,-.75,7.7,-1.65,0,0,0,1,"FFFFFF",0],[1,.52,.6,.3,-.68,7.66,-1.87,0,0,0,1,"1D1A26",0],[1,.17,.17,.12,-.57,7.83,-1.99,0,0,0,1,"FFFFFF",1],[0,1.05,.22,.25,-.75,8.48,-1.75,0,0,-.122,.993,"1B3F96",0],[1,1,1.15,.6,.75,7.7,-1.65,0,0,0,1,"FFFFFF",0],[1,.52,.6,.3,.68,7.66,-1.87,0,0,0,1,"1D1A26",0],[1,.17,.17,.12,.77,7.83,-1.99,0,0,0,1,"FFFFFF",1],[0,1.05,.22,.25,.75,8.48,-1.75,0,0,.122,.993,"1B3F96",0],[2,1.9,.26,.26,-.75,8.75,-.2,-.125,-.64,.696,.3,"FFD23F",0],[1,.65,.65,.65,-1.5,9.3,0,0,0,0,1,"FF9A1F",1],[2,1.68,.26,.26,-.37,8.93,-.2,-.192,-.51,.68,.49,"FFD23F",0],[1,.65,.65,.65,-.75,9.65,0,0,0,0,1,"FF9A1F",1],[2,1.84,.26,.26,0,9.1,-.2,.077,-.077,.703,.703,"FFD23F",0],[1,.65,.65,.65,0,10,0,0,0,0,1,"FF9A1F",1],[2,1.68,.26,.26,.38,8.93,-.2,.51,.192,.49,.68,"FFD23F",0],[1,.65,.65,.65,.75,9.65,0,0,0,0,1,"FF9A1F",1],[2,1.9,.26,.26,.75,8.75,-.2,.64,.125,.3,.696,"FFD23F",0],[1,.65,.65,.65,1.5,9.3,0,0,0,0,1,"FF9A1F",1],[1,.7,.35,3.6,-1.4,3.4,3,.185,-.237,-.046,.952,"E2353F",0,"Tail",0,3.8,1.6],[1,.7,.35,3.6,-.7,3.4,3,.189,-.12,-.023,.974,"FFD23F",0,"Tail",0,3.8,1.6],[1,.7,.35,3.6,0,3.4,3,.191,0,0,.982,"5FF0E0",0,"Tail",0,3.8,1.6],[1,.7,.35,3.6,.7,3.4,3,.189,.12,.023,.974,"FFD23F",0,"Tail",0,3.8,1.6],[1,.7,.35,3.6,1.4,3.4,3,.185,.237,.046,.952,"E2353F",0,"Tail",0,3.8,1.6]]};var ah=.5;function Tr(i={}){let t=new An({vertexColors:!0,...i});return t.onBeforeCompile=e=>{e.vertexShader=`attribute float glow;varying float vGlow;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vGlow=glow;`),e.fragmentShader=`varying float vGlow;
`+e.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,diffuseColor.rgb*1.15,vGlow);
#include <opaque_fragment>`)},t}var t0={"":Tr(),Golden:Tr({color:"#ffd75e",emissive:"#7a5200"}),Diamond:Tr({color:"#c9f4ff",emissive:"#2f6f8f"}),Honey:Tr({color:"#ffab3d",emissive:"#6b2f00"}),Ocean:Tr({color:"#5f9bff",emissive:"#0c2f9a"}),Rainbow:Tr({color:"#ffffff",emissive:"#ff0000"}),Shadow:new fn({color:"#1a2438"})};function Kf(i){t0.Rainbow.color.setHSL(i*.25%1,.75,.75),t0.Rainbow.emissive.setHSL(i*.25%1,.9,.24)}var oh=new Lt,Rx=new Qt,Dx=new an,$f=new I,Jf=new I,Lx=new Lt("#ffffff");function Ix(i,t,e){if(i===1)return e?new Gn(.5,t>1.6?8:6,t>1.6?6:4):t>1.9?new Gn(.5,16,12):t>.7?new Gn(.5,10,8):new Gn(.5,6,5);if(i===2)return new mr(.5,.5,1,e?6:t>1.2?18:8).rotateZ(-Math.PI/2);if(i===3){let n=new Oe,s=.5,r=[-s,-s,-s],o=[s,-s,-s],a=[s,-s,s],c=[-s,-s,s],l=[s,s,s],h=[-s,s,s];return n.setAttribute("position",new Ae(new Float32Array([r,o,a,r,a,c,c,a,l,c,l,h,r,h,l,r,l,o,o,l,a,r,c,h].flat()),3)),n.computeVertexNormals(),n}return new dn(1,1,1)}function jf(i,t,e){let n=Ix(i[0],Math.max(i[1],i[2],i[3]),t);n.index&&(n=n.toNonIndexed()),n.deleteAttribute("uv"),Jf.set(i[1],i[2],i[3]).multiplyScalar(ah),$f.set(i[4]-e[0],i[5]-e[1],i[6]-e[2]).multiplyScalar(ah),n.applyMatrix4(Rx.compose($f,Dx.set(i[7],i[8],i[9],i[10]).normalize(),Jf)),oh.set("#"+i[11]),i[12]&2&&oh.lerp(Lx,.35);let s=n.attributes.position.count,r=new Float32Array(s*3),o=new Float32Array(s).fill(i[12]&1);for(let a=0;a<s;a++)oh.toArray(r,a*3);return n.setAttribute("color",new Ae(r,3)),n.setAttribute("glow",new Ae(o,1)),n}var e0=new Map;function ch(i,t){let e=i+(t?"-":"+"),n=e0.get(e);return n||(n=go(rh[i].map(s=>jf(s,t,[0,0,0]))),n.computeBoundingBox(),n.computeBoundingSphere(),e0.set(e,n)),n}function Px(i){let t=e0.get(i);if(t)return t;let e=new Map;for(let n of rh[i]){let s=n.length>13?n.slice(13).join():"";e.has(s)||e.set(s,[]),e.get(s).push(n)}return t=[...e].map(([n,s])=>{let r=n?s[0].slice(14):[0,0,0];return{limb:n?s[0][13]:"",at:r.map(o=>o*ah),g:go(s.map(o=>jf(o,!1,r)))}}),e0.set(i,t),t}var Qf=i=>ch(i,!0).boundingBox.max.y;var Ms=class{constructor(t,e="",n=!1,s=!0){this.id=t,this.moving=n,this.group=new qe,this.phase=Math.random()*6,this.limbs=[];let r=t0[e]||t0[""];if(n)for(let o of Px(t)){let a=new ae(o.g,r);a.castShadow=s,a.position.set(...o.at),this.group.add(a),o.limb&&this.limbs.push([o.limb,a])}else this.mesh=new ae(ch(t,!1),r),this.mesh.castShadow=s,this.group.add(this.mesh);this.low=!1}detail(t){this.mesh&&t!==this.low&&(this.low=t,this.mesh.geometry=ch(this.id,t))}animate(t,e){this.phase+=t*(e?8.5:2.6);let n=this.phase,s=Math.sin(n),r=this.group;if(this.mesh){this.mesh.scale.y=1+s*.025,this.mesh.rotation.y=Math.sin(n*.4)*.16;return}r.children[0].parent.userData.bob=e?Math.abs(s)*.14:0;for(let[o,a]of this.limbs){let c=e?s*.6:0;o==="LegL"?a.rotation.x=c:o==="LegR"?a.rotation.x=-c:o==="ArmL"?a.rotation.x=-c*.7:o==="ArmR"?a.rotation.x=c*.5:o==="Spin"?a.rotation.y=n*.7:o==="Tail"?a.rotation.y=Math.sin(n*.9)*.35:o==="WingL"?a.rotation.z=Math.sin(n*1.6)*.45:o==="WingR"?a.rotation.z=-Math.sin(n*1.6)*.45:o==="Jaw"?a.rotation.x=-Math.max(0,s)*.25:o==="Trunk"?a.rotation.x=s*.12:o==="Flame"&&(a.scale.y=1+Math.sin(n*2.3+a.position.x*9)*.2)}}};function lh(i){return i instanceof Uint8Array||ArrayBuffer.isView(i)&&i.constructor.name==="Uint8Array"}function Cr(i,t=""){if(!Number.isSafeInteger(i)||i<0){let e=t&&`"${t}" `;throw new Error(`${e}expected integer >= 0, got ${i}`)}}function Ce(i,t,e=""){let n=lh(i),s=i==null?void 0:i.length,r=t!==void 0;if(!n||r&&s!==t){let o=e&&`"${e}" `,a=r?` of length ${t}`:"",c=n?`length=${s}`:`type=${typeof i}`;throw new Error(o+"expected Uint8Array"+a+", got "+c)}return i}function hh(i,t=!0){if(i.destroyed)throw new Error("Hash instance has been destroyed");if(t&&i.finished)throw new Error("Hash#digest() has already been called")}function ed(i,t){Ce(i,void 0,"digestInto() output");let e=t.outputLen;if(i.length<e)throw new Error('"digestInto() output" expected to be of length >='+e)}function Mo(...i){for(let t=0;t<i.length;t++)i[t].fill(0)}function n0(i){return new DataView(i.buffer,i.byteOffset,i.byteLength)}function Zn(i,t){return i<<32-t|i>>>t}var nd=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",Bx=Array.from({length:256},(i,t)=>t.toString(16).padStart(2,"0"));function $n(i){if(Ce(i),nd)return i.toHex();let t="";for(let e=0;e<i.length;e++)t+=Bx[i[e]];return t}var bi={_0:48,_9:57,A:65,F:70,a:97,f:102};function td(i){if(i>=bi._0&&i<=bi._9)return i-bi._0;if(i>=bi.A&&i<=bi.F)return i-(bi.A-10);if(i>=bi.a&&i<=bi.f)return i-(bi.a-10)}function si(i){if(typeof i!="string")throw new Error("hex string expected, got "+typeof i);if(nd)return Uint8Array.fromHex(i);let t=i.length,e=t/2;if(t%2)throw new Error("hex string expected, got unpadded hex of length "+t);let n=new Uint8Array(e);for(let s=0,r=0;s<e;s++,r+=2){let o=td(i.charCodeAt(r)),a=td(i.charCodeAt(r+1));if(o===void 0||a===void 0){let c=i[r]+i[r+1];throw new Error('hex string expected, got non-hex character "'+c+'" at index '+r)}n[s]=o*16+a}return n}function $i(...i){let t=0;for(let n=0;n<i.length;n++){let s=i[n];Ce(s),t+=s.length}let e=new Uint8Array(t);for(let n=0,s=0;n<i.length;n++){let r=i[n];e.set(r,s),s+=r.length}return e}function id(i,t={}){let e=(s,r)=>i(r).update(s).digest(),n=i(void 0);return e.outputLen=n.outputLen,e.blockLen=n.blockLen,e.create=s=>i(s),Object.assign(e,t),Object.freeze(e)}function So(i=32){let t=typeof globalThis=="object"?globalThis.crypto:null;if(typeof(t==null?void 0:t.getRandomValues)!="function")throw new Error("crypto.getRandomValues must be defined");return t.getRandomValues(new Uint8Array(i))}var sd=i=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,i])});function rd(i,t,e){return i&t^~i&e}function od(i,t,e){return i&t^i&e^t&e}var i0=class{constructor(t,e,n,s){Ut(this,"blockLen");Ut(this,"outputLen");Ut(this,"padOffset");Ut(this,"isLE");Ut(this,"buffer");Ut(this,"view");Ut(this,"finished",!1);Ut(this,"length",0);Ut(this,"pos",0);Ut(this,"destroyed",!1);this.blockLen=t,this.outputLen=e,this.padOffset=n,this.isLE=s,this.buffer=new Uint8Array(t),this.view=n0(this.buffer)}update(t){hh(this),Ce(t);let{view:e,buffer:n,blockLen:s}=this,r=t.length;for(let o=0;o<r;){let a=Math.min(s-this.pos,r-o);if(a===s){let c=n0(t);for(;s<=r-o;o+=s)this.process(c,o);continue}n.set(t.subarray(o,o+a),this.pos),this.pos+=a,o+=a,this.pos===s&&(this.process(e,0),this.pos=0)}return this.length+=t.length,this.roundClean(),this}digestInto(t){hh(this),ed(t,this),this.finished=!0;let{buffer:e,view:n,blockLen:s,isLE:r}=this,{pos:o}=this;e[o++]=128,Mo(this.buffer.subarray(o)),this.padOffset>s-o&&(this.process(n,0),o=0);for(let u=o;u<s;u++)e[u]=0;n.setBigUint64(s-8,BigInt(this.length*8),r),this.process(n,0);let a=n0(t),c=this.outputLen;if(c%4)throw new Error("_sha2: outputLen must be aligned to 32bit");let l=c/4,h=this.get();if(l>h.length)throw new Error("_sha2: outputLen bigger than state");for(let u=0;u<l;u++)a.setUint32(4*u,h[u],r)}digest(){let{buffer:t,outputLen:e}=this;this.digestInto(t);let n=t.slice(0,e);return this.destroy(),n}_cloneInto(t){t||(t=new this.constructor),t.set(...this.get());let{blockLen:e,buffer:n,length:s,finished:r,destroyed:o,pos:a}=this;return t.destroyed=o,t.finished=r,t.length=s,t.pos=a,s%e&&t.buffer.set(n),t}clone(){return this._cloneInto()}},Ai=Uint32Array.from([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]);var Ux=Uint32Array.from([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),Ji=new Uint32Array(64),uh=class extends i0{constructor(t){super(64,t,8,!1)}get(){let{A:t,B:e,C:n,D:s,E:r,F:o,G:a,H:c}=this;return[t,e,n,s,r,o,a,c]}set(t,e,n,s,r,o,a,c){this.A=t|0,this.B=e|0,this.C=n|0,this.D=s|0,this.E=r|0,this.F=o|0,this.G=a|0,this.H=c|0}process(t,e){for(let u=0;u<16;u++,e+=4)Ji[u]=t.getUint32(e,!1);for(let u=16;u<64;u++){let f=Ji[u-15],d=Ji[u-2],g=Zn(f,7)^Zn(f,18)^f>>>3,x=Zn(d,17)^Zn(d,19)^d>>>10;Ji[u]=x+Ji[u-7]+g+Ji[u-16]|0}let{A:n,B:s,C:r,D:o,E:a,F:c,G:l,H:h}=this;for(let u=0;u<64;u++){let f=Zn(a,6)^Zn(a,11)^Zn(a,25),d=h+f+rd(a,c,l)+Ux[u]+Ji[u]|0,x=(Zn(n,2)^Zn(n,13)^Zn(n,22))+od(n,s,r)|0;h=l,l=c,c=a,a=o+d|0,o=r,r=s,s=n,n=d+x|0}n=n+this.A|0,s=s+this.B|0,r=r+this.C|0,o=o+this.D|0,a=a+this.E|0,c=c+this.F|0,l=l+this.G|0,h=h+this.H|0,this.set(n,s,r,o,a,c,l,h)}roundClean(){Mo(Ji)}destroy(){this.set(0,0,0,0,0,0,0,0),Mo(this.buffer)}},fh=class extends uh{constructor(){super(32);Ut(this,"A",Ai[0]|0);Ut(this,"B",Ai[1]|0);Ut(this,"C",Ai[2]|0);Ut(this,"D",Ai[3]|0);Ut(this,"E",Ai[4]|0);Ut(this,"F",Ai[5]|0);Ut(this,"G",Ai[6]|0);Ut(this,"H",Ai[7]|0)}};var wo=id(()=>new fh,sd(1));var ph=BigInt(0),dh=BigInt(1);function mh(i,t=""){if(typeof i!="boolean"){let e=t&&`"${t}" `;throw new Error(e+"expected boolean, got type="+typeof i)}return i}function Nx(i){if(typeof i=="bigint"){if(!zx(i))throw new Error("positive bigint expected, got "+i)}else Cr(i);return i}function ad(i){if(typeof i!="string")throw new Error("hex string expected, got "+typeof i);return i===""?ph:BigInt("0x"+i)}function Rr(i){return ad($n(i))}function gh(i){return ad($n(Ox(Ce(i)).reverse()))}function s0(i,t){Cr(t),i=Nx(i);let e=si(i.toString(16).padStart(t*2,"0"));if(e.length!==t)throw new Error("number too large");return e}function xh(i,t){return s0(i,t).reverse()}function Ox(i){return Uint8Array.from(i)}function cd(i){return Uint8Array.from(i,(t,e)=>{let n=t.charCodeAt(0);if(t.length!==1||n>127)throw new Error(`string contains non-ASCII character "${i[e]}" with code ${n} at position ${e}`);return n})}var zx=i=>typeof i=="bigint"&&ph<=i;function yh(i){let t;for(t=0;i>ph;i>>=dh,t+=1);return t}var r0=i=>(dh<<BigInt(i))-dh;function o0(i,t={},e={}){if(!i||typeof i!="object")throw new Error("expected valid options object");function n(r,o,a){let c=i[r];if(a&&c===void 0)return;let l=typeof c;if(l!==o||c===null)throw new Error(`param "${r}" is invalid: expected ${o}, got ${l}`)}let s=(r,o)=>Object.entries(r).forEach(([a,c])=>n(a,c,o));s(t,!1),s(e,!0)}function _h(i){let t=new WeakMap;return(e,...n)=>{let s=t.get(e);if(s!==void 0)return s;let r=i(e,...n);return t.set(e,r),r}}var tn=BigInt(0),Je=BigInt(1),Ss=BigInt(2),ud=BigInt(3),fd=BigInt(4),dd=BigInt(5),kx=BigInt(7),pd=BigInt(8),Vx=BigInt(9),md=BigInt(16);function Jn(i,t){let e=i%t;return e>=tn?e:t+e}function xn(i,t,e){let n=i;for(;t-- >tn;)n*=n,n%=e;return n}function ld(i,t){if(i===tn)throw new Error("invert: expected non-zero number");if(t<=tn)throw new Error("invert: expected positive modulus, got "+t);let e=Jn(i,t),n=t,s=tn,r=Je,o=Je,a=tn;for(;e!==tn;){let l=n/e,h=n%e,u=s-o*l,f=r-a*l;n=e,e=h,s=o,r=a,o=u,a=f}if(n!==Je)throw new Error("invert: does not exist");return Jn(s,t)}function Fh(i,t,e){if(!i.eql(i.sqr(t),e))throw new Error("Cannot find square root")}function gd(i,t){let e=(i.ORDER+Je)/fd,n=i.pow(t,e);return Fh(i,n,t),n}function Hx(i,t){let e=(i.ORDER-dd)/pd,n=i.mul(t,Ss),s=i.pow(n,e),r=i.mul(t,s),o=i.mul(i.mul(r,Ss),s),a=i.mul(r,i.sub(o,i.ONE));return Fh(i,a,t),a}function Gx(i){let t=Dr(i),e=xd(i),n=e(t,t.neg(t.ONE)),s=e(t,n),r=e(t,t.neg(n)),o=(i+kx)/md;return(a,c)=>{let l=a.pow(c,o),h=a.mul(l,n),u=a.mul(l,s),f=a.mul(l,r),d=a.eql(a.sqr(h),c),g=a.eql(a.sqr(u),c);l=a.cmov(l,h,d),h=a.cmov(f,u,g);let x=a.eql(a.sqr(h),c),m=a.cmov(l,h,x);return Fh(a,m,c),m}}function xd(i){if(i<ud)throw new Error("sqrt is not defined for small field");let t=i-Je,e=0;for(;t%Ss===tn;)t/=Ss,e++;let n=Ss,s=Dr(i);for(;hd(s,n)===1;)if(n++>1e3)throw new Error("Cannot find square root: probably non-prime P");if(e===1)return gd;let r=s.pow(n,t),o=(t+Je)/Ss;return function(c,l){if(c.is0(l))return l;if(hd(c,l)!==1)throw new Error("Cannot find square root");let h=e,u=c.mul(c.ONE,r),f=c.pow(l,t),d=c.pow(l,o);for(;!c.eql(f,c.ONE);){if(c.is0(f))return c.ZERO;let g=1,x=c.sqr(f);for(;!c.eql(x,c.ONE);)if(g++,x=c.sqr(x),g===h)throw new Error("Cannot find square root");let m=Je<<BigInt(h-g-1),p=c.pow(u,m);h=g,u=c.sqr(p),f=c.mul(f,u),d=c.mul(d,p)}return d}}function Wx(i){return i%fd===ud?gd:i%pd===dd?Hx:i%md===Vx?Gx(i):xd(i)}var Xx=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function yd(i){let t={ORDER:"bigint",BYTES:"number",BITS:"number"},e=Xx.reduce((n,s)=>(n[s]="function",n),t);return o0(i,e),i}function qx(i,t,e){if(e<tn)throw new Error("invalid exponent, negatives unsupported");if(e===tn)return i.ONE;if(e===Je)return t;let n=i.ONE,s=t;for(;e>tn;)e&Je&&(n=i.mul(n,s)),s=i.sqr(s),e>>=Je;return n}function bh(i,t,e=!1){let n=new Array(t.length).fill(e?i.ZERO:void 0),s=t.reduce((o,a,c)=>i.is0(a)?o:(n[c]=o,i.mul(o,a)),i.ONE),r=i.inv(s);return t.reduceRight((o,a,c)=>i.is0(a)?o:(n[c]=i.mul(o,n[c]),i.mul(o,a)),r),n}function hd(i,t){let e=(i.ORDER-Je)/Ss,n=i.pow(t,e),s=i.eql(n,i.ONE),r=i.eql(n,i.ZERO),o=i.eql(n,i.neg(i.ONE));if(!s&&!r&&!o)throw new Error("invalid Legendre symbol result");return s?1:r?0:-1}function Yx(i,t){t!==void 0&&Cr(t);let e=t!==void 0?t:i.toString(2).length,n=Math.ceil(e/8);return{nBitLength:e,nByteLength:n}}var vh=class{constructor(t,e={}){Ut(this,"ORDER");Ut(this,"BITS");Ut(this,"BYTES");Ut(this,"isLE");Ut(this,"ZERO",tn);Ut(this,"ONE",Je);Ut(this,"_lengths");Ut(this,"_sqrt");Ut(this,"_mod");var o;if(t<=tn)throw new Error("invalid field: expected ORDER > 0, got "+t);let n;this.isLE=!1,e!=null&&typeof e=="object"&&(typeof e.BITS=="number"&&(n=e.BITS),typeof e.sqrt=="function"&&(this.sqrt=e.sqrt),typeof e.isLE=="boolean"&&(this.isLE=e.isLE),e.allowedLengths&&(this._lengths=(o=e.allowedLengths)==null?void 0:o.slice()),typeof e.modFromBytes=="boolean"&&(this._mod=e.modFromBytes));let{nBitLength:s,nByteLength:r}=Yx(t,n);if(r>2048)throw new Error("invalid field: expected ORDER of <= 2048 bytes");this.ORDER=t,this.BITS=s,this.BYTES=r,this._sqrt=void 0,Object.preventExtensions(this)}create(t){return Jn(t,this.ORDER)}isValid(t){if(typeof t!="bigint")throw new Error("invalid field element: expected bigint, got "+typeof t);return tn<=t&&t<this.ORDER}is0(t){return t===tn}isValidNot0(t){return!this.is0(t)&&this.isValid(t)}isOdd(t){return(t&Je)===Je}neg(t){return Jn(-t,this.ORDER)}eql(t,e){return t===e}sqr(t){return Jn(t*t,this.ORDER)}add(t,e){return Jn(t+e,this.ORDER)}sub(t,e){return Jn(t-e,this.ORDER)}mul(t,e){return Jn(t*e,this.ORDER)}pow(t,e){return qx(this,t,e)}div(t,e){return Jn(t*ld(e,this.ORDER),this.ORDER)}sqrN(t){return t*t}addN(t,e){return t+e}subN(t,e){return t-e}mulN(t,e){return t*e}inv(t){return ld(t,this.ORDER)}sqrt(t){return this._sqrt||(this._sqrt=Wx(this.ORDER)),this._sqrt(this,t)}toBytes(t){return this.isLE?xh(t,this.BYTES):s0(t,this.BYTES)}fromBytes(t,e=!1){Ce(t);let{_lengths:n,BYTES:s,isLE:r,ORDER:o,_mod:a}=this;if(n){if(!n.includes(t.length)||t.length>s)throw new Error("Field.fromBytes: expected "+n+" bytes, got "+t.length);let l=new Uint8Array(s);l.set(t,r?0:l.length-t.length),t=l}if(t.length!==s)throw new Error("Field.fromBytes: expected "+s+" bytes, got "+t.length);let c=r?gh(t):Rr(t);if(a&&(c=Jn(c,o)),!e&&!this.isValid(c))throw new Error("invalid field element: outside of range 0..ORDER");return c}invertBatch(t){return bh(this,t)}cmov(t,e,n){return n?e:t}};function Dr(i,t={}){return new vh(i,t)}function _d(i){if(typeof i!="bigint")throw new Error("field order must be bigint");let t=i.toString(2).length;return Math.ceil(t/8)}function Zx(i){let t=_d(i);return t+Math.ceil(t/2)}function vd(i,t,e=!1){Ce(i);let n=i.length,s=_d(t),r=Zx(t);if(n<16||n<r||n>1024)throw new Error("expected "+r+"-1024 bytes of input, got "+n);let o=e?gh(i):Rr(i),a=Jn(o,t-Je)+Je;return e?xh(a,s):s0(a,s)}var Lr=BigInt(0),ws=BigInt(1);function Eo(i,t){let e=t.negate();return i?e:t}function wh(i,t){let e=bh(i.Fp,t.map(n=>n.Z));return t.map((n,s)=>i.fromAffine(n.toAffine(e[s])))}function Md(i,t){if(!Number.isSafeInteger(i)||i<=0||i>t)throw new Error("invalid window size, expected [1.."+t+"], got W="+i)}function Ah(i,t){Md(i,t);let e=Math.ceil(t/i)+1,n=2**(i-1),s=2**i,r=r0(i),o=BigInt(i);return{windows:e,windowSize:n,mask:r,maxNumber:s,shiftBy:o}}function Fd(i,t,e){let{windowSize:n,mask:s,maxNumber:r,shiftBy:o}=e,a=Number(i&s),c=i>>o;a>n&&(a-=r,c+=ws);let l=t*n,h=l+Math.abs(a)-1,u=a===0,f=a<0,d=t%2!==0;return{nextN:c,offset:h,isZero:u,isNeg:f,isNegF:d,offsetF:l}}var Mh=new WeakMap,Sd=new WeakMap;function Sh(i){return Sd.get(i)||1}function bd(i){if(i!==Lr)throw new Error("invalid wNAF")}var a0=class{constructor(t,e){Ut(this,"BASE");Ut(this,"ZERO");Ut(this,"Fn");Ut(this,"bits");this.BASE=t.BASE,this.ZERO=t.ZERO,this.Fn=t.Fn,this.bits=e}_unsafeLadder(t,e,n=this.ZERO){let s=t;for(;e>Lr;)e&ws&&(n=n.add(s)),s=s.double(),e>>=ws;return n}precomputeWindow(t,e){let{windows:n,windowSize:s}=Ah(e,this.bits),r=[],o=t,a=o;for(let c=0;c<n;c++){a=o,r.push(a);for(let l=1;l<s;l++)a=a.add(o),r.push(a);o=a.double()}return r}wNAF(t,e,n){if(!this.Fn.isValid(n))throw new Error("invalid scalar");let s=this.ZERO,r=this.BASE,o=Ah(t,this.bits);for(let a=0;a<o.windows;a++){let{nextN:c,offset:l,isZero:h,isNeg:u,isNegF:f,offsetF:d}=Fd(n,a,o);n=c,h?r=r.add(Eo(f,e[d])):s=s.add(Eo(u,e[l]))}return bd(n),{p:s,f:r}}wNAFUnsafe(t,e,n,s=this.ZERO){let r=Ah(t,this.bits);for(let o=0;o<r.windows&&n!==Lr;o++){let{nextN:a,offset:c,isZero:l,isNeg:h}=Fd(n,o,r);if(n=a,!l){let u=e[c];s=s.add(h?u.negate():u)}}return bd(n),s}getPrecomputes(t,e,n){let s=Mh.get(e);return s||(s=this.precomputeWindow(e,t),t!==1&&(typeof n=="function"&&(s=n(s)),Mh.set(e,s))),s}cached(t,e,n){let s=Sh(t);return this.wNAF(s,this.getPrecomputes(s,t,n),e)}unsafe(t,e,n,s){let r=Sh(t);return r===1?this._unsafeLadder(t,e,s):this.wNAFUnsafe(r,this.getPrecomputes(r,t,n),e,s)}createCache(t,e){Md(e,this.bits),Sd.set(t,e),Mh.delete(t)}hasCache(t){return Sh(t)!==1}};function wd(i,t,e,n){let s=t,r=i.ZERO,o=i.ZERO;for(;e>Lr||n>Lr;)e&ws&&(r=r.add(s)),n&ws&&(o=o.add(s)),s=s.double(),e>>=ws,n>>=ws;return{p1:r,p2:o}}function Ad(i,t,e){if(t){if(t.ORDER!==i)throw new Error("Field.ORDER must match order: Fp == p, Fn == n");return yd(t),t}else return Dr(i,{isLE:e})}function Ed(i,t,e={},n){if(n===void 0&&(n=i==="edwards"),!t||typeof t!="object")throw new Error(`expected valid ${i} CURVE object`);for(let c of["p","n","h"]){let l=t[c];if(!(typeof l=="bigint"&&l>Lr))throw new Error(`CURVE.${c} must be positive bigint`)}let s=Ad(t.p,e.Fp,n),r=Ad(t.n,e.Fn,n),a=["Gx","Gy","a",i==="weierstrass"?"b":"d"];for(let c of a)if(!s.isValid(t[c]))throw new Error(`CURVE.${c} must be valid field element of CURVE.Fp`);return t=Object.freeze(Object.assign({},t)),{CURVE:t,Fp:s,Fn:r}}function Eh(i,t){return function(n){let s=i(n);return{secretKey:s,publicKey:t(s)}}}var Td=(i,t)=>(i+(i>=0?t:-t)/Jx)/t;function $x(i,t,e){let[[n,s],[r,o]]=t,a=Td(o*i,e),c=Td(-s*i,e),l=i-a*n-c*r,h=-a*s-c*o,u=l<To,f=h<To;u&&(l=-l),f&&(h=-h);let d=r0(Math.ceil(yh(e)/2))+l0;if(l<To||l>=d||h<To||h>=d)throw new Error("splitScalar (endomorphism): failed, k="+i);return{k1neg:u,k1:l,k2neg:f,k2:h}}var To=BigInt(0),l0=BigInt(1),Jx=BigInt(2),c0=BigInt(3),Kx=BigInt(4);function Cd(i,t={}){let e=Ed("weierstrass",i,t),{Fp:n,Fn:s}=e,r=e.CURVE,{h:o,n:a}=r;o0(t,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object"});let{endo:c}=t;if(c&&(!n.is0(r.a)||typeof c.beta!="bigint"||!Array.isArray(c.basises)))throw new Error('invalid endo: expected "beta": bigint and "basises": array');let l=Qx(n,s);function h(){if(!n.isOdd)throw new Error("compression is not supported: Field does not have .isOdd()")}function u(U,R,k){let{x:z,y:Z}=R.toAffine(),V=n.toBytes(z);if(mh(k,"isCompressed"),k){h();let j=!n.isOdd(Z);return $i(jx(j),V)}else return $i(Uint8Array.of(4),V,n.toBytes(Z))}function f(U){Ce(U,void 0,"Point");let{publicKey:R,publicKeyUncompressed:k}=l,z=U.length,Z=U[0],V=U.subarray(1);if(z===R&&(Z===2||Z===3)){let j=n.fromBytes(V);if(!n.isValid(j))throw new Error("bad point: is not on curve, wrong x");let et=x(j),nt;try{nt=n.sqrt(et)}catch(Y){let Q=Y instanceof Error?": "+Y.message:"";throw new Error("bad point: is not on curve, sqrt error"+Q)}h();let pt=n.isOdd(nt);return(Z&1)===1!==pt&&(nt=n.neg(nt)),{x:j,y:nt}}else if(z===k&&Z===4){let j=n.BYTES,et=n.fromBytes(V.subarray(0,j)),nt=n.fromBytes(V.subarray(j,j*2));if(!m(et,nt))throw new Error("bad point: is not on curve");return{x:et,y:nt}}else throw new Error(`bad point: got length ${z}, expected compressed=${R} or uncompressed=${k}`)}let d=t.toBytes||u,g=t.fromBytes||f;function x(U){let R=n.sqr(U),k=n.mul(R,U);return n.add(n.add(k,n.mul(U,r.a)),r.b)}function m(U,R){let k=n.sqr(R),z=x(U);return n.eql(k,z)}if(!m(r.Gx,r.Gy))throw new Error("bad curve params: generator point");let p=n.mul(n.pow(r.a,c0),Kx),A=n.mul(n.sqr(r.b),BigInt(27));if(n.is0(n.add(p,A)))throw new Error("bad curve params: a or b");function M(U,R,k=!1){if(!n.isValid(R)||k&&n.is0(R))throw new Error(`bad point coordinate ${U}`);return R}function F(U){if(!(U instanceof v))throw new Error("Weierstrass Point expected")}function L(U){if(!c||!c.basises)throw new Error("no endo");return $x(U,c.basises,s.ORDER)}let E=_h((U,R)=>{let{X:k,Y:z,Z}=U;if(n.eql(Z,n.ONE))return{x:k,y:z};let V=U.is0();R==null&&(R=V?n.ONE:n.inv(Z));let j=n.mul(k,R),et=n.mul(z,R),nt=n.mul(Z,R);if(V)return{x:n.ZERO,y:n.ZERO};if(!n.eql(nt,n.ONE))throw new Error("invZ was invalid");return{x:j,y:et}}),S=_h(U=>{if(U.is0()){if(t.allowInfinityPoint&&!n.is0(U.Y))return;throw new Error("bad point: ZERO")}let{x:R,y:k}=U.toAffine();if(!n.isValid(R)||!n.isValid(k))throw new Error("bad point: x or y not field elements");if(!m(R,k))throw new Error("bad point: equation left != right");if(!U.isTorsionFree())throw new Error("bad point: not in prime-order subgroup");return!0});function T(U,R,k,z,Z){return k=new v(n.mul(k.X,U),k.Y,k.Z),R=Eo(z,R),k=Eo(Z,k),R.add(k)}let O=class O{constructor(R,k,z){Ut(this,"X");Ut(this,"Y");Ut(this,"Z");this.X=M("x",R),this.Y=M("y",k,!0),this.Z=M("z",z),Object.freeze(this)}static CURVE(){return r}static fromAffine(R){let{x:k,y:z}=R||{};if(!R||!n.isValid(k)||!n.isValid(z))throw new Error("invalid affine point");if(R instanceof O)throw new Error("projective point not allowed");return n.is0(k)&&n.is0(z)?O.ZERO:new O(k,z,n.ONE)}static fromBytes(R){let k=O.fromAffine(g(Ce(R,void 0,"point")));return k.assertValidity(),k}static fromHex(R){return O.fromBytes(si(R))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(R=8,k=!0){return C.createCache(this,R),k||this.multiply(c0),this}assertValidity(){S(this)}hasEvenY(){let{y:R}=this.toAffine();if(!n.isOdd)throw new Error("Field doesn't support isOdd");return!n.isOdd(R)}equals(R){F(R);let{X:k,Y:z,Z}=this,{X:V,Y:j,Z:et}=R,nt=n.eql(n.mul(k,et),n.mul(V,Z)),pt=n.eql(n.mul(z,et),n.mul(j,Z));return nt&&pt}negate(){return new O(this.X,n.neg(this.Y),this.Z)}double(){let{a:R,b:k}=r,z=n.mul(k,c0),{X:Z,Y:V,Z:j}=this,et=n.ZERO,nt=n.ZERO,pt=n.ZERO,Mt=n.mul(Z,Z),Y=n.mul(V,V),Q=n.mul(j,j),rt=n.mul(Z,V);return rt=n.add(rt,rt),pt=n.mul(Z,j),pt=n.add(pt,pt),et=n.mul(R,pt),nt=n.mul(z,Q),nt=n.add(et,nt),et=n.sub(Y,nt),nt=n.add(Y,nt),nt=n.mul(et,nt),et=n.mul(rt,et),pt=n.mul(z,pt),Q=n.mul(R,Q),rt=n.sub(Mt,Q),rt=n.mul(R,rt),rt=n.add(rt,pt),pt=n.add(Mt,Mt),Mt=n.add(pt,Mt),Mt=n.add(Mt,Q),Mt=n.mul(Mt,rt),nt=n.add(nt,Mt),Q=n.mul(V,j),Q=n.add(Q,Q),Mt=n.mul(Q,rt),et=n.sub(et,Mt),pt=n.mul(Q,Y),pt=n.add(pt,pt),pt=n.add(pt,pt),new O(et,nt,pt)}add(R){F(R);let{X:k,Y:z,Z}=this,{X:V,Y:j,Z:et}=R,nt=n.ZERO,pt=n.ZERO,Mt=n.ZERO,Y=r.a,Q=n.mul(r.b,c0),rt=n.mul(k,V),ot=n.mul(z,j),_t=n.mul(Z,et),Ct=n.add(k,z),Et=n.add(V,j);Ct=n.mul(Ct,Et),Et=n.add(rt,ot),Ct=n.sub(Ct,Et),Et=n.add(k,Z);let Wt=n.add(V,et);return Et=n.mul(Et,Wt),Wt=n.add(rt,_t),Et=n.sub(Et,Wt),Wt=n.add(z,Z),nt=n.add(j,et),Wt=n.mul(Wt,nt),nt=n.add(ot,_t),Wt=n.sub(Wt,nt),Mt=n.mul(Y,Et),nt=n.mul(Q,_t),Mt=n.add(nt,Mt),nt=n.sub(ot,Mt),Mt=n.add(ot,Mt),pt=n.mul(nt,Mt),ot=n.add(rt,rt),ot=n.add(ot,rt),_t=n.mul(Y,_t),Et=n.mul(Q,Et),ot=n.add(ot,_t),_t=n.sub(rt,_t),_t=n.mul(Y,_t),Et=n.add(Et,_t),rt=n.mul(ot,Et),pt=n.add(pt,rt),rt=n.mul(Wt,Et),nt=n.mul(Ct,nt),nt=n.sub(nt,rt),rt=n.mul(Ct,ot),Mt=n.mul(Wt,Mt),Mt=n.add(Mt,rt),new O(nt,pt,Mt)}subtract(R){return this.add(R.negate())}is0(){return this.equals(O.ZERO)}multiply(R){let{endo:k}=t;if(!s.isValidNot0(R))throw new Error("invalid scalar: out of range");let z,Z,V=j=>C.cached(this,j,et=>wh(O,et));if(k){let{k1neg:j,k1:et,k2neg:nt,k2:pt}=L(R),{p:Mt,f:Y}=V(et),{p:Q,f:rt}=V(pt);Z=Y.add(rt),z=T(k.beta,Mt,Q,j,nt)}else{let{p:j,f:et}=V(R);z=j,Z=et}return wh(O,[z,Z])[0]}multiplyUnsafe(R){let{endo:k}=t,z=this;if(!s.isValid(R))throw new Error("invalid scalar: out of range");if(R===To||z.is0())return O.ZERO;if(R===l0)return z;if(C.hasCache(this))return this.multiply(R);if(k){let{k1neg:Z,k1:V,k2neg:j,k2:et}=L(R),{p1:nt,p2:pt}=wd(O,z,V,et);return T(k.beta,nt,pt,Z,j)}else return C.unsafe(z,R)}toAffine(R){return E(this,R)}isTorsionFree(){let{isTorsionFree:R}=t;return o===l0?!0:R?R(O,this):C.unsafe(this,a).is0()}clearCofactor(){let{clearCofactor:R}=t;return o===l0?this:R?R(O,this):this.multiplyUnsafe(o)}isSmallOrder(){return this.multiplyUnsafe(o).is0()}toBytes(R=!0){return mh(R,"isCompressed"),this.assertValidity(),d(O,this,R)}toHex(R=!0){return $n(this.toBytes(R))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}};Ut(O,"BASE",new O(r.Gx,r.Gy,n.ONE)),Ut(O,"ZERO",new O(n.ZERO,n.ONE,n.ZERO)),Ut(O,"Fp",n),Ut(O,"Fn",s);let v=O,_=s.BITS,C=new a0(v,t.endo?Math.ceil(_/2):_);return v.BASE.precompute(8),v}function jx(i){return Uint8Array.of(i?2:3)}function Qx(i,t){return{secretKey:t.BYTES,publicKey:1+i.BYTES,publicKeyUncompressed:1+2*i.BYTES,publicKeyHasPrefix:!0,signature:2*t.BYTES}}var f0={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),n:BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),Gy:BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")},ty={beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),basises:[[BigInt("0x3086d221a7d46bcde86c90e49284eb15"),-BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],[BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]},ey=BigInt(0),Th=BigInt(2);function ny(i){let t=f0.p,e=BigInt(3),n=BigInt(6),s=BigInt(11),r=BigInt(22),o=BigInt(23),a=BigInt(44),c=BigInt(88),l=i*i*i%t,h=l*l*i%t,u=xn(h,e,t)*h%t,f=xn(u,e,t)*h%t,d=xn(f,Th,t)*l%t,g=xn(d,s,t)*d%t,x=xn(g,r,t)*g%t,m=xn(x,a,t)*x%t,p=xn(m,c,t)*m%t,A=xn(p,a,t)*x%t,M=xn(A,e,t)*h%t,F=xn(M,o,t)*g%t,L=xn(F,n,t)*l%t,E=xn(L,Th,t);if(!h0.eql(h0.sqr(E),i))throw new Error("Cannot find square root");return E}var h0=Dr(f0.p,{sqrt:ny}),Ir=Cd(f0,{Fp:h0,endo:ty});var Rd={};function u0(i,...t){let e=Rd[i];if(e===void 0){let n=wo(cd(i));e=$i(n,n),Rd[i]=e}return wo($i(e,...t))}var Rh=i=>i.toBytes(!0).slice(1),Dh=i=>i%Th===ey;function Ch(i){let{Fn:t,BASE:e}=Ir,n=t.fromBytes(i),s=e.multiply(n);return{scalar:Dh(s.y)?n:t.neg(n),bytes:Rh(s)}}function Ld(i){let t=h0;if(!t.isValidNot0(i))throw new Error("invalid x: Fail if x ≥ p");let e=t.create(i*i),n=t.create(e*i+BigInt(7)),s=t.sqrt(n);Dh(s)||(s=t.neg(s));let r=Ir.fromAffine({x:i,y:s});return r.assertValidity(),r}var Co=Rr;function Id(...i){return Ir.Fn.create(Co(u0("BIP0340/challenge",...i)))}function Dd(i){return Ch(i).bytes}function iy(i,t,e=So(32)){let{Fn:n}=Ir,s=Ce(i,void 0,"message"),{bytes:r,scalar:o}=Ch(t),a=Ce(e,32,"auxRand"),c=n.toBytes(o^Co(u0("BIP0340/aux",a))),l=u0("BIP0340/nonce",c,r,s),{bytes:h,scalar:u}=Ch(l),f=Id(h,r,s),d=new Uint8Array(64);if(d.set(h,0),d.set(n.toBytes(n.create(u+f*o)),32),!Pd(d,s,r))throw new Error("sign: Invalid signature produced");return d}function Pd(i,t,e){let{Fp:n,Fn:s,BASE:r}=Ir,o=Ce(i,64,"signature"),a=Ce(t,void 0,"message"),c=Ce(e,32,"publicKey");try{let l=Ld(Co(c)),h=Co(o.subarray(0,32));if(!n.isValidNot0(h))return!1;let u=Co(o.subarray(32,64));if(!s.isValidNot0(u))return!1;let f=Id(s.toBytes(h),Rh(l),a),d=r.multiplyUnsafe(u).add(l.multiplyUnsafe(s.neg(f))),{x:g,y:x}=d.toAffine();return!(d.is0()||!Dh(x)||g!==h)}catch{return!1}}var Pr=(()=>{let e=(n=So(48))=>vd(n,f0.n);return{keygen:Eh(e,Dd),getPublicKey:Dd,sign:iy,verify:Pd,Point:Ir,utils:{randomSecretKey:e,taggedHash:u0,lift_x:Ld,pointToBytes:Rh},lengths:{secretKey:32,publicKey:32,publicKeyHasPrefix:!1,signature:64,seed:48}}})();var u5=new TextDecoder("utf-8"),sy=new TextEncoder;function ry(i){if(i.length!==64)return!1;for(let t=0;t<64;t++){let e=i.charCodeAt(t);if(isNaN(e)||e<48||e>102||e>57&&e<97)return!1}return!0}var Br=Symbol("verified"),oy=i=>i instanceof Object;function ay(i){if(!oy(i)||typeof i.kind!="number"||typeof i.content!="string"||typeof i.created_at!="number"||typeof i.pubkey!="string"||!ry(i.pubkey)||!Array.isArray(i.tags))return!1;for(let t=0;t<i.tags.length;t++){let e=i.tags[t];if(!Array.isArray(e))return!1;for(let n=0;n<e.length;n++)if(typeof e[n]!="string")return!1}return!0}var cy=class{generateSecretKey(){return Pr.utils.randomSecretKey()}getPublicKey(i){return $n(Pr.getPublicKey(i))}finalizeEvent(i,t){let e=i;return e.pubkey=$n(Pr.getPublicKey(t)),e.id=Lh(e),e.sig=$n(Pr.sign(si(Lh(e)),t)),e[Br]=!0,e}verifyEvent(i){if(typeof i[Br]=="boolean")return i[Br];try{let t=Lh(i);if(t!==i.id)return i[Br]=!1,!1;let e=Pr.verify(si(i.sig),si(t),si(i.pubkey));return i[Br]=e,e}catch{return i[Br]=!1,!1}}};function ly(i){if(!ay(i))throw new Error("can't serialize event with wrong or missing properties");return JSON.stringify([0,i.pubkey,i.created_at,i.kind,i.tags,i.content])}function Lh(i){let t=wo(sy.encode(ly(i)));return $n(t)}var d0=new cy,Bd=d0.generateSecretKey,d5=d0.getPublicKey,Ud=d0.finalizeEvent,p5=d0.verifyEvent;var hy=["wss://relay.damus.io","wss://nos.lol","wss://relay.primal.net","wss://nostr.mom","wss://offchain.pub"],Nd=21987,uy="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",m0=6,fy=85,dy=1400,py=9e3,Od=9e3,my=75e3,kd=()=>Array.from(crypto.getRandomValues(new Uint8Array(6)),i=>uy[i%32]).join(""),g0=i=>String(i||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,6),Ih=i=>{let t="";for(let e of i)t+=String.fromCharCode(e);return btoa(t)},zd=i=>Uint8Array.from(atob(i),t=>t.charCodeAt(0)),p0=class{constructor(t,e,n,s={}){this.code=t,this.me=e,this.on=n,this.opts=s,this.id=Ih(crypto.getRandomValues(new Uint8Array(9))),this.since=Date.now(),this.peers=new Map,this.socks=[],this.seen=new Set,this.left=new Set,this.n=0,this.closed=!1,this.sk=Bd(),this.lastBus=0,this.lastPos=0,this.lastInfo=0,this.infoStr="",this.ready=this.start()}async start(){let t=new TextEncoder,e=await crypto.subtle.importKey("raw",t.encode(this.code),"PBKDF2",!1,["deriveBits"]),n=new Uint8Array(await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:t.encode("shlep-a-brainrot-room-1"),iterations:2e5},e,512));this.key=await crypto.subtle.importKey("raw",n.slice(0,32),"AES-GCM",!1,["encrypt","decrypt"]),this.topic=[...n.slice(32,48)].map(s=>s.toString(16).padStart(2,"0")).join(""),!this.closed&&(this.relays=(this.opts.relays||hy).map(s=>({url:s,wait:1e3})),this.relays.forEach(s=>this.connect(s)),this.timer=setInterval(()=>this.tick(),40))}get online(){return this.socks.some(t=>t.readyState===1)}connect(t){if(this.closed)return;let e;try{e=new WebSocket(t.url)}catch{return}t.ws=e,this.socks.push(e),e.onopen=()=>{t.wait=1e3,e.send(JSON.stringify(["REQ","room",{kinds:[Nd],"#t":[this.topic],since:Math.floor(Date.now()/1e3)-5}])),this.lastBus=0},e.onmessage=n=>{let s;try{s=JSON.parse(n.data)}catch{return}s[0]==="EVENT"&&s[2]&&this.receive(s[2])},e.onclose=()=>{this.socks=this.socks.filter(n=>n!==e),!this.closed&&t.ws===e&&(t.timer=setTimeout(()=>this.connect(t),t.wait=Math.min(3e4,t.wait*2)))},e.onerror=()=>{try{e.close()}catch{}}}wake(){for(let t of this.relays||[]){clearTimeout(t.timer);let e=t.ws;if(t.wait=1e3,this.connect(t),e){this.socks=this.socks.filter(n=>n!==e);try{e.close()}catch{}}}}async bus(t){if(!this.key)return;let e=crypto.getRandomValues(new Uint8Array(12)),n=new TextEncoder().encode(JSON.stringify({...t,from:this.id,n:++this.n})),s=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:e},this.key,n)),r=Ud({kind:Nd,created_at:Math.floor(Date.now()/1e3),tags:[["t",this.topic]],content:Ih(e)+"."+Ih(s)},this.sk),o=JSON.stringify(["EVENT",r]);for(let a of this.socks)a.readyState===1&&a.send(o)}async receive(t){if(this.seen.has(t.id)||typeof t.content!="string"||t.content.length>4e4)return;this.seen.add(t.id),this.seen.size>800&&this.seen.delete(this.seen.values().next().value);let e;try{let[n,s]=t.content.split(".");e=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:zd(n)},this.key,zd(s))))}catch{return}!e||typeof e.from!="string"||e.from===this.id||this.closed||e.to&&e.to!==this.id||this.handle(e,!1)}handle(t,e){let n=this.peers.get(t.from);if(t.t==="bye"){this.left.add(t.from),n&&this.drop(n);return}if(!this.left.has(t.from)){if(t.t==="full"){Date.now()-this.since<6e4&&this.on.full();return}if(!n){if(t.t!=="state"&&t.t!=="offer")return;if(this.peers.size>=m0-1){t.t==="state"&&+t.since>this.since&&Date.now()-(this.saidFull||0)>1500&&(this.saidFull=Date.now(),this.bus({t:"full",to:t.from}));return}n={id:t.from,since:+t.since||Date.now(),n:0,tries:0,seen:Date.now(),direct:!1,info:null},this.peers.set(n.id,n),this.lastBus=0}if((e||!n.direct||t.t!=="state")&&(n.seen=Date.now()),t.t==="state"){if(!e){if((t.n<=n.n||n.direct)&&!(t.info&&!n.info))return;n.n=t.n}t.since&&(n.since=+t.since||n.since),t.info&&(n.info=t.info,this.on.info(n)),Array.isArray(t.pos)&&(n.pos=t.pos,this.on.pos(n))}else t.t==="offer"?this.answer(n,t):t.t==="answer"?n.pc&&n.attempt===t.a&&n.pc.signalingState==="have-local-offer"&&n.pc.setRemoteDescription({type:"answer",sdp:t.sdp}).catch(()=>{}):this.on.msg(n,t)}}makePc(t){t.pc&&(t.pc.onconnectionstatechange=null,t.pc.close());let e=t.pc=new RTCPeerConnection({iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}]});return t.direct=!1,t.began=Date.now(),e.onconnectionstatechange=()=>{t.pc===e&&/failed|closed/.test(e.connectionState)&&this.lost(t)},e}lost(t){t.direct&&(t.tries=0),t.direct=!1,t.ch=null,t.pc&&(t.pc.onconnectionstatechange=null,t.pc.close(),t.pc=null),t.next=Date.now()+1500,t.n=0,this.lastBus=0}channel(t,e){let n=()=>{t.ch=e,t.direct=!0,t.infoSent=""};e.onopen=n,e.readyState==="open"&&n(),e.onclose=()=>{t.ch===e&&this.lost(t)},e.onmessage=s=>{let r;try{r=JSON.parse(s.data)}catch{return}r&&this.peers.get(t.id)===t&&(r.from=t.id,this.handle(r,!0))}}gathered(t){return new Promise(e=>{if(t.iceGatheringState==="complete")return e();let n=setTimeout(e,2500);t.onicegatheringstatechange=()=>{t.iceGatheringState==="complete"&&(clearTimeout(n),e())}})}async offer(t){t.tries++;let e=this.makePc(t);t.attempt=++this.n;try{this.channel(t,e.createDataChannel("game")),await e.setLocalDescription(await e.createOffer()),await this.gathered(e),t.pc===e&&this.bus({t:"offer",to:t.id,a:t.attempt,sdp:e.localDescription.sdp,since:this.since})}catch{}}async answer(t,e){if(t.attempt&&e.a<=t.attempt&&t.pc)return;let n=this.makePc(t);t.attempt=e.a,n.ondatachannel=s=>this.channel(t,s.channel);try{await n.setRemoteDescription({type:"offer",sdp:e.sdp}),await n.setLocalDescription(await n.createAnswer()),await this.gathered(n),t.pc===n&&this.bus({t:"answer",to:t.id,a:e.a,sdp:n.localDescription.sdp})}catch{}}tick(){let t=Date.now(),{info:e,pos:n}=this.me(),s=JSON.stringify(e),r=[];for(let o of[...this.peers.values()]){if(t-o.seen>my){this.drop(o);continue}if(o.direct&&t-o.seen>Od&&this.lost(o),o.away=t-o.seen>Od,o.direct&&o.ch&&o.ch.readyState==="open"){if(o.ch.bufferedAmount<9e4&&t-(o.posAt||0)>=fy){o.posAt=t;let a={t:"state",pos:n};o.infoSent!==s&&t-(o.infoAt||0)>250&&(a.info=e,a.since=this.since,o.infoSent=s,o.infoAt=t),o.ch.send(JSON.stringify(a))}}else{r.push(o);let a=o.tries<3?12e3:6e4;!this.opts.noDirect&&!o.away&&this.id<o.id&&t>(o.next||0)&&(!o.pc||t-o.began>11e3)&&(o.next=t+a,this.offer(o))}}this.online&&t-this.lastBus>(r.some(o=>!o.away)||!this.peers.size&&t-this.since<15e3?dy:py)&&(this.lastBus=t,this.bus({t:"state",info:e,pos:n,since:this.since}))}send(t,e){for(let n of e?[e]:this.peers.values())n.direct&&n.ch&&n.ch.readyState==="open"?n.ch.send(JSON.stringify(t)):this.bus({...t,to:n.id})}drop(t){this.peers.delete(t.id),t.pc&&(t.pc.onconnectionstatechange=null,t.pc.close()),this.on.gone(t)}leave(){if(this.closed)return;this.send({t:"bye"});let t=this.bus({t:"bye"});this.closed=!0,clearInterval(this.timer);let e=()=>setTimeout(()=>{for(let n of this.peers.values())n.pc&&n.pc.close();for(let n of this.socks)n.close()},400);Promise.resolve(t).then(e,e)}};var Es={skin:["#ffd9b0","#e8b482","#c68642","#8d5524","#ffcf33","#7fd7ff","#8be08b"],shirt:["#f2483f","#2f8bff","#35b94f","#ffb81f","#8f5bff","#ff7ac0","#20283a","#f4f7ff"],legs:["#2b3a55","#3d3d44","#7a5230","#35b94f","#f4f7ff","#f2483f"],hat:["none","kippah","cap","tophat","party","spikes"]};function gy(){let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d");t.fillStyle="#1c2230",t.beginPath(),t.ellipse(21,25,4.5,7,0,0,7),t.ellipse(43,25,4.5,7,0,0,7),t.fill(),t.fillStyle="#fff",t.fillRect(19,20,3,4),t.fillRect(41,20,3,4),t.strokeStyle="#1c2230",t.lineWidth=4,t.lineCap="round",t.beginPath(),t.arc(32,36,12,.35,Math.PI-.35),t.stroke();let e=new qi(i);return e.colorSpace=Be,e}var Ph=null,Ro=class{constructor(t,e,n){this.group=new qe,this.phase=0,this.swing=0,this.set(t,e,n)}set(t,e,n){this.tag&&this.tag.userData.dispose(),this.group.traverse(o=>{o.isMesh&&o.geometry.dispose()}),this.group.clear(),Ph=Ph||new fn({map:gy(),transparent:!0});let s=(o,a,c)=>{let l=new pn;o(l);let h=l.mesh();return h.position.set(a,c,0),this.group.add(h),h};this.armL=s(o=>o.box(0,-.7,0,.46,.85,.5,t.shirt).box(0,-1.05,0,.44,.35,.48,t.skin),-.74,1.95),this.armR=s(o=>o.box(0,-.7,0,.46,.85,.5,t.shirt).box(0,-1.05,0,.44,.35,.48,t.skin),.74,1.95),this.legL=s(o=>o.box(0,-1,0,.48,1,.52,t.legs),-.26,1),this.legR=s(o=>o.box(0,-1,0,.48,1,.52,t.legs),.26,1),s(o=>{o.box(0,1,0,1,1.1,.54,t.shirt).cyl(0,2.1,0,.42,.72,t.skin,{seg:10});let a=t.hat;if(a==="cap"&&o.cyl(0,2.7,0,.47,.25,t.shirt,{seg:10}).box(0,2.72,.5,.7,.1,.5,t.shirt),a==="tophat"&&o.cyl(0,2.76,0,.7,.1,"#20283a").cyl(0,2.84,0,.43,.75,"#20283a").cyl(0,2.88,0,.45,.15,"#f2483f"),a==="kippah"&&o.cyl(0,2.76,-.08,.34,.12,"#2f8bff",{r2:.2,seg:12}).cyl(0,2.75,-.08,.37,.05,"#ffffff",{seg:12}),a==="party"&&o.cyl(0,2.75,0,.38,.95,"#ff4fa0",{r2:0,seg:10}).ball(0,3.7,0,.14,"#ffcf33").cyl(0,2.95,0,.32,.12,"#5ff0e0",{r2:.27,seg:10}),a==="spikes")for(let c=0;c<5;c++)o.cyl(0,2.72-Math.abs(c-2)*.05,-.36+c*.18,.18,.5,"#ff7ac0",{r2:0,seg:5});if(n){let c=a==="tophat"||a==="party"?3.65:a==="none"?2.84:a==="kippah"?2.9:3.2;o.cyl(0,c,0,.42,.2,"#ffcf33");for(let l=0;l<6;l++)o.cyl(Math.cos(l*1.047)*.36,c+.2,Math.sin(l*1.047)*.36,.11,.28,"#ffcf33",{r2:0,seg:4})}},0,0);let r=new ae(new Hn(.66,.66),Ph);r.position.set(0,2.44,.43),this.group.add(r),e?(this.tag=Xn([[e,"#ffffff",40]],3.6),this.tag.position.y=n?4.4:3.9,this.group.add(this.tag)):this.tag=null}animate(t,e,n){this.swing+=((n?0:Math.min(1,e/9))-this.swing)*Math.min(1,t*12),this.phase+=t*(5+e*.75);let s=Math.sin(this.phase)*.95*this.swing;this.legL.rotation.x=s,this.legR.rotation.x=-s,n?this.armL.rotation.x=this.armR.rotation.x=-2.7:(this.armL.rotation.x=-s,this.armR.rotation.x=s)}};var Vd=/PlayStation/i.test(navigator.userAgent)||/[?&]ps4\b/.test(location.search),xy={cross:0,circle:1,square:2,triangle:3,l1:4,r1:5,l2:6,r2:7,share:8,options:9,l3:10,r3:11,up:12,down:13,left:14,right:15,touchpad:17},yy={square:0,cross:1,circle:2,triangle:3,l1:4,r1:5,l2:6,r2:7,share:8,options:9,l3:10,r3:11,touchpad:13},_e={connected:!1,id:"",x:0,y:0,rx:0,ry:0,held:{},was:{},navAt:0,navDir:"",lastPress:-1e9,lastRaw:"",poll(){this.was=this.held,this.held={},this.x=this.y=this.rx=this.ry=0;let i=[];try{i=navigator.getGamepads?navigator.getGamepads():navigator.webkitGetGamepads?navigator.webkitGetGamepads():[]}catch{}let t=null;for(let o=0;o<(i?i.length:0);o++)if(i[o]&&i[o].connected!==!1){t=i[o];break}if(this.connected=!!t,!t)return;this.id=t.id||"";let e=t.mapping!=="standard"&&!Vd&&/054c|sony|wireless controller|dualshock/i.test(this.id),n=e?yy:xy,s=o=>{let a=t.buttons[o];return!!a&&(typeof a=="object"?a.pressed||a.value>.5:a>.5)};for(let o in n)s(n[o])&&(this.held[o]=!0);for(let o=0;o<t.buttons.length;o++)s(o)&&(this.lastRaw="button "+o);let r=o=>{let a=t.axes[o]||0,c=Math.abs(a);return c<.18?0:Math.sign(a)*Math.min(1,(c-.18)/.72)};if(this.x=r(0),this.y=-r(1),this.rx=r(2),this.ry=r(e?5:3),e&&t.axes.length>9&&Math.abs(t.axes[9])<=1.01){let o=Math.round((t.axes[9]+1)*3.5);(o===7||o<=1)&&(this.held.up=!0),o>=1&&o<=3&&(this.held.right=!0),o>=3&&o<=5&&(this.held.down=!0),o>=5&&o<=7&&(this.held.left=!0)}for(let o in this.held)this.was[o]||(this.lastPress=performance.now())},hit(...i){return i.some(t=>this.held[t]&&!this.was[t])},down(...i){return i.some(t=>this.held[t])},get active(){return!!(this.x||this.y||this.rx||this.ry||Object.keys(this.held).length)},get dx(){return(this.held.right?1:0)-(this.held.left?1:0)||this.x},get dy(){return(this.held.up?1:0)-(this.held.down?1:0)||this.y},nav(i){let t=this.dx,e=this.dy,n=Math.max(Math.abs(t),Math.abs(e))<.5?"":Math.abs(t)>Math.abs(e)?t>0?"right":"left":e>0?"up":"down";return n?n!==this.navDir?(this.navDir=n,this.navAt=i+380,n):i>=this.navAt?(this.navAt=i+130,n):"":(this.navDir="","")}},Hd={el:null,root:null,index:-1,items(i){return[...i.querySelectorAll("button, input[type=range]")].filter(t=>!t.disabled&&t.getClientRects().length)},focus(i){if(this.el&&this.el!==i&&this.el.classList.remove("padfocus"),this.el=i,!!i){i.classList.add("padfocus");try{i.focus()}catch{}if(i.scrollIntoView)try{i.scrollIntoView({block:"nearest",inline:"nearest"})}catch{}}},clear(){this.focus(null),this.root=null,this.index=-1},ensure(i){let t=this.items(i),e=this.root===i&&this.el?t.indexOf(this.el):-1;return e>=0?(this.index=e,t):this.root===i&&this.index>=0&&t.length?(this.focus(t[Math.min(this.index,t.length-1)]),t):(this.root=i,this.focus(t.find(n=>/\b(primary|hot)\b/.test(n.className))||t[0]||null),t)},move(i,t){let e=this.ensure(i),n=this.el;if(!n)return;if(n.type==="range"&&(t==="left"||t==="right")){n.value=+n.value+(t==="right"?1:-1)*(+n.step||1);let h=document.createEvent("Event");h.initEvent("input",!0,!1),n.dispatchEvent(h);return}let s=h=>{let u=h.getBoundingClientRect();return{x:u.left+u.width/2,y:u.top+u.height/2,r:u}},r=s(n),o=t==="left"||t==="right",a=t==="right"||t==="down"?1:-1,c=null,l=1/0;for(let h of e){if(h===n)continue;let u=s(h),f=(o?u.x-r.x:u.y-r.y)*a,d=o?Math.max(0,u.r.top-r.r.bottom,r.r.top-u.r.bottom):Math.max(0,u.r.left-r.r.right,r.r.left-u.r.right),g=Math.abs(o?u.y-r.y:u.x-r.x);if(f<4)continue;let x=f+d*3+g*.3+(o&&d>0?2e3:0);x<l&&(l=x,c=h)}c&&this.focus(c)},update(i,t){this.ensure(i);let e=_e.nav(t);return e&&this.move(i,e),_e.hit("cross")&&this.el&&this.el.type!=="range"?(this.el.click(),!0):!1}};["click","mousedown","keydown"].forEach(i=>addEventListener(i,t=>{Vd&&t.isTrusted&&performance.now()-_e.lastPress<350&&(t.stopImmediatePropagation(),t.preventDefault())},!0));var Me=null,Ur=null,Ki=null,ji=!0,x0=!0,Oh=!0,Bh=0,Mi=0,_y=null;function zh(){if(!Me){let i=window.AudioContext||window.webkitAudioContext;if(!i)return;Me=new i,Ur=Me.createGain(),Ur.gain.value=ji?.5:0,Ur.connect(Me.destination),Ki=Me.createGain(),Ki.gain.value=ji&&x0?.16:0,Ki.connect(Me.destination),_y=setInterval(by,120)}Me.state!=="running"&&!document.hidden&&Me.resume()}function Gd(i){Me&&(i?Me.suspend():Me.resume())}function kh(i,t,e){ji=i,x0=t,Oh=e,Ur&&(Ur.gain.value=ji?.5:0,Ki.gain.value=ji&&x0?.16:0),!Oh&&window.speechSynthesis&&speechSynthesis.cancel()}function ze(i,t,e,n,s,r,o=Ur){if(!Me||!ji||Me.state!=="running")return;let a=Me.createOscillator(),c=Me.createGain(),l=Math.max(Me.currentTime,o===Ki?t:Me.currentTime+t);a.type=n,a.frequency.setValueAtTime(i,l),r&&a.frequency.exponentialRampToValueAtTime(r,l+e),c.gain.setValueAtTime(1e-4,l),c.gain.linearRampToValueAtTime(s,l+.012),c.gain.exponentialRampToValueAtTime(.001,l+e),a.connect(c).connect(o),a.start(l),a.stop(l+e)}var Uh=(i,t,e,n,s)=>i.forEach((r,o)=>ze(r,o*t,e,n,s)),ce={buy(){Uh([523,659,784,1047],.07,.2,"triangle",.35)},cash(){ze(1250,0,.08,"square",.1),ze(1870,.07,.25,"square",.1)},no(){ze(190,0,.16,"square",.08)},jump(){ze(300,0,.16,"sine",.22,620)},swing(){ze(500,0,.12,"sine",.2,180)},slap(){ze(1400,0,.05,"square",.25,200),ze(160,.02,.2,"triangle",.5,60)},zap(){ze(700,0,.35,"sawtooth",.16,60)},lock(){Uh([392,587,784],.08,.3,"sawtooth",.08)},alarm(){for(let i=0;i<4;i++)ze(880,i*.22,.12,"square",.14),ze(660,i*.22+.11,.12,"square",.14)},win(){Uh([523,659,784,1047,1319,1568],.09,.35,"triangle",.35)},shofar(){ze(311,0,.5,"sawtooth",.12,466),ze(466,.42,1.5,"sawtooth",.14,470),ze(932,.42,1.4,"triangle",.1,940)}},vy=[0,null,1,null,4,null,5,4,7,null,8,7,5,4,1,null,4,null,5,null,7,8,7,5,4,1,4,5,4,null,null,null,7,null,7,8,10,null,8,7,5,null,5,7,8,null,7,5,4,null,7,5,4,1,0,1,0,null,0,null,0,null,null,null],Fy=[0,0,5,0,5,5,1,0],Nh=(i,t)=>t*Math.pow(2,i/12);function by(){if(!Me||Me.state!=="running"||!ji||!x0){Mi=0;return}for((!Mi||Mi<Me.currentTime)&&(Mi=Me.currentTime+.1);Mi<Me.currentTime+.35;){let i=Bh%64,t=Math.floor(Bh/64)%4,e=Fy[i>>3],n=vy[i];if(i%4===0)ze(Nh(i%8?e+7:e,73.4),Mi,.24,"triangle",.9,0,Ki);else if(i%4===2)for(let s of[0,4,7])ze(Nh(e+s,293.7),Mi,.08,"square",.1,0,Ki);n!==null&&t!==3&&ze(Nh(n,t===1?587.3:293.7*(t===2?1:2)),Mi,.2,t===2?"square":"sawtooth",.24,0,Ki),Bh++,Mi+=.155}}function y0(i){if(!(!Oh||!ji||!window.speechSynthesis||!window.SpeechSynthesisUtterance))try{let t=new SpeechSynthesisUtterance(i),e=speechSynthesis.getVoices().find(n=>/^it/i.test(n.lang));t.lang="it-IT",e&&(t.voice=e),t.pitch=.75,t.rate=1.02,speechSynthesis.cancel(),speechSynthesis.speak(t)}catch{}}var ht=i=>document.getElementById(i),Si=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),_0={};function Qi(i,t){_0[i]!==t&&(_0[i]=t,ht(i).textContent=t)}function Kt(i,t){let e=document.createElement("div");e.className="toast"+(t?" big":""),e.textContent=i;let n=ht("toasts");for(n.appendChild(e);n.children.length>3;)n.firstChild.remove();setTimeout(()=>e.classList.add("bye"),t?3200:2e3),setTimeout(()=>e.remove(),t?3600:2400)}function Hh(i){let t=document.createElement("div");t.className="plus",t.textContent="+"+we(i)+" 🥯",ht("cashbox").appendChild(t),setTimeout(()=>t.remove(),1e3)}function Wd(i){let t=i.map(e=>`<tr class="${e.me?"me":""}"><td><i style="background:${e.color}"></i>${Si(e.name)}</td><td>${e.reb}</td><td>${we(e.rate)}/s</td></tr>`).join("");_0.board!==t&&(_0.board=t,ht("rows").innerHTML=t)}var Vh=null,Ts=()=>!ht("modal").hidden;function Cs(){ht("modal").hidden=!0;let i=Vh;Vh=null,i&&i()}function Cn(i,t,e,n){ht("mtitle").textContent=i,ht("mbody").innerHTML=t,Vh=n||null;let s=ht("mbtns");s.innerHTML="";for(let[r,o,a]of e){let c=document.createElement("button");c.textContent=r,c.className=a||"",c.onclick=()=>{o&&o(c)||s.contains(c)&&Cs()},s.appendChild(c)}ht("modal").hidden=!1}function Gh(i,t){let e=ht("picker");e.innerHTML="";let n={skin:"Skin",shirt:"Shirt",legs:"Legs",hat:"Hat"};for(let s in Es){let r=document.createElement("div");r.className="prow",r.innerHTML=`<span>${n[s]}</span>`;for(let o of Es[s]){let a=document.createElement("button");a.className=(s==="hat"?"hat":"sw")+(i[s]===o?" on":""),a.setAttribute("aria-label",n[s]+" "+o),s==="hat"?a.textContent={none:"None",cap:"Cap",tophat:"Top hat",kippah:"Kippah",party:"Party",spikes:"Spikes"}[o]:a.style.background=o,a.onclick=()=>{i[s]=o,[...r.querySelectorAll("button")].forEach(c=>c.classList.toggle("on",c===a)),t()},r.appendChild(a)}e.appendChild(r)}}var Wh=new Map,wi=null,Do,v0,Xd=0;function qd(i){if(Wh.has(i))return Wh.get(i);let t="";try{if(!wi){wi=new dr({antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),wi.setSize(144,144),Do=new pr;let a=new yr("#ffffff",2);a.position.set(-3,6,5),Do.add(new xr("#ffffff","#aa9988",2),a),v0=new Ne(30,1,.1,100)}let e=new Ms(i,"",!1,!1);e.group.rotation.y=Math.PI-.45,Do.add(e.group);let n=new Vn().setFromObject(e.group),s=n.getCenter(new I),r=n.getSize(new I),o=Math.max(r.x,r.y,r.z*.8)*2.3;v0.position.set(s.x,s.y+o*.2,s.z+o),v0.lookAt(s),wi.render(Do,v0),t=wi.domElement.toDataURL("image/png"),Do.remove(e.group)}catch{}return Wh.set(i,t),clearTimeout(Xd),Xd=setTimeout(()=>{wi&&(wi.dispose(),wi.forceContextLoss(),wi=null)},4e3),t}var Jh="shlep.save",Vr=matchMedia("(pointer: coarse)").matches,F0=.5,Ay=2.6,Yd=.62,Ln=" 🥯",vt=null;try{vt=JSON.parse(localStorage.getItem(Jh))}catch{}(!vt||vt.v!==1)&&(vt={v:1,name:"",look:{skin:"#ffd9b0",shirt:"#2f8bff",legs:"#2b3a55",hat:"cap"},p:{cash:Xa},sound:!0,music:!0,voices:!0,high:!0,at:Date.now(),done:{}});vt.done=vt.done||{};var Is;try{Is=new dr({canvas:ht("view"),antialias:!0,powerPreference:"high-performance"})}catch(i){throw ht("nogl").hidden=!1,ht("start").hidden=!0,i}Is.shadowMap.type=Ul;var Ue=new pr,zr=new Ne(62,1,.2,900),Uo=Zf(Ue),B0=ie.map(i=>new Qa(Ue,i));function tp(){Is.setPixelRatio(Math.min(devicePixelRatio||1,vt.high?2:1)),Is.shadowMap.enabled=Uo.sun.castShadow=vt.high,Uo.sun.shadow.mapSize.set(Vr?1024:2048,Vr?1024:2048),Ue.traverse(i=>{i.material&&(i.material.needsUpdate=!0)}),ep()}function ep(){let i=innerWidth,t=innerHeight;Is.setSize(i,t,!1),zr.aspect=i/t,zr.fov=i<t?74:60,zr.updateProjectionMatrix()}addEventListener("resize",ep);var le="me",Ie=null,at=null,It=null,Ve=null,Ti=0,ve=!1,Hr=null,Po=null,np=0,fe=()=>at.actors[le],He=()=>!It||Ve===It.id;function Oo(){let i=at&&fe();return i?Hr={name:vt.name,base:i.base,cash:Math.floor(i.cash),reb:i.reb,idx:i.idx,tools:i.tools,won:i.won,items:i.items.map(t=>t&&{i:t.i,m:t.m,a:Math.floor(Yn(t,i,at.now))})}:Hr||{...vt.p,name:vt.name}}function R0(i){Ie=new Er(ih(),ip),at=Ie.S,Gr=[],Ie.add(le,{...i,name:vt.name}),Ie.fill(),Yr()}function ip(i,t,e){if((i===null||i===le)&&sp(t,e),It&&He()){if(i===null)It.send({t:"ev",k:t,d:e});else if(i!==le){let n=It.peers.get(i);n&&It.send({t:"ev",k:t,d:e},n)}}}function oi(i,t={}){if(ve)return!1;if(He())return Ie.act(le,{k:i,...t});let e=It.peers.get(Ve);return e&&It.send({t:"act",k:i,...t},e),!0}var Rn=i=>Le[i]?Le[i].name:"";function sp(i,t){let e=fe();if(i==="cash")Hh(t.n),Bs-$d>.25&&ce.cash(),$d=Bs,Nr(H.x,H.y+1,H.z,6,["#ffcf33","#ffffff"]),vt.done.collect=1;else if(i==="bought")ce.buy(),y0(Rn(t.i)),Kt((t.m?t.m+" ":"")+Rn(t.i)+" is on the way to your base"),vt.done.buy=1,Lo();else if(i==="found"){let n=Le[t.i];Kt("New in your index: "+n.name),Ar[n.rarity].i>=3&&(ce.win(),Nr(H.x,H.y+2,H.z,70,A0))}else if(i==="sold")Hh(t.n),ce.cash(),Lo();else if(i==="no")ce.no(),Kt(t.why==="cash"?"You need "+we(t.n)+Ln+" more":t.why==="full"?"Your base is full. Sell one to make room":"That base is locked");else if(i==="outbid")Kt(t.by+" bought "+Rn(t.i)+" on its way to you. You got your bagels back");else if(i==="locked")ce.lock(),Kt("Locked for "+t.t+" seconds"),vt.done.lock=1;else if(i==="warn")ce.alarm(),Kt(t.who+" is coming to shlep from you. Lock your base!",!0);else if(i==="thief")ce.alarm(),Kt(t.who+" is shlepping your "+Rn(t.i)+"! Slap them!",!0);else if(i==="stolen")ce.zap(),Kt(t.who+" got away with "+Rn(t.i)+". Go and shlep it back!",!0),Lo();else if(i==="saved")ce.win(),Kt(Rn(t.i)+" is back in your base");else if(i==="grabbed")ce.jump(),y0(Rn(t.i)),Kt("You've got it! Run home!",!0);else if(i==="dropped")ce.no(),Kt((t.by?t.by+" stopped you. ":"")+Rn(t.i)+" went back");else if(i==="lost")Kt("The player you were shlepping from left");else if(i==="won")ce.win(),Nr(H.x,H.y+2,H.z,120,A0),Kt("You shlepped "+Rn(t.i)+" from "+t.from+"!",!0),vt.done.shlep=1,Lo();else if(i==="hit")H.vx=t.x,H.vz=t.z,H.vy=9,H.kick=Math.min(.5,t.stun),ce.slap(),Kt(t.who+" got you!");else if(i==="trapped")Kt(t.who+" is stuck in your honey");else if(i==="tool")ce.buy(),Kt(Sn[t.id].n+" is yours"),N0(),Lo();else if(i==="rare"){let n=Le[t.i];ce.shofar(),Kt((t.m?t.m+" ":"")+n.name+" just walked out! ("+n.rarity+")",!0)}else if(i==="fest")ce.shofar(),Kt(vs[t.k].text,!0);else if(i==="reborn")t.id===le?(ce.shofar(),Nr(H.x,2,H.z,200,A0),Kt("Reborn! Your earnings are now x"+Yi(t.n,e?e.idx:[]).toFixed(1),!0),H.avatar.set(vt.look,"",!0),Yr(),Ci()):Kt(t.name+" was reborn! ("+t.n+")");else if(i==="swing"){let n=ri.get(t.id);t.id!==le&&n&&(n.swing=.25);let s=t.t===le?H:ri.get(t.t);s&&Math.hypot(s.x-H.x,s.z-H.z)<30&&(Nr(s.x,s.y+2,s.z,12,["#8dff9b","#ffffff"]),t.t!==le&&ce.slap())}else if(i==="boom"){let n=t.id===le?H:ri.get(t.id);n&&Nr(n.x,n.y+2,n.z,90,A0),ce.alarm()}}var H={x:0,y:.3,z:0,vx:0,vy:0,vz:0,yaw:Math.PI,ground:null,air:0,kick:0,swing:0,avatar:new Ro(vt.look,"",(vt.p.reb||0)>0)};Ue.add(H.avatar.group);var Gt={yaw:0,pitch:.42,dist:13,cur:13,idle:9},Kh=(i,t,e)=>{H.x=i,H.y=t,H.z=e,H.vx=H.vy=H.vz=0};function Yr(){let i=at&&fe();if(!i)return;let t=ie[i.base],e=xe(t,0,10.5);Kh(e.x,.3,e.z),H.yaw=t.theta,Gt.yaw=t.theta+Math.PI}var No=[],My=i=>i.door!==void 0&&(()=>{let t=Gr[i.door];return!t||t.id===le||t.lock<=at.now})(),Gr=[];function Sy(){No.length=0;let i=t=>{for(let e of t)H.x>e.x0-4&&H.x<e.x1+4&&H.z>e.z0-4&&H.z<e.z1+4&&!My(e)&&No.push(e)};i(Uo.cols);for(let t of B0)i(t.cols),i(t.upCols)}var qh=(i,t,e,n)=>t+F0>i.x0&&t-F0<i.x1&&n+F0>i.z0&&n-F0<i.z1&&e+Ay>i.y0&&e<i.y1-.001;function b0(i,t,e,n){for(let s of No)if(!n.has(s)&&qh(s,i,t,e))return s;return null}function wy(i,t,e,n){Sy();let s=fe(),r=s?s.tools:[],o=new Set(No.filter(m=>qh(m,H.x,H.y,H.z))),a=s&&s.carry?7.6:11*(r.includes("soda")?1.25:1);H.kick=Math.max(0,H.kick-i);let c=H.kick>0?0:Math.min(1,i*(H.ground?14:6)),l=Math.sin(Gt.yaw),h=Math.cos(Gt.yaw);H.vx+=((t*h-e*l)*a-H.vx)*c,H.vz+=((-t*l-e*h)*a-H.vz)*c;let u=(m,p)=>{let A=b0(m,H.y,p,o);return A?H.air<.12&&A.y1-H.y<=Yd&&!b0(m,A.y1+.01,p,o)?(H.y=A.y1+.005,H.x=m,H.z=p,!0):!1:(H.x=m,H.z=p,!0)};u(H.x+H.vx*i,H.z)||(H.vx=0),u(H.x,H.z+H.vz*i)||(H.vz=0),n&&H.air<.12&&(H.vy=r.includes("springs")&&!(s&&s.carry)?25:15,H.air=1,ce.jump()),H.vy=Math.max(-45,H.vy-40*i);let f=H.y+H.vy*i,d=b0(H.x,f,H.z,o);if(H.air+=i,H.ground=null,d&&H.vy<=0)H.y=d.y1,H.vy=0,H.air=0,H.ground=d;else if(d)H.vy=0;else{let m=-99,p=null;if(H.vy<=0&&H.air<.1)for(let A of No)!o.has(A)&&qh(A,H.x,A.y1-.01,H.z)&&A.y1<=H.y+.01&&A.y1>H.y-Yd&&A.y1>m&&(m=A.y1,p=A);p&&!b0(H.x,m+.001,H.z,o)?(H.y=m,H.vy=0,H.air=0,H.ground=p):H.y=f}H.y<-6&&Yr();let g=Fo(H.x,H.z),x=g&&Gr[g.i];if(x&&x.id!==le&&x.lock>at.now){let m=xe(g,0,se+2.5);Kh(m.x,.2,m.z),ce.zap(),Kt(x.name+" locked the base")}}var es={},nn={x:0,y:0,id:null},jh=!1,Qh=!1,ke=null,Dn=!1,T0={KeyW:[0,1],ArrowUp:[0,1],KeyS:[0,-1],ArrowDown:[0,-1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]};addEventListener("keydown",i=>{if(i.target.tagName!=="INPUT"){if(i.code==="Escape"){Ts()?Cs():Dn&&nu();return}if(!(i.target.tagName==="BUTTON"&&(!Dn||Ts()))){if(Dn&&!Ts()&&!i.repeat){i.code==="KeyF"&&U0(),i.code==="KeyH"&&tu(),i.code==="KeyQ"&&oi("drop");let t=/^Digit([1-3])$/.exec(i.code);t&&Bo(+t[1]-1)}(T0[i.code]||i.code==="Space"||i.code==="KeyE")&&(Dn&&!Ts()&&i.preventDefault(),es[i.code]=!0)}}});addEventListener("keyup",i=>{es[i.code]=!1});addEventListener("blur",()=>{for(let i in es)es[i]=!1;jh=Qh=!1});for(let i of["pointerdown","keydown","touchend"])addEventListener(i,zh);var Ps=ht("view"),rp=ht("knob"),kr=ht("stick");Ps.addEventListener("contextmenu",i=>i.preventDefault());Ps.addEventListener("pointerdown",i=>{try{Ps.setPointerCapture(i.pointerId)}catch{}i.pointerType!=="mouse"&&i.clientX<innerWidth*.5&&nn.id===null?(nn.id=i.pointerId,nn.ox=i.clientX,nn.oy=i.clientY,kr.style.left=i.clientX+"px",kr.style.top=i.clientY+"px",kr.classList.add("on"),op(i)):ke||(ke={id:i.pointerId,x:i.clientX,y:i.clientY,far:0,t:performance.now(),mouse:i.pointerType==="mouse"})});function op(i){let t=(i.clientX-nn.ox)/52,e=(i.clientY-nn.oy)/52,n=Math.hypot(t,e);n>1&&(t/=n,e/=n),nn.x=n<.15?0:t,nn.y=n<.15?0:-e,rp.style.transform=`translate(${t*40}px,${e*40}px)`}Ps.addEventListener("pointermove",i=>{if(i.pointerId===nn.id)op(i);else if(ke&&i.pointerId===ke.id){let t=ke.mouse?.005:.0075,e=i.clientX-ke.x,n=i.clientY-ke.y;Gt.yaw-=e*t,Gt.pitch+=n*t,ke.far+=Math.abs(e)+Math.abs(n),ke.x=i.clientX,ke.y=i.clientY,Gt.idle=0}});var ap=i=>{i.pointerId===nn.id&&(nn.id=null,nn.x=nn.y=0,kr.classList.remove("on"),kr.style.left=kr.style.top="",rp.style.transform=""),ke&&i.pointerId===ke.id&&(ke.mouse&&ke.far<6&&performance.now()-ke.t<260&&Dn&&i.type==="pointerup"&&U0(),ke=null)};Ps.addEventListener("pointerup",ap);Ps.addEventListener("pointercancel",ap);Ps.addEventListener("wheel",i=>{i.preventDefault(),Gt.dist=Math.max(5,Math.min(26,Gt.dist*(i.deltaY>0?1.1:.9)))},{passive:!1});function cp(i,t){let e=ht(i);e.addEventListener("pointerdown",n=>{n.preventDefault(),t(!0)});for(let n of["pointerup","pointercancel","pointerleave"])e.addEventListener(n,()=>t(!1));e.addEventListener("contextmenu",n=>n.preventDefault())}cp("jump",i=>{jh=i});cp("prompt",i=>{Qh=i});ht("slap").addEventListener("pointerdown",i=>{i.preventDefault(),U0()});document.body.classList.toggle("touch",Vr);function U0(){let i=fe();if(!(!i||i.stun>at.now||H.swing>0)){if(i.carry){Kt("Your hands are full");return}H.swing=.3,ce.swing(),oi("slap")}}function tu(){let i=fe();i&&(i.carry||i.stun>at.now?(ce.no(),Kt(i.carry?"You have to carry it home yourself":"You're stunned")):Yr())}function Ey(i,t,e,n,s,r,o,a){let c=0,l=a;for(let[h,u,f,d]of[[t,s,i.x0,i.x1],[e,r,i.y0,i.y1],[n,o,i.z0,i.z1]]){if(Math.abs(u)<1e-6){if(h<f||h>d)return a;continue}let g=(f-h)/u,x=(d-h)/u;if(g>x&&([g,x]=[x,g]),c=Math.max(c,g),l=Math.min(l,x),c>l)return a}return c}function Ty(i){Gt.pitch=Math.max(-.35,Math.min(1.35,Gt.pitch));let t=H.x,e=H.y+2.5,n=H.z,s=Math.cos(Gt.pitch),r=Math.sin(Gt.yaw)*s,o=Math.sin(Gt.pitch),a=Math.cos(Gt.yaw)*s,c=Gt.dist,l=h=>{for(let u of h)u.cam&&(c=Math.min(c,Ey(u,t,e,n,r,o,a,Gt.dist)-.35))};l(Uo.cols);for(let h of B0)l(h.cols),l(h.upCols);c=Math.max(1.2,c),Gt.cur=c<Gt.cur?c:Gt.cur+(c-Gt.cur)*Math.min(1,i*5),zr.position.set(t+r*Gt.cur,e+o*Gt.cur,n+a*Gt.cur),zr.lookAt(t,e,n),H.avatar.group.visible=Gt.cur>2}var Ds=[],lp=260,Ei=new Ba(new dn(.26,.26,.26),new fn({toneMapped:!1}),lp);Ei.frustumCulled=!1;Ei.setColorAt(0,new Lt("#fff"));Ei.count=0;Ue.add(Ei);var Zd=new Qt,Cy=new an,Ry=new I(0,1,0),Dy=new I,Ly=new I,A0=["#ff4d6d","#ffcf33","#35d07a","#38b6ff","#ffffff"];function Nr(i,t,e,n,s){for(let r=0;r<n&&Ds.length<lp;r++){let o=Math.random()*6.28,a=3+Math.random()*6;Ds.push({x:i,y:t,z:e,vx:Math.cos(o)*a,vy:6+Math.random()*9,vz:Math.sin(o)*a,t:.8+Math.random()*.6,c:new Lt(s[r%s.length])})}}function Iy(i){for(let t=Ds.length;t--;){let e=Ds[t];if(e.t-=i,e.t<=0){Ds.splice(t,1);continue}e.vy-=25*i,e.x+=e.vx*i,e.y+=e.vy*i,e.z+=e.vz*i}Ds.forEach((t,e)=>{Zd.compose(Ly.set(t.x,t.y,t.z),Cy.setFromAxisAngle(Ry,t.t*9),Dy.setScalar(Math.min(1,t.t*2))),Ei.setMatrixAt(e,Zd),Ei.setColorAt(e,t.c)}),Ei.count=Ds.length,Ei.instanceMatrix.needsUpdate=Ei.instanceColor.needsUpdate=!0}var Wr=new Map,eu=(i,t,e)=>{i.rotation.y+=Math.atan2(Math.sin(t-i.rotation.y),Math.cos(t-i.rotation.y))*Math.min(1,e)},Yh=i=>i===le?H:ri.get(i);function M0(i,t,e,n,s,r,o,a){let c=Wr.get(i.u),l=t!=="still";(!c||c.moving!==l||c.m!==i.m)&&(c&&hp(i.u,c),c={fig:new Ms(i.i,i.m,l),moving:l,m:i.m,h:Qf(i.i),tag:null,key:""},Wr.set(i.u,c),Ue.add(c.fig.group),c.fig.group.rotation.y=r+Math.PI),c.seen=D0,Object.assign(c,{it:i,mode:t,a,x:e,y:n,z:s});let h=Math.hypot(e-H.x,s-H.z),u=c.fig.group;(l||h<45)&&c.fig.animate(o,l&&t!=="carried"),c.fig.detail(h>26),u.position.set(e,n+(u.userData.bob||0),s),eu(u,r+Math.PI,o*10);let f=t==="still"?17:27;if(h<f&&Zh<4&&!c.tag?(c.tag=Xn([["","#fff",30],["","#fff",24],["","#fff",24],["","#fff",28]],4.6),c.key="",Ue.add(c.tag),Zh++):c.tag&&h>f+5&&(Ue.remove(c.tag),c.tag.userData.dispose(),c.tag=null),c.tag){let d=Le[i.i],g=mn(i.i,i.m)*(t==="still"&&a?Yi(a.reb,a.idx):1),x=t+g+(a?a.id:"");x!==c.key&&(c.key=x,c.tag.userData.draw([[d.name,"#ffffff",30],[(i.m?i.m+" ":"")+d.rarity,i.m?"#"+Fs[i.m].color:"#"+Ar[d.rarity].color,25],[we(g)+Ln+"/s","#ffe48a",24],...t==="belt"?[["Price "+we(d.price),"#8dff9b",27]]:[]])),c.tag.position.set(e,n+c.h+1.2,s)}}function hp(i,t){Ue.remove(t.fig.group),t.tag&&(Ue.remove(t.tag),t.tag.userData.dispose()),Wr.delete(i)}var D0=0,Zh=0,Bs=0,$d=0;function Py(i){D0++,Zh=0,Kf(Bs);for(let t of at.belt){let e=ii(t,at.now);e!==null&&M0(t,"belt",0,.22,e,0,i,null)}for(let t of Object.values(at.actors))for(let e=0;e<Mn;e++){let n=t.items[e];if(!n)continue;if(n.by){let a=Yh(n.by);if(a){M0(n,"carried",a.x,a.y+3.1,a.z,a.yaw,i,t);continue}}if(n.arr>at.now){let a=bo(t.base,e,n,at.now);M0(n,"walk",a.x,a.y,a.z,a.yaw,i,t);continue}let s=gn[e],r=ie[t.base],o=xe(r,s.x,s.z);M0(n,"still",o.x,s.y+.3,o.z,r.theta-s.sx*1.1,i,t)}for(let[t,e]of Wr)e.seen!==D0&&hp(t,e)}var Jd=[];function By(){let i=fe();if(!i)return;let t=ie[i.base];for(let e=0;e<Mn;e++){let n=i.items[e],s=n&&!(n.arr>at.now)?Math.floor(Yn(n,i,at.now)):-1,r=Jd[e];if(s<0){r&&(r.visible=!1);continue}r||(r=Jd[e]=Xn([["","#fff",44]],2.5),Ue.add(r));let o=gn[e],a=xe(t,o.px,o.z),c=we(s);r.visible=!0,r.position.set(a.x,o.y+.95,a.z),r.userData.str!==c&&(r.userData.str=c,r.userData.draw([[c,"#8dff9b",46]]))}}var S0=new Map;function Uy(){for(let i of at.traps)if(!S0.has(i.u)){let t=new pn().cyl(0,.03,0,1.3,.09,"#f5a81c",{seg:16}).cyl(.5,.05,.4,.8,.09,"#ffc04a",{seg:12}).ball(-.3,.12,-.2,.25,"#ffd97a").mesh();t.position.set(i.x,i.y,i.z),Ue.add(t),S0.set(i.u,t)}for(let[i,t]of S0)at.traps.some(e=>e.u===i)||(Ue.remove(t),S0.delete(i))}var ri=new Map;function Ny(i){for(let t of Object.values(at.actors)){if(t.id===le)continue;let e=ri.get(t.id),n=In.get(t.id),s=t.bot?t.name:t.name+JSON.stringify(n?n.look:0)+(t.reb>0);if(e||ri.set(t.id,e={x:t.x||0,y:t.y||0,z:t.z||0,yaw:0,sp:0,key:""}),e.key!==s){if(e.key=s,e.g&&Ue.remove(e.g),t.bot){e.fig=new Ms("neighbour","",!0),e.g=new qe,e.g.add(e.fig.group),e.fig.group.rotation.y=Math.PI;let h=Xn([[t.name,"#d5e2ff",34]],4);h.position.y=4.4,e.g.add(h)}else e.av=new Ro(n?n.look:vt.look,t.name,t.reb>0),e.g=e.av.group;Ue.add(e.g)}let r=e.x,o=e.z,a=n||t,c=He()&&t.bot?1:Math.min(1,i*(n&&n.p&&!n.p.direct?3:11));Math.hypot(a.x-e.x,a.z-e.z)>14&&(e.x=a.x,e.z=a.z,e.y=a.y),e.x+=(a.x-e.x)*c,e.y+=((a.y||0)-e.y)*c,e.z+=(a.z-e.z)*c,e.yaw=a.yaw||0,e.sp=e.sp*.8+(i>0?Math.hypot(e.x-r,e.z-o)/i:0)*.2;let l=t.stun>at.now;e.g.visible=!(t.hid>at.now),e.g.position.set(e.x,e.y,e.z),eu(e.g,e.yaw,i*10),e.g.rotation.x=l?-.9:0,t.bot?e.fig.animate(i*(1+e.sp*.1),e.sp>.5):(e.av.animate(i,l?0:e.sp,n&&n.air),t.carry&&(e.av.armL.rotation.x=e.av.armR.rotation.x=-2.9),e.swing>0&&(e.swing-=i,e.av.armR.rotation.x=-2.6+e.swing*6))}for(let[t,e]of ri)at.actors[t]||(Ue.remove(e.g),ri.delete(t));for(let t of B0)t.update(Gr[t.b.i],at.now,Bs)}var Ls=null,Or=0,w0=!1,E0=0,Xh=0;function Oy(){let i=fe();if(!i||i.carry||i.stun>at.now)return null;let t=null,e=9,n=(s,r)=>{Ls&&Ls.u===r.u&&(s-=.7),s<e&&(e=s,t=r)};for(let s of Wr.values()){if(s.seen!==D0||Math.abs(s.y-H.y)>3)continue;let r=Math.hypot(s.x-H.x,s.z-H.z),o=Le[s.it.i];s.mode==="belt"&&r<4.6?n(r,{k:"buy",u:s.it.u,t:"Buy "+o.name,s:we(o.price)+Ln,ok:i.cash>=o.price,sec:.12}):s.mode==="walk"&&s.a.id!==le&&r<4&&!Fo(s.x,s.z)?n(r,{k:"buy",u:s.it.u,t:"Outbid for "+o.name,s:we(o.price)+Ln,ok:i.cash>=o.price,sec:.12}):s.mode==="still"&&s.a.id===le&&r<2.7?n(r+1,{k:"sell",u:s.it.u,t:"Sell "+o.name,s:"Hold, +"+we(vo(s.it.i))+Ln,ok:!0,sec:1}):s.mode==="still"&&s.a.id!==le&&r<4.2&&s.a.lock<=at.now&&n(r,{k:"grab",u:s.it.u,from:s.a.id,t:"Shlep "+o.name,s:"Hold",ok:!0,sec:1})}return t}function zy(i,t){let e=Oy();(!e||!Ls||e.u!==Ls.u||e.k!==Ls.k)&&(Or=0,t||(w0=!1)),Ls=e,t?e&&!w0&&(Or+=i,Or>=e.sec&&(w0=!0,Or=0,oi(e.k,e.k==="grab"?{u:e.u,who:e.from}:{u:e.u}))):(Or=0,w0=!1);let n=ht("prompt");n.hidden!==!e&&(n.hidden=!e),e&&(Qi("ptext",e.t),Qi("psub",(Vr||_e.connected?"":"E · ")+e.s),n.className=e.k+(e.ok?"":" poor"),ht("pfill").style.width=Math.min(100,Or/e.sec*100)+"%")}function ky(i){let t=fe();if(!t)return;let e=As(ie[t.base],H.x,H.z),n=Math.abs(e.x)<Fi&&Math.abs(e.z)<se;if(E0-=i,Xh-=i,!!n){if(t.carry&&Xh<=0){Xh=.4,oi("deliver");return}if(!(E0>0)){for(let s=0;s<Mn;s++){let r=gn[s],o=t.items[s];if(o&&Math.abs(e.x-r.px)<1.6&&Math.abs(e.z-r.z)<1.8&&Math.abs(H.y-r.y)<1.5&&Yn(o,t,at.now)>=1){oi("collect",{n:s}),E0=He()?.12:.3;return}}Math.hypot(e.x-Qe.x,e.z-Qe.z)<1.5&&H.y<1.5&&t.lock+bs<at.now&&(oi("lock"),E0=.5)}}}var Io=new pn().cyl(0,0,0,.55,1.5,"#ffe14d",{m:"neon",r2:0,seg:4,rx:Math.PI/2}).mesh();Ue.add(Io);var en={text:"",frac:0};function Vy(){let i=fe();if(!i){en={text:"Joining the room…",frac:0};return}let t=ie[i.base],e=(u,f,d)=>({...xe(t,u,f),up:d}),n=i.items.map((u,f)=>({it:u,k:f})).filter(u=>u.it&&!(u.it.arr>at.now)),s=Fo(H.x,H.z),r=!s||s!==t,o=u=>r?s?xe(s,0,se+3):e(0,10):u;if(i.carry){en={text:"Shlep "+Rn(i.carry.i)+" home!",frac:1,...o(e(0,6))};return}let a=Object.values(at.actors).find(u=>u.carry&&u.carry.from===le);if(a&&Yh(a.id)){let u=Yh(a.id);en={text:"Slap "+a.name+" before they get home!",frac:1,x:u.x,z:u.z};return}let c=i.items.filter(Boolean).length;if(c<2||!vt.done.buy){let u=at.belt.map(f=>({it:f,z:ii(f,at.now)})).filter(f=>f.z!==null&&Le[f.it.i].price<=i.cash&&f.z<t.z+30).sort((f,d)=>Math.abs(f.z-H.z)-Math.abs(d.z-H.z))[0];if(u||!c){en={text:c?"Buy another character from the carpet":"Buy your first character from the red carpet",frac:0,...s?e(0,se+4):{x:t.side*3,z:u?u.z+2:t.z}};return}}let l=n.map(u=>({...u,n:Yn(u.it,i,at.now)})).sort((u,f)=>f.n-u.n)[0];if(!vt.done.collect&&l){let u=gn[l.k];en={text:"Step on the green pads to collect your bagels",frac:0,...o(e(u.px,u.z,u.up))};return}if(!vt.done.lock&&c>=2&&i.lock+bs<at.now){en={text:"Step on the blue pad to lock your base",frac:0,...o(e(Qe.x,Qe.z))};return}if(!vt.done.shlep&&c>=3){let u=Object.values(at.actors).filter(f=>f.id!==le&&f.lock<at.now&&f.items.some(d=>d&&!d.by)).sort((f,d)=>Math.hypot(ie[f.base].x-H.x,ie[f.base].z-H.z)-Math.hypot(ie[d.base].x-H.x,ie[d.base].z-H.z))[0];if(u){let f=ie[u.base];en={text:u.name+"'s base is open. Shlep something!",frac:0,...s&&s!==f?xe(s,0,se+3):xe(f,0,s===f?0:12)};return}}let h=wr(i);if(!h.req){en={text:"You've done every rebirth. Mazel tov!",frac:1};return}en=h.ok?{text:"You can rebirth! Open the Rebirth menu",frac:1}:{text:"Rebirth "+(i.reb+1)+": "+(i.cash<h.req.cash?we(h.req.cash)+Ln:"")+(i.cash<h.req.cash&&h.missing.length?" + ":"")+h.missing.map(u=>Rn(u).split(" ")[0]).join(" + "),frac:Math.min(1,i.cash/h.req.cash)}}function Hy(){if(!Dn||en.x===void 0){Io.visible=!1;return}let i=en.x-H.x,t=en.z-H.z,e=Math.hypot(i,t);if(Io.visible=e>2.2&&Gt.cur>4,e>.01){let n=Math.min(2.4,e*.6);Io.position.set(H.x+i/e*n,H.y+.6+Math.sin(Bs*5)*.15,H.z+t/e*n),Io.rotation.y=Math.atan2(i,t)}}var up=(i,t=!0)=>`<img src="${qd(i)}" alt="" class="${t?"":"dark"}">`;function Gy(){let i=fe();if(!i)return;let t=$a(i.idx);Cn("Index "+i.idx.length+"/"+ni.length,`<p class="dim">Collect every character of a rarity for +10% earnings. Full sets: ${t}</p><p id="about"></p>`+ys.map(e=>{let n=ni.filter(s=>s.rarity===e.name);return`<h3 style="color:#${e.color}">${e.name} ${n.filter(s=>i.idx.includes(s.id)).length}/${n.length}</h3><div class="grid">${n.map(s=>{let r=i.idx.includes(s.id);return`<button data-i="${s.id}">${up(s.id,r)}<span>${r?Si(s.name):"???"}</span></button>`}).join("")}</div>`}).join(""),[["Close",null,"hot"]]),ht("mbody").onclick=e=>{let n=e.target.closest("[data-i]");if(!n)return;let s=Le[n.dataset.i],r=i.idx.includes(s.id);ht("about").innerHTML=r?`<b>${Si(s.name)}</b>: ${Si(s.about)} Earns ${we(s.rate)}${Ln}/s, costs ${we(s.price)}.`:`A ${Si(s.rarity)} you haven't had yet. It costs ${we(s.price)}${Ln}.`,r&&y0(s.name),ht("about").scrollIntoView({block:"nearest"})}}function Wy(){let i=e=>Sr.map(n=>{let s=e.tools.includes(n.id),r=e.reb<n.reb;return`<div class="who"><span class="em">${n.e}</span><span class="grow">${n.n}<small>${n.note}</small></span><button data-t="${n.id}" ${s||r||e.cash<n.price?"disabled":'class="hot"'}>${s?"Yours":r?"Rebirth "+n.reb:we(n.price)+Ln}</button></div>`}).join(""),t=fe();t&&(Cn("Shop",`<div id="wares">${i(t)}</div>`,[["Close"]]),ht("mbody").onclick=e=>{let n=e.target.closest("[data-t]");!n||n.disabled||(oi("tool",{id:n.dataset.t}),setTimeout(()=>{ht("wares")&&fe()&&(ht("wares").innerHTML=i(fe()))},He()?0:500))})}function Xy(){let i=fe();if(!i)return;let{req:t,missing:e,ok:n}=wr(i);if(!t){Cn("Rebirth","<p>You've done all ten. Mazel tov!</p>",[["Close",null,"hot"]]);return}let s=vi(i.reb+1)-vi(i.reb),r=Sr.filter(o=>o.reb===i.reb+1).map(o=>o.n);Cn("Rebirth "+(i.reb+1),`<p>Start again with an empty base, and keep these for good: <b>+50% earnings</b>, 10 more seconds on your lock${s?`, ${s} more places upstairs`:""}${r.length?`, and ${r.join(" and ")} in the shop`:""}. You keep your tools and index.</p><p class="${i.cash>=t.cash?"gr":""}">${we(t.cash)}${Ln} (you have ${we(i.cash)})</p><div class="grid two">${t.need.map(o=>`<div class="cell">${up(o)}<span class="${e.includes(o)?"":"gr"}">${Si(Rn(o))}${e.includes(o)?"":" ✓"}</span></div>`).join("")}</div><p class="dim">These must be standing in your base.</p>`,n?[["Rebirth now",()=>{oi("rebirth")},"hot"],["Not yet"]]:[["Keep shlepping",null,"hot"]])}function nu(){let i=Vr?"Drag the left side to walk and the right side to look around. Hold the button that appears next to a character to buy, sell or shlep it.":"WASD or arrows to walk, Space to jump, E to buy, sell or shlep, F or click to slap, Q to drop, H to go home. Drag the mouse to look around. A controller works too.",t=(e,n)=>[n+": "+(vt[e]?"on":"off"),s=>(vt[e]=!vt[e],kh(vt.sound,vt.music,vt.voices),s.textContent=n+": "+(vt[e]?"on":"off"),!0)];Cn("Menu",`<p>${i}</p><p>Slap whoever is carrying one of your characters and it goes straight back. A locked base can't be shlepped from.</p><p class="dim">${It?"":"The robot neighbours are played by the computer. "}Your game saves on this device.</p>`,[["Back to the game",null,"hot"],["Change avatar",()=>{Cs();let e=()=>H.avatar.set(vt.look,"",(fe()||{}).reb>0);return Cn("Your avatar",'<div id="picker"></div>',[["Done",null,"hot"]],()=>{e(),Ci()}),Gh(vt.look,e),!0}],t("sound","Sound"),t("music","Music"),t("voices","Name voices"),["Graphics: "+(vt.high?"high":"fast"),e=>(vt.high=!vt.high,tp(),e.textContent="Graphics: "+(vt.high?"high":"fast"),!0)],["Start over",e=>{if(e.dataset.sure){fp=!0;try{localStorage.removeItem(Jh)}catch{}location.reload()}return e.dataset.sure=1,e.textContent="Tap again to erase everything",!0},"danger"]])}ht("menu").onclick=nu;ht("friends").onclick=su;ht("shop").onclick=Wy;ht("index").onclick=Gy;ht("rebirth").onclick=Xy;ht("home").onclick=tu;ht("chat").onclick=()=>{ht("says").hidden=!ht("says").hidden};ht("board").onclick=()=>ht("board").classList.toggle("small");(innerWidth<640||innerHeight<480)&&ht("board").classList.add("small");var iu=()=>fe()?Sr.filter(i=>i.kind==="button"&&fe().tools.includes(i.id)):[],Kd="";function N0(){let i=iu(),t=i.map(e=>e.id).join();t!==Kd&&(Kd=t,ht("tools").innerHTML=i.map((e,n)=>`<button data-n="${n}" aria-label="${e.n}">${e.e}<small></small></button>`).join(""))}ht("tools").addEventListener("pointerdown",i=>{let t=i.target.closest("button");t&&(i.preventDefault(),Bo(+t.dataset.n))});function Bo(i){let t=iu()[i],e=fe();t&&(e.carry?Kt("Your hands are full"):(e.cd[t.id]||0)>at.now?ce.no():(oi(t.id),t.id==="disguise"&&Kt("Nobody can see you for 8 seconds")))}var fp=!1,L0=5,Lo=()=>{L0=Math.min(L0,.5)};function Ci(){if(!(fp||!at)){(fe()||Hr)&&(vt.p=Oo()),vt.at=Date.now();try{localStorage.setItem(Jh,JSON.stringify(vt))}catch{}}}function qy(i,t){if(t<60||!i.items)return 0;let e=sh(i),n=Math.min(t,7200)*.5,s=0;return e.items.forEach((r,o)=>{if(r){let a=Math.floor(mn(r.i,r.m)*Yi(e.reb,e.idx)*n);i.items[o].a=(i.items[o].a||0)+a,s+=a}}),s}document.addEventListener("visibilitychange",()=>{Gd(document.hidden),document.hidden?Ci():Dn&&(It&&Date.now()-vt.at>8e3&&It.wake(),qr=performance.now())});setInterval(()=>{if(document.hidden&&It&&He()&&Dn){let i=performance.now(),t=Math.min(3,(i-qr)/1e3);for(qr=i;t>0;)Ie.step(Math.min(t,.1)),t-=.1}},500);addEventListener("pagehide",()=>{Ci(),It&&It.leave()});addEventListener("pageshow",i=>{i.persisted&&location.reload()});function O0(i){if(Dn)return;vt.name=(ht("name").value||"").trim().slice(0,14)||"Player",Dn=!0,ht("start").hidden=!0,ht("hud").hidden=!1,zh(),document.activeElement&&document.activeElement.blur();let t=qy(vt.p,(Date.now()-vt.at)/1e3);R0(vt.p),N0(),Ci(),t>0&&!i&&Cn("Welcome back",`<p>Your characters earned <b class="gr">${we(t)}${Ln}</b> while you were away. It's waiting on your green pads.</p>`,[["Nice",null,"hot"]])}var Xr=g0(location.hash.slice(1)).length===6?g0(location.hash.slice(1)):"";ht("name").value=vt.name;ht("name").addEventListener("keydown",i=>{i.key==="Enter"&&ht("go").click()});ht("go").onclick=()=>{Xr?I0(Xr,!1):O0()};ht("go").textContent=Xr?"Join room "+Xr:vt.name?"Continue":"Play";ht("with").onclick=()=>{Xr?(history.replaceState(null,"",location.pathname+location.search),O0()):su()};ht("with").textContent=Xr?"Play on my own":"Play with friends";Gh(vt.look,()=>H.avatar.set(vt.look,"",(vt.p.reb||0)>0));kh(vt.sound,vt.music,vt.voices);var In=new Map,C0=["Hi!","Oy vey!","Mazel tov!","Nu?","Give it back!","Trade?","Haha","Bye!"],Rs=(i,t,e)=>typeof i=="number"&&isFinite(i)?Math.max(t,Math.min(e,i)):t,ts=i=>Math.round(i*100)/100,Yy=i=>{let t={};for(let e in Es)t[e]=i&&Es[e].includes(i[e])?i[e]:Es[e][0];return t};function Zy(){let i={};for(let t in at.actors){let{x:e,y:n,z:s,yaw:r,...o}=at.actors[t];i[t]=o}return{seq:at.seq,belt:at.belt,actors:i,traps:at.traps,fest:at.fest,nextFest:at.nextFest,guar:at.guar}}function $y(){let i=[ts(H.x),ts(H.y),ts(H.z),ts(H.yaw),H.air>.12?1:0],t={name:vt.name,look:vt.look};if(He()&&!ve){i.push(ts(at.now));for(let e of Object.values(at.actors))e.bot&&i.push(e.base,ts(e.x),ts(e.z),ts(e.yaw));t.host=Ti,t.S=Zy()}else(ve||!fe())&&(t.profile=Oo());return{pos:i,info:t}}function Jy(i){let t=i.info,e=In.get(i.id),n=!e;if(e||In.set(i.id,e={x:0,y:0,z:0,yaw:0}),Object.assign(e,{p:i,name:String(t.name||"Player").slice(0,14),look:Yy(t.look)}),n&&(Kt(e.name+" is here"),ce.cash()),Number.isInteger(t.host)&&t.S&&t.S.actors){if(He()&&!ve&&(Ti>t.host||Ti===t.host&&It.id<i.id)||!He()&&Ve&&Ve!==i.id&&(Ti>t.host||Ti===t.host&&Ve<i.id&&It.peers.has(Ve)))return;Ky(i,t)}else He()&&!ve&&t.profile&&!at.actors[i.id]&&Ie.add(i.id,{...t.profile,name:e.name})&&Kt(e.name+" moved in next door")}function Ky(i,t){if(ve&&!t.S.actors[It.id]){Ve=i.id,Ti=t.host;return}let e=at.actors,n=fe();Ve=i.id,Ti=t.host,Ie=null;let s=Po!==null&&np===i.id?at.now:i.pos&&i.pos[5]||at.now;at={...t.S,now:s};for(let o in at.actors){let a=e[o]||{},c=ie[at.actors[o].base]||ie[0];Object.assign(at.actors[o],{x:a.x===void 0?c.x:a.x,y:a.y||0,z:a.z===void 0?c.z:a.z,yaw:a.yaw||0})}ve&&(ve=!1,Cs());let r=fe();r&&(Hr=null,Oo(),(!n||n.base!==r.base)&&Yr(),(!n||n.reb!==r.reb)&&H.avatar.set(vt.look,"",r.reb>0),N0())}function jy(i){let t=In.get(i.id);if(!t)return;let e=i.pos;if(t.x=Rs(e[0],-99,99),t.y=Rs(e[1],-9,60),t.z=Rs(e[2],-99,99),t.yaw=Rs(e[3],-1e4,1e4),t.air=e[4]>0,He()&&!ve)Ie.setPos(i.id,t.x,t.y,t.z,t.yaw);else if(i.id===Ve&&typeof e[5]=="number"&&(Po=e[5],np=i.id,!ve)){let n=Po-at.now;at.now=Math.abs(n)>1.5?Po:at.now+n*.1;for(let s=6;s+3<e.length;s+=4){let r=Object.values(at.actors).find(o=>o.bot&&o.base===e[s]);r&&(r.x=Rs(e[s+1],-99,99),r.z=Rs(e[s+2],-99,99),r.yaw=Rs(e[s+3],-1e4,1e4))}}}function Qy(i,t){let e=In.get(i.id);if(e){if(t.t==="act"&&He()&&!ve)Ie.act(i.id,t);else if(t.t==="ev"&&i.id===Ve&&!ve&&typeof t.k=="string"&&t.d)sp(t.k,t.d);else if(t.t==="say"&&C0[t.i]){let n=ri.get(i.id);n&&dp(n.g,C0[t.i]),Kt(e.name+": "+C0[t.i])}}}function t_(i){let t=In.get(i.id);In.delete(i.id),t&&Kt(t.name+" left"),He()&&!ve&&(Ie.remove(i.id),Ie.fill())}function e_(){if(!It||He()||ve||!fe())return;let i=It.peers.get(Ve);if(!(i&&!i.away||[...It.peers.values()].filter(e=>!e.away&&e.id!==Ve&&at.actors[e.id]).map(e=>e.id).concat(It.id).sort()[0]!==It.id)){if(Ti++,Ve=It.id,Ie=new Er(at,ip),!i)for(let e of Ie.list())!e.bot&&e.id!==It.id&&!It.peers.has(e.id)&&Ie.remove(e.id);Ie.fill(),Kt("You're running the street now")}}function dp(i,t){i.userData.b&&(i.remove(i.userData.b),i.userData.b.userData.dispose(),clearTimeout(i.userData.bt));let e=i.userData.b=Xn([[t,"#ffe14d",44]],5);e.position.y=5.2,i.add(e),i.userData.bt=setTimeout(()=>{i.remove(e),e.userData.dispose(),i.userData.b===e&&(i.userData.b=null)},4e3)}C0.forEach((i,t)=>{let e=document.createElement("button");e.textContent=i,e.onclick=()=>{ht("says").hidden=!0,e.blur(),It&&(dp(H.avatar.group,i),It.send({t:"say",i:t}))},ht("says").appendChild(e)});function I0(i,t){if(It)return;O0(!0),Cs(),Ci();let e=Oo(),n={},s=new URLSearchParams(location.search);if(s.has("test")&&(s.get("relay")&&(n.relays=[s.get("relay")]),n.noDirect=s.has("nodirect")),ve=!t,Po=null,Ti=1,Hr=e,It=new p0(i,$y,{info:Jy,pos:jy,msg:Qy,gone:t_,full(){P0(),Cn("That street is full",`<p>A room holds ${m0} players.</p>`,[["OK",null,"hot"]])}},n),history.replaceState(null,"",location.pathname+location.search+"#"+i),ht("chat").hidden=!1,ht("friends").textContent=i,t){Ve=le=It.id,R0(e),su();return}Ve=null,le=It.id;let r=at.actors.me;r&&(delete at.actors.me,r.id=le,at.actors[le]=r);let o=It,a=Date.now();Kt("Joining room "+i+"…",!0);let c=setInterval(()=>{if(It!==o||!ve){clearInterval(c);return}Date.now()-a<(In.size?2e4:9e3)||(clearInterval(c),ve=!1,Ve=It.id,R0(Hr),Cn("Nobody here yet",`<p>${It.online?"No one is in room <b>"+It.code+"</b> right now. Check the code with your friend, or stay and wait for them.":"The connection to the room isn't working. Check your internet and try again."}</p>`,[["Wait here",null,"hot"],["Leave room",P0]]))},200)}function P0(){if(!It)return;let i=Oo();It.leave(),In.clear(),It=null,ve=!1,Ve=null,le="me",R0(i),history.replaceState(null,"",location.pathname+location.search),ht("chat").hidden=ht("says").hidden=!0,ht("friends").textContent="Friends",Ci()}function su(){if(!It){Cn("Play with friends",`<p>Up to ${m0} people can share one street and shlep from each other. One of you makes a room and the others join with its code. You bring your own base with you, and whatever gets shlepped stays shlepped.</p><input id="code" maxlength="8" placeholder="Room code" aria-label="Room code" autocomplete="off" autocapitalize="characters" spellcheck="false">`,[["Join with this code",()=>{let t=g0(ht("code").value);return t.length!==6?(Kt("A room code has 6 letters and numbers"),ht("code").focus(),!0):(I0(t,!1),!0)},"hot"],["Make a new room",()=>(I0(kd(),!0),!0)],["Close"]]),ht("code").addEventListener("keydown",t=>{t.key==="Enter"&&ht("mbtns").firstChild.click()});return}let i=location.href.replace(/[?].*?(?=#)/,"");Cn("Room "+It.code,'<p>Tell your friends this code, or send them the link.</p><div id="people"></div>',[["Send invite link",t=>{let e=()=>{t.textContent="Link copied"};return Vr&&navigator.share?navigator.share({title:"Shlep a Brainrot",text:"Join my Shlep a Brainrot room: "+It.code,url:i}).catch(()=>{}):navigator.clipboard?navigator.clipboard.writeText(i).then(e,()=>{t.textContent=i}):t.textContent=i,!0},"hot"],["Leave room",P0,"danger"],["Close"]]),$h="",pp()}var $h="";function pp(){let i=ht("people");if(!i||!It||!Ts())return;let t=`<div class="who"><span>${Si(vt.name)} (you)</span></div>`+[...In.values()].map(e=>`<div class="who"><span>${Si(e.name)}${e.p.away?" <small>away</small>":e.p.direct?"":" <small>slower link</small>"}</span></div>`).join("")+(In.size?"":`<p class="dim">${It.online?"Waiting for someone to join…":"Connecting…"}</p>`);t!==$h&&($h=t,i.innerHTML=t)}var qr=performance.now(),jd=0,Qd=null;function mp(i){Bs+=i,Gr=[];for(let h of Object.values(at.actors))Gr[h.base]=h;_e.poll();let t=Ts();if((!Dn||t)&&_e.connected&&(Hd.update(t?ht("modal"):ht("start"),performance.now()),t&&_e.hit("circle")&&Cs()),!Dn){zo.step(i),Gt.yaw=.5+Math.sin(Bs*.1)*.35,Gt.pitch=.3,H.x=0,H.z=-26,H.y=.3,H.yaw=Gt.yaw+.5,H.avatar.animate(i,0,!1);return}ve||(He()?Ie.step(i):(at.now+=i,e_()));let e=nn.x,n=nn.y,s=jh||!!es.Space,r=Qh||!!es.KeyE,o=fe();for(let h in T0)es[h]&&(e+=T0[h][0],n+=T0[h][1]);_e.connected&&(e+=_e.dx,n+=_e.dy,s=s||_e.down("cross"),r=r||_e.down("square"),Gt.yaw-=_e.rx*i*2.8,Gt.pitch+=_e.ry*i*2,(_e.rx||_e.ry)&&(Gt.idle=0),t||(_e.hit("options")&&nu(),_e.hit("triangle")&&tu(),_e.hit("circle","r2")&&U0(),_e.hit("l1")&&Bo(0),_e.hit("r1")&&Bo(1),_e.hit("l2")&&Bo(2)));let a=o&&o.stun>at.now;(t||a||ve)&&(e=n=0,s=r=!1);let c=Math.hypot(e,n);c>1&&(e/=c,n/=c),Gt.idle+=i,Gt.idle>1.2&&!ke&&c>.2&&(Gt.yaw-=e*i*1.3),wy(i,e,n,s),c>.1&&(H.yaw=Gt.yaw+Math.PI+Math.atan2(-e,n)),He()&&!ve&&Ie.setPos(le,H.x,H.y,H.z,H.yaw),ky(i),zy(i,r);let l=H.avatar;if(l.animate(i,Math.hypot(e,n)*11,H.air>.12),l.group.rotation.x=a?-.9:0,o&&o.carry&&(l.armL.rotation.x=l.armR.rotation.x=-2.9),H.swing>0&&(H.swing-=i,l.armR.rotation.x=-2.6+H.swing*5),(jd-=i)<=0){if(jd=.15,Vy(),Qi("goal",en.text),ht("bar").style.width=en.frac*100+"%",By(),N0(),It&&pp(),o){let u=Yi(o.reb,o.idx),f=x=>x.items.reduce((m,p)=>m+(p?mn(p.i,p.m):0),0)*Yi(x.reb,x.idx),d=o.lock-at.now;Qi("cash",we(o.cash)+Ln),Qi("rate",we(f(o))+"/s"+(u>1?"  x"+u.toFixed(1):"")),Qi("lock",d>0?"🔒 "+Math.ceil(d)+"s":"🔓 Base open"),ht("lock").className=d>10?"":d>0?"warn":"open";let g=n_(o);Qi("slap",g),ht("slap").classList.toggle("off",!!o.carry),[...ht("tools").children].forEach((x,m)=>{let p=iu()[m],A=p?Math.ceil((o.cd[p.id]||0)-at.now):0,M=A>0?A+"s":"";x.lastChild.textContent!==M&&(x.lastChild.textContent=M),x.classList.toggle("off",A>0)}),Wd(Object.values(at.actors).map(x=>({name:x.id===le?vt.name:x.name,me:x.id===le,reb:x.reb,rate:f(x),color:ja[x.base]})).sort((x,m)=>m.rate-x.rate))}let h=at.fest?vs[at.fest.k].name+" "+Math.max(0,Math.ceil(at.fest.until-at.now))+"s":"";h!==Qd&&(Qd=h,ht("fest").hidden=!h,ht("fest").textContent=h)}(L0-=i)<=0&&(L0=5,Ci())}var n_=i=>_o(i.tools).e;function gp(i,t){Ny(i),Py(i),Uy(),Uo.update(i,H.x,H.z,at.fest,at);let e=H.avatar.group;e.position.set(H.x,H.y,H.z),eu(e,H.yaw,i*14),Ty(i),Hy(),Iy(i),t||Is.render(Ue,zr)}var xp=!1;function yp(i){if(xp)return;requestAnimationFrame(yp);let t=Math.min(.25,(i-qr)/1e3);qr=i;let e=t;for(;t>0;){let n=Math.min(t,.03333333333333333);mp(n),t-=n}gp(Math.max(0,e))}var zo=new Er(ih(),()=>{});zo.S.actors={};for(let i=0;i<6;i++)zo.add("d"+i,{name:" ",items:Array.from({length:6},(t,e)=>({i:ni[(i*6+e*5)%30].id}))},!0);zo.fill();at=zo.S;tp();(document.fonts?document.fonts.load("40px Lilita"):Promise.resolve()).catch(()=>{}).then(()=>{qr=performance.now(),requestAnimationFrame(yp)});/[?&]test\b/.test(location.search)&&(window.__game={me:H,cam:Gt,save:vt,keys:es,step:mp,draw:gp,begin:O0,store:Ci,act:oi,enterRoom:I0,leaveRoom:P0,friends:In,views:ri,items:Wr,bases:B0,renderer:Is,respawn:Kh,goHome:Yr,R:eh,stop(){xp=!0},get S(){return at},get sim(){return Ie},get mine(){return fe()},get room(){return It},get isHost(){return He()&&!ve},get goal(){return en},get target(){return Ls},get joining(){return ve}});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

@noble/hashes/utils.js:
  (*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

@noble/curves/utils.js:
@noble/curves/abstract/modular.js:
@noble/curves/abstract/curve.js:
@noble/curves/abstract/weierstrass.js:
@noble/curves/secp256k1.js:
  (*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) *)
*/
