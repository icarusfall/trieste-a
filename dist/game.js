var He=(s,t,e)=>()=>{if(e)throw e[0];try{return s&&(t=s(s=0)),t}catch(i){throw e=[i],i}};var vp=(s,t)=>()=>{try{return t||s((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};function _p(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function wp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Or(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Dd(){let s=Or("canvas");return s.style.display="block",s}function Br(...s){let t="THREE."+s.shift();Vs?Vs("log",t,...s):console.log(t,...s)}function kd(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Xt(...s){s=kd(s);let t="THREE."+s.shift();if(Vs)Vs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Vt(...s){s=kd(s);let t="THREE."+s.shift();if(Vs)Vs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function nn(...s){let t=s.join(" ");t in vu||(vu[t]=!0,Xt(...s))}function Ud(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Hn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ri[s&255]+ri[s>>8&255]+ri[s>>16&255]+ri[s>>24&255]+"-"+ri[t&255]+ri[t>>8&255]+"-"+ri[t>>16&15|64]+ri[t>>24&255]+"-"+ri[e&63|128]+ri[e>>8&255]+"-"+ri[e>>16&255]+ri[e>>24&255]+ri[i&255]+ri[i>>8&255]+ri[i>>16&255]+ri[i>>24&255]).toLowerCase()}function ne(s,t,e){return Math.max(t,Math.min(e,s))}function Mp(s,t){return(s%t+t)%t}function fh(s,t,e){return(1-e)*s+e*t}function Dl(s){return Math.pow(2,Math.floor(Math.log2(s)))}function kl(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Od(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=kl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Bd(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=kl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}function Sp(){let s={enabled:!0,workingColorSpace:Ur,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xe&&(n.r=bn(n.r),n.g=bn(n.g),n.b=bn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xe&&(n.r=Bs(n.r),n.g=Bs(n.g),n.b=Bs(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Sn?Fr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Ur]:{primaries:t,whitePoint:i,transfer:Fr,toXYZ:bu,fromXYZ:wu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Qe},outputColorSpaceConfig:{drawingBufferColorSpace:Qe}},[Qe]:{primaries:t,whitePoint:i,transfer:xe,toXYZ:bu,fromXYZ:wu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Qe}}}),s}function bn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Bs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}function gh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?To.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}function bh(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}function Ch(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Jn.fromArray(s,r);let o=n.x*Math.abs(Jn.x)+n.y*Math.abs(Jn.y)+n.z*Math.abs(Jn.z),l=t.dot(Jn),h=e.dot(Jn),c=i.dot(Jn);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}function Pu(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Hn()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}function Xa(s,t,e,i,n,r){Ds.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(Rr.x=r*Ds.x-n*Ds.y,Rr.y=n*Ds.x+r*Ds.y):Rr.copy(Ds),s.copy(t),s.x+=Rr.x,s.y+=Rr.y,s.applyMatrix4(Hd)}function Hp(s,t,e,i,n,r,a,o){let l;if(t.side===ti?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===cn,o),l===null)return null;io.copy(o),io.applyMatrix4(s.matrixWorld);let h=e.ray.origin.distanceTo(io);return h<e.near||h>e.far?null:{distance:h,point:io.clone(),object:s}}function no(s,t,e,i,n,r,a,o,l,h){s.getVertexAttribute("position",o,ja),s.getVertexAttribute("position",l,Za),s.getVertexAttribute("position",h,Ja);let c=Hp(s,t,e,i,ja,Za,Ja,Bu);if(c){let u=new k;Ys.getBarycoord(Bu,ja,Za,Ja,u),n&&(s.getVertexAttribute("uv",o,Ka),s.getVertexAttribute("uv",l,Qa),s.getVertexAttribute("uv",h,to),c.uv=new ot().addScaledVector(Ka,u.x).addScaledVector(Qa,u.y).addScaledVector(to,u.z)),r&&(s.getVertexAttribute("uv1",o,Ka),s.getVertexAttribute("uv1",l,Qa),s.getVertexAttribute("uv1",h,to),c.uv1=new ot().addScaledVector(Ka,u.x).addScaledVector(Qa,u.y).addScaledVector(to,u.z)),a&&(s.getVertexAttribute("normal",o,Uu),s.getVertexAttribute("normal",l,Fu),s.getVertexAttribute("normal",h,Ou),c.normal=new k().addScaledVector(Uu,u.x).addScaledVector(Fu,u.y).addScaledVector(Ou,u.z),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:l,c:h,normal:new k,materialIndex:0};Ys.getNormal(ja,Za,Ja,d.normal),c.face=d,c.barycoord=u}return c}function Mc(){let s=0,t=0,e=0,i=0;function n(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){n(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,c,u){let d=(a-r)/h-(o-r)/(h+c)+(o-a)/c,f=(o-a)/c-(l-a)/(c+u)+(l-o)/u;d*=c,f*=c,n(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+i*o}}}function Xu(s,t,e,i,n){let r=(i-t)*.5,a=(n-e)*.5,o=s*s,l=s*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*s+e}function Wp(s,t){let e=1-s;return e*e*t}function Xp(s,t){return 2*(1-s)*s*t}function qp(s,t){return s*s*t}function Nr(s,t,e,i){return Wp(s,t)+Xp(s,e)+qp(s,i)}function Yp(s,t){let e=1-s;return e*e*e*t}function $p(s,t){let e=1-s;return 3*e*e*s*t}function jp(s,t){return 3*(1-s)*s*s*t}function Zp(s,t){return s*s*s*t}function Dr(s,t,e,i,n){return Yp(s,t)+$p(s,e)+jp(s,i)+Zp(s,n)}function Jp(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=Gd(s,0,n,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,h;if(i&&(r=im(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let c=o,u=l;for(let d=e;d<n;d+=e){let f=s[d],p=s[d+1];f<o&&(o=f),p<l&&(l=p),f>c&&(c=f),p>u&&(u=p)}h=Math.max(c-o,u-l),h=h!==0?32767/h:0}return ea(r,a,e,o,l,h,0),a}function Gd(s,t,e,i,n){let r;if(n===fm(s,t,e,i)>0)for(let a=t;a<e;a+=i)r=qu(a/i|0,s[a],s[a+1],r);else for(let a=e-i;a>=t;a-=i)r=qu(a/i|0,s[a],s[a+1],r);return r&&rr(r,r.next)&&(na(r),r=r.next),r}function ns(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(rr(e,e.next)||Pe(e.prev,e,e.next)===0)){if(na(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ea(s,t,e,i,n,r,a){if(!s)return;!a&&r&&om(s,i,n,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,h=s.next;if(r?Qp(s,i,n,r):Kp(s)){t.push(l.i,s.i,h.i),na(s),s=h.next,o=h.next;continue}if(s=h,s===o){a?a===1?(s=tm(ns(s),t),ea(s,t,e,i,n,r,2)):a===2&&em(s,t,e,i,n,r):ea(ns(s),t,e,i,n,r,1);break}}}function Kp(s){let t=s.prev,e=s,i=s.next;if(Pe(t,e,i)>=0)return!1;let n=t.x,r=e.x,a=i.x,o=t.y,l=e.y,h=i.y,c=Math.min(n,r,a),u=Math.min(o,l,h),d=Math.max(n,r,a),f=Math.max(o,l,h),p=i.next;for(;p!==t;){if(p.x>=c&&p.x<=d&&p.y>=u&&p.y<=f&&Lr(n,o,r,l,a,h,p.x,p.y)&&Pe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Qp(s,t,e,i){let n=s.prev,r=s,a=s.next;if(Pe(n,r,a)>=0)return!1;let o=n.x,l=r.x,h=a.x,c=n.y,u=r.y,d=a.y,f=Math.min(o,l,h),p=Math.min(c,u,d),x=Math.max(o,l,h),m=Math.max(c,u,d),g=Wh(f,p,t,e,i),v=Wh(x,m,t,e,i),S=s.prevZ,_=s.nextZ;for(;S&&S.z>=g&&_&&_.z<=v;){if(S.x>=f&&S.x<=x&&S.y>=p&&S.y<=m&&S!==n&&S!==a&&Lr(o,c,l,u,h,d,S.x,S.y)&&Pe(S.prev,S,S.next)>=0||(S=S.prevZ,_.x>=f&&_.x<=x&&_.y>=p&&_.y<=m&&_!==n&&_!==a&&Lr(o,c,l,u,h,d,_.x,_.y)&&Pe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;S&&S.z>=g;){if(S.x>=f&&S.x<=x&&S.y>=p&&S.y<=m&&S!==n&&S!==a&&Lr(o,c,l,u,h,d,S.x,S.y)&&Pe(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;_&&_.z<=v;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=m&&_!==n&&_!==a&&Lr(o,c,l,u,h,d,_.x,_.y)&&Pe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function tm(s,t){let e=s;do{let i=e.prev,n=e.next.next;!rr(i,n)&&Wd(i,e,e.next,n)&&ia(i,n)&&ia(n,i)&&(t.push(i.i,e.i,n.i),na(e),na(e.next),e=s=n),e=e.next}while(e!==s);return ns(e)}function em(s,t,e,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&cm(a,o)){let l=Xd(a,o);a=ns(a,a.next),l=ns(l,l.next),ea(a,t,e,i,n,r,0),ea(l,t,e,i,n,r,0);return}o=o.next}a=a.next}while(a!==s)}function im(s,t,e,i){let n=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:s.length,h=Gd(s,o,l,i,!1);h===h.next&&(h.steiner=!0),n.push(hm(h))}n.sort(nm);for(let r=0;r<n.length;r++)e=sm(n[r],e);return e}function nm(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function sm(s,t){let e=rm(s,t);if(!e)return t;let i=Xd(e,s);return ns(i,i.next),ns(e,e.next)}function rm(s,t){let e=t,i=s.x,n=s.y,r=-1/0,a;if(rr(s,e))return e;do{if(rr(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let u=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,h=a.y,c=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Vd(n<h?i:r,n,l,h,n<h?r:i,n,e.x,e.y)){let u=Math.abs(n-e.y)/(i-e.x);ia(e,s)&&(u<c||u===c&&(e.x>a.x||e.x===a.x&&am(a,e)))&&(a=e,c=u)}e=e.next}while(e!==o);return a}function am(s,t){return Pe(s.prev,s,t.prev)<0&&Pe(t.next,s,s.next)<0}function om(s,t,e,i){let n=s;do n.z===0&&(n.z=Wh(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,lm(n)}function lm(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let h=0;h<e&&(o++,a=a.nextZ,!!a);h++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(n=i,i=i.nextZ,o--):(n=a,a=a.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=a}r.nextZ=null,e*=2}while(t>1);return s}function Wh(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function hm(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Vd(s,t,e,i,n,r,a,o){return(n-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(n-a)*(i-o)}function Lr(s,t,e,i,n,r,a,o){return!(s===a&&t===o)&&Vd(s,t,e,i,n,r,a,o)}function cm(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!um(s,t)&&(ia(s,t)&&ia(t,s)&&dm(s,t)&&(Pe(s.prev,s,t.prev)||Pe(s,t.prev,t))||rr(s,t)&&Pe(s.prev,s,s.next)>0&&Pe(t.prev,t,t.next)>0)}function Pe(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function rr(s,t){return s.x===t.x&&s.y===t.y}function Wd(s,t,e,i){let n=oo(Pe(s,t,e)),r=oo(Pe(s,t,i)),a=oo(Pe(e,i,s)),o=oo(Pe(e,i,t));return!!(n!==r&&a!==o||n===0&&ao(s,e,t)||r===0&&ao(s,i,t)||a===0&&ao(e,s,i)||o===0&&ao(e,t,i))}function ao(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function oo(s){return s>0?1:s<0?-1:0}function um(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Wd(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function ia(s,t){return Pe(s.prev,s,s.next)<0?Pe(s,t,s.next)>=0&&Pe(s,s.prev,t)>=0:Pe(s,t,s.prev)<0||Pe(s,s.next,t)<0}function dm(s,t){let e=s,i=!1,n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function Xd(s,t){let e=Xh(s.i,s.x,s.y),i=Xh(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function qu(s,t,e,i){let n=Xh(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function na(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Xh(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function fm(s,t,e,i){let n=0;for(let r=t,a=e-i;r<e;r+=i)n+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return n}function Yu(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function $u(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}function mm(s,t,e){if(e.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){let r=s[i];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function cs(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(ju(n))n.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(ju(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function hi(s){let t={};for(let e=0;e<s.length;e++){let i=cs(s[e]);for(let n in i)t[n]=i[n]}return t}function ju(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function gm(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Sc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}function Us(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function lo(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Yd(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function vm(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function _m(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=Yd(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=vm(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function Zu(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function Ju(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}function Ac(s,t,e,i){let n=Cm(i);switch(e){case gc:return s*t;case tl:return s*t/n.components*n.byteLength;case el:return s*t/n.components*n.byteLength;case zn:return s*t*2/n.components*n.byteLength;case il:return s*t*2/n.components*n.byteLength;case yc:return s*t*3/n.components*n.byteLength;case Ni:return s*t*4/n.components*n.byteLength;case nl:return s*t*4/n.components*n.byteLength;case ma:case ga:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ya:case xa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case rl:case ol:return Math.max(s,16)*Math.max(t,8)/4;case sl:case al:return Math.max(s,8)*Math.max(t,8)/2;case ll:case hl:case ul:case dl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case cl:case va:case fl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case pl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ml:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case gl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case yl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case xl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case vl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case _l:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case bl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case wl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Tl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case El:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Al:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Rl:case Cl:case Il:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Pl:case Ll:return Math.ceil(s/4)*Math.ceil(t/4)*8;case _a:case Nl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Cm(s){switch(s){case wi:case dc:return{byteLength:1,components:1};case cr:case fc:case Li:return{byteLength:2,components:1};case Ko:case Qo:return{byteLength:2,components:4};case Pi:case Jo:case _i:return{byteLength:4,components:1};case pc:case mc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var id,Zh,nd,rs,sd,lr,cn,ti,_e,as,hr,Jh,Kh,Qh,rd,os,ad,od,ld,hd,cd,ud,dd,fd,tc,ec,pd,md,gd,yd,xd,vd,_d,bd,wd,mo,go,yo,zs,xo,vo,_o,bo,ic,Md,Sd,un,nc,sc,rc,ac,oc,lc,hc,cc,Mn,Bn,fa,pa,Hs,en,wo,Re,Zo,uc,mi,Td,ls,wi,dc,fc,cr,Jo,Pi,_i,Li,Ko,Qo,hs,pc,mc,gc,yc,Ni,sn,dn,tl,el,zn,il,nl,ma,ga,ya,xa,sl,rl,al,ol,ll,hl,cl,ul,dl,va,fl,pl,ml,gl,yl,xl,vl,_l,bl,wl,Ml,Sl,Tl,El,Al,Rl,Cl,Il,Pl,Ll,_a,Nl,kr,Mo,fo,zh,Hh,Gh,Vh,Ed,ba,Ad,Sn,Qe,Ur,Fr,xe,po,Rd,Cd,Id,Pd,xc,Ld,Nd,vc,_c,bc,wc,Fi,Gs,bp,vu,Vs,Fd,rn,ri,dh,So,ot,an,k,ph,_u,Zt,mh,bu,wu,ue,bs,To,Tp,Ws,Ep,yh,gi,Se,Eo,oi,zr,Ao,ge,ws,Gi,Ap,Rp,Cn,ka,Ei,Mu,Su,on,Hr,Cp,Tu,Ms,gn,Ua,Mr,Ip,Pp,Eu,Au,Ru,Cu,Lp,Ss,xh,vh,_h,yi,Le,Np,Xs,zd,Vi,jn,Ft,ai,Gr,qs,Wi,yn,wh,xn,Ts,Es,Iu,Mh,Sh,Th,Eh,Ah,Rh,Ys,ln,vn,Xi,Fa,As,Rs,Cs,In,Pn,Zn,Sr,Oa,Ba,Jn,Dp,Ge,za,kp,We,$s,js,jt,Up,Tr,Ih,Nn,Fp,Ui,Ph,Is,Ai,Er,Qi,Ha,Ga,Te,Vr,fi,Zs,Lh,Op,Bp,qi,zp,hn,Js,Ps,Ar,Ls,Ns,Ds,Rr,Hd,Va,Cr,Wa,Lu,Nh,Nu,Wr,_n,Dh,qa,Ya,Ro,wn,Du,Kn,$a,ku,ja,Za,Ja,Uu,Fu,Ou,Ka,Qa,to,kh,eo,Bu,io,Yt,es,Ks,ks,zu,so,Hu,Gp,Ir,Pr,Qs,Qn,Vp,ro,Dn,Gu,Co,Xr,is,Yi,qr,Yr,li,tr,xi,Ri,Io,$r,Ci,er,Po,Vu,Wu,Uh,Fh,Oh,ir,jr,Lo,Zr,nr,Jr,Kr,Qr,No,Do,ta,sr,qh,ts,sa,pm,ra,ve,Ee,kn,ar,qd,ym,xm,vi,ko,aa,oa,Uo,Fo,Un,Oo,Bo,zo,Ho,Ii,Fn,Go,Vo,Wo,la,On,Xo,qo,$d,Yo,ha,ca,Bh,Ku,Qu,$o,ho,co,tn,ua,Ln,td,ed,pi,ss,Yh,da,Fs,Os,or,jo,Tc,bm,Ec,wm,Mm,Sm,Tm,Em,Am,Rm,uo,$h,Ie,Yv,jh,Rc=He(()=>{id=0,Zh=1,nd=2,rs=1,sd=2,lr=3,cn=0,ti=1,_e=2,as=0,hr=1,Jh=2,Kh=3,Qh=4,rd=5,os=100,ad=101,od=102,ld=103,hd=104,cd=200,ud=201,dd=202,fd=203,tc=204,ec=205,pd=206,md=207,gd=208,yd=209,xd=210,vd=211,_d=212,bd=213,wd=214,mo=0,go=1,yo=2,zs=3,xo=4,vo=5,_o=6,bo=7,ic=0,Md=1,Sd=2,un=0,nc=1,sc=2,rc=3,ac=4,oc=5,lc=6,hc=7,cc=300,Mn=301,Bn=302,fa=303,pa=304,Hs=1e3,en=1001,wo=1002,Re=1003,Zo=1004,uc=1005,mi=1006,Td=1007,ls=1008,wi=1009,dc=1010,fc=1011,cr=1012,Jo=1013,Pi=1014,_i=1015,Li=1016,Ko=1017,Qo=1018,hs=1020,pc=35902,mc=35899,gc=1021,yc=1022,Ni=1023,sn=1026,dn=1027,tl=1028,el=1029,zn=1030,il=1031,nl=1033,ma=33776,ga=33777,ya=33778,xa=33779,sl=35840,rl=35841,al=35842,ol=35843,ll=36196,hl=37492,cl=37496,ul=37488,dl=37489,va=37490,fl=37491,pl=37808,ml=37809,gl=37810,yl=37811,xl=37812,vl=37813,_l=37814,bl=37815,wl=37816,Ml=37817,Sl=37818,Tl=37819,El=37820,Al=37821,Rl=36492,Cl=36494,Il=36495,Pl=36283,Ll=36284,_a=36285,Nl=36286,kr=2300,Mo=2301,fo=2302,zh=2303,Hh=2400,Gh=2401,Vh=2402,Ed=3200,ba=0,Ad=1,Sn="",Qe="srgb",Ur="srgb-linear",Fr="linear",xe="srgb",po=7680,Rd=519,Cd=512,Id=513,Pd=514,xc=515,Ld=516,Nd=517,vc=518,_c=519,bc=35044,wc="300 es",Fi=2e3,Gs=2001;bp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(bp.Float16Array=Float16Array);vu={},Vs=null;Fd={[mo]:mo,[yo]:_o,[xo]:xo,[zs]:vo,[go]:go,[_o]:yo,[bo]:bo,[vo]:zs},rn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},ri=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dh=Math.PI/180,So=180/Math.PI;ot=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},an=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],h=i[n+1],c=i[n+2],u=i[n+3],d=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||l!==d||h!==f||c!==p){let m=l*d+h*f+c*p+u*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),S=Math.sin(v);g=Math.sin(g*v)/S,o=Math.sin(o*v)/S,l=l*g+d*o,h=h*g+f*o,c=c*g+p*o,u=u*g+x*o}else{l=l*g+d*o,h=h*g+f*o,c=c*g+p*o,u=u*g+x*o;let v=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=v,h*=v,c*=v,u*=v}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],h=i[n+2],c=i[n+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+c*u+l*f-h*d,t[e+1]=l*p+c*d+h*u-o*f,t[e+2]=h*p+c*f+o*d-l*u,t[e+3]=c*p-o*u-l*d-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(i/2),c=o(n/2),u=o(r/2),d=l(i/2),f=l(n/2),p=l(r/2);switch(a){case"XYZ":this._x=d*c*u+h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u-d*f*p;break;case"YXZ":this._x=d*c*u+h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u+d*f*p;break;case"ZXY":this._x=d*c*u-h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u-d*f*p;break;case"ZYX":this._x=d*c*u-h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u+d*f*p;break;case"YZX":this._x=d*c*u+h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u-d*f*p;break;case"XZY":this._x=d*c*u-h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u+d*f*p;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],c=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-h)*f,this._z=(a-n)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(c-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+h)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-h)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(r+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=i*c+a*o+n*h-r*l,this._y=n*c+a*l+r*o-i*h,this._z=r*c+a*h+i*l-n*o,this._w=a*c-i*o-n*l-r*h,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let h=Math.acos(o),c=Math.sin(h);l=Math.sin(l*h)/c,e=Math.sin(e*h)/c,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_u.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_u.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*n-o*i),c=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+l*h+a*u-o*c,this.y=i+l*c+o*h-r*u,this.z=n+l*u+r*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ph.copy(this).projectOnVector(t),this.sub(ph)}reflect(t){return this.sub(ph.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ph=new k,_u=new an,Zt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,h)}set(t,e,i,n,r,a,o,l,h){let c=this.elements;return c[0]=t,c[1]=n,c[2]=o,c[3]=e,c[4]=r,c[5]=l,c[6]=i,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],c=i[4],u=i[7],d=i[2],f=i[5],p=i[8],x=n[0],m=n[3],g=n[6],v=n[1],S=n[4],_=n[7],R=n[2],M=n[5],y=n[8];return r[0]=a*x+o*v+l*R,r[3]=a*m+o*S+l*M,r[6]=a*g+o*_+l*y,r[1]=h*x+c*v+u*R,r[4]=h*m+c*S+u*M,r[7]=h*g+c*_+u*y,r[2]=d*x+f*v+p*R,r[5]=d*m+f*S+p*M,r[8]=d*g+f*_+p*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*o*h-i*r*c+i*o*l+n*r*h-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=c*a-o*h,d=o*l-c*r,f=h*r-a*l,p=e*u+i*d+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(n*h-c*i)*x,t[2]=(o*i-n*a)*x,t[3]=d*x,t[4]=(c*e-n*l)*x,t[5]=(n*r-o*e)*x,t[6]=f*x,t[7]=(i*l-h*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*a+h*o)+a+t,-n*h,n*l,-n*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return nn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mh.makeScale(t,e)),this}rotate(t){return nn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mh.makeRotation(-t)),this}translate(t,e){return nn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},mh=new Zt,bu=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wu=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ue=Sp();To=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{bs===void 0&&(bs=Or("canvas")),bs.width=t.width,bs.height=t.height;let n=bs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=bs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Or("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=bn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(bn(e[i]/255)*255):e[i]=bn(e[i]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Tp=0,Ws=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=Hn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(gh(n[a].image)):r.push(gh(n[a]))}else r=gh(n);i.url=r}return e||(t.images[this.uuid]=i),i}};Ep=0,yh=new k,gi=class s extends rn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=en,n=en,r=mi,a=ls,o=Ni,l=wi,h=s.DEFAULT_ANISOTROPY,c=Sn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=Hn(),this.name="",this.source=new Ws(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yh).x}get height(){return this.source.getSize(yh).y}get depth(){return this.source.getSize(yh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hs:t.x=t.x-Math.floor(t.x);break;case en:t.x=t.x<0?0:1;break;case wo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hs:t.y=t.y-Math.floor(t.y);break;case en:t.y=t.y<0?0:1;break;case wo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};gi.DEFAULT_IMAGE=null;gi.DEFAULT_MAPPING=cc;gi.DEFAULT_ANISOTROPY=1;Se=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ne(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,h=l[0],c=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(h+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(h+1)/2,_=(f+1)/2,R=(g+1)/2,M=(c+d)/4,y=(u+x)/4,b=(p+m)/4;return S>_&&S>R?S<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(S),n=M/i,r=y/i):_>R?_<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(_),i=M/n,r=b/n):R<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(R),i=y/r,n=b/r),this.set(i,n,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(d-c)*(d-c));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-x)/v,this.z=(d-c)/v,this.w=Math.acos((h+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Eo=class extends rn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new gi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:mi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Ws(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},oi=class extends Eo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},zr=class extends gi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Re,this.minFilter=Re,this.wrapR=en,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Ao=class extends gi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Re,this.minFilter=Re,this.wrapR=en,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},ge=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,r,a,o,l,h,c,u,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,h,c,u,d,f,p,x,m)}set(t,e,i,n,r,a,o,l,h,c,u,d,f,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=h,g[6]=c,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/ws.setFromMatrixColumn(t,0).length(),r=1/ws.setFromMatrixColumn(t,1).length(),a=1/ws.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),h=Math.sin(n),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*c,f=a*u,p=o*c,x=o*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=f+p*h,e[5]=d-x*h,e[9]=-o*l,e[2]=x-d*h,e[6]=p+f*h,e[10]=a*l}else if(t.order==="YXZ"){let d=l*c,f=l*u,p=h*c,x=h*u;e[0]=d+x*o,e[4]=p*o-f,e[8]=a*h,e[1]=a*u,e[5]=a*c,e[9]=-o,e[2]=f*o-p,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*c,f=l*u,p=h*c,x=h*u;e[0]=d-x*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*c,e[9]=x-d*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*c,f=a*u,p=o*c,x=o*u;e[0]=l*c,e[4]=p*h-f,e[8]=d*h+x,e[1]=l*u,e[5]=x*h+d,e[9]=f*h-p,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*h,p=o*l,x=o*h;e[0]=l*c,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*c,e[9]=-o*c,e[2]=-h*c,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,f=a*h,p=o*l,x=o*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=d*u+x,e[5]=a*c,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*c,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ap,t,Rp)}lookAt(t,e,i){let n=this.elements;return Ei.subVectors(t,e),Ei.lengthSq()===0&&(Ei.z=1),Ei.normalize(),Cn.crossVectors(i,Ei),Cn.lengthSq()===0&&(Math.abs(i.z)===1?Ei.x+=1e-4:Ei.z+=1e-4,Ei.normalize(),Cn.crossVectors(i,Ei)),Cn.normalize(),ka.crossVectors(Ei,Cn),n[0]=Cn.x,n[4]=ka.x,n[8]=Ei.x,n[1]=Cn.y,n[5]=ka.y,n[9]=Ei.y,n[2]=Cn.z,n[6]=ka.z,n[10]=Ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],c=i[1],u=i[5],d=i[9],f=i[13],p=i[2],x=i[6],m=i[10],g=i[14],v=i[3],S=i[7],_=i[11],R=i[15],M=n[0],y=n[4],b=n[8],L=n[12],A=n[1],I=n[5],D=n[9],P=n[13],U=n[2],H=n[6],B=n[10],z=n[14],j=n[3],q=n[7],$=n[11],at=n[15];return r[0]=a*M+o*A+l*U+h*j,r[4]=a*y+o*I+l*H+h*q,r[8]=a*b+o*D+l*B+h*$,r[12]=a*L+o*P+l*z+h*at,r[1]=c*M+u*A+d*U+f*j,r[5]=c*y+u*I+d*H+f*q,r[9]=c*b+u*D+d*B+f*$,r[13]=c*L+u*P+d*z+f*at,r[2]=p*M+x*A+m*U+g*j,r[6]=p*y+x*I+m*H+g*q,r[10]=p*b+x*D+m*B+g*$,r[14]=p*L+x*P+m*z+g*at,r[3]=v*M+S*A+_*U+R*j,r[7]=v*y+S*I+_*H+R*q,r[11]=v*b+S*D+_*B+R*$,r[15]=v*L+S*P+_*z+R*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15],v=l*f-h*d,S=o*f-h*u,_=o*d-l*u,R=a*f-h*c,M=a*d-l*c,y=a*u-o*c;return e*(x*v-m*S+g*_)-i*(p*v-m*R+g*M)+n*(p*S-x*R+g*y)-r*(p*_-x*M+m*y)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],h=t[6],c=t[10];return e*(a*c-o*h)-i*(r*c-o*l)+n*(r*h-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],v=e*o-i*a,S=e*l-n*a,_=e*h-r*a,R=i*l-n*o,M=i*h-r*o,y=n*h-r*l,b=c*x-u*p,L=c*m-d*p,A=c*g-f*p,I=u*m-d*x,D=u*g-f*x,P=d*g-f*m,U=v*P-S*D+_*I+R*A-M*L+y*b;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/U;return t[0]=(o*P-l*D+h*I)*H,t[1]=(n*D-i*P-r*I)*H,t[2]=(x*y-m*M+g*R)*H,t[3]=(d*M-u*y-f*R)*H,t[4]=(l*A-a*P-h*L)*H,t[5]=(e*P-n*A+r*L)*H,t[6]=(m*_-p*y-g*S)*H,t[7]=(c*y-d*_+f*S)*H,t[8]=(a*D-o*A+h*b)*H,t[9]=(i*A-e*D-r*b)*H,t[10]=(p*M-x*_+g*v)*H,t[11]=(u*_-c*M-f*v)*H,t[12]=(o*L-a*I-l*b)*H,t[13]=(e*I-i*L+n*b)*H,t[14]=(x*S-p*R-m*v)*H,t[15]=(c*R-u*S+d*v)*H,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,h=r*a,c=r*o;return this.set(h*a+i,h*o-n*l,h*l+n*o,0,h*o+n*l,c*o+i,c*l-n*a,0,h*l-n*o,c*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,c=a+a,u=o+o,d=r*h,f=r*c,p=r*u,x=a*c,m=a*u,g=o*u,v=l*h,S=l*c,_=l*u,R=i.x,M=i.y,y=i.z;return n[0]=(1-(x+g))*R,n[1]=(f+_)*R,n[2]=(p-S)*R,n[3]=0,n[4]=(f-_)*M,n[5]=(1-(d+g))*M,n[6]=(m+v)*M,n[7]=0,n[8]=(p+S)*y,n[9]=(m-v)*y,n[10]=(1-(d+x))*y,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=ws.set(n[0],n[1],n[2]).length(),o=ws.set(n[4],n[5],n[6]).length(),l=ws.set(n[8],n[9],n[10]).length();r<0&&(a=-a),Gi.copy(this);let h=1/a,c=1/o,u=1/l;return Gi.elements[0]*=h,Gi.elements[1]*=h,Gi.elements[2]*=h,Gi.elements[4]*=c,Gi.elements[5]*=c,Gi.elements[6]*=c,Gi.elements[8]*=u,Gi.elements[9]*=u,Gi.elements[10]*=u,e.setFromRotationMatrix(Gi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=Fi,l=!1){let h=this.elements,c=2*r/(e-t),u=2*r/(i-n),d=(e+t)/(e-t),f=(i+n)/(i-n),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===Fi)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Gs)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=x,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Fi,l=!1){let h=this.elements,c=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),f=-(i+n)/(i-n),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===Fi)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Gs)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=p,h[14]=x,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ws=new k,Gi=new ge,Ap=new k(0,0,0),Rp=new k(1,1,1),Cn=new k,ka=new k,Ei=new k,Mu=new ge,Su=new an,on=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],h=n[5],c=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Mu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Su.setFromEuler(this),this.setFromQuaternion(Su,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};on.DEFAULT_ORDER="XYZ";Hr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Cp=0,Tu=new k,Ms=new an,gn=new ge,Ua=new k,Mr=new k,Ip=new k,Pp=new an,Eu=new k(1,0,0),Au=new k(0,1,0),Ru=new k(0,0,1),Cu={type:"added"},Lp={type:"removed"},Ss={type:"childadded",child:null},xh={type:"childremoved",child:null},vh=!0,_h=!0,yi=class s extends rn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=Hn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new k,e=new on,i=new an,n=new k(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ge},normalMatrix:{value:new Zt}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=vh,this.matrixWorldAutoUpdate=_h,this.matrixWorldNeedsUpdate=!1,this.layers=new Hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.premultiply(Ms),this}rotateX(t){return this.rotateOnAxis(Eu,t)}rotateY(t){return this.rotateOnAxis(Au,t)}rotateZ(t){return this.rotateOnAxis(Ru,t)}translateOnAxis(t,e){return Tu.copy(t).applyQuaternion(this.quaternion),this.position.add(Tu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Eu,t)}translateY(t){return this.translateOnAxis(Au,t)}translateZ(t){return this.translateOnAxis(Ru,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ua.copy(t):Ua.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gn.lookAt(Mr,Ua,this.up):gn.lookAt(Ua,Mr,this.up),this.quaternion.setFromRotationMatrix(gn),n&&(gn.extractRotation(n.matrixWorld),Ms.setFromRotationMatrix(gn),this.quaternion.premultiply(Ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Vt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cu),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null):Vt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Lp),xh.child=t,this.dispatchEvent(xh),xh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gn.multiply(t.parent.matrixWorld)),t.applyMatrix4(gn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cu),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,t,Ip),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,Pp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return nn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){nn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return nn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_h}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){nn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_h=t}};yi.DEFAULT_UP=new k(0,1,0);Le=class extends yi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Np={type:"move"},Xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(h,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),f=.02,p=.005;h.inputState.pinching&&d>f+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=f-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Np)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Le;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},zd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},jn={h:0,s:0,l:0};Ft=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=ue.workingColorSpace){return this.r=t,this.g=e,this.b=i,ue.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=ue.workingColorSpace){if(t=Mp(t,1),e=ne(e,0,1),i=ne(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=bh(a,r,t+1/3),this.g=bh(a,r,t),this.b=bh(a,r,t-1/3)}return ue.colorSpaceToWorking(this,n),this}setStyle(t,e=Qe){function i(r){r!==void 0&&parseFloat(r)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qe){let i=zd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bn(t.r),this.g=bn(t.g),this.b=bn(t.b),this}copyLinearToSRGB(t){return this.r=Bs(t.r),this.g=Bs(t.g),this.b=Bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return ue.workingToColorSpace(ai.copy(this),t),Math.round(ne(ai.r*255,0,255))*65536+Math.round(ne(ai.g*255,0,255))*256+Math.round(ne(ai.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(ai.copy(this),e);let i=ai.r,n=ai.g,r=ai.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let u=a-o;switch(h=c<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(ai.copy(this),e),t.r=ai.r,t.g=ai.g,t.b=ai.b,t}getStyle(t=Qe){ue.workingToColorSpace(ai.copy(this),t);let e=ai.r,i=ai.g,n=ai.b;return t!==Qe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Vi),this.setHSL(Vi.h+t,Vi.s+e,Vi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Vi),t.getHSL(jn),Vi.s===0&&(Vi.h=jn.h),jn.s===0&&(jn.h=Vi.h);let i=fh(Vi.h,jn.h,e),n=fh(Vi.s,jn.s,e),r=fh(Vi.l,jn.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ai=new Ft;Ft.NAMES=zd;Gr=class s{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ft(t),this.near=e,this.far=i}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},qs=class extends yi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Wi=new k,yn=new k,wh=new k,xn=new k,Ts=new k,Es=new k,Iu=new k,Mh=new k,Sh=new k,Th=new k,Eh=new Se,Ah=new Se,Rh=new Se,Ys=class s{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Wi.subVectors(t,e),n.cross(Wi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Wi.subVectors(n,e),yn.subVectors(i,e),wh.subVectors(t,e);let a=Wi.dot(Wi),o=Wi.dot(yn),l=Wi.dot(wh),h=yn.dot(yn),c=yn.dot(wh),u=a*h-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(h*l-o*c)*d,p=(a*c-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,xn)===null?!1:xn.x>=0&&xn.y>=0&&xn.x+xn.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,xn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xn.x),l.addScaledVector(a,xn.y),l.addScaledVector(o,xn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return Eh.setScalar(0),Ah.setScalar(0),Rh.setScalar(0),Eh.fromBufferAttribute(t,e),Ah.fromBufferAttribute(t,i),Rh.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Eh,r.x),a.addScaledVector(Ah,r.y),a.addScaledVector(Rh,r.z),a}static isFrontFacing(t,e,i,n){return Wi.subVectors(i,e),yn.subVectors(t,e),Wi.cross(yn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wi.subVectors(this.c,this.b),yn.subVectors(this.a,this.b),Wi.cross(yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;Ts.subVectors(n,i),Es.subVectors(r,i),Mh.subVectors(t,i);let l=Ts.dot(Mh),h=Es.dot(Mh);if(l<=0&&h<=0)return e.copy(i);Sh.subVectors(t,n);let c=Ts.dot(Sh),u=Es.dot(Sh);if(c>=0&&u<=c)return e.copy(n);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0&&l-c>0)return a=l/(l-c),e.copy(i).addScaledVector(Ts,a);Th.subVectors(t,r);let f=Ts.dot(Th),p=Es.dot(Th);if(p>=0&&f<=p)return e.copy(r);let x=f*h-l*p;if(x<=0&&h>=0&&p<=0)return o=h/(h-p),e.copy(i).addScaledVector(Es,o);let m=c*p-f*u;if(m<=0&&u-c>=0&&f-p>=0)return Iu.subVectors(r,n),o=(u-c)/(u-c+(f-p)),e.copy(n).addScaledVector(Iu,o);let g=1/(m+x+d);return a=x*g,o=d*g,e.copy(i).addScaledVector(Ts,a).addScaledVector(Es,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ln=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Xi):Xi.fromBufferAttribute(r,a),Xi.applyMatrix4(t.matrixWorld),this.expandByPoint(Xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fa.copy(i.boundingBox)),Fa.applyMatrix4(t.matrixWorld),this.union(Fa)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Xi),Xi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Sr),Oa.subVectors(this.max,Sr),As.subVectors(t.a,Sr),Rs.subVectors(t.b,Sr),Cs.subVectors(t.c,Sr),!Ch(Dp,As,Rs,Cs,Oa)))return!1;In.subVectors(Rs,As),Pn.subVectors(Cs,Rs),Zn.subVectors(As,Cs);let e=[0,-In.z,In.y,0,-Pn.z,Pn.y,0,-Zn.z,Zn.y,In.z,0,-In.x,Pn.z,0,-Pn.x,Zn.z,0,-Zn.x,-In.y,In.x,0,-Pn.y,Pn.x,0,-Zn.y,Zn.x,0];return Ch(e,As,Rs,Cs,Oa)?(Ba.crossVectors(In,Pn),e=[Ba.x,Ba.y,Ba.z],Ch(e,As,Rs,Cs,Oa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},vn=[new k,new k,new k,new k,new k,new k,new k,new k],Xi=new k,Fa=new ln,As=new k,Rs=new k,Cs=new k,In=new k,Pn=new k,Zn=new k,Sr=new k,Oa=new k,Ba=new k,Jn=new k,Dp=[1,0,0,0,1,0,0,0,1];Ge=new k,za=new ot,kp=0,We=class extends rn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=bc,this.updateRanges=[],this.gpuType=_i,this.version=0,this._normalizationScale=t!==void 0?kl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)za.fromBufferAttribute(this,e),za.applyMatrix3(t),this.setXY(e,za.x,za.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Od(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Bd(t,this.array)}},$s=class extends We{constructor(t,e,i){super(new Uint16Array(t),e,i)}},js=class extends We{constructor(t,e,i){super(new Uint32Array(t),e,i)}},jt=class extends We{constructor(t,e,i){super(new Float32Array(t),e,i)}},Up=new ln,Tr=new k,Ih=new k,Nn=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Up.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Tr.subVectors(t,this.center);let e=Tr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Tr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ih.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Tr.copy(t.center).add(Ih)),this.expandByPoint(Tr.copy(t.center).sub(Ih))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Fp=0,Ui=new ge,Ph=new yi,Is=new k,Ai=new ln,Er=new ln,Qi=new k,Ha=new k,Ga=new k,Te=class s extends rn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=Hn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_p(t)?js:$s)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ui.makeRotationFromQuaternion(t),this.applyMatrix4(Ui),this}rotateX(t){return Ui.makeRotationX(t),this.applyMatrix4(Ui),this}rotateY(t){return Ui.makeRotationY(t),this.applyMatrix4(Ui),this}rotateZ(t){return Ui.makeRotationZ(t),this.applyMatrix4(Ui),this}translate(t,e,i){return Ui.makeTranslation(t,e,i),this.applyMatrix4(Ui),this}scale(t,e,i){return Ui.makeScale(t,e,i),this.applyMatrix4(Ui),this}lookAt(t){return Ph.lookAt(t),Ph.updateMatrix(),this.applyMatrix4(Ph.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new jt(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ln);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Ai.setFromBufferAttribute(r),this.morphTargetsRelative?(Ha.addVectors(this.boundingBox.min,Ai.min),Ga.addVectors(this.boundingBox.max,Ai.max),this.boundingBox.expandByPoint(Ha),this.boundingBox.expandByPoint(Ga)):(this.boundingBox.expandByPoint(Ai.min),this.boundingBox.expandByPoint(Ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(Ai.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Er.setFromBufferAttribute(o),this.morphTargetsRelative?(Ha.addVectors(Ai.min,Er.min),Ga.addVectors(Ai.max,Er.max),Ai.expandByPoint(Ha),Ai.expandByPoint(Ga)):(Ai.expandByPoint(Er.min),Ai.expandByPoint(Er.max))}Ai.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Qi.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Qi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)Qi.fromBufferAttribute(o,h),l&&(Is.fromBufferAttribute(t,h),Qi.add(Is)),n=Math.max(n,i.distanceToSquared(Qi))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new We(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new k,l[L]=new k;let c=new k,u=new k,d=new k,f=new ot,p=new ot,x=new ot,m=new k,g=new k;function v(L,A,I){h[L]=h[A]=h[I]=1,c.fromBufferAttribute(i,L),u.fromBufferAttribute(i,A),d.fromBufferAttribute(i,I),f.fromBufferAttribute(r,L),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,I),u.sub(c),d.sub(c),p.sub(f),x.sub(f);let D=1/(p.x*x.y-x.x*p.y);isFinite(D)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(D),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(D),o[L].add(m),o[A].add(m),o[I].add(m),l[L].add(g),l[A].add(g),l[I].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let L=0,A=S.length;L<A;++L){let I=S[L],D=I.start,P=I.count;for(let U=D,H=Math.min(t.count,D+P);U<H;U+=3)v(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let _=new k,R=new k,M=new k,y=new k;function b(L){M.fromBufferAttribute(n,L),y.copy(M);let A=o[L];_.copy(A),_.sub(M.multiplyScalar(M.dot(A))).normalize(),_.lengthSq()===0&&(Math.abs(y.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(y,_).normalize()),R.crossVectors(y,A);let D=R.dot(l[L])<0?-1:1;a.setXYZW(L,_.x,_.y,_.z,D)}for(let L=0,A=i.count;L<A;++L)h[L]&&b(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new We(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new k,r=new k,a=new k,o=new k,l=new k,h=new k,c=new k,u=new k;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);n.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),c.subVectors(a,r),u.subVectors(n,r),c.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),h.fromBufferAttribute(i,m),o.add(c),l.add(c),h.add(c),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),c.subVectors(a,r),u.subVectors(n,r),c.cross(u),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Qi.fromBufferAttribute(t,e),Qi.normalize(),t.setXYZ(e,Qi.x,Qi.y,Qi.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,u=o.normalized,d=new h.constructor(l.length*c),f=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*c;for(let g=0;g<c;g++)d[p++]=h[f++]}return new We(d,c,u)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],h=t(l,i);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let c=0,u=h.length;c<u;c++){let d=h[c],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let h=i[l];t.data.attributes[l]=h.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let f=h[u];c.push(f.toJSON(t.data))}c.length>0&&(n[l]=c,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let h in n){let c=n[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],u=r[h];for(let d=0,f=u.length;d<f;d++)c.push(u[d].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,c=a.length;h<c;h++){let u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=bc,this.updateRanges=[],this.version=0,this.uuid=Hn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Pu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Pu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};fi=new k,Zs=class s{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n,this._normalizationScale=t!==void 0?kl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)fi.fromBufferAttribute(this,e),fi.applyMatrix4(t),this.setXYZ(e,fi.x,fi.y,fi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)fi.fromBufferAttribute(this,e),fi.applyNormalMatrix(t),this.setXYZ(e,fi.x,fi.y,fi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)fi.fromBufferAttribute(this,e),fi.transformDirection(t),this.setXYZ(e,fi.x,fi.y,fi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Br("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new We(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Br("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Od(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Bd(t,this.data.array)}},Lh=new k,Op=new k,Bp=new Zt,qi=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Lh.subVectors(i,e).cross(Op.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Lh),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Bp.getNormalMatrix(t),n=this.coplanarPoint(Lh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},zp=0,hn=class extends rn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=Hn(),this.name="",this.type="Material",this.blending=hr,this.side=cn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tc,this.blendDst=ec,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=po,this.stencilZFail=po,this.stencilZPass=po,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new qi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ot().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ot().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Js=class extends hn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ar=new k,Ls=new k,Ns=new k,Ds=new ot,Rr=new ot,Hd=new ge,Va=new k,Cr=new k,Wa=new k,Lu=new ot,Nh=new ot,Nu=new ot,Wr=class extends yi{constructor(t=new Js){if(super(),this.isSprite=!0,this.type="Sprite",Ps===void 0){Ps=new Te;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Vr(e,5);Ps.setIndex([0,1,2,0,2,3]),Ps.setAttribute("position",new Zs(i,3,0,!1)),Ps.setAttribute("uv",new Zs(i,2,3,!1))}this.geometry=Ps,this.material=t,this.center=new ot(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Vt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ls.setFromMatrixScale(this.matrixWorld),Hd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ns.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ls.multiplyScalar(-Ns.z);let i=this.material.rotation,n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));let a=this.center;Xa(Va.set(-.5,-.5,0),Ns,a,Ls,n,r),Xa(Cr.set(.5,-.5,0),Ns,a,Ls,n,r),Xa(Wa.set(.5,.5,0),Ns,a,Ls,n,r),Lu.set(0,0),Nh.set(1,0),Nu.set(1,1);let o=t.ray.intersectTriangle(Va,Cr,Wa,!1,Ar);if(o===null&&(Xa(Cr.set(-.5,.5,0),Ns,a,Ls,n,r),Nh.set(0,1),o=t.ray.intersectTriangle(Va,Wa,Cr,!1,Ar),o===null))return;let l=t.ray.origin.distanceTo(Ar);l<t.near||l>t.far||e.push({distance:l,point:Ar.clone(),uv:Ys.getInterpolation(Ar,Va,Cr,Wa,Lu,Nh,Nu,new ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};_n=new k,Dh=new k,qa=new k,Ya=new k,Ro=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_n)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=_n.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_n.copy(this.origin).addScaledVector(this.direction,e),_n.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Dh.copy(t).add(e).multiplyScalar(.5),qa.copy(e).sub(t).normalize(),Ya.copy(this.origin).sub(Dh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(qa),o=Ya.dot(this.direction),l=-Ya.dot(qa),h=Ya.lengthSq(),c=Math.abs(1-a*a),u,d,f,p;if(c>0)if(u=a*l-o,d=a*o-l,p=r*c,u>=0)if(d>=-p)if(d<=p){let x=1/c;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+h}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+h;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+h;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+h):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+h):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+h);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Dh).addScaledVector(qa,d),f}intersectSphere(t,e){if(t.radius<0)return null;_n.subVectors(t.center,this.origin);let i=_n.dot(this.direction),n=_n.dot(_n)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(i=(t.min.x-d.x)*h,n=(t.max.x-d.x)*h):(i=(t.max.x-d.x)*h,n=(t.min.x-d.x)*h),c>=0?(r=(t.min.y-d.y)*c,a=(t.max.y-d.y)*c):(r=(t.max.y-d.y)*c,a=(t.min.y-d.y)*c),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,_n)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,h=o.y,c=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=i.x-a.x,v=i.y-a.y,S=i.z-a.z,_=Math.abs(l),R=Math.abs(h),M=Math.abs(c),y,b,L,A,I,D,P,U,H,B,z,j;if(_>=R&&_>=M?(L=l,D=u,H=p,j=g,l>=0?(y=h,b=c,A=d,I=f,P=x,U=m,B=v,z=S):(y=c,b=h,A=f,I=d,P=m,U=x,B=S,z=v)):R>=M?(L=h,D=d,H=x,j=v,h>=0?(y=c,b=l,A=f,I=u,P=m,U=p,B=S,z=g):(y=l,b=c,A=u,I=f,P=p,U=m,B=g,z=S)):(L=c,D=f,H=m,j=S,c>=0?(y=l,b=h,A=u,I=d,P=p,U=x,B=g,z=v):(y=h,b=l,A=d,I=u,P=x,U=p,B=v,z=g)),L===0)return null;let q=y/L,$=b/L,at=1/L,Q=A-q*D,lt=I-$*D,W=P-q*H,J=U-$*H,vt=B-q*j,Tt=z-$*j,mt=vt*J-Tt*W,kt=Q*Tt-lt*vt,ye=W*lt-J*Q;if(n){if(mt<0||kt<0||ye<0)return null}else if((mt<0||kt<0||ye<0)&&(mt>0||kt>0||ye>0))return null;let Ht=mt+kt+ye;if(Ht===0)return null;let Jt=at*(mt*D+kt*H+ye*j);return(Ht>0?Jt<0:Jt>0)?null:this.at(Jt/Ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wn=class extends hn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Du=new ge,Kn=new Ro,$a=new Nn,ku=new k,ja=new k,Za=new k,Ja=new k,Uu=new k,Fu=new k,Ou=new k,Ka=new ot,Qa=new ot,to=new ot,kh=new Se,eo=new Se,Bu=new k,io=new k,Yt=class extends yi{constructor(t=new Te,e=new wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,r=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){eo.setScalar(0);for(let h=0,c=a.length;h<c;h++){let u=l[h];u!==0&&(kh.fromBufferAttribute(a[h],e),o?eo.addScaledVector(kh,u):eo.addScaledVector(kh.sub(i),u))}i.add(eo)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$a.copy(i.boundingSphere),$a.applyMatrix4(r),Kn.copy(t.ray).recast(t.near),!($a.containsPoint(Kn.origin)===!1&&(Kn.intersectSphere($a,ku)===null||Kn.origin.distanceToSquared(ku)>(t.far-t.near)**2))&&(Du.copy(r).invert(),Kn.copy(t.ray).applyMatrix4(Du),!(i.boundingBox!==null&&Kn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Kn)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),S=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,R=S;_<R;_+=3){let M=o.getX(_),y=o.getX(_+1),b=o.getX(_+2);n=no(this,g,t,i,h,c,u,M,y,b),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let v=o.getX(m),S=o.getX(m+1),_=o.getX(m+2);n=no(this,a,t,i,h,c,u,v,S,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,R=S;_<R;_+=3){let M=_,y=_+1,b=_+2;n=no(this,g,t,i,h,c,u,M,y,b),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let v=m,S=m+1,_=m+2;n=no(this,a,t,i,h,c,u,v,S,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};es=class extends gi{constructor(t=null,e=1,i=1,n,r,a,o,l,h=Re,c=Re,u,d){super(null,a,o,l,h,c,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ks=class extends We{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ks=new ge,zu=new ge,so=[],Hu=new ln,Gp=new ge,Ir=new Yt,Pr=new Nn,Qs=class extends Yt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ks(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Gp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ln),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ks),Hu.copy(t.boundingBox).applyMatrix4(ks),this.boundingBox.union(Hu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ks),Pr.copy(t.boundingSphere).applyMatrix4(ks),this.boundingSphere.union(Pr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Ir.geometry=this.geometry,Ir.material=this.material,Ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pr.copy(this.boundingSphere),Pr.applyMatrix4(i),t.ray.intersectsSphere(Pr)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,ks),zu.multiplyMatrices(i,ks),Ir.matrixWorld=zu,Ir.raycast(t,so);for(let a=0,o=so.length;a<o;a++){let l=so[a];l.instanceId=r,l.object=this,e.push(l)}so.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ks(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new es(new Float32Array(n*this.count),n,this.count,tl,_i));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<i.length;h++)a+=i[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Qn=new Nn,Vp=new ot(.5,.5),ro=new k,Dn=class{constructor(t=new qi,e=new qi,i=new qi,n=new qi,r=new qi,a=new qi){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Fi,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],h=r[3],c=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],v=r[12],S=r[13],_=r[14],R=r[15];if(n[0].setComponents(h-a,f-c,g-p,R-v).normalize(),n[1].setComponents(h+a,f+c,g+p,R+v).normalize(),n[2].setComponents(h+o,f+u,g+x,R+S).normalize(),n[3].setComponents(h-o,f-u,g-x,R-S).normalize(),i)n[4].setComponents(l,d,m,_).normalize(),n[5].setComponents(h-l,f-d,g-m,R-_).normalize();else if(n[4].setComponents(h-l,f-d,g-m,R-_).normalize(),e===Fi)n[5].setComponents(h+l,f+d,g+m,R+_).normalize();else if(e===Gs)n[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qn)}intersectsSprite(t){Qn.center.set(0,0,0);let e=Vp.distanceTo(t.center);return Qn.radius=.7071067811865476+e,Qn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(ro.x=n.normal.x>0?t.max.x:t.min.x,ro.y=n.normal.y>0?t.max.y:t.min.y,ro.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(ro)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gu=new ge,Co=class s{constructor(){this.coordinateSystem=Fi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];Gu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Dn),i[n].setFromProjectionMatrix(Gu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Dn),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}},Xr=class extends gi{constructor(t=[],e=Mn,i,n,r,a,o,l,h,c){super(t,e,i,n,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},is=class extends gi{constructor(t,e,i,n,r,a,o,l,h){super(t,e,i,n,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Yi=class extends gi{constructor(t,e,i=Pi,n,r,a,o=Re,l=Re,h,c=sn,u=1){if(c!==sn&&c!==dn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,r,a,o,l,c,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ws(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},qr=class extends Yi{constructor(t,e=Pi,i=Mn,n,r,a=Re,o=Re,l,h=sn){let c={width:t,height:t,depth:1},u=[c,c,c,c,c,c];super(t,t,e,i,n,r,a,o,l,h),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Yr=class extends gi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},li=class s extends Te{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,n,a,2),p("x","z","y",1,-1,t,i,-e,n,a,3),p("x","y","z",1,-1,t,e,i,n,r,4),p("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new jt(h,3)),this.setAttribute("normal",new jt(c,3)),this.setAttribute("uv",new jt(u,2));function p(x,m,g,v,S,_,R,M,y,b,L){let A=_/y,I=R/b,D=_/2,P=R/2,U=M/2,H=y+1,B=b+1,z=0,j=0,q=new k;for(let $=0;$<B;$++){let at=$*I-P;for(let Q=0;Q<H;Q++){let lt=Q*A-D;q[x]=lt*v,q[m]=at*S,q[g]=U,h.push(q.x,q.y,q.z),q[x]=0,q[m]=0,q[g]=M>0?1:-1,c.push(q.x,q.y,q.z),u.push(Q/y),u.push(1-$/b),z+=1}}for(let $=0;$<b;$++)for(let at=0;at<y;at++){let Q=d+at+H*$,lt=d+at+H*($+1),W=d+(at+1)+H*($+1),J=d+(at+1)+H*$;l.push(Q,lt,J),l.push(lt,W,J),j+=6}o.addGroup(f,j,L),f+=j,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},tr=class s extends Te{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],a=[],o=[],l=[],h=new k,c=new ot;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*n;h.x=t*Math.cos(f),h.y=t*Math.sin(f),a.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(a[d]/t+1)/2,c.y=(a[d+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new jt(a,3)),this.setAttribute("normal",new jt(o,3)),this.setAttribute("uv",new jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},xi=class s extends Te{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;n=Math.floor(n),r=Math.floor(r);let c=[],u=[],d=[],f=[],p=0,x=[],m=i/2,g=0;v(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(c),this.setAttribute("position",new jt(u,3)),this.setAttribute("normal",new jt(d,3)),this.setAttribute("uv",new jt(f,2));function v(){let _=new k,R=new k,M=0,y=(e-t)/i;for(let b=0;b<=r;b++){let L=[],A=b/r,I=A*(e-t)+t;for(let D=0;D<=n;D++){let P=D/n,U=P*l+o,H=Math.sin(U),B=Math.cos(U);R.x=I*H,R.y=-A*i+m,R.z=I*B,u.push(R.x,R.y,R.z),_.set(H,y,B).normalize(),d.push(_.x,_.y,_.z),f.push(P,1-A),L.push(p++)}x.push(L)}for(let b=0;b<n;b++)for(let L=0;L<r;L++){let A=x[L][b],I=x[L+1][b],D=x[L+1][b+1],P=x[L][b+1];(t>0||L!==0)&&(c.push(A,I,P),M+=3),(e>0||L!==r-1)&&(c.push(I,D,P),M+=3)}h.addGroup(g,M,0),g+=M}function S(_){let R=p,M=new ot,y=new k,b=0,L=_===!0?t:e,A=_===!0?1:-1;for(let D=1;D<=n;D++)u.push(0,m*A,0),d.push(0,A,0),f.push(.5,.5),p++;let I=p;for(let D=0;D<=n;D++){let U=D/n*l+o,H=Math.cos(U),B=Math.sin(U);y.x=L*B,y.y=m*A,y.z=L*H,u.push(y.x,y.y,y.z),d.push(0,A,0),M.x=H*.5+.5,M.y=B*.5*A+.5,f.push(M.x,M.y),p++}for(let D=0;D<n;D++){let P=R+D,U=I+D;_===!0?c.push(U,U+1,P):c.push(U+1,U,P),b+=3}h.addGroup(g,b,_===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ri=class s extends xi{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Io=class s extends Te{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],a=[];o(n),h(i),c(),this.setAttribute("position",new jt(r,3)),this.setAttribute("normal",new jt(r.slice(),3)),this.setAttribute("uv",new jt(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let S=new k,_=new k,R=new k;for(let M=0;M<e.length;M+=3)f(e[M+0],S),f(e[M+1],_),f(e[M+2],R),l(S,_,R,v)}function l(v,S,_,R){let M=R+1,y=[];for(let b=0;b<=M;b++){y[b]=[];let L=v.clone().lerp(_,b/M),A=S.clone().lerp(_,b/M),I=M-b;for(let D=0;D<=I;D++)D===0&&b===M?y[b][D]=L:y[b][D]=L.clone().lerp(A,D/I)}for(let b=0;b<M;b++)for(let L=0;L<2*(M-b)-1;L++){let A=Math.floor(L/2);L%2===0?(d(y[b][A+1]),d(y[b+1][A]),d(y[b][A])):(d(y[b][A+1]),d(y[b+1][A+1]),d(y[b+1][A]))}}function h(v){let S=new k;for(let _=0;_<r.length;_+=3)S.x=r[_+0],S.y=r[_+1],S.z=r[_+2],S.normalize().multiplyScalar(v),r[_+0]=S.x,r[_+1]=S.y,r[_+2]=S.z}function c(){let v=new k;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let _=m(v)/2/Math.PI+.5,R=g(v)/Math.PI+.5;a.push(_,1-R)}p(),u()}function u(){for(let v=0;v<a.length;v+=6){let S=a[v+0],_=a[v+2],R=a[v+4],M=Math.max(S,_,R),y=Math.min(S,_,R);M>.9&&y<.1&&(S<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),R<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,S){let _=v*3;S.x=t[_+0],S.y=t[_+1],S.z=t[_+2]}function p(){let v=new k,S=new k,_=new k,R=new k,M=new ot,y=new ot,b=new ot;for(let L=0,A=0;L<r.length;L+=9,A+=6){v.set(r[L+0],r[L+1],r[L+2]),S.set(r[L+3],r[L+4],r[L+5]),_.set(r[L+6],r[L+7],r[L+8]),M.set(a[A+0],a[A+1]),y.set(a[A+2],a[A+3]),b.set(a[A+4],a[A+5]),R.copy(v).add(S).add(_).divideScalar(3);let I=m(R);x(M,A+0,v,I),x(y,A+2,S,I),x(b,A+4,_,I)}}function x(v,S,_,R){R<0&&v.x===1&&(a[S]=v.x-1),_.x===0&&_.z===0&&(a[S]=R/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}},$r=class s extends Io{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,h;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),h=i[n]-a,h<0)o=n+1;else if(h>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);let c=i[n],d=i[n+1]-c,f=(a-c)/d;return(n+f)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),l=e||(a.isVector2?new ot:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new k,n=[],r=[],a=[],o=new k,l=new ge;for(let f=0;f<=t;f++){let p=f/t;n[f]=this.getTangentAt(p,new k)}r[0]=new k,a[0]=new k;let h=Number.MAX_VALUE,c=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);c<=h&&(h=c,i.set(1,0,0)),u<=h&&(h=u,i.set(0,1,0)),d<=h&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(n[f-1],n[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ne(n[f-1].dot(n[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(n[f],r[f])}if(e===!0){let f=Math.acos(ne(r[0].dot(r[t]),-1,1));f/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(n[p],f*p)),a[p].crossVectors(n[p],r[p])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},er=class extends Ci{constructor(t=0,e=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ot){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=h-this.aY;l=d*c-f*u+this.aX,h=d*u+f*c+this.aY}return i.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Po=class extends er{constructor(t,e,i,n,r,a){super(t,e,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};Vu=new k,Wu=new k,Uh=new Mc,Fh=new Mc,Oh=new Mc,ir=class extends Ci{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new k){let i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,c;this.closed||o>0?h=n[(o-1)%r]:(Wu.subVectors(n[0],n[1]).add(n[0]),h=Wu);let u=n[o%r],d=n[(o+1)%r];if(this.closed||o+2<r?c=n[(o+2)%r]:(Vu.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=Vu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(c),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Uh.initNonuniformCatmullRom(h.x,u.x,d.x,c.x,p,x,m),Fh.initNonuniformCatmullRom(h.y,u.y,d.y,c.y,p,x,m),Oh.initNonuniformCatmullRom(h.z,u.z,d.z,c.z,p,x,m)}else this.curveType==="catmullrom"&&(Uh.initCatmullRom(h.x,u.x,d.x,c.x,this.tension),Fh.initCatmullRom(h.y,u.y,d.y,c.y,this.tension),Oh.initCatmullRom(h.z,u.z,d.z,c.z,this.tension));return i.set(Uh.calc(l),Fh.calc(l),Oh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new k().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};jr=class extends Ci{constructor(t=new ot,e=new ot,i=new ot,n=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new ot){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Dr(t,n.x,r.x,a.x,o.x),Dr(t,n.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Lo=class extends Ci{constructor(t=new k,e=new k,i=new k,n=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new k){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Dr(t,n.x,r.x,a.x,o.x),Dr(t,n.y,r.y,a.y,o.y),Dr(t,n.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Zr=class extends Ci{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nr=class extends Ci{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jr=class extends Ci{constructor(t=new ot,e=new ot,i=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ot){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(Nr(t,n.x,r.x,a.x),Nr(t,n.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kr=class extends Ci{constructor(t=new k,e=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new k){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(Nr(t,n.x,r.x,a.x),Nr(t,n.y,r.y,a.y),Nr(t,n.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qr=class extends Ci{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let i=e,n=this.points,r=(n.length-1)*t,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],h=n[a],c=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(Xu(o,l.x,h.x,c.x,u.x),Xu(o,l.y,h.y,c.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new ot().fromArray(n))}return this}},No=Object.freeze({__proto__:null,ArcCurve:Po,CatmullRomCurve3:ir,CubicBezierCurve:jr,CubicBezierCurve3:Lo,EllipseCurve:er,LineCurve:Zr,LineCurve3:nr,QuadraticBezierCurve:Jr,QuadraticBezierCurve3:Kr,SplineCurve:Qr}),Do=class extends Ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new No[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let a=n[r]-i,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,r=this.curves;n<r.length;n++){let a=r[n],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let h=0;h<l.length;h++){let c=l[h];i&&i.equals(c)||(e.push(c),i=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new No[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},ta=class extends Do{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Zr(this.currentPoint.clone(),new ot(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let r=new Jr(this.currentPoint.clone(),new ot(t,e),new ot(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,a){let o=new jr(this.currentPoint.clone(),new ot(t,e),new ot(i,n),new ot(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Qr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,n,r,a),this}absarc(t,e,i,n,r,a){return this.absellipse(t,e,i,i,n,r,a),this}ellipse(t,e,i,n,r,a,o,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,i,n,r,a,o,l),this}absellipse(t,e,i,n,r,a,o,l){let h=new er(t,e,i,n,r,a,o,l);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},sr=class extends ta{constructor(t){super(t),this.uuid=Hn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new ta().fromJSON(n))}return this}};qh=class{static triangulate(t,e,i=2){return Jp(t,e,i)}},ts=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];Yu(t),$u(i,t);let a=t.length;e.forEach(Yu);for(let l=0;l<e.length;l++)n.push(a),a+=e[l].length,$u(i,e[l]);let o=qh.triangulate(i,n);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};sa=class s extends Te{constructor(t=new sr([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],r=[];for(let o=0,l=t.length;o<l;o++){let h=t[o];a(h)}this.setAttribute("position",new jt(n,3)),this.setAttribute("uv",new jt(r,2)),this.computeVertexNormals();function a(o){let l=[],h=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:pm,S,_=!1,R,M,y,b;if(g){S=g.getSpacedPoints(c),_=!0,d=!1;let K=g.isCatmullRomCurve3?g.closed:!1;R=g.computeFrenetFrames(c,K),M=new k,y=new k,b=new k}d||(m=0,f=0,p=0,x=0);let L=o.extractPoints(h),A=L.shape,I=L.holes;!ts.isClockWise(A)&&(A=A.reverse());for(let K=0,nt=I.length;K<nt;K++){let dt=I[K];ts.isClockWise(dt)&&(I[K]=dt.reverse())}function P(K){let dt=10000000000000001e-36,Rt=K[0];for(let _t=1;_t<=K.length;_t++){let Kt=_t%K.length,Bt=K[Kt],re=Bt.x-Rt.x,he=Bt.y-Rt.y,fe=re*re+he*he,O=Math.max(Math.abs(Bt.x),Math.abs(Bt.y),Math.abs(Rt.x),Math.abs(Rt.y)),Be=dt*O*O;if(fe<=Be){K.splice(Kt,1),_t--;continue}Rt=Bt}}P(A),I.forEach(P);let U=I.length,H=A;for(let K=0;K<U;K++){let nt=I[K];A=A.concat(nt)}function B(K,nt,dt){return nt||Vt("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(nt,dt)}let z=A.length;function j(K,nt,dt){let Rt,_t,Kt,Bt=K.x-nt.x,re=K.y-nt.y,he=dt.x-K.x,fe=dt.y-K.y,O=Bt*Bt+re*re,Be=Bt*fe-re*he;if(Math.abs(Be)>Number.EPSILON){let ae=Math.sqrt(O),we=Math.sqrt(he*he+fe*fe),gt=nt.x-re/ae,ke=nt.y+Bt/ae,Gt=dt.x-fe/we,$t=dt.y+he/we,C=((Gt-gt)*fe-($t-ke)*he)/(Bt*fe-re*he);Rt=gt+Bt*C-K.x,_t=ke+re*C-K.y;let w=Rt*Rt+_t*_t;if(w<=2)return new ot(Rt,_t);Kt=Math.sqrt(w/2)}else{let ae=!1;Bt>Number.EPSILON?he>Number.EPSILON&&(ae=!0):Bt<-Number.EPSILON?he<-Number.EPSILON&&(ae=!0):Math.sign(re)===Math.sign(fe)&&(ae=!0),ae?(Rt=-re,_t=Bt,Kt=Math.sqrt(O)):(Rt=Bt,_t=re,Kt=Math.sqrt(O/2))}return new ot(Rt/Kt,_t/Kt)}let q=[];for(let K=0,nt=H.length,dt=nt-1,Rt=K+1;K<nt;K++,dt++,Rt++)dt===nt&&(dt=0),Rt===nt&&(Rt=0),q[K]=j(H[K],H[dt],H[Rt]);let $=[],at,Q=q.concat();for(let K=0,nt=U;K<nt;K++){let dt=I[K];at=[];for(let Rt=0,_t=dt.length,Kt=_t-1,Bt=Rt+1;Rt<_t;Rt++,Kt++,Bt++)Kt===_t&&(Kt=0),Bt===_t&&(Bt=0),at[Rt]=j(dt[Rt],dt[Kt],dt[Bt]);$.push(at),Q=Q.concat(at)}let lt;if(m===0)lt=ts.triangulateShape(H,I);else{let K=[],nt=[];for(let dt=0;dt<m;dt++){let Rt=dt/m,_t=f*Math.cos(Rt*Math.PI/2),Kt=p*Math.sin(Rt*Math.PI/2)+x;for(let Bt=0,re=H.length;Bt<re;Bt++){let he=B(H[Bt],q[Bt],Kt);kt(he.x,he.y,-_t),Rt===0&&K.push(he)}for(let Bt=0,re=U;Bt<re;Bt++){let he=I[Bt];at=$[Bt];let fe=[];for(let O=0,Be=he.length;O<Be;O++){let ae=B(he[O],at[O],Kt);kt(ae.x,ae.y,-_t),Rt===0&&fe.push(ae)}Rt===0&&nt.push(fe)}}lt=ts.triangulateShape(K,nt)}let W=lt.length,J=p+x;for(let K=0;K<z;K++){let nt=d?B(A[K],Q[K],J):A[K];_?(y.copy(R.normals[0]).multiplyScalar(nt.x),M.copy(R.binormals[0]).multiplyScalar(nt.y),b.copy(S[0]).add(y).add(M),kt(b.x,b.y,b.z)):kt(nt.x,nt.y,0)}for(let K=1;K<=c;K++)for(let nt=0;nt<z;nt++){let dt=d?B(A[nt],Q[nt],J):A[nt];_?(y.copy(R.normals[K]).multiplyScalar(dt.x),M.copy(R.binormals[K]).multiplyScalar(dt.y),b.copy(S[K]).add(y).add(M),kt(b.x,b.y,b.z)):kt(dt.x,dt.y,u/c*K)}for(let K=m-1;K>=0;K--){let nt=K/m,dt=f*Math.cos(nt*Math.PI/2),Rt=p*Math.sin(nt*Math.PI/2)+x;for(let _t=0,Kt=H.length;_t<Kt;_t++){let Bt=B(H[_t],q[_t],Rt);kt(Bt.x,Bt.y,u+dt)}for(let _t=0,Kt=I.length;_t<Kt;_t++){let Bt=I[_t];at=$[_t];for(let re=0,he=Bt.length;re<he;re++){let fe=B(Bt[re],at[re],Rt);_?kt(fe.x,fe.y+S[c-1].y,S[c-1].x+dt):kt(fe.x,fe.y,u+dt)}}}vt(),Tt();function vt(){let K=n.length/3;if(d){let nt=0,dt=z*nt;for(let Rt=0;Rt<W;Rt++){let _t=lt[Rt];ye(_t[2]+dt,_t[1]+dt,_t[0]+dt)}nt=c+m*2,dt=z*nt;for(let Rt=0;Rt<W;Rt++){let _t=lt[Rt];ye(_t[0]+dt,_t[1]+dt,_t[2]+dt)}}else{for(let nt=0;nt<W;nt++){let dt=lt[nt];ye(dt[2],dt[1],dt[0])}for(let nt=0;nt<W;nt++){let dt=lt[nt];ye(dt[0]+z*c,dt[1]+z*c,dt[2]+z*c)}}i.addGroup(K,n.length/3-K,0)}function Tt(){let K=n.length/3,nt=0;mt(H,nt),nt+=H.length;for(let dt=0,Rt=I.length;dt<Rt;dt++){let _t=I[dt];mt(_t,nt),nt+=_t.length}i.addGroup(K,n.length/3-K,1)}function mt(K,nt){let dt=K.length;for(;--dt>=0;){let Rt=dt,_t=dt-1;_t<0&&(_t=K.length-1);for(let Kt=0,Bt=c+m*2;Kt<Bt;Kt++){let re=z*Kt,he=z*(Kt+1),fe=nt+Rt+re,O=nt+_t+re,Be=nt+_t+he,ae=nt+Rt+he;Ht(fe,O,Be,ae)}}}function kt(K,nt,dt){l.push(K),l.push(nt),l.push(dt)}function ye(K,nt,dt){Jt(K),Jt(nt),Jt(dt);let Rt=n.length/3,_t=v.generateTopUV(i,n,Rt-3,Rt-2,Rt-1);le(_t[0]),le(_t[1]),le(_t[2])}function Ht(K,nt,dt,Rt){Jt(K),Jt(nt),Jt(Rt),Jt(nt),Jt(dt),Jt(Rt);let _t=n.length/3,Kt=v.generateSideWallUV(i,n,_t-6,_t-3,_t-2,_t-1);le(Kt[0]),le(Kt[1]),le(Kt[3]),le(Kt[1]),le(Kt[2]),le(Kt[3])}function Jt(K){n.push(l[K*3+0]),n.push(l[K*3+1]),n.push(l[K*3+2])}function le(K){r.push(K.x),r.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return mm(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new No[n.type]().fromJSON(n)),new s(i,t.options)}},pm={generateTopUV:function(s,t,e,i,n){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],h=t[n*3],c=t[n*3+1];return[new ot(r,a),new ot(o,l),new ot(h,c)]},generateSideWallUV:function(s,t,e,i,n,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],h=t[i*3],c=t[i*3+1],u=t[i*3+2],d=t[n*3],f=t[n*3+1],p=t[n*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-c)<Math.abs(a-h)?[new ot(a,1-l),new ot(h,1-u),new ot(d,1-p),new ot(x,1-g)]:[new ot(o,1-l),new ot(c,1-u),new ot(f,1-p),new ot(m,1-g)]}};ra=class s extends Te{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=ne(n,0,Math.PI*2);let r=[],a=[],o=[],l=[],h=[],c=1/e,u=new k,d=new ot,f=new k,p=new k,x=new k,m=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let v=0;v<=e;v++){let S=i+v*c*n,_=Math.sin(S),R=Math.cos(S);for(let M=0;M<=t.length-1;M++){u.x=t[M].x*_,u.y=t[M].y,u.z=t[M].x*R,a.push(u.x,u.y,u.z),d.x=v/e,d.y=M/(t.length-1),o.push(d.x,d.y);let y=l[3*M+0]*_,b=l[3*M+1],L=l[3*M+0]*R;h.push(y,b,L)}}for(let v=0;v<e;v++)for(let S=0;S<t.length-1;S++){let _=S+v*t.length,R=_,M=_+t.length,y=_+t.length+1,b=_+1;r.push(R,M,b),r.push(y,b,M)}this.setIndex(r),this.setAttribute("position",new jt(a,3)),this.setAttribute("uv",new jt(o,2)),this.setAttribute("normal",new jt(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},ve=class s extends Te{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),h=o+1,c=l+1,u=t/o,d=e/l,f=[],p=[],x=[],m=[];for(let g=0;g<c;g++){let v=g*d-a;for(let S=0;S<h;S++){let _=S*u-r;p.push(_,-v,0),x.push(0,0,1),m.push(S/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let S=v+h*g,_=v+h*(g+1),R=v+1+h*(g+1),M=v+1+h*g;f.push(S,_,M),f.push(_,R,M)}this.setIndex(f),this.setAttribute("position",new jt(p,3)),this.setAttribute("normal",new jt(x,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Ee=class s extends Te{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),h=0,c=[],u=new k,d=new k,f=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){let v=[],S=g/i,_=a+S*o,R=t*Math.cos(_),M=Math.sqrt(t*t-R*R),y=0;g===0&&a===0?y=.5/e:g===i&&l===Math.PI&&(y=-.5/e);for(let b=0;b<=e;b++){let L=b/e,A=n+L*r;u.x=-M*Math.cos(A),u.y=R,u.z=M*Math.sin(A),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(L+y,1-S),v.push(h++)}c.push(v)}for(let g=0;g<i;g++)for(let v=0;v<e;v++){let S=c[g][v+1],_=c[g][v],R=c[g+1][v],M=c[g+1][v+1];(g!==0||a>0)&&f.push(S,_,M),(g!==i-1||l<Math.PI)&&f.push(_,R,M)}this.setIndex(f),this.setAttribute("position",new jt(p,3)),this.setAttribute("normal",new jt(x,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},kn=class s extends Te{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],h=[],c=[],u=[],d=new k,f=new k,p=new k;for(let x=0;x<=i;x++){let m=a+x/i*o;for(let g=0;g<=n;g++){let v=g/n*r;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),h.push(f.x,f.y,f.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),p.subVectors(f,d).normalize(),c.push(p.x,p.y,p.z),u.push(g/n),u.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=n;m++){let g=(n+1)*x+m-1,v=(n+1)*(x-1)+m-1,S=(n+1)*(x-1)+m,_=(n+1)*x+m;l.push(g,v,_),l.push(v,S,_)}this.setIndex(l),this.setAttribute("position",new jt(h,3)),this.setAttribute("normal",new jt(c,3)),this.setAttribute("uv",new jt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},ar=class s extends Te{constructor(t=new Kr(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),e=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new k,l=new k,h=new ot,c=new k,u=[],d=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new jt(u,3)),this.setAttribute("normal",new jt(d,3)),this.setAttribute("uv",new jt(f,2));function x(){for(let S=0;S<e;S++)m(S);m(r===!1?e:0),v(),g()}function m(S){c=t.getPointAt(S/e,c);let _=a.normals[S],R=a.binormals[S];for(let M=0;M<=n;M++){let y=M/n*Math.PI*2,b=Math.sin(y),L=-Math.cos(y);l.x=L*_.x+b*R.x,l.y=L*_.y+b*R.y,l.z=L*_.z+b*R.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=c.x+i*l.x,o.y=c.y+i*l.y,o.z=c.z+i*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let S=1;S<=e;S++)for(let _=1;_<=n;_++){let R=(n+1)*(S-1)+(_-1),M=(n+1)*S+(_-1),y=(n+1)*S+_,b=(n+1)*(S-1)+_;p.push(R,M,b),p.push(M,y,b)}}function v(){for(let S=0;S<=e;S++)for(let _=0;_<=n;_++)h.x=S/e,h.y=_/n,f.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new No[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};qd={clone:cs,merge:hi},ym=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vi=class extends hn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ym,this.fragmentShader=xm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cs(t.uniforms),this.uniformsGroups=gm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Ft().setHex(n.value);break;case"v2":this.uniforms[i].value=new ot().fromArray(n.value);break;case"v3":this.uniforms[i].value=new k().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Se().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Zt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new ge().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ko=class extends vi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},aa=class extends hn{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ft(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ba,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},oa=class extends hn{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ba,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},Uo=class extends hn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ed,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Fo=class extends hn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Un=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Oo=class extends Un{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hh,endingEnd:Hh}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Gh:r=t,o=2*e-i;break;case Vh:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Gh:a=t,l=2*i-e;break;case Vh:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let h=(i-e)*.5,c=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-i),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-e)/(n-e),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,S=(-1-f)*m+(1.5+f)*x+.5*p,_=f*m-f*x;for(let R=0;R!==o;++R)r[R]=g*a[c+R]+v*a[h+R]+S*a[l+R]+_*a[u+R];return r}},Bo=class extends Un{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=(i-e)/(n-e),u=1-c;for(let d=0;d!==o;++d)r[d]=a[h+d]*u+a[l+d]*c;return r}},zo=class extends Un{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Ho=class extends Un{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this.inTangents,u=this.outTangents;if(!c||!u){let p=(i-e)/(n-e),x=1-p;for(let m=0;m!==o;++m)r[m]=a[h+m]*x+a[l+m]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let x=a[h+p],m=a[l+p],g=f*d+p*2,v=u[g],S=u[g+1],_=t*d+p*2,R=c[_],M=c[_+1],y=_m(i,e,v,R,n);r[p]=Yd(y,x,S,M,m)}return r}};Ii=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Us(e,this.TimeBufferType),this.values=Us(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Us(t.times,Array),values:Us(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),lo(t.settings)&&(i.settings={inTangents:Us(t.settings.inTangents,Array),outTangents:Us(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ho(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case kr:e=this.InterpolantFactoryMethodDiscrete;break;case Mo:e=this.InterpolantFactoryMethodLinear;break;case fo:e=this.InterpolantFactoryMethodSmooth;break;case zh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Xt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return kr;case this.InterpolantFactoryMethodLinear:return Mo;case this.InterpolantFactoryMethodSmooth:return fo;case this.InterpolantFactoryMethodBezier:return zh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;lo(this.settings)&&(Zu(this.settings.inTangents,t),Zu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;lo(this.settings)&&(Ju(this.settings.inTangents,t),Ju(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Vt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Vt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Vt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Vt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&wp(n))for(let o=0,l=n.length;o!==l;++o){let h=n[o];if(isNaN(h)){Vt("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===fo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],c=t[o+1];if(h!==c&&(o!==1||h!==t[0]))if(n)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let x=e[u+p];if(x!==e[d+p]||x!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,h=0;h!==i;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,lo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};Ii.prototype.ValueTypeName="";Ii.prototype.TimeBufferType=Float32Array;Ii.prototype.ValueBufferType=Float32Array;Ii.prototype.DefaultInterpolation=Mo;Fn=class extends Ii{constructor(t,e,i){super(t,e,i)}};Fn.prototype.ValueTypeName="bool";Fn.prototype.ValueBufferType=Array;Fn.prototype.DefaultInterpolation=kr;Fn.prototype.InterpolantFactoryMethodLinear=void 0;Fn.prototype.InterpolantFactoryMethodSmooth=void 0;Go=class extends Ii{constructor(t,e,i,n){super(t,e,i,n)}};Go.prototype.ValueTypeName="color";Vo=class extends Ii{constructor(t,e,i,n){super(t,e,i,n)}};Vo.prototype.ValueTypeName="number";Wo=class extends Un{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),h=t*o;for(let c=h+o;h!==c;h+=4)an.slerpFlat(r,0,a,h-o,a,h,l);return r}},la=class extends Ii{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Wo(this.times,this.values,this.getValueSize(),t)}};la.prototype.ValueTypeName="quaternion";la.prototype.InterpolantFactoryMethodSmooth=void 0;On=class extends Ii{constructor(t,e,i){super(t,e,i)}};On.prototype.ValueTypeName="string";On.prototype.ValueBufferType=Array;On.prototype.DefaultInterpolation=kr;On.prototype.InterpolantFactoryMethodLinear=void 0;On.prototype.InterpolantFactoryMethodSmooth=void 0;Xo=class extends Ii{constructor(t,e,i,n){super(t,e,i,n)}};Xo.prototype.ValueTypeName="vector";qo=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(c){o++,r===!1&&n.onStart!==void 0&&n.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,n.onProgress!==void 0&&n.onProgress(c,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(c){n.onError!==void 0&&n.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=h.length;u<d;u+=2){let f=h[u],p=h[u+1];if(f.global&&(f.lastIndex=0),f.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$d=new qo,Yo=class{constructor(t){this.manager=t!==void 0?t:$d,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Yo.DEFAULT_MATERIAL_NAME="__DEFAULT";ha=class extends yi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ca=class extends ha{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Bh=new ge,Ku=new k,Qu=new k,$o=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=wi,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Dn,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ku.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ku),Qu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Bh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Bh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,h=n?n.y/r.y:0;t.coordinateSystem===Gs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),e.multiply(Bh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ho=new k,co=new an,tn=new k,ua=class extends yi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ho,co,tn),tn.x===1&&tn.y===1&&tn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ho,co,tn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(ho,co,tn),tn.x===1&&tn.y===1&&tn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ho,co,tn.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},Ln=new k,td=new ot,ed=new ot,pi=class extends ua{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=So*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(dh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return So*2*Math.atan(Math.tan(dh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ln.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ln.x,Ln.y).multiplyScalar(-t/Ln.z),Ln.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ln.x,Ln.y).multiplyScalar(-t/Ln.z)}getViewSize(t,e){return this.getViewBounds(t,td,ed),e.subVectors(ed,td)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(dh*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/h,n*=a.width/l,i*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ss=class extends ua{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Yh=class extends $o{constructor(){super(new ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},da=class extends ha{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yi.DEFAULT_UP),this.updateMatrix(),this.target=new yi,this.shadow=new Yh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Fs=-90,Os=1,or=class extends yi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new pi(Fs,Os,t,e);n.layers=this.layers,this.add(n);let r=new pi(Fs,Os,t,e);r.layers=this.layers,this.add(r);let a=new pi(Fs,Os,t,e);a.layers=this.layers,this.add(a);let o=new pi(Fs,Os,t,e);o.layers=this.layers,this.add(o);let l=new pi(Fs,Os,t,e);l.layers=this.layers,this.add(l);let h=new pi(Fs,Os,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===Fi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Gs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,c]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},jo=class extends pi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Tc="\\[\\]\\.:\\/",bm=new RegExp("["+Tc+"]","g"),Ec="[^"+Tc+"]",wm="[^"+Tc.replace("\\.","")+"]",Mm=/((?:WC+[\/:])*)/.source.replace("WC",Ec),Sm=/(WCOD+)?/.source.replace("WCOD",wm),Tm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ec),Em=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ec),Am=new RegExp("^"+Mm+Sm+Tm+Em+"$"),Rm=["material","materials","bones","map"],uo=["__proto__","constructor","prototype"],$h=class{constructor(t,e,i){let n=i||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ie=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(bm,"")}static parseTrackName(t){let e=Am.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Rm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(uo.includes(i)||uo.includes(e.objectIndex)||uo.includes(n)||uo.includes(r)){Vt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Vt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Vt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Vt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Vt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){Vt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[n];if(a===void 0){let h=e.nodeName;Vt("PropertyBinding: Trying to update property for track: "+h+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Vt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=$h;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Yv=new Float32Array(1),jh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function yf(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function km(s){let t=new WeakMap;function e(l,h){let c=l.array,u=l.usage,d=c.byteLength,f=s.createBuffer();s.bindBuffer(h,f),s.bufferData(h,c,u),l.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=s.HALF_FLOAT;else if(c instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,h,c){let u=h.array,d=h.updateRanges;if(s.bindBuffer(c,l),d.length===0)s.bufferSubData(c,0,u);else{d.sort(n);let f=0;for(let p=1;p<d.length;p++){let x=d[f],m=d[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,x=d.length;p<x;p++){let m=d[p];s.bufferSubData(c,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}h.clearUpdateRanges()}h.onUploadCallback()}function n(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(s.deleteBuffer(h.buffer),t.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,l,h),c.version=l.version}}return{get:r,remove:a,update:o}}function Bl(s,t,e){return new Sa(s,{minFilter:ls,generateMipmaps:t,type:Li,colorSpace:Ur,depthBuffer:e})}function dr(s,t,e){return new vi({name:s,uniforms:t,vertexShader:ie.cube_vert,fragmentShader:e,side:ti,blending:as,depthTest:!1,depthWrite:!1})}function jd(s){return dr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zd(s){return dr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function yy(){return dr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function vy(s,t,e,i,n,r){let a=new Ft(0),o=n===!0?0:1,l,h,c=null,u=0,d=null,f=new WeakMap,p=null;function x(R){let M=R.isScene===!0?R.background:null;if(M&&M.isTexture){let y=M.mapping;(y===Mn||y===Bn||y===fa||y===pa)&&R.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(R):M=t.get(M)}return M}function m(R){let M=R.background,y=f.get(R);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},f.set(R,y));let b=R.backgroundBlurriness;if(y.texture!==M||y.version!==M.pmremVersion||y.blurriness!==b){let L=M.image;if(!(L&&(M.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;p===null&&(p=new Pc(s)),y.renderTarget=p.fromTexture(M,b,y.renderTarget),y.texture!==M&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),M.addEventListener("dispose",y.onTextureDispose),y.texture=M),y.version=M.pmremVersion,y.blurriness=b}return y.renderTarget.texture}function g(R){let M=!1,y=x(R);y===null?S(a,o):y&&y.isColor&&(S(y,1),M=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(R,M){let y=x(M);y&&y.isCubeTexture?(h===void 0&&(h=new Yt(new li(1,1,1),new vi({name:"BackgroundCubeMaterial",uniforms:cs(pn.backgroundCube.uniforms),vertexShader:pn.backgroundCube.vertexShader,fragmentShader:pn.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,L,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(xy.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(xf),h.material.toneMapped=ue.getTransfer(y.colorSpace)!==xe,(c!==y||u!==y.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,c=y,u=y.version,d=s.toneMapping),h.layers.enableAll(),R.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Yt(new ve(2,2),new vi({name:"BackgroundMaterial",uniforms:cs(pn.background.uniforms),vertexShader:pn.background.vertexShader,fragmentShader:pn.background.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ue.getTransfer(y.colorSpace)!==xe,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(c!==y||u!==y.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,c=y,u=y.version,d=s.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function S(R,M){R.getRGB(Ul,Sc(s)),e.buffers.color.setClear(Ul.r,Ul.g,Ul.b,M,r)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(R,M=1){a.set(R),o=M,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,S(a,o)},render:g,addToRenderList:v,dispose:_}}function _y(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,a=!1;function o(I,D,P,U,H){let B=!1,z=u(I,U,P,D);r!==z&&(r=z,h(r.object)),B=f(I,U,P,H),B&&p(I,U,P,H),H!==null&&t.update(H,s.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,_(I,D,P,U),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return s.createVertexArray()}function h(I){return s.bindVertexArray(I)}function c(I){return s.deleteVertexArray(I)}function u(I,D,P,U){let H=U.wireframe===!0,B=i[D.id];B===void 0&&(B={},i[D.id]=B);let z=I.isInstancedMesh===!0?I.id:0,j=B[z];j===void 0&&(j={},B[z]=j);let q=j[P.id];q===void 0&&(q={},j[P.id]=q);let $=q[H];return $===void 0&&($=d(l()),q[H]=$),$}function d(I){let D=[],P=[],U=[];for(let H=0;H<e;H++)D[H]=0,P[H]=0,U[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:P,attributeDivisors:U,object:I,attributes:{},index:null}}function f(I,D,P,U){let H=r.attributes,B=D.attributes,z=0,j=P.getAttributes();for(let q in j)if(j[q].location>=0){let at=H[q],Q=B[q];if(Q===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(Q=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(Q=I.instanceColor)),at===void 0||at.attribute!==Q||Q&&at.data!==Q.data)return!0;z++}return r.attributesNum!==z||r.index!==U}function p(I,D,P,U){let H={},B=D.attributes,z=0,j=P.getAttributes();for(let q in j)if(j[q].location>=0){let at=B[q];at===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(at=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(at=I.instanceColor));let Q={};Q.attribute=at,at&&at.data&&(Q.data=at.data),H[q]=Q,z++}r.attributes=H,r.attributesNum=z,r.index=U}function x(){let I=r.newAttributes;for(let D=0,P=I.length;D<P;D++)I[D]=0}function m(I){g(I,0)}function g(I,D){let P=r.newAttributes,U=r.enabledAttributes,H=r.attributeDivisors;P[I]=1,U[I]===0&&(s.enableVertexAttribArray(I),U[I]=1),H[I]!==D&&(s.vertexAttribDivisor(I,D),H[I]=D)}function v(){let I=r.newAttributes,D=r.enabledAttributes;for(let P=0,U=D.length;P<U;P++)D[P]!==I[P]&&(s.disableVertexAttribArray(P),D[P]=0)}function S(I,D,P,U,H,B,z){z===!0?s.vertexAttribIPointer(I,D,P,H,B):s.vertexAttribPointer(I,D,P,U,H,B)}function _(I,D,P,U){x();let H=U.attributes,B=P.getAttributes(),z=D.defaultAttributeValues;for(let j in B){let q=B[j];if(q.location>=0){let $=H[j];if($===void 0&&(j==="instanceMatrix"&&I.instanceMatrix&&($=I.instanceMatrix),j==="instanceColor"&&I.instanceColor&&($=I.instanceColor)),$!==void 0){let at=$.normalized,Q=$.itemSize,lt=t.get($);if(lt===void 0)continue;let W=lt.buffer,J=lt.type,vt=lt.bytesPerElement,Tt=J===s.INT||J===s.UNSIGNED_INT||$.gpuType===Jo;if($.isInterleavedBufferAttribute){let mt=$.data,kt=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,ye=$.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let Ht=0;Ht<q.locationSize;Ht++)g(q.location+Ht,mt.meshPerAttribute);I.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Ht=0;Ht<q.locationSize;Ht++)m(q.location+Ht);s.bindBuffer(s.ARRAY_BUFFER,W);for(let Ht=0;Ht<q.locationSize;Ht++)S(q.location+Ht,Q/q.locationSize,J,at,kt*vt,(ye+Q/q.locationSize*Ht)*vt,Tt)}else{if($.isInstancedBufferAttribute){for(let mt=0;mt<q.locationSize;mt++)g(q.location+mt,$.meshPerAttribute);I.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let mt=0;mt<q.locationSize;mt++)m(q.location+mt);s.bindBuffer(s.ARRAY_BUFFER,W);for(let mt=0;mt<q.locationSize;mt++)S(q.location+mt,Q/q.locationSize,J,at,Q*vt,Q/q.locationSize*mt*vt,Tt)}}else if(z!==void 0){let at=z[j];if(at!==void 0)switch(at.length){case 2:s.vertexAttrib2fv(q.location,at);break;case 3:s.vertexAttrib3fv(q.location,at);break;case 4:s.vertexAttrib4fv(q.location,at);break;default:s.vertexAttrib1fv(q.location,at)}}}}v()}function R(){L();for(let I in i){let D=i[I];for(let P in D){let U=D[P];for(let H in U){let B=U[H];for(let z in B)c(B[z].object),delete B[z];delete U[H]}}delete i[I]}}function M(I){if(i[I.id]===void 0)return;let D=i[I.id];for(let P in D){let U=D[P];for(let H in U){let B=U[H];for(let z in B)c(B[z].object),delete B[z];delete U[H]}}delete i[I.id]}function y(I){for(let D in i){let P=i[D];for(let U in P){let H=P[U];if(H[I.id]===void 0)continue;let B=H[I.id];for(let z in B)c(B[z].object),delete B[z];delete H[I.id]}}}function b(I){for(let D in i){let P=i[D],U=I.isInstancedMesh===!0?I.id:0,H=P[U];if(H!==void 0){for(let B in H){let z=H[B];for(let j in z)c(z[j].object),delete z[j];delete H[B]}delete P[U],Object.keys(P).length===0&&delete i[D]}}}function L(){A(),a=!0,r!==n&&(r=n,h(r.object))}function A(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:L,resetDefaultState:A,dispose:R,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function by(s,t,e){let i;function n(l){i=l}function r(l,h){s.drawArrays(i,l,h),e.update(h,i,1)}function a(l,h,c){c!==0&&(s.drawArraysInstanced(i,l,h,c),e.update(h,i,c))}function o(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,c);let d=0;for(let f=0;f<c;f++)d+=h[f];e.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function wy(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(y){return!(y!==Ni&&i.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let b=y===Li&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==wi&&y!==_i&&!b&&i.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(Xt("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=s.getParameter(s.MAX_SAMPLES),M=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:_,maxSamples:R,samples:M}}function My(s){let t=this,e=null,i=0,n=!1,r=!1,a=new qi,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=c(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!n||p===null||p.length===0||r&&!m)r?c(null):h();else{let v=r?0:i,S=v*4,_=g.clippingState||null;l.value=_,_=c(p,d,S,f);for(let R=0;R!==S;++R)_[R]=e[R];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(u,d,f,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,_=f;S!==x;++S,_+=4)a.copy(u[S]).applyMatrix4(v,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Cy(){return dr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vf}u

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
	`)}function Iy(){return dr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_f}},`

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
	`)}function Py(){return dr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ty}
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
	`)}function Ly(s){let t=new WeakMap,e=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===fa||f===pa)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new Sa(p.height);return x.fromEquirectangularTexture(s,d),t.set(d,x),d.addEventListener("dispose",h),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===fa||f===pa,x=f===Mn||f===Bn;if(p||x){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new zl(s)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return p&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new zl(s)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",c),m.texture):null}}}return d}function o(d,f){return f===fa?d.mapping=Mn:f===pa&&(d.mapping=Bn),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function Ny(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&nn("WebGLRenderer: "+i+" extension not supported."),n}}}function Dy(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(p=>delete n[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete n[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function h(p,x){return n[x.id]!==void 0||(x.addEventListener("dispose",o),n[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function c(p){let x=p.attributes;for(let m in x)t.update(x[m],s.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,S=m.count>=65535?js:$s,_=new S(Math.ceil(v/3)*6,1),R=_.array;if(x!==null){let y=x.array;g=x.version;for(let b=0,L=0;b<v;b+=3){let A=y[b+0],I=y[b+1],D=y[b+2];R[L++]=A,R[L++]=I,R[L++]=I,R[L++]=D,R[L++]=D,R[L++]=A}}else{g=m.version;for(let y=0,b=0;y<v;y+=3){let L=y+0,A=y+1,I=y+2;R[b++]=L,R[b++]=A,R[b++]=A,R[b++]=I,R[b++]=I,R[b++]=L}}_.version=g;let M=r.get(p);M&&t.remove(M),r.set(p,_)}function d(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in n){let x=n[p].deref();x!==void 0&&l(x)}}return{get:h,update:c,getWireframeAttribute:d,dispose:f}}function ky(s,t,e){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(i,d,r,u*a),e.update(d,i,1)}function h(u,d,f){f!==0&&(s.drawElementsInstanced(i,d,r,u*a,f),e.update(d,i,f))}function c(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];e.update(x,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function Uy(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Vt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Fy(s,t,e){let i=new WeakMap,n=new Se;function r(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,d=i.get(o);if(d===void 0||d.count!==u){let L=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;f===!0&&(S=1),p===!0&&(S=2),x===!0&&(S=3);let _=o.attributes.position.count*S,R=1;_>t.maxTextureSize&&(R=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let M=new Float32Array(_*R*4*u),y=new zr(M,_,R,u);y.type=_i,y.needsUpdate=!0;let b=S*4;for(let A=0;A<u;A++){let I=m[A],D=g[A],P=v[A],U=_*R*4*A;for(let H=0;H<I.count;H++){let B=H*b;f===!0&&(n.fromBufferAttribute(I,H),M[U+B+0]=n.x,M[U+B+1]=n.y,M[U+B+2]=n.z,M[U+B+3]=0),p===!0&&(n.fromBufferAttribute(D,H),M[U+B+4]=n.x,M[U+B+5]=n.y,M[U+B+6]=n.z,M[U+B+7]=0),x===!0&&(n.fromBufferAttribute(P,H),M[U+B+8]=n.x,M[U+B+9]=n.y,M[U+B+10]=n.z,M[U+B+11]=P.itemSize===4?n.w:1)}}d={count:u,texture:y,size:new ot(_,R)},i.set(o,d),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<h.length;x++)f+=h[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",h)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Oy(s,t,e,i,n){let r=new WeakMap;function a(h){let c=n.render.frame,u=h.geometry,d=t.get(h,u);if(r.get(d)!==c&&(t.update(d),r.set(d,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==c&&(e.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,s.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let f=h.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return d}function o(){r=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:o}}function zy(s,t,e,i,n,r){let a=new oi(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,c=new Te;c.setAttribute("position",new jt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new jt([0,2,0,0,2,0],2));let u=new ko({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Yt(c,u),f=new ss(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,v=null,S=[],_=!1,R=performance.now();this.setSize=function(M,y){a.setSize(M,y),o!==null&&o.setSize(M,y),l!==null&&l.setSize(M,y);for(let b=0;b<S.length;b++){let L=S[b];L.setSize&&L.setSize(M,y)}},this.setEffects=function(M){S=M,_=S.length>0&&S[0].isRenderPass===!0;let y=a.width,b=a.height;S.length>0&&o===null&&(o=new oi(y,b,{type:Li,depthBuffer:!1,stencilBuffer:!1}),l=new oi(y,b,{type:Li,depthBuffer:!1,stencilBuffer:!1}));let L=n===!0&&S.some(A=>A.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&h===null&&(h=new Yi(y,b),r===!0&&(h.format=dn,h.type=hs)),a.dispose(),a.depthTexture=L?h:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let A=0;A<S.length;A++){let I=S[A];I.setSize&&I.setSize(y,b),L&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(h)}},this.begin=function(M,y){if(m||M.toneMapping===un&&S.length===0)return!1;if(v=y,y!==null){let b=y.width,L=y.height;(a.width!==b||a.height!==L)&&this.setSize(b,L)}return _===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=un,!0},this.hasRenderPass=function(){return _},this.end=function(M){M.toneMapping=g,m=!0;let y=performance.now(),b=(y-R)/1e3;R=y;let L=a,A=o;for(let I=0;I<S.length;I++){let D=S[I];D.enabled!==!1&&(D.render(M,A,L,b),D.needsSwap!==!1&&(L=A,A=A===o?l:o))}if(p!==M.outputColorSpace||x!==M.toneMapping){p=M.outputColorSpace,x=M.toneMapping,u.defines={},ue.getTransfer(p)===xe&&(u.defines.SRGB_TRANSFER="");let I=By[x];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=L.texture,M.setRenderTarget(v),M.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),c.dispose(),u.dispose()}}function fr(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Qd[n];if(r===void 0&&(r=new Float32Array(n),Qd[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Xe(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function qe(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Gl(s,t){let e=tf[t];e===void 0&&(e=new Int32Array(t),tf[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Hy(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Gy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;s.uniform2fv(this.addr,t),qe(e,t)}}function Vy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;s.uniform3fv(this.addr,t),qe(e,t)}}function Wy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;s.uniform4fv(this.addr,t),qe(e,t)}}function Xy(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;sf.set(i),s.uniformMatrix2fv(this.addr,!1,sf),qe(e,i)}}function qy(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;nf.set(i),s.uniformMatrix3fv(this.addr,!1,nf),qe(e,i)}}function Yy(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;ef.set(i),s.uniformMatrix4fv(this.addr,!1,ef),qe(e,i)}}function $y(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function jy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;s.uniform2iv(this.addr,t),qe(e,t)}}function Zy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;s.uniform3iv(this.addr,t),qe(e,t)}}function Jy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;s.uniform4iv(this.addr,t),qe(e,t)}}function Ky(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Qy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;s.uniform2uiv(this.addr,t),qe(e,t)}}function tx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;s.uniform3uiv(this.addr,t),qe(e,t)}}function ex(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;s.uniform4uiv(this.addr,t),qe(e,t)}}function Vl(s){return s.version===0&&(s.compareFunction=_c,s.needsUpdate=!0),s}function ix(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=Vl(wf):r=bf,e.setTexture2D(t||r,n)}function nx(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Tf,n)}function sx(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Vl(Mf):r=Ef,e.setTextureCube(t||r,n)}function rx(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Sf,n)}function ax(s){switch(s){case 5126:return Hy;case 35664:return Gy;case 35665:return Vy;case 35666:return Wy;case 35674:return Xy;case 35675:return qy;case 35676:return Yy;case 5124:case 35670:return $y;case 35667:case 35671:return jy;case 35668:case 35672:return Zy;case 35669:case 35673:return Jy;case 5125:return Ky;case 36294:return Qy;case 36295:return tx;case 36296:return ex;case 35678:case 36198:case 36298:case 36306:case 35682:return ix;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return sx;case 36289:case 36303:case 36311:case 36292:return rx}}function ox(s,t){s.uniform1fv(this.addr,t)}function lx(s,t){let e=fr(t,this.size,2);s.uniform2fv(this.addr,e)}function hx(s,t){let e=fr(t,this.size,3);s.uniform3fv(this.addr,e)}function cx(s,t){let e=fr(t,this.size,4);s.uniform4fv(this.addr,e)}function ux(s,t){let e=fr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function dx(s,t){let e=fr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function fx(s,t){let e=fr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function px(s,t){s.uniform1iv(this.addr,t)}function mx(s,t){s.uniform2iv(this.addr,t)}function gx(s,t){s.uniform3iv(this.addr,t)}function yx(s,t){s.uniform4iv(this.addr,t)}function xx(s,t){s.uniform1uiv(this.addr,t)}function vx(s,t){s.uniform2uiv(this.addr,t)}function _x(s,t){s.uniform3uiv(this.addr,t)}function bx(s,t){s.uniform4uiv(this.addr,t)}function wx(s,t,e){let i=this.cache,n=t.length,r=Gl(e,n);Xe(i,r)||(s.uniform1iv(this.addr,r),qe(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Vl(wf):a=bf;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function Mx(s,t,e){let i=this.cache,n=t.length,r=Gl(e,n);Xe(i,r)||(s.uniform1iv(this.addr,r),qe(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Tf,r[a])}function Sx(s,t,e){let i=this.cache,n=t.length,r=Gl(e,n);Xe(i,r)||(s.uniform1iv(this.addr,r),qe(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Vl(Mf):a=Ef;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function Tx(s,t,e){let i=this.cache,n=t.length,r=Gl(e,n);Xe(i,r)||(s.uniform1iv(this.addr,r),qe(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Sf,r[a])}function Ex(s){switch(s){case 5126:return ox;case 35664:return lx;case 35665:return hx;case 35666:return cx;case 35674:return ux;case 35675:return dx;case 35676:return fx;case 5124:case 35670:return px;case 35667:case 35671:return mx;case 35668:case 35672:return gx;case 35669:case 35673:return yx;case 5125:return xx;case 36294:return vx;case 36295:return _x;case 36296:return bx;case 35678:case 36198:case 36298:case 36306:case 35682:return wx;case 35679:case 36299:case 36307:return Mx;case 35680:case 36300:case 36308:case 36293:return Sx;case 36289:case 36303:case 36311:case 36292:return Tx}}function rf(s,t){s.seq.push(t),s.map[t.id]=t}function Ax(s,t,e){let i=s.name,n=i.length;for(Cc.lastIndex=0;;){let r=Cc.exec(i),a=Cc.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===n){rf(e,h===void 0?new Lc(o,s,t):new Nc(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Dc(o),rf(e,u)),e=u}}}function af(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}function Ix(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function Px(s){ue._getMatrix(of,ue.workingColorSpace,s);let t=`mat3( ${of.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(s)){case Fr:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function lf(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ix(s.getShaderSource(t),o)}else return r}function Lx(s,t){let e=Px(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function Dx(s,t){let e=Nx[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function kx(){ue.getLuminanceCoefficients(Fl);let s=Fl.x.toFixed(4),t=Fl.y.toFixed(4),e=Fl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ux(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ma).join(`
`)}function Fx(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Ox(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Ma(s){return s!==""}function hf(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function cf(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function kc(s){return s.replace(Bx,zx)}function zx(s,t){let e=ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return kc(e)}function uf(s){return s.replace(Hx,Gx)}function Gx(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function df(s){let t=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Wx(s){return Vx[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function qx(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Xx[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}function $x(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Yx[s.combine]||"ENVMAP_BLENDING_NONE"}function jx(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Wx(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=qx(e),u=$x(e),d=Ux(e),f=Fx(r),p=n.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ma).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ma).join(`
`),m.length>0&&(m+=`
`)):(x=[df(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ma).join(`
`),m=[df(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==un?"#define TONE_MAPPING":"",e.toneMapping!==un?ie.tonemapping_pars_fragment:"",e.toneMapping!==un?Dx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,Lx("linearToOutputTexel",e.outputColorSpace),kx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ma).join(`
`)),a=kc(a),a=hf(a,e),a=cf(a,e),o=kc(o),o=hf(o,e),o=cf(o,e),a=uf(a),o=uf(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===wc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+a,S=g+m+o,_=af(n,n.VERTEX_SHADER,v),R=af(n,n.FRAGMENT_SHADER,S);n.attachShader(p,_),n.attachShader(p,R),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function M(A){if(s.debug.checkShaderErrors){let I=n.getProgramInfoLog(p)||"",D=n.getShaderInfoLog(_)||"",P=n.getShaderInfoLog(R)||"",U=I.trim(),H=D.trim(),B=P.trim(),z=!0,j=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,_,R);else{let q=lf(n,_,"vertex"),$=lf(n,R,"fragment");Vt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+U+`
`+q+`
`+$)}else U!==""?Xt("WebGLProgram: Program Info Log:",U):(H===""||B==="")&&(j=!1);j&&(A.diagnostics={runnable:z,programLog:U,vertexShader:{log:H,prefix:x},fragmentShader:{log:B,prefix:m}})}n.deleteShader(_),n.deleteShader(R),y=new ur(n,p),b=Ox(n,p)}let y;this.getUniforms=function(){return y===void 0&&M(this),y};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=n.getProgramParameter(p,Rx)),L},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Cx++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=R,this}function Jx(s){return s===zn||s===va||s===_a}function Kx(s,t,e,i,n,r){let a=new Hr,o=new Uc,l=new Set,h=[],c=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,b,L,A,I,D){let P=A.fog,U=I.geometry,H=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,B=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,z=t.get(y.envMap||H,B),j=d[y.type],q=i.precision;y.precision!==null&&(q=i.getMaxPrecision(y.precision),q!==y.precision&&Xt("WebGLProgram.getParameters:",y.precision,"not supported, using",q,"instead."));let $=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,at=$!==void 0?$.length:0,Q=0;U.morphAttributes.position!==void 0&&(Q=1),U.morphAttributes.normal!==void 0&&(Q=2),U.morphAttributes.color!==void 0&&(Q=3);let lt,W,J,vt;if(j){let At=pn[j];lt=At.vertexShader,W=At.fragmentShader}else{lt=y.vertexShader,W=y.fragmentShader;let At=o.getVertexShaderStage(y),ee=o.getFragmentShaderStage(y);o.update(y,At,ee),J=At.id,vt=ee.id}let Tt=s.getRenderTarget(),mt=s.state.buffers.depth.getReversed(),kt=I.isInstancedMesh===!0,ye=I.isBatchedMesh===!0,Ht=!!y.map,Jt=!!y.matcap,le=!!z,K=le&&z.isPMREMTexture===!0,nt=!!y.aoMap,dt=!!y.lightMap,Rt=!!y.bumpMap&&y.wireframe===!1,_t=!!y.normalMap,Kt=!!y.displacementMap,Bt=!!y.emissiveMap,re=!!y.metalnessMap,he=!!y.roughnessMap,fe=y.anisotropy>0,O=y.clearcoat>0,Be=y.diffuseRoughness>0,ae=y.dispersion>0,we=y.retroreflectivity>0,gt=y.iridescence>0,ke=y.sheen>0,Gt=y.transmission>0,$t=fe&&!!y.anisotropyMap,C=O&&!!y.clearcoatMap,w=O&&!!y.clearcoatNormalMap,G=O&&!!y.clearcoatRoughnessMap,ht=Be&&!!y.diffuseRoughnessMap,rt=gt&&!!y.iridescenceMap,yt=gt&&!!y.iridescenceThicknessMap,bt=ke&&!!y.sheenColorMap,et=ke&&!!y.sheenRoughnessMap,it=!!y.specularMap,xt=!!y.specularColorMap,Lt=!!y.specularIntensityMap,N=Gt&&!!y.transmissionMap,tt=Gt&&!!y.thicknessMap,ct=!!y.gradientMap,ft=!!y.alphaMap,St=y.alphaTest>0,Et=!!y.alphaHash,Wt=!!y.extensions,ut=un;y.toneMapped&&(Tt===null||Tt.isXRRenderTarget===!0)&&(ut=s.toneMapping);let te=K?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ot={shaderID:j,shaderType:y.type,shaderName:y.name,vertexShader:lt,fragmentShader:W,defines:y.defines,customVertexShaderID:J,customFragmentShaderID:vt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:q,batching:ye,batchingColor:ye&&I._colorsTexture!==null,instancing:kt,instancingColor:kt&&I.instanceColor!==null,instancingMorph:kt&&I.morphTexture!==null,outputColorSpace:Tt===null?s.outputColorSpace:Tt.isXRRenderTarget===!0?Tt.texture.colorSpace:ue.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Ht,matcap:Jt,envMap:le,envMapMode:le&&z.mapping,envMapPMREM:K,envMapMaxLod:K?te.length-1:null,envMapSize:K?te[0].width:null,aoMap:nt,lightMap:dt,bumpMap:Rt,normalMap:_t,displacementMap:Kt,emissiveMap:Bt,normalMapObjectSpace:_t&&y.normalMapType===Ad,normalMapTangentSpace:_t&&y.normalMapType===ba,packedNormalMap:_t&&y.normalMapType===ba&&Jx(y.normalMap.format),metalnessMap:re,roughnessMap:he,anisotropy:fe,anisotropyMap:$t,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:w,clearcoatRoughnessMap:G,diffuseRoughness:Be,diffuseRoughnessMap:ht,dispersion:ae,retroreflection:we,iridescence:gt,iridescenceMap:rt,iridescenceThicknessMap:yt,sheen:ke,sheenColorMap:bt,sheenRoughnessMap:et,specularMap:it,specularColorMap:xt,specularIntensityMap:Lt,transmission:Gt,transmissionMap:N,thicknessMap:tt,gradientMap:ct,opaque:y.transparent===!1&&y.blending===hr&&y.alphaToCoverage===!1,alphaMap:ft,alphaTest:St,alphaHash:Et,combine:y.combine,mapUv:Ht&&f(y.map.channel),aoMapUv:nt&&f(y.aoMap.channel),lightMapUv:dt&&f(y.lightMap.channel),bumpMapUv:Rt&&f(y.bumpMap.channel),normalMapUv:_t&&f(y.normalMap.channel),displacementMapUv:Kt&&f(y.displacementMap.channel),emissiveMapUv:Bt&&f(y.emissiveMap.channel),metalnessMapUv:re&&f(y.metalnessMap.channel),roughnessMapUv:he&&f(y.roughnessMap.channel),anisotropyMapUv:$t&&f(y.anisotropyMap.channel),clearcoatMapUv:C&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:et&&f(y.sheenRoughnessMap.channel),specularMapUv:it&&f(y.specularMap.channel),specularColorMapUv:xt&&f(y.specularColorMap.channel),specularIntensityMapUv:Lt&&f(y.specularIntensityMap.channel),transmissionMapUv:N&&f(y.transmissionMap.channel),thicknessMapUv:tt&&f(y.thicknessMap.channel),alphaMapUv:ft&&f(y.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(_t||fe),vertexNormals:!!U.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!U.attributes.uv&&(Ht||ft),fog:!!P,useFog:y.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||U.attributes.normal===void 0&&_t===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:mt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:Q,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:ut,decodeVideoTexture:Ht&&y.map.isVideoTexture===!0&&ue.getTransfer(y.map.colorSpace)===xe,decodeVideoTextureEmissive:Bt&&y.emissiveMap.isVideoTexture===!0&&ue.getTransfer(y.emissiveMap.colorSpace)===xe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===_e,flipSided:y.side===ti,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Wt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&y.extensions.multiDraw===!0||ye)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function x(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let L in y.defines)b.push(L),b.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(m(b,y),g(b,y)),b.push(y.customProgramCacheKey),b.join()}function m(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapPMREM),y.push(b.envMapMaxLod),y.push(b.envMapSize),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.diffuseRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.numSunLights),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numSunLightShadows),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbeGrids),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function g(y,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function v(y){let b=d[y.type],L;if(b){let A=pn[b];L=qd.clone(A.uniforms)}else L=y.uniforms;return L}function S(y,b){let L=c.get(b);return L!==void 0?++L.usedTimes:(L=new jx(s,b,y,n),h.push(L),c.set(b,L)),L}function _(y){if(--y.usedTimes===0){let b=h.indexOf(y);h[b]=h[h.length-1],h.pop(),c.delete(y.cacheKey),y.destroy()}}function R(y){o.remove(y)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:S,releaseProgram:_,releaseShaderCache:R,programs:h,dispose:M}}function Qx(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function tv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function ff(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function pf(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,m,g){let v=s[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},s[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=a(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=m,v.group=g),t++,v}function l(d,f,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);let S=o(d,f,p,x,m,g);p.transmission>0?i.push(S):p.transparent===!0?n.push(S):e.push(S)}function h(d,f,p,x,m,g){let v=o(d,f,p,x,m,g);p.transmission>0?i.unshift(v):p.transparent===!0?n.unshift(v):e.unshift(v)}function c(d,f){e.length>1&&e.sort(d||tv),i.length>1&&i.sort(f||ff),n.length>1&&n.sort(f||ff)}function u(){for(let d=t,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:h,finish:u,sort:c}}function ev(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new pf,s.set(i,[a])):n>=r.length?(a=new pf,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function iv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new Ft};break;case"SpotLight":e={position:new k,direction:new k,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new k,halfWidth:new k,halfHeight:new k};break}return s[t.id]=e,e}}}function nv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}function rv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function av(s){let t=new iv,e=nv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new k,r=new ge,a=new ge;function o(h){let c=0,u=0,d=0,f=0,p=0,x=0,m=0,g=0,v=0,S=0,_=0,R=0,M=0,y=0,b=0,L=0;h.sort(rv);for(let I=0,D=h.length;I<D;I++){let P=h[I],U=P.color,H=P.intensity,B=P.distance,z=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===zn?z=P.shadow.map.texture:z=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)c+=U.r*H,u+=U.g*H,d+=U.b*H;else if(P.isSunLight){let j=t.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let q=P.shadow,$=e.get(P);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[p]=$,i.sunShadowMap[p]=z;let at=q.getViewportCount();for(let Q=0;Q<at;Q++)i.sunShadowMatrix[x+Q]=q.getMatrix(Q),i.sunShadowCascade[x+Q]=q._cascadeData[Q];x+=at,p++}i.sun[f]=j,f++}else if(P.isDirectionalLight){let j=t.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let q=P.shadow,$=e.get(P);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize=q.mapSize,i.directionalShadow[m]=$,i.directionalShadowMap[m]=z,i.directionalShadowMatrix[m]=P.shadow.matrix,R++}i.directional[m]=j,m++}else if(P.isSpotLight){let j=t.get(P);j.position.setFromMatrixPosition(P.matrixWorld),j.color.copy(U).multiplyScalar(H),j.distance=B,j.coneCos=Math.cos(P.angle),j.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),j.decay=P.decay,i.spot[v]=j;let q=P.shadow;if(P.map&&(i.spotLightMap[b]=P.map,b++,q.updateMatrices(P),P.castShadow&&L++),i.spotLightMatrix[v]=q.matrix,P.castShadow){let $=e.get(P);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize=q.mapSize,i.spotShadow[v]=$,i.spotShadowMap[v]=z,y++}v++}else if(P.isRectAreaLight){let j=t.get(P);j.color.copy(U).multiplyScalar(H),j.halfWidth.set(P.width*.5,0,0),j.halfHeight.set(0,P.height*.5,0),i.rectArea[S]=j,S++}else if(P.isPointLight){let j=t.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),j.distance=P.distance,j.decay=P.decay,P.castShadow){let q=P.shadow,$=e.get(P);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize=q.mapSize,$.shadowCameraNear=q.camera.near,$.shadowCameraFar=q.camera.far,i.pointShadow[g]=$,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=P.shadow.matrix,M++}i.point[g]=j,g++}else if(P.isHemisphereLight){let j=t.get(P);j.skyColor.copy(P.color).multiplyScalar(H),j.groundColor.copy(P.groundColor).multiplyScalar(H),i.hemi[_]=j,_++}}S>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ct.LTC_FLOAT_1,i.rectAreaLTC2=Ct.LTC_FLOAT_2):(i.rectAreaLTC1=Ct.LTC_HALF_1,i.rectAreaLTC2=Ct.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=u,i.ambient[2]=d;let A=i.hash;(A.sunLength!==f||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==S||A.hemiLength!==_||A.numSunShadows!==p||A.numDirectionalShadows!==R||A.numPointShadows!==M||A.numSpotShadows!==y||A.numSpotMaps!==b)&&(i.sun.length=f,i.directional.length=m,i.spot.length=v,i.rectArea.length=S,i.point.length=g,i.hemi.length=_,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+b-L,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=L,A.sunLength=f,A.directionalLength=m,A.pointLength=g,A.spotLength=v,A.rectAreaLength=S,A.hemiLength=_,A.numSunShadows=p,A.numDirectionalShadows=R,A.numPointShadows=M,A.numSpotShadows=y,A.numSpotMaps=b,i.version=sv++)}function l(h,c){let u=0,d=0,f=0,p=0,x=0,m=0,g=c.matrixWorldInverse;for(let v=0,S=h.length;v<S;v++){let _=h[v];if(_.isSunLight){let R=i.sun[u];R.direction.setFromMatrixPosition(_.matrixWorld),R.direction.transformDirection(g),u++}else if(_.isDirectionalLight){let R=i.directional[d];R.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),R.direction.sub(n),R.direction.transformDirection(g),d++}else if(_.isSpotLight){let R=i.spot[p];R.position.setFromMatrixPosition(_.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),R.direction.sub(n),R.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let R=i.rectArea[x];R.position.setFromMatrixPosition(_.matrixWorld),R.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),R.halfWidth.set(_.width*.5,0,0),R.halfHeight.set(0,_.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let R=i.point[f];R.position.setFromMatrixPosition(_.matrixWorld),R.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let R=i.hemi[m];R.direction.setFromMatrixPosition(_.matrixWorld),R.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function mf(s){let t=new av(s),e=[],i=[],n=[];function r(u){c.camera=u,e.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function h(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function ov(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new mf(s),t.set(n,[o])):r>=a.length?(o=new mf(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}function dv(s,t,e){let i=new Dn,n=new ot,r=new ot,a=new Se,o=new Uo,l=new Fo,h={},c=e.maxTextureSize,u={[cn]:ti,[ti]:cn,[_e]:_e},d=new vi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:lv,fragmentShader:hv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Te;p.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Yt(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rs;let g=this.type;this.render=function(M,y,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===sd&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=rs);let L=s.getRenderTarget(),A=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),D=s.state;D.setBlending(as),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let P=g!==this.type;P&&y.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(H=>H.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,H=M.length;U<H;U++){let B=M[U],z=B.shadow;if(z===void 0){Xt("WebGLShadowMap:",B,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;n.copy(z.mapSize);let j=z.getFrameExtents();n.multiply(j),r.copy(z.mapSize),(n.x>c||n.y>c)&&(n.x>c&&(r.x=Math.floor(c/j.x),n.x=r.x*j.x,z.mapSize.x=r.x),n.y>c&&(r.y=Math.floor(c/j.y),n.y=r.y*j.y,z.mapSize.y=r.y));let q=s.state.buffers.depth.getReversed();if(z.camera._reversedDepth=q,z.map===null||P===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===lr){if(B.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new oi(n.x,n.y,{format:zn,type:Li,minFilter:mi,magFilter:mi,generateMipmaps:!1}),z.map.texture.name=B.name+".shadowMap",z.map.depthTexture=new Yi(n.x,n.y,_i),z.map.depthTexture.name=B.name+".shadowMapDepth",z.map.depthTexture.format=sn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Re,z.map.depthTexture.magFilter=Re}else B.isPointLight?(z.map=new Sa(n.x),z.map.depthTexture=new qr(n.x,Pi)):(z.map=new oi(n.x,n.y),z.map.depthTexture=new Yi(n.x,n.y,Pi)),z.map.depthTexture.name=B.name+".shadowMap",z.map.depthTexture.format=sn,this.type===rs?(z.map.depthTexture.compareFunction=q?vc:xc,z.map.depthTexture.minFilter=mi,z.map.depthTexture.magFilter=mi):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Re,z.map.depthTexture.magFilter=Re);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==n.x||z.map.height!==n.y)&&z.map.setSize(n.x,n.y);let $=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();B.isPointLight!==!0&&z.updateMatrices(B,b);let at=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:b.layers;for(let Q=0;Q<$;Q++){let lt=z.getCamera(Q);if(B.isPointLight){let W=z.camera,J=z.matrix,vt=B.distance||W.far;vt!==W.far&&(W.far=vt,W.updateProjectionMatrix()),wa.setFromMatrixPosition(B.matrixWorld),W.position.copy(wa),Ic.copy(W.position),Ic.add(cv[Q]),W.up.copy(uv[Q]),W.lookAt(Ic),W.updateMatrixWorld(),J.makeTranslation(-wa.x,-wa.y,-wa.z),gf.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),z._frustum.setFromProjectionMatrix(gf,W.coordinateSystem,W.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)s.setRenderTarget(z.map,Q),s.clear();else{Q===0&&(s.setRenderTarget(z.map),s.clear());let W=z.getViewport(Q);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),D.viewport(a)}i=z.getFrustum(Q),_(y,b,lt,B,at,this.type)}z.isPointLightShadow!==!0&&this.type===lr&&v(z,b),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(L,A,I)};function v(M,y){let b=t.update(x);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new oi(n.x,n.y,{format:zn,type:Li}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(y,null,b,d,x,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(y,null,b,f,x,null)}function S(M,y,b,L){let A=null,I=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)A=I;else if(A=b.isPointLight===!0?l:o,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let D=A.uuid,P=y.uuid,U=h[D];U===void 0&&(U={},h[D]=U);let H=U[P];H===void 0&&(H=A.clone(),U[P]=H,y.addEventListener("dispose",R)),A=H}if(A.visible=y.visible,A.wireframe=y.wireframe,L===lr?A.side=y.shadowSide!==null?y.shadowSide:y.side:A.side=y.shadowSide!==null?y.shadowSide:u[y.side],A.alphaMap=y.alphaMap,A.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,A.map=y.map,A.clipShadows=y.clipShadows,A.clippingPlanes=y.clippingPlanes,A.clipIntersection=y.clipIntersection,A.displacementMap=y.displacementMap,A.displacementScale=y.displacementScale,A.displacementBias=y.displacementBias,A.wireframeLinewidth=y.wireframeLinewidth,A.linewidth=y.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let D=s.properties.get(A);D.light=b}return A}function _(M,y,b,L,A,I){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&I===lr)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let U=t.update(M),H=M.material;if(Array.isArray(H)){let B=U.groups;for(let z=0,j=B.length;z<j;z++){let q=B[z],$=H[q.materialIndex];if($&&$.visible){let at=S(M,$,L,I);M.onBeforeShadow(s,M,y,b,U,at,q),s.renderBufferDirect(b,null,U,at,M,q),M.onAfterShadow(s,M,y,b,U,at,q)}}}else if(H.visible){let B=S(M,H,L,I);M.onBeforeShadow(s,M,y,b,U,B,null),s.renderBufferDirect(b,null,U,B,M,null),M.onAfterShadow(s,M,y,b,U,B,null)}}let P=M.children;for(let U=0,H=P.length;U<H;U++)_(P[U],y,b,L,A,I)}function R(M){M.target.removeEventListener("dispose",R);for(let b in h){let L=h[b],A=M.target.uuid;A in L&&(L[A].dispose(),delete L[A])}}}function fv(s,t){function e(){let N=!1,tt=new Se,ct=null,ft=new Se(0,0,0,0);return{setMask:function(St){ct!==St&&!N&&(s.colorMask(St,St,St,St),ct=St)},setLocked:function(St){N=St},setClear:function(St,Et,Wt,ut,te){te===!0&&(St*=ut,Et*=ut,Wt*=ut),tt.set(St,Et,Wt,ut),ft.equals(tt)===!1&&(s.clearColor(St,Et,Wt,ut),ft.copy(tt))},reset:function(){N=!1,ct=null,ft.set(-1,0,0,0)}}}function i(){let N=!1,tt=!1,ct=null,ft=null,St=null;return{setReversed:function(Et){if(tt!==Et){let Wt=t.get("EXT_clip_control");Et?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),tt=Et;let ut=St;St=null,this.setClear(ut)}},getReversed:function(){return tt},setTest:function(Et){Et?mt(s.DEPTH_TEST):kt(s.DEPTH_TEST)},setMask:function(Et){ct!==Et&&!N&&(s.depthMask(Et),ct=Et)},setFunc:function(Et){if(tt&&(Et=Fd[Et]),ft!==Et){switch(Et){case mo:s.depthFunc(s.NEVER);break;case go:s.depthFunc(s.ALWAYS);break;case yo:s.depthFunc(s.LESS);break;case zs:s.depthFunc(s.LEQUAL);break;case xo:s.depthFunc(s.EQUAL);break;case vo:s.depthFunc(s.GEQUAL);break;case _o:s.depthFunc(s.GREATER);break;case bo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ft=Et}},setLocked:function(Et){N=Et},setClear:function(Et){St!==Et&&(St=Et,tt&&(Et=1-Et),s.clearDepth(Et))},reset:function(){N=!1,ct=null,ft=null,St=null,tt=!1}}}function n(){let N=!1,tt=null,ct=null,ft=null,St=null,Et=null,Wt=null,ut=null,te=null;return{setTest:function(Ot){N||(Ot?mt(s.STENCIL_TEST):kt(s.STENCIL_TEST))},setMask:function(Ot){tt!==Ot&&!N&&(s.stencilMask(Ot),tt=Ot)},setFunc:function(Ot,At,ee){(ct!==Ot||ft!==At||St!==ee)&&(s.stencilFunc(Ot,At,ee),ct=Ot,ft=At,St=ee)},setOp:function(Ot,At,ee){(Et!==Ot||Wt!==At||ut!==ee)&&(s.stencilOp(Ot,At,ee),Et=Ot,Wt=At,ut=ee)},setLocked:function(Ot){N=Ot},setClear:function(Ot){te!==Ot&&(s.clearStencil(Ot),te=Ot)},reset:function(){N=!1,tt=null,ct=null,ft=null,St=null,Et=null,Wt=null,ut=null,te=null}}}let r=new e,a=new i,o=new n,l={},h=new WeakMap,c={},u={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,v=null,S=null,_=null,R=null,M=null,y=null,b=new Ft(0,0,0),L=0,A=!1,I=null,D=null,P=null,U=null,H=null,B=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,j=0,q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(q)[1]),z=j>=1):q.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),z=j>=2);let $=null,at={},Q=s.getParameter(s.SCISSOR_BOX),lt=s.getParameter(s.VIEWPORT),W=new Se().fromArray(Q),J=new Se().fromArray(lt);function vt(N,tt,ct,ft){let St=new Uint8Array(4),Et=s.createTexture();s.bindTexture(N,Et),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Wt=0;Wt<ct;Wt++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(tt,0,s.RGBA,1,1,ft,0,s.RGBA,s.UNSIGNED_BYTE,St):s.texImage2D(tt+Wt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,St);return Et}let Tt={};Tt[s.TEXTURE_2D]=vt(s.TEXTURE_2D,s.TEXTURE_2D,1),Tt[s.TEXTURE_CUBE_MAP]=vt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[s.TEXTURE_2D_ARRAY]=vt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Tt[s.TEXTURE_3D]=vt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(s.DEPTH_TEST),a.setFunc(zs),_t(!1),Kt(Zh),mt(s.CULL_FACE),dt(as);function mt(N){c[N]!==!0&&(s.enable(N),c[N]=!0)}function kt(N){c[N]!==!1&&(s.disable(N),c[N]=!1)}function ye(N,tt){return N===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===tt&&d[s.READ_FRAMEBUFFER]===tt?!1:(s.bindFramebuffer(s.FRAMEBUFFER,tt),d[s.DRAW_FRAMEBUFFER]=tt,d[s.READ_FRAMEBUFFER]=tt,!0):d[N]===tt?!1:(s.bindFramebuffer(N,tt),d[N]=tt,!0)}function Ht(N){return N===s.FRAMEBUFFER&&(N=s.DRAW_FRAMEBUFFER),d[N]||null}function Jt(N,tt){let ct=p,ft=!1;if(N){ct=f.get(tt),ct===void 0&&(ct=[],f.set(tt,ct));let St=N.textures;if(ct.length!==St.length||ct[0]!==s.COLOR_ATTACHMENT0){for(let Et=0,Wt=St.length;Et<Wt;Et++)ct[Et]=s.COLOR_ATTACHMENT0+Et;ct.length=St.length,ft=!0}}else ct[0]!==s.BACK&&(ct[0]=s.BACK,ft=!0);ft&&s.drawBuffers(ct)}function le(N){return x!==N?(s.useProgram(N),x=N,!0):!1}let K={[os]:s.FUNC_ADD,[ad]:s.FUNC_SUBTRACT,[od]:s.FUNC_REVERSE_SUBTRACT};K[ld]=s.MIN,K[hd]=s.MAX;let nt={[cd]:s.ZERO,[ud]:s.ONE,[dd]:s.SRC_COLOR,[tc]:s.SRC_ALPHA,[xd]:s.SRC_ALPHA_SATURATE,[gd]:s.DST_COLOR,[pd]:s.DST_ALPHA,[fd]:s.ONE_MINUS_SRC_COLOR,[ec]:s.ONE_MINUS_SRC_ALPHA,[yd]:s.ONE_MINUS_DST_COLOR,[md]:s.ONE_MINUS_DST_ALPHA,[vd]:s.CONSTANT_COLOR,[_d]:s.ONE_MINUS_CONSTANT_COLOR,[bd]:s.CONSTANT_ALPHA,[wd]:s.ONE_MINUS_CONSTANT_ALPHA};function dt(N,tt,ct,ft,St,Et,Wt,ut,te,Ot){if(N===as){m===!0&&(kt(s.BLEND),m=!1);return}if(m===!1&&(mt(s.BLEND),m=!0),N!==rd){if(N!==g||Ot!==A){if((v!==os||R!==os)&&(s.blendEquation(s.FUNC_ADD),v=os,R=os),Ot)switch(N){case hr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Jh:s.blendFunc(s.ONE,s.ONE);break;case Kh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Qh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Vt("WebGLState: Invalid blending: ",N);break}else switch(N){case hr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Jh:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Kh:Vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qh:Vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Vt("WebGLState: Invalid blending: ",N);break}S=null,_=null,M=null,y=null,b.set(0,0,0),L=0,g=N,A=Ot}return}St=St||tt,Et=Et||ct,Wt=Wt||ft,(tt!==v||St!==R)&&(s.blendEquationSeparate(K[tt],K[St]),v=tt,R=St),(ct!==S||ft!==_||Et!==M||Wt!==y)&&(s.blendFuncSeparate(nt[ct],nt[ft],nt[Et],nt[Wt]),S=ct,_=ft,M=Et,y=Wt),(ut.equals(b)===!1||te!==L)&&(s.blendColor(ut.r,ut.g,ut.b,te),b.copy(ut),L=te),g=N,A=!1}function Rt(N,tt){N.side===_e?kt(s.CULL_FACE):mt(s.CULL_FACE);let ct=N.side===ti;tt&&(ct=!ct),_t(ct),N.blending===hr&&N.transparent===!1?dt(as):dt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let ft=N.stencilWrite;o.setTest(ft),ft&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),re(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?mt(s.SAMPLE_ALPHA_TO_COVERAGE):kt(s.SAMPLE_ALPHA_TO_COVERAGE)}function _t(N){I!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),I=N)}function Kt(N){N!==id?(mt(s.CULL_FACE),N!==D&&(N===Zh?s.cullFace(s.BACK):N===nd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):kt(s.CULL_FACE),D=N}function Bt(N){N!==P&&(z&&s.lineWidth(N),P=N)}function re(N,tt,ct){N?(mt(s.POLYGON_OFFSET_FILL),(U!==tt||H!==ct)&&(U=tt,H=ct,a.getReversed()&&(tt=-tt,ct=-ct),s.polygonOffset(tt,ct))):kt(s.POLYGON_OFFSET_FILL)}function he(N){N?mt(s.SCISSOR_TEST):kt(s.SCISSOR_TEST)}function fe(N){N===void 0&&(N=s.TEXTURE0+B-1),$!==N&&(s.activeTexture(N),$=N)}function O(N,tt,ct){ct===void 0&&($===null?ct=s.TEXTURE0+B-1:ct=$);let ft=at[ct];ft===void 0&&(ft={type:void 0,texture:void 0},at[ct]=ft),(ft.type!==N||ft.texture!==tt)&&($!==ct&&(s.activeTexture(ct),$=ct),s.bindTexture(N,tt||Tt[N]),ft.type=N,ft.texture=tt)}function Be(){let N=at[$];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ae(){try{s.compressedTexImage2D(...arguments)}catch(N){Vt("WebGLState:",N)}}function we(){try{s.compressedTexImage3D(...arguments)}catch(N){Vt("WebGLState:",N)}}function gt(){try{s.texSubImage2D(...arguments)}catch(N){Vt("WebGLState:",N)}}function ke(){try{s.texSubImage3D(...arguments)}catch(N){Vt("WebGLState:",N)}}function Gt(){try{s.compressedTexSubImage2D(...arguments)}catch(N){Vt("WebGLState:",N)}}function $t(){try{s.compressedTexSubImage3D(...arguments)}catch(N){Vt("WebGLState:",N)}}function C(){try{s.texStorage2D(...arguments)}catch(N){Vt("WebGLState:",N)}}function w(){try{s.texStorage3D(...arguments)}catch(N){Vt("WebGLState:",N)}}function G(){try{s.texImage2D(...arguments)}catch(N){Vt("WebGLState:",N)}}function ht(){try{s.texImage3D(...arguments)}catch(N){Vt("WebGLState:",N)}}function rt(N){return u[N]!==void 0?u[N]:s.getParameter(N)}function yt(N,tt){u[N]!==tt&&(s.pixelStorei(N,tt),u[N]=tt)}function bt(N){W.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),W.copy(N))}function et(N){J.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),J.copy(N))}function it(N,tt){let ct=h.get(tt);ct===void 0&&(ct=new WeakMap,h.set(tt,ct));let ft=ct.get(N);ft===void 0&&(ft=s.getUniformBlockIndex(tt,N.name),s.uniformBlockBinding(tt,ft,ft),ct.set(N,ft))}function xt(N,tt,ct){let St=h.get(tt).get(N);l[St]!==ct&&(s.bindBufferBase(s.UNIFORM_BUFFER,St,ct),l[St]=ct)}function Lt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),c={},u={},$=null,at={},d={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,v=null,S=null,_=null,R=null,M=null,y=null,b=new Ft(0,0,0),L=0,A=!1,I=null,D=null,P=null,U=null,H=null,W.set(0,0,s.canvas.width,s.canvas.height),J.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:kt,bindFramebuffer:ye,getBoundFramebuffer:Ht,drawBuffers:Jt,useProgram:le,setBlending:dt,setMaterial:Rt,setFlipSided:_t,setCullFace:Kt,setLineWidth:Bt,setPolygonOffset:re,setScissorTest:he,activeTexture:fe,bindTexture:O,unbindTexture:Be,compressedTexImage2D:ae,compressedTexImage3D:we,texImage2D:G,texImage3D:ht,pixelStorei:yt,getParameter:rt,updateUBOMapping:it,uniformBlockBinding:xt,texStorage2D:C,texStorage3D:w,texSubImage2D:gt,texSubImage3D:ke,compressedTexSubImage2D:Gt,compressedTexSubImage3D:$t,scissor:bt,viewport:et,reset:Lt}}function pv(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ot,c=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,w){return m?new OffscreenCanvas(C,w):Or("canvas")}function v(C,w,G){let ht=1,rt=$t(C);if((rt.width>G||rt.height>G)&&(ht=G/Math.max(rt.width,rt.height)),ht<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let yt=Math.floor(ht*rt.width),bt=Math.floor(ht*rt.height);d===void 0&&(d=g(yt,bt));let et=w?g(yt,bt):d;return et.width=yt,et.height=bt,et.getContext("2d").drawImage(C,0,0,yt,bt),Xt("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+yt+"x"+bt+")."),et}else return"data"in C&&Xt("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),C;return C}function S(C){return C.type===_i&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function _(C){s.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(C,w,G,ht,rt,yt=!1){if(C!==null){if(s[C]!==void 0)return s[C];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let bt;ht&&(bt=t.get("EXT_texture_norm16"),bt||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=w;if(w===s.RED&&(G===s.FLOAT&&(et=s.R32F),G===s.HALF_FLOAT&&(et=s.R16F),G===s.UNSIGNED_BYTE&&(et=s.R8),G===s.UNSIGNED_SHORT&&bt&&(et=bt.R16_EXT),G===s.SHORT&&bt&&(et=bt.R16_SNORM_EXT)),w===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(et=s.R8UI),G===s.UNSIGNED_SHORT&&(et=s.R16UI),G===s.UNSIGNED_INT&&(et=s.R32UI),G===s.BYTE&&(et=s.R8I),G===s.SHORT&&(et=s.R16I),G===s.INT&&(et=s.R32I)),w===s.RG&&(G===s.FLOAT&&(et=s.RG32F),G===s.HALF_FLOAT&&(et=s.RG16F),G===s.UNSIGNED_BYTE&&(et=s.RG8),G===s.UNSIGNED_SHORT&&bt&&(et=bt.RG16_EXT),G===s.SHORT&&bt&&(et=bt.RG16_SNORM_EXT)),w===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(et=s.RG8UI),G===s.UNSIGNED_SHORT&&(et=s.RG16UI),G===s.UNSIGNED_INT&&(et=s.RG32UI),G===s.BYTE&&(et=s.RG8I),G===s.SHORT&&(et=s.RG16I),G===s.INT&&(et=s.RG32I)),w===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(et=s.RGB8UI),G===s.UNSIGNED_SHORT&&(et=s.RGB16UI),G===s.UNSIGNED_INT&&(et=s.RGB32UI),G===s.BYTE&&(et=s.RGB8I),G===s.SHORT&&(et=s.RGB16I),G===s.INT&&(et=s.RGB32I)),w===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(et=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(et=s.RGBA16UI),G===s.UNSIGNED_INT&&(et=s.RGBA32UI),G===s.BYTE&&(et=s.RGBA8I),G===s.SHORT&&(et=s.RGBA16I),G===s.INT&&(et=s.RGBA32I)),w===s.RGB&&(G===s.UNSIGNED_SHORT&&bt&&(et=bt.RGB16_EXT),G===s.SHORT&&bt&&(et=bt.RGB16_SNORM_EXT),G===s.UNSIGNED_INT_5_9_9_9_REV&&(et=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(et=s.R11F_G11F_B10F)),w===s.RGBA){let it=yt?Fr:ue.getTransfer(rt);G===s.FLOAT&&(et=s.RGBA32F),G===s.HALF_FLOAT&&(et=s.RGBA16F),G===s.UNSIGNED_BYTE&&(et=it===xe?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT&&bt&&(et=bt.RGBA16_EXT),G===s.SHORT&&bt&&(et=bt.RGBA16_SNORM_EXT),G===s.UNSIGNED_SHORT_4_4_4_4&&(et=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(et=s.RGB5_A1)}return(et===s.R16F||et===s.R32F||et===s.RG16F||et===s.RG32F||et===s.RGBA16F||et===s.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function y(C,w){let G;return C?w===null||w===Pi||w===hs?G=s.DEPTH24_STENCIL8:w===_i?G=s.DEPTH32F_STENCIL8:w===cr&&(G=s.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Pi||w===hs?G=s.DEPTH_COMPONENT24:w===_i?G=s.DEPTH_COMPONENT32F:w===cr&&(G=s.DEPTH_COMPONENT16),G}function b(C,w){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==Re&&C.minFilter!==mi?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function L(C){let w=new WeakRef(C);i.get(C).__ref=w,p.add(w),x.register(C,w,w)}function A(C){let w=i.get(C).__ref;w!==void 0&&(p.delete(w),x.unregister(w))}function I(C){P(C.target)}function D(C){U(C.target)}function P(C){C.removeEventListener("dispose",I),A(C),B(C),C.isVideoTexture&&c.delete(C),C.isHTMLTexture&&u.delete(C)}function U(C){C.removeEventListener("dispose",D),A(C),j(C)}function H(){for(let C of p){let w=C.deref();w!==void 0&&(w.isRenderTarget===!0?U(w):P(w))}p.clear(),u.clear()}function B(C){let w=i.get(C);if(w.__webglInit===void 0)return;let G=C.source,ht=f.get(G);if(ht){let rt=ht[w.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&z(C),Object.keys(ht).length===0&&f.delete(G)}i.remove(C)}function z(C){let w=i.get(C);s.deleteTexture(w.__webglTexture);let G=C.source,ht=f.get(G);delete ht[w.__cacheKey],a.memory.textures--}function j(C){let w=i.get(C);w.__depthDisposeCallback&&w.__depthDisposeCallback();let G=C.depthTexture;if(G&&G.renderTarget===C&&P(G),C.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(w.__webglFramebuffer[rt]))for(let yt=0;yt<w.__webglFramebuffer[rt].length;yt++)s.deleteFramebuffer(w.__webglFramebuffer[rt][yt]);else s.deleteFramebuffer(w.__webglFramebuffer[rt]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[rt])}else{if(Array.isArray(w.__webglFramebuffer))for(let rt=0;rt<w.__webglFramebuffer.length;rt++)s.deleteFramebuffer(w.__webglFramebuffer[rt]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let rt=0;rt<w.__webglColorRenderbuffer.length;rt++)w.__webglColorRenderbuffer[rt]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[rt]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ht=C.textures;for(let rt=0,yt=ht.length;rt<yt;rt++){let bt=i.get(ht[rt]);bt.__webglTexture&&(s.deleteTexture(bt.__webglTexture),a.memory.textures--),i.remove(ht[rt])}i.remove(C)}let q=0;function $(){q=0}function at(){return q}function Q(C){q=C}function lt(){let C=q;return C>=n.maxTextures&&Xt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+n.maxTextures),q+=1,C}function W(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.mipmapsAutoUpdate),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function J(C,w){let G=i.get(C);if(C.isVideoTexture&&ke(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let ht=C.image;if(ht===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(G,C,w);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+w)}function vt(C,w){let G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){dt(G,C,w);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+w)}function Tt(C,w){let G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){dt(G,C,w);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+w)}function mt(C,w){let G=i.get(C);if(C.version>0&&G.__version!==C.version){Rt(G,C,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+w)}let kt={[Hs]:s.REPEAT,[en]:s.CLAMP_TO_EDGE,[wo]:s.MIRRORED_REPEAT},ye={[Re]:s.NEAREST,[Zo]:s.NEAREST_MIPMAP_NEAREST,[uc]:s.NEAREST_MIPMAP_LINEAR,[mi]:s.LINEAR,[Td]:s.LINEAR_MIPMAP_NEAREST,[ls]:s.LINEAR_MIPMAP_LINEAR},Ht={[Cd]:s.NEVER,[_c]:s.ALWAYS,[Id]:s.LESS,[xc]:s.LEQUAL,[Pd]:s.EQUAL,[vc]:s.GEQUAL,[Ld]:s.GREATER,[Nd]:s.NOTEQUAL};function Jt(C,w){let G=w.magFilter,ht=w.minFilter;if(w.type===_i&&w.format!==sn&&w.format!==dn&&t.has("OES_texture_float_linear")===!1&&((G!==Re||ht!==Re&&ht!==Zo)&&nn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Re,ht=ht!==Re&&ht!==mi&&w.mipmaps.length>0?Zo:Re),s.texParameteri(C,s.TEXTURE_WRAP_S,kt[w.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,kt[w.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,kt[w.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,ye[G]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,ye[ht]),w.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,Ht[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Re||w.minFilter!==uc&&w.minFilter!==ls||w.type===_i&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,n.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function le(C,w){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",I),L(w));let ht=w.source,rt=f.get(ht);rt===void 0&&(rt={},f.set(ht,rt));let yt=W(w);if(yt!==C.__cacheKey){rt[yt]===void 0&&(rt[yt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,G=!0),rt[yt].usedTimes++;let bt=rt[C.__cacheKey];bt!==void 0&&(rt[C.__cacheKey].usedTimes--,bt.usedTimes===0&&z(w)),C.__cacheKey=yt,C.__webglTexture=rt[yt].texture}return G}function K(C,w,G){return Math.floor(Math.floor(C/G)/w)}function nt(C,w,G,ht){let yt=C.updateRanges;if(yt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,G,ht,w.data);else{yt.sort((Lt,N)=>Lt.start-N.start);let bt=0;for(let Lt=1;Lt<yt.length;Lt++){let N=yt[bt],tt=yt[Lt],ct=N.start+N.count,ft=K(tt.start,w.width,4),St=K(N.start,w.width,4);tt.start<=ct+1&&ft===St&&K(tt.start+tt.count-1,w.width,4)===ft?N.count=Math.max(N.count,tt.start+tt.count-N.start):(++bt,yt[bt]=tt)}yt.length=bt+1;let et=e.getParameter(s.UNPACK_ROW_LENGTH),it=e.getParameter(s.UNPACK_SKIP_PIXELS),xt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let Lt=0,N=yt.length;Lt<N;Lt++){let tt=yt[Lt],ct=Math.floor(tt.start/4),ft=Math.ceil(tt.count/4),St=ct%w.width,Et=Math.floor(ct/w.width),Wt=ft,ut=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,St),e.pixelStorei(s.UNPACK_SKIP_ROWS,Et),e.texSubImage2D(s.TEXTURE_2D,0,St,Et,Wt,ut,G,ht,w.data)}C.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,et),e.pixelStorei(s.UNPACK_SKIP_PIXELS,it),e.pixelStorei(s.UNPACK_SKIP_ROWS,xt)}}function dt(C,w,G){let ht=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ht=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ht=s.TEXTURE_3D);let rt=le(C,w),yt=w.source;e.bindTexture(ht,C.__webglTexture,s.TEXTURE0+G);let bt=i.get(yt);if(yt.version!==bt.__version||rt===!0){if(e.activeTexture(s.TEXTURE0+G),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ut=ue.getPrimaries(ue.workingColorSpace),te=w.colorSpace===Sn?null:ue.getPrimaries(w.colorSpace),Ot=w.colorSpace===Sn||ut===te?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let it=v(w.image,!1,n.maxTextureSize);it=Gt(w,it);let xt=r.convert(w.format,w.colorSpace),Lt=r.convert(w.type),N=M(w.internalFormat,xt,Lt,w.normalized,w.colorSpace,w.isVideoTexture);Jt(ht,w);let tt,ct=w.mipmaps,ft=w.isVideoTexture!==!0,St=bt.__version===void 0||rt===!0,Et=yt.dataReady,Wt=b(w,it);if(w.isDepthTexture)N=y(w.format===dn,w.type),St&&(ft?e.texStorage2D(s.TEXTURE_2D,1,N,it.width,it.height):e.texImage2D(s.TEXTURE_2D,0,N,it.width,it.height,0,xt,Lt,null));else if(w.isDataTexture)if(ct.length>0){ft&&St&&e.texStorage2D(s.TEXTURE_2D,Wt,N,ct[0].width,ct[0].height);for(let ut=0,te=ct.length;ut<te;ut++)tt=ct[ut],ft?Et&&e.texSubImage2D(s.TEXTURE_2D,ut,0,0,tt.width,tt.height,xt,Lt,tt.data):e.texImage2D(s.TEXTURE_2D,ut,N,tt.width,tt.height,0,xt,Lt,tt.data);w.generateMipmaps=!1}else ft?(St&&e.texStorage2D(s.TEXTURE_2D,Wt,N,it.width,it.height),Et&&nt(w,it,xt,Lt)):e.texImage2D(s.TEXTURE_2D,0,N,it.width,it.height,0,xt,Lt,it.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ft&&St&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Wt,N,ct[0].width,ct[0].height,it.depth);for(let ut=0,te=ct.length;ut<te;ut++)if(tt=ct[ut],w.format!==Ni)if(xt!==null)if(ft){if(Et)if(w.layerUpdates.size>0){let Ot=Ac(tt.width,tt.height,w.format,w.type);for(let At of w.layerUpdates){let ee=tt.data.subarray(At*Ot/tt.data.BYTES_PER_ELEMENT,(At+1)*Ot/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,At,tt.width,tt.height,1,xt,ee)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,0,tt.width,tt.height,it.depth,xt,tt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ut,N,tt.width,tt.height,it.depth,0,tt.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?Et&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,0,tt.width,tt.height,it.depth,xt,Lt,tt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ut,N,tt.width,tt.height,it.depth,0,xt,Lt,tt.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ft&&St&&e.texStorage2D(s.TEXTURE_2D,Wt,N,ct[0].width,ct[0].height);for(let ut=0,te=ct.length;ut<te;ut++)tt=ct[ut],w.format!==Ni?xt!==null?ft?Et&&e.compressedTexSubImage2D(s.TEXTURE_2D,ut,0,0,tt.width,tt.height,xt,tt.data):e.compressedTexImage2D(s.TEXTURE_2D,ut,N,tt.width,tt.height,0,tt.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?Et&&e.texSubImage2D(s.TEXTURE_2D,ut,0,0,tt.width,tt.height,xt,Lt,tt.data):e.texImage2D(s.TEXTURE_2D,ut,N,tt.width,tt.height,0,xt,Lt,tt.data)}else if(w.isDataArrayTexture)if(ft){if(St&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Wt,N,it.width,it.height,it.depth),Et)if(w.layerUpdates.size>0){let ut=Ac(it.width,it.height,w.format,w.type);for(let te of w.layerUpdates){let Ot=it.data.subarray(te*ut/it.data.BYTES_PER_ELEMENT,(te+1)*ut/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,te,it.width,it.height,1,xt,Lt,Ot)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,xt,Lt,it.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,N,it.width,it.height,it.depth,0,xt,Lt,it.data);else if(w.isData3DTexture)ft?(St&&e.texStorage3D(s.TEXTURE_3D,Wt,N,it.width,it.height,it.depth),Et&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,xt,Lt,it.data)):e.texImage3D(s.TEXTURE_3D,0,N,it.width,it.height,it.depth,0,xt,Lt,it.data);else if(w.isFramebufferTexture){if(St)if(ft)e.texStorage2D(s.TEXTURE_2D,Wt,N,it.width,it.height);else{let ut=it.width,te=it.height;for(let Ot=0;Ot<Wt;Ot++)e.texImage2D(s.TEXTURE_2D,Ot,N,ut,te,0,xt,Lt,null),ut>>=1,te>>=1}}else if(w.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ut=s.canvas;if(ut.getAttribute("content")!=="drawable"&&ut.setAttribute("content","drawable"),it.hasAttribute("drawable")||it.setAttribute("drawable",""),it.parentNode!==ut){ut.appendChild(it),u.add(w),ut.onpaint=ee=>{let ze=ee.changedElements;for(let zi of u)ze.includes(zi.image)&&(zi.needsUpdate=!0)},ut.requestPaint();return}let te;try{te=ut.getElementImageDefaultSize(it)}catch(ee){if(ee.name!=="InvalidStateError")throw ee;ut.requestPaint();return}let Ot=Math.ceil(te.width),At=Math.ceil(te.height);if(Ot===0||At===0)return;(St||C.__width!==Ot||C.__height!==At)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ot,At,0,s.RGBA,s.UNSIGNED_BYTE,null),C.__width=Ot,C.__height=At),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,it,{width:Ot,height:At}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ct.length>0){if(ft&&St){let ut=$t(ct[0]);e.texStorage2D(s.TEXTURE_2D,Wt,N,ut.width,ut.height)}for(let ut=0,te=ct.length;ut<te;ut++)tt=ct[ut],ft?Et&&e.texSubImage2D(s.TEXTURE_2D,ut,0,0,xt,Lt,tt):e.texImage2D(s.TEXTURE_2D,ut,N,xt,Lt,tt);w.generateMipmaps=!1}else if(ft){if(St){let ut=$t(it);e.texStorage2D(s.TEXTURE_2D,Wt,N,ut.width,ut.height)}Et&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,xt,Lt,it)}else e.texImage2D(s.TEXTURE_2D,0,N,xt,Lt,it);S(w)&&w.mipmapsAutoUpdate===!0&&_(ht),bt.__version=yt.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Rt(C,w,G){if(w.image.length!==6)return;let ht=le(C,w),rt=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+G);let yt=i.get(rt);if(rt.version!==yt.__version||ht===!0){e.activeTexture(s.TEXTURE0+G);let bt=ue.getPrimaries(ue.workingColorSpace),et=w.colorSpace===Sn?null:ue.getPrimaries(w.colorSpace),it=w.colorSpace===Sn||bt===et?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let xt=w.isCompressedTexture||w.image[0].isCompressedTexture,Lt=w.image[0]&&w.image[0].isDataTexture,N=[];for(let At=0;At<6;At++)!xt&&!Lt?N[At]=v(w.image[At],!0,n.maxCubemapSize):N[At]=Lt?w.image[At].image:w.image[At],N[At]=Gt(w,N[At]);let tt=N[0],ct=r.convert(w.format,w.colorSpace),ft=r.convert(w.type),St=M(w.internalFormat,ct,ft,w.normalized,w.colorSpace),Et=w.isVideoTexture!==!0,Wt=yt.__version===void 0||ht===!0,ut=rt.dataReady,te=b(w,tt);Jt(s.TEXTURE_CUBE_MAP,w);let Ot;if(w.isDepthTexture){if(St=y(w.format===dn,w.type),Wt)if(Et)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,St,tt.width,tt.height);else for(let At=0;At<6;At++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,St,tt.width,tt.height,0,ct,ft,null)}else if(xt){Et&&Wt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,te,St,tt.width,tt.height);for(let At=0;At<6;At++){Ot=N[At].mipmaps;for(let ee=0;ee<Ot.length;ee++){let ze=Ot[ee];w.format!==Ni?ct!==null?Et?ut&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,ee,0,0,ze.width,ze.height,ct,ze.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,ee,St,ze.width,ze.height,0,ze.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Et?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,ee,0,0,ze.width,ze.height,ct,ft,ze.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,ee,St,ze.width,ze.height,0,ct,ft,ze.data)}}}else{if(Ot=w.mipmaps,Et&&Wt){Ot.length>0&&te++;let At=$t(N[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,te,St,At.width,At.height)}for(let At=0;At<6;At++)if(Lt){Et?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,N[At].width,N[At].height,ct,ft,N[At].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,St,N[At].width,N[At].height,0,ct,ft,N[At].data);for(let ee=0;ee<Ot.length;ee++){let zi=Ot[ee].image[At].image;Et?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,ee+1,0,0,zi.width,zi.height,ct,ft,zi.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,ee+1,St,zi.width,zi.height,0,ct,ft,zi.data)}}else{Et?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,ct,ft,N[At]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,St,ct,ft,N[At]);for(let ee=0;ee<Ot.length;ee++){let ze=Ot[ee];Et?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,ee+1,0,0,ct,ft,ze.image[At]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+At,ee+1,St,ct,ft,ze.image[At])}}}S(w)&&w.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),yt.__version=rt.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function _t(C,w,G,ht,rt,yt){let bt=r.convert(G.format,G.colorSpace),et=r.convert(G.type),it=M(G.internalFormat,bt,et,G.normalized,G.colorSpace),xt=i.get(w),Lt=i.get(G);if(Lt.__renderTarget=w,!xt.__hasExternalTextures){let N=Math.max(1,w.width>>yt),tt=Math.max(1,w.height>>yt);rt===s.TEXTURE_3D||rt===s.TEXTURE_2D_ARRAY?e.texImage3D(rt,yt,it,N,tt,w.depth,0,bt,et,null):e.texImage2D(rt,yt,it,N,tt,0,bt,et,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),gt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ht,rt,Lt.__webglTexture,0,we(w)):(rt===s.TEXTURE_2D||rt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ht,rt,Lt.__webglTexture,yt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Kt(C,w,G){if(s.bindRenderbuffer(s.RENDERBUFFER,C),w.depthBuffer){let ht=w.depthTexture,rt=ht&&ht.isDepthTexture?ht.type:null,yt=y(w.stencilBuffer,rt),bt=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;gt(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,we(w),yt,w.width,w.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,we(w),yt,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,yt,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,bt,s.RENDERBUFFER,C)}else{let ht=w.textures;for(let rt=0;rt<ht.length;rt++){let yt=ht[rt],bt=r.convert(yt.format,yt.colorSpace),et=r.convert(yt.type),it=M(yt.internalFormat,bt,et,yt.normalized,yt.colorSpace);gt(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,we(w),it,w.width,w.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,we(w),it,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,it,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Bt(C,w,G){let ht=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=i.get(w.depthTexture);rt.__renderTarget=w;let yt=ht?w.depthTexture.image[0]:w.depthTexture.image;(!rt.__webglTexture||yt.width!==w.width||yt.height!==w.height)&&(yt.width=w.width,yt.height=w.height,w.depthTexture.needsUpdate=!0),ht?mt(w.depthTexture,0):J(w.depthTexture,0);let bt=rt.__webglTexture,et=we(w),it=ht?s.TEXTURE_CUBE_MAP_POSITIVE_X+G:s.TEXTURE_2D,xt=w.depthTexture.format===dn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===sn)gt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xt,it,bt,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,xt,it,bt,0);else if(w.depthTexture.format===dn)gt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xt,it,bt,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,xt,it,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re(C){let w=i.get(C),G=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let ht=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ht){let rt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ht.removeEventListener("dispose",rt)};ht.addEventListener("dispose",rt),w.__depthDisposeCallback=rt}w.__boundDepthTexture=ht}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if(G)for(let ht=0;ht<6;ht++)Bt(w.__webglFramebuffer[ht],C,ht);else C.texture.mipmaps.length>0?Bt(w.__webglFramebuffer[0],C,0):Bt(w.__webglFramebuffer,C,0);else if(G){w.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[ht]),w.__webglDepthbuffer[ht]===void 0)w.__webglDepthbuffer[ht]=s.createRenderbuffer(),Kt(w.__webglDepthbuffer[ht],C,!1);else{let rt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=w.__webglDepthbuffer[ht];s.bindRenderbuffer(s.RENDERBUFFER,yt),s.framebufferRenderbuffer(s.FRAMEBUFFER,rt,s.RENDERBUFFER,yt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),Kt(w.__webglDepthbuffer,C,!1);else{let rt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,yt),s.framebufferRenderbuffer(s.FRAMEBUFFER,rt,s.RENDERBUFFER,yt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function he(C,w,G){let ht=i.get(C);w!==void 0&&_t(ht.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&re(C)}function fe(C){let w=C.texture,G=i.get(C),ht=i.get(w);C.addEventListener("dispose",D),L(C);let rt=C.textures,yt=C.isWebGLCubeRenderTarget===!0,bt=rt.length>1;if(bt||(ht.__webglTexture===void 0&&(ht.__webglTexture=s.createTexture()),ht.__version=w.version,a.memory.textures++),yt){G.__webglFramebuffer=[];for(let et=0;et<6;et++)if(w.mipmaps.length>0){G.__webglFramebuffer[et]=[];for(let it=0;it<w.mipmaps.length;it++)G.__webglFramebuffer[et][it]=s.createFramebuffer()}else G.__webglFramebuffer[et]=s.createFramebuffer()}else{if(w.mipmaps.length>0){G.__webglFramebuffer=[];for(let et=0;et<w.mipmaps.length;et++)G.__webglFramebuffer[et]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(bt)for(let et=0,it=rt.length;et<it;et++){let xt=i.get(rt[et]);xt.__webglTexture===void 0&&(xt.__webglTexture=s.createTexture(),a.memory.textures++)}if(C.samples>0&&gt(C)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let et=0;et<rt.length;et++){let it=rt[et];G.__webglColorRenderbuffer[et]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[et]);let xt=r.convert(it.format,it.colorSpace),Lt=r.convert(it.type),N=M(it.internalFormat,xt,Lt,it.normalized,it.colorSpace,C.isXRRenderTarget===!0),tt=we(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,tt,N,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+et,s.RENDERBUFFER,G.__webglColorRenderbuffer[et])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),Kt(G.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(yt){e.bindTexture(s.TEXTURE_CUBE_MAP,ht.__webglTexture),Jt(s.TEXTURE_CUBE_MAP,w);for(let et=0;et<6;et++)if(w.mipmaps.length>0)for(let it=0;it<w.mipmaps.length;it++)_t(G.__webglFramebuffer[et][it],C,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+et,it);else _t(G.__webglFramebuffer[et],C,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);S(w)?_(s.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(bt){for(let et=0,it=rt.length;et<it;et++){let xt=rt[et],Lt=i.get(xt),N=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(N=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(N,Lt.__webglTexture),Jt(N,xt),_t(G.__webglFramebuffer,C,xt,s.COLOR_ATTACHMENT0+et,N,0),S(xt)&&_(N)}e.unbindTexture()}else{let et=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(et=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(et,ht.__webglTexture),Jt(et,w),w.mipmaps.length>0)for(let it=0;it<w.mipmaps.length;it++)_t(G.__webglFramebuffer[it],C,w,s.COLOR_ATTACHMENT0,et,it);else _t(G.__webglFramebuffer,C,w,s.COLOR_ATTACHMENT0,et,0);S(w)?_(et):w.mipmaps.length>0&&s.texParameteri(et,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&re(C)}function O(C){let w=C.textures;for(let G=0,ht=w.length;G<ht;G++){let rt=w[G];if(S(rt)&&rt.mipmapsAutoUpdate===!0){let yt=R(C),bt=i.get(rt).__webglTexture;e.bindTexture(yt,bt),_(yt),e.unbindTexture()}}}let Be=[];function ae(C){if(C.samples>0){if(gt(C)===!1){let w=C.textures,G=C.width,ht=C.height,rt=s.COLOR_BUFFER_BIT,yt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,bt=i.get(C),et=w.length>1;if(et)for(let xt=0;xt<w.length;xt++)e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let xt=0;xt<w.length;xt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(rt|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(rt|=s.STENCIL_BUFFER_BIT)),et){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,bt.__webglColorRenderbuffer[xt]);let Lt=i.get(w[xt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Lt,0)}s.blitFramebuffer(0,0,G,ht,0,0,G,ht,rt,s.NEAREST),l===!0&&(Be.length=0,Be.push(s.COLOR_ATTACHMENT0+xt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Be.push(yt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Be))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),et)for(let xt=0;xt<w.length;xt++){e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,bt.__webglColorRenderbuffer[xt]);let Lt=i.get(w[xt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,Lt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let w=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function we(C){return Math.min(n.maxSamples,C.samples)}function gt(C){let w=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ke(C){let w=a.render.frame;c.get(C)!==w&&(c.set(C,w),C.update())}function Gt(C,w){let G=C.colorSpace,ht=C.format,rt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==Ur&&G!==Sn&&(ue.getTransfer(G)===xe?(ht!==Ni||rt!==wi)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Vt("WebGLTextures: Unsupported texture color space:",G)),w}function $t(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=lt,this.resetTextureUnits=$,this.getTextureUnits=at,this.setTextureUnits=Q,this.setTexture2D=J,this.setTexture2DArray=vt,this.setTexture3D=Tt,this.setTextureCube=mt,this.rebindTextures=he,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=gt,this.dispose=H}function mv(s,t){function e(i,n=Sn){let r,a=ue.getTransfer(n);if(i===wi)return s.UNSIGNED_BYTE;if(i===Ko)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Qo)return s.UNSIGNED_SHORT_5_5_5_1;if(i===pc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===mc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===dc)return s.BYTE;if(i===fc)return s.SHORT;if(i===cr)return s.UNSIGNED_SHORT;if(i===Jo)return s.INT;if(i===Pi)return s.UNSIGNED_INT;if(i===_i)return s.FLOAT;if(i===Li)return s.HALF_FLOAT;if(i===gc)return s.ALPHA;if(i===yc)return s.RGB;if(i===Ni)return s.RGBA;if(i===sn)return s.DEPTH_COMPONENT;if(i===dn)return s.DEPTH_STENCIL;if(i===tl)return s.RED;if(i===el)return s.RED_INTEGER;if(i===zn)return s.RG;if(i===il)return s.RG_INTEGER;if(i===nl)return s.RGBA_INTEGER;if(i===ma||i===ga||i===ya||i===xa)if(a===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===sl||i===rl||i===al||i===ol)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ol)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ll||i===hl||i===cl||i===ul||i===dl||i===va||i===fl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ll||i===hl)return a===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===cl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ul)return r.COMPRESSED_R11_EAC;if(i===dl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===va)return r.COMPRESSED_RG11_EAC;if(i===fl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===pl||i===ml||i===gl||i===yl||i===xl||i===vl||i===_l||i===bl||i===wl||i===Ml||i===Sl||i===Tl||i===El||i===Al)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===pl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ml)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===gl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===yl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_l)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===bl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ml)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Sl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Tl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===El)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Al)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Rl||i===Cl||i===Il)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Rl)return a===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Pl||i===Ll||i===_a||i===Nl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Pl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ll)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===_a)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===hs?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}function vv(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Sc(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,v,S,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),c(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,S):g.isSpriteMaterial?h(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===ti&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===ti&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),S=v.envMap,_=v.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(xv.makeRotationFromEuler(_)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Af),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=S*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ti&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function _v(s,t,e,i){let n={},r={};function a(v,S){let _=S.program;i.uniformBlockBinding(v,_,n[v.id])}function o(v,S){let _=n[v.id];_===void 0&&(p(v),_=l(v),n[v.id]=_,v.addEventListener("dispose",m));let R=S.program;i.updateUBOMapping(v,R);let M=t.render.frame;r[v.id]!==M&&(h(v),r[v.id]=M)}function l(v){let S=s.createBuffer(),_=v.__size,R=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,_,R),s.bindBuffer(s.UNIFORM_BUFFER,null),S}function h(v){let S=n[v.id],_=v.uniforms,R=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let M=0,y=_.length;M<y;M++){let b=_[M];if(Array.isArray(b))for(let L=0,A=b.length;L<A;L++)c(b[L],M,L,R);else c(b,M,0,R)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function c(v,S,_,R){if(d(v,S,_,R)===!0){let M=v.__offset,y=v.value;if(Array.isArray(y)){let b=0;for(let L=0;L<y.length;L++){let A=y[L],I=x(A,!0);u(A,v.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,M,v.__data)}}function u(v,S,_){typeof v=="number"||typeof v=="boolean"?S[_]=v:v.isMatrix3?(S[_]=v.elements[0],S[_+1]=v.elements[1],S[_+2]=v.elements[2],S[_+3]=0,S[_+4]=v.elements[3],S[_+5]=v.elements[4],S[_+6]=v.elements[5],S[_+7]=0,S[_+8]=v.elements[6],S[_+9]=v.elements[7],S[_+10]=v.elements[8],S[_+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-_),_):v.toArray(S,_)}function d(v,S,_,R){let M=v.value,y=S+"_"+_;if(Array.isArray(M)){R[y]===void 0&&(R[y]=[]);let b=R[y],L=!1;for(let A=0;A<M.length;A++)f(M[A],b,A)===!0&&(L=!0);return L}return f(M,R,y)}function f(v,S,_){if(S[_]===void 0)return typeof v=="number"||typeof v=="boolean"?S[_]=v:ArrayBuffer.isView(v)?S[_]=v.slice():S[_]=v.clone(),!0;{let R=S[_];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return S[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function p(v){let S=v.uniforms,_=0,R=16;for(let y=0,b=S.length;y<b;y++){let L=Array.isArray(S[y])?S[y]:[S[y]];for(let A=0,I=L.length;A<I;A++){let D=L[A],P=Array.isArray(D.value)?D.value:[D.value],U=Array.isArray(S[y])||Array.isArray(D.value),H=_;for(let z=0,j=P.length;z<j;z++){let q=P[z],$=x(q,U),at=_%R,Q=at%$.boundary,lt=at+Q;_+=Q,lt!==0&&R-lt<$.storage&&(_+=R-lt),z===0&&(H=_),_+=$.storage}let B=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new B((_-H)/Float32Array.BYTES_PER_ELEMENT),D.__offset=H}}let M=_%R;return M>0&&(_+=R-M),v.__size=_,v.__cache={},this}function x(v,S){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(v){let S=v.target;S.removeEventListener("dispose",m),s.deleteBuffer(n[S.id]),delete n[S.id],delete r[S.id]}function g(){for(let v in n)s.deleteBuffer(n[v]);n={},r={}}return{bind:a,update:o,dispose:g}}function wv(){return fn===null&&(fn=new es(bv,16,16,zn,Li),fn.name="DFG_LUT",fn.minFilter=mi,fn.magFilter=mi,fn.wrapS=en,fn.wrapT=en,fn.generateMipmaps=!1,fn.needsUpdate=!0),fn}var Um,Fm,Om,Bm,zm,Hm,Gm,Vm,Wm,Xm,qm,Ym,$m,jm,Zm,Jm,Km,Qm,t0,e0,i0,n0,s0,r0,a0,o0,l0,h0,c0,u0,d0,f0,p0,m0,g0,y0,x0,v0,_0,b0,w0,M0,S0,T0,E0,A0,R0,C0,I0,P0,L0,N0,D0,k0,U0,F0,O0,B0,z0,H0,G0,V0,W0,X0,q0,Y0,$0,j0,Z0,J0,K0,Q0,tg,eg,ig,ng,sg,rg,ag,og,lg,hg,cg,ug,dg,fg,pg,mg,gg,yg,xg,vg,_g,bg,wg,Mg,Sg,Tg,Eg,Ag,Rg,Cg,Ig,Pg,Lg,Ng,Dg,kg,Ug,Fg,Og,Bg,zg,Hg,Gg,Vg,Wg,Xg,qg,Yg,$g,jg,Zg,Jg,Kg,Qg,ty,ey,iy,ny,sy,ry,ay,oy,ly,hy,cy,uy,dy,fy,py,ie,Sa,Ol,my,Jd,gy,Pc,Ct,pn,Ul,xy,xf,Kd,Sy,Ty,vf,_f,Ey,Ay,Ry,zl,By,bf,wf,Mf,Sf,Tf,Ef,Qd,tf,ef,nf,sf,Lc,Nc,Dc,Cc,ur,Rx,Cx,of,Nx,Fl,Bx,Hx,Vx,Xx,Yx,Zx,Uc,Fc,sv,lv,hv,cv,uv,gf,wa,Ic,gv,yv,Oc,Bc,xv,Af,bv,fn,Hl,Tn=He(()=>{Rc();Rc();Um=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fm=`#ifdef USE_ALPHAHASH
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
#endif`,Om=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gm=`#ifdef USE_AOMAP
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
#endif`,Vm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wm=`#ifdef USE_BATCHING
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
#endif`,Xm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ym=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$m=`float G_BlinnPhong_Implicit( ) {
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
#endif`,Zm=`#ifdef USE_BUMPMAP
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
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,e0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,i0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,n0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,s0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,r0=`#define PI 3.141592653589793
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
} // validated`,a0=`vec3 transformedNormal = objectNormal;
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
#endif`,o0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,l0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,h0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,c0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,u0="gl_FragColor = linearToOutputTexel( gl_FragColor );",d0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,f0=`#ifdef USE_ENVMAP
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
#endif`,p0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,y0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,v0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,b0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,w0=`#ifdef USE_GRADIENTMAP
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
}`,M0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,S0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,E0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,A0=`#ifdef USE_ANISOTROPY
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
#endif`,R0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,C0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,I0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,L0=`PhysicalMaterial material;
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
#endif`,N0=`uniform sampler2D dfgLUT;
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
}`,D0=`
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
#endif`,k0=`#if defined( RE_IndirectDiffuse )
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
#endif`,U0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,F0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,O0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,G0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,V0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,W0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,X0=`#if defined( USE_POINTS_UV )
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
#endif`,q0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Y0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,j0=`#if defined( USE_MORPHCOLORS )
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
#endif`,Z0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J0=`#ifdef USE_MORPHTARGETS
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
#endif`,K0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ng=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,sg=`#ifdef USE_NORMALMAP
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
#endif`,rg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ag=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,og=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ug=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_g=`float getShadowMask() {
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
}`,bg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wg=`#ifdef USE_SKINNING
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
#endif`,Mg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sg=`#ifdef USE_SKINNING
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
#endif`,Tg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Eg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ag=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cg=`#ifdef USE_TRANSMISSION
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
#endif`,Ig=`#ifdef USE_TRANSMISSION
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,kg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ug=`uniform sampler2D t2D;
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
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Og=`uniform float backgroundBlurriness;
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
}`,Bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hg=`#include <common>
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
}`,Gg=`#if DEPTH_PACKING == 3200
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
}`,Vg=`#define DISTANCE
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
}`,Wg=`#define DISTANCE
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
}`,Xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yg=`uniform float scale;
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
}`,$g=`uniform vec3 diffuse;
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
}`,jg=`#include <common>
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
}`,Zg=`uniform vec3 diffuse;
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
}`,Jg=`#define LAMBERT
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
}`,Kg=`#define LAMBERT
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
}`,Qg=`#define MATCAP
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
}`,ty=`#define MATCAP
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
}`,ey=`#define NORMAL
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
}`,iy=`#define NORMAL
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
}`,ny=`#define PHONG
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
}`,sy=`#define PHONG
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
}`,ry=`#define STANDARD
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
}`,ay=`#define STANDARD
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
}`,oy=`#define TOON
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
}`,ly=`#define TOON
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
}`,hy=`uniform float size;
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
}`,cy=`uniform vec3 diffuse;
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
}`,uy=`#include <common>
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
}`,dy=`uniform vec3 color;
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
}`,fy=`uniform float rotation;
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
}`,py=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:Um,alphahash_pars_fragment:Fm,alphamap_fragment:Om,alphamap_pars_fragment:Bm,alphatest_fragment:zm,alphatest_pars_fragment:Hm,aomap_fragment:Gm,aomap_pars_fragment:Vm,batching_pars_vertex:Wm,batching_vertex:Xm,begin_vertex:qm,beginnormal_vertex:Ym,bsdfs:$m,iridescence_fragment:jm,bumpmap_pars_fragment:Zm,clipping_planes_fragment:Jm,clipping_planes_pars_fragment:Km,clipping_planes_pars_vertex:Qm,clipping_planes_vertex:t0,color_fragment:e0,color_pars_fragment:i0,color_pars_vertex:n0,color_vertex:s0,common:r0,defaultnormal_vertex:a0,displacementmap_pars_vertex:o0,displacementmap_vertex:l0,emissivemap_fragment:h0,emissivemap_pars_fragment:c0,colorspace_fragment:u0,colorspace_pars_fragment:d0,envmap_fragment:f0,envmap_common_pars_fragment:p0,envmap_pars_fragment:m0,envmap_pars_vertex:g0,envmap_physical_pars_fragment:A0,envmap_vertex:y0,fog_vertex:x0,fog_pars_vertex:v0,fog_fragment:_0,fog_pars_fragment:b0,gradientmap_pars_fragment:w0,lightmap_pars_fragment:M0,lights_lambert_fragment:S0,lights_lambert_pars_fragment:T0,lights_pars_begin:E0,lights_toon_fragment:R0,lights_toon_pars_fragment:C0,lights_phong_fragment:I0,lights_phong_pars_fragment:P0,lights_physical_fragment:L0,lights_physical_pars_fragment:N0,lights_fragment_begin:D0,lights_fragment_maps:k0,lights_fragment_end:U0,lightprobes_pars_fragment:F0,logdepthbuf_fragment:O0,logdepthbuf_pars_fragment:B0,logdepthbuf_pars_vertex:z0,logdepthbuf_vertex:H0,map_fragment:G0,map_pars_fragment:V0,map_particle_fragment:W0,map_particle_pars_fragment:X0,metalnessmap_fragment:q0,metalnessmap_pars_fragment:Y0,morphinstance_vertex:$0,morphcolor_vertex:j0,morphnormal_vertex:Z0,morphtarget_pars_vertex:J0,morphtarget_vertex:K0,normal_fragment_begin:Q0,normal_fragment_maps:tg,normal_pars_fragment:eg,normal_pars_vertex:ig,normal_vertex:ng,normalmap_pars_fragment:sg,clearcoat_normal_fragment_begin:rg,clearcoat_normal_fragment_maps:ag,clearcoat_pars_fragment:og,iridescence_pars_fragment:lg,opaque_fragment:hg,packing:cg,premultiplied_alpha_fragment:ug,project_vertex:dg,dithering_fragment:fg,dithering_pars_fragment:pg,roughnessmap_fragment:mg,roughnessmap_pars_fragment:gg,shadowmap_pars_fragment:yg,shadowmap_pars_vertex:xg,shadowmap_vertex:vg,shadowmask_pars_fragment:_g,skinbase_vertex:bg,skinning_pars_vertex:wg,skinning_vertex:Mg,skinnormal_vertex:Sg,specularmap_fragment:Tg,specularmap_pars_fragment:Eg,tonemapping_fragment:Ag,tonemapping_pars_fragment:Rg,transmission_fragment:Cg,transmission_pars_fragment:Ig,uv_pars_fragment:Pg,uv_pars_vertex:Lg,uv_vertex:Ng,worldpos_vertex:Dg,background_vert:kg,background_frag:Ug,backgroundCube_vert:Fg,backgroundCube_frag:Og,cube_vert:Bg,cube_frag:zg,depth_vert:Hg,depth_frag:Gg,distance_vert:Vg,distance_frag:Wg,equirect_vert:Xg,equirect_frag:qg,linedashed_vert:Yg,linedashed_frag:$g,meshbasic_vert:jg,meshbasic_frag:Zg,meshlambert_vert:Jg,meshlambert_frag:Kg,meshmatcap_vert:Qg,meshmatcap_frag:ty,meshnormal_vert:ey,meshnormal_frag:iy,meshphong_vert:ny,meshphong_frag:sy,meshphysical_vert:ry,meshphysical_frag:ay,meshtoon_vert:oy,meshtoon_frag:ly,points_vert:hy,points_frag:cy,shadow_vert:uy,shadow_frag:dy,sprite_vert:fy,sprite_frag:py},Sa=class extends oi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Xr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new li(5,5,5),r=new vi({name:"CubemapFromEquirect",uniforms:cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ti,blending:as});r.uniforms.tEquirect.value=e;let a=new Yt(n,r),o=e.minFilter;return e.minFilter===ls&&(e.minFilter=mi),new or(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},Ol=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new or(1,10,null),this._boxMesh=new Yt(new li(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Mn||t.mapping===Bn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=jd(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};my=256,Jd=256,gy=512,Pc=class{constructor(t){this._cubeMapGenerator=new Ol(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(Dl(6/r),16),my),o=Math.min(2*a,Jd),l=2/o,h=2/a,c=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Bl(a,!1,!1),i.texture.minFilter=mi);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=yy());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(c*c),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===Mn||t.mapping===Bn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Dl(n),Jd),gy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Bl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};Ct={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},pn={basic:{uniforms:hi([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:hi([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Ft(0)},envMapIntensity:{value:1}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:hi([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:hi([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:hi([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new Ft(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:hi([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:hi([Ct.points,Ct.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:hi([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:hi([Ct.common,Ct.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:hi([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:hi([Ct.sprite,Ct.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distance:{uniforms:hi([Ct.common,Ct.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distance_vert,fragmentShader:ie.distance_frag},shadow:{uniforms:hi([Ct.lights,Ct.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};pn.physical={uniforms:hi([pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};Ul={r:0,b:0,g:0},xy=new ge,xf=new Zt;xf.set(-1,0,0,0,1,0,0,0,1);Kd=256,Sy=3,Ty=20,vf=256,_f=16,Ey=3,Ay=new k,Ry=new Ft,zl=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ol(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=Ay}=r,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Ry));let m=new or(i,n,c);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Kd,Dl(t))}_fromTexture(t,e){t.mapping===Mn||t.mapping===Bn?this._setSize(t.image.length===0?Kd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Bl(t,!1,!1),i=Math.log2(t)-Sy;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Bl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Cy(),this._integrationMaterial=Iy());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/_f);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-Ey)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(vf*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Py());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};By={[nc]:"LINEAR_TONE_MAPPING",[sc]:"REINHARD_TONE_MAPPING",[rc]:"CINEON_TONE_MAPPING",[ac]:"ACES_FILMIC_TONE_MAPPING",[lc]:"AGX_TONE_MAPPING",[hc]:"NEUTRAL_TONE_MAPPING",[oc]:"CUSTOM_TONE_MAPPING"};bf=new gi,wf=new Yi(1,1),Mf=new qr(1),Sf=new zr,Tf=new Ao,Ef=new Xr,Qd=[],tf=[],ef=new Float32Array(16),nf=new Float32Array(9),sf=new Float32Array(4);Lc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ax(e.type)}},Nc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ex(e.type)}},Dc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},Cc=/(\w+)(\])?(\[|\.)?/g;ur=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Ax(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};Rx=37297,Cx=0;of=new Zt;Nx={[nc]:"Linear",[sc]:"Reinhard",[rc]:"Cineon",[ac]:"ACESFilmic",[lc]:"AgX",[hc]:"Neutral",[oc]:"Custom"};Fl=new k;Bx=/^[ \t]*#include +<([\w\d./]+)>/gm;Hx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Vx={[rs]:"SHADOWMAP_TYPE_PCF",[lr]:"SHADOWMAP_TYPE_VSM"};Xx={[Bn]:"ENVMAP_MODE_REFRACTION"};Yx={[ic]:"ENVMAP_BLENDING_MULTIPLY",[Md]:"ENVMAP_BLENDING_MIX",[Sd]:"ENVMAP_BLENDING_ADD"};Zx=0,Uc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Fc(t),e.set(t,i)),i}},Fc=class{constructor(t){this.id=Zx++,this.code=t,this.usedTimes=0}};sv=0;lv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hv=`uniform sampler2D shadow_pass;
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
}`,cv=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],uv=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],gf=new ge,wa=new k,Ic=new k;gv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yv=`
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

}`,Oc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Yr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new vi({vertexShader:gv,fragmentShader:yv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Yt(new ve(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bc=class extends rn{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new Oc,g={},v=e.getContextAttributes(),S=null,_=null,R=[],M=[],y=new ot,b=null,L=null,A=new pi;A.viewport=new Se;let I=new pi;I.viewport=new Se;let D=[A,I],P=new jo,U=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let J=R[W];return J===void 0&&(J=new Xs,R[W]=J),J.getTargetRaySpace()},this.getControllerGrip=function(W){let J=R[W];return J===void 0&&(J=new Xs,R[W]=J),J.getGripSpace()},this.getHand=function(W){let J=R[W];return J===void 0&&(J=new Xs,R[W]=J),J.getHandSpace()};function B(W){let J=M.indexOf(W.inputSource);if(J===-1)return;let vt=R[J];vt!==void 0&&(vt.update(W.inputSource,W.frame,h||a),vt.dispatchEvent({type:W.type,data:W.inputSource}))}function z(){n.removeEventListener("select",B),n.removeEventListener("selectstart",B),n.removeEventListener("selectend",B),n.removeEventListener("squeeze",B),n.removeEventListener("squeezestart",B),n.removeEventListener("squeezeend",B),n.removeEventListener("end",z),n.removeEventListener("inputsourceschange",j);for(let W=0;W<R.length;W++){let J=M[W];J!==null&&(M[W]=null,R[W].disconnect(J))}U=null,H=null,m.reset();for(let W in g)delete g[W];if(t.setRenderTarget(S),f=null,d=null,u=null,n=null,_=null,lt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(y.width,y.height,!1),L!==null){let W=L.camera;W.fov=L.fov,W.zoom=L.zoom,W.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,i.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(W){h=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(W){if(n=W,n!==null){if(S=t.getRenderTarget(),n.addEventListener("select",B),n.addEventListener("selectstart",B),n.addEventListener("selectend",B),n.addEventListener("squeeze",B),n.addEventListener("squeezestart",B),n.addEventListener("squeezeend",B),n.addEventListener("end",z),n.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Tt=null,mt=null;v.depth&&(mt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=v.stencil?dn:sn,Tt=v.stencil?hs:Pi);let kt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(kt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new oi(d.textureWidth,d.textureHeight,{format:Ni,type:wi,depthTexture:new Yi(d.textureWidth,d.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let vt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,vt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new oi(f.framebufferWidth,f.framebufferHeight,{format:Ni,type:wi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await n.requestReferenceSpace(o),lt.setContext(n),lt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(W){for(let J=0;J<W.removed.length;J++){let vt=W.removed[J],Tt=M.indexOf(vt);Tt>=0&&(M[Tt]=null,R[Tt].disconnect(vt))}for(let J=0;J<W.added.length;J++){let vt=W.added[J],Tt=M.indexOf(vt);if(Tt===-1){for(let kt=0;kt<R.length;kt++)if(kt>=M.length){M.push(vt),Tt=kt;break}else if(M[kt]===null){M[kt]=vt,Tt=kt;break}if(Tt===-1)break}let mt=R[Tt];mt&&mt.connect(vt)}}function q(W,J){J===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(J.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(n===null)return;let J=W.near,vt=W.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(vt=m.depthFar)),P.near=I.near=A.near=J,P.far=I.far=A.far=vt,(U!==P.near||H!==P.far)&&(n.updateRenderState({depthNear:P.near,depthFar:P.far}),U=P.near,H=P.far),P.layers.mask=W.layers.mask|6,A.layers.mask=P.layers.mask&-5,I.layers.mask=P.layers.mask&-3;let Tt=W.parent,mt=P.cameras;q(P,Tt);for(let kt=0;kt<mt.length;kt++)q(mt[kt],Tt);P.projectionMatrix.copy(A.projectionMatrix),P.projectionMatrixInverse.copy(A.projectionMatrixInverse),L===null&&W.isPerspectiveCamera&&(L={camera:W,fov:W.fov,zoom:W.zoom}),$(W,P,Tt)};function $(W,J,vt){vt===null?W.matrix.copy(J.matrixWorld):(W.matrix.copy(vt.matrixWorld),W.matrix.invert(),W.matrix.multiply(J.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(J.projectionMatrix),W.projectionMatrixInverse.copy(J.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=So*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(W){return g[W]};let at=null;function Q(W,J){if(c=J.getViewerPose(h||a),p=J,c!==null){let vt=c.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let Tt=!1;vt.length!==P.cameras.length&&(P.cameras.length=0,Tt=!0);for(let Ht=0;Ht<vt.length;Ht++){let Jt=vt[Ht],le=null;if(f!==null)le=f.getViewport(Jt);else{let nt=u.getViewSubImage(d,Jt);le=nt.viewport,Ht===0&&(t.setRenderTargetTextures(_,nt.colorTexture,nt.depthStencilTexture),t.setRenderTarget(_))}let K=D[Ht];K===void 0&&(K=new pi,K.layers.enable(Ht),K.viewport=new Se,D[Ht]=K),K.matrix.fromArray(Jt.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Jt.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(le.x,le.y,le.width,le.height),Ht===0&&(P.matrix.copy(K.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Tt===!0&&P.cameras.push(K)}let mt=n.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let Ht=u.getDepthInformation(vt[0]);Ht&&Ht.isValid&&Ht.texture&&m.init(Ht,n.renderState)}if(mt&&mt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let Ht=0;Ht<vt.length;Ht++){let Jt=vt[Ht].camera;if(Jt){let le=g[Jt];le||(le=new Yr,g[Jt]=le);let K=u.getCameraImage(Jt);le.sourceTexture=K}}}}for(let vt=0;vt<R.length;vt++){let Tt=M[vt],mt=R[vt];Tt!==null&&mt!==void 0&&mt.update(Tt,J,h||a)}at&&at(W,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),p=null}let lt=new yf;lt.setAnimationLoop(Q),this.setAnimationLoop=function(W){at=W},this.dispose=function(){}}},xv=new ge,Af=new Zt;Af.set(-1,0,0,0,1,0,0,0,1);bv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fn=null;Hl=class{constructor(t={}){let{canvas:e=Dd(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=wi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=f,m=new Set([nl,il,el]),g=new Set([wi,Pi,cr,hs,Ko,Qo]),v=new Uint32Array(4),S=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,M=null,y=[],b=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,D=null,P=null,U=null,H=null;this._outputColorSpace=Qe;let B=0,z=0,j=null,q=-1,$=null,at=new Se,Q=new Se,lt=null,W=new Ft(0),J=0,vt=e.width,Tt=e.height,mt=1,kt=null,ye=null,Ht=new Se(0,0,vt,Tt),Jt=new Se(0,0,vt,Tt),le=!1,K=new Dn,nt=new Co,dt=!1,Rt=!1,_t=new ge,Kt=new k,Bt=new Se,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function fe(){return j===null?mt:1}let O=i;function Be(T,F){return e.getContext(T,F)}let ae,we,gt,ke,Gt,$t,C,w,G,ht,rt,yt,bt,et,it,xt,Lt,N,tt,ct,ft,St,Et;try{let T={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",At,!1),O===null){let F="webgl2";if(O=Be(F,T),O===null)throw Be(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wt()}catch(T){throw e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",At,!1),Vt("WebGLRenderer: "+T.message),T}function Wt(){ae=new Ny(O),ae.init(),ft=new mv(O,ae),we=new wy(O,ae,t,ft),gt=new fv(O,ae),we.reversedDepthBuffer&&d&&gt.buffers.depth.setReversed(!0),P=O.createFramebuffer(),U=O.createFramebuffer(),H=O.createFramebuffer(),ke=new Uy(O),Gt=new Qx,$t=new pv(O,ae,gt,Gt,we,ft,ke),C=new Ly(A),w=new km(O),St=new _y(O,w),G=new Dy(O,w,ke,St),ht=new Oy(O,G,w,St,ke),N=new Fy(O,we,$t),it=new My(Gt),rt=new Kx(A,C,ae,we,St,it),yt=new vv(A,Gt),bt=new ev,et=new ov(ae),Lt=new vy(A,C,gt,ht,p,l),xt=new dv(A,ht,we),Et=new _v(O,ke,we,gt),tt=new by(O,ae,ke),ct=new ky(O,ae,ke),ke.programs=rt.programs,A.capabilities=we,A.extensions=ae,A.properties=Gt,A.renderLists=bt,A.shadowMap=xt,A.state=gt,A.info=ke}x!==wi&&(L=new zy(x,e.width,e.height,o,n,r));let ut=new Bc(A,O);this.xr=ut,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let T=ae.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ae.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(T){T===void 0||T===mt||(mt=T,this.setSize(vt,Tt,!1))},this.getSize=function(T){return T.set(vt,Tt)},this.setSize=function(T,F,Y=!0){if(ut.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=T,Tt=F,e.width=Math.floor(T*mt),e.height=Math.floor(F*mt),Y===!0&&(e.style.width=T+"px",e.style.height=F+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(vt*mt,Tt*mt).floor()},this.setDrawingBufferSize=function(T,F,Y){vt=T,Tt=F,mt=Y,e.width=Math.floor(T*Y),e.height=Math.floor(F*Y),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,T,F)},this.setEffects=function(T){if(x===wi){Vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let F=0;F<T.length;F++)if(T[F].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(at)},this.getViewport=function(T){return T.copy(Ht)},this.setViewport=function(T,F,Y,V){T.isVector4?Ht.set(T.x,T.y,T.z,T.w):Ht.set(T,F,Y,V),gt.viewport(at.copy(Ht).multiplyScalar(fe()).round())},this.getScissor=function(T){return T.copy(Jt)},this.setScissor=function(T,F,Y,V){T.isVector4?Jt.set(T.x,T.y,T.z,T.w):Jt.set(T,F,Y,V),gt.scissor(Q.copy(Jt).multiplyScalar(fe()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(T){gt.setScissorTest(le=T)},this.setOpaqueSort=function(T){kt=T},this.setTransparentSort=function(T){ye=T},this.getClearColor=function(T){return T.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,Y=!0){let V=0;if(T){let X=!1;if(j!==null){let wt=j.texture.format;X=m.has(wt)}if(X){let wt=j.texture.type,Nt=g.has(wt),Mt=Lt.getClearColor(),It=Lt.getClearAlpha(),zt=Mt.r,qt=Mt.g,ce=Mt.b;Nt?(v[0]=zt,v[1]=qt,v[2]=ce,v[3]=It,O.clearBufferuiv(O.COLOR,0,v)):(S[0]=zt,S[1]=qt,S[2]=ce,S[3]=It,O.clearBufferiv(O.COLOR,0,S))}else V|=O.COLOR_BUFFER_BIT}F&&(V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),D=T},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",At,!1),L!==null&&L.dispose(),Lt.dispose(),bt.dispose(),et.dispose(),$t.dispose(),Gt.dispose(),C.dispose(),ht.dispose(),G.dispose(),St.dispose(),Et.dispose(),rt.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",hu),ut.removeEventListener("sessionend",cu),qn.stop()};function te(T){T.preventDefault(),Br("WebGLRenderer: Context Lost."),I=!0}function Ot(){Br("WebGLRenderer: Context Restored."),I=!1;let T=ke.autoReset,F=xt.enabled,Y=xt.autoUpdate,V=xt.needsUpdate,X=xt.type;Wt(),ke.autoReset=T,xt.enabled=F,xt.autoUpdate=Y,xt.needsUpdate=V,xt.type=X}function At(T){Vt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ee(T){let F=T.target;F.removeEventListener("dispose",ee),ze(F)}function ze(T){zi(T),Gt.remove(T)}function zi(T){let F=Gt.get(T).programs;F!==void 0&&(F.forEach(function(Y){rt.releaseProgram(Y)}),(T.isShaderMaterial||T.isNodeMaterial)&&rt.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,Y,V,X,wt){F===null&&(F=re);let Nt=X.isMesh&&X.matrixWorld.determinantAffine()<0,Mt=gp(T,F,Y,V,X);gt.setMaterial(V,Nt);let It=Y.index,zt=1;if(V.wireframe===!0){if(It=G.getWireframeAttribute(Y),It===void 0)return;zt=2}let qt=Y.drawRange,ce=Y.attributes.position,Ut=qt.start*zt,oe=(qt.start+qt.count)*zt;wt!==null&&(Ut=Math.max(Ut,wt.start*zt),oe=Math.min(oe,(wt.start+wt.count)*zt)),It!==null?(Ut=Math.max(Ut,0),oe=Math.min(oe,It.count)):ce!=null&&(Ut=Math.max(Ut,0),oe=Math.min(oe,ce.count));let Ue=oe-Ut;if(Ue<0||Ue===1/0)return;St.setup(X,V,Mt,Y,It);let Ae,Me=tt;if(It!==null&&(Ae=w.get(It),Me=ct,Me.setIndex(Ae)),X.isMesh)V.wireframe===!0?(gt.setLineWidth(V.wireframeLinewidth*fe()),Me.setMode(O.LINES)):Me.setMode(O.TRIANGLES);else if(X.isLine){let ni=V.linewidth;ni===void 0&&(ni=1),gt.setLineWidth(ni*fe()),X.isLineSegments?Me.setMode(O.LINES):X.isLineLoop?Me.setMode(O.LINE_LOOP):Me.setMode(O.LINE_STRIP)}else X.isPoints?Me.setMode(O.POINTS):X.isSprite&&Me.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(ae.get("WEBGL_multi_draw"))Me.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let ni=X._multiDrawStarts,Dt=X._multiDrawCounts,di=X._multiDrawCount,me=It?w.get(It).bytesPerElement:1,Yn=Gt.get(V).currentProgram.getUniforms();for(let si=0;si<di;si++)Yn.setValue(O,"_gl_DrawID",si),Me.render(ni[si]/me,Dt[si])}else if(X.isInstancedMesh)Me.renderInstances(Ut,Ue,X.count);else if(Y.isInstancedBufferGeometry){let ni=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Dt=Math.min(Y.instanceCount,ni);Me.renderInstances(Ut,Ue,Dt)}else Me.render(Ut,Ue)};function lu(T,F,Y,V){D!==null&&T.isNodeMaterial&&D.setObject(V,T),dt===!0&&it.setState(T,Y,!1),T.transparent===!0&&T.side===_e&&T.forceSinglePass===!1?(T.side=ti,T.needsUpdate=!0,wr(T,F,V),T.side=cn,T.needsUpdate=!0,wr(T,F,V),T.side=_e):wr(T,F,V)}this.compile=function(T,F,Y=null){Y===null&&(Y=T),D!==null&&D.renderStart(T,F,Y),M=et.get(Y),M.init(F),b.push(M),Y.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),T!==Y&&T.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(M.pushLight(X),X.castShadow&&M.pushShadow(X))}),M.setupLights(),D!==null&&D.updateLights(M.state.lightsArray),Rt=this.localClippingEnabled,dt=it.init(this.clippingPlanes,Rt),dt===!0&&it.setGlobalState(this.clippingPlanes,F),D!==null&&xt.render(M.state.shadowsArray,Y,F);let V=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let wt=X.material;if(wt)if(Array.isArray(wt))for(let Nt=0;Nt<wt.length;Nt++){let Mt=wt[Nt];lu(Mt,Y,F,X),V.add(Mt)}else lu(wt,Y,F,X),V.add(wt)}),M=b.pop(),D!==null&&D.renderEnd(),V},this.compileAsync=function(T,F,Y=null){let V=this.compile(T,F,Y);return new Promise(X=>{function wt(){if(V.forEach(function(Nt){let It=Gt.get(Nt).currentProgram;(It===void 0||It.isReady())&&V.delete(Nt)}),V.size===0){X(T);return}setTimeout(wt,10)}ae.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let ch=null;function pp(T){ch&&ch(T)}function hu(){qn.stop()}function cu(){qn.start()}let qn=new yf;qn.setAnimationLoop(pp),typeof self<"u"&&qn.setContext(self),this.setAnimationLoop=function(T){ch=T,ut.setAnimationLoop(T),T===null?qn.stop():qn.start()},ut.addEventListener("sessionstart",hu),ut.addEventListener("sessionend",cu),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){Vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;D!==null&&D.renderStart(T,F);let Y=ut.enabled===!0&&ut.isPresenting===!0,V=L!==null&&(j===null||Y)&&L.begin(A,j);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(F),F=ut.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,F,j),M=et.get(T,b.length),M.init(F),M.state.textureUnits=$t.getTextureUnits(),b.push(M),_t.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?nt.setFromArrayCamera(F):K.setFromProjectionMatrix(_t,Fi,F.reversedDepth),Rt=this.localClippingEnabled,dt=it.init(this.clippingPlanes,Rt),R=bt.get(T,y.length),R.init(),y.push(R),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let Nt=A.xr.getDepthSensingMesh();Nt!==null&&uh(Nt,F,-1/0,A.sortObjects)}uh(T,F,0,A.sortObjects),R.finish(),D!==null&&D.updateLights(M.state.lightsArray),A.sortObjects===!0&&R.sort(kt,ye),he=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,he&&Lt.addToRenderList(R,T),this.info.autoReset===!0&&this.info.reset(),dt===!0&&it.beginShadows();let X=M.state.shadowsArray;if(xt.render(X,T,F),dt===!0&&it.endShadows(),(V&&L.hasRenderPass())===!1){let Nt=R.opaque,Mt=R.transmissive;if(M.setupLights(),F.isArrayCamera){let It=F.cameras;if(Mt.length>0)for(let zt=0,qt=It.length;zt<qt;zt++){let ce=It[zt];du(Nt,Mt,T,ce)}he&&Lt.render(T);for(let zt=0,qt=It.length;zt<qt;zt++){let ce=It[zt];uu(R,T,ce,ce.viewport)}}else Mt.length>0&&du(Nt,Mt,T,F),he&&Lt.render(T),uu(R,T,F)}j!==null&&z===0&&($t.updateMultisampleRenderTarget(j),$t.updateRenderTargetMipmap(j)),V&&L.end(A),T.isScene===!0&&T.onAfterRender(A,T,F),St.resetDefaultState(),q=-1,$=null,b.pop(),b.length>0?(M=b[b.length-1],$t.setTextureUnits(M.state.textureUnits),dt===!0&&it.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,y.pop(),y.length>0?R=y[y.length-1]:R=null,D!==null&&D.renderEnd()};function uh(T,F,Y,V){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){let Nt=F.isArrayCamera?nt:K;if(!T.frustumCulled||T.intersectsFrustum(Nt)){V&&Bt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(_t);let Mt=ht.update(T),It=T.material;It.visible&&R.push(T,Mt,It,Y,Bt.z,null,F)}}else if(T.isMesh||T.isLine||T.isPoints){let Nt=F.isArrayCamera?nt:K;if(!T.frustumCulled||T.intersectsFrustum(Nt)){let Mt=ht.update(T),It=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Bt.copy(T.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Bt.copy(Mt.boundingSphere.center)),Bt.applyMatrix4(T.matrixWorld).applyMatrix4(_t)),Array.isArray(It)){let zt=Mt.groups;for(let qt=0,ce=zt.length;qt<ce;qt++){let Ut=zt[qt],oe=It[Ut.materialIndex];oe&&oe.visible&&R.push(T,Mt,oe,Y,Bt.z,Ut,F)}}else It.visible&&R.push(T,Mt,It,Y,Bt.z,null,F)}}}let wt=T.children;for(let Nt=0,Mt=wt.length;Nt<Mt;Nt++)uh(wt[Nt],F,Y,V)}function uu(T,F,Y,V){let{opaque:X,transmissive:wt,transparent:Nt}=T;M.setupLightsView(Y),dt===!0&&it.setGlobalState(A.clippingPlanes,Y),V&&gt.viewport(at.copy(V)),X.length>0&&Na(X,F,Y),wt.length>0&&Na(wt,F,Y),Nt.length>0&&Na(Nt,F,Y),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function du(T,F,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[V.id]===void 0){let Ut=ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[V.id]=new oi(1,1,{generateMipmaps:!0,type:Ut?Li:wi,minFilter:ls,samples:Math.max(4,we.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ue.workingColorSpace})}let wt=M.state.transmissionRenderTarget[V.id],Nt=V.viewport||at;wt.setSize(Nt.z*A.transmissionResolutionScale,Nt.w*A.transmissionResolutionScale);let Mt=A.getRenderTarget(),It=A.getActiveCubeFace(),zt=A.getActiveMipmapLevel();A.setRenderTarget(wt),A.getClearColor(W),J=A.getClearAlpha(),J<1&&A.setClearColor(16777215,.5),A.clear(),he&&Lt.render(Y);let qt=A.toneMapping;A.toneMapping=un;let ce=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),M.setupLightsView(V),dt===!0&&it.setGlobalState(A.clippingPlanes,V),Na(T,Y,V),$t.updateMultisampleRenderTarget(wt),$t.updateRenderTargetMipmap(wt),ae.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let oe=0,Ue=F.length;oe<Ue;oe++){let Ae=F[oe],{object:Me,geometry:ni,material:Dt,group:di}=Ae;if(Dt.side===_e&&Me.layers.test(V.layers)){let me=Dt.side;Dt.side=ti,Dt.needsUpdate=!0,fu(Me,Y,V,ni,Dt,di),Dt.side=me,Dt.needsUpdate=!0,Ut=!0}}Ut===!0&&($t.updateMultisampleRenderTarget(wt),$t.updateRenderTargetMipmap(wt))}A.setRenderTarget(Mt,It,zt),A.setClearColor(W,J),ce!==void 0&&(V.viewport=ce),A.toneMapping=qt}function Na(T,F,Y){let V=F.isScene===!0?F.overrideMaterial:null;for(let X=0,wt=T.length;X<wt;X++){let Nt=T[X],{object:Mt,geometry:It,group:zt}=Nt,qt=Nt.material;qt.allowOverride===!0&&V!==null&&(qt=V),Mt.layers.test(Y.layers)&&fu(Mt,F,Y,It,qt,zt)}}function fu(T,F,Y,V,X,wt){D!==null&&X.isNodeMaterial&&D.setObject(T,X),T.onBeforeRender(A,F,Y,V,X,wt),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(A,F,Y,V,T,wt),X.transparent===!0&&X.side===_e&&X.forceSinglePass===!1?(X.side=ti,X.needsUpdate=!0,A.renderBufferDirect(Y,F,V,X,T,wt),X.side=cn,X.needsUpdate=!0,A.renderBufferDirect(Y,F,V,X,T,wt),X.side=_e):A.renderBufferDirect(Y,F,V,X,T,wt),T.onAfterRender(A,F,Y,V,X,wt)}function pu(T){let F=0;for(let Y of T)Y.texture!==null&&F++;return F}function wr(T,F,Y){F.isScene!==!0&&(F=re);let V=Gt.get(T),X=M.state.lights,wt=M.state.shadowsArray,Nt=X.state.version,Mt=rt.getParameters(T,X.state,wt,F,Y,M.state.lightProbeGridArray),It=rt.getProgramCacheKey(Mt),zt=V.programs;V.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?F.environment:null,V.fog=F.fog;let qt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;V.envMap=C.get(T.envMap||V.environment,qt),V.envMapRotation=V.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,zt===void 0&&(T.addEventListener("dispose",ee),zt=new Map,V.programs=zt,V.programVariants=new Map);let ce=zt.get(It);if(ce!==void 0){if(V.currentProgram===ce&&V.lightsStateVersion===Nt)return gu(T,Mt),ce}else Mt.uniforms=rt.getUniforms(T),D!==null&&T.isNodeMaterial&&D.build(T,Y,Mt),T.onBeforeCompile(Mt,A),ce=rt.acquireProgram(Mt,It),zt.set(It,ce),V.uniforms=Mt.uniforms;let Ut=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ut.clippingPlanes=it.uniform),gu(T,Mt),V.needsLights=xp(T),V.lightsStateVersion=Nt,V.needsLights&&(Ut.ambientLightColor.value=X.state.ambient,Ut.sunLights.value=X.state.sun,Ut.sunLightShadows.value=X.state.sunShadow,Ut.directionalLights.value=X.state.directional,Ut.directionalLightShadows.value=X.state.directionalShadow,Ut.spotLights.value=X.state.spot,Ut.spotLightShadows.value=X.state.spotShadow,Ut.rectAreaLights.value=X.state.rectArea,Ut.ltc_1.value=X.state.rectAreaLTC1,Ut.ltc_2.value=X.state.rectAreaLTC2,Ut.pointLights.value=X.state.point,Ut.pointLightShadows.value=X.state.pointShadow,Ut.hemisphereLights.value=X.state.hemi,Ut.sunShadowMatrix.value=X.state.sunShadowMatrix,Ut.sunShadowCascade.value=X.state.sunShadowCascade,Ut.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ut.spotLightMatrix.value=X.state.spotLightMatrix,Ut.spotLightMap.value=X.state.spotLightMap,Ut.pointShadowMatrix.value=X.state.pointShadowMatrix),V.numLightProbeGrids=pu(M.state.lightProbeGridArray),V.currentProgram=ce,V.uniformsList=null,ce}function mp(T,F,Y,V,X){let wt=Gt.get(T),Nt=wt.currentProgram.id+","+V+","+X,Mt=wt.programVariants.get(Nt);return Mt===void 0?(Mt=wr(T,F,Y),wt.programVariants.set(Nt,Mt)):(wt.currentProgram=Mt,wt.uniformsList=null,wt.outputColorSpace=V,wt.toneMapping=X),Mt}function mu(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=ur.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function gu(T,F){let Y=Gt.get(T);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function gp(T,F,Y,V,X){F.isScene!==!0&&(F=re),$t.resetTextureUnits();let wt=F.fog,Nt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?F.environment:null,Mt=j===null?A.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ue.workingColorSpace,It=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,zt=C.get(V.envMap||Nt,It),qt=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ce=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ut=!!Y.morphAttributes.position,oe=!!Y.morphAttributes.normal,Ue=!!Y.morphAttributes.color,Ae=un;V.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ae=A.toneMapping);let Me=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ni=Me!==void 0?Me.length:0,Dt=Gt.get(V),di=M.state.lights;if(dt===!0&&(Rt===!0||T!==$)){let Ce=T===$&&V.id===q;it.setState(V,T,Ce)}let me=!1,Yn=!1;V.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==di.state.version||X.isBatchedMesh&&Dt.batching===!1||!X.isBatchedMesh&&Dt.batching===!0||X.isBatchedMesh&&Dt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Dt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Dt.instancing===!1||!X.isInstancedMesh&&Dt.instancing===!0||X.isSkinnedMesh&&Dt.skinning===!1||!X.isSkinnedMesh&&Dt.skinning===!0||X.isInstancedMesh&&Dt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Dt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Dt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Dt.instancingMorph===!1&&X.morphTexture!==null||Dt.envMap!==zt||V.fog===!0&&Dt.fog!==wt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==it.numPlanes||Dt.numIntersection!==it.numIntersection)||Dt.vertexAlphas!==qt||Dt.vertexTangents!==ce||Dt.morphTargets!==Ut||Dt.morphNormals!==oe||Dt.morphColors!==Ue||Dt.morphTargetsCount!==ni||Dt.numLightProbeGrids!==pu(M.state.lightProbeGridArray)?me=!0:(Dt.outputColorSpace!==Mt||Dt.toneMapping!==Ae)&&(Yn=!0):(me=!0,Dt.__version=V.version);let si=Dt.currentProgram;(me===!0||Yn===!0)&&(si=Yn===!0?mp(V,F,X,Mt,Ae):wr(V,F,X),D&&V.isNodeMaterial&&D.onUpdateProgram(V,si,Dt));let Da=!1,Rn=!1,$n=!1,de=si.getUniforms(),Ze=Dt.uniforms;if(gt.useProgram(si.program)&&(Da=!0,Rn=!0,$n=!0),V.id!==q&&(q=V.id,Rn=!0),Da||$!==T){gt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),de.setValue(O,"projectionMatrix",T.projectionMatrix),de.setValue(O,"viewMatrix",T.matrixWorldInverse);let Ve=de.map.cameraPosition;Ve!==void 0&&Ve.setValue(O,Kt.setFromMatrixPosition(T.matrixWorld)),we.logarithmicDepthBuffer&&de.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&de.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),$!==T&&($=T,Rn=!0,$n=!0)}if(Dt.needsLights&&(di.state.sunShadowMap.length>0&&de.setValue(O,"sunShadowMap",di.state.sunShadowMap,$t),di.state.directionalShadowMap.length>0&&de.setValue(O,"directionalShadowMap",di.state.directionalShadowMap,$t),di.state.spotShadowMap.length>0&&de.setValue(O,"spotShadowMap",di.state.spotShadowMap,$t),di.state.pointShadowMap.length>0&&de.setValue(O,"pointShadowMap",di.state.pointShadowMap,$t)),X.isSkinnedMesh){de.setOptional(O,X,"bindMatrix"),de.setOptional(O,X,"bindMatrixInverse");let Ce=X.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),de.setValue(O,"boneTexture",Ce.boneTexture,$t))}X.isBatchedMesh&&(de.setOptional(O,X,"batchingTexture"),de.setValue(O,"batchingTexture",X._matricesTexture,$t),de.setOptional(O,X,"batchingIdTexture"),de.setValue(O,"batchingIdTexture",X._indirectTexture,$t),de.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&de.setValue(O,"batchingColorTexture",X._colorsTexture,$t));let Hi=Y.morphAttributes;if((Hi.position!==void 0||Hi.normal!==void 0||Hi.color!==void 0)&&N.update(X,Y,si),(Rn||Dt.receiveShadow!==X.receiveShadow)&&(Dt.receiveShadow=X.receiveShadow,de.setValue(O,"receiveShadow",X.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&F.environment!==null&&(Ze.envMapIntensity.value=F.environmentIntensity),Ze.dfgLUT!==void 0&&(Ze.dfgLUT.value=wv()),Rn){if(de.setValue(O,"toneMappingExposure",A.toneMappingExposure),Dt.needsLights&&yp(Ze,$n),wt&&V.fog===!0&&yt.refreshFogUniforms(Ze,wt),yt.refreshMaterialUniforms(Ze,V,mt,Tt,M.state.transmissionRenderTarget[T.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let Ce=_,Ve=0;for(let Ki of M.state.lightProbeGridArray)Ki.texture!==null&&(Ce.textures[Ve]=Ki.texture,Ce.min[Ve]=Ki.boundingBox.min,Ce.max[Ve]=Ki.boundingBox.max,Ce.resolution[Ve]=Ki.resolution,Ce.intensity[Ve]=Ki.intensity,Ve++);for(let Ki in Ce)Ce[Ki].length=Ve;Ze.probesSH.value=Ce.textures,Ze.probesMin.value=Ce.min,Ze.probesMax.value=Ce.max,Ze.probesResolution.value=Ce.resolution,Ze.probesIntensity.value=Ce.intensity}ur.upload(O,mu(Dt),Ze,$t)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(ur.upload(O,mu(Dt),Ze,$t),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&de.setValue(O,"center",X.center),de.setValue(O,"modelViewMatrix",X.modelViewMatrix),de.setValue(O,"normalMatrix",X.normalMatrix),de.setValue(O,"modelMatrix",X.matrixWorld),V.uniformsGroups!==void 0){let Ce=V.uniformsGroups;for(let Ve=0,Ki=Ce.length;Ve<Ki;Ve++){let xu=Ce[Ve];Et.update(xu,si),Et.bind(xu,si)}}return si}function yp(T,F){T.ambientLightColor.needsUpdate=F,T.sunLights.needsUpdate=F,T.sunLightShadows.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function xp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(T,F,Y){let V=Gt.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Gt.get(T.texture).__webglTexture=F,Gt.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Y,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){let Y=Gt.get(T);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,Y=0){j=T,B=F,z=Y;let V=null,X=!1,wt=!1;if(T){let Mt=Gt.get(T);if(Mt.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(O.FRAMEBUFFER,Mt.__webglFramebuffer),at.copy(T.viewport),Q.copy(T.scissor),lt=T.scissorTest,gt.viewport(at),gt.scissor(Q),gt.setScissorTest(lt),q=-1;return}else if(Mt.__webglFramebuffer===void 0)$t.setupRenderTarget(T);else if(Mt.__hasExternalTextures)$t.rebindTextures(T,Gt.get(T.texture).__webglTexture,Gt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let qt=T.depthTexture;if(Mt.__boundDepthTexture!==qt){if(qt!==null&&Gt.has(qt)&&(T.width!==qt.image.width||T.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(T)}}let It=T.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(wt=!0);let zt=Gt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(zt[F])?V=zt[F][Y]:V=zt[F],X=!0):T.samples>0&&$t.useMultisampledRTT(T)===!1?V=Gt.get(T).__webglMultisampledFramebuffer:Array.isArray(zt)?V=zt[Y]:V=zt,at.copy(T.viewport),Q.copy(T.scissor),lt=T.scissorTest}else at.copy(Ht).multiplyScalar(mt).round(),Q.copy(Jt).multiplyScalar(mt).round(),lt=le;if(Y!==0&&(V=P),gt.bindFramebuffer(O.FRAMEBUFFER,V)&&gt.drawBuffers(T,V),gt.viewport(at),gt.scissor(Q),gt.setScissorTest(lt),X){let Mt=Gt.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,Mt.__webglTexture,Y)}else if(wt){let Mt=F;for(let It=0;It<T.textures.length;It++){let zt=Gt.get(T.textures[It]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+It,zt.__webglTexture,Y,Mt)}}else if(T!==null&&Y!==0){let Mt=Gt.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Mt.__webglTexture,Y)}q=-1};function yu(T){let F=Gt.get(T);return(F.__readFormat!==T.format||F.__readType!==T.type)&&(F.__readFormat=T.format,F.__readType=T.type,F.__formatReadable=we.textureFormatReadable(T.format),F.__typeReadable=we.textureTypeReadable(T.type)),F}this.readRenderTargetPixels=function(T,F,Y,V,X,wt,Nt,Mt=0){if(!(T&&T.isWebGLRenderTarget)){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Gt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Nt!==void 0&&(It=It[Nt]),Array.isArray(It)&&(It=It[0]),It){let zt=gt.getBoundFramebuffer(O.READ_FRAMEBUFFER);gt.bindFramebuffer(O.READ_FRAMEBUFFER,It);try{let qt=T.textures[Mt],ce=qt.format,Ut=qt.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Mt);let oe=yu(qt);if(oe.__formatReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(oe.__typeReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-V&&Y>=0&&Y<=T.height-X&&O.readPixels(F,Y,V,X,ft.convert(ce),ft.convert(Ut),wt)}finally{gt.bindFramebuffer(O.READ_FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(T,F,Y,V,X,wt,Nt,Mt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Gt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Nt!==void 0&&(It=It[Nt]),Array.isArray(It)&&(It=It[0]),It)if(F>=0&&F<=T.width-V&&Y>=0&&Y<=T.height-X){let zt=gt.getBoundFramebuffer(O.READ_FRAMEBUFFER);gt.bindFramebuffer(O.READ_FRAMEBUFFER,It);let qt=T.textures[Mt],ce=qt.format,Ut=qt.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Mt);let oe=yu(qt);if(oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ue=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ue),O.bufferData(O.PIXEL_PACK_BUFFER,wt.byteLength,O.STREAM_READ),O.readPixels(F,Y,V,X,ft.convert(ce),ft.convert(Ut),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),gt.bindFramebuffer(O.READ_FRAMEBUFFER,zt);let Ae=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Ud(O,Ae,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ue),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,wt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Ue),O.deleteSync(Ae),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,Y=0){let V=Math.pow(2,-Y),X=Math.floor(T.image.width*V),wt=Math.floor(T.image.height*V),Nt=F!==null?F.x:0,Mt=F!==null?F.y:0;$t.setTexture2D(T,0),gt.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,Y,0,0,Nt,Mt,X,wt),gt.unbindTexture()},this.copyTextureToTexture=function(T,F,Y=null,V=null,X=0,wt=0){let Nt,Mt,It,zt,qt,ce,Ut,oe,Ue,Ae=T.isCompressedTexture?T.mipmaps[wt]:T.image;if(Y!==null)Nt=Y.max.x-Y.min.x,Mt=Y.max.y-Y.min.y,It=Y.isBox3?Y.max.z-Y.min.z:1,zt=Y.min.x,qt=Y.min.y,ce=Y.isBox3?Y.min.z:0;else{let de=Math.pow(2,-X);Nt=Math.floor(T.width*de),Mt=Math.floor(T.height*de),T.isDataArrayTexture?It=Ae.depth:T.isData3DTexture?It=Math.floor(Ae.depth*de):It=1,zt=0,qt=0,ce=0}V!==null?(Ut=V.x,oe=V.y,Ue=V.z):(Ut=0,oe=0,Ue=0);let Me=ft.convert(F.format),ni=ft.convert(F.type),Dt;F.isData3DTexture?($t.setTexture3D(F,0),Dt=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?($t.setTexture2DArray(F,0),Dt=O.TEXTURE_2D_ARRAY):($t.setTexture2D(F,0),Dt=O.TEXTURE_2D),gt.activeTexture(O.TEXTURE0),gt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),gt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),gt.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let di=gt.getParameter(O.UNPACK_ROW_LENGTH),me=gt.getParameter(O.UNPACK_IMAGE_HEIGHT),Yn=gt.getParameter(O.UNPACK_SKIP_PIXELS),si=gt.getParameter(O.UNPACK_SKIP_ROWS),Da=gt.getParameter(O.UNPACK_SKIP_IMAGES);gt.pixelStorei(O.UNPACK_ROW_LENGTH,Ae.width),gt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ae.height),gt.pixelStorei(O.UNPACK_SKIP_PIXELS,zt),gt.pixelStorei(O.UNPACK_SKIP_ROWS,qt),gt.pixelStorei(O.UNPACK_SKIP_IMAGES,ce);let Rn=T.isDataArrayTexture||T.isData3DTexture,$n=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){let de=Gt.get(T),Ze=Gt.get(F),Hi=Gt.get(de.__renderTarget),Ce=Gt.get(Ze.__renderTarget);gt.bindFramebuffer(O.READ_FRAMEBUFFER,Hi.__webglFramebuffer),gt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ve=0;Ve<It;Ve++)Rn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Gt.get(T).__webglTexture,X,ce+Ve),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Gt.get(F).__webglTexture,wt,Ue+Ve)),O.blitFramebuffer(zt,qt,zt+Nt,qt+Mt,Ut,oe,Ut+Nt,oe+Mt,O.DEPTH_BUFFER_BIT,O.NEAREST);gt.bindFramebuffer(O.READ_FRAMEBUFFER,null),gt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||Gt.has(T)){let de=Gt.get(T),Ze=Gt.get(F);gt.bindFramebuffer(O.READ_FRAMEBUFFER,U),gt.bindFramebuffer(O.DRAW_FRAMEBUFFER,H);for(let Hi=0;Hi<It;Hi++)Rn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,de.__webglTexture,X,ce+Hi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,de.__webglTexture,X),$n?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ze.__webglTexture,wt,Ue+Hi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ze.__webglTexture,wt),X!==0?O.blitFramebuffer(zt,qt,zt+Nt,qt+Mt,Ut,oe,Ut+Nt,oe+Mt,O.COLOR_BUFFER_BIT,O.NEAREST):$n?O.copyTexSubImage3D(Dt,wt,Ut,oe,Ue+Hi,zt,qt,Nt,Mt):O.copyTexSubImage2D(Dt,wt,Ut,oe,zt,qt,Nt,Mt);gt.bindFramebuffer(O.READ_FRAMEBUFFER,null),gt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else $n?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(Dt,wt,Ut,oe,Ue,Nt,Mt,It,Me,ni,Ae.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(Dt,wt,Ut,oe,Ue,Ae.width,Ae.height,It,Me,Ae.data):O.texSubImage3D(Dt,wt,Ut,oe,Ue,Nt,Mt,It,Me,ni,Ae):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,wt,Ut,oe,Nt,Mt,Me,ni,Ae.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,wt,Ut,oe,Ae.width,Ae.height,Me,Ae.data):O.texSubImage2D(O.TEXTURE_2D,wt,Ut,oe,Nt,Mt,Me,ni,Ae);gt.pixelStorei(O.UNPACK_ROW_LENGTH,di),gt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,me),gt.pixelStorei(O.UNPACK_SKIP_PIXELS,Yn),gt.pixelStorei(O.UNPACK_SKIP_ROWS,si),gt.pixelStorei(O.UNPACK_SKIP_IMAGES,Da),wt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&O.generateMipmap(Dt),gt.unbindTexture()},this.initRenderTarget=function(T){Gt.get(T).__webglFramebuffer===void 0&&$t.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?$t.setTextureCube(T,0):T.isData3DTexture?$t.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?$t.setTexture2DArray(T,0):$t.setTexture2D(T,0),gt.unbindTexture()},this.resetState=function(){B=0,z=0,j=null,gt.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}}});function Mv(){if(ds)return ds;let s=new Uint8Array([120,120,120,255,205,205,205,255,255,255,255,255]);return ds=new es(s,3,1,Ni),ds.minFilter=ds.magFilter=Re,ds.needsUpdate=!0,ds}function Pt(s,t={}){let e=t.map||t.nocache?null:s+JSON.stringify(t);if(e&&zc.has(e))return zc.get(e);let i=new aa({color:new Ft(s),gradientMap:Mv(),map:t.map||null,side:t.side??cn,transparent:!!t.transparent,opacity:t.opacity??1,alphaTest:t.alphaTest??0});return t.emissive&&(i.emissive=new Ft(t.emissive),i.emissiveIntensity=t.emissiveIntensity??1),e&&zc.set(e,i),t.emissiveMap&&(i.emissiveMap=t.emissiveMap),i}function Ta(s,t=.35,e=7,i=0){return s.onBeforeCompile=n=>{n.uniforms.uTime=bi.time,n.uniforms.uWind=bi.wind,n.vertexShader=`uniform float uTime; uniform float uWind;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
       float fw = ${i===0?"uv.x":"(1.0-uv.y)"};
       float ph = position.x*1.7 + position.y*1.3 + position.z*1.1;
       transformed += normal * (sin(ph*2.0 - uTime*${e.toFixed(1)}) + 0.5*sin(ph*4.3 - uTime*${(e*1.7).toFixed(1)})) * ${t.toFixed(3)} * fw * (0.25 + uWind);`)},s.customProgramCacheKey=()=>"fl"+t+"_"+e+"_"+i,s.side=_e,s}var E,bi,ds,zc,Wl,Sv,Tv,fs=He(()=>{Tn();E={ink:"#1b1512",paper:"#efe3c6",cream:"#f4ecd6",yellow:"#e8b64c",paleYellow:"#f1d68c",ochre:"#cf8f3a",terracotta:"#b9562c",vermilion:"#d9382b",teal:"#1f6f78",deepTeal:"#134a57",sky:"#86bccb",violet:"#5b4b7a",green:"#3f6b4f",gold:"#c9a441",stone:"#ddd3bc",grey:"#a7a394",rose:"#d98b7a",sage:"#9fb59a",slate:"#6f8791",brown:"#6a4630",darkBrown:"#3d2a20",navy:"#27384f",white:"#f7f2e4",black:"#231c19",skin:"#e8b592",skinDark:"#c98f6a"},bi={time:{value:0},wind:{value:.5},windDir:{value:new ot(-.96,.29)}};zc=new Map;Wl=class{constructor(t){this.canvas=t;let e=this.r=new Hl({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1});e.shadowMap.enabled=!0,e.shadowMap.type=rs,e.autoClear=!0,this.scale=1,this.scene=new qs,this.scene.fog=new Gr(13623514,140,520),this.camera=new pi(48,16/9,.4,900),this.camera.layers.enable(1),this.normalMat=new oa,this.rtColor=new oi(4,4,{type:Li,depthBuffer:!0}),this.rtColor.depthTexture=new Yi(4,4),this.rtColor.depthTexture.type=Pi,this.rtNormal=new oi(4,4,{depthBuffer:!0}),this.rtNormal.texture.minFilter=this.rtNormal.texture.magFilter=Re,this.post=new vi({depthTest:!1,depthWrite:!1,uniforms:{tColor:{value:this.rtColor.texture},tDepth:{value:this.rtColor.depthTexture},tNormal:{value:this.rtNormal.texture},uRes:{value:new ot(4,4)},uNear:{value:.4},uFar:{value:900},uTime:bi.time,uInk:{value:0},uFade:{value:1},uTint:{value:new Ft(1,1,1)},uGust:bi.wind,uZoom:{value:0},uFocus:{value:new ot(.5,.5)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:Tv}),this.quad=new Yt(new ve(2,2),this.post),this.quad.frustumCulled=!1,this.postScene=new qs,this.postScene.add(this.quad),this.postCam=new ss(-1,1,1,-1,0,1),this.info={renderer:"unknown"};try{let i=e.getContext(),n=i.getExtension("WEBGL_debug_renderer_info");this.info.renderer=n?i.getParameter(n.UNMASKED_RENDERER_WEBGL):i.getParameter(i.RENDERER)}catch{}this.buildLights(),this.buildSky(),addEventListener("resize",()=>this.resize()),this.resize()}buildLights(){this.hemi=new ca(12170470,9404328,1.25),this.sun=new da(16773327,2.6),this.sunDir=new k(.45,.72,.52).normalize();let t=this.sun.shadow;t.mapSize.set(2048,2048);let e=t.camera;e.left=-70,e.right=70,e.top=70,e.bottom=-70,e.near=1,e.far=260,t.bias=-6e-4,t.normalBias=.05,this.sun.castShadow=!0,this.scene.add(this.hemi,this.sun,this.sun.target)}buildSky(){let t=this.skyMat=new vi({side:ti,depthWrite:!1,fog:!1,uniforms:{uTime:bi.time,uTop:{value:new Ft("#4f9bb8")},uMid:{value:new Ft("#9fcbd0")},uLow:{value:new Ft("#e9e6cf")},uCloud:{value:new Ft("#f6efd9")},uSun:{value:this.sunDir},uWind:bi.wind,uDusk:{value:0}},vertexShader:"varying vec3 vP; void main(){ vP = position; vec4 p = modelViewMatrix*vec4(position,1.0); gl_Position = projectionMatrix*p; gl_Position.z = gl_Position.w*0.9999; }",fragmentShader:Sv});this.sky=new Yt(new Ee(800,32,16),t),this.sky.layers.set(1),this.sky.renderOrder=-10,this.sky.frustumCulled=!1,this.scene.add(this.sky)}setDaylight(t){let e=[{sun:[1,.95,.82],si:2.5,hemi:[.72,.72,.95],hi:1.2,dir:[.5,.62,.6],top:"#4f9bb8",mid:"#9fcbd0",low:"#ece7cd",fog:"#d3e2da"},{sun:[1,.97,.88],si:2.7,hemi:[.72,.72,.95],hi:1.25,dir:[.3,.85,.42],top:"#3f8fb5",mid:"#93c6d2",low:"#ebe8d2",fog:"#d6e4de"},{sun:[1,.82,.55],si:2.7,hemi:[.72,.62,.92],hi:1.15,dir:[-.62,.46,.5],top:"#4a7fae",mid:"#e3c79a",low:"#f4d9a0",fog:"#ecd7b0"},{sun:[1,.6,.42],si:2.1,hemi:[.6,.5,.9],hi:1.1,dir:[-.8,.24,.35],top:"#40508f",mid:"#d98f7e",low:"#f2c48a",fog:"#dfb09a"}],i=Math.min(2.999,Math.max(0,t*3)),n=Math.floor(i),r=i-n,a=e[n],o=e[n+1],l=(c,u)=>c+(u-c)*r;this.sun.color.setRGB(l(a.sun[0],o.sun[0]),l(a.sun[1],o.sun[1]),l(a.sun[2],o.sun[2])),this.sun.intensity=l(a.si,o.si),this.hemi.color.setRGB(l(a.hemi[0],o.hemi[0]),l(a.hemi[1],o.hemi[1]),l(a.hemi[2],o.hemi[2])),this.hemi.groundColor.copy(this.hemi.color).multiplyScalar(.8),this.hemi.intensity=l(a.hi,o.hi),this.sunDir.set(l(a.dir[0],o.dir[0]),l(a.dir[1],o.dir[1]),l(a.dir[2],o.dir[2])).normalize();let h=(c,u)=>new Ft(c).lerp(new Ft(u),r);this.skyMat.uniforms.uTop.value.copy(h(a.top,o.top)),this.skyMat.uniforms.uMid.value.copy(h(a.mid,o.mid)),this.skyMat.uniforms.uLow.value.copy(h(a.low,o.low)),this.scene.fog.color.copy(h(a.fog,o.fog)),this.skyMat.uniforms.uDusk.value=t}resize(){let t=innerWidth,e=innerHeight,i=Math.min(devicePixelRatio||1,1.5)*this.scale;this.r.setPixelRatio(1),this.r.setSize(t,e,!1),this.canvas.style.width=t+"px",this.canvas.style.height=e+"px";let n=Math.max(8,Math.round(t*i)),r=Math.max(8,Math.round(e*i));this.r.setSize(n,r,!1),this.rtColor.setSize(n,r),this.rtNormal.setSize(n,r),this.post.uniforms.uRes.value.set(n,r),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}setScale(t){this.scale=t,this.resize()}warm(t){let e=[],i=[];this.scene.traverse(n=>{n.frustumCulled&&(e.push(n),n.frustumCulled=!1),n.visible||(i.push(n),n.visible=!0)}),this.render(t);for(let n of e)n.frustumCulled=!0;for(let n of i)n.visible=!1}render(t){let e=this.r,i=this.camera;t&&(this.sun.target.position.set(t.x,0,t.z),this.sun.position.copy(this.sun.target.position).addScaledVector(this.sunDir,130),this.sun.target.updateMatrixWorld()),this.sky.position.copy(i.position),e.setRenderTarget(this.rtColor),e.render(this.scene,i);let n=e.shadowMap.autoUpdate;e.shadowMap.autoUpdate=!1,i.layers.disable(1),this.scene.overrideMaterial=this.normalMat;let r=this.scene.background;this.scene.background=null,e.setRenderTarget(this.rtNormal),e.setClearColor(8421631,1),e.clear(),e.render(this.scene,i),this.scene.overrideMaterial=null,i.layers.enable(1),this.scene.background=r,e.shadowMap.autoUpdate=n,e.setRenderTarget(null),e.render(this.postScene,this.postCam)}},Sv=`
uniform float uTime, uWind, uDusk; uniform vec3 uTop, uMid, uLow, uCloud, uSun; varying vec3 vP;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ return .5*n(p)+.25*n(p*2.03)+.125*n(p*4.01)+.0625*n(p*8.1); }
void main(){
  vec3 d = normalize(vP);
  float y = d.y + 0.03*sin(atan(d.z,d.x)*9.0);
  // flat poster bands
  vec3 c = uLow;
  c = mix(c, uMid, step(0.10, y));
  c = mix(c, mix(uMid,uTop,0.5), step(0.24, y));
  c = mix(c, uTop, step(0.42, y));
  // sun: disc plus Secession rings
  float sd = distance(d, normalize(uSun));
  float ring = step(sd, 0.05) + 0.35*step(abs(sd-0.085), 0.006) + 0.22*step(abs(sd-0.12), 0.004);
  c = mix(c, vec3(1.0,0.95,0.75), clamp(ring,0.,1.));
  // bora clouds: long torn streaks racing toward the sea
  if (d.y > 0.0) {
    vec2 q = d.xz / (d.y + 0.12);
    q = vec2(q.x*0.16 + uTime*0.045, q.y*0.75 + q.x*0.22);
    float f = fbm(q*1.6);
    float m = smoothstep(0.0, 0.18, d.y);
    float cl = step(0.57, f) * m;
    float cl2 = step(0.63, f) * m;
    vec3 cc = mix(uCloud, mix(uCloud, vec3(0.95,0.55,0.4), 0.6), uDusk*uDusk);
    c = mix(c, mix(cc*0.86, cc, cl2), cl);
  }
  gl_FragColor = vec4(c, 1.0);
}`,Tv=`
precision highp float;
uniform sampler2D tColor, tDepth, tNormal; uniform vec2 uRes, uFocus; uniform float uNear, uFar, uTime, uInk, uFade, uGust, uZoom; uniform vec3 uTint;
varying vec2 vUv;
float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
float lin(float d){ float z = d*2.-1.; return 2.*uNear*uFar/(uFar+uNear - z*(uFar-uNear)); }
float D(vec2 uv){ return lin(texture2D(tDepth, uv).x); }
vec3 N(vec2 uv){ return texture2D(tNormal, uv).xyz*2.-1.; }
vec3 toSRGB(vec3 c){ return pow(clamp(c,0.,1.), vec3(1./2.2)); }
void main(){
  vec2 uv = vUv;
  uv = (uv - uFocus) * (1.0 - uZoom*0.92) + uFocus;
  vec2 px = 1./uRes;
  float sc = uRes.y/1080.;
  // hand wobble: the line never sits quite where the ruler would put it
  float tq = floor(uTime*6.0);
  vec2 wob = (vec2(n(uv*uRes*0.035 + tq*7.1), n(uv*uRes*0.035 + 31.7 + tq*3.3)) - .5) * 2.2 * px * sc;
  vec2 u2 = uv + wob;
  float d0 = D(u2);
  vec3 n0 = N(u2);
  float w = mix(1.7, 0.85, smoothstep(4., 70., d0)) * sc;
  vec2 o = px*w;
  float dA = D(u2+vec2(-o.x,-o.y)), dB = D(u2+vec2(o.x,o.y)), dC = D(u2+vec2(-o.x,o.y)), dE = D(u2+vec2(o.x,-o.y));
  float graz = 1.0 - abs(n0.z);
  float thr = mix(0.018, 0.30, graz*graz);
  float de = (abs(dA-dB)+abs(dC-dE)) / max(min(min(dA,dB),min(dC,dE)), 0.5);
  float eD = smoothstep(thr, thr*2.2, de);
  vec3 nA = N(u2+vec2(-o.x,-o.y)), nB = N(u2+vec2(o.x,o.y)), nC = N(u2+vec2(-o.x,o.y)), nE = N(u2+vec2(o.x,-o.y));
  float ne = (1.-dot(nA,nB)) + (1.-dot(nC,nE));
  float eN = smoothstep(0.35, 0.75, ne);
  float edge = max(eD, eN);
  edge *= 1.0 - 0.75*smoothstep(160., 380., d0);
  // colour, with a whisker of litho misregistration on the red stone
  vec3 col;
  col.r = texture2D(tColor, uv + vec2(1.1,0.4)*px*sc).r;
  col.gb = texture2D(tColor, uv).gb;
  col = toSRGB(col);
  float lum = dot(col, vec3(0.299,0.587,0.114));
  // crayon grain in the darks, paper tooth everywhere
  vec2 gp = uv*uRes/sc;
  float g = n(gp*0.9)*0.6 + h(floor(gp*0.75))*0.4;
  col *= 1.0 - 0.13*step(g, 0.62 - lum*0.75);
  col += 0.035*step(0.86, g)*(1.0-lum);
  float tooth = n(gp*0.23)*0.5 + n(gp*0.07)*0.5;
  col *= 0.93 + 0.09*tooth;
  vec3 ink = vec3(0.105,0.082,0.07);
  col = mix(col, ink, edge*0.9);
  col *= uTint;
  // vignette like a worn poster margin
  vec2 vq = vUv*2.-1.;
  float vig = smoothstep(1.25, 0.55, length(vq*vec2(0.9,1.0)));
  col *= mix(0.80, 1.0, vig);
  // typed-page conversion: world collapses to ink on paper
  if (uInk > 0.001) {
    float bw = smoothstep(0.38, 0.46, lum + (g-0.5)*0.25) * (1.0-edge);
    vec3 page = mix(ink, vec3(0.937,0.89,0.776), bw);
    col = mix(col, page, clamp(uInk*1.3,0.,1.));
    col = mix(col, vec3(0.937,0.89,0.776), smoothstep(0.55,1.0,uInk));
  }
  col *= uFade;
  gl_FragColor = vec4(col, 1.0);
}`});function Xl(s,t=!1){let e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new Te;l.morphTargetsRelative=o;let h=0;for(let c=0;c<s.length;++c){let u=s[c],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,p,c),h+=p}}if(e){let c=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+c);c+=s[d].attributes.position.count}l.setIndex(u)}for(let c in r){let u=Rf(r[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(let c in a){let u=a[c][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[c].length;++x)f.push(a[c][x][d]);let p=Rf(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(p)}}}return l}function Rf(s){let t,e,i,n=-1,r=0;for(let h=0;h<s.length;++h){let c=s[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=c.isInterleavedBufferAttribute?_i:c.gpuType;if(n===-1&&(n=u),n!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let a=new t(r),o=new We(a,e,i),l=0;for(let h=0;h<s.length;++h){let c=s[h];if(c.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=c.count;d<f;d++)for(let p=0;p<e;p++){let x=c.getComponent(d,p);o.setComponent(d+u,p,x)}}else a.set(c.array,l);l+=c.count*e}return n!==void 0&&(o.gpuType=n),o}var Ev,Zb,Hc=He(()=>{Tn();Ev=new Float64Array(1),Zb=new Int32Array(Ev.buffer)});function Fe(s){let t=s>>>0,e=()=>{t=t+1831565813>>>0;let i=t;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return e.getState=()=>t,e.setState=i=>{t=i>>>0},e}function Gc(s,t){let e=(t-s)%pr;return e>Math.PI&&(e-=pr),e<-Math.PI&&(e+=pr),e}var se,Qt,ps,Ne,pr,Ea,ql,Ye,Oi=He(()=>{se=(s,t=0,e=1)=>s<t?t:s>e?e:s,Qt=(s,t,e)=>s+(t-s)*e,ps=(s,t,e)=>{let i=se((e-s)/(t-s));return i*i*(3-2*i)},Ne=(s,t,e,i)=>Qt(s,t,1-Math.exp(-e*i)),pr=Math.PI*2;Ea=(s,t,e,i)=>s+Gc(s,t)*(1-Math.exp(-e*i)),ql=(s,t,e)=>{let i=document.createElement(s);return t&&(i.className=t),e!=null&&(i.innerHTML=e),i},Ye=s=>String(s).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t])});function $i(s,t){let e=document.createElement("canvas");return e.width=s,e.height=t,e}function ji(s,t=!1){let e=new is(s);return e.colorSpace=Qe,e.anisotropy=8,t&&(e.wrapS=e.wrapT=Hs),e}function ei(s,t){let e=new Ft(s);return e.multiplyScalar(t),"#"+e.getHexString()}function ms(s,t,e){return"#"+new Ft(s).lerp(new Ft(t),e).getHexString()}function Cf(s,t,e,i=1,n={}){let r=[s,t,e,i].join("|");if(Vc.has(r))return Vc.get(r);let a=s==="palazzo"?6.2:s==="oldtown"?3.6:5,o=s==="palazzo"?4.6:s==="oldtown"?3.1:3.9,l=s==="oldtown"?.7:1.4,h=a+t*o+l,c=s==="palazzo"?4.4:s==="oldtown"?3:3.5,u=512,d=1024,f=$i(u,d),p=f.getContext("2d"),x=new Gn(p,i*77+t,3.2),m=Fe(i*131+7),g=A=>d-A/h*d,v=d/h,S=u/2/c,_=n.trim||(s==="oldtown"?ei(e,.86):E.stone),R=n.shutter||(m()<.6?E.green:m()<.5?E.brown:E.slate),M="rgba(70,52,110,0.55)";if(p.fillStyle=e,p.fillRect(0,0,u,d),s==="oldtown")for(let A=0;A<9;A++){p.fillStyle=m()<.5?ei(e,.9):ms(e,E.rose,.35);let I=m()*u,D=m()*d;p.beginPath(),p.ellipse(I,D,30+m()*60,14+m()*30,m()*3,0,7),p.fill()}let y=g(a);if(s!=="oldtown"){p.fillStyle=s==="secession"?ms(e,E.stone,.5):_,p.fillRect(0,y,u,d-y);let A=s==="palazzo"?7:6;for(let I=1;I<A;I++)x.line(0,y+(d-y)*I/A,u,y+(d-y)*I/A,2,ei(_,.62))}for(let A=0;A<2;A++){let I=A*(u/2),D=I+u/4;if(s==="palazzo"){let P=2.9*S,U=4.9*v;x.arch(D-P/2,d-U,P,U,E.darkBrown,4),p.fillStyle=M,p.fillRect(D-P/2+4,d-U+P/2,P*.3,U-P/2),x.arch(D-P/2-10,d-U-10,P+20,U+10,null,3),x.rect(D-14,d-U-26,28,30,_,2.5)}else if(s==="oldtown"){if(A===0)x.rect(D-.6*S,g(2.5),1.2*S,2.5*v,E.darkBrown,3.5),x.line(D,g(2.5),D,d,2),x.rect(D-.75*S,g(2.75),1.5*S,.25*v,_,2.5);else{x.rect(D-.55*S,g(2.4),1.1*S,1.2*v,E.navy,3);for(let P=1;P<4;P++)x.line(D-.55*S+P*1.1*S/4,g(2.4),D-.55*S+P*1.1*S/4,g(1.2),2)}p.fillStyle=ei(e,.78),p.fillRect(I,g(.5),u/2,.5*v)}else{let P=2.5*S,U=4.1*v,H=A===0?E.darkBrown:ei(R,.8);if(x.rect(D-P/2,d-U,P,U,H,4),x.rect(D-P/2+12,d-U+.9*v,P-24,U-.9*v-.7*v,A===0?"#2c3c4a":"#e0b860",3),p.fillStyle="rgba(255,255,255,0.25)",p.beginPath(),p.moveTo(D-P/2+20,d-.9*v),p.lineTo(D-P/2+60,d-.9*v),p.lineTo(D+10,d-U+1*v),p.lineTo(D-30,d-U+1*v),p.fill(),x.line(D,d-U+.9*v,D,d-.7*v,2.5),x.rect(D-P/2+12,d-U+10,P-24,.9*v-18,"#3b4f5c",2.5),s==="secession"){p.fillStyle=E.gold;for(let B=0;B<5;B++)p.fillRect(D-50+B*22,d-U-22,12,12)}}}x.line(0,y,u,y,4),s!=="oldtown"&&(p.fillStyle=_,p.fillRect(0,y-.28*v,u,.28*v),x.line(0,y-.28*v,u,y-.28*v,3),p.fillStyle=M,p.fillRect(0,y,u,.14*v));for(let A=0;A<t;A++){let I=a+A*o;for(let D=0;D<2;D++){let P=D*(u/2),U=P+u/4,H=s==="palazzo"&&A===0,B=(s==="oldtown"?1:1.3)*S,z=(H?3:s==="oldtown"?1.5:2.1)*v,j=g(I+(s==="oldtown"?1:.9)),q=j-z,$=s==="oldtown"?(m()-.5)*18:0,at=s==="oldtown"?(m()-.5)*14:0,Q=U-B/2+$,lt=q+at;x.rect(Q-9,lt-9,B+18,z+18,_,3);let W=D===1&&A%2===0||s==="oldtown"&&m()<.4;if(s==="secession"&&A===t-1?x.arch(Q,lt,B,z,E.navy,3):x.rect(Q,lt,B,z,W?R:E.navy,3),W){for(let J=1;J<9;J++)x.line(Q+3,lt+z*J/9,Q+B-3,lt+z*J/9,1.6,ei(R,.6));x.line(Q+B/2,lt,Q+B/2,lt+z,2.5)}else if(p.fillStyle="rgba(190,215,220,0.35)",p.beginPath(),p.moveTo(Q+4,lt+z*.55),p.lineTo(Q+B*.6,lt+4),p.lineTo(Q+B-4,lt+4),p.lineTo(Q+4,lt+z*.9),p.fill(),p.fillStyle=M,p.fillRect(Q,lt,B,z*.12),x.line(Q+B/2,lt,Q+B/2,lt+z,2.5),x.line(Q,lt+z*.38,Q+B,lt+z*.38,2),s!=="palazzo"&&s!=="secession"){let J=B*.42;for(let vt of[Q-J-6,Q+B+6]){x.rect(vt,lt,J,z,R,2.5);for(let Tt=1;Tt<8;Tt++)x.line(vt+2,lt+z*Tt/8,vt+J-2,lt+z*Tt/8,1.3,ei(R,.6))}}if(x.rect(Q-16,j+at+6,B+32,.16*v,_,2.5),p.fillStyle=M,p.fillRect(Q-12,j+at+8+.16*v,B+24,7),s==="eclectic"||s==="palazzo"){let J=lt-12;(A+D)%2===0?x.poly([[Q-18,J],[Q+B+18,J],[U+$,J-.55*v]],_,3):(p.fillStyle=_,p.beginPath(),p.ellipse(U,J,B/2+18,.45*v,0,Math.PI,0),p.fill(),p.strokeStyle=E.ink,p.lineWidth=3,p.stroke(),x.line(Q-18,J,Q+B+18,J,3))}else if(s==="teresian")x.rect(Q-14,lt-24,B+28,12,_,2.5);else if(s==="secession"){p.fillStyle=E.gold;for(let J=0;J<3;J++)p.fillRect(U-21+J*16,lt-30,10,10);p.strokeStyle=E.ink,p.lineWidth=2;for(let J=0;J<3;J++)p.strokeRect(U-21+J*16,lt-30,10,10)}if(H||s==="eclectic"&&A===0&&D===0){let J=j+8,vt=.95*v;x.rect(Q-30,J-vt,B+60,vt,null,3);for(let Tt=0;Tt<=8;Tt++)x.line(Q-30+(B+60)*Tt/8,J-vt,Q-30+(B+60)*Tt/8,J,2);x.rect(Q-36,J,B+72,.2*v,_,3),p.fillStyle=M,p.fillRect(Q-30,J+.2*v+2,B+60,10)}}if(s==="palazzo"||s==="eclectic"){let D=g(I+o)+4;A<t-1&&x.line(0,D,u,D,2.2,ei(e,.6))}if(s==="eclectic"||s==="palazzo"){for(let D of[0,u/2])p.fillStyle=ms(e,_,.6),p.fillRect(D-9,g(I+o),18,o*v),x.line(D-9,g(I+o),D-9,g(I),1.8,ei(e,.55)),x.line(D+9,g(I+o),D+9,g(I),1.8,ei(e,.55));p.fillStyle=ms(e,_,.6),p.fillRect(u-9,g(I+o),9,o*v)}}let b=g(a+t*o);if(p.fillStyle=_,p.fillRect(0,0,u,b),s==="secession"){p.fillStyle=E.gold;for(let A=8;A<u;A+=32)p.fillRect(A,b*.3,16,16);p.strokeStyle=E.ink,p.lineWidth=2;for(let A=8;A<u;A+=32)p.strokeRect(A,b*.3,16,16)}else if(s!=="oldtown")for(let A=10;A<u;A+=26)p.fillStyle=ei(_,.72),p.fillRect(A,b*.45,12,b*.4);x.line(0,b,u,b,4),x.line(0,b*.35,u,b*.35,2),p.fillStyle=M,p.fillRect(0,b,u,.22*v);let L={tex:ji(f,!0),height:h,bayW:c,ground:a};return Vc.set(r,L),L}function If(s){if(mr[s])return mr[s];let t=512,e=$i(t,t),i=e.getContext("2d"),n=new Gn(i,s.length*13,2.4),r=Fe(s.length*99+5),a={slabs:"#cfc6ae",cobble:"#b3ab98",quay:"#e2dac4",old:"#b9ab92",hall:"#c9a66a",corso:"#bdb49e"}[s]||"#c8c0aa";i.fillStyle=a,i.fillRect(0,0,t,t);let o=ei(a,.6);if(s==="slabs"||s==="quay"||s==="corso"){let h=s==="quay"?4:6,c=t/h;for(let u=0;u<h;u++){let f=-(u%2*64);for(;f<t;){let p=s==="quay"?170.67:128;r()<.3&&(i.fillStyle=r()<.5?ei(a,.93):ms(a,"#d9b9a0",.3),i.fillRect(f+2,u*c+2,p-4,c-4)),n.line(f,u*c,f,(u+1)*c,2.2,o),f+=p}n.line(0,u*c,t,u*c,2.4,o)}}else if(s==="cobble"||s==="old"){let h=s==="old"?7:10,c=t/h;for(let u=0;u<h;u++)for(let d=0;d<h;d++){let f=d*c+u%2*c/2,p=u*c;i.fillStyle=r()<.35?ei(a,.88+r()*.08):r()<.2?ms(a,E.rose,.18):a;let x=s==="old"?5:3;for(let m of[f,f-t])i.beginPath(),i.roundRect(m+x,p+x,c-x*2,c-x*2,9),i.fill(),i.strokeStyle=o,i.lineWidth=2,i.stroke()}}else if(s==="hall"){let c=t/8;for(let u=0;u<8;u++)for(let d=0;d<8;d++)i.fillStyle=(d+u)%2?"#3a2a22":"#e9dcc0",i.fillRect(d*c,u*c,c,c)}let l=ji(e,!0);return mr[s]=l,l}function Pf(){if(mr.roof)return mr.roof;let s=256,t=$i(s,s),e=t.getContext("2d"),i=new Gn(e,5,2),n=Fe(8);e.fillStyle=E.terracotta,e.fillRect(0,0,s,s);for(let r=0;r<8;r++){for(let a=0;a<8;a++)n()<.3&&(e.fillStyle=n()<.5?ei(E.terracotta,.85):ms(E.terracotta,E.yellow,.25),e.fillRect(a*32,r*32,32,32));i.line(0,r*32,s,r*32,2.4,ei(E.terracotta,.5))}for(let r=0;r<8;r++)i.line(r*32,0,r*32,s,1.2,ei(E.terracotta,.62));return mr.roof=ji(t,!0)}function gr(s,t=E.darkBrown,e=E.gold,i=512,n=112){let r=$i(i,n),a=r.getContext("2d"),o=new Gn(a,s[0].length,4);o.rect(2,2,i-4,n-4,t,5),o.rect(10,10,i-20,n-20,null,2,e),a.fillStyle=e,a.textAlign="center",a.textBaseline="middle";let l=s[1]?n*.44:n*.56;return a.font=`${l}px Federo, serif`,Wc(a,s[0],i-40,l,"Federo, serif"),a.fillText(s[0],i/2,s[1]?n*.38:n*.52),s[1]&&(a.font=`${n*.22}px Federo, serif`,Wc(a,s[1],i-40,n*.22,"Federo, serif"),a.fillText(s[1],i/2,n*.76)),ji(r)}function Wc(s,t,e,i,n){let r=i;for(;s.measureText(t).width>e&&r>8;)r-=2,s.font=`${r}px ${n}`}function Xc(s){let i=$i(256,384),n=i.getContext("2d"),r=new Gn(n,s.length*7,3),a=(o,l,h,c,u="Federo, serif")=>{n.fillStyle=c,n.textAlign="center",n.textBaseline="middle",n.font=`${h}px ${u}`,Wc(n,o,232,h,u),n.fillText(o,256/2,l)};if(s==="hat"){n.fillStyle=E.vermilion,n.fillRect(0,0,256,384),n.fillStyle=E.ink,n.beginPath(),n.ellipse(128,215,96,22,-.08,0,7),n.fill(),n.beginPath(),n.ellipse(128,180,54,50,0,Math.PI,0),n.fill(),n.fillRect(74,178,108,30),n.fillStyle=E.cream,n.fillRect(74,190,108,12),n.strokeStyle=E.cream,n.lineWidth=4;for(let o=0;o<4;o++)n.beginPath(),n.moveTo(10,110+o*14),n.bezierCurveTo(70,90+o*14,150,130+o*10,246,96+o*16),n.stroke();a("CAPPELLI",44,46,E.cream),a("BORA",290,76,E.cream),a("restano in testa (forse)",346,22,E.ink)}else if(s==="lloyd")n.fillStyle=E.deepTeal,n.fillRect(0,0,256,384),n.fillStyle=E.yellow,n.beginPath(),n.arc(128,150,70,0,7),n.fill(),n.fillStyle=E.ink,n.beginPath(),n.moveTo(40,220),n.lineTo(216,220),n.lineTo(196,252),n.lineTo(60,252),n.fill(),n.fillRect(96,180,22,40),n.fillRect(136,172,22,48),n.fillStyle=E.vermilion,n.fillRect(96,180,22,10),n.fillRect(136,172,22,10),n.fillStyle=E.teal,n.fillRect(0,252,256,132),a("LLOYD",46,54,E.cream),a("AUSTRIACO",300,40,E.cream),a("Trieste \xB7 Bombay \xB7 Altrove",348,20,E.yellow);else if(s==="berlitz")n.fillStyle=E.cream,n.fillRect(0,0,256,384),n.fillStyle=E.vermilion,n.fillRect(0,0,256,86),n.fillStyle=E.ink,n.fillRect(0,300,256,84),n.fillStyle=E.ink,n.beginPath(),n.arc(128,170,34,0,7),n.fill(),n.fillRect(100,200,56,90),n.fillStyle=E.cream,n.beginPath(),n.arc(116,168,9,0,7),n.arc(140,168,9,0,7),n.fill(),a("BERLITZ",46,50,E.cream),a("ENGLISH \xB7 INGLESE",326,24,E.cream),a("Prof. Joyce \u2014 paga dopo",358,19,E.yellow);else if(s==="amaro")n.fillStyle=E.yellow,n.fillRect(0,0,256,384),n.fillStyle=E.ink,n.fillRect(108,120,40,150),n.fillRect(118,90,20,40),n.fillStyle=E.vermilion,n.fillRect(108,170,40,56),n.strokeStyle=E.ink,n.lineWidth=5,n.beginPath(),n.moveTo(170,150),n.bezierCurveTo(200,120,180,90,214,70),n.stroke(),a("L\u2019ULTIMA",44,44,E.ink),a("SIGARETTA",312,44,E.vermilion),a("(anche domani)",352,22,E.ink);else if(s==="volta")n.fillStyle=E.ink,n.fillRect(0,0,256,384),n.fillStyle=E.cream,n.beginPath(),n.moveTo(40,250),n.lineTo(128,130),n.lineTo(216,250),n.fill(),n.fillStyle=E.vermilion,n.beginPath(),n.arc(128,130,22,0,7),n.fill(),a("CINEMATOGRAFO",50,30,E.yellow),a("Tutto si muove!",300,34,E.cream),a("anche senza bora",344,22,E.vermilion);else{n.fillStyle=E.cream,n.fillRect(0,0,256,384),r.rect(8,8,240,368,null,4),n.fillStyle=E.ink,n.fillRect(96,40,64,50),n.fillStyle=E.yellow,n.fillRect(96,65,64,25),a("Kundmachung",130,34,E.ink,"UnifrakturMaguntia, serif"),a("AVVISO \xB7 RAZGLAS",170,22,E.ink);for(let o=0;o<9;o++)n.fillStyle=E.grey,n.fillRect(30,200+o*17,196-o%3*30,6)}return r.rect(1,1,254,382,null,4),ji(i)}function Lf(){let t=$i(256,256),e=t.getContext("2d");return e.fillStyle=E.cream,e.beginPath(),e.arc(128,128,122,0,7),e.fill(),e.strokeStyle=E.ink,e.lineWidth=9,e.stroke(),e.fillStyle=E.ink,e.font="30px Federo, serif",e.textAlign="center",e.textBaseline="middle",["XII","I","II","III","IIII","V","VI","VII","VIII","IX","X","XI"].forEach((i,n)=>{let r=n/12*6.283;e.fillText(i,128+Math.sin(r)*92,128-Math.cos(r)*92)}),ji(t)}function Nf(){let e=$i(512,128),i=e.getContext("2d"),n=Fe(3);i.fillStyle=E.gold,i.fillRect(0,0,512,128);for(let r=0;r<128;r+=8)for(let a=0;a<512;a+=8){let o=n();i.fillStyle=o<.25?"#e2c15a":o<.4?"#b58a2f":o<.5?E.teal:o<.56?E.vermilion:E.gold,i.fillRect(a+1,r+1,6,6)}i.fillStyle=E.ink;for(let r=0;r<512;r+=64)i.fillRect(r+20,40,24,48),i.fillStyle=E.cream,i.fillRect(r+26,46,12,12),i.fillStyle=E.ink;return ji(e,!0)}function Yl(s=E.vermilion,t=E.cream,e=8){let i=$i(128,64),n=i.getContext("2d");for(let r=0;r<e;r++)n.fillStyle=r%2?s:t,n.fillRect(r*128/e,0,128/e+1,64);return n.strokeStyle=E.ink,n.lineWidth=3,n.strokeRect(1,1,126,62),ji(i)}function Df(s){let t=$i(192,128),e=t.getContext("2d");if(s==="habsburg")e.fillStyle=E.black,e.fillRect(0,0,192,64),e.fillStyle=E.yellow,e.fillRect(0,64,192,64);else{e.fillStyle=E.vermilion,e.fillRect(0,0,192,128),e.fillStyle=E.white,e.beginPath(),e.moveTo(96,8),e.quadraticCurveTo(110,34,101,56),e.lineTo(91,56),e.quadraticCurveTo(82,34,96,8),e.fill();for(let i of[-1,1])e.beginPath(),e.moveTo(96,60),e.quadraticCurveTo(96+i*16,78,96+i*40,62),e.quadraticCurveTo(96+i*50,50,96+i*42,34),e.quadraticCurveTo(96+i*38,52,96+i*26,56),e.quadraticCurveTo(96+i*10,58,96,60),e.fill();e.fillRect(92,54,8,58),e.beginPath(),e.moveTo(84,118),e.lineTo(96,104),e.lineTo(108,118),e.fill(),e.fillRect(86,72,20,5)}return e.strokeStyle=E.ink,e.lineWidth=4,e.strokeRect(1,1,190,126),ji(t)}function $l(s="page"){let t=$i(128,176),e=t.getContext("2d"),i=Fe(s.length+2);if(e.fillStyle=s==="news"?"#e4dcc4":s==="ticket"?"#e9c36a":E.cream,e.fillRect(0,0,128,176),e.fillStyle=E.ink,s==="news"){e.fillRect(10,10,108,18);for(let n=0;n<14;n++)for(let r=0;r<2;r++)e.fillRect(10+r*56,38+n*9,30+i()*20,3)}else if(s==="ticket")e.font="40px Federo, serif",e.textAlign="center",e.fillText("N\xB0",64,60),e.fillText("1904",64,110),e.strokeStyle=E.ink,e.lineWidth=5,e.strokeRect(8,8,112,160);else for(let n=0;n<17;n++){let r=12;for(;r<108;){let a=6+i()*16;i()<.9&&e.fillRect(r,14+n*9,a,3),r+=a+5}}return e.strokeStyle=E.ink,e.lineWidth=4,e.strokeRect(1,1,126,174),ji(t)}function kf(){let e=$i(512,512),i=e.getContext("2d"),n=new Gn(i,4,3);i.fillStyle="#5a3a28",i.fillRect(0,0,512,512),i.fillStyle="#3d281d",i.fillRect(0,300,512,212),n.line(0,300,512,300,4);for(let r=0;r<8;r++)n.rect(r*64+6,312,52,190,"#4a3023",2.5);i.fillStyle=E.gold,i.fillRect(0,60,512,10),i.fillRect(0,240,512,10);for(let r=0;r<8;r++){let a=r*64+32;i.fillStyle=r%2?E.gold:"#8fa068",i.beginPath(),i.ellipse(a-12,130,10,26,-.5,0,7),i.fill(),i.beginPath(),i.ellipse(a+12,130,10,26,.5,0,7),i.fill(),i.beginPath(),i.ellipse(a,190,10,26,0,0,7),i.fill(),i.fillStyle=E.vermilion,i.beginPath(),i.arc(a,152,6,0,7),i.fill(),i.strokeStyle=E.ink,i.lineWidth=2,i.beginPath(),i.moveTo(a,100),i.lineTo(a,226),i.stroke()}for(let r=0;r<512;r+=32)i.fillStyle=r/32%2?E.gold:E.ink,i.fillRect(r,20,32,16),i.fillStyle=r/32%2?E.ink:E.gold,i.fillRect(r,36,32,16);return ji(e,!0)}var Gn,Vc,mr,qc=He(()=>{Tn();Oi();fs();Gn=class{constructor(t,e=1,i=3){this.c=t,this.r=Fe(e),this.lw=i,t.lineCap="round",t.lineJoin="round"}line(t,e,i,n,r=this.lw,a=E.ink){let o=this.c,l=this.r;o.strokeStyle=a,o.lineWidth=r*(.8+l()*.5);let h=Math.max(2,Math.round(Math.hypot(i-t,n-e)/40));o.beginPath(),o.moveTo(t,e);for(let c=1;c<=h;c++){let u=c/h;o.lineTo(Qt(t,i,u)+(l()-.5)*r*.7,Qt(e,n,u)+(l()-.5)*r*.7)}o.stroke()}rect(t,e,i,n,r,a=this.lw,o=E.ink){let l=this.c;r&&(l.fillStyle=r,l.fillRect(t,e,i,n)),a>0&&(this.line(t,e,t+i,e,a,o),this.line(t+i,e,t+i,e+n,a,o),this.line(t+i,e+n,t,e+n,a,o),this.line(t,e+n,t,e,a,o))}poly(t,e,i=this.lw,n=E.ink){let r=this.c;if(e&&(r.fillStyle=e,r.beginPath(),t.forEach((a,o)=>o?r.lineTo(a[0],a[1]):r.moveTo(a[0],a[1])),r.closePath(),r.fill()),i>0)for(let a=0;a<t.length;a++){let o=t[a],l=t[(a+1)%t.length];this.line(o[0],o[1],l[0],l[1],i,n)}}arch(t,e,i,n,r,a=this.lw){let o=this.c,l=i/2;o.beginPath(),o.moveTo(t,e+n),o.lineTo(t,e+l),o.arc(t+l,e+l,l,Math.PI,0),o.lineTo(t+i,e+n),o.closePath(),r&&(o.fillStyle=r,o.fill()),a>0&&(o.strokeStyle=E.ink,o.lineWidth=a,o.stroke())}},Vc=new Map;mr={}});function be(s,t){return t<64?0:9*ps(64,150,t)*ps(-22,8,s)}var Di,$e,ii,gs,ys,Aa,Vn,Ff,xs,Yc,Wn,Of,Av,Rv,Je,jl,Ra=He(()=>{Tn();Hc();fs();qc();Oi();Di={x:-.957,z:.29},$e={x0:-204,x1:166,z0:-172,z1:154},ii=-112;gs=E.yellow,ys=E.paleYellow,Aa=E.rose,Vn=E.sage,Ff=E.cream,xs=E.ochre,Yc="#b9c6c4",Wn="#e6b7a0",Of="#e4dcc6",Av=[["municipio",-14,10,-34,34,3,"palazzo",Of,{roof:"flat"}],["governo",-92,-52,-66,-40,3,"palazzo",Ff,{roof:"flat",mosaic:!0}],["stratti",-44,-20,-66,-40,4,"eclectic",ys],["lloyd",-92,-52,40,66,3,"palazzo",Of,{roof:"flat"}],["pitteri",-44,-20,40,66,4,"eclectic",Aa],["verdi",-92,-52,-100,-76,4,"eclectic",gs],["nw2",-44,-20,-100,-76,4,"teresian",Vn],["cn1",-92,-52,-166,-138,4,"teresian",ys],["cn2",-44,-20,-166,-138,4,"teresian",Wn],["cn3",-12,0,-166,-146,4,"teresian",gs],["n1",48,104,-140,-100,4,"eclectic",Yc],["cafe",112,160,-140,-100,4,"secession","#e9d9a8",{cafe:!0}],["r1",70,104,-92,-52,5,"eclectic",gs],["r2",112,160,-92,-52,4,"secession",Vn],["tergesteo",18,62,-42,-4,4,"eclectic",ys],["s1",70,104,-42,-4,4,"teresian",Wn],["s2",112,160,-42,-4,5,"eclectic",Ff],["t1",18,62,2,40,4,"teresian",xs],["t2",70,104,2,40,4,"teresian",Vn],["t3",112,160,2,40,4,"eclectic",gs],["a1",-14,8,44,62,3,"oldtown",xs],["a2",13,30,44,62,4,"oldtown",Aa],["a3",35,54,44,62,3,"oldtown",ys],["a4",59,80,44,62,4,"oldtown",Vn],["a5",85,106,44,62,3,"oldtown",Wn],["a6",112,160,44,62,4,"oldtown",xs],["b1",-14,4,67,86,4,"oldtown",Wn],["pawn",9,24,67,86,3,"oldtown",gs],["b3",29,50,67,86,4,"oldtown",Vn],["b4",55,72,67,86,3,"oldtown",Aa],["b5",77,106,67,86,4,"oldtown",ys],["b6",112,160,67,86,3,"oldtown",Wn],["c1",-14,12,91,116,3,"oldtown",Vn],["c2",17,28,91,116,4,"oldtown",xs],["c3",56,76,91,116,4,"oldtown",Wn],["c4",81,106,91,116,3,"oldtown",gs],["c5",112,160,91,116,4,"oldtown",Vn],["d1",-14,20,121,150,3,"oldtown",Aa],["d2",25,60,121,150,4,"oldtown",ys],["d3",65,106,121,150,3,"oldtown",xs],["d4",112,160,121,150,4,"oldtown",Wn],["q1",-92,-52,76,112,4,"teresian",Yc],["q2",-44,-20,76,112,4,"teresian",gs],["bn1",-96,-20,-196,-170,4,"teresian",xs],["bn2",-12,100,-196,-166,4,"teresian",Vn],["bn3",104,190,-196,-144,5,"eclectic",ys],["be1",164,190,-144,0,5,"eclectic",Aa],["be2",164,190,0,150,4,"teresian",Yc],["bs1",-92,-20,118,150,4,"teresian",Wn],["bs2",-20,190,154,180,4,"oldtown",xs,{hill:9}]],Rv=[[8,40,-142,-102,18,"solid"],[6,46,-92,-72,14,"solid"],[-300,ii,-300,-8,0,"water"],[-300,ii,8,300,0,"water"],[-300,-200,-8,8,0,"water"],[-96,-52,-128,-110,0,"water"],[-44,-20,-128,-110,0,"water"],[-112,-96,-200,-168,3,"solid"],[-112,-92,116,160,3,"solid"],[-41.5,-34.5,-3.5,3.5,3,"solid"],[18.6,21.4,-57.4,-54.6,2,"solid"],[40.2,41.6,102,106,6,"solid"],[47.4,48.8,102,106,6,"solid"]],Je={start:{x:124,z:-103},joyce:{x:128,z:-110.5},cafeFront:{x:128,z:-97},pawn:{x:16.5,z:88.6},pawnIn:{x:16.5,z:85.2},arch:{x:44.5,z:108},docker:{x:-38,z:-105.5},svevo:{x:26,z:-60},fountain:{x:-38,z:7},bridge:{x:-48,z:-104},pierEnd:{x:-188,z:0},police:{x:-70,z:12},boat:{x:-70,z:-107.5},specchi:{x:-32,z:-37},crate:{x:-30,z:-104},borsaSign:{x:86,z:-49.6},hatSign:{x:40,z:-44.4},tabak:{x:86,z:-93.6},bread:{x:45,z:64.4}},jl=class{constructor(){this.group=new Le,this.colliders=[],this.dyn=[],this.signs=[],this.ropes=[],this.batches=new Map,this.rng=Fe(1912)}add(t,e){let i=this.batches.get(t);i||this.batches.set(t,i=[]),i.push(e.index?e.toNonIndexed():e)}box(t,e,i,n,r,a,o,l=0){let h=new li(r,a,o);l&&h.rotateY(l),h.translate(e,i,n),this.add(t,h)}cyl(t,e,i,n,r,a,o,l=10){let h=new xi(a,r,o,l);h.translate(e,i,n),this.add(t,h)}wall(t,e,i,n,r,a,o,l,h=0,c=1){let u=new Te;u.setAttribute("position",new jt([e,a,i,n,a,r,n,o,r,e,a,i,n,o,r,e,o,i],3)),u.setAttribute("uv",new jt([0,h,l,h,l,c,0,h,l,c,0,c],2)),u.computeVertexNormals(),this.add(t,u)}ground(t,e,i,n,r,a=6,o=0,l=4){let h=Math.max(1,Math.ceil((i-e)/l)),c=Math.max(1,Math.ceil((r-n)/l)),u=r<=64,d=u?1:h,f=u?1:c,p=new ve(i-e,r-n,d,f);p.rotateX(-Math.PI/2),p.translate((e+i)/2,0,(n+r)/2);let x=p.attributes.position,m=p.attributes.uv;for(let g=0;g<x.count;g++){let v=x.getX(g),S=x.getZ(g);x.setY(g,be(v,S)+o),m.setXY(g,v/a,S/a)}p.computeVertexNormals(),this.add(t,p)}collider(t,e,i,n,r=20,a="solid"){this.colliders.push({x0:t,x1:e,z0:i,z1:n,h:r,kind:a})}build(){let t=this.M={stone:Pt(E.stone),white:Pt(E.white),grey:Pt(E.grey),dark:Pt(E.darkBrown),ink:Pt(E.ink),brown:Pt(E.brown),roof:Pt("#ffffff",{map:Pf()}),gold:Pt(E.gold),red:Pt(E.vermilion),green:Pt(E.green),teal:Pt(E.teal),verdigris:Pt("#7fb5a6"),wood:Pt("#9a6a42"),cream:Pt(E.cream),navy:Pt(E.navy),yellow:Pt(E.yellow),slate:Pt(E.slate)},e=i=>Pt("#ffffff",{map:If(i)});this.pv={cobble:e("cobble"),slabs:e("slabs"),quay:e("quay"),old:e("old"),hall:e("hall"),corso:e("corso")},this.buildGround(),this.buildWater();for(let i of Av)this.buildBlock(i);for(let i of Rv)this.collider(i[0],i[1],i[2],i[3],i[4],i[5]);this.buildMunicipio(),this.buildChurch(),this.buildBorsa(),this.buildArch(),this.buildFountains(),this.buildBridges(),this.buildCafe(),this.buildPawnshop(),this.buildHarbour(),this.buildStreetLife(),this.buildSkyline();for(let[i,n]of this.batches){let r=Xl(n,!1),a=new Yt(r,i);a.castShadow=!i.userData.noShadow,a.receiveShadow=!0,a.matrixAutoUpdate=!1,i.userData.layer1&&a.layers.set(1),this.group.add(a)}return this.batches.clear(),this.buildGrids(),this}buildGround(){let t=this.pv;for(let i of Object.values(t))i.userData.noShadow=!0;this.ground(t.cobble,ii,192,-198,-128),this.ground(t.cobble,-20,192,-128,-110),this.ground(t.cobble,ii,192,-110,64),this.ground(t.old,ii,192,64,182,5),this.ground(t.slabs,-96,-14,-40,40,7,.03),this.ground(t.quay,ii,-96,-168,116,7,.03),this.ground(t.quay,-200,ii,-8,8,7,0),this.ground(t.corso,-12,160,-52,-42,6,.03),this.ground(t.slabs,-12,62,-72,-52,7,.035),this.ground(t.slabs,-20,8,-142,-100,7,.03),this.ground(t.slabs,28,56,91,116,5,.03,2);let e=this.M.stone;this.wall(e,ii,-198,ii,182,-3,0,60),this.wall(e,-200,8,ii,8,-3,0,14),this.wall(e,ii,-8,-200,-8,-3,0,14),this.wall(e,-200,-8,-200,8,-3,0,3),this.wall(e,ii,-110,-20,-110,-3,0,15),this.wall(e,-20,-128,ii,-128,-3,0,15),this.wall(e,-20,-110,-20,-128,-3,0,3)}buildWater(){let t=this.seaMat=new vi({uniforms:{uTime:bi.time,uWind:bi.wind,uA:{value:new Ft(E.teal)},uB:{value:new Ft(E.deepTeal)},uC:{value:new Ft("#e9f0e4")},fogColor:{value:new Ft},fogNear:{value:1},fogFar:{value:2}},fog:!0,vertexShader:"varying vec3 vW; varying float vD; void main(){ vec4 w = modelMatrix*vec4(position,1.0); vW = w.xyz; vec4 mv = viewMatrix*w; vD = -mv.z; gl_Position = projectionMatrix*mv; }",fragmentShader:`uniform float uTime,uWind,fogNear,fogFar; uniform vec3 uA,uB,uC,fogColor; varying vec3 vW; varying float vD;
        float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
        float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
        // woodcut water: flat teal, dark cat's-paws where a gust lands, and rows of small white crests running out to sea
        float crest(vec2 uv, float sc, float dens){ vec2 g = vec2(uv.x/(2.8*sc) - uTime*0.55/sc, uv.y/(1.5*sc)); float row = floor(g.y); g.x += h(vec2(row, 3.1)); vec2 id = floor(g); vec2 f = fract(g) - 0.5; f += (vec2(h(id), h(id + 9.0)) - 0.5)*0.4; return step(abs(f.x + 1.1*f.y*f.y - 0.06), 0.055)*step(abs(f.y), 0.3)*step(h(id + 3.0), dens); }
        void main(){
          vec2 p = vW.xz; vec2 uv = vec2(dot(p, vec2(-0.957, 0.29)), dot(p, vec2(0.29, 0.957)));
          float gust = step(0.57, n(vec2(uv.x*0.022 - uTime*0.22, uv.y*0.06)));
          vec3 c = mix(uA, uB, gust*0.55);
          float near = 1.0 - smoothstep(60.0, 140.0, vD);
          float cap = max(crest(uv, 1.0, 0.22 + uWind*0.4)*near, crest(uv + 40.0, 3.4, 0.25 + uWind*0.35)*smoothstep(30.0, 90.0, vD));
          c = mix(c, uC, cap);
          c = mix(c, fogColor, smoothstep(fogNear, fogFar, vD)*0.85);
          gl_FragColor = vec4(c,1.0); }`}),e=new Yt(new ve(1400,1400),t);e.rotation.x=-Math.PI/2,e.position.set(ii-100,-1.4,0),this.group.add(e);let i=new Yt(new ve(94,18),t);i.rotation.x=-Math.PI/2,i.position.set(-66,-1.4,-119),this.group.add(i)}buildBlock([t,e,i,n,r,a,o,l,h={}]){let c=Math.floor(this.rng()*4)+1,u=Cf(o,a,l,c),d=Pt("#ffffff",{map:u.tex}),f=Math.min(be(e,n),be(i,n),be(e,r),be(i,r))+(h.hill||0),p=f,x=f+u.height,m=_=>Math.max(1,Math.round(_/(u.bayW*2))),g=h.cafe;if(g||this.wall(d,e,r,i,r,p,x,m(i-e)),this.wall(d,i,n,e,n,p,x,m(i-e)),this.wall(d,i,r,i,n,p,x,m(r-n)),this.wall(d,e,n,e,r,p,x,m(r-n)),g&&(this.cafeFacade={m:d,f:u,y0:p,y1:x,rep:m}),r>64){let _=Pt(l);this.wall(_,e,r,i,r,p-10,p,1),this.wall(_,i,n,e,n,p-10,p,1),this.wall(_,i,r,i,n,p-10,p,1),this.wall(_,e,n,e,r,p-10,p,1)}this.box(this.M.stone,(e+i)/2,x+.2,(n+r)/2,i-e+1.2,.4,r-n+1.2);let v=i-e,S=r-n;if(h.roof==="flat")this.box(this.M.stone,(e+i)/2,x+.9,(n+r)/2,v-.6,1,S-.6),this.box(this.M.grey,(e+i)/2,x+1.45,(n+r)/2,v-2,.1,S-2);else{let _=Math.min(v,S)*.36,R=o==="oldtown"?2.4:3.2,M=.7,y=e-M,b=i+M,L=n-M,A=r+M,I=e+_,D=i-_,P=n+_,U=r-_,H=x+.4,B=x+.4+R,z=new Te,j=[],q=[],$=(Q,lt,W,J)=>{j.push(...Q,...lt,...W,...Q,...W,...J);let vt=Math.abs(lt[0]-Q[0])>Math.abs(lt[2]-Q[2])?0:2,Tt=kt=>kt[vt]/4,mt=kt=>(kt[1]-H)/R*1.3;q.push(Tt(Q),mt(Q),Tt(lt),mt(lt),Tt(W),mt(W),Tt(Q),mt(Q),Tt(W),mt(W),Tt(J),mt(J))};$([y,H,A],[b,H,A],[D,B,U],[I,B,U]),$([b,H,L],[y,H,L],[I,B,P],[D,B,P]),$([b,H,A],[b,H,L],[D,B,P],[D,B,U]),$([y,H,L],[y,H,A],[I,B,U],[I,B,P]),$([I,B,U],[D,B,U],[D,B,P],[I,B,P]),z.setAttribute("position",new jt(j,3)),z.setAttribute("uv",new jt(q,2)),z.computeVertexNormals(),this.add(this.M.roof,z);let at=1+Math.floor(this.rng()*3);for(let Q=0;Q<at;Q++){let lt=Qt(I,D,this.rng()),W=Qt(P,U,this.rng());this.box(this.M.stone,lt,B+.8,W,.9,2.2,.9),this.box(this.M.dark,lt,B+2,W,1.1,.25,1.1)}}if(h.mosaic){let _=Pt("#ffffff",{map:Nf()});this.wall(_,e,r+.06,i,r+.06,x-3.4,x-1.5,6)}g||this.collider(e,i,n,r,u.height+(h.hill||0),"solid")}buildMunicipio(){let t=this.M,e=6.2+3*4.6+1.4;this.box(t.stone,-12,e+5,0,9,10,9),this.box(t.stone,-12,e+10.4,0,10.4,.8,10.4);let i=Pt("#ffffff",{map:Lf()}),n=new tr(3.1,24);n.rotateY(-Math.PI/2),n.translate(-16.56,e+5.4,0),this.add(i,n),this.box(t.ink,-16.62,e+6.2,0,.1,2,.22),this.box(t.ink,-16.62,e+5.4,.75,.1,.22,1.5),this.cyl(t.gold,-12,e+12.2,0,1.2,.5,1.6,10);for(let r of[-1,1]){this.cyl(t.verdigris,-12,e+12,r*2.4,.45,.3,2.2,8);let a=new Ee(.42,8,6);a.translate(-12,e+13.4,r*2.4),this.add(t.verdigris,a),this.box(t.verdigris,-12,e+12.7,r*1.6,.16,.16,1.4)}this.box(t.verdigris,-12,e+14.6,0,6,.3,6.5);for(let[r,a]of[[-2.6,-2.9],[2.6,-2.9],[-2.6,2.9],[2.6,2.9]])this.cyl(t.verdigris,-12+r,e+12.6,a,.18,.18,4,6);this.flag(-15.2,e+1.5,-22,"habsburg",0),this.flag(-15.2,e+1.5,22,"trieste",0);for(let r of[-16,16])this.cyl(t.red,-86,1.2,r,.9,.7,2.4,10),this.cyl(t.white,-86,9,r,.16,.12,14,8),this.flag(-86,12.6,r,r<0?"habsburg":"trieste",1),this.collider(-87,-85,r-1,r+1,3)}flag(t,e,i,n,r){let a=Ta(Pt("#ffffff",{map:Df(n),nocache:!0,side:_e}),r?.5:.35,8,0),o=new ve(r?5:3.4,r?3.2:2.2,12,4),l=new Yt(o,a);l.position.set(t+Di.x*(r?2.5:1.7),e,i+Di.z*(r?2.5:1.7)),l.rotation.y=Math.atan2(-Di.z,Di.x),l.layers.set(1),this.group.add(l),r||this.box(this.M.dark,t,e+.2,i,.12,3,.12)}buildChurch(){let t=this.M;this.box(t.stone,24,9,-122,32,18,40),this.box(t.stone,24,18.4,-122,33.4,.8,41.4),this.box(t.white,3.5,.5,-122,9,1,26),this.box(t.white,4.5,1.2,-122,7,.5,24);for(let n=0;n<6;n++){let r=-132+n*4;this.cyl(t.white,3,7.6,r,.95,.8,12.4,12),this.box(t.white,3,14.1,r,2.3,.6,2.3),this.box(t.white,3,1.7,r,2.3,.5,2.3)}this.box(t.stone,4.5,15.2,-122,7.4,1.6,25);{let n=new Te,r=[.8,16,-134.5],a=[.8,16,-109.5],o=[.8,20.2,-122],l=[8,16,-134.5],h=[8,16,-109.5],c=[8,20.2,-122],u=[...a,...r,...o,...r,...l,...c,...r,...c,...o,...h,...a,...o,...h,...o,...c];n.setAttribute("position",new jt(u,3)),n.setAttribute("uv",new jt(new Array(u.length/3*2).fill(0),2)),n.computeVertexNormals(),this.add(t.white,n)}for(let n=0;n<6;n++){let r=-132+n*4;this.cyl(t.grey,9.2,20.2,r,.35,.2,2.2,6);let a=new Ee(.34,6,5);a.translate(9.2,21.6,r),this.add(t.grey,a)}this.cyl(t.stone,26,21,-122,9.5,9.5,5,20);let e=new Ee(9.4,20,10,0,Math.PI*2,0,Math.PI/2);e.translate(26,23.4,-122),this.add(t.verdigris,e),this.cyl(t.stone,26,33.6,-122,1.2,.9,2.4,8);let i=new Ee(.7,8,6);i.translate(26,35.4,-122),this.add(t.gold,i),this.box(t.dark,7.7,4.2,-122,.3,6.4,3.4)}buildBorsa(){let t=this.M;this.box(t.stone,26,7,-82,40,14,20),this.box(t.stone,26,14.4,-82,41.2,.8,21.2),this.box(t.white,26,.5,-70.4,26,1,4);for(let r=0;r<4;r++){let a=17+r*6;this.cyl(t.white,a,6.6,-70.5,.9,.75,11.2,12),this.box(t.white,a,12.5,-70.5,2.2,.6,2.2)}this.box(t.stone,26,13.6,-70.6,24,1.4,3.4);{let r=new Te,a=[14,14.3,-68.9,38,14.3,-68.9,26,18,-68.9,14,14.3,-68.9,26,18,-68.9,26,18,-72,14,14.3,-68.9,26,18,-72,14,14.3,-72,38,14.3,-72,38,14.3,-68.9,26,18,-72,38,14.3,-68.9,26,18,-68.9,26,18,-72];r.setAttribute("position",new jt(a,3)),r.setAttribute("uv",new jt(new Array(30).fill(0),2)),r.computeVertexNormals(),this.add(t.white,r)}let e=Pt("#ffffff",{map:gr(["BORSA","B\xF6rse \xB7 Borza"],E.stone,E.ink)}),i=new ve(9,2);i.translate(26,13.6,-68.85),this.add(e,i),this.box(t.dark,26,3.4,-71.9,3.4,5.6,.3),this.cyl(t.stone,20,.35,-56,2.4,2.4,.7,12),this.cyl(t.teal,20,.72,-56,2.1,2.1,.06,12),this.cyl(t.stone,20,1.4,-56,.7,.5,2,8),this.cyl(t.grey,20,3.2,-56,.45,.3,1.7,8);let n=new Ee(.36,8,6);n.translate(20,4.3,-56),this.add(t.grey,n),this.box(t.grey,20.5,3.9,-56,.08,2.4,.08)}buildArch(){let t=this.M,e=be(44.5,104),i=Pt("#c9c2ae");this.box(i,40.9,e+2.6,104,1.5,7,2.6),this.box(i,48.1,e+2.6,104,1.5,7,2.6),this.box(i,44.5,e+7,104,9.2,1.9,2.8),this.box(t.stone,44.5,e+8.15,104,9.8,.4,3.2);let n=new kn(2.95,.55,6,14,Math.PI);n.translate(44.5,e+3.3,104),this.add(i,n);for(let o of[40.9,48.1])this.box(t.stone,o,e+5.9,104,1.8,.35,2.9);this.buildBlock(["archw",28,40.15,101.5,106.5,2,"oldtown",E.rose]),this.buildBlock(["arche",48.85,56,101.5,106.5,2,"oldtown",E.paleYellow]);let r=Pt("#ffffff",{map:gr(["ARCO DI RICCARDO","chi era Riccardo? Nessuno lo sa."],E.cream,E.ink)}),a=new ve(4.2,.95);a.translate(34.6,e+2.9,106.62),this.add(r,a)}buildFountains(){let t=this.M;this.cyl(t.stone,-38,.4,0,3.6,3.6,.8,14),this.cyl(t.teal,-38,.82,0,3.2,3.2,.06,14);let e=Fe(44);for(let r=0;r<9;r++){let a=e()*6.28,o=e()*1.6,l=.8+e()*.9,h=new $r(l,0);h.translate(-38+Math.cos(a)*o,1.2+r*.42,Math.sin(a)*o),this.add(t.grey,h)}for(let r=0;r<4;r++){let a=r/4*6.28+.6;this.cyl(t.white,-38+Math.cos(a)*1.9,2.3,Math.sin(a)*1.9,.3,.2,1.3,6);let o=new Ee(.26,6,5);o.translate(-38+Math.cos(a)*1.9,3.15,Math.sin(a)*1.9),this.add(t.white,o)}this.cyl(t.white,-38,5.6,0,.35,.22,1.6,6);let i=new Ee(.3,6,5);i.translate(-38,6.6,0),this.add(t.white,i);let n=new Ri(.5,1.4,4);n.rotateZ(1.2),n.translate(-38.6,6.1,0),this.add(t.white,n)}buildBridges(){let t=this.M;for(let[e,i,n]of[[-52,-44,t.red],[ii,-96,t.green]]){this.box(t.stone,(e+i)/2,-.3,-119,i-e,.6,18.4),this.ground(this.pv.slabs,e,i,-128,-110,6,.02);for(let r of[e+.2,i-.2]){this.box(n,r,1.05,-119,.14,.12,18),this.box(n,r,.55,-119,.1,.1,18);for(let a=0;a<=6;a++)this.box(n,r,.55,-128+a*3,.16,1.1,.16)}this.box(t.stone,(e+i)/2,-1.6,-119,1.2,2.6,2.4)}for(let e of[-109.6,-128.4])for(let i=-94;i<=-22;i+=6)i>-53&&i<-43||this.cyl(t.stone,i,.45,e,.28,.22,.9,6)}buildCafe(){let t=this.M,{m:e,f:i,y0:n,y1:r}=this.cafeFacade,a=112,o=160,l=-100,h=i.ground,c=h/i.height;this.wall(e,a,l,o,l,n+h,r,Math.round(48/(i.bayW*2)),c,1),this.wall(e,a,l,115,l,n,n+h,.5,0,c),this.wall(e,143,l,o,l,n,n+h,2.5,0,c);let u=115,d=143,f=-122,p=-100,x=5,m=kf(),g=Pt("#ffffff",{map:m,emissive:"#ffd9a0",emissiveMap:m,emissiveIntensity:.55});this.wall(g,u,f,d,f,0,x,4),this.wall(g,u,p,u,f,0,x,3),this.wall(g,d,f,d,p,0,x,3),this.ground(this.pv.hall,u,d,f,p,3.2,.05);{let _=new ve(d-u,p-f);_.rotateX(Math.PI/2),_.translate((u+d)/2,x,(f+p)/2),this.add(t.cream,_)}this.box(t.gold,129,x-.12,-111,20,.08,.5),this.box(t.gold,129,x-.12,-111,.5,.08,14);for(let _ of[115.6,124.8,133.2,142.4])this.box(t.stone,_,x/2,p-.5,1,x,1),this.collider(_-.6,_+.6,p-1.1,p+.1,6);for(let _ of[117,121.5])for(let R of[-99.2,-97.6])this.cyl(t.wood,_,3.2,R,.07,.07,6.4,5);this.box(t.wood,119.25,3.3,-98.4,5.6,.1,2),this.box(t.wood,119.25,5.6,-98.4,5.6,.1,2),this.box(t.wood,119.25,4.4,-99.2,5.2,.06,.06,0),this.collider(115,117.4,-100.5,-97.2,2),this.collider(121.1,121.9,-99.6,-97.2,2);let v=Pt("#ffffff",{map:gr(["CAFF\xC8 SAN MARCO","prossima apertura: 1914 (forse)"],E.darkBrown,E.gold,768,128)});{let _=new ve(13,2.1);_.translate(133,h+.2,l+.12),this.add(v,_)}this.box(t.dark,138.5,.6,-117,6,1.2,1.4),this.box(t.white,138.5,1.24,-117,6.3,.1,1.7),this.collider(135.3,141.7,-117.9,-116.1,1.3),this.box(t.dark,138.5,2.6,-121.6,6,3.4,.5);for(let _=0;_<7;_++)this.cyl(_%2?t.green:t.gold,136+_*.8,2.5,-121.2,.12,.08,.6,6);this.tables=[];let S=[[128,-110.5],[120,-108],[123,-115],[131,-117],[136.5,-108.5],[119,-118.5],[127.5,-104.5]];for(let[_,R]of S){this.cyl(t.white,_,.95,R,.75,.75,.08,14),this.cyl(t.ink,_,.47,R,.07,.07,.94,6),this.cyl(t.ink,_,.04,R,.4,.4,.06,8),this.collider(_-.55,_+.55,R-.55,R+.55,1),this.tables.push({x:_,z:R});for(let M of[.4,2.6,4.6]){let y=_+Math.cos(M)*1.25,b=R+Math.sin(M)*1.25;this.cyl(t.dark,y,.5,b,.24,.24,.06,8),this.cyl(t.dark,y,.25,b,.03,.2,.5,4),this.box(t.dark,y+Math.cos(M)*.22,.95,b+Math.sin(M)*.22,.05,.9,.05);let L=new kn(.2,.025,4,10,Math.PI);L.rotateY(-M+Math.PI/2),L.translate(y+Math.cos(M)*.22,1.2,b+Math.sin(M)*.22),this.add(t.dark,L)}}this.box(t.wood,117.2,1.6,-121.2,.5,3.2,.1,.2),this.cyl(t.white,118.6,.25,-120.6,.25,.22,.5,8),this.cyl(t.red,119.3,.25,-121,.25,.22,.5,8);for(let _=0;_<4;_++){let R=new Ee(.28,8,6);R.translate(119+_*7,x-.75,-111),this.add(Pt(E.cream,{emissive:"#ffe9a8",emissiveIntensity:.6}),R),this.cyl(t.gold,119+_*7,x-.3,-111,.03,.03,.6,4)}this.collider(u-1,u,f,p,6),this.collider(d,d+1,f,p,6),this.collider(u,d,f-1,f,6),this.collider(a,u-1,-140,-100,20),this.collider(d+1,o,-140,-100,20),this.collider(u-1,d+1,-140,f-1,20),this.cafeZone={x0:u,x1:d,z0:f,z1:p,ceil:x}}buildPawnshop(){let t=this.M,e=16.5,i=86,n=be(e,i+1.5);this.box(t.dark,e,n+.55,i+.55,3.6,1.1,1.1),this.box(t.wood,e,n+1.14,i+.6,3.9,.1,1.4),this.box(t.dark,e-1.75,n+1.9,i+.5,.2,2.8,1.1),this.box(t.dark,e+1.75,n+1.9,i+.5,.2,2.8,1.1),this.box(t.dark,e,n+3.2,i+.5,3.9,.3,1.3),this.box(t.ink,e,n+2.1,i+.04,3.3,2,.06),this.box(t.wood,e,n+1.9,i+.12,3.2,.06,.3),this.box(t.wood,e,n+2.55,i+.12,3.2,.06,.3),this.cyl(t.gold,e-1.2,n+2.1,i+.14,.14,.14,.3,8),this.box(t.red,e-.7,n+2.08,i+.14,.3,.26,.2),this.box(t.verdigris,e+1.2,n+2.74,i+.14,.26,.3,.2),this.cyl(t.white,e+.8,n+2.02,i+.14,.1,.07,.2,6),this.box(t.gold,e-1.1,n+2.72,i+.14,.4,.24,.1);let r=Pt("#ffffff",{map:gr(["PEGNI \xB7 B. ZANETTI","Pfandleihe \xB7 Zastavljalnica"],E.darkBrown,E.gold)}),a=new ve(3.9,.85);a.translate(e,n+3.85,i+.1),this.add(r,a),this.box(t.ink,e+2.6,n+4.4,i+.5,.06,.06,1);for(let[o,l]of[[-.22,0],[.22,0],[0,-.36]]){let h=new Ee(.17,8,6);h.translate(e+2.6+o,n+4.1+l,i+.95),this.add(t.gold,h)}this.collider(e-1.95,e+1.95,i,i+1.25,3.4),this.signs.push({id:"pawn",x:e,z:i+2.4}),this.pawnPos={x:e,y:n,z:i}}buildHarbour(){let t=this.M,e=Fe(77);for(let c=-160;c<=110;c+=9)Math.abs(c)<10||c<-108&&c>-130||this.cyl(t.ink,ii+1,.4,c,.3,.22,.8,8);for(let c=-196;c<=-118;c+=9)for(let u of[-7.2,7.2])this.cyl(t.ink,c,.4,u,.3,.22,.8,8);this.cyl(t.white,-196,2.2,0,.7,.5,4.4,10),this.cyl(t.red,-196,4.8,0,.6,.6,.8,10),this.collider(-197,-195,-1,1,5);let i=Pt("#b8894f");for(let[c,u,d]of[[-34,-102.5,1.3],[-32.6,-102.3,1],[-33.4,-101.2,1.1],[-64,-102,1.4],[-62.5,-101.6,1],[-84,-131,1.3],[-100,-90,1.5],[-101.5,-88.6,1.1],[-100,60,1.4],[-101.6,61.2,1],[-99,30,1.2]])this.box(i,c,d/2,u,d,d,d,e()*.6),this.collider(c-d/2,c+d/2,u-d/2,u+d/2,d);for(let[c,u]of[[-36.5,-101.8],[-66.5,-102.2],[-98.5,-70],[-99,-68.6],[-104,84]])this.cyl(t.wood,c,.6,u,.5,.5,1.2,10),this.cyl(t.ink,c,.9,u,.52,.52,.07,10),this.cyl(t.ink,c,.3,u,.52,.52,.07,10),this.collider(c-.5,c+.5,u-.5,u+.5,1.2);let n=[[E.ochre,E.vermilion],[E.vermilion,E.yellow],[E.yellow,E.brown],[E.rose,E.vermilion]],r=[[-70,-113.4,0],[-84,-124.5,1],[-30,-124.6,2],[-36,-113.2,3],[-106,-140,1],[-150,14,0],[-136,-15,2]];for(let[c,u,d]of r)this.boat(c,u,n[d],e);let a=new Le,o=new Yt(new li(70,7,11),t.ink);o.position.y=2,a.add(o);let l=new Yt(new li(70.2,1.2,11.2),t.red);l.position.y=-.6,a.add(l);let h=new Yt(new li(34,3.4,8),t.white);h.position.y=7.2,a.add(h);for(let c of[-7,7]){let u=new Yt(new xi(1.5,1.7,8,12),t.ink);u.position.set(c,12.5,0),a.add(u);let d=new Yt(new xi(1.56,1.6,1.6,12),t.yellow);d.position.set(c,14.6,0),a.add(d)}a.position.set(-250,0,60),a.rotation.y=.25,a.traverse(c=>{c.castShadow=!1}),this.group.add(a),this.dyn.push({update:c=>{a.position.y=Math.sin(c*.5)*.25,a.rotation.z=Math.sin(c*.4)*.01}})}boat(t,e,[i,n],r){let a=new Le,o=new sr;o.moveTo(-4.2,0),o.quadraticCurveTo(-3.6,1.2,0,1.3),o.quadraticCurveTo(3.8,1.2,4.8,.2),o.quadraticCurveTo(3.6,-1.2,0,-1.3),o.quadraticCurveTo(-3.6,-1.2,-4.2,0);let l=new sa(o,{depth:1.5,bevelEnabled:!1});l.rotateX(Math.PI/2),l.translate(0,.9,0);let h=new Yt(l,Pt(E.navy));a.add(h);let c=new Yt(new li(8.4,.16,2.5),Pt(n));c.position.y=.9,a.add(c);let u=new Yt(new xi(.09,.12,8,6),Pt(E.brown));u.position.set(.4,4.6,0),a.add(u);let d=new Te;d.setAttribute("position",new jt([-2.6,1.8,0,2.6,1.6,0,3.2,7.6,0,-2.6,1.8,0,3.2,7.6,0,-1.6,6.2,0],3)),d.setAttribute("uv",new jt([0,0,1,0,1,1,0,0,1,1,0,1],2)),d.computeVertexNormals();let f=new Yt(d,Pt(i,{side:_e}));f.position.set(.4,0,.12),a.add(f);let p=new Yt(new tr(.9,10),Pt(n,{side:_e}));p.position.set(.9,4.4,.16),a.add(p),a.position.set(t,-1.2,e),a.rotation.y=(r()-.5)*.3,a.traverse(m=>{m.isMesh&&(m.castShadow=!0)});let x=r()*6;this.group.add(a),this.dyn.push({update:(m,g,v)=>{a.position.y=-1.25+Math.sin(m*1.3+x)*.12*(.5+v),a.rotation.z=Math.sin(m*1.1+x)*.06*(.4+v),a.rotation.x=Math.sin(m*.9+x*2)*.03}})}shopSign(t,e,i,n,r,a,o,l=5.2){let h=Pt("#ffffff",{map:gr(n,r,a)}),c=new ve(l,l*.22),u=be(t,e);i==="n"?c.rotateY(Math.PI):i==="e"?c.rotateY(Math.PI/2):i==="w"&&c.rotateY(-Math.PI/2);let d=.14;c.translate(t+(i==="e"?d:i==="w"?-d:0),u+4.55,e+(i==="s"?d:i==="n"?-d:0)),this.add(h,c),o&&this.signs.push({id:o,x:t+(i==="e"?2.6:i==="w"?-2.6:0),z:e+(i==="s"?2.6:i==="n"?-2.6:0)})}awning(t,e,i,n,r=4){let a=Ta(Pt("#ffffff",{map:Yl(n,E.cream),nocache:!0,side:_e}),.12,9,1),o=new ve(r,2.2,8,3),l=new Yt(o,a);l.rotation.order="YXZ",l.rotation.y=i==="n"?Math.PI:i==="e"?Math.PI/2:i==="w"?-Math.PI/2:0,l.rotation.x=-1.05;let h=i==="e"?1:i==="w"?-1:0,c=i==="s"?1:i==="n"?-1:0;l.position.set(t+h*.95,be(t,e)+3.55,e+c*.95),l.layers.set(1),this.group.add(l)}lamp(t,e){let i=this.M,n=be(t,e);this.cyl(i.ink,t,n+2.1,e,.1,.07,4.2,6),this.cyl(i.ink,t,n+.3,e,.22,.16,.6,6),this.box(Pt(E.cream,{emissive:"#ffe2a0",emissiveIntensity:.5}),t,n+4.5,e,.42,.6,.42),this.box(i.ink,t,n+4.9,e,.6,.12,.6),this.collider(t-.2,t+.2,e-.2,e+.2,4)}column(t,e,i){let n=this.M;this.cyl(n.stone,t,1.9,e,.85,.85,3.8,14),this.cyl(n.green,t,4,e,1.05,.9,.4,14);let r=new Ri(.9,.8,14);r.translate(t,4.6,e),this.add(n.green,r),i.forEach((a,o)=>{let l=o/i.length*Math.PI*2+.4,h=new ve(1.15,1.7);h.translate(0,0,.87),h.rotateY(l),h.translate(t,2,e),this.add(Pt("#ffffff",{map:Xc(a)}),h)}),this.collider(t-.85,t+.85,e-.85,e+.85,4.5)}tree(t,e,i){let n=this.M;this.cyl(n.brown,t,1.8,e,.26,.18,3.6,6);for(let r=0;r<5;r++){let a=i()*6.28,o=1.6+i()*1.4,l=new xi(.04,.1,o,4);l.translate(0,o/2,0),l.rotateZ(.5+i()*.5),l.rotateY(a),l.translate(t,3.3,e),this.add(n.brown,l)}this.collider(t-.3,t+.3,e-.3,e+.3,3.5)}rope(t,e,i,n){let r=this.M,a=Math.max(1,Math.round(Math.hypot(i-t,n-e)/7));for(let o=0;o<=a;o++){let l=Qt(t,i,o/a),h=Qt(e,n,o/a);this.cyl(r.ink,l,.65,h,.09,.07,1.3,6);let c=new Ee(.12,6,5);c.translate(l,1.34,h),this.add(r.gold,c)}for(let o=0;o<a;o++){let l=Qt(t,i,o/a),h=Qt(e,n,o/a),c=Qt(t,i,(o+1)/a),u=Qt(e,n,(o+1)/a),d=[];for(let f=0;f<=6;f++){let p=f/6;d.push(new k(Qt(l,c,p),1.2-Math.sin(p*Math.PI)*.22,Qt(h,u,p)))}this.add(Pt("#c9b27a"),new ar(new ir(d),6,.035,4))}this.ropes.push({x0:t,z0:e,x1:i,z1:n})}laundry(t,e,i,n,r,a){this.add(this.M.ink,new ar(new nr(new k(t,r,e),new k(i,r,n)),1,.02,3));let o=Math.floor(Math.hypot(i-t,n-e)/1.1),l=[E.white,E.rose,E.vermilion,E.cream,E.slate,E.yellow];for(let h=1;h<o;h++){if(a()<.25)continue;let c=h/o,u=.6+a()*.4,d=.7+a()*.8,f=new Yt(new ve(u,d,3,4),Ta(Pt(l[Math.floor(a()*l.length)],{nocache:!0,side:_e}),.22,8,1));f.position.set(Qt(t,i,c),r-d/2,Qt(e,n,c)),f.rotation.y=Math.atan2(-(n-e),i-t),f.layers.set(1),this.group.add(f)}}buildStreetLife(){let t=Fe(2024);this.shopSign(86,-52,"s",["MACCHINE DA SCRIVERE","Schreibmaschinen \xB7 Pisalni stroji"],E.navy,E.cream,"typewriter"),this.shopSign(40,-42,"n",["CAPPELLI","H\xFCte \xB7 Klobuki"],E.vermilion,E.cream,"hats"),this.shopSign(86,-92,"n",["K.K. TABAK-TRAFIK","Tabacchi \xB7 Tobak"],E.ink,E.yellow,"tabak"),this.shopSign(45,62,"s",["PANE","Brot \xB7 Kruh"],E.brown,E.cream,"bread",3.4),this.shopSign(-32,-40,"s",["CAFF\xC8 DEGLI SPECCHI","Kaffeehaus"],E.darkBrown,E.gold,null,7),this.shopSign(-72,-40,"s",["I.R. LUOGOTENENZA","K.K. Statthalterei \xB7 C.kr. Namestni\u0161tvo"],E.stone,E.ink,"gov",8),this.shopSign(-72,40,"n",["LLOYD AUSTRIACO","\xD6sterreichischer Lloyd"],E.navy,E.gold,null,8),this.shopSign(130,-52,"s",["SARTORIA","Schneiderei \xB7 Kroja\u010D"],E.green,E.cream,"tailor"),this.shopSign(40,-4,"s",["FARMACIA","Apotheke \xB7 Lekarna"],E.cream,E.green,"pharm"),this.shopSign(-12,-80,"w",["SCUOLA BERLITZ","English \xB7 Deutsch \xB7 Fran\xE7ais"],E.cream,E.vermilion,null,6),this.shopSign(-72,-100,"s",["TEATRO","Oggi: riposo per bora"],E.vermilion,E.cream,null,6),this.shopSign(128,-42,"n",["OROLOGI","Uhren \xB7 Ure"],E.ink,E.gold,null,4);for(let[e,i,n,r]of[[30,-42,"n",E.vermilion],[50,-42,"n",E.green],[78,-52,"s",E.vermilion],[96,-52,"s",E.teal],[120,-42,"n",E.ochre],[140,-52,"s",E.vermilion],[-32,-40,"s",E.green],[-27,-100,"s",E.vermilion],[-62,-100,"s",E.ochre]])this.awning(e,i,n,r);for(let[e,i]of[[-90,-34],[-90,34],[-60,-36],[-60,36],[-22,-36],[-22,36],[0,-47],[40,-52.6],[100,-41.4],[140,-52.6],[-48,-102],[-16,-104],[-16,-134],[60,-93],[108,-99],[150,-99],[12,42],[60,42],[33,89],[58,64.5],[10,64.5],[-100,-60],[-100,-30],[-100,30],[-100,90]])this.lamp(e,i);this.column(-4,-60,["hat","lloyd","kaiser"]),this.column(66,-47,["berlitz","amaro","volta"]),this.column(-56,-104,["lloyd","hat","amaro"]),this.column(108,-96,["volta","berlitz","kaiser"]);for(let[e,i,n,r]of[[20,62.08,"s","berlitz"],[62,86.08,"s","amaro"],[8.08,76,"e","kaiser"],[80,44-.08,"n","hat"],[72.08,100,"e","volta"]]){let a=new ve(1.3,1.95);n==="n"&&a.rotateY(Math.PI),n==="e"&&a.rotateY(Math.PI/2),a.translate(e,be(e,i)+2.1,i),this.add(Pt("#ffffff",{map:Xc(r)}),a)}for(let e=52;e<=156;e+=13)Math.abs(e-108)<5||this.tree(e,-93.2,t);for(let[e,i]of[[-17,-136],[-17,-102.5],[-2,-100]])this.tree(e,i,t);this.rope(-8,-42.8,14,-42.8),this.rope(22,-51.3,60,-51.3),this.rope(72,-42.8,102,-42.8),this.rope(114,-51.3,156,-51.3),this.rope(-94,-38,-94,38),this.rope(-20,-38.6,-50,-38.6),this.rope(50,-99.2,102,-99.2);for(let[e,i,n,r]of[[13,63,13,66.5],[35,62.5,35,66.8],[59,62.5,59,66.8],[28.5,86.5,28.5,90.5],[52,86.5,52,90.5],[8.5,70,8.5+.01,84],[30,117,30,120.5],[76.5,95,80.5,95],[80.5,108,76.5,108],[12.5,100,16.5,100],[55,75,50.2,75]])this.laundry(e,i,n,r,be(e,i)+6.2+t()*2,t);for(let[e,i,n]of[[-60,-131.5,E.vermilion],[-66,-131.5,E.ochre],[-38,-131.5,E.green]]){this.box(this.M.wood,e,.5,i,3,1,1.5),this.collider(e-1.5,e+1.5,i-.75,i+.75,1.2);for(let o of[-1.4,1.4])for(let l of[-.7,.7])this.cyl(this.M.wood,e+o,1.4,i+l,.05,.05,2.8,4);let r=Ta(Pt("#ffffff",{map:Yl(n,E.cream),nocache:!0,side:_e}),.1,9,0),a=new Yt(new ve(3.4,2,8,3),r);a.rotation.x=-Math.PI/2,a.position.set(e,2.85,i),a.layers.set(1),this.group.add(a);for(let o=0;o<6;o++){let l=new Ee(.16,6,5);l.translate(e-1+o%3*.5+t()*.2,1.12,i-.3+Math.floor(o/3)*.4),this.add(o%2?Pt("#e8872e"):this.M.yellow,l)}}{let n=Pt("#ffffff",{map:Yl(E.black,E.yellow,8)});this.box(n,-74,1.4,16,1.4,2.8,1.4);let r=new Ri(1.15,.9,4);r.rotateY(Math.PI/4),r.translate(-74,3.25,16),this.add(this.M.ink,r),this.collider(-74-.7,-74+.7,16-.7,16+.7,3)}for(let[e,i]of[[-30,20],[-30,-20],[-10,-120],[28,-64],[44,112]]){let n=be(e,i);this.box(this.M.green,e,n+.45,i,2.2,.1,.6),this.box(this.M.ink,e-.9,n+.22,i,.1,.45,.5),this.box(this.M.ink,e+.9,n+.22,i,.1,.45,.5),this.collider(e-1.1,e+1.1,i-.3,i+.3,.6)}for(let e=0;e<4;e++)this.box(this.M.stone,42,be(42,117+e*.5)+.05,117+e*.5,10,.2,.5)}buildSkyline(){let t=this.M,e=Pt("#b5a58a"),i=Pt("#8f9d7c"),n=new Ee(90,14,8,0,Math.PI*2,0,Math.PI/2);n.scale(1.5,.34,.9),n.translate(70,8,235),this.add(i,n),this.box(e,40,40,215,18,12,14),this.box(e,31,47,215,8,24,8);let r=new Ri(6,5,4);r.rotateY(Math.PI/4),r.translate(31,61.5,215),this.add(t.roof,r),this.box(e,90,39,220,44,9,16);for(let c=0;c<8;c++)this.box(e,70+c*5.6,44.5,212.2,2.6,2,.8);this.cyl(e,112,41,216,7,7,13,10);let a=Pt("#a9b59a"),o=new Ee(100,16,8,0,Math.PI*2,0,Math.PI/2);o.scale(1,.55,5.2),o.translate(360,0,-40),this.add(a,o);let l=new Ee(100,16,8,0,Math.PI*2,0,Math.PI/2);l.scale(5,.5,1),l.translate(120,0,-330),this.add(a,l);let h=new Ee(100,16,8,0,Math.PI*2,0,Math.PI/2);h.scale(2.2,.3,1),h.translate(-260,0,-420),this.add(a,h);for(let c of[i,e,a])c.userData.noShadow=!0}buildGrids(){this.hash=new Map;let t=16;this.colliders.forEach(r=>{for(let a=Math.floor(r.x0/t);a<=Math.floor(r.x1/t);a++)for(let o=Math.floor(r.z0/t);o<=Math.floor(r.z1/t);o++){if(a<-20||a>14||o<-20||o>14)continue;let l=a*1e3+o,h=this.hash.get(l);h||this.hash.set(l,h=[]),h.push(r)}});let e=$e,i=2;this.gw=Math.ceil((e.x1-e.x0)/i),this.gh=Math.ceil((e.z1-e.z0)/i),this.walk=new Uint8Array(this.gw*this.gh);for(let r=0;r<this.gh;r++)for(let a=0;a<this.gw;a++){let o=e.x0+(a+.5)*i,l=e.z0+(r+.5)*i;this.walk[r*this.gw+a]=this.blocked(o,l,.75)?0:1}let n=4;this.ew=Math.ceil((e.x1-e.x0)/n)+1,this.eh=Math.ceil((e.z1-e.z0)/n)+1,this.expo=new Float32Array(this.ew*this.eh);for(let r=0;r<this.eh;r++)for(let a=0;a<this.ew;a++){let o=e.x0+a*n,l=e.z0+r*n,h=64;for(let d=2;d<=64;d+=2)if(this.blocked(o-Di.x*d,l-Di.z*d,0,!0)){h=d;break}let c=.12+.88*ps(5,46,h);o<-14&&o>-98&&Math.abs(l)<42&&(c=Math.max(c,.9)),o<-96&&(c=Math.max(c,1.05)),o<ii&&(c=1.3),l>60&&o>-14&&(c=Math.min(c,.42));let u=this.cafeZone;o>u.x0&&o<u.x1&&l<u.z1-2&&l>u.z0&&(c=.05),this.expo[r*this.ew+a]=c}}near(t,e){return this.hash.get(Math.floor(t/16)*1e3+Math.floor(e/16))||[]}blocked(t,e,i=0,n=!1){for(let r of this.near(t,e))if(!(n&&(r.kind!=="solid"||r.h<6))&&t>r.x0-i&&t<r.x1+i&&e>r.z0-i&&e<r.z1+i)return!0;return t<$e.x0||t>$e.x1||e<$e.z0||e>$e.z1}isWater(t,e){for(let i of this.near(t,e))if(i.kind==="water"&&t>i.x0&&t<i.x1&&e>i.z0&&e<i.z1)return!0;return t<-300}resolve(t,e,i=!1,n=0){let r=!1;for(let a=0;a<2;a++)for(let o of this.near(t.x,t.z)){if(i&&o.kind!=="solid"||n>o.h)continue;let l=se(t.x,o.x0,o.x1),h=se(t.z,o.z0,o.z1),c=t.x-l,u=t.z-h,d=c*c+u*u;if(!(d>=e*e))if(r=!0,d>1e-8){let f=Math.sqrt(d);t.x=l+c/f*e,t.z=h+u/f*e}else{let f=t.x-o.x0,p=o.x1-t.x,x=t.z-o.z0,m=o.z1-t.z,g=Math.min(f,p,x,m);g===f?t.x=o.x0-e:g===p?t.x=o.x1+e:g===x?t.z=o.z0-e:t.z=o.z1+e}}return t.x=se(t.x,$e.x0+1,$e.x1-1),t.z=se(t.z,$e.z0+1,$e.z1-1),r}exposure(t,e){let i=$e,n=se((t-i.x0)/4,0,this.ew-1.001),r=se((e-i.z0)/4,0,this.eh-1.001),a=Math.floor(n),o=Math.floor(r),l=n-a,h=r-o,c=this.expo,u=this.ew;return Qt(Qt(c[o*u+a],c[o*u+a+1],l),Qt(c[(o+1)*u+a],c[(o+1)*u+a+1],l),h)}ropeDist(t,e){let i=99;for(let n of this.ropes){let r=n.x1-n.x0,a=n.z1-n.z0,o=se(((t-n.x0)*r+(e-n.z0)*a)/(r*r+a*a)),l=Math.hypot(t-(n.x0+r*o),e-(n.z0+a*o));l<i&&(i=l)}return i}sight(t,e,i,n,r=2){let a=Math.ceil(Math.hypot(i-t,n-e)/.5);for(let o=1;o<=a;o++){let l=o/a,h=Qt(t,i,l),c=Qt(e,n,l);for(let u of this.near(h,c))if(u.kind==="solid"&&u.h>r&&h>u.x0-.25&&h<u.x1+.25&&c>u.z0-.25&&c<u.z1+.25)return(o-1)/a}return 1}cell(t,e){return[se(Math.floor((t-$e.x0)/2),0,this.gw-1),se(Math.floor((e-$e.z0)/2),0,this.gh-1)]}freeCell(t,e){if(this.walk[e*this.gw+t])return[t,e];for(let i=1;i<8;i++)for(let n=-i;n<=i;n++)for(let r=-i;r<=i;r++){let a=t+r,o=e+n;if(a>=0&&o>=0&&a<this.gw&&o<this.gh&&this.walk[o*this.gw+a])return[a,o]}return[t,e]}lineFree(t,e,i,n){let r=Math.ceil(Math.hypot(i-t,n-e)/1);for(let a=0;a<=r;a++){let o=a/r,[l,h]=this.cell(Qt(t,i,o),Qt(e,n,o));if(!this.walk[h*this.gw+l])return!1}return!0}path(t,e,i,n){let r=this.gw,a=this.gh,[o,l]=this.freeCell(...this.cell(t,e)),[h,c]=this.freeCell(...this.cell(i,n)),u=r*a,d=new Float32Array(u).fill(1e9),f=new Int32Array(u).fill(-1),p=new Uint8Array(u),x=[],m=(I,D)=>{x.push([D,I]);let P=x.length-1;for(;P>0;){let U=P-1>>1;if(x[U][0]<=x[P][0])break;[x[U],x[P]]=[x[P],x[U]],P=U}},g=()=>{let I=x[0],D=x.pop();if(x.length){x[0]=D;let P=0;for(;;){let U=P*2+1,H=U+1,B=P;if(U<x.length&&x[U][0]<x[B][0]&&(B=U),H<x.length&&x[H][0]<x[B][0]&&(B=H),B===P)break;[x[B],x[P]]=[x[P],x[B]],P=B}}return I},v=(I,D)=>{let P=Math.abs(I-h),U=Math.abs(D-c);return Math.max(P,U)+.414*Math.min(P,U)},S=l*r+o,_=c*r+h;d[S]=0,m(S,v(o,l));let R=!1,M=0;for(;x.length&&M++<6e4;){let[,I]=g();if(p[I])continue;if(p[I]=1,I===_){R=!0;break}let D=I%r,P=I/r|0;for(let U=-1;U<=1;U++)for(let H=-1;H<=1;H++){if(!H&&!U)continue;let B=D+H,z=P+U;if(B<0||z<0||B>=r||z>=a)continue;let j=z*r+B;if(!this.walk[j]||p[j]||H&&U&&(!this.walk[P*r+B]||!this.walk[z*r+D]))continue;let q=d[I]+(H&&U?1.414:1);q<d[j]&&(d[j]=q,f[j]=I,m(j,q+v(B,z)))}}if(!R)return[{x:i,z:n}];let y=[];for(let I=_;I!==-1;I=f[I])y.push(I);y.reverse();let b=y.map(I=>({x:$e.x0+(I%r+.5)*2,z:$e.z0+((I/r|0)+.5)*2}));b[0]={x:t,z:e},b.push({x:i,z:n});let L=[],A=0;for(;A<b.length-1;){let I=Math.min(b.length-1,A+40);for(;I>A+1&&!this.lineFree(b[A].x,b[A].z,b[I].x,b[I].z);)I--;L.push(b[I]),A=I}return L}update(t,e,i){for(let n of this.dyn)n.update(t,e,i)}}});function $c(){return Zl||(Zl=Pt("#ffffff",{nocache:!0}),Zl.vertexColors=!0),Zl}function Bf(){return Jl||(Jl=Pt("#ffffff",{nocache:!0,transparent:!0,opacity:.8,emissive:"#7fd0c8",emissiveIntensity:.35}),Jl.vertexColors=!0),Jl}function Ca(s,t=E.ink,e=E.vermilion){let i=new Mi;if(s==="boater")i.cyl(E.paleYellow,.3,.3,.03,0,.015,0,16).cyl(E.paleYellow,.17,.17,.12,0,.09,0,14).cyl(e,.175,.175,.05,0,.055,0,14);else if(s==="bowler")i.sph(t,.19,0,.04,0,1,.95,1.05).cyl(t,.27,.27,.03,0,.03,0,14).cyl(e,.195,.195,.035,0,.06,0,14);else if(s==="top")i.cyl(t,.17,.19,.34,0,.19,0,14).cyl(t,.28,.28,.03,0,.02,0,14).cyl(e,.175,.178,.05,0,.065,0,14);else if(s==="cap")i.sph(t,.21,0,.03,0,1.1,.5,1.15).box(t,.24,.025,.16,0,0,.2);else if(s==="bigcap")i.sph(t,.27,0,.04,.02,1.15,.55,1.25).box(E.ink,.3,.03,.2,0,-.02,.27).sph(e,.035,0,.19,.02);else if(s==="helmet")i.sph(E.ink,.2,0,.02,0,1,1.05,1.08).box(E.ink,.28,.025,.14,0,-.02,.2).box(E.ink,.3,.025,.12,0,-.03,-.2).cone(E.gold,.045,.2,0,.32,0).cyl(E.gold,.07,.05,.03,0,.225,0,8).sph(E.gold,.07,0,.07,.2,1,1.1,.3);else if(s==="plume"){i.cyl(t,.48,.48,.03,0,.02,0,18).sph(t,.18,0,.06,0,1,.7,1).cyl(e,.19,.19,.05,0,.06,0,12);for(let r=0;r<3;r++)i.sph(r===1?E.cream:e,.1,-.12+r*.07,.2+r*.05,-.18-r*.02,.7,2.2,.7)}else s==="saturno"?i.cyl(E.ink,.4,.4,.025,0,.02,0,18).sph(E.ink,.17,0,.04,0,1,.75,1):s==="kepi"?i.cyl(t,.16,.18,.16,0,.09,0,12).box(E.ink,.22,.02,.12,0,.01,.2).cyl(E.gold,.185,.185,.03,0,.03,0,12):s==="sailor"&&i.cyl(E.white,.2,.24,.06,0,.08,0,14).cyl(E.navy,.2,.2,.06,0,.03,0,14);let n=i.mesh();return n.userData.hatKind=s,n}function Hf(s){let t=zf[s%zf.length];return mn({...t,h:.92+s*37%10*.012,speed:1.2+s*13%7*.06,stride:.6+s*7%5*.04,extra:!0,hatCol:[E.ink,E.brown,E.violet,E.green][s%4],hatBand:[E.vermilion,E.gold,E.cream][s%3]})}function Gf(){let s=new Mi,t=E.ink;s.box(t,.42,.1,.4,0,.05,0).box(t,.4,.16,.2,0,.18,-.08).box(t,.36,.06,.3,0,.12,.04,.35);for(let r=0;r<4;r++)for(let a=0;a<9;a++)s.cyl(r===3&&a===4?E.vermilion:E.cream,.016,.016,.012,-.16+a*.04+r%2*.012,.115+r*.03,.2-r*.045,6);s.box(E.cream,.24,.012,.03,0,.1,.235),s.cyl(t,.045,.045,.52,0,.3,-.12,10,0,Math.PI/2).cyl("#c8ccd0",.06,.06,.03,-.27,.3,-.12,10,0,Math.PI/2).cyl("#c8ccd0",.06,.06,.03,.27,.3,-.12,10,0,Math.PI/2),s.cyl(E.vermilion,.05,.05,.03,-.15,.25,-.02,10).cyl(t,.05,.05,.03,.15,.25,-.02,10),s.box("#c8ccd0",.03,.14,.02,.29,.36,-.12,0,0,-.5).sph(t,.022,.33,.42,-.12),s.box(E.gold,.16,.035,.005,0,.2,.022);let e=s.mesh(),i=new Le;i.add(e);let n=new Yt(new ve(.3,.34),Pt(E.cream,{side:_e}));return n.position.set(0,.5,-.15),n.rotation.x=-.2,i.add(n),i.userData.page=n,i.scale.setScalar(1.25),i}function Vf(){let s=new Mi,t=E.ink;s.box("#7a5a3a",.5,.05,.26,0,.025,0).box(t,.1,.26,.12,.17,.18,0).box(t,.36,.09,.1,0,.31,0).box(t,.07,.16,.08,-.17,.23,0).cyl("#c8ccd0",.09,.09,.03,.25,.26,0,12,0,Math.PI/2).cyl("#c8ccd0",.008,.008,.1,-.17,.1,0,4).cyl(E.vermilion,.03,.03,.06,0,.4,0,8),s.box(E.gold,.2,.03,.005,0,.31,.053);let e=new Le;return e.add(s.mesh()),e.scale.setScalar(1.25),e}function Wf(){let s=new Mi;s.box("#b8894f",.6,.45,.45,0,.225,0).box(E.brown,.62,.05,.47,0,.1,0).box(E.brown,.62,.05,.47,0,.36,0);for(let e=0;e<3;e++)s.sph("#e8872e",.09,-.18+e*.18,.47,.02);let t=new Le;return t.add(s.mesh()),t}var Zl,Jl,Mi,mn,Ia,zf,yr,Xn,jc=He(()=>{Tn();Hc();fs();Oi();Mi=class{constructor(){this.g=[]}add(t,e){let i=t.index?t.toNonIndexed():t,n=new Ft(e),r=i.attributes.position.count,a=new Float32Array(r*3);for(let o=0;o<r;o++)a[o*3]=n.r,a[o*3+1]=n.g,a[o*3+2]=n.b;return i.setAttribute("color",new We(a,3)),i.attributes.uv||i.setAttribute("uv",new We(new Float32Array(r*2),2)),this.g.push(i),this}sph(t,e,i=0,n=0,r=0,a=1,o=1,l=1,h=12){let c=new Ee(e,h,Math.max(6,h-4));return c.scale(a,o,l),c.translate(i,n,r),this.add(c,t)}box(t,e,i,n,r=0,a=0,o=0,l=0,h=0,c=0){let u=new li(e,i,n);return l&&u.rotateX(l),h&&u.rotateY(h),c&&u.rotateZ(c),u.translate(r,a,o),this.add(u,t)}cyl(t,e,i,n,r=0,a=0,o=0,l=10,h=0,c=0){let u=new xi(i,e,n,l);return h&&u.rotateX(h),c&&u.rotateZ(c),u.translate(r,a,o),this.add(u,t)}cone(t,e,i,n=0,r=0,a=0,o=0,l=0,h=8){let c=new Ri(e,i,h);return o&&c.rotateX(o),l&&c.rotateZ(l),c.translate(n,r,a),this.add(c,t)}limb(t,e,i,n){let r=new xi(e,i,n,8);r.translate(0,-n/2,0),this.add(r,t);let a=new Ee(e,8,6);return this.add(a,t)}lathe(t,e,i=14,n=1,r=1,a=0){e[0][1]>e[e.length-1][1]&&(e=e.slice().reverse());let o=new ra(e.map(l=>new ot(l[0],l[1])),i);return o.scale(n,1,r),o.translate(0,a,0),this.add(o,t)}torus(t,e,i,n,r,a,o=0,l=0,h=pr){let c=new kn(e,i,5,12,h);return o&&c.rotateX(o),l&&c.rotateY(l),c.translate(n,r,a),this.add(c,t)}mesh(t){let e=new Yt(Xl(this.g,!1),t||$c());return e.castShadow=!0,e}};mn=s=>Object.assign({h:1,legLen:.86,legR:.075,torsoLen:.56,shoulder:.2,armLen:.62,armR:.055,headR:.2,hipW:.1,skin:E.skin,top:E.navy,bottom:E.ink,shoes:E.ink,hair:E.darkBrown,stride:.72,bounce:.035,sway:.04,arm:.6,knee:.9,legSwing:.55,lean:.04,speed:1.5,radius:.34},s),Ia={neda:mn({h:.94,top:"#7a6a58",bottom:E.vermilion,shoes:E.brown,hair:E.ink,skin:"#e3ad86",headR:.21,stride:.66,bounce:.05,arm:.75,speed:3.6,build:"neda",hat:null}),joyce:mn({h:1.12,legLen:.98,legR:.055,torsoLen:.56,shoulder:.17,armLen:.7,armR:.042,headR:.17,top:E.ink,bottom:"#59606b",shoes:E.white,hair:E.darkBrown,stride:.95,bounce:.08,sway:.09,arm:.9,knee:1.5,legSwing:.85,speed:1.7,build:"joyce",hat:null}),svevo:mn({h:.9,legLen:.66,legR:.085,torsoLen:.62,shoulder:.25,armLen:.52,headR:.22,top:"#4a4038",bottom:"#3a3430",hair:E.grey,stride:.34,bounce:.02,sway:.07,arm:.12,knee:.5,legSwing:.38,speed:1.25,build:"svevo",hat:"bowler",radius:.42}),isabel:mn({h:1.08,top:E.black,bottom:E.black,skin:"#d7e6df",headR:.19,stride:1,bounce:0,sway:.02,arm:.05,speed:1.3,build:"isabel",hat:null,ghost:!0,radius:.5}),zanetti:mn({h:.78,legLen:.56,legR:.07,torsoLen:.5,shoulder:.2,armLen:.56,headR:.25,top:"#5d6b4a",bottom:"#3d3530",hair:E.white,skin:"#e2b08e",stride:.26,bounce:.015,sway:.1,arm:.1,knee:.6,legSwing:.5,speed:1.5,build:"zanetti",hat:null}),police:mn({h:1.16,legLen:.96,legR:.085,torsoLen:.62,shoulder:.27,armLen:.66,armR:.065,headR:.19,top:"#2f4a3c",bottom:"#2c3a4a",hair:E.brown,stride:.9,bounce:.01,sway:0,arm:.05,knee:.05,legSwing:.95,speed:1.45,build:"police",hat:"helmet",radius:.42}),docker:mn({h:1.22,legLen:.8,legR:.1,torsoLen:.7,shoulder:.4,armLen:.78,armR:.09,headR:.17,top:"#3f5d78",bottom:"#5a4a3a",hair:E.ink,skin:"#d59a70",stride:.7,bounce:.05,sway:.13,arm:.35,knee:.7,legSwing:.45,speed:1.1,build:"docker",hat:"boater",radius:.5}),marija:mn({h:.98,top:E.white,bottom:"#2d4a6a",hair:E.brown,headR:.2,stride:.5,bounce:0,sway:.11,arm:0,speed:1.35,build:"marija",hat:null,radius:.45}),tonin:mn({h:.7,legLen:.72,legR:.06,torsoLen:.48,shoulder:.17,armLen:.56,headR:.24,top:"#8a6a3a",bottom:"#4a4a52",hair:E.ochre,stride:.6,bounce:.14,sway:.1,arm:1.2,knee:1.3,legSwing:.9,speed:2.9,build:"tonin",hat:"bigcap"})},zf=[{build:"gent",hat:"top",top:E.ink,bottom:"#4a4a52"},{build:"gent",hat:"bowler",top:"#5a4a3a",bottom:"#3a3430"},{build:"lady",hat:"plume",top:"#7a3f5a",bottom:"#7a3f5a"},{build:"lady",hat:"plume",top:E.teal,bottom:E.teal},{build:"gent",hat:"sailor",top:E.white,bottom:E.navy},{build:"gent",hat:"kepi",top:"#7f9fb5",bottom:"#7f9fb5"},{build:"priest",hat:"saturno",top:E.ink,bottom:E.ink},{build:"lady",hat:"plume",top:E.ochre,bottom:"#5a4a3a"},{build:"gent",hat:"boater",top:E.cream,bottom:E.grey}];yr=class{constructor(t,e){this.def=t,this.id=e;let i=t,n=i.h;this.root=new Le,this.root.scale.setScalar(n);let r=i.legLen/2,a=i.legLen/2,o=i.legLen+.05;this.hipY=o,this.h=(o+i.torsoLen+i.headR*2)*n;let l=i.ghost?Bf():$c(),h=this.body=new Le;h.position.y=o,this.root.add(h);let c=this.torso=new Le;h.add(c);let u=this.head=new Le;u.position.y=i.torsoLen+.03,c.add(u);let d=(x,m,g,v)=>{let S=new Le;return S.position.set(m,g,v),x.add(S),S};this.armL=d(c,-i.shoulder-i.armR*.6,i.torsoLen*.9,0),this.armR=d(c,i.shoulder+i.armR*.6,i.torsoLen*.9,0),this.foreL=d(this.armL,0,-i.armLen/2,0),this.foreR=d(this.armR,0,-i.armLen/2,0),this.legL=d(h,-i.hipW,0,0),this.legR=d(h,i.hipW,0,0),this.shinL=d(this.legL,0,-r,0),this.shinR=d(this.legR,0,-r,0),this.hatSlot=d(u,0,i.headR*1.72,0),this.carrySlot=d(c,0,i.torsoLen*.42,.34),this.handSlot=d(this.foreR,0,-i.armLen/2-.04,.02);let f=i.sleeve||i.top,p=i.bottom;for(let x of["L","R"])if(this["arm"+x].add(new Mi().limb(f,i.armR*1.25,i.armR*1.05,i.armLen/2).mesh(l)),this["fore"+x].add(new Mi().limb(f,i.armR*1.05,i.armR*.9,i.armLen/2-.03).sph(i.gloves||i.skin,i.armR*1.5,0,-i.armLen/2,0).mesh(l)),!i.ghost){if(i.build==="neda"){let m=new Mi().limb(E.ink,i.legR*.8,i.legR*.7,.17).sph(i.shoes,i.legR*1.25,0,-.17,.07,1,.7,2).mesh(l);m.position.y=.18-a,this["shin"+x].add(m);continue}this["leg"+x].add(new Mi().limb(p,i.legR*1.25,i.legR,r).mesh(l)),this["shin"+x].add(new Mi().limb(i.socks||p,i.legR,i.legR*.8,a-.04).sph(i.shoes,i.legR*1.25,0,-a+.01,.07,1,.7,2).mesh(l))}this.buildBody(l),this.buildHead(l),i.hat&&this.setHat(Ca(i.hat,i.hatCol||E.ink,i.hatBand||E.vermilion)),this.phase=Math.random()*6,this.speed=0,this.mode="idle",this.t=Math.random()*10,this.talk=0,this.lean={x:0,z:0},this.blend={},this.yaw=0,this.wob=0,this.mouthBase=this.mouth?this.mouth.scale.y:1}setHat(t){this.hat&&this.hatSlot.remove(this.hat),this.hat=t,t&&(t.position.set(0,0,0),t.rotation.set(0,0,0),this.hatSlot.add(t))}takeHat(){let t=this.hat;return t&&(this.hatSlot.remove(t),this.hat=null),t}buildBody(t){let e=this.def,i=new Mi,n=new Mi,r=e.torsoLen,a=e.shoulder,o=e.build;if(o==="neda"){i.lathe(e.top,[[.17,-.02],[.24,.02],[.22,r*.5],[.26,r*.86],[.12,r+.02],[0,r+.02]],12,1,.78),i.box(E.cream,.1,.3,.05,0,r*.62,.17).sph(E.ink,.022,.09,r*.5,.2).sph(E.ink,.022,.09,r*.3,.2),n.lathe(e.bottom,[[.2,.06],[.27,-.18],[.36,-.62],[.4,-.76],[0,-.76]],14,1,.9),n.lathe(E.cream,[[.385,-.66],[.405,-.7],[.405,-.74]],14,1,.9).lathe(E.ink,[[.39,-.69],[.41,-.705]],14,1,.9),n.box(E.cream,.26,.5,.02,0,-.34,.265,-.2);for(let h=0;h<4;h++)n.box(h%2?E.ink:E.vermilion,.26,.035,.025,0,-.2-h*.1,.24+h*.022,-.2)}else if(o==="joyce")i.lathe(e.top,[[.12,-.3],[.15,-.02],[.13,r*.45],[.19,r*.88],[.08,r+.02],[0,r+.02]],10,1,.7),i.box(E.white,.09,.22,.04,0,r*.72,.105).box(E.vermilion,.16,.06,.04,0,r*.93,.12).sph(E.vermilion,.03,0,r*.93,.14),n.sph(e.bottom,.14,0,0,0,1,.8,.8);else if(o==="svevo")i.sph(e.top,.36,0,r*.42,.03,1,.98,.95).lathe(e.top,[[.3,-.34],[.36,0],[.3,r*.8],[.14,r+.03],[0,r+.03]],12,1,.92),i.lathe("#7a5a3a",[[.17,r*.86],[.22,r*.96],[.15,r+.06]],12,1,.95),i.sph(E.gold,.025,.02,r*.6,.345).sph(E.gold,.025,.02,r*.38,.37).sph(E.gold,.025,.02,r*.16,.36),n.sph(e.bottom,.2,0,-.02,0,1.2,.7,1);else if(o==="isabel")i.lathe(e.top,[[.12,0],[.2,r*.3],[.26,r*.8],[.1,r+.02],[0,r+.02]],12,1,.8),i.sph(e.top,.17,-.27,r*.8,0,1,1.2,1).sph(e.top,.17,.27,r*.8,0,1,1.2,1),i.sph(E.cream,.05,0,r*.92,.17,1.4,1,.6),n.lathe(e.bottom,[[.13,.05],[.3,-.2],[.52,-.62],[.62,-.84],[.56,-.9],[0,-.82]],16,1,1),n.lathe("#3b3550",[[.61,-.8],[.64,-.86]],16);else if(o==="zanetti")i.lathe(e.top,[[.2,-.1],[.25,.1],[.22,r*.7],[.12,r],[0,r]],10,1,.9),i.box(E.white,.12,.22,.04,0,r*.7,.18).sph(E.gold,.02,.06,r*.3,.235).sph(E.gold,.02,.06,r*.5,.225),i.torus(E.gold,.06,.012,.13,r*.36,.2,0,0,Math.PI),n.sph(e.bottom,.2,0,0,0,1.1,.7,.9);else if(o==="police"){i.lathe(e.top,[[.22,-.22],[.25,0],[.24,r*.4],[.33,r*.85],[.14,r+.03],[0,r+.03]],12,1,.82);for(let h=0;h<5;h++)i.sph(E.gold,.026,0,r*(.12+h*.17),.21+h*.012);i.box(E.ink,.54,.07,.42,0,0,0).box(E.gold,.08,.09,.04,0,0,.21),i.lathe(E.vermilion,[[.15,r*.96],[.16,r+.07]],10,1,.9).box(E.gold,.14,.05,.12,-a-.04,r*.96,0).box(E.gold,.14,.05,.12,a+.04,r*.96,0),n.sph(e.bottom,.2,0,0,0,1.2,.7,.9),n.box(E.ink,.04,.9,.05,-.3,-.35,-.05,.25).box(E.gold,.07,.12,.08,-.3,.06,.06)}else if(o==="docker"){i.lathe(e.top,[[.2,-.06],[.24,.05],[.3,r*.5],[.5,r*.9],[.16,r+.02],[0,r+.02]],12,1,.66);for(let h=0;h<5;h++)i.lathe(E.cream,[[.26+h*.045,r*(.2+h*.14)],[.275+h*.045,r*(.25+h*.14)]],12,1,.67);i.sph("#c9b48a",.3,.36,r+.12,-.08,1.3,.8,.9),n.sph(e.bottom,.22,0,0,0,1.15,.7,.9)}else o==="marija"?(i.lathe(e.top,[[.17,0],[.2,r*.4],[.24,r*.82],[.1,r+.02],[0,r+.02]],12,1,.8),i.lathe(E.ink,[[.19,.02],[.215,r*.42],[.2,r*.56]],12,1.02,.82),i.sph(e.top,.14,-.25,r*.78,0,1,1.1,1).sph(e.top,.14,.25,r*.78,0,1,1.1,1),i.sph(E.vermilion,.04,0,r*.9,.2),n.lathe(e.bottom,[[.2,.06],[.36,-.2],[.48,-.66],[.5,-.76],[0,-.76]],16),n.box(E.white,.34,.6,.02,0,-.38,.38,-.25).lathe(E.vermilion,[[.49,-.66],[.505,-.7]],16)):o==="tonin"?(i.lathe(e.top,[[.15,-.08],[.18,.1],[.19,r*.8],[.09,r],[0,r]],10,1,.8),i.box("#c9b48a",.3,.3,.14,.2,.02,.06).box(E.cream,.26,.06,.12,.2,.19,.06).box(E.brown,.05,r*1.15,.03,.02,r*.5,.16,0,0,.6),n.sph(e.bottom,.17,0,0,0,1.1,.7,.9)):o==="lady"?(i.lathe(e.top,[[.14,0],[.17,r*.4],[.22,r*.82],[.1,r+.02],[0,r+.02]],10,1,.8),i.sph(E.cream,.15,0,r*.3,.2,1.2,.8,.8),n.lathe(e.bottom,[[.17,.05],[.24,-.25],[.2,-.7],[.24,-.8],[0,-.8]],12)):o==="priest"?(i.lathe(e.top,[[.2,0],[.22,r*.5],[.24,r*.84],[.1,r+.02],[0,r+.02]],10,1,.8).box(E.white,.1,.04,.03,0,r*.98,.1),n.lathe(e.bottom,[[.2,.05],[.26,-.3],[.34,-.8],[0,-.8]],12)):(i.lathe(e.top,[[.2,-.3],[.21,0],[.2,r*.45],[.25,r*.86],[.1,r+.02],[0,r+.02]],10,1,.75),i.box(E.white,.08,.16,.04,0,r*.8,.13),n.sph(e.bottom,.17,0,0,0,1.1,.7,.9));let l=e.ghost?Bf():$c();this.torsoMesh=i.mesh(l),this.torso.add(this.torsoMesh),this.hipMesh=n.mesh(l),this.body.add(this.hipMesh)}buildHead(t){let e=this.def,i=new Mi,n=e.headR,r=e.build,a=e.skin,o=E.ink,l=(d=n*1.05,f=n*.36,p=.028)=>{i.sph(o,p,-f,d,n*.88).sph(o,p,f,d,n*.88)},h=n*.62,c=n*.86;if(i.cyl(a,n*.3,n*.3,.1,0,0,0,8),r==="neda")i.sph(a,n,0,n,0,.95,1.02,.95),l(n*1.04,n*.4,.023),i.sph(a,.022,0,n*.8,n*.95),h=n*.44,c=n*.8,i.sph(E.ink,n*1.04,0,n*1.08,-.03,1,.98,1),i.sph(E.ochre,n*1.1,0,n*1.2,-.085,1.02,.82,.98).cone(E.ochre,.1,.2,0,n*.45,-n*1,-2.4);else if(r==="joyce")i.sph(a,n,0,n*1.05,0,.82,1.18,.9).sph(a,n*.5,0,n*.28,n*.32,.8,1,1.1),l(n*1.12,n*.34,.02),i.cone(a,.035,.12,0,n*.92,n*.92,1.9),i.torus(o,.055,.009,-n*.34,n*1.12,n*.84).torus(o,.055,.009,n*.34,n*1.12,n*.84).box(o,.06,.01,.01,0,n*1.14,n*.86),i.box(e.hair,.13,.025,.03,0,n*.7,n*.84),i.sph(e.hair,n*1,0,n*1.7,-.05,.92,.62,1.02),h=n*.55;else if(r==="svevo")i.sph(a,n,0,n,0,1,1,.96),l(n*1.1,n*.34,.024),i.sph(a,.06,0,n*.9,n*.98),i.sph(o,.1,-.07,n*.68,n*.84,1.2,.5,.5).sph(o,.1,.07,n*.68,n*.84,1.2,.5,.5),i.box(o,.1,.02,.02,-n*.36,n*1.25,n*.86,0,0,.3).box(o,.1,.02,.02,n*.36,n*1.25,n*.86,0,0,-.3),i.sph(e.hair,n*.98,0,n*.98,-.05,1.02,.7,.9),h=n*.5,i.cyl(E.white,.012,.012,.11,n*.3,n*.5,n*.98,6,1.4);else if(r==="isabel")i.sph(a,n,0,n,0,.9,1.08,.92),i.sph(o,.036,-n*.36,n*1.05,n*.82,1,1.4,1).sph(o,.036,n*.36,n*1.05,n*.82,1,1.4,1),i.cone(a,.03,.09,0,n*.88,n*.9,1.8),i.sph(E.black,n*1.14,0,n*1.12,-.05,1,.95,1.05).cyl(E.black,n*1.3,n*1.25,.03,0,n*1.25,.02,14,.5),i.lathe("#2a2438",[[n*1.1,n*1.5],[n*1.25,n*.6],[n*1.5,-n*1.2]],12,1,1);else if(r==="zanetti")i.sph(a,n,0,n,0,1.1,.95,1),l(n*.98,n*.4,.022),i.sph("#d9907a",.075,0,n*.8,n*1,1,1.2,1),i.cyl(E.ink,.06,.07,.09,n*.4,n*.98,n*.98,8,Math.PI/2).cyl("#cfe8e8",.055,.055,.01,n*.4,n*.98,n*1.2,8,Math.PI/2),i.cyl(E.green,n*1.02,n*1.02,.025,0,n*1.32,0,12).box(E.green,n*1.6,.02,n*.8,0,n*1.3,n*1.1,.25),i.sph(e.hair,.1,-n*.95,n*.95,-.02,.6,1,1).sph(e.hair,.1,n*.95,n*.95,-.02,.6,1,1),h=n*.45;else if(r==="police"){i.sph(a,n,0,n,0,1,1.05,.96).sph(a,n*.6,0,n*.35,n*.1,1.3,.8,1),l(n*1.12,n*.36,.022),i.sph("#d9907a",.05,0,n*.92,n*.96);for(let d of[-1,1])i.sph(e.hair,.09,d*.09,n*.68,n*.86,1.4,.55,.6).cone(e.hair,.04,.2,d*.23,n*.84,n*.74,0,-d*.5);i.box(o,.11,.028,.02,-n*.36,n*1.28,n*.86,0,0,-.35).box(o,.11,.028,.02,n*.36,n*1.28,n*.86,0,0,.35),h=n*.46}else if(r==="docker")i.sph(a,n,0,n,0,1,1,1).sph(a,n*.9,0,n*.4,.02,1.25,.8,1),l(n*1.1,n*.4,.022),i.sph(a,.055,0,n*.9,n*.98),i.sph(o,n*.8,0,n*.45,n*.3,1.2,.5,.7),i.sph(e.hair,n*1,0,n*1.12,-.03,1,.8,1),h=n*.5;else if(r==="marija"){i.sph(a,n,0,n,0,1,1,.95),l(n*1.02,n*.38,.028),i.sph(a,.04,0,n*.84,n*.95),i.sph("#d98b7a",.05,-n*.6,n*.75,n*.66).sph("#d98b7a",.05,n*.6,n*.75,n*.66),i.sph(E.white,n*1.1,0,n*1.12,-.04,1.03,.9,1.03).cone(E.white,.12,.26,0,n*.5,-n*.9,-2.5),i.torus(E.cream,.13,.04,0,n*2.02,0,Math.PI/2).cyl("#b8894f",.34,.42,.16,0,n*2.16,0,14);for(let d=0;d<6;d++)i.sph(d%2?"#d9a55a":"#c98a3a",.12,Math.cos(d*1.05)*.22,n*2.3,Math.sin(d*1.05)*.22,1.3,.7,.9);i.sph("#d9a55a",.13,0,n*2.38,0,1.4,.7,.9)}else if(r==="tonin"){i.sph(a,n,0,n,0,1,.95,.95),l(n*.9,n*.4,.03),i.sph(a,.04,0,n*.74,n*.94);for(let d=0;d<5;d++)i.sph("#c98a5a",.014,(d-2)*.05,n*(.72+d%2*.1),n*.9);i.sph(a,.07,-n*.98,n*.9,0,.5,1,1).sph(a,.07,n*.98,n*.9,0,.5,1,1),i.sph(e.hair,n*.98,0,n*1.08,-.04,1,.8,1),h=n*.45}else i.sph(a,n,0,n,0,.95,1.02,.95),l(n*1.05,n*.36,.022),i.sph(a,.04,0,n*.86,n*.95),r==="gent"&&i.sph(e.hair,.08,0,n*.66,n*.86,1.6,.5,.5),i.sph(e.hair,n*1,0,n*1.1,-.04,1,.85,1),r==="lady"&&i.sph(e.hair,n*.6,0,n*1.5,-.1);this.head.add(i.mesh(t));let u=new Yt(new Ee(.035,8,6),Pt("#3a1a16"));if(u.position.set(0,h,c),u.scale.set(1.3,.25,.5),r==="neda"&&(u.material=Pt("#a8372c"),u.scale.set(.85,.3,.5)),this.head.add(u),this.mouth=u,r==="isabel"){let d=new Yt(new Ri(.035,.12,6),Pt("#ffd36a",{emissive:"#ffb030",emissiveIntensity:1.5}));d.position.set(0,.16,0),this.handSlot.add(d),this.flame=d;let f=new Yt(new xi(.014,.014,.2,6),Pt(E.cream));f.position.y=.02,this.handSlot.add(f)}if(r==="joyce"){let d=new Yt(new xi(.012,.016,.95,5),Pt(E.brown));d.position.set(0,-.4,.05),d.castShadow=!0,this.caneSlot=new Le,this.caneSlot.add(d),this.handSlot.add(this.caneSlot)}if(r==="tonin"){let d=new Yt(new ve(.34,.26),Pt(E.cream,{side:_e}));d.position.set(0,.08,0),this.foreL.children[0]&&this.foreL.add(d),d.position.y=-this.def.armLen/2-.12,this.paper=d}}update(t,e={}){let i=this.def,n=i.build;this.t+=t;let r=e.speed??this.speed,a=e.mode||this.mode,o=r>.15&&a!=="sit"&&a!=="fall",l=o?se(r/i.speed,.3,1.8):0;this.amp=Ne(this.amp??0,o?1:0,9,t),o&&(this.phase+=r*t/(i.stride*i.h*2)*pr);let h=this.phase,c=Math.sin(h),u=Math.cos(h),d=this.amp,f=this.t,p=this.body,x=this.torso,m=this.head,g=this.armL,v=this.armR,S=this.foreL,_=this.foreR,R=this.legL,M=this.legR,y=this.shinL,b=this.shinR,L=this.hipY+Math.abs(u)*i.bounce*d-i.bounce*d,A=c*i.sway*d,I=i.lean*d*(.5+l*.5),D=c*.12*d,P=0,U=0,H=-A*.6,B=c*i.legSwing*d,z=-c*i.legSwing*d,j=Math.max(0,-u)*i.knee*d*(c>0?.4:1),q=Math.max(0,u)*i.knee*d*(c<0?.4:1),$=-c*i.arm*d,at=c*i.arm*d,Q=.08,lt=-.08,W=-.25-.3*d,J=-.25-.3*d,vt=0,Tt=0,mt=0,kt=0,ye=1-d,Ht=Math.sin(f*1.7)*.012;if(L+=Ht*ye,P+=Math.sin(f*.6)*.04*ye,U+=Math.sin(f*.37)*.25*ye,n==="joyce"){if(vt=-Math.max(0,c)*.5*d,Tt=Math.max(0,-c)*.5*d,Q=.3+Math.max(0,c)*.7*d,lt=-.2,at=-.5*d+c*.2*d,A*=1.6,H=Math.sin(h*2)*.12*d,W=-.9*d-.2,a==="jig"){let nt=Math.sin(f*9);vt=-Math.max(0,nt)*.9,Tt=Math.max(0,-nt)*.9,B=Math.max(0,nt)*.7,z=Math.max(0,-nt)*.7,j=Math.max(0,nt)*1.4,q=Math.max(0,-nt)*1.4,Q=1.2+nt*.5,lt=-1.2+nt*.5,L+=Math.abs(nt)*.1,A=nt*.15,H=-nt*.2}}else if(n==="svevo")$=.5,at=.5,Q=-.25,lt=.25,W=.5,J=.5,U+=Math.sin(f*.9)>.92?1.2:0,I=.1+.03*c*d,a==="smoke"&&(at=-1.5,lt=-.2,J=-2+Math.sin(f*2)*.2);else if(n==="isabel")L=this.hipY+.14+Math.sin(f*1.3)*.07,A=Math.sin(f*.8)*.05,I=-.06*d,$=-.9,at=-1.15,W=-1.1,J=-.9,Q=-.3,lt=.25,H=Math.sin(f*.5)*.14,P=.08,this.hipMesh.rotation.z=Math.sin(f*1.1)*.06+(e.windLocal?.x||0)*.12,this.hipMesh.rotation.x=Math.sin(f*.9)*.05-d*.12,this.flame&&this.flame.scale.set(1+Math.sin(f*17)*.2,1+Math.sin(f*23)*.3,1);else if(n==="zanetti")kt=d*1.2,B*=.4,z*=.4,vt=-Math.max(0,c)*.5*d,Tt=Math.max(0,-c)*.5*d,I=.32,P=-.2,$=-.9,at=-.9,Q=-.45,lt=.45,W=-1+Math.sin(f*6)*.12,J=-1-Math.sin(f*6)*.12,L-=.03;else if(n==="police")j=0,q=0,B=Math.max(-.2,c)*1*d,z=Math.max(-.2,-c)*1*d,$=0,at=0,W=0,J=0,Q=.03,lt=-.03,I=-.06,A=0,D=0,H=0,U=Math.round(Math.sin(f*.5))*.5*ye,P=-.08,L=this.hipY+Math.abs(c)*.03*d,a==="whistle"&&(at=-2,J=-1.6,I=.05);else if(n==="docker")A*=1.5,D=c*.25*d,at=-2.6,lt=-.3,J=-.9,$=-c*.4*d,Q=.3,W=-.2,H=-A,I=.06;else if(n==="marija")Q=.75,lt=-.75,$=.25,at=.25,W=-1.9,J=-1.9,A=0,this.hipMesh.rotation.z=c*i.sway*d*1.6,this.hipMesh.rotation.y=u*.2*d,H=0,P=0,U*=.3,I=0,D=0;else if(n==="tonin"){let nt=Math.abs(Math.sin(h*.5));L=this.hipY+nt*i.bounce*1.6*d,$=-2.7+Math.sin(f*7)*.25,Q=.25,W=-.3,I=.18*d,B=c*1*d,z=Math.sin(h-.9)*-.9*d}else n==="neda"?(I=.08*d+(e.windS||0)*.1,Q=.14,lt=-.14,this.hipMesh.rotation.z=c*.05*d,this.hipMesh.rotation.x=-(e.windLocal?.z||0)*.14-d*.08):n==="lady"&&(B*=.35,z*=.35,$=-.7,at=-.7,Q=-.45,lt=.45,W=-1.3,J=-1.3,this.hipMesh.rotation.z=c*.05*d);if(a==="carry"&&($=-.75,at=-.75,Q=-.32,lt=.32,W=-1.05,J=-1.05,I=-.16+c*.03,A*=1.8,L-=.05,j+=.25,q+=.25,B=B*.6-.12,z=z*.6-.12),a==="brace"&&(L-=.2,B=-.7,z=.5,j=.9,q=.5,I=.5,$=-2.3,Q=-.3,W=-1.5,at=-.4,P=-.3,vt=-.15,Tt=.15),a==="bracecarry"&&(L-=.24,B=-.6,z=.5,j=.9,q=.6,I=.35,$=-.9,at=-.9,Q=-.32,lt=.32,W=-1.2,J=-1.2,P=-.25),a==="rope"&&(at=-1.3,lt=-.9,J=-.6,I+=.12),a==="sit"&&(L=.5/i.h+.06,B=1.5,z=1.5,j=1.5,q=1.5,I=.06,$=-.7,at=-.6,W=-.9,J=-1.1,vt=-.12,Tt=.12,n==="joyce"&&(z=1.75,Tt=-.35,q=1.2)),a==="type"&&(L=.5/i.h+.06,B=1.5,z=1.5,j=1.5,q=1.5,I=.3,$=-1.1+Math.sin(f*19)*.1,at=-1.1+Math.sin(f*23+1)*.1,W=-.6+Math.sin(f*19)*.3,J=-.6+Math.sin(f*23)*.3,P=.25),a==="gossip"&&(I=.3,P=-.1,U=Math.sin(f*3.1)*.2,at=-1.4,lt=-.2,J=-1.7+Math.sin(f*8)*.2),a==="fall"){let nt=se((e.fallT??0)*2.2);p.rotation.x=Ne(p.rotation.x,-1.45*nt,14,t),L=Qt(this.hipY,.22,nt),$=-2.6,at=-2.4,Q=.9,lt=-.9,B=-.6+Math.sin(f*14)*.5,z=.4-Math.sin(f*14)*.5,j=.8,q=.3}else p.rotation.x=Ne(p.rotation.x,0,8,t);if(a==="chase"&&($=-1.6,at=-1.6,W=-.2,J=-.2,I=.35,Q=-.15,lt=.15),a==="shake"&&(at=-2.6,lt=-.3,J=-.8+Math.sin(f*13)*.5,I=.1),a==="cower"&&(L-=.25,I=.55,$=-2.8,at=-2.8,Q=-.5,lt=.5,W=-1.6,J=-1.6,j=1,q=1,B=.8,z=.8,P=.4),a==="wave"&&(at=-2.8,lt=-.35+Math.sin(f*7)*.35,J=-.3),a==="give"&&(at=-1.35,J=-.25,I=.12),this.talkA=Ne(this.talkA??0,this.talk>0?1:0,10,t),this.talkA>.01&&a!=="carry"&&a!=="sit"||this.talkA>.01&&a==="sit"){let nt=this.talkA,dt=Math.sin(f*5.3),Rt=Math.sin(f*3.7+1);n==="police"?(at=Qt(at,-1.5+dt*.1,nt),J=Qt(J,-.2,nt),P=Qt(P,.12*Rt,nt)):n==="marija"?H=Qt(H,.2*Rt,nt):a!=="carry"&&(at=Qt(at,-.9+dt*.35,nt),lt=Qt(lt,-.35+Rt*.2,nt),J=Qt(J,-1.3+Rt*.4,nt),n!=="tonin"&&n!=="docker"&&n!=="isabel"&&($=Qt($,-.6-Rt*.3,nt),W=Qt(W,-1.2+dt*.4,nt)),P=Qt(P,dt*.08,nt),H=Qt(H,Rt*.1,nt))}if(this.mouth){let nt=this.talk>0?.35+Math.abs(Math.sin(f*13)*Math.sin(f*5.1))*1.3:.25;this.mouth.scale.y=Ne(this.mouth.scale.y,nt,25,t)}this.talk=Math.max(0,this.talk-t);let Jt=e.windLocal,le=n==="docker"||n==="isabel";this.lean.x=Ne(this.lean.x,Jt&&!le?-Jt.z*.34:0,4,t),this.lean.z=Ne(this.lean.z,Jt&&!le?Jt.x*.34:0,4,t);let K=(nt,dt,Rt,_t=16)=>{nt.rotation[dt]=Ne(nt.rotation[dt],Rt,_t,t)};if(p.position.y=Ne(p.position.y,L,18,t),p.rotation.y=Ne(p.rotation.y,kt,8,t),K(x,"x",I+this.lean.x),K(x,"z",A+this.lean.z),K(x,"y",D),K(m,"x",P-this.lean.x*.6),K(m,"y",U,6),K(m,"z",H-this.lean.z*.5),K(R,"x",-B),K(M,"x",-z),K(R,"z",vt),K(M,"z",Tt),K(y,"x",j),K(b,"x",q),K(g,"x",$),K(v,"x",at),K(g,"z",Q),K(v,"z",lt),K(S,"x",W),K(_,"x",J),this.hat){let nt=e.windS||0;this.hat.rotation.z=Math.sin(f*11)*.06*nt,this.hat.rotation.x=-.05-Math.sin(f*7)*.05*nt}}},Xn=class{constructor(t,e,i=7,n=.14,r=.12,a={}){this.n=i,this.seg=n,this.w=r,this.o=a,this.pts=[];for(let l=0;l<i;l++)this.pts.push(new k);this.geo=new Te,this.pos=new Float32Array(i*2*3),this.geo.setAttribute("position",new We(this.pos,3));let o=[];for(let l=0;l<i-1;l++){let h=l*2;o.push(h,h+1,h+2,h+1,h+3,h+2)}this.geo.setIndex(o),this.geo.setAttribute("normal",new We(new Float32Array(i*2*3).fill(.577),3)),this.mesh=new Yt(this.geo,Pt(e,{side:_e,nocache:!!a.opacity,transparent:!!a.opacity,opacity:a.opacity??1})),this.mesh.frustumCulled=!1,this.mesh.castShadow=!a.opacity,this.mesh.layers.set(1),t.add(this.mesh),this.init=!1,this.tmp=new k,this.t=Math.random()*9}update(t,e,i,n){let r=this.pts;if(this.t+=t,!this.init||r[0].distanceToSquared(e)>25){for(let u=0;u<this.n;u++)r[u].copy(e).y-=u*this.seg;this.init=!0}r[0].copy(e);let a=i.x,o=i.z,l=Math.hypot(a,o),h=this.o.gravity??1.6,c=this.o.stiff??0;for(let u=1;u<this.n;u++){let d=r[u],f=r[u-1],p=Math.sin(this.t*(9+l*5)-u*1.3)*.5*l;d.x+=(a*2.6+-o*p)*t,d.z+=(o*2.6+a*p)*t,d.y+=(-h+Math.cos(this.t*11-u)*l*.9+l*.35)*t,c&&n&&(d.x+=n.x*c*t,d.z+=n.z*c*t),this.tmp.subVectors(d,f);let x=this.tmp.length()||1;d.copy(f).addScaledVector(this.tmp,this.seg/x),d.y<(this.o.floor??-99)&&(d.y=this.o.floor)}for(let u=0;u<this.n;u++){let d=r[u],f=r[Math.max(0,u-1)],p=r[Math.min(this.n-1,u+1)],x=p.x-f.x,m=p.y-f.y,g=p.z-f.z,v=Math.hypot(x,m,g)||1;x/=v,m/=v,g/=v;let S=-g,_=x,R=0,M=Math.hypot(S,_);M<.3?(S=1,_=0):(S/=M,_/=M);let y=this.w*(this.o.taper?1-u/this.n*this.o.taper:1)*.5;R=y*1.2*Math.abs(x*0+1)*(1-Math.abs(m));let b=u*6;this.pos[b]=d.x-S*y*Math.abs(m),this.pos[b+1]=d.y+R,this.pos[b+2]=d.z-_*y*Math.abs(m),this.pos[b+3]=d.x+S*y*Math.abs(m),this.pos[b+4]=d.y-R,this.pos[b+5]=d.z+_*y*Math.abs(m)}this.geo.attributes.position.needsUpdate=!0}}});var Xf,Kl,qf=He(()=>{Tn();Ra();fs();qc();Oi();Xf=[.45,.5,.7,1,.6],Kl=class{constructor(t,e,i=7){this.city=t,this.scene=e,this.rng=Fe(i),this.level=Xf[1],this.gust=0,this.phase="calm",this.timer=6,this.t=0,this.strength=.3,this.warn=0,this.dir={x:Di.x,z:Di.z},this.loose=[],this.buildStreaks()}setAct(t){this.level=Xf[t]??.6}blast(t=3){this.phase="warn",this.timer=1.2,this.nextPeak=t}update(t){this.t+=t,this.timer-=t,this.timer<=0&&(this.phase==="calm"?(this.phase="warn",this.timer=1.4):this.phase==="warn"?(this.phase="peak",this.timer=this.nextPeak||2.2+this.rng()*1.6,this.nextPeak=0):this.phase==="peak"?(this.phase="fade",this.timer=1.6):(this.phase="calm",this.timer=(7+this.rng()*8)*(1.25-this.level*.45)));let e=this.phase==="peak"?1:this.phase==="warn"?.3:0;this.gust+=(e-this.gust)*Math.min(1,t*(this.phase==="peak"?5:2.2)),this.warn=this.phase==="warn"?1:0,this.strength=this.level*(.52+.78*this.gust)+Math.sin(this.t*.7)*.03;let i=Math.sin(this.t*.23)*.14+Math.sin(this.t*.61)*.06;this.dir.x=Di.x*Math.cos(i)-Di.z*Math.sin(i),this.dir.z=Di.x*Math.sin(i)+Di.z*Math.cos(i),bi.wind.value=this.strength}at(t,e){return this.strength*this.city.exposure(t,e)}spawn(t,e,i,n,r,a={}){let o={kind:t,mesh:e,x:i,y:n,z:r,vx:a.vx||0,vy:a.vy||0,vz:a.vz||0,spin:0,alive:!0,age:0,stuck:0,...a};return o.drag=a.drag??{hat:1.1,page:2.6,news:2.4,ticket:2.6,roll:.25,heavy:0}[t],o.r=a.r??{hat:.28,page:.2,news:.25,ticket:.15,roll:.1,heavy:.35}[t],e.position.set(i,n,r),this.scene.add(e),this.loose.push(o),o}remove(t){t.alive=!1,this.scene.remove(t.mesh);let e=this.loose.indexOf(t);e>=0&&this.loose.splice(e,1)}page(t,e,i,n="page",r={}){this.paperMats||(this.paperMats={page:Pt("#fff",{map:$l("page"),side:_e}),news:Pt("#fff",{map:$l("news"),side:_e}),ticket:Pt("#fff",{map:$l("ticket"),side:_e})});let a=n==="news"?.5:n==="ticket"?.24:.36,o=new Yt(new ve(a,a*1.36),this.paperMats[n]);return o.castShadow=!0,o.layers.set(1),this.spawn(n,o,t,e,i,{vx:this.dir.x*3+(this.rng()-.5)*2,vy:2+this.rng()*2,vz:this.dir.z*3+(this.rng()-.5)*2,...r})}updateLoose(t,e,i){let n=this.city;for(let r=this.loose.length-1;r>=0;r--){let a=this.loose[r];a.age+=t;let o=this.at(a.x,a.z),l=this.dir.x*o*9,h=this.dir.z*o*9,c=n.isWater(a.x,a.z)?-1.35:be(a.x,a.z);if(a.kind==="heavy"){if(!a.held){o>.98&&!n.isWater(a.x,a.z)?(a.vx=Qt(a.vx,this.dir.x*(o-.9)*5,t*2),a.vz=Qt(a.vz,this.dir.z*(o-.9)*5,t*2),a.skate||(a.skate=!0,i("skate",a))):(a.vx*=Math.exp(-t*6),a.vz*=Math.exp(-t*6),a.skate=!1),a.x+=a.vx*t,a.z+=a.vz*t;let u={x:a.x,z:a.z};n.resolve(u,.4,!1,.2),a.x=u.x,a.z=u.z,a.y=Qt(a.y,be(a.x,a.z),Math.min(1,t*12)),a.mesh.position.set(a.x,a.y,a.z),a.gustT=(a.gustT||0)+(o>.85?t:-t*.5),a.gustT<0&&(a.gustT=0),a.gustT>2.2&&(a.gustT=0,i("exposed",a))}continue}if(a.stuck>0)a.stuck-=t,a.mesh.rotation.z=Math.sin(a.age*30)*.05*o,o<.2&&(a.stuck-=t*2);else{let u=a.kind!=="hat"&&a.kind!=="roll";a.vx+=(l-a.vx)*a.drag*t,a.vz+=(h-a.vz)*a.drag*t;let d=a.y>c+.06;if(u?(a.vy+=(-3.2+o*(5.5+Math.sin(a.age*5+r)*6))*t,a.vx+=Math.sin(a.age*3.1+r)*o*5*t*-this.dir.z,a.vz+=Math.sin(a.age*3.1+r)*o*5*t*this.dir.x,a.vy=se(a.vy,-3,4)):(a.vy-=12*t,!d&&o>.5&&this.rng()<t*1.5&&(a.vy=2+this.rng()*2.5)),a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t,a.y<c+.03){a.y=c+.03,a.vy<0&&(a.vy*=-.25);let x=Math.exp(-t*(u?3.2:a.kind==="roll"?2.5:.9));o<.3&&(a.vx*=x,a.vz*=x)}a.y>9&&(a.y=9,a.vy=Math.min(0,a.vy));let f={x:a.x,z:a.z};n.resolve(f,a.r,!0,a.y)&&(a.x=f.x,a.z=f.z,u&&this.rng()<.6?(a.stuck=2+this.rng()*4,a.vx=a.vz=a.vy=0):(a.vx*=-.3,a.vz*=-.3));let p=Math.hypot(a.vx,a.vz);a.kind==="hat"?(a.spin+=p*t*2.2,a.mesh.rotation.set(d?a.spin*.6:Math.PI/2,0,a.spin,"YXZ"),a.mesh.rotation.y=Math.atan2(a.vx,a.vz),a.mesh.position.set(a.x,a.y+(d?0:.26),a.z)):a.kind==="roll"?(a.mesh.rotation.x+=p*t*6,a.mesh.position.set(a.x,a.y+.08,a.z)):(a.mesh.rotation.x+=(2+p)*t*(d?2.2:.2),a.mesh.rotation.y+=p*t*.9,!d&&p<.4&&(a.mesh.rotation.x=Qt(a.mesh.rotation.x,-Math.PI/2,t*6)),a.mesh.position.set(a.x,a.y+.02,a.z))}if(a.stuck>0&&a.mesh.position.set(a.x,a.y,a.z),n.isWater(a.x,a.z)&&a.y<.2&&(a.wet||(a.wet=a.age,i("splash",a)),a.kind!=="hat"||a.age-a.wet>14)){i("lost",a),this.remove(a);continue}if(a.x<$e.x0-30||a.x>$e.x1||a.z<$e.z0||a.z>$e.z1||a.age>(a.ttl||240)){i("lost",a),this.remove(a);continue}if(e&&a.age>(a.nograb??.5)&&!a.wet&&Math.hypot(a.x-e.x,a.z-e.z)<1.15&&a.y-e.y<2.6&&i("catch",a)!==!1){this.remove(a);continue}}}buildStreaks(){let t=this.N=150,e=new ve(1,1),i=new wn({color:16775920,transparent:!0,opacity:.85,depthWrite:!1,side:_e,fog:!1});this.streaks=new Qs(e,i,t),this.streaks.frustumCulled=!1,this.streaks.layers.set(1),this.streaks.renderOrder=5,this.sp=[];for(let a=0;a<t;a++)this.sp.push({x:0,y:-99,z:0,life:0,max:1,len:1,h:0});this.scene.add(this.streaks),this._m=new ge,this._x=new k,this._y=new k,this._z=new k,this._p=new k;let n=new ve(.12,.08),r=new wn({color:9067050,side:_e,fog:!1});this.leaves=new Qs(n,r,60),this.leaves.frustumCulled=!1,this.leaves.layers.set(1),this.scene.add(this.leaves),this.lp=[];for(let a=0;a<60;a++)this.lp.push({x:0,y:-99,z:0,life:0,a:0})}updateStreaks(t,e,i){let n=this._m,r=this._x,a=this._y,o=this._z,l=this._p,h=this.rng;for(let c=0;c<this.N;c++){let u=this.sp[c];if(u.life-=t,u.life<=0){let S=Math.random()*6.283,_=4+Math.random()*34;u.x=i.x+Math.cos(S)*_-this.dir.x*6,u.z=i.z+Math.sin(S)*_-this.dir.z*6,u.h=.3+Math.random()*Math.random()*7,u.max=u.life=.5+Math.random()*.9,u.len=1.5+Math.random()*4,u.ph=Math.random()*6}let d=this.at(u.x,u.z),f=d*26;u.x+=this.dir.x*f*t,u.z+=this.dir.z*f*t;let p=be(u.x,u.z)+u.h+Math.sin(u.ph+u.life*6)*.25,x=Math.sin(u.life/u.max*Math.PI)*se((d-.16)*2.4);r.set(this.dir.x,Math.cos(u.ph+u.life*6)*.06,this.dir.z).normalize(),l.set(u.x,p,u.z),o.subVectors(e.position,l).normalize(),a.crossVectors(o,r).normalize(),o.crossVectors(r,a);let m=x*se((e.position.distanceTo(l)-7)/10),g=u.len*(.4+d*1.6)*m,v=.035*m*(1+d);n.makeBasis(r.multiplyScalar(Math.max(g,.001)),a.multiplyScalar(Math.max(v,1e-4)),o),n.setPosition(l),this.streaks.setMatrixAt(c,n)}this.streaks.instanceMatrix.needsUpdate=!0;for(let c=0;c<60;c++){let u=this.lp[c];if(u.life-=t,u.life<=0){let m=Math.random()*6.283,g=3+Math.random()*26;u.x=i.x+Math.cos(m)*g-this.dir.x*8,u.z=i.z+Math.sin(m)*g-this.dir.z*8,u.y=Math.random()*2.5,u.life=1.5+Math.random()*2,u.a=Math.random()*6}let d=this.at(u.x,u.z),f=d*11;u.x+=this.dir.x*f*t,u.z+=this.dir.z*f*t,u.a+=t*(3+f*2),u.y+=(Math.sin(u.a*.7)*d*2.5-.6)*t;let p=be(u.x,u.z);u.y<.03&&(u.y=.03),n.makeRotationFromEuler(new on(u.a,u.a*.7,u.a*1.3));let x=d>.12?1:.001;n.scale(l.set(x,x,x)),n.setPosition(u.x,p+u.y,u.z),this.leaves.setMatrixAt(c,n)}this.leaves.instanceMatrix.needsUpdate=!0}save(){return{level:this.level,gust:this.gust,phase:this.phase,timer:this.timer,t:this.t,rng:this.rng.getState()}}load(t){Object.assign(this,{level:t.level,gust:t.gust,phase:t.phase,timer:t.timer,t:t.t}),this.rng.setState(t.rng)}}});function $f(s,t){return t&&t[0]!==t[0].toLowerCase()&&s?s[0].toUpperCase()+s.slice(1):s}var th,Ql,Yf,Zc,xr,Cv,Jc=He(()=>{Oi();th={it:{name:"Italian & Triestine",need:2},sl:{name:"Slovene",need:1},de:{name:"German",need:3},en:{name:"English",need:2}},Ql=s=>s==="tr"?"it":s,Yf=s=>s.toLowerCase().replace(/[.,!?;:«»"“”()…—–]/g,"").replace(/[’']/g,"'").replace(/\s+/g," ").trim(),Zc=/(\[[^\]]+\]|[^\s{}\[\]]+)\{([^}]*)\}/g,xr=class{constructor(){this.words=new Map,this.fresh=[],this.cache=new Map}parse(t){if(this.cache.has(t))return this.cache.get(t);let e=[],i=0,n;for(Zc.lastIndex=0;n=Zc.exec(t);){n.index>i&&e.push(t.slice(i,n.index));let r=n[1];r[0]==="["&&(r=r.slice(1,-1));let a=n[2],o=!1,l=!1,h=null;a[0]==="+"?(o=!0,a=a.slice(1)):a[0]==="?"&&(l=!0,a=a.slice(1)),a.includes("|")&&(h=a.split("|"),a=h[1]);let c=r.match(/^(.*?)([.,!?;:…»]*)$/);e.push({o:c[1],g:a,plus:o,hard:l,ff:h,tail:c[2]}),i=Zc.lastIndex}return i<t.length&&e.push(t.slice(i)),this.cache.set(t,e),e}key(t,e){return Ql(t)+":"+Yf(e)}entry(t,e){let i=this.key(t,e.o),n=this.words.get(i);return n||(n={n:0,k:e.plus||Ql(t)==="sl"&&!e.hard&&!e.ff,o:Yf(e.o),g:e.ff?e.ff[1]:e.g,lang:Ql(t),ff:e.ff?e.ff[0]:null,fixed:!1,seen:!1},this.words.set(i,n)),n}knows(t){let e=this.words.get(t);return!!(e&&e.k)}render(t,e,i=0,n=Math.random){let r=this.parse(e),a="",o=0,l=0,h=[],c=new Set;return r.forEach((u,d)=>{if(typeof u=="string"){a+=Ye(u);return}l++;let f=this.entry(t,u);if(i>0&&n()<i){c.add(d),a+=`<span class="w b">${"~".repeat(Math.max(2,Math.min(7,u.o.length)))}</span>${Ye(u.tail)}`;return}if(f.ff&&!f.fixed){o++,a+=`<span class="w k">${Ye($f(u.ff[0],u.o))}</span>${Ye(u.tail)}`;return}f.k?(o++,a+=`<span class="w k">${Ye($f(u.g,u.o))}</span>${Ye(u.tail)}`):(h.push(this.key(t,u.o)),a+=`<span class="w ${f.n>0?"f":"u"} l-${Ql(t)}">${Ye(u.o)}</span>${Ye(u.tail)}`)}),{html:a,frac:l?o/l:1,unknown:h,toks:r,blown:c,lang:t}}expose(t){t.toks.forEach((e,i)=>{if(typeof e=="string"||t.blown.has(i))return;let n=this.entry(t.lang,e);n.seen=!0,!n.k&&(n.n++,n.n>=th[n.lang].need&&(n.k=!0,this.fresh.push(n)))})}learn(t,e=!1){let i=this.words.get(t);if(i)!i.k&&!e&&this.fresh.push(i),i.k=!0,i.seen=!0;else{let[n,r]=[t.slice(0,2),t.slice(3)];this.words.set(t,{n:9,k:!0,o:r,g:Cv[t]||r,lang:n,ff:null,fixed:!1,seen:!0}),e||this.fresh.push(this.words.get(t))}}fix(t){let e=this.words.get(t);e&&e.ff&&!e.fixed&&(e.fixed=!0,e.k=!0,this.fresh.push({...e,corrected:!0}))}isFixed(t){let e=this.words.get(t);return!!(e&&e.fixed)}stats(){let t={};for(let e in th)t[e]={known:0,seen:0,list:[]};for(let e of this.words.values()){if(!e.seen)continue;let i=t[e.lang];i&&(i.seen++,e.k&&i.known++,i.list.push(e))}return t}plain(t){return this.parse(t).map(e=>typeof e=="string"?e:e.o+e.tail).join("")}english(t){return this.parse(t).map(e=>typeof e=="string"?e:e.g+e.tail).join("")}save(){let t={};for(let[e,i]of this.words)(i.n>0||i.seen||i.fixed)&&(t[e]=[i.n,i.k?1:0,i.fixed?1:0,i.o,i.g,i.ff]);return t}load(t){this.words.clear();for(let e in t){let[i,n,r,a,o,l]=t[e];this.words.set(e,{n:i,k:!!n,fixed:!!r,o:a,g:o,lang:e.slice(0,2),ff:l,seen:!0})}}};Cv={"it:scrivere":"to write","it:da scrivere":"for writing","it:macchina":"machine","it:macchine da scrivere":"typewriters","it:cucire":"to sew","it:cappello":"hat","it:cappelli":"hats","it:quaranta":"forty","it:pegni":"pawned goods","it:pane":"bread","it:tabacchi":"tobacco","it:biglietto":"ticket","it:ponte":"bridge","it:sartoria":"tailor's","it:farmacia":"pharmacy","de:schreibmaschine":"typewriter","de:schreibmaschinen":"typewriters","de:hut":"hat","de:h\xFCte":"hats","de:brot":"bread","de:pfandleihe":"pawnshop","de:ausweis":"papers","de:halt":"halt","de:h\xF6llenmaschine":"infernal machine (a bomb)","de:bitte":"please","de:tabak":"tobacco","de:schneiderei":"tailor's","de:apotheke":"pharmacy","de:weitergehen":"move along","de:statthalterei":"governor's office","en:typewriter":"typewriter"}});var En,Iv,Kc,Zi,Oe,Pv,Lv,vr,_r=He(()=>{En={errand:{name:"The errand",en:["is fetching the Irishman's typewriter from Zanetti's","is carrying some machine for the Irishman \u2014 what machine, who knows","is carrying an infernal machine for an Irish anarchist"],it:["[la va a tor]{is going to fetch} [la machina da scriver]{the typewriter} [del irlandese]{of the Irishman} [dal Zanetti]{from Zanetti's}","[la porta]{is carrying} [una machina]{a machine} [per l'irlandese]{for the Irishman}. [Che machina]{what machine}? Mah{who knows}","[la porta]{is carrying} [una machina infernale]{an infernal machine} [per un anarchico irlandese]{for an Irish anarchist}"],sl:["[gre po]{is going for} [pisalni stroj]{the typewriter} [tistega Irca]{of that Irishman} [k Zanettiju]{to Zanetti's}","[nosi]{is carrying} [neki stroj]{some machine} [za Irca]{for the Irishman}","[nosi]{is carrying} [peklenski stroj]{an infernal machine} [za irskega anarhista]{for an Irish anarchist}"],de:["holt{is fetching} [die Schreibmaschine]{the typewriter} [des Iren]{of the Irishman}","tr\xE4gt{is carrying} [eine Maschine]{a machine} [f\xFCr den Iren]{for the Irishman}","tr\xE4gt{is carrying} [eine H\xF6llenmaschine]{an infernal machine} [f\xFCr einen irischen Anarchisten]{for an Irish anarchist}"]},hats:{name:"The hats",en:["catches hats in the wind and brings them back","catches hats and wants money for them","steals hats and sells them back to their owners"],it:["[la ciapa]{catches} [i capei]{the hats} [nel vento]{in the wind} [e li porta indrio]{and brings them back}","[la ciapa]{catches} [i capei]{the hats} [e la vol bori]{and wants money}","[la roba]{steals} [i capei]{the hats} [e li vendi]{and sells them} [ai paroni]{to their owners}"],sl:["lovi{catches} klobuke{hats} [v burji]{in the bora} [in jih vra\u010Da]{and returns them}","lovi{catches} klobuke{hats} [in ho\u010De denar]{and wants money}","krade{steals} klobuke{hats} [in jih prodaja]{and sells them} lastnikom{to the owners}"],de:["f\xE4ngt{catches} H\xFCte{hats} [im Wind]{in the wind} [und bringt sie zur\xFCck]{and brings them back}","f\xE4ngt{catches} H\xFCte{hats} [und verlangt Geld]{and demands money}","stiehlt{steals} H\xFCte{hats} [und verkauft sie]{and sells them} [den Besitzern]{to the owners}"]},curse:{name:"The cursed machine",en:["says the Irishman's typewriter brings bad luck","says the typewriter writes by itself at night","says the typewriter killed a man in Dublin"],it:["[la disi]{says} [che la machina]{that the machine} [del irlandese]{of the Irishman} [porta sfiga]{brings bad luck}","[la disi]{says} [che la machina]{that the machine} [scrivi da sola]{writes by itself} [de note]{at night}","[la disi]{says} [che la machina]{that the machine} [ga cop\xE0]{has killed} [un omo]{a man} [a Dublino]{in Dublin}"],sl:["pravi{says}, [da Ir\u010Dev stroj]{that the Irishman's machine} [prina\u0161a nesre\u010Do]{brings bad luck}","pravi{says}, [da stroj]{that the machine} pono\u010Di{at night} [pi\u0161e sam]{writes by itself}","pravi{says}, [da je stroj]{that the machine} [ubil \u010Dloveka]{killed a man} [v Dublinu]{in Dublin}"],de:["sagt{says}, [die Maschine]{the machine} [bringe Ungl\xFCck]{brings bad luck}","sagt{says}, [die Maschine]{the machine} [schreibe von selbst]{writes by itself}","sagt{says}, [die Maschine]{the machine} [habe einen Mann get\xF6tet]{has killed a man}"]},marija:{name:"Marija's condition",en:["says Marija the bread-woman is expecting","says Marija is expecting by the docker","says Marija is expecting twins by a policeman"],it:["[la disi]{says} [che la Maria del pan]{that Marija of the bread} speta{is expecting}","[la disi]{says} [che la Maria]{that Marija} speta{is expecting} [dal facchin]{by the docker}","[la disi]{says} [che la Maria]{that Marija} [speta do gemei]{is expecting twins} [da una guardia]{by a policeman}"],sl:["pravi{says}, [da je Marija]{that Marija is} nose\u010Da{?with child}","pravi{says}, [da je Marija]{that Marija is} nose\u010Da{?with child} [z Jo\u017Eetom]{by Jo\u017Ee}","pravi{says}, [da Marija]{that Marija} [pri\u010Dakuje dvoj\u010Dka]{is expecting twins} [s stra\u017Enikom]{by a policeman}"],de:["sagt{says}, [die Brotfrau]{the bread-woman} [sei guter Hoffnung]{is with child}","sagt{says}, [die Brotfrau]{the bread-woman} [erwarte ein Kind]{expects a child} [vom Hafenarbeiter]{by the docker}","sagt{says}, [die Brotfrau]{the bread-woman} [erwarte Zwillinge]{expects twins} [von einem Wachmann]{by a policeman}"]},cheap:{name:"The four crowns",en:["offered four crowns for a forty-crown machine","haggles as if this were a bazaar","robbed Zanetti of thirty-six crowns"],it:["[ga oferto]{offered} [quatro corone]{four crowns} [per una machina]{for a machine} [de quaranta]{worth forty}","[la tira sul prezo]{haggles} [come al bazar]{as in the bazaar}","[ga rob\xE0]{has robbed} [trentasie corone]{thirty-six crowns} [al Zanetti]{from Zanetti}"],sl:["[je ponudila]{offered} [\u0161tiri krone]{four crowns} [za stroj]{for a machine} [vreden \u0161tirideset]{worth forty}","baranta{haggles} [kot na bazarju]{as in the bazaar}","[je Zanettiju]{from Zanetti} ukradla{has stolen} [\u0161estintrideset kron]{thirty-six crowns}"],de:["bot{offered} [vier Kronen]{four crowns} [f\xFCr eine Maschine]{for a machine}","feilscht{haggles} [wie im Basar]{as in the bazaar}","[hat den Pfandleiher]{has robbed the pawnbroker} [um sechsunddrei\xDFig Kronen]{of thirty-six crowns} bestohlen{}"]},spy:{name:"The papers",en:["has no papers","is wanted by the police","is a Serbian spy"],it:["[no la ga carte]{has no papers}","[la xe ricercada]{is wanted} [dala polizia]{by the police}","[la xe]{is} [una spia serba]{a Serbian spy}"],sl:["[nima papirjev]{has no papers}","[jo i\u0161\u010De]{is looking for her} policija{the police}","je{is} [srbska vohunka]{a Serbian spy}"],de:["[hat keinen Ausweis]{has no papers}","[wird gesucht]{is wanted}","ist{is} [eine serbische Spionin]{a Serbian spy}"]},sewing:{name:"The sewing machine",en:["brought the Irishman a sewing machine","says the Irishman takes in sewing now","says the Irishman has opened a tailor's shop: bring your trousers"],it:["[ga port\xE0]{brought} [al irlandese]{to the Irishman} [una machina da cuser]{a sewing machine}","[disi che]{says that} [l'irlandese]{the Irishman} [cusi per fora]{takes in sewing} adesso{now}","[disi che]{says that} [l'irlandese]{the Irishman} [ga verto]{has opened} [una sartoria]{a tailor's shop}. [Porta le braghe]{bring your trousers}"],sl:["[je Ircu]{to the Irishman} prinesla{brought} [\u0161ivalni stroj]{a sewing machine}","[pravi, da]{says that} Irec{the Irishman} [zdaj \u0161iva]{now sews} [za denar]{for money}","[pravi, da je]{says that} Irec{the Irishman} [odprl kroja\u010Dnico]{has opened a tailor's shop}"],de:["brachte{brought} [dem Iren]{the Irishman} [eine N\xE4hmaschine]{a sewing machine}","sagt{says}, [der Ire]{the Irishman} [n\xE4he jetzt]{now sews} [f\xFCr Geld]{for money}","sagt{says}, [der Ire]{the Irishman} [habe eine Schneiderei]{has a tailor's shop}"]},ghost:{name:"The arch",en:["talks to herself under the arch","talks with the dead","is a witch"],it:["[la parla]{talks} [da sola]{to herself} [soto l'arco]{under the arch}","[la parla]{talks} [coi morti]{with the dead}","[la xe]{is} [una striga]{a witch}"],sl:["govori{talks} [sama s sabo]{to herself} [pod lokom]{under the arch}","govori{talks} [z mrtvimi]{with the dead}","je{is} \u010Darovnica{a witch}"],de:["spricht{talks} [mit sich selbst]{to herself}","spricht{talks} [mit den Toten]{with the dead}","ist{is} [eine Hexe]{a witch}"]}},Iv={it:"[I disi]{they say} [che la picia macedone]{that the Macedonian girl} %s.",sl:"Pravijo{they say}, [da mala Makedonka]{that the little Macedonian girl} %s.",de:"[Man sagt]{they say}, [das mazedonische M\xE4del]{the Macedonian girl} %s."},Kc={it:"[I disi]{they say} [che la picia macedone]{that the Macedonian girl} %s. [Che te saria ti]{which would be you}.",sl:"Pravijo{they say}, [da mala Makedonka]{that the little Macedonian girl} %s. [To si ti]{that is you}.",de:"[Man sagt]{they say}, [das mazedonische M\xE4del]{the Macedonian girl} %s. [Das sind Sie]{that is you}!"},Zi={joyce:"it",svevo:"it",zanetti:"it",tonin:"it",marija:"sl",docker:"sl",police:"de",isabel:"en"},Oe={you:"Neda",joyce:"Professor Joyce",svevo:"Signor Schmitz",zanetti:"Zanetti",tonin:"Tonin",marija:"Marija",docker:"Jo\u017Ee",police:"Wachmann Pichler",isabel:"Lady Burton"},Pv={joyce:1,svevo:.3,zanetti:.2,tonin:1,marija:.35,docker:0,police:.25,isabel:0},Lv={hats:[1,0,-2],spy:[0,-1,-2],cheap:[0,-1,-1],ghost:[0,0,-1],curse:[0,0,0],errand:[0,0,0],marija:[0,0,0],sewing:[0,0,0]},vr=class{constructor(t){this.rng=t,this.held={},this.chain=[],this.returned={},this.att={},this.cool={},this.log=[];for(let e in Zi)this.held[e]={},this.att[e]=0}stage(t,e){return this.held[t]?.[e]||0}seed(t,e,i,n="you",r=0,a=""){if(!this.held[t])return!1;let o=this.held[t][e]||0;if(i<=o)return!1;this.held[t][e]=i,this.chain.push({topic:e,from:n,to:t,stage:i,t:r,place:a});let l=Lv[e]?.[i-1]||0;return l&&(this.att[t]+=l),e==="marija"&&t==="marija"&&(this.att.marija-=2),!0}witness(t,e,i,n,r,a,o=26){let l=!1;for(let h of r)Math.hypot(h.x-i,h.z-n)<o&&(l=this.seed(h.id,t,e,"you",a,"saw it")||l);return l}exchange(t,e,i,n,r){let a=[];for(let[o,l]of[[t,e],[e,t]]){let h=null,c=0;for(let u in this.held[o]){let d=this.held[o][u],f=this.distort(o,l,u,d,i);f>(this.held[l][u]||0)&&f+(u==="errand"?.5:0)>c&&(c=f+(u==="errand"?.5:0),h={topic:u,s2:f})}h&&!(h.topic==="marija"&&l==="marija"&&this.rng()<.5)&&(this.seed(l,h.topic,h.s2,o,n,r),a.push({topic:h.topic,from:o,to:l,stage:h.s2,lang:Zi[o]==="en"?"it":Zi[o]}))}return a}distort(t,e,i,n,r){let a=0,o=Zi[t],l=Zi[e];return(t==="tonin"||o!==l||r>.6&&this.rng()<.6||this.rng()<(Pv[t]||0))&&(a=1),Math.min(3,n+a)}pending(t,e=1){let i=null;for(let n in this.held[t]){let r=this.held[t][n];r>=e&&!this.returned[n+":"+t]&&(!i||r>i.stage)&&(i={topic:n,stage:r})}return i}markReturned(t,e){this.returned[e+":"+t]=this.held[t][e],this.returned[e]=Math.max(this.returned[e]||0,this.held[t][e])}line(t,e,i,n=Iv){let r=En[t][i]?i:"it";return{l:r,t:n[r].replace("%s",En[t][r][e-1])}}trace(t,e){let i=[],n=t,r=0;for(;n&&n!=="you"&&r++<9;){let a=[...this.chain].reverse().find(o=>o.to===n&&o.topic===e&&o.stage<=(i[0]?.stage??9));if(!a)break;i.unshift(a),n=a.from}return i}fear(){let t=this.held.zanetti;return(t.curse||0)+(t.errand===3?1:0)+((t.ghost||0)>=2?1:0)}save(){return{held:this.held,chain:this.chain,returned:this.returned,att:this.att}}load(t){this.held=t.held,this.chain=t.chain,this.returned=t.returned,this.att=t.att}}});function jf(s){if(Pa=Pa||{},Pa[s])return Pa[s];let t=document.createElement("canvas");t.width=256,t.height=128;let e=t.getContext("2d");e.fillStyle=E.cream,e.strokeStyle=E.ink,e.lineWidth=8,e.beginPath(),e.roundRect(8,8,240,84,36),e.fill(),e.stroke(),e.beginPath(),e.moveTo(100,90),e.lineTo(118,122),e.lineTo(140,90),e.fill(),e.stroke(),e.fillRect(96,78,50,12),e.fillStyle=s==="!"?E.vermilion:E.ink,e.font="54px Federo, serif",e.textAlign="center",e.textBaseline="middle",e.fillText({pss:"pss pss\u2026","!":"!!",hat:"il capel!",q:"?"}[s]||s,128,52);let i=new is(t);return i.colorSpace=Qe,Pa[s]=i}var Qc,eh,Pa,tu,ih,Zf=He(()=>{Tn();jc();Ra();fs();Oi();_r();Qc={tonin:[[126,-96,5],[60,-47,3],[14,42,2],[22,90,5],[14,42,1],[8,-58,4],[-40,12,5],[-66,14,3],[-100,-60,3],[-48,-104,4],[-8,-120,3],[86,-96,3]],police:[[-70,12,12],[-40,-20,7],[2,-47,7],[12,-62,9],[-16,-105,7],[-48,-104,7],[-99,-40,7]],marija:[[42,96,9],[21,89.5,7],[14,42,4],[-34,9,10],[-30,-36.5,7],[-46,-103,10],[-8,-118,7],[60,-96,7],[106,-96,5],[108,-47,5],[14,-47,4]],svevo:[[26,-60,22,"smoke"],[2,-47,5],[-28,-37,11,"smoke"],[26,-60,18,"smoke"],[108,-96,6],[124,-97.5,16,"smoke"]],docker:[[-38,-105.5,45],[-62,-103.5,12],[-38,-105.5,40],[-99,-84,9]],zanetti:[[16.5,89.4,130,"booth"],[12,42,1],[-30,-37.5,22],[12,42,1]],isabel:[[44.5,109,12],[37,112,7],[51,111,7],[44.5,100,6]]},eh=[[-60,20],[-30,-25],[-80,-20],[-100,50],[-100,-90],[-48,-70],[-48,-134],[-80,-105],[-16,-120],[4,-47],[40,-47],[90,-47],[130,-47],[150,-96],[76,-96],[108,-70],[66,-20],[14,20],[40,42],[90,42],[33,75],[57,89],[-48,70],[-30,70],[20,-62],[50,-62],[-70,-36],[-20,30]];tu=class{constructor(t,e,i,n){if(this.id=t,this.def=e,this.G=i,this.named=n,this.rig=new yr(e,t),i.R.scene.add(this.rig.root),this.x=0,this.z=0,this.y=0,this.yaw=0,this.speed=0,this.state="wait",this.wait=1,this.ri=0,this.path=null,this.pi=0,this.mode="idle",this.route=Qc[t]||null,this.stuck=0,this.hatCool=20+Math.random()*40,this.chase=null,this.name=Oe[t]||"a citizen",this.lang=Zi[t],this.talkLock=!1,this.bubbleT=0,this.scriptTarget=null,this.inBooth=!1,this.ghost=!!e.ghost,this.visible=!0,n||e.hat){let r=new Wr(new Js({map:jf("pss"),depthTest:!1,fog:!1}));r.scale.set(1.7,.85,1),r.visible=!1,r.layers.set(1),r.renderOrder=20,i.R.scene.add(r),this.bubble=r}t==="police"&&(this.cape=new Xn(i.R.scene,"#27384f",6,.19,.6,{gravity:2.4,taper:-.3})),t==="isabel"&&(this.veil=new Xn(i.R.scene,"#2a2438",8,.16,.34,{gravity:.4,opacity:.6}))}place(t,e,i=0){this.x=t,this.z=e,this.yaw=i,this.y=be(t,e),this.sync()}sync(){let t=this.rig.root;t.position.set(this.x,this.y+(this.lift||0),this.z),t.rotation.y=this.yaw}say(t,e=2.5){this.bubble&&(this.bubble.material.map=jf(t),this.bubble.visible=!0,this.bubbleT=e)}goto(t,e,i){this.path=this.G.city.path(this.x,this.z,t,e),this.pi=0,this.state="walk",this.then=i||null}nextStop(){if(!this.route)return;this.ri=(this.ri+1)%this.route.length;let t=this.route[this.ri];this.goto(t[0],t[1])}setVisible(t){this.visible=t,this.rig.root.visible=t,this.veil&&(this.veil.mesh.visible=t),this.cape&&(this.cape.mesh.visible=t)}update(t,e){let i=this.G,n=i.city,r=this.ghost?0:e.at(this.x,this.z),a=this.mode,o=0;if(this.bubbleT>0&&(this.bubbleT-=t,this.bubbleT<=0&&(this.bubble.visible=!1)),!(this.state==="talk"||this.state==="frozen")){if(this.state==="gossip")this.wait-=t,a="gossip",this.rig.talk=.2,this.wait<=0&&(this.state=this.prev||"wait",this.wait=this.prevWait||1);else if(this.state==="chase"){let p=this.chase;this.wait-=t,!p||!p.alive?(this.state="shake",this.wait=2.2,this.chase=null):this.wait<=0?(this.state="shake",this.wait=2.2,this.chase=null):(o=this.moveToward(p.x,p.z,t,this.def.speed*2.3,r),a="chase",Math.hypot(p.x-this.x,p.z-this.z)<.9&&p.age>1&&(e.remove(p),this.rig.setHat(p.mesh),this.hatOut=!1,this.state=this.prev||"wait",this.hatCool=50))}else if(this.state==="hunt"){let p=i.player;this.huntT-=t,(this.huntT<=0||!this.path)&&(this.path=n.path(this.x,this.z,p.x,p.z),this.pi=0,this.huntT=.7),a="chase",this.pi<this.path.length&&(o=this.follow(t,3.9,r*.6))}else if(this.state==="shake")this.wait-=t,a="shake",this.wait<=0&&(this.state="walk",this.path||this.nextStop());else if(this.state==="cower")this.wait-=t,a="cower",this.wait<=0&&(this.state="walk");else if(this.state==="script")if(this.path&&this.pi<this.path.length)o=this.follow(t,this.scriptSpeed||this.def.speed,r);else{this.state="frozen";let p=this.then;this.then=null,p&&p()}else if(this.state==="wait"){this.wait-=t;let p=this.route&&this.route[this.ri];a=p&&p[3]&&p[3]!=="booth"?p[3]:this.mode,this.wait<=0&&this.route&&(this.inBooth&&this.leaveBooth(),this.nextStop())}else if(this.state==="walk")if(!this.path||this.pi>=this.path.length){let p=this.route&&this.route[this.ri];if(this.state="wait",this.wait=p?p[2]:3,p&&p[3]==="booth"&&this.enterBooth(),!this.route){let x=eh[Math.floor(i.rng()*eh.length)];this.goto(x[0]+(i.rng()-.5)*6,x[1]+(i.rng()-.5)*6),this.wait=0}}else o=this.follow(t,this.def.speed,r)}this.speed=Ne(this.speed,o,10,t),this.y=Ne(this.y,be(this.x,this.z),14,t),this.inBooth&&(a="idle"),this.sync();let l=Math.cos(-this.yaw),h=Math.sin(-this.yaw),c=e.dir.x*r,u=e.dir.z*r,d={x:c*l+u*h,z:-c*h+u*l},f=Math.hypot(this.x-i.player.x,this.z-i.player.z)>95;if(this.rig.root.visible=this.visible&&!f,f||this.rig.update(t,{speed:this.speed,mode:a,windLocal:d,windS:r}),this.bubble&&this.bubble.visible&&this.bubble.position.set(this.x,this.y+this.rig.h+.75,this.z),this.cape&&!f){let p=new k(0,this.def.torsoLen*.95,-.18);this.rig.torso.localToWorld(p),this.cape.update(t,p,{x:c*.8-Math.sin(this.yaw)*(.25+this.speed*.4),z:u*.8-Math.cos(this.yaw)*(.25+this.speed*.4)})}if(this.veil&&this.visible){let p=new k(0,this.def.headR*1.9,-.12);this.rig.head.localToWorld(p),this.veil.update(t,p,{x:-e.dir.x*.5,z:-e.dir.z*.5})}this.hatCool-=t,this.rig.hat&&this.canLoseHat&&e.phase==="peak"&&r>.78&&this.hatCool<=0&&this.state!=="talk"&&i.rng()<t*.35&&this.loseHat(e)}moveToward(t,e,i,n,r){let a=t-this.x,o=e-this.z,l=Math.hypot(a,o)||1,h=a/l,c=o/l,u=this.G,d=u.wind,f=-(h*d.dir.x+c*d.dir.z)*r,p=this.id==="docker"||this.ghost,x=n*(p?1:se(1-f*.45,.45,1.3));if(this.x+=h*x*i,this.z+=c*x*i,!p&&r>.55&&(this.x+=d.dir.x*(r-.55)*1.2*i,this.z+=d.dir.z*(r-.55)*1.2*i),!this.ghost){let g={x:this.x,z:this.z};u.city.resolve(g,this.def.radius),this.x=g.x,this.z=g.z}let m=Math.hypot(u.player.x-this.x,u.player.z-this.z);return m<.8&&m>.01&&!this.ghost&&(this.x-=(u.player.x-this.x)/m*(.8-m),this.z-=(u.player.z-this.z)/m*(.8-m)),this.yaw=Ea(this.yaw,Math.atan2(h,c),this.id==="police"?30:7,i),x}follow(t,e,i){let n=this.path[this.pi];if(Math.hypot(n.x-this.x,n.z-this.z)<.7)return this.pi++,this.stuck=0,e;let a=this.x,o=this.z,l=this.moveToward(n.x,n.z,t,e,i);return Math.hypot(this.x-a,this.z-o)<l*t*.3?(this.stuck+=t,this.stuck>2.5&&(this.x=n.x,this.z=n.z,this.stuck=0)):this.stuck=Math.max(0,this.stuck-t),l}enterBooth(){let t=this.G.city.pawnPos;this.inBooth=!0,this.x=t.x,this.z=t.z+.5,this.y=t.y,this.lift=.42,this.yaw=0,this.G.setShutter(!1)}leaveBooth(){this.inBooth=!1,this.lift=0,this.x=16.5,this.z=89.4,this.G.setShutter(!0)}loseHat(t){let e=this.G;if(t.loose.filter(a=>a.kind==="hat").length>=3)return;let i=this.rig.takeHat();if(!i)return;let n=new k;this.rig.hatSlot.getWorldPosition(n);let r=t.spawn("hat",i,n.x,n.y,n.z,{owner:this,vx:t.dir.x*5,vy:3.5,vz:t.dir.z*5,nograb:.6});this.hatOut=!0,this.hatCool=60,this.say("hat",2.2),this.state!=="talk"&&this.state!=="script"&&this.state!=="frozen"&&(this.prev="walk",this.state="chase",this.chase=r,this.wait=this.def.build==="lady"||this.def.build==="priest"?4.5:8),e.audio?.sfx("whoosh"),e.onHatLost?.(this,r)}face(t,e){this.yaw=Math.atan2(t-this.x,e-this.z)}},ih=class{constructor(t){this.G=t,this.list=[],this.by={},this.pair={},this.rng=Fe(99);let e=(i,n,r)=>{let a=new tu(i,n,t,r);return this.list.push(a),r&&(this.by[i]=a),a};for(let i of["joyce","svevo","isabel","zanetti","police","docker","marija","tonin"])e(i,Ia[i],!0);for(let i=0;i<14;i++){let n=e("x"+i,Hf(i),!1),r=eh[i*5%eh.length];n.place(r[0]+i%3,r[1]+i%2*2),n.state="walk",n.canLoseHat=!0,n.tip={plume:3,top:2,bowler:2,kepi:2,saturno:1,sailor:1,boater:2}[n.def.hat]||1}this.reset()}reset(){let t=this.by;for(let e in Qc){let i=t[e],n=Qc[e][0];i.ri=0,i.place(n[0],n[1]),i.state="wait",i.wait=e==="zanetti"?n[2]:2+this.rng()*6,i.path=null,i.inBooth=!1,i.lift=0}t.zanetti.enterBooth(),t.svevo.canLoseHat=!0,t.svevo.tip=2,t.joyce.place(127.86,-111.74,0),t.joyce.state="frozen",t.joyce.mode="sit",t.tonin.place(118,-96,1.5),t.docker.mode="idle",t.isabel.mode="idle"}named(){return this.list.filter(t=>t.named&&!t.ghost)}witnesses(){return this.named().map(t=>({id:t.id,x:t.x,z:t.z}))}update(t,e){let i=this.G;for(let r of this.list)r.update(t,e);let n=this.named();for(let r=0;r<n.length;r++)for(let a=r+1;a<n.length;a++){let o=n[r],l=n[a],h=o.id+l.id;if((this.pair[h]||0)>i.S.t)continue;let c=f=>!(f.state==="walk"||f.state==="wait"||f.id==="joyce"&&f.state==="frozen"&&!i.dialogue.active&&!i.S.flags.ending);if(c(o)||c(l)||Math.hypot(o.x-l.x,o.z-l.z)>(o.id==="joyce"||l.id==="joyce"||o.inBooth||l.inBooth?6.5:4.6))continue;this.pair[h]=i.S.t+70;let d=i.gossip.exchange(o.id,l.id,e.at(o.x,o.z),i.S.t,i.placeName(o.x,o.z));for(let f of[o,l]){if(f.id==="joyce"||f.inBooth){f.rig.talk=3;continue}f.prev=f.state,f.prevWait=f.wait,f.state="gossip",f.wait=4.2}!o.inBooth&&o.id!=="joyce"&&o.face(l.x,l.z),!l.inBooth&&l.id!=="joyce"&&l.face(o.x,o.z),d.length&&(o.say("pss",4),l.say("pss",4),i.onGossip(o,l,d))}}nearest(t,e,i=2.7){let n=null,r=i;for(let a of this.list){if(!a.visible||!a.named&&!(a.hatOut&&this.G.hatsHeld.some(l=>l.owner===a)))continue;let o=Math.hypot(a.x-t,a.z-e)-(a.inBooth?1:0);o<r&&(r=o,n=a)}return n}save(){let t={};for(let e of this.list)t[e.id]=[e.x,e.z,e.yaw,e.ri,e.state==="chase"||e.state==="talk"||e.state==="gossip"||e.state==="shake"?"walk":e.state,e.wait,e.inBooth?1:0,e.rig.hat?1:0,e.visible?1:0,e.mode];return{o:t,pair:this.pair}}load(t){this.pair=t.pair||{};for(let e of this.list){let i=t.o[e.id];if(i){if(e.x=i[0],e.z=i[1],e.yaw=i[2],e.ri=i[3],e.state=i[4],e.wait=i[5],e.path=null,e.inBooth=!!i[6],e.lift=e.inBooth?.42:0,e.y=be(e.x,e.z),e.mode=i[9]||"idle",e.setVisible(!!i[8]),!i[7]&&e.rig.hat&&(e.rig.takeHat(),e.hatOut=!1),e.state==="script"&&(e.state="frozen"),e.state==="walk"&&e.route){let n=e.route[e.ri];e.goto(n[0],n[1])}e.sync()}}}}});function Jf(s){return!!Z(s).zTried||s.gossip.chain.some(t=>t.topic==="curse"&&t.from==="you"&&t.to!=="zanetti")}function Kf(s,t){let e=s.S.flags,i=t.id;return!t.named||s.hatsHeld.some(n=>n.owner===t)?"hat_return":i==="joyce"?e.intro?e.briefed?s.S.carry==="typewriter"?"ending_joyce":s.S.carry==="sewing"?"joyce_sewing":"joyce_idle":"joyce_after":"joyce_intro":i==="docker"?e.dockerMet?"docker_hub":"docker_first":i==="marija"?e.marijaMet?"marija_hub":"marija_first":i==="svevo"?e.svevoMet?"svevo_hub":"svevo_first":i==="zanetti"?t.inBooth?e.zMet?"zanetti_hub":"zanetti_first":"zanetti_away":i==="police"?e.policeMet?"police_idle":"police_stop":i==="tonin"?"tonin_hub":i==="isabel"?e.isabelMet?"isabel_hub":"isabel_first":null}function Qf(s){let t=s.S.flags,e=s.S;if(!t.intro)return"Find Professor Joyce in the unfinished Caff\xE8 San Marco.";if(!t.briefed)return"Hear the Professor out.";if(e.carry==="typewriter")return"Carry the typewriter to Professor Joyce at the Caff\xE8 San Marco. Brace in the gusts. Keep the pages. ("+e.pages+"/7)";if(t.machine==="typewriter")return"The typewriter is where you left it. Pick it up and get it to the Caff\xE8 San Marco.";if(e.carry==="sewing")return"Carry the machine to Professor Joyce at the Caff\xE8 San Marco.";if(t.sewingDelivered&&t.machine==="sewing")return"That was a sewing machine. Go back to Zanetti for the one that writes.";if(t.deal&&!t.haunted)return"Lady Burton is on her way to the pawnshop. Be there when she arrives.";let i=[];return t.ticket||i.push(t.dockerMet?t.msg==="carry"?"Give Jo\u017Ee's message to Marija the bread-woman, then go back to him for the pawn ticket.":"Go back to Jo\u017Ee at the canal for the pawn ticket.":"Find the \u201Cmountain in a cap\u201D who caught the Professor's hat at the Red Bridge. The pawn ticket is in the hatband."),t.zMet?t.ticket&&!t.priceTold?i.push("Show Zanetti the ticket."):t.ticket&&i.push(s.knowsPrice()?"Zanetti wants "+s.price()+" crowns. You have "+e.money+".":"Zanetti wants four crowns. (That is what it sounded like.)"):i.push("Find the pawnshop under three brass balls in the Old Town, by the arch."),t.zMet&&i.push("Or make him want to be rid of it: he believes only what he hears around town."),i.join(" ")}var De,ki,je,ui,ci,Si,An,Ti,st,Z,eu,iu,nu=He(()=>{_r();De="joyce",ki="svevo",je="zanetti",ui="police",ci="docker",Si="marija",An="tonin",Ti="isabel",st=(s,t,e)=>({s,l:t,t:e}),Z=s=>s.S.flags,eu={joyce_intro:[{n:"Trieste, February 1912. The bora has been blowing for three days. The Caff\xE8 San Marco will open in 1914. Professor Joyce has been a regular since Tuesday."},st(De,"it","Neda! [La mia]{+my} allieva{pupil} migliore{best}. [L'unica]{the only one} [che paga]{who pays}."),{th:"I pay for my English lessons in errands. He pays for my errands in English lessons. Nobody remembers who is ahead."},st(De,"it","Ho{+I have} [un problema]{+a problem}. [La mia]{+my} macchina{machine} [da scrivere]{for writing}\u2026 [\xE8 sparita]{has vanished}."),st(De,"en","Repeat{+repeat} [after me]{+after me}: \xABtype-writer\xBB."),{ch:[{t:"\u201CTajp\u2026 rajter.\u201D",steps:[st(De,"en","Perfect{+perfect}. [You speak]{+you speak} English{+English} [like a Dubliner]{like a Dubliner}. [A drunk one]{a drunk one}."),{do:s=>s.lex.learn("en:typewriter")}]},{t:"Where is it, Professor?",say:"Dove \xE8?",steps:[]}]},st(De,"it","[L'ho]{I have} impegnata{pawned}. Ieri{yesterday}. Forse{perhaps}. [Con dentro]{with inside it} [il mio]{+my} capitolo{chapter}!"),{th:["\u201CImpegnata.\u201D Engaged? His typewriter is engaged to be married?","Pawned. Again. With the chapter still in the roller."]},{ch:[{t:"Pawned where?",say:"Dove?"},{t:"Say nothing. Look at him the way my mother would."}]},st(De,"it","[Non ricordo]{I do not remember}. [C'era]{there was} vento{+wind}. [C'era]{there was} vino{wine}."),st(De,"en","Listen{+listen}. [I will tell you]{I will tell you} exactly{exactly} [what happened]{what happened}. Exactly{exactly}."),{th:"When Professor Joyce says \u201Cexactly\u201D, people fetch a chair. There are no chairs to spare. The caf\xE9 is not finished."},{do:s=>s.startPage()}],joyce_after:[st(De,"it","Ecco{there}. Chiaro{clear}, no{+no}?"),{th:"A pawnshop in the Old Town, under three brass balls, by an arch. The ticket in the band of his straw hat. The hat blown off on the Red Bridge and caught by \u201Ca mountain in a cap\u201D."},st(De,"it","Portami{bring me} [la macchina]{the machine} qui{+here}, [al Caff\xE8]{to the caf\xE9}. [Ti pago]{I pay you} [una lezione]{+a lesson}."),{ch:[{t:"And money for the pawnbroker?",say:"E soldi?",steps:[st(De,"it","Soldi{+money}? Sono{I am} [un artista]{an artist}."),{n:"He turns out his pockets: three crowns and a button. He keeps the button."},{do:s=>s.pay(3)}]},{t:"One lesson. And the word for \u201Cthank you\u201D.",steps:[st(De,"en","[Thank you]{+thank you}."),{n:"He says it very fast, as if it cost money. Then he finds three crowns in his waistcoat and looks surprised."},{do:s=>s.pay(3)}]}]},{do:s=>{s.npc(An).state="frozen",s.npc(An).place(125.5,-106.5,.6)}},st(An,"tr","Cossa{what}? [Che machina]{what machine}? Dove{+where}?"),st(De,"it","[La mi fa]{she is doing me} [un servizio]{an errand}! [Dal Zanetti]{at Zanetti's}! [La mia macchina]{my machine}!"),{th:"Now the newsboy knows. By noon the Emperor will know, and he will have it wrong."},{do:s=>{s.gossip.seed("tonin","errand",1,"joyce",s.S.t,"Caff\xE8 San Marco"),s.gossip.seed("joyce","errand",1,"you",s.S.t,""),s.npc(An).state="wait",s.npc(An).wait=.5,Z(s).briefed=!0,s.setAct(2),s.autosave(),s.toast("Hold <b>"+s.keyLabel("brace")+"</b> to brace when the bora gusts. <b>"+s.keyLabel("journal")+"</b> opens your notebook.",9)}}],joyce_idle:[{if:s=>Z(s).book===1,go:"joyce_book"},st(De,"it","[Ancora niente]{still nothing}? Compongo{I am composing} [a memoria]{from memory}. [C'\xE8 corrente]{there is a draught}, [l\xE0 dentro]{in there}."),{th:["Something about his memory. And a draught.","He is composing in his head. He says it is draughty in there."]},{ch:[{t:"Ask for an English lesson while I am here.",if:s=>(Z(s).lessons||0)<3,go:"joyce_lesson"},{t:"Go."}]}],joyce_lesson:[{do:s=>{Z(s).lessons=(Z(s).lessons||0)+1}},{if:s=>Z(s).lessons===1,steps:[st(De,"en","Lesson{+lesson} one{+one}. \xAB[I burned]{I burned}\xBB. \xAB[A manuscript]{a manuscript}\xBB. \xAB[To haunt]{to haunt}\xBB. Useful{useful} [in this town]{in this town}."),{do:s=>["en:i burned","en:a manuscript","en:to haunt","en:haunt","en:his manuscripts","en:to burn"].forEach(t=>s.lex.learn(t,!0))},{n:"He chooses the words the way other teachers choose \u201Cthe cat is on the table\u201D."}]},{if:s=>Z(s).lessons===2,steps:[st(De,"en","Lesson{+lesson} two{two}. \xAB[Something]{something}\xBB. \xAB[Bring me]{bring me}\xBB. \xAB[Child]{child}\xBB. \xAB[Dead]{dead}\xBB. [Very common]{very common} [English words]{English words}."),{do:s=>["en:something","en:bring me","en:child","en:dead","en:would you","en:pay"].forEach(t=>s.lex.learn(t,!0))}]},{if:s=>Z(s).lessons===3,steps:[st(De,"en","Lesson{+lesson} three{three}: \xAB[I owe you]{I owe you}\xBB. [I say it]{I say it}, [you write it down]{you write it down}."),{th:"I have run out of places to write it down."}]}],joyce_book:[{n:"I put Signor Schmitz's novel on the marble. He looks at it the way other men look at a bill."},st(De,"it","\xABSenilit\xE0\xBB! [L'ho letto]{I have read it} [due volte]{two times}. [Senti]{listen}:"),{n:"He recites the last page from memory, in Italian, with a Dublin accent. The plasterers stop work to listen. One of them cries."},st(De,"en","[Tell him]{+tell him}: [he is]{+he is} [a great writer]{a great writer}. Neglected{neglected}. [Like me]{like me}."),{th:["\u201CGreat\u201D I know. \u201CWriter\u201D I can guess. \u201CNeglected\u201D must be good too.","A great writer, neglected, like himself. I will leave out the last part."]},{do:s=>{Z(s).book=2,s.dropItem("book"),s.gossip.seed("joyce","errand",1)}}],joyce_sewing:[{n:"I set it on the marble table. The whole table rings."},st(De,"it","\u2026[Questa]{this} \xE8{+is} [una Singer]{a Singer}."),st(De,"it","[Ho chiesto]{I asked for} [una macchina]{a machine} [da scrivere]{for writing}. [Questa]{this} cuce{sews}. [Io non cucio]{I do not sew}. [Nemmeno]{not even} [i miei bottoni]{my own buttons}."),{th:"Scrivere. Cucire. Scriver. Cuser. One of them writes. I have carried the other one across Trieste in a gale."},st(De,"en","[Leave it]{leave it}. Nora{Nora} [will be]{will be} pleased{pleased}. [Now]{+now} \u2014 [the other one]{the other one}."),{do:s=>{Z(s).sewingDelivered=!0,s.clearCarry(),s.placeProp("sewing",129.2,-110.2),s.gossip.seed("joyce","sewing",1,"you",s.S.t,"Caff\xE8 San Marco"),s.gossip.witness("sewing",1,s.player.x,s.player.z,s.people.witnesses(),s.S.t,30),s.lex.learn("it:scrivere"),s.lex.learn("it:cucire"),s.autosave()}}],docker_first:[{th:"A mountain in a cap. And on top of the cap, a gentleman's straw hat, two sizes too small."},st(ci,"sl","[Kaj gleda\u0161]{what are you looking at}, mala{little one}?"),{ch:[{t:"That hat belongs to Professor Joyce.",say:"\u0160apkata e na profesorot.",steps:[st(ci,"sl","Klobuk{hat}? Veter{the wind} [mi ga je dal]{gave it to me}. [Kar veter da]{what the wind gives}, [veter vzame]{the wind takes}. [Jaz ne dam]{I do not give}.")]},{t:"It suits you.",say:"Ti stoi.",steps:[st(ci,"sl","[A ne]{doesn't it}? Gospod{a gentleman} sem{I am} zdaj{now}."),{do:s=>{s.gossip.att.docker+=1}}]}]},st(ci,"sl","Ampak{but}\u2026 [eno uslugo]{one favour} [mi naredi\u0161]{you do for me}, [in listek]{and the slip of paper} [v klobuku]{in the hat} [je tvoj]{is yours}."),st(ci,"sl","Vidi\u0161{you see} kru\u0161arico{?the bread-woman}? Marijo{Marija}? [\u017De eno leto]{for one summer now|for a year now} [ji ho\u010Dem]{I have wanted} [nekaj re\u010Di]{to say something to her}."),st(ci,"sl","[Povej ji]{tell her}: \xAB[Jo\u017Ee \u010Daka]{Jo\u017Ee waits} [pri Rde\u010Dem mostu]{at the Red Bridge} [ob \u0161estih]{at six}.\xBB [Ni\u010D ve\u010D]{nothing more}!"),{th:"Twenty stone of docker, afraid of a woman with a basket of bread on her head."},{do:s=>{Z(s).dockerMet=!0,Z(s).msg="carry"}},{go:"docker_hub"}],docker_hub:[{if:s=>Z(s).msg==="done"&&!Z(s).ticket,go:"docker_reward"},{if:s=>s.gossip.stage("docker","marija")>=1&&!Z(s).dockerBaby,go:"docker_baby"},{ch:[{t:"I will tell her.",if:s=>Z(s).msg==="carry",steps:[st(ci,"sl","[Samo to]{only that}. [Ni\u010D o ljubezni]{nothing about love}. [Ni\u010D]{nothing}!"),{n:"He goes the colour of the Ponte Rosso."}]},{t:"Is there paid work?",if:s=>!Z(s).crate,steps:[st(ci,"sl","[Nesi]{carry} [ta zaboj]{this crate} [\u010Dez most]{across the bridge}, [do stojnic]{to the stalls}. [Pet kron]{five crowns}. [Pazi na veter]{mind the wind}: pomaran\u010De{?oranges} [ne plavajo]{do not swim}."),{do:s=>{Z(s).crate=1,s.spawnCrate()}}]},{t:"(Tell him Marija is expecting.)",if:s=>Z(s).trudna===1&&!s.lex.isFixed("sl:sem tako trudna"),go:"docker_baby_told"},{t:"Go."}]}],docker_reward:[{if:s=>Z(s).msgSaid==="truth",steps:[st(ci,"sl","[Kaj je rekla]{what did she say}? [Naj si umijem vrat]{that I should wash my neck}? \u2026[To je skoraj]{that is almost} \xABda\xBB{yes}!")]},{if:s=>Z(s).msgSaid==="love",steps:[st(ci,"sl","[KAJ si ji rekla]{WHAT did you tell her}?! \u2026[In ona]{and she}? [Ni zbe\u017Eala]{she did not run away}? [Res ne]{truly not}?"),{n:"He sits down on a bollard. The bollard holds, but only just."}]},{if:s=>Z(s).msgSaid==="lie",steps:[st(ci,"sl","[Vrgla je kruh vate]{she threw bread at you}? [Zakaj]{why}? [Kaj si ji rekla]{what did you tell her}?"),{th:"I tell him the wind was very loud. This is true. It is not the answer to his question."}]},st(ci,"sl","[Beseda je beseda]{a word is a word}. [Listek je tvoj]{the slip is yours}. Klobuk{the hat} ostane{stays}. [Dobro mi stoji]{it suits me}."),{n:"He lifts the little straw hat, takes a pawn ticket from the ribbon \u2014 N\xB0 1904 \u2014 and puts the hat back on top of his cap."},{do:s=>{Z(s).ticket=!0,s.addItem("ticket"),s.autosave()}}],docker_baby_told:[{do:s=>{Z(s).trudna=2,s.gossip.seed("docker","marija",1,"you",s.S.t,"the canal"),Z(s).dockerBaby=!0}},st(ci,"sl","\u2026[Marija]? Nose\u010Da{?with child}?"),{n:"He looks at the sky. He looks at the canal. He takes off both hats."},st(ci,"sl","[Potem jo moram poro\u010Diti]{then I must marry her}. [\u0160e govoril nisem z njo]{I have not even spoken to her}, [ampak red je red]{but order is order}."),{th:"I have the feeling I have just carried something heavier than a typewriter."}],docker_baby:[{do:s=>{Z(s).dockerBaby=!0,s.gossip.markReturned("docker","marija")}},st(ci,"sl","[Sli\u0161al sem]{I have heard} \u2014 [od tebe se je za\u010Delo]{it started with you} \u2014 [da je Marija]{that Marija is} nose\u010Da{?with child}."),st(ci,"sl","[Potem jo moram poro\u010Diti]{then I must marry her}. [\u0160e govoril nisem z njo]{I have not even spoken to her}, [ampak red je red]{but order is order}."),{th:"It has come all the way round the harbour and back to me, and it has grown a wedding."}],marija_first:[st(Si,"sl","Kruh{bread}! [Sve\u017E kruh]{fresh bread}! \u2026[Oh, mala]{oh, little one}. [Od kod si]{where are you from}?"),{ch:[{t:"From Macedonia. From Bitola.",say:"Od Makedonija. Od Bitola.",steps:[st(Si,"sl","Dale\u010D{far}. Ubo\u017Eica{poor thing}. Na{here}, vzemi{take it}."),{n:"A roll, still warm. It is the first thing in Trieste that nobody has asked me to pay for."},{do:s=>{s.addItem("bread"),s.gossip.att.marija+=1}}]},{t:"From far away. Is the wind always like this?",say:"Od daleku. Sekoga\u0161 li duva vaka?",steps:[st(Si,"sl","[To]{this}? [To je sapica]{this is a breeze}. [Burja je]{it is the bora} [\u0161ele ko]{only when} [krave letijo]{the cows fly}.")]}]},st(Si,"sl","[Sem tako trudna]{I am so pregnant|I am so tired}. [Od treh zjutraj]{since three in the morning} [na nogah]{on my feet}."),{if:s=>!s.lex.isFixed("sl:sem tako trudna"),steps:[{th:"Pregnant! And on her feet since three in the morning, with that basket. Poor woman."},{do:s=>{Z(s).trudna=1}}]},{do:s=>{Z(s).marijaMet=!0}},{go:"marija_hub"}],marija_hub:[{if:s=>s.gossip.stage("marija","marija")>=1&&!Z(s).marijaAngry,go:"marija_angry"},{ch:[{t:"Give her Jo\u017Ee's message, as he said it.",if:s=>Z(s).msg==="carry",say:"Jo\u017Ee \u010Deka kaj Crveniot most vo \u0161est.",steps:[{do:s=>{Z(s).msg="done",Z(s).msgSaid="truth",s.gossip.att.marija+=1}},st(Si,"sl","[Ob \u0161estih]{at six}? [Jo\u017Ee]? [Tisti hrib]{that hill}? \u2026[Povej mu]{tell him}: [naj si umije vrat]{he should wash his neck}."),{th:"She is smiling at the bread. The bread has done nothing."}]},{t:"Improve the message: \u201CJo\u017Ee says he loves you.\u201D",if:s=>Z(s).msg==="carry",say:"Jo\u017Ee veli deka te ljubi.",steps:[{do:s=>{Z(s).msg="done",Z(s).msgSaid="love"}},st(Si,"sl","Ljubi{loves}?! Mene{me}? [\u0160e besede]{not even a word} [mi ni rekel]{has he said to me} [celo leto]{all summer|all year}!"),{n:"The basket on her head, which has not moved in eleven years, moves."}]},{t:"Spoil the message: \u201CJo\u017Ee says your bread is hard.\u201D",if:s=>Z(s).msg==="carry",say:"Jo\u017Ee veli lebot ti e tvrd.",steps:[{do:s=>{Z(s).msg="done",Z(s).msgSaid="lie",s.gossip.att.marija-=2,s.throwRoll()}},st(Si,"sl","Trd{hard}?! [MOJ kruh]{MY bread}?!"),{n:"She demonstrates how hard. It bounces off my forehead and the wind takes it toward Istria."}]},{t:"When is the baby due?",if:s=>Z(s).trudna>=1&&!s.lex.isFixed("sl:sem tako trudna"),say:"Koga \u045Ce se rodi bebeto?",go:"marija_trudna"},{t:"Tell her the Irishman's typewriter is cursed. (A lie.)",if:s=>Z(s).zMet&&!s.gossip.stage("marija","curse"),say:"Ma\u0161inata na Irecot e prokleta.",steps:[{do:s=>{s.gossip.seed("marija","curse",1,"you",s.S.t,s.placeName(s.player.x,s.player.z)),Z(s).lied=!0}},st(Si,"sl","Prekleta{cursed}? [Jezus, Marija]{Jesus and Mary}. [Nikomur ne povem]{I shall tell nobody}."),{th:"In my village, too, \u201CI shall tell nobody\u201D was how it started."}]},{t:"What are people saying about me?",go:"ask_gossip"},{t:"Go."}]}],marija_trudna:[st(Si,"sl","[Kak\u0161en otrok]{what baby}?! TRUDNA{tired}! Utrujena{?worn out}! [Ne nose\u010Da]{?not expecting}!"),{do:s=>{s.lex.fix("sl:sem tako trudna"),s.lex.learn("sl:nose\u010Da"),Z(s).trudna=3}},{th:"In Slovene \u201Ctrudna\u201D is tired. At home it is with child. Between Bitola and Trieste a woman can get pregnant by crossing a border."},{if:s=>s.gossip.chain.some(t=>t.topic==="marija"),steps:[st(Si,"sl","[Komu si \u0161e povedala]{who else have you told}?!"),{th:"I count on my fingers. I need the other hand."},{do:s=>{s.gossip.att.marija-=1}}]},{if:s=>!s.gossip.chain.some(t=>t.topic==="marija"),steps:[st(Si,"sl","[Ha! Otrok]{ha! a baby}. [Od koga]{by whom}? [Od kruha]{by the bread}?"),{do:s=>{s.gossip.att.marija+=1}}]}],marija_angry:[{do:s=>{Z(s).marijaAngry=!0,s.gossip.markReturned("marija","marija")}},st(Si,"sl","TI{you}! [Pol Trsta mi \u010Destita]{half of Trieste is congratulating me}! [Za otroka]{on the baby}! [Kak\u0161nega otroka]{what baby}?!"),{if:s=>!s.lex.isFixed("sl:sem tako trudna"),steps:[st(Si,"sl","[Rekla sem]{I said} TRUDNA{tired}! Utrujena{?worn out}! [Ne nose\u010Da]{?not expecting}!"),{do:s=>{s.lex.fix("sl:sem tako trudna"),s.lex.learn("sl:nose\u010Da"),Z(s).trudna=3}},{th:"\u201CTrudna\u201D: tired. At home it means with child. I have made a baby out of a border."}]},{if:s=>s.gossip.stage("marija","marija")>=3,steps:[st(Si,"sl","[Dvoj\u010Dka]{twins}! [S stra\u017Enikom]{by a policeman}! [Stra\u017Enika \u0161e pogledala nisem]{I have never so much as looked at a policeman}!")]}],svevo_first:[{th:"Signor Schmitz. He sells paint for the bottoms of ships and writes novels nobody buys. He takes English from Professor Joyce; they pay each other in compliments."},st(ki,"it","Questa{this} \xE8{+is} [l'ultima]{the last} sigaretta{cigarette}. [L'ultima]{the last}. [Lo giuro]{I swear it}."),{n:"He lights another from the end of it."},{do:s=>{Z(s).svevoMet=!0}},{go:"svevo_hub"}],svevo_hub:[{if:s=>Z(s).book===2,go:"svevo_report"},{ch:[{t:"Professor Joyce's typewriter is in pawn.",if:s=>!Z(s).book,say:"La macchina del professore\u2026 Zanetti.",go:"svevo_book"},{t:"Take the cigarette out of his hand. He did say it was the last.",if:s=>(Z(s).cigs||0)<3,go:"svevo_cig"},{t:"Ask him for a German word or three.",if:s=>(Z(s).german||0)<2,say:"Tedesco? Per favore.",go:"svevo_german"},{t:"What are people saying about me?",go:"ask_gossip"},{t:"Go."}]}],svevo_book:[st(ki,"it","[Di nuovo]{again}? [Quell'uomo]{that man} impegnerebbe{would pawn} [sua nonna]{his grandmother}. [E poi]{and then} [scriverebbe]{would write} [un capolavoro]{a masterpiece} [su di lei]{about her}."),st(ki,"it","Quanto{+how much} vuole{wants} [il Zanetti]{Zanetti}? Quaranta{forty}? [Ti do]{I give you} venti{twenty} corone{crowns}, se{if}\u2026"),st(ki,"it","\u2026[se porti]{if you carry} [questo libro]{this book} [a Joyce]{to Joyce}. [Il mio romanzo]{my novel}. [Nessuno]{nobody} [l'ha letto]{has read it}. Nemmeno{not even} [mia moglie]{my wife}. [E lei]{and she} [lo ha pagato]{paid for it}."),{th:["Twenty of something, if I carry a book to somebody. Twenty what? Let it be crowns.","Twenty crowns to carry his novel to Joyce. Nobody has read it. Not even his wife, and she paid for the printing."]},{do:s=>{Z(s).book=1,s.addItem("book")}}],svevo_cig:[{do:s=>{Z(s).cigs=(Z(s).cigs||0)+1,s.pay(1)}},{if:s=>Z(s).cigs===1,steps:[st(ki,"it","Brava{+good girl}! [Portala via]{take it away}! Ecco{here}, [una corona]{one crown}. [Sono libero]{I am free}!"),{n:"He lights another. \u201CQuesta \xE8 l'ultima.\u201D"}]},{if:s=>Z(s).cigs===2,steps:[st(ki,"it","[Di nuovo]{again} brava{+good girl}. [Un'altra corona]{another crown}. [Adesso]{now} [smetto davvero]{I truly stop}."),{n:"He writes the date and the hour in a little book, under forty other dates and hours. He lights another."}]},{if:s=>Z(s).cigs===3,steps:[st(ki,"it","Basta{enough}. [Mi costi]{you cost me} pi\xF9{more} [delle sigarette]{than the cigarettes}."),{th:"Three crowns for three last cigarettes. In Trieste even giving up is a trade."}]}],svevo_german:[{do:s=>{Z(s).german=(Z(s).german||0)+1}},{if:s=>Z(s).german===1,steps:[st(ki,"it","Tedesco{German}? [Ho studiato]{I studied} [in Germania]{in Germany}. Facile{easy}. \xABSchreibmaschine\xBB: [macchina da scrivere]{typewriter}. \xABAusweis\xBB: documenti{papers}. \xABHut\xBB: cappello{hat}."),{do:s=>{["de:schreibmaschine","de:ausweis","de:hut","it:cappello","it:macchina da scrivere","de:die schreibmaschine"].forEach(t=>s.lex.learn(t))}},{th:"Schreibmaschine. It sounds like a typewriter falling down stairs."}]},{if:s=>Z(s).german===2,steps:[st(ki,"it","\xABHalt\xBB: fermati{stop}. \xABBitte\xBB: [per favore]{+please}. \xABWeitergehen\xBB: [circolare]{move along}. E{+and} \xABH\xF6llenmaschine\xBB: [una bomba]{a bomb}. [Non dirla mai]{never say it} [a una guardia]{to a policeman}."),{do:s=>{["de:halt","de:bitte","de:weitergehen","de:h\xF6llenmaschine","de:eine h\xF6llenmaschine","de:die h\xF6llenmaschine"].forEach(t=>s.lex.learn(t))}},{th:"Schreibmaschine: typewriter. H\xF6llenmaschine: bomb. German keeps them close together, like a careful shopkeeper."}]}],svevo_report:[st(ki,"it","Allora{well}? [L'ha guardato]{did he look at it}? [Ha riso]{did he laugh}?"),{ch:[{t:"He has read it twice. He says you are a great writer.",say:"Letto due volte. Grande scrittore.",steps:[st(ki,"it","[Due volte]{two times}?!"),{n:"The cigarette falls out of his mouth. He does not notice. This has never happened before."},st(ki,"it","[Un grande scrittore]{a great writer}\u2026 Ecco{here}: venti{twenty} corone{crowns}. [E questa]{and this} \u2014 questa{this} \xE8{+is} davvero{truly} [l'ultima]{the last}."),{do:s=>{Z(s).book=3,s.pay(20),s.gossip.att.svevo+=2,s.autosave()}}]},{t:"He says it needs more adjectives. (A lie.)",say:"Dice\u2026 pi\xF9 aggettivi.",steps:[st(ki,"it","[Pi\xF9 aggettivi]{more adjectives}\u2026 [Lo sapevo]{I knew it}. [Lo sapevo]{I knew it}."),{n:"He counts out five crowns \u201Cfor the trouble\u201D and goes to stand in the wind, where a man can be alone with a cigarette."},{do:s=>{Z(s).book=3,Z(s).svevoSad=!0,Z(s).lied=!0,s.pay(5)}}]}]}],zanetti_first:[{th:"Three brass balls. Under them, a very small man looking at me through a very large lens."},st(je,"tr","[Cossa la vol]{what do you want}, picia{little one}? Compro{I buy}, vendo{I sell}, [no regalo]{I do not give away}."),{do:s=>{Z(s).zMet=!0}},{go:"zanetti_hub"}],zanetti_away:[st(je,"tr","[Xe ser\xE0]{it is shut}. [Torno subito]{back at once}. [Anca i strozini]{even moneylenders} [bevi caf\xE8]{drink coffee}."),{th:["Shut. Something about coffee.","Shut. Even moneylenders drink coffee, he says."]}],zanetti_hub:[{if:s=>Z(s).machine==="typewriter"||Z(s).machine==="sewing"&&!Z(s).sewingDelivered,steps:[st(je,"tr","[No la voio indrio]{I do not want it back}! Via{away}!")],go:null},{if:s=>Z(s).sewingDelivered&&Z(s).machine==="sewing",go:"zanetti_swap"},{if:s=>s.gossip.fear()>=3||Z(s).haunted,go:"zanetti_terrified"},{if:s=>{let t=s.gossip.pending("zanetti");return t&&(t.topic==="curse"||t.topic==="cheap"||t.topic==="hats"||t.topic==="spy"||t.topic==="ghost")&&!Z(s)["zHeard"+t.topic]},steps:[{do:(s,t)=>{t.p=s.gossip.pending("zanetti"),Z(s)["zHeard"+t.p.topic]=!0,s.confront("zanetti",t.p)}}]},{if:s=>s.gossip.fear()===2&&!Z(s).zFear2,steps:[{do:s=>{Z(s).zFear2=!0}},st(je,"tr","[Ciacole]{gossip}. [Mi no credo]{I do not believe} [ale ciacole]{in gossip}. \u2026[Vinti corone]{twenty crowns}. [No]{+no}: [vinti e basta]{twenty and that is that}. [Portila via ogi]{take it away today}.")]},{if:s=>s.gossip.fear()===1&&!Z(s).zFear1,steps:[{do:s=>{Z(s).zFear1=!0}},st(je,"tr","[Sfiga]{bad luck}? [Una machina]{a machine}? \u2026[Trentad\xF2]{thirty-two}. [Prezo de amicizia]{a friend's price}.")]},{ch:[{t:"Show him the pawn ticket.",if:s=>Z(s).ticket&&!Z(s).priceTold,go:"zanetti_ticket"},{t:s=>"Pay the "+s.price()+" crowns.",if:s=>Z(s).ticket&&Z(s).priceTold&&s.knowsPrice()&&s.S.money>=s.price(),go:"zanetti_pay"},{t:"Pay the four crowns.",if:s=>Z(s).ticket&&Z(s).priceTold&&!s.knowsPrice()&&s.S.money>=4,go:"zanetti_four"},{t:s=>"Twenty crowns, no ticket, no questions?",if:s=>!Z(s).ticket&&s.gossip.fear()===2&&s.S.money>=20,say:"Venti corone. Senza biglietto.",go:"zanetti_pay20"},{t:"Ask for Professor Joyce's machine. I have no ticket.",if:s=>!Z(s).ticket&&!Z(s).askedNoTicket,say:"La macchina del signor Joyce?",steps:[{do:s=>{Z(s).askedNoTicket=!0}},st(je,"tr","[Senza biglieto]{without a ticket}, [no se pol]{it cannot be done}."),{th:"\u201CNo se pol.\u201D The three holiest words in Trieste: It Cannot Be Done."}]},{t:"Tell him the machine is cursed. (A lie.)",if:s=>!Z(s).zTried,say:"La macchina\u2026 maledetta!",steps:[{do:s=>{Z(s).zTried=!0,Z(s).lied=!0}},st(je,"tr","[Bel tentativo]{nice try}. [Xe trenta ani]{for thirty years} [che scolto]{I have listened to} [ste storie]{these stories}. [Mi credo solo]{I believe only} [a quel che sento in giro]{what I hear around town}."),{th:["He does not believe me. Something about what he hears.","He believes only what he hears around town. So it has to reach him from someone else. From several someone elses."]}]},{t:"What are people saying about me?",go:"ask_gossip"},{t:"Go."}]}],zanetti_ticket:[{do:s=>{Z(s).priceTold=!0}},st(je,"tr","[Numero]{number} [milenovecentoquatro]{1904}. [La machina del irlandese]{the Irishman's machine}."),{if:s=>s.price()===40,steps:[st(je,"tr","Trentasie{thirty-six} corone{crowns}, [pi\xF9 quatro]{+plus four} [de interessi]{of interest}. Quaranta{forty}.")]},{if:s=>s.price()!==40,steps:[st(je,"tr","[Per ti]{for you}: {price}. [E no dir niente a nissun]{and say nothing to anybody}.")]},{if:s=>!s.knowsPrice(),steps:[{th:"\u201C\u2026quatro\u2026\u201D Four! Four crowns. Professor Joyce pawned his living for four crowns."}]},{if:s=>s.knowsPrice(),steps:[{th:s=>s.price()===40?"Forty crowns. I have "+s.S.money+".":"A new price. Somebody has been talking."}]},{go:"zanetti_hub"}],zanetti_four:[{n:"I count four crowns onto the counter, one at a time, with dignity."},st(je,"tr","Quatro{+four}?! QUA-RAN-TA{forty}!"),{n:"He opens and shuts both hands four times. The lens has gone red."},{do:s=>{s.lex.learn("it:quaranta"),s.lex.learn("it:qua-ran-ta",!0),s.gossip.seed("zanetti","cheap",1,"you",s.S.t,"the pawnshop"),s.gossip.att.zanetti-=1,Z(s).cheap=!0}},{th:"Forty. Not four. In Italian the difference is one small syllable and thirty-six crowns."}],zanetti_pay:[{do:s=>{s.pay(-s.price()),Z(s).paid=!0}},st(je,"tr","[Conta giusto]{correctly counted}. Ecco{here}: [la machina]{the machine}. [Con la carta dentro]{with the paper inside}. [Mi no lezo]{I do not read} [roba cuss\xEC]{such stuff}."),{th:["He has the money. He is pushing the machine at me. Something about reading.","He says he does not read such stuff. I think he has read all seven pages."]},{do:s=>s.giveMachine("typewriter")}],zanetti_pay20:[{do:s=>{s.pay(-20),Z(s).paid=!0}},st(je,"tr","[Vinti]{twenty}. [E mi no go visto niente]{and I have seen nothing}."),{go:"zanetti_which"}],zanetti_terrified:[{if:s=>!Z(s).haunted,steps:[st(je,"tr","[Go sent\xEC tuto]{I have heard everything}! [In piaza]{in the piazza}, [in caf\xE8]{in the caf\xE9}, [dala Maria]{from Marija}! [Quela machina]{that machine}!"),{do:s=>{s.gossip.held.zanetti.curse&&(s.gossip.markReturned("zanetti","curse"),Z(s).lied&&(Z(s).lieBack=!0))}}]},st(je,"tr","[Portila via]{take it away}! Gratis{for nothing}! Subito{at once}!"),{if:s=>Z(s).ticket,steps:[{n:"He reads the number off my ticket without touching it, and fetches the machine with a pair of fire tongs."},{do:s=>s.giveMachine("typewriter")}],go:null},{go:"zanetti_which"}],zanetti_which:[st(je,"tr","Quala{which one}? [Quela per scriver]{the one for writing} [o quela per cuser]{or the one for sewing}?! Presto{quick}!"),{th:"Two machines on the shelf. Two words. One of them I need."},{ch:[{t:"\xABPer scriver!\xBB",steps:[{do:s=>s.giveMachine("typewriter")},{n:"He pushes it across the counter with a broom handle and pulls the shutter down behind it."}]},{t:"\xABPer cuser!\xBB",steps:[{do:s=>s.giveMachine("sewing")},{n:"He pushes it across the counter with a broom handle and pulls the shutter down behind it."},{th:"It is heavier than I expected. And it has a wheel. Do typewriters have a wheel?"}]},{t:"Point at the shelf.",steps:[{do:s=>s.giveMachine("sewing")},{n:"He follows my finger to the nearest machine and shoves it across with a broom handle."},{th:"It is heavier than I expected. And it has a wheel. Do typewriters have a wheel?"}]}]}],zanetti_swap:[st(je,"tr","[Ancora ti]{you again}! [No la xe quela]{it is not that one}? [Ciapa anca l'altra]{take the other one too}! [Tute do]{both of them}! Via{away}!"),{n:"The shutter goes up a hand's breadth. A typewriter comes out. The shutter comes down on the broom handle."},{do:s=>s.giveMachine("typewriter")}],haunt:[{n:"Lady Burton passes through the counter. Mr Zanetti does not see her. He sees his stock."},{do:s=>{s.audio.sfx("clack"),setTimeout(()=>s.audio.sfx("clack"),120),setTimeout(()=>s.audio.sfx("clack"),260),setTimeout(()=>s.audio.sfx("ding"),520)}},st(je,"tr","[Chi xe]{who is it}? [Chi toca]{who is touching} [la machina]{the machine}?!"),{n:"On the shelf, the typewriter types a line all by itself. The carriage returns. Ding."},st(Ti,"en","[A fair hand]{a fair hand}, [for a tradesman's shelf]{for a tradesman's shelf}."),st(je,"tr","[Madona santa]{Holy Mother}! [La scrivi da sola]{it writes by itself}!"),{do:s=>{Z(s).haunted=!0,Z(s).hauntT=s.S.t,s.gossip.seed("zanetti","curse",2,"you",s.S.t,"the pawnshop"),s.gossip.seed("tonin","curse",3,"zanetti",s.S.t,"the pawnshop")}},{go:"zanetti_terrified"}],police_stop:[{do:s=>{Z(s).policeMet=!0,s.audio.sfx("whistle")}},st(ui,"de","Halt{halt}! [Stehen bleiben]{stand still}! Ausweis{papers}, bitte{please}!"),{th:["He is barking. It has a great many consonants in it.","Halt. Papers. Please. I understood a policeman. I am not sure I wanted to."]},{if:s=>s.gossip.stage("police","errand")>=2,steps:[{do:s=>{s.confront("police",{topic:"errand",stage:s.gossip.stage("police","errand")})}},{th:s=>s.lex.knows("de:h\xF6llenmaschine")?"H\xF6llenmaschine. A bomb. Professor Joyce asked me to fetch his typewriter, and by the time it crossed the piazza it was a bomb.":"He keeps saying \u201CMaschine\u201D. That is the Professor's machine. And another word in front of it that I do not like the sound of."}]},{go:"police_choice"}],police_choice:[{ch:[{t:"Show him the pawn ticket.",if:s=>Z(s).ticket,steps:[st(ui,"de","[Was ist das]{what is that}? [Ein Pfandschein]{a pawn ticket}\u2026 Schreibmaschine{typewriter}\u2026 Joyce. [Der Ire]{the Irishman}!"),st(ui,"de","Schreibmaschine{typewriter}. [Nicht]{not} H\xF6llenmaschine{infernal machine}. Hm. [Schade]{a pity}. Weitergehen{move along}!"),{do:s=>{Z(s).policeClear=!0,s.gossip.held.police.errand=1,s.lex.learn("de:schreibmaschine")}},{th:"He looks disappointed. I think he has been waiting his whole career for a bomb."}]},{t:"\u201CSch\xFClerin. Herr Joyce. Berlitz.\u201D",if:s=>s.lex.knows("de:ausweis"),steps:[st(ui,"de","Berlitz! [Ich lerne dort]{I am learning there} Italienisch{Italian}! [Dritte Lektion]{third lesson}!"),st(ui,"it","Buon\u2026 giorno{+good day}. Io{+I}\u2026 sono{am}\u2026 [una guardia]{a policeman}."),{do:s=>{Z(s).policeClear=!0,s.gossip.att.police+=2,s.gossip.held.police.errand=Math.min(s.gossip.held.police.errand||0,1)}},{th:"The Empire is learning Italian. It has reached lesson three."}]},{t:"Show him a page of the Professor's chapter.",if:s=>Z(s).machine==="typewriter",steps:[st(ui,"de","[Das ist]{that is} [kein Deutsch]{not German}. [Das ist]{that is} [auch kein Englisch]{not English either}. [Das ist ein Code]{that is a code}!"),{do:s=>{s.gossip.seed("police","spy",2,"you",s.S.t,s.placeName(s.player.x,s.player.z)),Z(s).policeSus=!0}},{th:"Professor Joyce will be pleased. He has always wanted a serious reader."}]},{t:"Curtsey and say \u201CDobar den.\u201D",steps:[st(ui,"de","Was{what}? [Sprechen Sie Deutsch]{do you speak German}? [Nein]{no}? [Nat\xFCrlich nicht]{naturally not}."),{n:"He writes for a long time in a small book. He writes my height. He writes the wind."},{do:s=>{s.gossip.seed("police","spy",1,"you",s.S.t,s.placeName(s.player.x,s.player.z)),Z(s).policeSus=!0}}]},{t:"Run.",steps:[{do:s=>s.policeChase()}]}]}],police_caught:[st(ui,"de","[Weglaufen]{running away}! [Vor einem Beamten]{from an official}! [Das kommt ins Protokoll]{that goes in the report}!"),{do:s=>{s.gossip.seed("police","spy",2,"you",s.S.t,s.placeName(s.player.x,s.player.z)),s.gossip.att.police-=1}},{go:"police_choice"}],police_machine:[{do:s=>{Z(s).policeMachine=!0,s.audio.sfx("whistle"),s.forceDrop(),s.panic()}},st(ui,"de","Halt{halt}! [Die H\xF6llenmaschine]{the infernal machine}! Hinstellen{put it down}! Langsam{slowly}!"),{n:"I put it down. Slowly. The whole Corso remembers an appointment elsewhere."},{n:"He draws his sabre and prods the space bar. Clack. He prods the carriage lever. DING."},{do:s=>{s.audio.sfx("clack"),setTimeout(()=>s.audio.sfx("ding"),500),s.gossip.markReturned("police","errand")}},{th:"He has arrested a typewriter."},{ch:[{t:"\u201CSchreibmaschine! Nicht H\xF6llenmaschine!\u201D",if:s=>s.lex.knows("de:schreibmaschine")&&s.lex.knows("de:h\xF6llenmaschine"),steps:[st(ui,"de","Schreib\u2026maschine{typewriter}. [Aha]. [F\xFCr Buchstaben]{for letters}."),st(ui,"de","[Das Protokoll]{the report} [wird berichtigt]{will be corrected}. [In dreifacher Ausfertigung]{in triplicate}. Weitergehen{move along}!"),{do:s=>{Z(s).policeClear=!0,s.gossip.held.police.errand=1}},{th:"I have corrected the Imperial and Royal Police in their own language. I shall have to sit down."}]},{t:"Press a key, to show him it is only a typewriter.",steps:[{n:"I type the only thing I can spell: N E D A. He reads the page above it, over my shoulder, moving his lips."},st(ui,"de","[Das ist]{that is} [kein Deutsch]{not German}. [Das ist]{that is} [auch kein Englisch]{not English either}."),st(ui,"de","[Zwei Bl\xE4tter]{two sheets} [als Beweis]{as evidence}. Weitergehen{move along}!"),{do:s=>{s.losePages(2,!1),Z(s).policeClear=!0,s.gossip.held.police.errand=2}},{th:"Two pages of the chapter are now evidence. Somewhere in Vienna a clerk is going to have a very strange afternoon."}]},{t:"Show him the pawn ticket.",if:s=>Z(s).ticket,steps:[st(ui,"de","[Ein Pfandschein]{a pawn ticket}. Schreibmaschine{typewriter}. [Ordnungsgem\xE4\xDF]{all in order}. [Schade]{a pity}. Weitergehen{move along}!"),{do:s=>{Z(s).policeClear=!0,s.gossip.held.police.errand=1,s.lex.learn("de:schreibmaschine")}}]}]},{do:s=>s.calm()}],tonin_hub:[st(An,"tr","[Ultima edizion]{latest edition}! [Cossa te sa]{what do you know}, mula{girl}? Pago{I pay} [per le notizie]{for news}!"),{ch:[{t:"Sell him the truth: Joyce pawned his typewriter.",if:s=>!Z(s).soldTruth,say:"Il professore\u2026 la macchina\u2026 Zanetti.",steps:[{do:s=>{Z(s).soldTruth=!0,s.pay(1)}},st(An,"tr","Vecia{old news}! [Lo sa tuti]{everybody knows it}. [Una corona]{one crown}, [per la fadiga]{for the effort}.")]},{t:"Sell him a lie: the typewriter is cursed.",if:s=>Z(s).zMet&&!s.gossip.stage("tonin","curse"),say:"La macchina \xE8\u2026 maledetta.",steps:[{do:s=>{s.gossip.seed("tonin","curse",1,"you",s.S.t,s.placeName(s.player.x,s.player.z)),Z(s).lied=!0,s.pay(3)}},st(An,"tr","Maledeta{cursed}?! [Tre corone]{three crowns}! [Questa la va in prima pagina]{this goes on the front page}!"),{th:"It came out of my mouth before I had finished thinking it. He is already running."}]},{t:"Buy a newspaper. (1 crown)",if:s=>s.S.money>=1&&!s.has("news"),steps:[{do:s=>{s.pay(-1),s.addItem("news")}},st(An,"tr","\xABIl Piccolo\xBB! [Tuto vero]{all true}, [quasi]{nearly}!")]},{t:"What are people saying about me?",go:"ask_gossip"},{t:"Go."}]}],isabel_first:[{th:"A lady in black is standing in the Roman arch. The bora blows straight through her, and her veil streams the wrong way."},st(Ti,"en","[Good morning]{+good morning}, child{child}. [You can see me]{you can see me}. [How]{how} inconvenient{inconvenient}."),st(Ti,"en","This{+this} is{+is} [my husband's arch]{my husband's arch}. Richard's{Richard's}. [They named it]{they named it} [for him]{for him}."),{th:s=>Z(s).readArch?"The sign says nobody knows who Riccardo was. I decide not to mention the sign.":"Arco di Riccardo. Richard's Arch. It is Roman. I do not think her husband was Roman."},st(Ti,"en","[I burned]{I burned} [his manuscripts]{his manuscripts}, [you know]{+you know}. [For his own good]{for his own good}. One{+one} does{does} miss{miss} it{it}."),{do:s=>{Z(s).isabelMet=!0,s.gossip.witness("ghost",1,s.player.x,s.player.z,s.people.witnesses(),s.S.t,22)}},{go:"isabel_hub"}],isabel_hub:[{if:s=>Z(s).deal&&!Z(s).haunted,steps:[st(Ti,"en","[I am going]{I am going}, child{child}. [A Lady]{a Lady} [does not hurry]{does not hurry}.")],go:null},{ch:[{t:"Madam\u2026 are you dead?",if:s=>!Z(s).askedDead,say:"You\u2026 dead?",steps:[{do:s=>{Z(s).askedDead=!0}},st(Ti,"en","Since{since} [eighteen ninety-six]{1896}. [Do not]{+do not} stare{stare}; [it is]{+it is} rude{rude}.")]},{t:"Tell her what the sign says about Riccardo.",if:s=>Z(s).readArch&&!Z(s).toldSign,steps:[{do:s=>{Z(s).toldSign=!0}},st(Ti,"en","[The sign]{the sign} is{+is} mistaken{mistaken}."),{n:"The temperature under the arch, which was low, becomes personal."}]},{t:"Ask her to frighten the pawnbroker.",if:s=>Z(s).zMet&&!Z(s).deal&&Z(s).machine!=="typewriter",say:"Please. Zanetti. Boo?",go:"isabel_deal"},{t:"Go. Politely. Backwards."}]}],isabel_deal:[st(Ti,"en","Haunt{haunt} [a tradesman]{a tradesman}? [I am]{+I am} [a Lady]{a Lady}. \u2026What{+what} [would you]{would you} pay{pay}?"),st(Ti,"en","[Bring me]{bring me} something{something} [to burn]{to burn}. [A manuscript]{a manuscript}. [An indecent one]{an indecent one}, [for preference]{for preference}."),{th:["She wants something. To\u2026 burn? A manu-script. I know one manuscript in all Trieste.","She wants a manuscript to burn. An indecent one. I know exactly one manuscript in Trieste, and I am told it is very indecent."]},{ch:[{t:"Promise her the Professor's chapter.",say:"Yes. Manuscript. Joyce.",steps:[st(Ti,"en","[An Irishman]{an Irishman}. [It will]{it will} [burn beautifully]{burn beautifully}. [Very well]{very well}."),{do:s=>{Z(s).deal="chapter",s.isabelToPawn(),s.autosave()}},{th:"I have just sold a chapter I do not own to a woman who is not alive. Father would say I am settling in."}]},{t:"Offer today's newspaper instead.",if:s=>s.has("news"),steps:[{do:s=>{s.dropItem("news"),s.burnFx(),Z(s).newsBurned=!0}},st(Ti,"en","Journalism{journalism}. [It burns]{it burns} [too quickly]{too quickly}. [A beginning]{a beginning}. [Now]{+now}, [the manuscript]{the manuscript}.")]},{t:"No. Not that.",steps:[st(Ti,"en","[Then]{then} [good morning]{+good morning}.")]}]}],ask_gossip:[{do:(s,t)=>s.askGossip(t.npc)}],hat_return:[{do:(s,t)=>s.returnHat(t.npc)}],ending_joyce:[{do:s=>{Z(s).ending=!0}},{n:"I set the machine on the marble. Professor Joyce lays both hands on it, the way a priest does, or a piano tuner."},{if:s=>s.gossip.stage("joyce","curse")>=2,steps:[st(De,"it","[\xC8 vero]{is it true} [che scrive da sola]{that it writes by itself}? Magari{if only}! [Che scriva lei]{let it write} [il capitolo]{the chapter}!"),{do:s=>{s.gossip.markReturned("joyce","curse"),Jf(s)&&(Z(s).lieBack=!0)}},{th:s=>Jf(s)?"My own lie, home again by way of the whole town, asking after its supper.":"I never said it was cursed. In Trieste that is no obstacle to having said it."}]},{if:s=>s.gossip.stage("joyce","sewing")>=2,steps:[st(De,"it","[Stamattina]{this morning} [tre persone]{three people} [mi hanno portato]{have brought me} [i pantaloni]{their trousers}. Perch\xE9{why}?"),{do:s=>s.gossip.markReturned("joyce","sewing")}]},{if:s=>Z(s).deal==="chapter",go:"ending_ghost"},{if:s=>s.S.pages>=4,go:"ending_a"},{go:"ending_wind"}],ending_ghost:[{do:s=>s.isabelAppear()},{n:"The gas lamps dip. Between the scaffolding and the counter there is suddenly a great deal of black silk."},st(Ti,"en","[The chapter]{the chapter}, child{child}. [We agreed]{we agreed}."),{ch:[{t:"Give her the chapter. A promise is a promise.",steps:[{do:s=>{Z(s).burned="chapter",s.burnFx(!0)}},{go:"ending_b"}]},{t:"Offer her Signor Schmitz's novel instead.",if:s=>s.has("book"),steps:[st(Ti,"en","[A novel]{a novel}? [By a paint manufacturer]{by a paint manufacturer}? \u2026[It will do]{it will do}."),{do:s=>{Z(s).burned="book",s.dropItem("book"),s.burnFx(!0)}},{n:"\u201CSenilit\xE0\u201D burns slowly and with dignity, like a book that expected nothing else."},{th:"Signor Schmitz says nobody has read it. Now somebody has done something with it."},{if:s=>s.S.pages>=4,go:"ending_a"},{go:"ending_wind"}]}]}],ending_a:[{do:s=>s.finish("A")}],ending_b:[{do:s=>s.finish("B")}],ending_wind:[{n:s=>"He counts the pages. He counts them again. There are "+s.S.pages+" of seven. The rest are in the Adriatic, or in Vienna, or on a policeman."},{do:s=>{Z(s).burned="wind",s.finish("B")}}]};eu.police_idle=[{if:s=>s.S.carry==="typewriter"&&!Z(s).policeClear&&!Z(s).policeMachine&&s.gossip.stage("police","errand")>=3,go:"police_machine"},{if:s=>Z(s).policeClear,steps:[st(ui,"de","[Die Sch\xFClerin]{the pupil}! [Gr\xFC\xDF Gott]{good day}. Weitergehen{move along}, bitte{please}.")],go:null},st(ui,"de","[Ich beobachte Sie]{I am watching you}. [Dienst ist Dienst]{duty is duty}."),{ch:[{t:"What are people saying about me?",go:"ask_gossip"},{t:"Try again with the papers.",go:"police_choice"},{t:"Go."}]}];iu={typewriter:{title:"MACCHINE DA SCRIVERE \xB7 Schreibmaschinen \xB7 Pisalni stroji",th:"Pisalni stroji: writing machines. So \u201Cmacchine da scrivere\u201D is the same, and so is that German avalanche: Schreibmaschinen.",learn:["it:macchine da scrivere","it:scrivere","it:da scrivere","de:schreibmaschinen","de:schreibmaschine","de:die schreibmaschine"]},hats:{title:"CAPPELLI \xB7 H\xFCte \xB7 Klobuki",th:"Klobuki: hats. Cappelli. H\xFCte. Three words, and the wind wants all of them.",learn:["it:cappelli","it:cappello","de:h\xFCte","de:hut"]},tabak:{title:"K.K. TABAK-TRAFIK \xB7 Tabacchi \xB7 Tobak",th:"Tobak. The Emperor sells the tobacco himself here. \u201CK.K.\u201D is on everything, like dust.",learn:["it:tabacchi","de:tabak"]},bread:{title:"PANE \xB7 Brot \xB7 Kruh",th:"Kruh, pane, Brot. I could ask for bread in three languages now and pay for it in none.",learn:["it:pane","de:brot"]},pawn:{title:"PEGNI \xB7 Pfandleihe \xB7 Zastavljalnica",th:"Zastavljalnica: the place where you leave things as a pledge. Pegni. Pfandleihe.",learn:["it:pegni","de:pfandleihe"]},gov:{title:"I.R. LUOGOTENENZA \xB7 K.K. Statthalterei \xB7 C.kr. Namestni\u0161tvo",th:"Namestni\u0161tvo: the Governor's office. In German it has more consonants, as befits a government.",learn:["de:statthalterei"]},tailor:{title:"SARTORIA \xB7 Schneiderei \xB7 Kroja\u010D",th:"Kroja\u010D: a tailor. Sartoria. Schneiderei.",learn:["it:sartoria","de:schneiderei"]},pharm:{title:"FARMACIA \xB7 Apotheke \xB7 Lekarna",th:"Lekarna: medicines. Farmacia. Apotheke.",learn:["it:farmacia","de:apotheke"]},arch:{title:"ARCO DI RICCARDO \u2014 chi era Riccardo? Nessuno lo sa.",th:"\u201CWho was Riccardo? Nobody knows.\u201D Somebody went to the trouble of painting that on a board.",learn:[],flag:"readArch"}}});var nh,tp=He(()=>{nu();_r();Oi();nh=class{constructor(t){this.G=t,this.active=!1,this.stack=[],this.ctx={},this.node=null,this.lastFrac=1,this.unknown=[],this.asked=0,this.view=null,this.cool=0}start(t,e={}){let i=this.G;this.active=!0,this.ctx=e,this.unknown=[],this.asked=0,this.lastFrac=1,this.lastSpeaker=e.npc?.id||null,this.stack=[],this.goto(t),i.onDialogue(!0,e),this.next()}goto(t){this.node=typeof t=="string"?t:null;let e=typeof t=="string"?eu[t]:t;if(!e){console.warn("no node",t),this.stack=[];return}this.stack=[{steps:e,i:0}]}end(){this.active&&(this.active=!1,this.stack=[],this.view=null,this.G.ui.dialogue(null),this.G.onDialogue(!1,this.ctx))}next(){let t=this.G,e=0;for(;this.active&&e++<200;){let i=this.stack[this.stack.length-1];if(!i){this.end();return}if(i.i>=i.steps.length){this.stack.pop();continue}let n=i.steps[i.i++];if(n.if){if(n.if(t,this.ctx)){if(n.steps)"go"in n?this.stack=[{steps:[...n.steps,n.go?{go:n.go}:{end:!0}],i:0}]:this.stack.push({steps:n.steps,i:0});else if("go"in n)if(n.go)this.goto(n.go);else{this.end();return}}continue}if(n.do){let r=n.do(t,this.ctx);Array.isArray(r)&&this.stack.push({steps:r,i:0});continue}if(n.go){this.goto(n.go);continue}if(n.end){this.end();return}if(n.ch){this.showChoices(n,i);return}this.showLine(n);return}}showLine(t){let e=this.G,i;if(t.s&&t.s!=="neda"){let n=t.t.replace("{price}",e.price()+" corone"),r=e.blowProb(),a=e.lex.render(t.l,n,r);e.lex.expose(a),e.flushWords(),this.lastFrac=a.blown.size?Math.min(a.frac,.5):a.frac,this.lastSpeaker=t.s;for(let c of a.unknown)this.unknown.includes(c)||this.unknown.push(c);i={kind:"line",who:Oe[t.s]||t.s,id:t.s,html:a.html,lang:t.l,blown:a.blown.size>0,st:t};let o=e.people.by[t.s],l=e.lex.plain(n),h=se(l.length*.055,1.2,6);o&&(o.rig.talk=h),e.audio.speak(t.s,l,t.l),a.blown.size&&!e.S.flags.blowHint&&(e.S.flags.blowHint=!0,e.toast("The wind took some of that. Press <b>R</b> to ask again \u2014 better still, wait for the gust to pass.",7))}else if(t.s==="neda")i={kind:"line",who:"Neda",id:"neda",html:"\u201C"+t.plain+"\u201D",lang:"mk"},e.audio.speak("neda",t.plain,"mk");else if(t.th!==void 0){let n=t.th;typeof n=="function"&&(n=n(e,this.ctx)),Array.isArray(n)&&(n=this.lastFrac<.62?n[0]:n[1]),i={kind:"thought",who:"Neda thinks",html:n}}else if(t.n!==void 0){let n=t.n;typeof n=="function"&&(n=n(e,this.ctx)),i={kind:"narr",html:n}}else{this.next();return}this.view=i,this.cool=.25,e.ui.dialogue(i)}showChoices(t,e){let i=this.G,n=t.ch.filter(l=>!l.if||l.if(i,this.ctx)).map(l=>({c:l,label:typeof l.t=="function"?l.t(i,this.ctx):l.t})),r=this.lastSpeaker,a=r&&r!=="police"&&(i.gossip.att[r]??0)>=-1,o=this.unknown.filter(l=>!i.lex.knows(l));if(a&&o.length&&this.asked<3){let l=i.lex.words.get(o[0]);l&&n.push({ask:o[0],label:`\xAB${l.o}\xBB\u2026? Ask ${Oe[r]} what that means.`})}if(!n.length){this.next();return}this.view={kind:"choice",opts:n,st:t,fr:e},this.cool=.3,i.ui.dialogue(this.view)}choose(t){let e=this.view;if(!e||e.kind!=="choice"||this.cool>0)return;let i=e.opts[t];if(!i)return;let n=this.G;if(n.audio.sfx("tick"),i.ask){let o=n.lex.words.get(i.ask);this.asked++,n.lex.learn(i.ask),n.flushWords(),e.fr.i--,this.stack.push({steps:[{n:`${Oe[this.lastSpeaker]} acts it out, with feeling. \xAB${o.o}\xBB: ${o.g}.`}],i:0}),this.next();return}let r=i.c;r.do&&r.do(n,this.ctx);let a=[];r.say&&a.push({s:"neda",plain:r.say}),r.steps&&a.push(...r.steps),r.go?a.push({go:r.go}):r.steps&&this.node&&/_hub$/.test(this.node)&&a.push({go:this.node}),this.unknown=[],a.length&&this.stack.push({steps:a,i:0}),this.next()}advance(){!this.active||this.cool>0||!this.view||this.view.kind!=="choice"&&(this.G.audio.stopVoice(),this.next())}again(){let t=this.view;t&&t.kind==="line"&&t.blown&&(this.G.audio.stopVoice(),this.showLine(t.st))}update(t){this.cool>0&&(this.cool-=t)}}});function vs(s){return s?s.replace(/^Key/,"").replace(/^Digit/,"").replace("ShiftLeft","Shift").replace("ShiftRight","R-Shift").replace("ControlLeft","Ctrl").replace("ArrowLeft","\u2190").replace("ArrowRight","\u2192").replace("ArrowUp","\u2191").replace("ArrowDown","\u2193").replace("Escape","Esc"):"?"}var ip,ep,su,pt,br=He(()=>{ip=[["forward","Walk forward"],["back","Walk back"],["left","Walk left"],["right","Walk right"],["run","Hurry"],["interact","Talk / use"],["carry","Pick up / put down"],["brace","Brace against the wind"],["camLeft","Turn camera left"],["camRight","Turn camera right"],["journal","Notebook"],["pause","Pause menu"]],ep={forward:"KeyW",back:"KeyS",left:"KeyA",right:"KeyD",run:"ShiftLeft",interact:"KeyE",carry:"KeyF",brace:"Space",camLeft:"ArrowLeft",camRight:"ArrowRight",journal:"Tab",pause:"Escape"},su="tt_keys_v1",pt={keys:{...ep},down:new Set,pressed:new Set,rawPressed:new Set,mouse:{dx:0,dy:0,drag:!1,wheel:0},virtual:{move:null,hold:new Set,press:new Set},capture:null,init(s){try{Object.assign(this.keys,JSON.parse(localStorage.getItem(su)||"{}"))}catch{}addEventListener("keydown",t=>{if(this.capture){t.preventDefault();let e=this.capture;this.capture=null,e(t.code);return}if(!(t.target&&/INPUT|TEXTAREA|SELECT/.test(t.target.tagName))){if(["Tab","Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(t.code)&&t.preventDefault(),!t.repeat){this.rawPressed.add(t.code);for(let e in this.keys)this.keys[e]===t.code&&this.pressed.add(e)}this.down.add(t.code)}}),addEventListener("keyup",t=>this.down.delete(t.code)),addEventListener("blur",()=>this.down.clear()),s.addEventListener("mousedown",()=>{this.mouse.drag=!0}),addEventListener("mouseup",()=>{this.mouse.drag=!1}),addEventListener("mousemove",t=>{this.mouse.drag&&(this.mouse.dx+=t.movementX,this.mouse.dy+=t.movementY)}),s.addEventListener("wheel",t=>{this.mouse.wheel+=Math.sign(t.deltaY)},{passive:!0}),s.addEventListener("contextmenu",t=>t.preventDefault())},held(s){return this.down.has(this.keys[s])||this.virtual.hold.has(s)},hit(s){return this.pressed.has(s)||this.virtual.press.has(s)},endFrame(){this.pressed.clear(),this.rawPressed.clear(),this.virtual.press.clear(),this.mouse.dx=0,this.mouse.dy=0,this.mouse.wheel=0},rebind(s,t){for(let e in this.keys)this.keys[e]===t&&e!==s&&(this.keys[e]=this.keys[s]);this.keys[s]=t,localStorage.setItem(su,JSON.stringify(this.keys))},resetKeys(){this.keys={...ep},localStorage.removeItem(su)},label(s){return vs(this.keys[s])}}});function Dv(s){return s>=2?"\u2665\u2665":s===1?"\u2665":s===0?"\xB7":s===-1?"\u2717":"\u2717\u2717"}var sp,Bi,Nv,sh,np,rp=He(()=>{Oi();br();Jc();_r();sp="tt_settings_v1",Bi=Object.assign({subtitles:!0,subSize:1,music:.7,sfx:.8,voice:.7,camSens:1,invertY:!1,quality:1,hints:!0},(()=>{try{return JSON.parse(localStorage.getItem(sp)||"{}")}catch{return{}}})()),Nv=()=>localStorage.setItem(sp,JSON.stringify(Bi)),sh=class{constructor(t){this.G=t;let e=this.root=document.getElementById("ui");e.innerHTML=`
      <div id="hud">
        <div id="obj"><div class="cart-h">The errand</div><div id="obj-t"></div></div>
        <div id="vane"><div id="vane-dial"><div id="vane-arrow"></div></div><div id="vane-bars"></div><div id="vane-l">BORA</div></div>
        <div id="purse"></div>
        <div id="prompt"></div>
        <div id="brace">HOLD <b></b> \u2014 BRACE!</div>
        <div id="amb"></div>
        <div id="toasts"></div>
      </div>
      <div id="dlg"></div>
      <div id="menu"></div>
      <div id="card"></div>`,this.$=i=>document.getElementById(i),this.bars=[];for(let i=0;i<8;i++){let n=ql("i");this.$("vane-bars").appendChild(n),this.bars.push(n)}this.menuStack=[],this.amb=[],this.dlgView=null,this.sel=0,this.$("dlg").addEventListener("click",i=>{let n=i.target.closest("[data-i]");n?t.dialogue.choose(+n.dataset.i):i.target.closest("[data-again]")?t.dialogue.again():t.dialogue.advance()}),this.applySettings()}applySettings(){document.documentElement.style.setProperty("--sub",Bi.subSize),this.$("amb").style.display=Bi.subtitles?"":"none"}showHud(t){this.$("hud").style.display=t?"":"none"}hud(t){let e=this.G,i=e.S,n=e.wind,r=n.at(e.player.x,e.player.z),a=Math.atan2(n.dir.x,n.dir.z)-e.cam.yaw;this.$("vane-arrow").style.transform=`rotate(${-a*180/Math.PI+180}deg)`;let o=Math.round(Math.min(1,r/1.2)*8);this.bars.forEach((u,d)=>{u.className=d<o?d>=6?"on hot":"on":""}),this.$("vane").classList.toggle("warn",n.phase==="warn"||n.phase==="peak"&&r>.6);let l=e.needBrace();this.$("brace").style.display=l&&Bi.hints?"block":"none",l&&(this.$("brace").querySelector("b").textContent=pt.label("brace"));let h=i.money+"|"+i.items.join(",")+"|"+e.hatsHeld.length+"|"+i.pages+"|"+i.carry+"|"+i.damage;if(h!==this._pk){this._pk=h;let u=`<span class="coin">${i.money}</span><span class="lbl">crowns</span>`,d={ticket:"pawn ticket N\xB0 1904",book:"\u201CSenilit\xE0\u201D",bread:"a bread roll",news:"\u201CIl Piccolo\u201D"};for(let f of i.items)u+=`<span class="item">${d[f]||f}</span>`;if(e.hatsHeld.length&&(u+=`<span class="item">${e.hatsHeld.length} stray hat${e.hatsHeld.length>1?"s":""}</span>`),i.flags.machine==="typewriter"){u+='<span class="pages">';for(let f=0;f<7;f++)u+=`<i class="${f<i.pages?"on":""}"></i>`;u+="</span>"}this.$("purse").innerHTML=u}let c=e.objectiveText();c!==this._ob&&(this._ob=c,this.$("obj-t").textContent=c);for(let u=this.amb.length-1;u>=0;u--){let d=this.amb[u];d.t-=t,d.t<=0&&(d.e.remove(),this.amb.splice(u,1))}}prompt(t){if(t!==this._pr){this._pr=t;let e=this.$("prompt");e.innerHTML=t||"",e.style.display=t?"block":"none"}}ambient(t,e,i=5,n=""){let r=ql("div","amb-line "+n,(t?`<b>${Ye(t)}</b> `:"")+e);for(this.$("amb").appendChild(r),this.amb.push({e:r,t:i});this.amb.length>4;)this.amb[0].e.remove(),this.amb.shift()}toast(t,e=4,i=""){for(let r of this.$("toasts").children)if(r.innerHTML===t)return;let n=ql("div","toast "+i,t);for(this.$("toasts").appendChild(n),setTimeout(()=>n.classList.add("out"),e*1e3),setTimeout(()=>n.remove(),e*1e3+600);this.$("toasts").children.length>2;)this.$("toasts").firstChild.remove()}dialogue(t){let e=this.$("dlg");if(this.dlgView=t,this.sel=0,!t){e.className="",e.innerHTML="";return}t.kind==="choice"?(e.className="show choice",e.innerHTML='<div class="ch-h">Neda</div>'+t.opts.map((i,n)=>`<button class="ch${i.ask?" ask":""}" data-i="${n}"><i>${n+1}</i>${Ye(i.label)}</button>`).join(""),this.hilite()):(e.className="show "+t.kind+(t.id?" sp-"+t.id:""),e.innerHTML=(t.who?`<div class="who">${Ye(t.who)}${t.lang&&np[t.lang]?`<span class="lang">${np[t.lang]}</span>`:""}</div>`:"")+`<div class="txt">${t.html}</div><div class="more">${t.blown?'<span data-again="1"><b>R</b> \u201CCome? Again?\u201D</span> \xB7 ':""}<b>${pt.label("interact")}</b> \u25B8</div>`)}hilite(){[...this.$("dlg").querySelectorAll(".ch")].forEach((t,e)=>t.classList.toggle("sel",e===this.sel))}dialogueKeys(){let t=this.dlgView,e=this.G;if(t)if(t.kind==="choice"){let i=t.opts.length;(pt.rawPressed.has("ArrowDown")||pt.hit("back"))&&(this.sel=(this.sel+1)%i,this.hilite()),(pt.rawPressed.has("ArrowUp")||pt.hit("forward"))&&(this.sel=(this.sel+i-1)%i,this.hilite());for(let n=0;n<i;n++)if(pt.rawPressed.has("Digit"+(n+1))||pt.rawPressed.has("Numpad"+(n+1))){e.dialogue.choose(n);return}(pt.hit("interact")||pt.rawPressed.has("Enter"))&&e.dialogue.choose(this.sel)}else pt.rawPressed.has("KeyR")?e.dialogue.again():(pt.hit("interact")||pt.rawPressed.has("Enter")||pt.hit("brace"))&&e.dialogue.advance()}journal(t=this._tab||"errand"){this._tab=t;let e=this.G,i=e.S,n="";if(t==="errand")n=`<h3>What I am supposed to be doing</h3><p>${Ye(e.objectiveText())}</p><h3>What I have</h3><p>${i.money} crowns${i.items.length?", "+i.items.map(r=>({ticket:"pawn ticket N\xB0 1904",book:"Signor Schmitz\u2019s novel",bread:"a bread roll",news:"a newspaper"})[r]||r).join(", "):""}.</p>`+(i.flags.machine==="typewriter"?`<p>Pages of the chapter still with the machine: <b>${i.pages}</b> of 7. Knocks it has taken: ${i.damage}.</p>`:"")+`<h3>How to get about</h3><p>The bora blows from the hills to the sea. Streets that run with it are wind tunnels; cross streets and the old town are sheltered. Ropes are strung along the worst pavements: walk beside one and you hold on. In a gust, brace (<b>${pt.label("brace")}</b>) or be moved.</p><p>Hats that blow off can be caught by running into them. Their owners pay to have them back.</p>`;else if(t==="words"){let r=e.lex.stats();n='<p class="note">Words turn from foreign to plain as I hear them often enough, read them on a three-language sign, or get someone to act them out.</p>';for(let a of["it","sl","de","en"]){let o=r[a],l=o.seen?Math.round(o.known/o.seen*100):0;n+=`<h3>${th[a].name} <span class="pct">${o.known} of ${o.seen} met</span></h3><div class="bar"><i style="width:${l}%"></i></div><div class="words">`+o.list.filter(h=>a!=="sl"||h.ff||h.n>0).sort((h,c)=>h.k===c.k?h.o.localeCompare(c.o):h.k?-1:1).slice(0,80).map(h=>`<span class="${h.k?"k":"u"} l-${a}">${Ye(h.o)}${h.k?` <em>${Ye(h.ff&&!h.fixed?h.ff:h.g)}</em>`:""}</span>`).join("")+"</div>"}}else{let r=e.gossip;n='<p class="note">What I do, people see. What people see, they tell. What they tell is seldom what they saw.</p>';let a=Object.keys(En).filter(o=>r.returned[o]);a.length||(n+="<p>Nothing has come back to me yet. That does not mean nothing is being said.</p>");for(let o of a){let l=Object.keys(r.returned).find(c=>c.startsWith(o+":")).split(":")[1],h=r.trace(l,o);n+=`<h3>${En[o].name}</h3><div class="chain">`,n+=h.map(c=>`<div class="hop"><b>${Oe[c.from]==="Neda"?"What I did":Oe[c.from]}</b> \u2192 <b>${Oe[c.to]}</b>${c.place?` <span class="pl">(${Ye(c.place)})</span>`:""}<br>\u201C\u2026${Ye(En[o].en[c.stage-1])}.\u201D</div>`).join(""),n+=`<div class="hop back">\u2026and ${Oe[l]} said it to my face.</div></div>`}e.heardLog.length&&(n+="<h3>Overheard</h3>",n+=e.heardLog.slice(-8).reverse().map(o=>`<p class="over"><b>${Oe[o.from]}</b> to <b>${Oe[o.to]}</b>: ${o.html}</p>`).join("")),n+='<h3>How people feel about me</h3><div class="att">'+Object.keys(r.att).filter(o=>o!=="isabel").map(o=>`<span>${Oe[o]} ${Dv(r.att[o])}</span>`).join("")+"</div>"}this.openMenu(`<div class="panel book"><div class="tabs">${[["errand","The errand"],["words","Words"],["talk","Talk of the town"]].map(([r,a])=>`<button data-tab="${r}" class="${r===t?"on":""}">${a}</button>`).join("")}</div><div class="scroll">${n}</div><div class="foot"><b>${pt.label("journal")}</b> close</div></div>`,"journal"),this.$("menu").querySelectorAll("[data-tab]").forEach(r=>r.onclick=()=>this.journal(r.dataset.tab))}openMenu(t,e){let i=this.$("menu");i.innerHTML=t,i.className="show m-"+e,this.menuName=e}closeMenu(){let t=this.$("menu");t.className="",t.innerHTML="",this.menuName=null}title(){let t=this.G,e=t.saves.some(i=>i);this.openMenu(`<div class="title"><div class="t-top">Trieste \xB7 Februar 1912 \xB7 Trst</div><h1>The Typewriter<br><span>of Trieste</span></h1><div class="t-sub">a comedy in a high wind</div>
      <div class="t-menu"><button data-a="new">New game</button>${e?'<button data-a="cont">Continue</button><button data-a="load">Load</button>':""}<button data-a="opt">Options</button><button data-a="credits">Credits</button></div>
      <div class="t-foot">${vs(pt.keys.forward)}${vs(pt.keys.left)}${vs(pt.keys.back)}${vs(pt.keys.right)} walk \xB7 drag mouse or \u2190\u2192 look \xB7 ${pt.label("interact")} talk \xB7 ${pt.label("brace")} brace \xB7 ${pt.label("carry")} carry</div></div>`,"title"),this.bind({new:()=>t.newGame(),cont:()=>t.loadLatest(),load:()=>this.slots("load","title"),opt:()=>this.options("title"),credits:()=>this.credits()})}pause(){let t=this.G;this.openMenu('<div class="panel"><h2>Paused</h2><div class="list"><button data-a="res">Back to the wind</button><button data-a="save">Save</button><button data-a="load">Load</button><button data-a="opt">Options</button><button data-a="quit">Quit to title</button></div></div>',"pause"),this.bind({res:()=>t.resume(),save:()=>this.slots("save","pause"),load:()=>this.slots("load","pause"),opt:()=>this.options("pause"),quit:()=>t.toTitle()})}slots(t,e){let i=this.G;i.readSaves();let n=(r,a)=>`<button data-s="${a}" ${t==="load"&&!r?"disabled":""}><b>${a===0?"Autosave":"Slot "+a}</b> ${r?Ye(r.label)+" <em>"+new Date(r.when).toLocaleString()+"</em>":"<em>empty</em>"}</button>`;this.openMenu(`<div class="panel"><h2>${t==="save"?"Save":"Load"}</h2><div class="list">${i.saves.map((r,a)=>t==="save"&&a===0?"":n(r,a)).join("")}<button data-a="back">Back</button></div></div>`,"slots"),this.$("menu").querySelectorAll("[data-s]").forEach(r=>r.onclick=()=>{let a=+r.dataset.s;t==="save"?(i.save(a),this.slots("save",e),this.toast("Saved.")):i.load(a)}),this.bind({back:()=>e==="title"?this.title():this.pause()})}options(t){let e=this.G,i=Bi,n=(a,o,l=0,h=1,c=.05)=>`<label>${o}<input type="range" data-k="${a}" min="${l}" max="${h}" step="${c}" value="${i[a]}"></label>`,r=(a,o)=>`<label>${o}<input type="checkbox" data-k="${a}" ${i[a]?"checked":""}></label>`;this.openMenu(`<div class="panel wide"><h2>Options</h2><div class="cols"><div>
      <h3>Sound</h3>${n("music","Music")}${n("sfx","Wind and effects")}${n("voice","Voices")}
      <h3>Text</h3>${r("subtitles","Subtitles for overheard speech and sounds")}${n("subSize","Text size",.8,1.6,.1)}${r("hints","Hints")}
      <h3>Camera and picture</h3>${n("camSens","Look sensitivity",.3,2.5,.1)}${r("invertY","Invert vertical look")}${n("quality","Render scale",.5,1.5,.25)}
      </div><div><h3>Keys</h3><div class="keys">${ip.map(([a,o])=>`<div><span>${o}</span><button data-key="${a}">${vs(pt.keys[a])}</button></div>`).join("")}</div><button data-a="reset">Reset keys</button></div></div>
      <div class="list"><button data-a="back">Back</button></div></div>`,"options"),this.$("menu").querySelectorAll("[data-k]").forEach(a=>a.oninput=()=>{i[a.dataset.k]=a.type==="checkbox"?a.checked:+a.value,Nv(),this.applySettings(),e.applySettings()}),this.$("menu").querySelectorAll("[data-key]").forEach(a=>a.onclick=()=>{a.textContent="press a key\u2026",a.classList.add("wait"),pt.capture=o=>{(o!=="Escape"||a.dataset.key==="pause")&&pt.rebind(a.dataset.key,o),this.options(t)}}),this.bind({back:()=>t==="title"?this.title():this.pause(),reset:()=>{pt.resetKeys(),this.options(t)}})}credits(){this.openMenu(`<div class="panel wide"><h2>Credits</h2><div class="scroll"><p>Everything you see and hear was made for this game in code: models, textures, animation, music, voices and sound. No asset packs. No generated images, models or audio.</p>
      <p><b>Engine</b> three.js (MIT). <b>Fonts</b> Federo, Alegreya and UnifrakturMaguntia (SIL Open Font License), Special Elite (Apache 2.0).</p>
      <p><b>With apologies to</b> James Joyce, Ettore Schmitz, Isabel Lady Burton (d. 1896, and here regardless), the Imperial and Royal Police, and the Caff\xE8 San Marco, which opened in 1914.</p>
      <p>The bora is real. So are the ropes.</p></div><div class="list"><button data-a="back">Back</button></div></div>`,"credits"),this.bind({back:()=>this.title()})}bind(t){this.$("menu").querySelectorAll("[data-a]").forEach(e=>e.onclick=()=>{this.G.audio.sfx("tick"),t[e.dataset.a]&&t[e.dataset.a]()})}cards(t,e=""){return new Promise(i=>{let n=this.$("card"),r=-1,a=this.G,o=()=>{if(r++,r>=t.length){n.className="",n.innerHTML="",n.onclick=null,this.cardNext=null,i();return}let l=t[r];n.className="show "+e+" "+(l.cls||""),n.innerHTML=`<div class="card-in">${l.h?`<h2>${l.h}</h2>`:""}<p>${l.t}</p><div class="more"><b>${pt.label("interact")}</b> \u25B8</div></div>`,a.audio.sfx("clack")};this.cardNext=o,n.onclick=o,o()})}},np={it:"Italian",tr:"Triestine",sl:"Slovene",de:"German",en:"English"}});var ru,kv,Uv,rh,ap=He(()=>{Oi();ru={joyce:{f0:150,range:.38,rate:1.1,shift:1,wave:"sawtooth"},svevo:{f0:118,range:.2,rate:1,shift:.97,wave:"sawtooth"},zanetti:{f0:215,range:.28,rate:1.5,shift:1.18,wave:"square"},police:{f0:92,range:.1,rate:1.3,shift:.9,wave:"sawtooth",stac:!0},docker:{f0:70,range:.14,rate:.72,shift:.8,wave:"sawtooth"},marija:{f0:235,range:.42,rate:1,shift:1.1,wave:"triangle"},tonin:{f0:340,range:.35,rate:1.55,shift:1.32,wave:"square"},isabel:{f0:255,range:.14,rate:.72,shift:1.05,wave:"triangle",ghost:!0},neda:{f0:262,range:.25,rate:1.25,shift:1.16,wave:"triangle",soft:!0}},kv={a:[800,1250],e:[480,1900],i:[300,2300],o:[500,900],u:[340,760]},Uv={a:"a",\u00E0:"a",\u00E1:"a",\u00E4:"e",e:"e",\u00E8:"e",\u00E9:"e",i:"i",\u00EC:"i",y:"i",j:"i",o:"o",\u00F2:"o",\u00F6:"e",u:"u",\u00F9:"u",\u00FC:"i"},rh=class{constructor(){this.ctx=null,this.vol={music:.7,sfx:.8,voice:.7},this.tracks={},this.cur=null,this.want=null,this.voiceNodes=[]}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.master=e.createGain(),this.master.connect(e.destination),this.gM=e.createGain(),this.gS=e.createGain(),this.gV=e.createGain();for(let l of[this.gM,this.gS,this.gV])l.connect(this.master);this.echo=e.createDelay(1),this.echo.delayTime.value=.23;let i=e.createGain();i.gain.value=.42,this.echo.connect(i),i.connect(this.echo),this.echo.connect(this.gV);let n=e.sampleRate*2,r=e.createBuffer(1,n,e.sampleRate),a=r.getChannelData(0);for(let l=0;l<n;l++)a[l]=Math.random()*2-1;this.noise=r;let o=(l,h,c)=>{let u=e.createBufferSource();u.buffer=r,u.loop=!0;let d=e.createBiquadFilter();d.type=l,d.frequency.value=h,d.Q.value=c;let f=e.createGain();return f.gain.value=0,u.connect(d),d.connect(f),f.connect(this.gS),u.start(),{fl:d,g:f}};this.w1=o("bandpass",420,.7),this.w2=o("bandpass",1500,9),this.w3=o("lowpass",160,.5),this.setVol(),this.want&&this.music(this.want)}setVol(t){t&&Object.assign(this.vol,t),this.ctx&&(this.gM.gain.value=this.vol.music*.55,this.gS.gain.value=this.vol.sfx,this.gV.gain.value=this.vol.voice*.5)}async music(t){if(this.want=t,!this.ctx||this.cur===t)return;let e=this.ctx;if(this.cur=t,this.src){this.srcG.gain.setTargetAtTime(0,e.currentTime,.5);let o=this.src;setTimeout(()=>{try{o.stop()}catch{}},2500),this.src=null}if(!t)return;let i=this.tracks[t];if(!i)try{let a=await fetch("music/"+t+".mp3");if(!a.ok)throw 0;i=await e.decodeAudioData(await a.arrayBuffer()),this.tracks[t]=i}catch{return}if(this.cur!==t)return;let n=e.createBufferSource();n.buffer=i,n.loop=!/^end/.test(t);let r=e.createGain();r.gain.value=0,r.gain.setTargetAtTime(1,e.currentTime+.2,.7),n.connect(r),r.connect(this.gM),n.start(),this.src=n,this.srcG=r}preload(t){this.ctx&&t.forEach(async e=>{if(!this.tracks[e])try{let i=await fetch("music/"+e+".mp3");i.ok&&(this.tracks[e]=await this.ctx.decodeAudioData(await i.arrayBuffer()))}catch{}})}duck(t){this.srcG&&this.srcG.gain.setTargetAtTime(t,this.ctx.currentTime,.3)}wind(t,e,i){if(!this.ctx)return;let n=this.ctx.currentTime,r=se(t,0,1.4);this.w1.g.gain.setTargetAtTime(.03+r*r*.42,n,.25),this.w1.fl.frequency.setTargetAtTime(260+r*620,n,.3),this.w2.g.gain.setTargetAtTime((e?.05:0)+Math.max(0,r-.6)*.16+i*.03,n,.2),this.w2.fl.frequency.setTargetAtTime(900+r*1300+Math.sin(n*2.3)*160,n,.15),this.w3.g.gain.setTargetAtTime(.1+r*.5,n,.4)}sfx(t,e=1){let i=this.ctx;if(!i)return;let n=i.currentTime,r=this.gS,a=(l,h,c,u,d,f=0,p=r)=>{let x=i.createOscillator(),m=i.createGain();x.type=l,x.frequency.setValueAtTime(h,n+f),c!==h&&x.frequency.exponentialRampToValueAtTime(Math.max(1,c),n+f+u),m.gain.setValueAtTime(0,n+f),m.gain.linearRampToValueAtTime(d*e,n+f+.005),m.gain.exponentialRampToValueAtTime(1e-4,n+f+u),x.connect(m),m.connect(p),x.start(n+f),x.stop(n+f+u+.05)},o=(l,h,c,u,d,f=0,p)=>{let x=i.createBufferSource();x.buffer=this.noise,x.loop=!0;let m=i.createBiquadFilter();m.type=l,m.frequency.setValueAtTime(h,n+f),p&&m.frequency.exponentialRampToValueAtTime(p,n+f+u),m.Q.value=c;let g=i.createGain();g.gain.setValueAtTime(0,n+f),g.gain.linearRampToValueAtTime(d*e,n+f+.004),g.gain.exponentialRampToValueAtTime(1e-4,n+f+u),x.connect(m),m.connect(g),g.connect(r),x.start(n+f,Math.random()),x.stop(n+f+u+.05)};switch(t){case"tick":o("bandpass",3200,2,.03,.25);break;case"clack":o("bandpass",2400,1.5,.035,.6),a("sine",190,90,.05,.35);break;case"ding":a("sine",2093,2093,1.1,.3),a("sine",3140,3140,.7,.12),a("sine",5270,5270,.3,.05);break;case"coin":a("sine",1760,1760,.12,.22),a("sine",2637,2637,.3,.22,.07);break;case"word":a("triangle",660,660,.14,.2),a("triangle",990,990,.3,.2,.1);break;case"whoosh":o("bandpass",500,1.2,.5,.5,0,2600);break;case"whistle":for(let l=0;l<2;l++)a("square",2750,2750,.32,.09,l*.42),a("square",2900,2900,.32,.07,l*.42);break;case"splash":o("lowpass",1800,.5,.6,.6,0,300);break;case"thud":a("sine",120,40,.25,.8),o("lowpass",500,.5,.12,.5);break;case"paper":o("highpass",2500,.5,.12,.25),o("highpass",3e3,.5,.1,.2,.09);break;case"step":o("bandpass",900+Math.random()*500,1,.05,.09);break;case"bell":a("sine",220,220,3.5,.35),a("sine",277,277,2.6,.2),a("sine",554,554,2.2,.15),a("sine",660,655,1.5,.1);break;case"fire":for(let l=0;l<14;l++)o("bandpass",1200+Math.random()*2500,3,.05,.3,l*.11+Math.random()*.05);o("lowpass",400,.5,1.6,.25);break;case"bad":a("sawtooth",220,110,.3,.15);break;case"good":a("triangle",523,523,.12,.2),a("triangle",659,659,.12,.2,.1),a("triangle",784,784,.3,.2,.2);break;default:break}}stopVoice(){for(let t of this.voiceNodes)try{t.stop()}catch{}this.voiceNodes=[]}speak(t,e,i){let n=this.ctx;if(!n)return;this.stopVoice();let r=ru[t]||ru[this.alias?.[t]]||ru.neda,a=n.currentTime+.03,o=n.createOscillator();o.type=r.wave;let l=n.createBiquadFilter(),h=n.createBiquadFilter();l.type=h.type="bandpass",l.Q.value=5,h.Q.value=7;let c=n.createGain();c.gain.value=0;let u=n.createGain();u.gain.value=.6,o.connect(l),o.connect(h),l.connect(c),h.connect(u),u.connect(c);let d=r.ghost?this.echo:this.gV;c.connect(d),r.ghost&&c.connect(this.gV);let f=n.createBufferSource();f.buffer=this.noise,f.loop=!0;let p=n.createBiquadFilter();p.type="highpass",p.frequency.value=3200;let x=n.createGain();x.gain.value=0,f.connect(p),p.connect(x),x.connect(this.gV);let m=r.stac||i==="de",g=i==="it"||i==="tr",v=a,S=0,_=(r.soft?.5:1)*(t==="tonin"?1.2:1),R=e.toLowerCase().slice(0,90),M=.075/r.rate,y=0;for(let b=0;b<R.length&&v-a<5;b++){let L=R[b],A=Uv[L];if(A){let I=kv[A],D=M*(m?.8:g?1.15:1)*(.85+Math.random()*.4),P=g?Math.sin(S*.9+y)*.6+Math.sin(S*.37)*.4:m?S%3===0?.6:-.2:Math.sin(S*.7)*.5,U=r.f0*(1+r.range*P)*(1-y*.012);o.frequency.setTargetAtTime(U,v,.012),l.frequency.setTargetAtTime(I[0]*r.shift,v,.01),h.frequency.setTargetAtTime(I[1]*r.shift,v,.01),c.gain.setTargetAtTime(.55*_,v,.008),c.gain.setTargetAtTime(m?.05:.22*_,v+D*.75,.012),v+=D,S++}else L===" "?(c.gain.setTargetAtTime(0,v,.015),v+=M*.55,y+=.6):/[.,!?;:…—]/.test(L)?(c.gain.setTargetAtTime(0,v,.02),v+=L===","?.12:.24,y=0,L==="?"&&o.frequency.setTargetAtTime(r.f0*(1+r.range*1.4),v-.3,.05)):(c.gain.setTargetAtTime(.1*_,v,.006),/[sšzžcčfhx]/.test(L)&&(x.gain.setValueAtTime(.12*_*(m?1.5:1),v),x.gain.setTargetAtTime(0,v+.03,.012)),v+=M*(m?.42:.3))}if(c.gain.setTargetAtTime(0,v,.03),r.ghost){let b=n.createOscillator(),L=n.createGain();b.frequency.value=5.5,L.gain.value=9,b.connect(L),L.connect(o.frequency),b.start(a),b.stop(v+.3),this.voiceNodes.push(b)}return o.start(a),o.stop(v+.3),f.start(a),f.stop(v+.3),this.voiceNodes.push(o,f),v-a}}});var Ji,_s,La,Fv,au,Ke,ah,Ov,op,oh,lp=He(()=>{br();Oi();Ji="#1b1512",_s="#efe3c6",La="#b3261c",Fv="#6f7f96",au=46,Ke=640,ah=150,Ov=[{t:"Yesterday, at about the hour of vespers, I carried my typewriter"},{gap:4},{t:"into the Old Town, with a thirst upon me."},{gap:3},{t:"I pawned it at the sign of"},{knot:[{t:"a tavern",no:"No. The tavern came after. And before."},{t:"three brass balls",ok:1}]},{t:"by a Roman arch, for six-and-thirty crowns."},{gap:4},{gust:1},{t:"The ticket I put, for safety,"},{knot:[{t:"in the band of my hat",ok:1},{t:"in my pocket",no:"My pockets were pawned in 1909."}]},{t:"and the hat I put upon my head."},{gap:5},{t:"Then on the Red Bridge the bora"},{gust:2},{gap:3},{t:"took the hat, ticket and all,"},{hat:1},{gap:4},{t:"and it was caught by a"},{mountain:1},{t:"in a cap."},{gap:2},{t:"That is exactly what happened. Exactly."},{end:1}],op={typewriter:"\u043C\u0430\u0448\u0438\u043D\u0430 \u0437\u0430 \u043F\u0438\u0448\u0443\u0432\u0430\u045A\u0435!",hat:"\u0448\u0430\u043F\u043A\u0430",bora:"\u0432\u0435\u0442\u0435\u0440",Bridge:"\u043C\u043E\u0441\u0442",crowns:"\u043A\u0440\u0443\u043D\u0438",thirst:"???",arch:"\u0430\u0440\u043A\u0430",ticket:"\u0431\u0438\u043B\u0435\u0442",pawned:"\xABimpegnata\xBB",balls:"\u0442\u0440\u0438 \u0442\u043E\u043F\u043A\u0438"},oh=class{constructor(t){this.G=t,this.cv=document.getElementById("page"),this.x=this.cv.getContext("2d"),this.phase="off",this.cover=!1,this.auto=!1,addEventListener("resize",()=>this.resize()),this.resize()}resize(){let t=this.cv,e=Math.min(devicePixelRatio||1,1.5);t.width=Math.round(innerWidth*e),t.height=Math.round(innerHeight*e),t.style.width=innerWidth+"px",t.style.height=innerHeight+"px",this.k=t.height/1080,this.W=t.width/this.k}build(){let t=this.x;t.font=`${au}px "Special Elite", monospace`;let e=t.measureText("n").width;this.cw=e;let i=this.plats=[],n=this.texts=[],r=this.events=[],a=260,o=0;this.notes=[];let l=(c,u,d={})=>{let f=t.measureText(c).width,p={x0:a-6,x1:a+f+6,y:u-34,solid:!0,...d},x={t:c,x:a,y:u,w:f,i0:o,pl:p,...d};o+=c.length,i.push(p),n.push(x),p.tx=x;let m=a;for(let g of c.split(" ")){let v=g.replace(/[^A-Za-z]/g,"");op[v]&&this.notes.push({x:m,y:u-52,t:op[v],r:(v.length*37%9-4)*.012}),m+=t.measureText(g+" ").width}return x};for(let c of Ov)if(c.t)l(c.t,Ke),a=i[i.length-1].x1+e*.6;else if(c.gap)r.push({k:"gap",x:a,w:c.gap*e}),a+=c.gap*e;else if(c.knot){let u=a+e;a=u;let d=l(c.knot[0].t,Ke,{opt:c.knot[0],knot:r.length});a=u+e*1.5;let f=l(c.knot[1].t,Ke-ah,{opt:c.knot[1],knot:r.length}),p=Math.max(d.x+d.w,f.x+f.w);r.push({k:"knot",x:u,x1:p,a:d,b:f,done:!1}),a=p+e*1.6}else if(c.gust)r.push({k:"gust",x:a-200,n:c.gust});else if(c.hat)r.push({k:"hat",x:a-120});else if(c.mountain){let u=e*9;i.push({x0:a,x1:a+u,y:Ke-34,solid:!0}),this.mount={x:a,w:u},a+=u+e}else c.end&&(this.endX=a-160);let h=i.filter(c=>!c.opt||c.opt===void 0).slice();for(let c of i){let u=null;for(let d of i)d!==c&&Math.abs(d.y-c.y)<5&&d.x0>=c.x1-2&&d.x0-c.x1<44&&(!u||d.x0<u.x0)&&(u=d);u&&(c.x1=u.x0+1)}this.total=o}start(){let t=this.G;this.resize(),this.build(),this.phase="in",this.t=0,this.cover=!1,this.cv.style.display="block",this.cv.style.opacity=0,this.p={x:300,y:Ke-34,vx:0,vy:0,ground:!0,ph:0,face:1,duck:!1,hat:!0},this.cam=0,this.reveal=26,this.gust=0,this.gustCd=7,this.msg=null,this.check=300,this.hat=null,this.falls=0,this.endT=0,this.streaks=[],this.clk=0,this.blown=[],t.ui.showHud(!1),t.ui.prompt(""),t.audio.sfx("ding")}finish(){this.phase="out",this.t=0,this.cover=!1}update(t){let e=this.G,i=e.R.post.uniforms;if(this.phase==="in"){this.t+=t;let f=se(this.t/1.5);i.uInk.value=f,this.cv.style.opacity=ps(.45,1,f),f>=1&&(this.phase="play",this.cover=!0),this.draw(t);return}if(this.phase==="out"){this.t+=t;let f=se(this.t/1.3);i.uInk.value=1-f,this.cv.style.opacity=1-ps(0,.6,f),this.draw(t),f>=1&&(this.phase="off",this.cv.style.display="none",i.uInk.value=0,e.ui.showHud(!0),e.pageDone());return}if(this.phase!=="play")return;let n=this.p,r=this.cw;this.t+=t;let a=this.texts.filter(f=>f.x<n.x+1150).reduce((f,p)=>Math.max(f,p.i0+p.t.length),0);if(this.reveal<a&&(this.reveal=Math.min(a,this.reveal+t*34),this.clk-=t,this.clk<=0&&(this.clk=.07,e.audio.sfx("clack",.3))),this.msg){if(this.msg.t-=t,this.msg.t<=0){let f=this.msg;this.msg=null,f.then&&f.then()}this.draw(t);return}let o=(pt.held("right")?1:0)-(pt.held("left")?1:0),l=pt.hit("forward")||pt.hit("brace")||pt.rawPressed.has("ArrowUp"),h=pt.held("back");pt.held("camRight")&&(o=1),pt.held("camLeft")&&(o=-1),this.auto&&([o,l,h]=this.pilot()),this.gustCd-=t,this.gustCd<=0&&this.gust<=0&&(this.gust=2.3,this.gustCd=6.5+Math.random()*3,e.audio.sfx("whoosh"));for(let f of this.events)f.k==="gust"&&!f.done&&n.x>f.x&&(f.done=!0,this.gust=2.6,this.gustCd=7,e.audio.sfx("whoosh"));let c=this.gust>0&&this.gust<1.9;this.gust>0&&(this.gust-=t),n.duck=h&&n.ground;let u=n.duck?0:o*340;c&&!n.duck&&(u-=n.ground?430:560),o&&(n.face=o),l&&n.ground&&!n.duck&&(n.vy=-900,n.ground=!1,e.audio.sfx("tick")),n.vy+=2400*t;let d=n.y;n.x+=u*t,n.y+=n.vy*t,n.x=Math.max(200,n.x),n.ground=!1;for(let f of this.plats)f.solid&&n.x>f.x0&&n.x<f.x1&&d<=f.y+10&&n.y>=f.y&&n.vy>=0&&(n.y=f.y,n.vy=0,n.ground=!0,n.on=f);if(n.ground&&Math.abs(u)>10&&(n.ph+=t*13),n.vx=u,n.ground&&n.on&&!n.on.opt&&n.on.x0+60>this.check&&n.x>n.on.x0+30&&n.x<n.on.x0+90&&(this.check=n.on.x0+60),n.y>1250){if(this.falls++,e.audio.sfx("bad"),this.falls>=3){for(let f of this.events)if(f.k==="gap"&&f.x>this.check-100&&!f.fill){f.fill=!0,this.plats.push({x0:f.x-8,x1:f.x+f.w+8,y:Ke-34,solid:!0,patch:f}),this.falls=0;break}}this.say("\u2014 where was I? \u2014",1,()=>this.respawn())}for(let f of this.events)if(f.k==="knot"&&!f.done&&n.ground&&n.on&&n.on.knot!==void 0&&(n.on===f.a.pl||n.on===f.b.pl)&&n.x>n.on.x0+(n.on.x1-n.on.x0)*.45){let p=n.on.tx,x=p===f.a?f.b:f.a;p.opt.ok?(f.done=!0,x.struck=1,x.pl.solid=x===f.a,e.audio.sfx("good"),this.check=p.x+20,this.checkY=p.pl.y):(p.struck=1,e.audio.sfx("bad"),this.say(p.opt.no,2.6,()=>{p.pl.solid=!1,p.dead=!0,this.respawn(f.x-120),e.audio.sfx("ding")}))}for(let f of this.events)f.k==="hat"&&!f.done&&n.x>f.x&&(f.done=!0,n.hat=!1,this.hat={x:n.x,y:n.y-150,vx:520,vy:-420,r:0},this.gust=2.4,e.audio.sfx("whoosh"));if(this.hat&&!this.hat.caught){let f=this.hat,p=this.mount;f.vy+=500*t,f.x+=f.vx*t,f.y+=f.vy*t,f.r+=t*9;let x=p.x+p.w*.5,m=Ke-250;f.x>x-500&&(f.x+=(x-f.x)*t*2.2,f.y+=(m-f.y)*t*2.6,f.vx*=.96,f.vy*=.9,Math.hypot(f.x-x,f.y-m)<14&&(f.caught=!0,f.x=x,f.y=m,f.r=-.2,e.audio.sfx("thud")))}n.x>this.endX&&(this.endT+=t,this.endT>1.6&&this.finish()),this.draw(t)}say(t,e,i){this.msg={text:t,t:e,d:e,then:i}}respawn(t){let e=this.p;e.x=t??this.check,e.y=(t?Ke-34:this.checkY??Ke-34)-4,t&&(this.checkY=null),e.vy=0,e.vx=0}pilot(){let t=this.p;if(this.gust>0&&t.ground)return[0,!1,!0];let e=!1,i=t.on;if(t.ground&&i){if(!this.plats.some(r=>r.solid&&r!==i&&Math.abs(r.y-i.y)<5&&r.x0<=i.x1+14&&r.x1>i.x1+14)&&t.x>i.x1-26){if(this.gustCd<1.2)return[0,!1,!1];e=!0}for(let r of this.events)r.k==="knot"&&!r.done&&(r.b.opt.ok?!r.b.dead:r.a.dead)&&i.y>Ke-60&&t.x>r.x-12&&t.x<r.x+60&&(e=!0)}return[1,e,!1]}draw(t){let e=this.x,i=this.k,n=this.p,r=this.W;e.setTransform(i,0,0,i,0,0),e.fillStyle=_s,e.fillRect(0,0,r,1080),this.cam+=(se(n.x-r*.36,0,1e6)-this.cam)*Math.min(1,t*5);let a=this.cam;e.strokeStyle="rgba(179,38,28,0.35)",e.lineWidth=2,e.beginPath(),e.moveTo(150-a*0,0),e.lineTo(150,1080),e.stroke(),e.fillStyle="rgba(27,21,18,0.05)";for(let o=0;o<70;o++){let l=((o*733-a*.2)%(r+200)+r+200)%(r+200)-100,h=o*397%1080;e.fillRect(l,h,30+o%5*14,1.2)}e.fillStyle="rgba(27,21,18,0.07)",e.fillRect(0,0,r,60),e.fillRect(0,1020,r,60),e.font='30px "Special Elite", monospace',e.fillStyle="rgba(27,21,18,0.55)",e.textBaseline="alphabetic",e.fillText("J. A. J. \u2014 Trieste \u2014 Feb. 1912 \u2014 as told to N.",190,120),e.save(),e.translate(-a,0),e.font=`${au}px "Special Elite", monospace`;for(let o of this.texts){if(o.x-a>r+100||o.x+o.w-a<-100)continue;let l=Math.floor(this.reveal)-o.i0;if(l<=0)continue;let h=o.t.slice(0,l);e.fillStyle=o.dead?"rgba(27,21,18,0.3)":o.opt?La:Ji,e.fillText(h,o.x,o.y),o.struck&&(o.struck=Math.min(o.t.length+1,o.struck+t*30),e.fillStyle=Ji,e.fillText("x".repeat(Math.min(o.t.length,Math.floor(o.struck))),o.x,o.y))}for(let o of this.plats)o.patch&&(e.fillStyle="rgba(27,21,18,0.55)",e.fillText("-".repeat(Math.round(o.patch.w/this.cw)),o.patch.x,Ke));for(let o of this.events)if(o.k==="gap"&&!o.fill&&o.x-a<r&&o.x-a>-300){e.fillStyle="rgba(27,21,18,0.28)";for(let l=0;l<Math.round(o.w/this.cw);l++){let h=this.t*2+l*1.7+o.x;e.save(),e.translate(o.x+l*this.cw-26-Math.sin(h)*14,Ke+70+Math.sin(h*1.3)*26+l*16),e.rotate(Math.sin(h)*.8),e.fillText("aeiou"[l%5],0,0),e.restore()}}for(let o of this.events)o.k==="knot"&&!o.done&&o.x-a<r&&(e.strokeStyle=La,e.lineWidth=3,e.beginPath(),e.moveTo(o.x-6,Ke-ah-30),e.quadraticCurveTo(o.x-30,Ke-ah/2-20,o.x-6,Ke-6),e.stroke(),e.font="italic 26px Alegreya, serif",e.fillStyle=La,e.fillText("\u2026or was it?",o.x-40,Ke-ah-60),e.font=`${au}px "Special Elite", monospace`);e.font="italic 27px Alegreya, serif",e.fillStyle=Fv;for(let o of this.notes){if(o.x-a>r||o.x-a<-200)continue;let l=this.texts.find(h=>o.x>=h.x&&o.x<=h.x+h.w);l&&Math.floor(this.reveal)-l.i0<(o.x-l.x)/this.cw+6||(e.save(),e.translate(o.x,o.y-(l&&l.opt,0)),e.rotate(o.r),e.fillText(o.t,0,0),e.restore())}if(this.mount&&this.mount.x-a<r+200&&this.reveal>=this.total-60&&this.drawMountain(e),this.hat&&this.drawHat(e,this.hat.x,this.hat.y,this.hat.r),this.drawJoyce(e),e.restore(),this.gust>0){let o=this.gust>=1.9;e.strokeStyle=o?"rgba(179,38,28,0.5)":"rgba(27,21,18,0.55)",e.lineWidth=3;for(let l=0;l<16;l++){let h=180+l*137%760,c=(this.t*(o?.6:2.2)+l*.37)%1,u=r*(1.1-c*1.3);e.beginPath(),e.moveTo(u,h),e.lineTo(u+(o?60:240),h+Math.sin(l)*6),e.stroke()}o&&(e.font="italic 34px Alegreya, serif",e.fillStyle=La,e.fillText("the bora \u2014",r-330,200))}if(this.msg){let o=se((this.msg.d-this.msg.t)*3);e.font="italic 40px Alegreya, serif",e.fillStyle=`rgba(179,38,28,${o})`;let l=e.measureText(this.msg.text).width;e.fillText(this.msg.text,se(n.x-a-l/2,170,r-l-40),n.y-330<150?180:Math.min(Ke-330,n.y-250))}e.font='26px "Special Elite", monospace',e.fillStyle="rgba(27,21,18,0.6)",e.fillText(`${pt.label("left")} ${pt.label("right")}  run      ${pt.label("forward")} / ${pt.label("brace")}  jump      ${pt.label("back")}  hold on to the line when it blows`,190,1e3)}drawHat(t,e,i,n){t.save(),t.translate(e,i),t.rotate(n),t.fillStyle=_s,t.strokeStyle=Ji,t.lineWidth=4,t.beginPath(),t.rect(-17,-20,34,18),t.fill(),t.stroke(),t.beginPath(),t.moveTo(-30,-2),t.lineTo(30,-2),t.stroke(),t.fillStyle=La,t.fillRect(-17,-9,34,6),t.fillStyle=_s,t.fillRect(4,-15,12,8),t.strokeRect(4,-15,12,8),t.restore()}drawMountain(t){let e=this.mount,i=e.x+e.w/2,n=Ke-34;t.fillStyle=Ji,t.strokeStyle=Ji,t.lineWidth=6,t.beginPath(),t.moveTo(e.x+10,n),t.lineTo(e.x+40,n-150),t.quadraticCurveTo(i,n-215,e.x+e.w-40,n-150),t.lineTo(e.x+e.w-10,n),t.closePath(),t.fill(),t.beginPath(),t.arc(i,n-196,30,0,7),t.fillStyle=_s,t.fill(),t.stroke(),t.fillStyle=Ji,t.fillRect(i-34,n-222,68,12),t.fillRect(i-34,n-214,84,6),t.fillStyle=_s,t.font='30px "Special Elite", monospace',t.fillText("MOUNTAIN",i-74,n-60),this.hat&&(t.lineWidth=16,t.beginPath(),t.moveTo(i+60,n-150),t.lineTo(i+26,n-232),t.stroke())}drawJoyce(t){let e=this.p,i=Math.sin(e.ph),n=Math.cos(e.ph),r=!e.ground,a=e.duck;t.save(),t.translate(e.x,e.y),t.scale(e.face,1),this.gust>0&&this.gust<1.9&&!a&&t.rotate(-.22),t.strokeStyle=Ji,t.fillStyle=Ji,t.lineWidth=6,t.lineCap="round";let o=a?-38:-62,l=a?-70:-118,h=(p,x,m,g)=>{t.beginPath(),t.moveTo(p,x),t.lineTo(m,g),t.stroke()},c=r?22:i*24,u=r?-18:-i*24;h(0,o,c+8,o/2),h(c+8,o/2,c-4,0),h(0,o,u+8,o/2),h(u+8,o/2,u-4,0),h(0,o,a?14:5,l);let d=a?20:8,f=l-24;t.beginPath(),t.arc(d,f,17,0,7),t.fillStyle=_s,t.fill(),t.stroke(),t.lineWidth=3,t.beginPath(),t.arc(d+4,f-2,6,0,7),t.stroke(),t.beginPath(),t.arc(d+15,f-2,5,0,7),t.stroke(),h(d+2,f+9,d+14,f+9),e.hat&&this.drawHat(t,d,f-14,-.08),t.lineWidth=6,t.strokeStyle=Ji,h(5,l+8,30,l+36+n*3),t.fillStyle=Ji,t.fillRect(22,l+22+n*3,44,30),t.fillStyle=_s,t.fillRect(30,l+6+n*3,26,18),t.strokeStyle=Ji,t.lineWidth=2,t.strokeRect(30,l+6+n*3,26,18),t.restore()}}});var ou,hp,Bv,zv,Hv,Gv,cp,lh,up=He(()=>{Tn();fs();Ra();jc();qf();Jc();_r();Zf();tp();nu();rp();ap();lp();br();Oi();ou="tt_save_v1_",hp=[0,.04,.3,.7,.97],Bv={errand:"was asked to fetch a typewriter",hats:"caught a hat and gave it back",curse:"told one small lie about a typewriter",marija:"misunderstood one Slovene word",cheap:"mistook forty for four",spy:"had no papers on me",sewing:"carried the wrong machine across town",ghost:"spoke politely to a lady in an arch"},zv={it:"[Niente]{nothing}. [Per adesso]{for now}.",sl:"Ni\u010D{nothing}. [Za zdaj]{for now}.",de:"Nichts{nothing}. Weitergehen{move along}."},Hv={it:["[El mio capel]{my hat}! Grazie{+thank you}, picia{little one}!","tr"],sl:["[Moj klobuk]{my hat}! Hvala{thank you}, mala{little one}!","sl"],de:["[Mein Hut]{my hat}! Danke{thank you}!","de"]},Gv={it:["[Bori]{money}? [Per el mio capel]{for my own hat}?! \u2026Ciapa{take it}.","tr"],sl:["Denar{money}? [Za moj klobuk]{for my own hat}?! \u2026Na{here}.","sl"],de:["Geld{money}? [F\xFCr meinen eigenen Hut]{for my own hat}?! \u2026Da{there}.","de"]},cp=["[Ultima edizion]{latest edition}! [La bora]{the bora} [ga port\xE0 via]{has carried off} [un tram]{a tram}!","\xABIl Piccolo\xBB! [El Lloyd]{the Lloyd} [in ritardo]{is late}: [colpa del vento]{the wind is to blame}!","[Ultima edizion]{latest edition}! [Un capel]{a hat} [riv\xE0 a Venezia]{has arrived in Venice} [senza paron]{without its owner}!","\xABIl Piccolo\xBB! [El Imperator]{the Emperor} [sta ben]{is well}! [Come sempre]{as always}!"],lh=class{constructor(){let t=this;window.G=this,this.R=new Wl(document.getElementById("gl")),this.rng=Fe(1912),this.city=new jl().build(),this.R.scene.add(this.city.group),this.city.signs.push({id:"arch",x:34.6,z:108.4}),this.audio=new rh,this.audio.alias={},this.lex=new xr,this.gossip=new vr(Fe(77)),this.wind=new Kl(this.city,this.R.scene),this.S=this.freshState(),this.hatsHeld=[],this.heardLog=[],this.saves=[null,null,null,null],this.mode="boot",this.timeScale=1,this.next=null,this.cam={yaw:.6,pitch:.3,dist:6.5,manual:0,pos:new k,tgt:new k};let e=new yr(Ia.neda,"neda");this.R.scene.add(e.root),this.player={x:Je.start.x,z:Je.start.z,y:0,yaw:2.6,rig:e,speed:0,fall:0,gustT:0,safe:0,brace:!1,rope:!1,pageT:0,step:0},this.scarf=new Xn(this.R.scene,E.vermilion,7,.13,.13,{gravity:1.2}),this.braid=new Xn(this.R.scene,E.ink,5,.1,.06,{gravity:3}),this.props={};for(let[n,r]of[["typewriter",Gf],["sewing",Vf],["crate",Wf]]){let a=r();a.visible=!1,this.R.scene.add(a),this.props[n]={mesh:a,L:null,where:"none"}}{let n=this.city.pawnPos,r=new Yt(new li(3.3,1.9,.08),Pt("#6a5038"));r.position.set(n.x,n.y+2.15,n.z+1.06),this.R.scene.add(r),this.shutter=r,this.shutT=0,this.shutV=0}this.fire=this.buildFire(),this.dialogue=new nh(this),this.ui=new sh(this),this.people=new ih(this),this.page=new oh(this),this.people.list.forEach((n,r)=>{if(n.named)return;let a=n.def.build;Oe[n.id]=a==="lady"?"A lady":a==="priest"?"A priest":n.def.hat==="sailor"?"A sailor":n.def.hat==="kepi"?"A lieutenant":"A gentleman",n.lang=["it","de","sl"][r%3],this.people.by[n.id]=n,this.audio.alias[n.id]=a==="lady"?"marija":a==="priest"?"docker":n.def.hat==="kepi"?"police":"svevo"}),this.readSaves(),this.applySettings(),this.resetWorld(),this.day=0,this.R.setDaylight(0),this.toninT=12,this.clackT=0,document.getElementById("boot").style.display="none",this.toTitle();let i=()=>{t.audio.init(),t.audio.setVol(Bi)};addEventListener("pointerdown",i),addEventListener("keydown",i)}freshState(){return{t:0,act:1,money:0,items:[],carry:null,pages:7,damage:0,flags:{},props:{}}}npc(t){return this.people.by[t]}keyLabel(t){return pt.label(t)}objectiveText(){return Qf(this)}resetWorld(){for(let e of[...this.wind.loose])this.wind.remove(e);for(let e of this.hatsHeld)e.owner.rig.setHat(e.mesh),e.owner.hatOut=!1;this.hatsHeld=[];for(let e of this.people.list)e.hatOut=!1,e.def.hat&&!e.rig.hat&&e.rig.setHat(Ca(e.def.hat,e.def.hatCol||E.ink,e.def.hatBand||E.vermilion)),e.setVisible(!0),e.mode="idle",e.then=null,e.named||(e.state="walk");this.people.reset(),this.chase=0,this.isabelAt=!1;let t=this.player;t.x=Je.start.x,t.z=Je.start.z,t.yaw=2.6,t.fall=0,t.rig.root.visible=!0,this.syncProps(),this.wind.setAct(this.S.act),this.cam.yaw=.2,this.fireT=0,this.fire.visible=!1,this.R.post.uniforms.uInk.value=0,this.R.post.uniforms.uFade.value=1,this.R.post.uniforms.uZoom.value=0}syncProps(){let t=this.S,e=t.flags,i=this.city.pawnPos;for(let r in this.props){let a=this.props[r],o=a.mesh;a.L&&(this.wind.remove(a.L),a.L=null),o.parent&&o.parent.remove(o),o.rotation.set(0,0,0),o.visible=!0;let l=t.props[r];t.carry===r?(this.player.rig.carrySlot.add(o),o.position.set(0,-.12,.06),a.where="carry"):l&&l.ground?(a.where="ground",a.L=this.wind.spawn("heavy",o,l.x,be(l.x,l.z),l.z,{prop:r})):l?(this.R.scene.add(o),o.position.set(l.x,l.y,l.z),o.rotation.y=l.r||0,a.where="set"):r!=="crate"&&!(r==="typewriter"?e.machine==="typewriter":e.machine==="sewing"||e.sewingDelivered)?(this.R.scene.add(o),o.position.set(i.x+(r==="typewriter"?-.75:.8),i.y+1.2,i.z+.72),o.rotation.y=r==="typewriter"?.2:-.3,a.where="shelf"):(this.R.scene.add(o),o.visible=!1,a.where="none")}let n=this.props.typewriter.mesh.userData.page;n&&(n.visible=t.pages>0)}setShutter(t){this.shutT=t?1:0}setAct(t){this.S.act=t,this.wind.setAct(t),this.audio.music(t>=4?null:t===3?"bora":"town"),t===3&&(this.wind.blast(3),this.ui.toast("The bora has been waiting for this. <b>Brace</b> in the gusts or the chapter goes to sea \u2014 and with both arms full you cannot hold the ropes.",10))}placeName(t,e){let i=this.city.cafeZone;return t>i.x0-4&&t<i.x1+4&&e<i.z1+8&&e>i.z0?"the Caff\xE8 San Marco":Math.hypot(t-16.5,e-88)<12?"the pawnshop":Math.hypot(t-44.5,e-106)<14?"the arch":e>58?"the Old Town":t<-96?"the Riva":e<-96&&t<4?"the canal":Math.abs(e)<42&&t<-14?"the Piazza Grande":e<-36&&e>-58?"the Corso":e<-86?"the Acquedotto":"the street"}inCafe(t=this.player.x,e=this.player.z){let i=this.city.cafeZone;return t>i.x0&&t<i.x1&&e>i.z0&&e<i.z1}pay(t){t&&(this.S.money=Math.max(0,this.S.money+t),this.audio.sfx("coin"),this.ui.toast((t>0?"+":"\u2212")+Math.abs(t)+" crown"+(Math.abs(t)===1?"":"s"),3,"coin"))}has(t){return this.S.items.includes(t)}addItem(t){this.has(t)||this.S.items.push(t)}dropItem(t){let e=this.S.items.indexOf(t);e>=0&&this.S.items.splice(e,1)}toast(t,e,i){this.ui.toast(t,e,i)}price(){let t=this.gossip.fear();return t<=0?40:t===1?32:20}knowsPrice(){return this.price()!==40||this.lex.knows("it:quaranta")}blowProb(){if(this.inCafe())return 0;let t=this.wind.at(this.player.x,this.player.z);return se((t-.68)*.9,0,.45)}flushWords(){let t=this.lex.fresh;if(t.length){this.audio.sfx("word");for(let e of t.slice(0,3))this.ui.toast(e.corrected?`<i>\xAB${e.o}\xBB</i> is not \u201C${e.ff}\u201D. It is <b>${e.g}</b>.`:`<i>\xAB${e.o}\xBB</i> \u2014 <b>${e.g}</b>`,4.5,"word l-"+e.lang);this.lex.fresh=[]}}giveMachine(t){let e=this.S;e.carry&&this.putDown(!0),e.flags.machine=t,e.carry=t,delete e.props[t],t==="typewriter"&&(e.pages=7,this.setAct(3)),this.syncProps(),this.audio.sfx("thud"),this.setShutter(!0),this.autosave()}clearCarry(){let t=this.S.carry;t&&(this.S.carry=null,delete this.S.props[t],this.syncProps(),t==="crate"&&(this.props.crate.mesh.visible=!1))}placeProp(t,e,i){this.S.props[t]=this.inCafe(e,i)?{x:128.5,y:.99,z:-110.35,r:.5}:{x:e,y:be(e,i),z:i},this.S.carry===t&&(this.S.carry=null),this.syncProps()}putDown(t){let e=this.S,i=e.carry,n=this.player;if(!i)return;e.carry=null;let r={x:n.x+Math.sin(n.yaw)*.85,z:n.z+Math.cos(n.yaw)*.85};this.city.resolve(r,.4),e.props[i]={x:r.x,z:r.z,ground:!0},this.syncProps(),t||this.audio.sfx("thud")}pickUp(t){let e=this.S;e.carry||(e.carry=t,delete e.props[t],this.syncProps(),this.audio.sfx("tick"))}forceDrop(){this.S.carry&&this.putDown()}spawnCrate(){this.S.props.crate={x:Je.crate.x,z:Je.crate.z,ground:!0},this.syncProps(),this.ui.toast("The crate is by the canal. <b>"+pt.label("carry")+"</b> picks things up and puts them down.",7)}losePages(t,e){let i=this.S,n=this.player,r=Math.min(t,i.pages);if(r<=0)return;if(i.pages-=r,e){let o=n.x,l=n.z,h=this.props.typewriter.L;h&&(o=h.x,l=h.z);for(let c=0;c<r;c++)this.wind.page(o,n.y+1.3,l,"page",{chapter:!0,ttl:70,nograb:1.2});this.audio.sfx("paper"),this.ui.toast(`A page of the chapter is away! Catch it. <b>${i.pages}</b> of 7 left.`,5,"bad"),this.ui.ambient("","<i>[paper tearing loose]</i>",3)}let a=this.props.typewriter.mesh.userData.page;a&&(a.visible=i.pages>0)}throwRoll(){let t=this.npc("marija"),e=this.player,i=new Yt(new Ee(.11,8,6),Pt("#c98f4a"));i.scale.set(1.3,.8,1);let n=Math.hypot(e.x-t.x,e.z-t.z)||1;this.wind.spawn("roll",i,t.x,t.y+1.6,t.z,{vx:(e.x-t.x)/n*6,vy:2.5,vz:(e.z-t.z)/n*6,nograb:2,ttl:40}),this.audio.sfx("thud")}confront(t,e){let i=this.gossip,n=Zi[t]||this.npc(t)?.lang||"it",r=n==="en"?"it":n,a=i.line(e.topic,e.stage,r,Kc),o=i.trace(t,e.topic).length;i.held[t]&&i.markReturned(t,e.topic);let l=this.S.flags;l.back=(l.back||0)+1,(e.topic==="curse"||e.topic==="marija"&&l.trudna===2)&&(l.lieBack=!0);let h=e.stage===1?e.topic==="curse"?"My own lie, walking about on its own legs.":"True, more or less. Give it a day.":`What happened: I ${Bv[e.topic]}. That was ${o} mouth${o===1?"":"s"} ago. Now: \u201C${En[e.topic].en[e.stage-1]}.\u201D`,c=[{s:t,l:a.l==="it"&&(t==="zanetti"||t==="tonin")?"tr":a.l,t:a.t},{th:h}];e.topic==="curse"&&e.stage>=2&&t!=="zanetti"&&c.push({th:"I said \u201Cbad luck\u201D. I never said it wrote by itself. I am almost proud of it."}),this.dialogue.stack.push({steps:c,i:0})}askGossip(t){let e=this.gossip.pending(t.id);if(e)return this.confront(t.id,e);let i=Zi[t.id]==="en"?"it":Zi[t.id];this.dialogue.stack.push({steps:[{s:t.id,l:i,t:zv[i]},{th:"Nothing. In Trieste that means: nothing yet."}],i:0})}returnHat(t){let e=this.hatsHeld.find(h=>h.owner===t);if(!e)return;let i=t.lang==="en"?"it":t.lang||"it",n=t.tip||1,r=this.player,a=h=>{this.hatsHeld.splice(this.hatsHeld.indexOf(e),1),t.rig.setHat(e.mesh),t.hatOut=!1,t.hatCool=90,this.pay(h?n+2:n),this.gossip.witness("hats",h?2:1,r.x,r.z,this.people.witnesses(),this.S.t,30),h&&(this.S.flags.hatFee=(this.S.flags.hatFee||0)+1)},o=Hv[i],l=Gv[i];this.dialogue.stack.push({i:0,steps:[{n:"I hold out the hat. It has been to places its owner has not."},{ch:[{t:"Give it back.",steps:[{do:()=>a(!1)},{s:t.id,l:o[1],t:o[0]},{n:`${n} crown${n>1?"s":""}, pressed into my hand before I can refuse. I had not planned to refuse.`}]},{t:"Give it back \u2014 and hold out the other hand.",steps:[{do:()=>a(!0)},{s:t.id,l:l[1],t:l[0]},{th:"More crowns. And a look. People saw the look."}]}]}]})}onGossip(t,e,i){let n=this.player;if(this.mode!=="play"&&this.mode!=="talk")return;let r=Math.min(Math.hypot(t.x-n.x,t.z-n.z),Math.hypot(e.x-n.x,e.z-n.z));if(!(r>15)){for(let a of i){let o=this.gossip.line(a.topic,a.stage,a.lang),l=this.lex.render(o.l,o.t,se(this.blowProb()+r*.012,0,.5));this.lex.expose(l),this.ui.ambient(Oe[a.from]+" to "+Oe[a.to]+":",l.html,7,"over"),this.heardLog.push({from:a.from,to:a.to,html:l.html})}this.flushWords(),this.S.flags.overHint||(this.S.flags.overHint=!0,this.ui.toast("People talk when they meet. Stand near and you overhear \u2014 as much as you understand.",7))}}onHatLost(t){let e=this.player;Math.hypot(t.x-e.x,t.z-e.z)<30&&(this.ui.ambient(Oe[t.id]||"","<i>[a hat departs]</i>",3),this.S.flags.hatHint||(this.S.flags.hatHint=!0,this.ui.toast("A hat is loose. Run into it to catch it; its owner will pay to have it back.",7)))}startPage(){this.S.flags.intro=!0,this.next="page"}pageDone(){this.mode="play",this.audio.music("town"),["en:typewriter","en:hat","en:wind","en:bridge"].forEach(t=>this.lex.learn(t,!0)),this.talk(this.npc("joyce"),"joyce_after")}policeChase(){this.next="chase"}panic(){let t=this.player;for(let e of this.people.list)!e.named&&Math.hypot(e.x-t.x,e.z-t.z)<32&&e.state==="walk"&&(e.state="cower",e.wait=5+this.rng()*3,e.say("!",2));this.ui.ambient("","<i>[a police whistle; a street emptying]</i>",4)}calm(){}isabelToPawn(){let t=this.npc("isabel"),e=this.npc("zanetti");t.goto(Je.pawn.x+2.4,Je.pawn.z+1.6,()=>{this.isabelAt=!0,t.face(Je.pawn.x,Je.pawn.z-2)}),t.state="script",t.scriptSpeed=2.4,e.inBooth&&(e.wait=Math.max(e.wait,600))}isabelAppear(){let t=this.npc("isabel");t.state="frozen",t.path=null,t.place(125.6,-109.6,1.2),t.setVisible(!0),this.audio.sfx("bell")}burnFx(t){let e=this.npc("isabel");this.fire.position.set(e.x+Math.sin(e.yaw)*.7,e.y+1.1,e.z+Math.cos(e.yaw)*.7),this.fire.visible=!0,this.fireT=t?5:2.2,this.audio.sfx("fire"),this.ui.ambient("","<i>[paper burning]</i>",3)}buildFire(){let t=new Le;for(let e=0;e<9;e++){let i=new Yt(new Ri(.09+e%3*.03,.4,5),new wn({color:e%3?15901242:14235691,fog:!1}));i.layers.set(1),t.add(i)}return t.visible=!1,this.R.scene.add(t),t}finish(t){this.next={ending:t}}talk(t,e){if(e=e||Kf(this,t),!e)return;let i=e,n=t.named&&!["zanetti","joyce","isabel","marija"].includes(t.id)&&e!=="hat_return"&&e!=="police_stop"&&this.gossip.pending(t.id,2);n&&typeof e=="string"&&(i=[{do:r=>r.confront(t.id,n)},{go:e}]),this.dialogue.start(i,{npc:t})}onDialogue(t,e){let i=e.npc,n=this.player;if(t){this.mode="talk",this.ui.prompt(""),n.speed=0,i&&(["walk","wait","gossip","shake","cower","chase"].includes(i.state)&&(i.prevTalk=i.state==="walk"?"walk":"wait",i.state="talk"),!i.inBooth&&i.id!=="joyce"&&i.face(n.x,n.z),n.yawT=Math.atan2(i.x-n.x,i.z-n.z));return}i&&i.state==="talk"&&(i.state=i.prevTalk||"wait",i.state==="walk"&&!i.path&&i.nextStop()),this.audio.stopVoice(),this.mode="play";let r=this.next;if(this.next=null,r==="page")this.mode="page",this.page.start(),this.audio.music("page");else if(r==="chase"){let a=this.npc("police");a.state="hunt",a.huntT=0,this.chase=16,this.audio.sfx("whistle"),this.ui.toast("Run! He is fast in a straight line and has never been round a corner in his life.",6)}else r&&r.ending&&this.ending(r.ending)}async ending(t){let e=this.S,i=e.flags,n=this.npc("joyce"),r=this.player;this.mode="ending",this.setAct(4),i.ended=t,window.TT&&(window.TT.ending=t,window.TT.endStats={t:Math.round(e.t),money:e.money,pages:e.pages,back:i.back||0,lieBack:!!i.lieBack,falls:i.falls||0,burned:i.burned||null,heard:Object.keys(this.gossip.returned||{})}),e.carry=null,e.props.typewriter={x:128,y:.99,z:-110.5,r:t==="A"?Math.PI:0},this.syncProps(),this.ui.showHud(!1),this.audio.music(t==="A"?"endA":"endB"),t==="A"?(n.mode="type",r.x=130.4,r.z=-108.6,r.yaw=Math.atan2(128-r.x,-110.5-r.z)):(n.state="frozen",n.place(131,-112.6,-.9),n.mode="jig",r.x=129.15,r.z=-110.01,r.yaw=Math.atan2(128-r.x,-110.5-r.z),r.sit=!0,e.props.typewriter.r=1.17,this.syncProps()),this.cam.yaw=t==="A"?.75:.35,this.cam.pitch=.3,this.typing=!0;let a=7-e.pages,o=[];t==="A"?(o.push({h:"I. The Artist",t:`Professor Joyce counted the pages. ${e.pages===7?"All seven.":`${e.pages} of seven.`} ${a?"He said the missing ones had been the weak ones, and":"He looked almost disappointed, as if he had been hoping to be wronged. Then he"} began to type. He typed until the gas ran out. The plasterers went home. The bora did not.`}),o.push({t:"He paid me in full: one English lesson. The word was \xABindefatigable\xBB. I have not yet found a use for it."})):(o.push({h:"II. The Typist",t:i.burned==="chapter"?"Lady Burton read the chapter by the light of its own burning and pronounced it indecent \u2014 which, from her, is a review.":`Of seven pages, ${e.pages} came home. The others are in the Adriatic, or in Vienna, or wrapped round a fish in the Ponte Rosso market.`}),o.push({t:"Professor Joyce looked at the empty roller for some time. Then he pulled out a chair and said: \xABSit.\xBB"}),o.push({t:"He walked up and down between the scaffolding and dictated the whole chapter again from memory, with improvements. I typed. I understood one word in five. He said that put me ahead of the critics."}),o.push({t:"It took until Easter. I learned English one word at a time, in an order no school would recommend. He still owes me for the typing."})),i.dockerBaby||i.marijaAngry?o.push({t:"By Easter half of Trieste had been invited to Marija and Jo\u017Ee's wedding, and the other half was knitting. Nobody could say who had first mentioned a baby. I could. I did not."}):(i.msgSaid==="truth"||i.msgSaid==="love")&&o.push({t:"At six, a mountain in two hats stood on the Red Bridge with a clean neck. Marija came at a quarter past, so as not to seem eager."}),i.policeMachine?o.push({t:"Wachmann Pichler's report on the Infernal Machine reached Vienna in triplicate. Vienna replied that it had no objection to literature, provided it was registered."}):this.gossip.returned.spy&&o.push({t:"I am still, in a file somewhere in the Statthalterei, a Serbian spy of medium height. The file notes that it was windy."}),i.book===3&&!i.svevoSad?o.push({t:"Signor Schmitz went on smoking his last cigarette for sixteen years, and then wrote a novel about it. That one, people read."}):i.svevoSad&&o.push({t:"Signor Schmitz added adjectives for a month. Then he took them all out again, and felt much better."}),i.burned==="book"&&o.push({t:"Lady Burton says \u201CSenilit\xE0\u201D burned better than anything of Richard's. I have not told Signor Schmitz. It is the best notice he has had."}),i.haunted?o.push({t:"Zanetti now keeps a horseshoe over the shutter and will not take anything in pawn that has moving parts."}):i.lieBack&&o.push({t:"The typewriter is still cursed, by the way. Everybody says so. I only said it once."}),o.push({h:t==="A"?"Ending A":"Ending B",cls:"fin",t:(t==="A"?"The chapter was printed years later, a long way from here. I am told there is a wind in it.":"The chapter was printed years later, a long way from here. I am told it is quite different from the one that burned or blew away. I am told it is better.")+"<br><br><small>THE TYPEWRITER OF TRIESTE \u2014 there is another ending.</small>"}),await this.ui.cards(o,"end"),window.TT&&(window.TT.ended=!0),this.typing=!1,r.sit=!1,this.toTitle()}readSaves(){this.saves=[0,1,2,3].map(t=>{try{return JSON.parse(localStorage.getItem(ou+t)||"null")}catch{return null}})}snapshot(){let t=this.player,e=this.S;return{v:1,when:Date.now(),label:`${["","Morning","Midday","The gale","Evening"][e.act]||""} \xB7 ${e.money} crowns \xB7 ${Math.floor(e.t/60)} min`,S:JSON.parse(JSON.stringify(e)),p:[t.x,t.z,t.yaw],cam:this.cam.yaw,lex:this.lex.save(),gossip:JSON.parse(JSON.stringify(this.gossip.save())),people:this.people.save(),wind:this.wind.save(),isabelAt:this.isabelAt,heard:this.heardLog.slice(-8)}}save(t){if(this.dialogue.active||this.mode==="page"||this.mode==="ending")return this.ui.toast("Not in the middle of a sentence."),!1;try{localStorage.setItem(ou+t,JSON.stringify(this.snapshot()))}catch{return!1}return this.readSaves(),!0}autosave(){if(!(this.mode==="page"||this.mode==="ending"))try{localStorage.setItem(ou+0,JSON.stringify(this.snapshot()))}catch{}}load(t){this.readSaves();let e=this.saves[t];if(!e)return!1;this.dialogue.active&&(this.dialogue.active=!1,this.dialogue.stack=[],this.ui.dialogue(null)),this.next=null,this.S=e.S,this.resetWorld();let i=this.player;[i.x,i.z,i.yaw]=e.p,this.cam.yaw=e.cam,this.lex.load(e.lex),this.gossip.load(e.gossip),this.people.load(e.people),this.wind.load(e.wind),this.wind.setAct(this.S.act),this.isabelAt=!!e.isabelAt,this.heardLog=e.heard||[];for(let r of this.people.list)r.def.hat&&!r.rig.hat&&r.rig.setHat(Ca(r.def.hat,r.def.hatCol||E.ink,r.def.hatBand||E.vermilion));let n=this.npc("zanetti");return this.setShutter(!n.inBooth||!!this.S.flags.machine&&this.S.flags.machine==="typewriter"),this.shutV=this.shutT,this.S.flags.deal&&!this.S.flags.haunted&&this.isabelToPawn(),this.syncProps(),this.day=hp[this.S.act],this.enterPlay(),this.ui.toast("Loaded."),!0}loadLatest(){this.readSaves();let t=-1;this.saves.forEach((e,i)=>{e&&(t<0||e.when>this.saves[t].when)&&(t=i)}),t>=0&&this.load(t)}enterPlay(){this.ui.closeMenu(),this.ui.showHud(!0),this.mode="play",this.audio.init(),this.audio.music(this.S.act===3?"bora":"town"),this.audio.preload(["page","bora","endA","endB"])}async newGame(){this.audio.init(),this.S=this.freshState(),this.lex=new xr,this.gossip=new vr(Fe(77)),this.heardLog=[],this.resetWorld(),this.day=0,this.ui.closeMenu(),this.mode="cards",this.audio.music("town"),await this.ui.cards([{h:"Trieste \xB7 February 1912",t:"I am Neda. I came from Bitola by way of two wars that had not quite started yet. I speak Macedonian, which gets me most of the way through Slovene; some market Italian; no German whatever; and exactly the English that Professor Joyce has given me in exchange for running his errands."},{t:"The wind here has a name. It is called the <b>bora</b>, and when it blows the city strings ropes along the pavements so that the citizens are not delivered to Venice.<br><br>It has been blowing for three days."}],"pro"),this.enterPlay(),this.autosave()}resume(){this.ui.closeMenu(),this.mode=this.prevMode||"play"}toTitle(){this.mode="title",this.ui.showHud(!1),this.readSaves(),this.ui.title(),this.audio.music("title"),this.S.flags.ended&&(this.S=this.freshState(),this.lex=new xr,this.gossip=new vr(Fe(77)),this.resetWorld(),this.day=0)}applySettings(){this.audio.setVol(Bi),this.R.setScale(Bi.quality)}step(t){let e=this.S,i=this.ui,n=this.mode;if(bi.time.value+=t,i.cardNext&&(pt.hit("interact")||pt.hit("brace")||pt.rawPressed.has("Enter"))&&i.cardNext(),n==="page"){this.page.update(t),this.audio.wind(.2,0,1);return}if(i.menuName){if((pt.hit("pause")||i.menuName==="journal"&&pt.hit("journal"))&&(n!=="title"?this.resume():i.menuName!=="title"&&i.title()),n!=="title")return}else if((n==="play"||n==="talk")&&pt.hit("pause")){this.prevMode=n,this.mode="menu",i.pause();return}else if(n==="play"&&pt.hit("journal")){this.prevMode=n,this.mode="menu",i.journal();return}(n==="play"||n==="talk")&&(e.t+=t),this.wind.update(t),this.city.update(bi.time.value,t,this.wind.strength),n==="play"?this.updatePlayer(t):this.idlePlayer(t),this.people.update(t,this.wind),this.wind.updateLoose(t,n==="play"?this.player:null,(r,a)=>this.looseEvent(r,a)),n==="talk"&&(this.dialogue.update(t),i.dialogueKeys()),n==="play"&&(this.triggers(t),this.interact()),(n==="play"||n==="talk")&&i.hud(t),this.updateCamera(t),this.ambience(t)}idlePlayer(t){let e=this.player;e.yawT!=null&&(e.yaw=Ea(e.yaw,e.yawT,8,t)),e.y=be(e.x,e.z),e.rig.root.position.set(e.x,e.y,e.z),e.rig.root.rotation.y=e.yaw,e.speed=0;let i=this.inCafe()?0:this.wind.at(e.x,e.z);e.rig.update(t,{speed:0,mode:e.sit?"type":this.S.carry?"carry":"idle",windLocal:this.local(i),windS:i}),this.streamers(t,i)}local(t){let e=this.player,i=Math.cos(-e.yaw),n=Math.sin(-e.yaw),r=this.wind.dir.x*t,a=this.wind.dir.z*t;return{x:r*i+a*n,z:-r*n+a*i}}streamers(t,e){let i=this.player,n=i.rig,r=new k(0,n.def.torsoLen*.98,-.1);n.torso.localToWorld(r);let a={x:this.wind.dir.x*e*1.2-Math.sin(i.yaw)*(.15+i.speed*.25),z:this.wind.dir.z*e*1.2-Math.cos(i.yaw)*(.15+i.speed*.25)};this.scarf.update(t,r,a);let o=new k(0,n.def.headR*.9,-n.def.headR*.95);n.head.localToWorld(o),this.braid.update(t,o,{x:a.x*.5,z:a.z*.5})}needBrace(){let t=this.player,e=this.wind;if(this.mode!=="play"||this.inCafe()||t.fall>0)return!1;let i=this.S.carry==="typewriter"||this.S.carry==="sewing";return t.rope&&!i?!1:(e.phase==="warn"||e.phase==="peak")&&e.level*1.3*this.city.exposure(t.x,t.z)>(i?.74:.86)}updatePlayer(t){let e=this.player,i=this.S,n=this.wind,r=this.cam,a=this.inCafe();e.yawT=null;let o=a?0:n.at(e.x,e.z),l=i.carry==="typewriter"||i.carry==="sewing",h=0,c=0;if(pt.virtual.move)h=pt.virtual.move.x,c=pt.virtual.move.z;else{let x=(pt.held("forward")?1:0)-(pt.held("back")?1:0),m=(pt.held("right")?1:0)-(pt.held("left")?1:0);h=-Math.sin(r.yaw)*x+Math.cos(r.yaw)*m,c=-Math.cos(r.yaw)*x-Math.sin(r.yaw)*m}let u=Math.hypot(h,c);u>1&&(h/=u,c/=u),e.brace=pt.held("brace")&&e.fall<=0,e.rope=!l&&i.carry!=="crate"&&o>.45&&this.city.ropeDist(e.x,e.z)<1.35;let d="idle",f=0;if(e.fall>0){e.fall-=t;let x=se(e.fall/1.5);e.x+=n.dir.x*5*x*t,e.z+=n.dir.z*5*x*t,d="fall",e.fallT+=t,e.fall<=0&&(e.safe=1.2)}else{let x=Ia.neda.speed*(pt.held("run")&&!i.carry?1.45:1)*(l?.64:i.carry==="crate"?.8:1)*(e.brace?.16:1);if(u>.05){let v=-(h*n.dir.x+c*n.dir.z)*o;x*=se(1-v*.5,.35,1.25),e.x+=h*x*t,e.z+=c*x*t,e.yaw=Ea(e.yaw,Math.atan2(h,c),12,t),f=x*u}let m=Math.max(0,o-.4)*5.5;e.brace?m*=.06:e.rope&&(m*=.28),l&&(m*=.75),e.x+=n.dir.x*m*t,e.z+=n.dir.z*m*t,m>1.2&&f<.5&&(f=m*.5),e.safe-=t;let g=l?.84:.9;o>g&&!e.brace&&!e.rope&&e.safe<=0?(e.gustT+=t*(1+(o-g)*3),e.gustT>.55&&this.tumble()):e.gustT=Math.max(0,e.gustT-t*2),d=e.brace?i.carry?"bracecarry":"brace":i.carry?"carry":e.rope?"rope":"idle",i.carry==="typewriter"&&i.pages>0&&o>.72&&!e.brace?(e.pageT+=t*(o-.6)*2,e.pageT>1.6&&(e.pageT=0,this.losePages(1,!0))):e.pageT=Math.max(0,e.pageT-t*.5)}let p={x:e.x,z:e.z};this.city.resolve(p,.34),e.x=p.x,e.z=p.z;for(let x of this.people.list){if(x.ghost||!x.visible)continue;let m=Math.hypot(e.x-x.x,e.z-x.z),g=.34+x.def.radius*.8;m<g&&m>.001&&(e.x+=(e.x-x.x)/m*(g-m),e.z+=(e.z-x.z)/m*(g-m))}e.speed=Ne(e.speed,f,12,t),e.y=Ne(e.y,be(e.x,e.z),16,t),e.rig.root.position.set(e.x,e.y,e.z),e.rig.root.rotation.y=e.yaw,e.rig.update(t,{speed:e.speed,mode:d,windLocal:this.local(o),windS:o,fallT:e.fallT}),this.streamers(t,o),e.speed>.6&&e.fall<=0&&(e.step+=e.speed*t,e.step>1.25&&(e.step=0,this.audio.sfx("step",a?1.2:.8))),i.carry==="crate"&&Math.hypot(e.x+60,e.z+129.4)<5&&(this.clearCarry(),i.flags.crate=2,this.pay(5),this.ui.toast("Oranges delivered, dry.",4))}tumble(){let t=this.player,e=this.S;t.fall=1.5,t.fallT=0,t.gustT=0,this.audio.sfx("whoosh"),this.audio.sfx("thud"),e.flags.falls=(e.flags.falls||0)+1,e.carry==="typewriter"?(this.putDown(!0),e.damage++,this.losePages(1,!0),this.audio.sfx("ding"),this.ui.toast("The machine hits the paving. Something inside it says <i>ding</i>.",4,"bad")):e.carry==="sewing"?(this.putDown(!0),this.ui.toast("It is very well made. The paving is chipped.",4)):e.carry==="crate"?(this.clearCarry(),e.flags.crate=0,this.ui.toast("The oranges are learning to swim. Jo\u017Ee may have another crate.",5,"bad")):e.flags.fallHint||(e.flags.fallHint=!0,this.ui.toast("Blown over. Next time: brace (<b>"+pt.label("brace")+"</b>) when the vane turns red, walk by a rope, or keep to the cross streets.",8))}looseEvent(t,e){let i=this.S;if(t==="catch"){if(e.kind==="hat")return e.owner?(e.mesh.rotation.set(0,0,0),this.hatsHeld.push({owner:e.owner,mesh:e.mesh}),e.owner.hatOut=!0,this.audio.sfx("good"),this.ui.toast("Caught a hat. Its owner is the one shaking a fist at the sky.",4),!0):!1;if(e.kind==="page"&&e.chapter){i.pages=Math.min(7,i.pages+1),this.audio.sfx("paper"),this.ui.toast(`Got it. A boot-print improves it. <b>${i.pages}</b> of 7.`,4);let n=this.props.typewriter.mesh.userData.page;return n&&(n.visible=!0),!0}return e.kind==="roll"?this.has("bread")?!1:(this.addItem("bread"),this.ui.toast("A bread roll, slightly used.",3),!0):e.kind==="news"&&!this.has("news")?(this.addItem("news"),this.ui.toast("Today's \xABIl Piccolo\xBB, delivered by the wind.",3),!0):!1}t==="lost"&&(e.kind==="hat"&&e.owner&&(e.owner.newHat=40,e.owner.hatOut=!1),e.kind==="page"&&e.chapter&&this.ui.toast("That page is gone for good.",3,"bad")),t==="splash"&&Math.hypot(e.x-this.player.x,e.z-this.player.z)<40&&this.audio.sfx("splash",.6),t==="exposed"&&e.prop==="typewriter"&&i.pages>0&&this.losePages(1,!0),t==="skate"&&e.prop&&this.ui.toast("The machine is sliding away over the paving!",3,"bad")}triggers(t){let e=this.S,i=e.flags,n=this.player,r=this.npc("police"),a=this.wind;for(let h in this.props){let c=this.props[h].L;c&&e.props[h]&&(e.props[h].x=c.x,e.props[h].z=c.z)}for(let h of this.people.list)h.newHat>0&&(h.newHat-=t,h.newHat<=0&&!h.rig.hat&&h.rig.setHat(Ca(h.def.hat,h.def.hatCol||E.ink,h.def.hatBand||E.vermilion)));let o=Math.hypot(r.x-n.x,r.z-n.z);if(this.chase>0){if(this.chase-=t,o<1.3){this.chase=0,r.state="wait",r.wait=4,this.talk(r,"police_caught");return}(this.chase<=0||o>45)&&(this.chase=0,r.state="walk",r.nextStop(),this.gossip.seed("police","spy",1,"you",e.t,this.placeName(n.x,n.z)),i.policeSus=!0,this.ui.toast("He has stopped to write it all down. With Pichler, that is worse.",5))}else if(e.act>=2&&!this.inCafe()&&o<8&&(r.state==="walk"||r.state==="wait")&&this.city.sight(r.x,r.z,n.x,n.z)>=1){if(!i.policeMet){r.face(n.x,n.z),this.talk(r,"police_stop");return}if(e.carry==="typewriter"&&!i.policeClear&&!i.policeMachine&&this.gossip.stage("police","errand")>=3){r.face(n.x,n.z),this.talk(r,"police_machine");return}}if(i.deal&&!i.haunted&&this.isabelAt){let h=this.npc("zanetti");if(h.inBooth&&Math.hypot(n.x-Je.pawn.x,n.z-Je.pawn.z)<7){this.isabelAt=!1;let c=this.npc("isabel");c.state="walk",c.ri=0,c.goto(44.5,109),this.setShutter(!1),this.talk(h,"haunt");return}}if(i.hauntT&&e.t-i.hauntT>45&&(i.hauntT=0,this.gossip.seed("joyce","curse",3,"tonin",e.t,"Caff\xE8 San Marco")),i.deal&&!i.haunted){let h=this.npc("zanetti");h.inBooth&&(h.wait=Math.max(h.wait,30))}this.toninT-=t;let l=this.npc("tonin");if(this.toninT<=0&&e.act>=2&&(this.toninT=22+this.rng()*14,Math.hypot(l.x-n.x,l.z-n.z)<26&&l.state==="walk")){let h=this.gossip.pending("tonin"),c;h&&this.rng()<.7?c=this.gossip.line(h.topic,h.stage,"it"):c={l:"tr",t:cp[Math.floor(this.rng()*cp.length)]};let u=this.lex.render(c.l,(h&&c.l==="it"?"[Ultima edizion]{latest edition}! ":"")+c.t,this.blowProb());this.lex.expose(u),this.flushWords(),this.ui.ambient("Tonin:",u.html,6),l.rig.talk=2.5}if(a.phase==="peak"&&this.lastPhase!=="peak"&&!this.inCafe()&&a.at(n.x,n.z)>.5){let h=1+Math.floor(this.rng()*2);for(let c=0;c<h;c++)a.page(n.x-a.dir.x*(10+this.rng()*10)+(this.rng()-.5)*8,1+this.rng()*2,n.z-a.dir.z*(10+this.rng()*10)+(this.rng()-.5)*8,"news",{ttl:22,nograb:.2})}a.phase==="warn"&&this.lastPhase!=="warn"&&this.needBrace()&&this.ui.ambient("","<i>[the wind draws breath]</i>",2.5),this.lastPhase=a.phase,!i.cafeHint&&!i.intro&&e.t>3&&(i.cafeHint=!0,this.ui.toast("Walk: <b>"+["forward","left","back","right"].map(h=>pt.label(h)).join(" ")+"</b>. Look: drag the mouse or <b>\u2190 \u2192</b>. Talk: <b>"+pt.label("interact")+"</b>.",9))}interact(){let t=this.player,e=this.S,i=this.ui;if(t.fall>0){i.prompt("");return}let n=`<b>${pt.label("interact")}</b> `,r=`<b>${pt.label("carry")}</b> `,a="",o=null,l=null,h=this.people.nearest(t.x,t.z);if(h&&!(h.id==="police"&&this.chase>0))a=n+(h.named?"Talk to "+Oe[h.id]:"Return the hat"),o=()=>this.talk(h);else{let c=null,u=5.5;for(let d of this.city.signs){if(!d.id||!iu[d.id])continue;let f=Math.hypot(d.x-t.x,d.z-t.z);f<u&&(u=f,c=d)}c&&(a=n+(e.flags["sign_"+c.id]?"Read the sign again":"Study the sign"),o=()=>this.readSign(c.id))}if(e.carry)l=()=>this.putDown(),a+=(a?" &nbsp; ":"")+r+"Put it down";else for(let c in this.props){let u=this.props[c].L;if(u&&Math.hypot(u.x-t.x,u.z-t.z)<1.7){l=()=>this.pickUp(c),a+=(a?" &nbsp; ":"")+r+"Pick up the "+(c==="sewing"?"machine":c);break}}i.prompt(a),o&&pt.hit("interact")?o():l&&pt.hit("carry")&&l()}readSign(t){let e=iu[t],i=this.S.flags,n=!i["sign_"+t];i["sign_"+t]=!0,e.flag&&(i[e.flag]=!0),this.dialogue.start([{n:'<span class="signtxt">'+e.title+"</span>"},{th:e.th},{do:r=>{n&&(e.learn.forEach(a=>r.lex.learn(a)),r.flushWords())}}],{})}updateCamera(t){let e=this.cam,i=this.player,n=this.R.camera,r=this.mode;if(r==="title"){e.yaw+=t*.03;let S=e.yaw;n.position.set(-106+Math.sin(S*4)*5,7.5+Math.sin(S*2.7)*1.5,10+Math.cos(S*4)*12),n.lookAt(-40,10,-6),this.focus={x:-60,z:0},this.wind.updateStreaks(t,n,this.focus);return}if(r==="play"){let S=.0042*Bi.camSens;(pt.mouse.dx||pt.mouse.dy)&&(e.yaw-=pt.mouse.dx*S,e.pitch=se(e.pitch+pt.mouse.dy*S*(Bi.invertY?-1:1),.06,1.1),e.manual=2.5);let _=(pt.held("camLeft")?1:0)-(pt.held("camRight")?1:0);if(_&&(e.yaw+=_*t*2.1*Bi.camSens,e.manual=1.2),pt.mouse.wheel&&(e.dist=se(e.dist+pt.mouse.wheel*.7,3.5,11)),e.manual-=t,e.manual<=0&&i.speed>1&&i.fall<=0){let R=i.yaw+Math.PI,M=Gc(e.yaw,R);Math.abs(M)<2.4&&(e.yaw+=M*Math.min(1,t*.7))}}let a=i.x,o=i.z,l=i.y+1.35,h=e.dist,c=e.pitch,u=this.dialogue.active&&this.dialogue.ctx.npc;u&&(a=(i.x+u.x)/2,o=(i.z+u.z)/2,l=i.y+1.45,h=Math.min(h,5.4)),r==="ending"&&(a=128.6,o=-110.3,l=1.3,h=5.2,e.yaw+=t*.02);let d=this.inCafe(a,o);d&&(h=Math.min(h,5.2),c=Math.min(c,.42)),e.tgt.x=Ne(e.tgt.x,a,9,t),e.tgt.y=Ne(e.tgt.y,l,9,t),e.tgt.z=Ne(e.tgt.z,o,9,t),Math.hypot(e.tgt.x-a,e.tgt.z-o)>12&&e.tgt.set(a,l,o);let f=Math.sin(e.yaw)*Math.cos(c),p=Math.sin(c),x=Math.cos(e.yaw)*Math.cos(c),m=this.city.sight(e.tgt.x,e.tgt.z,e.tgt.x+f*h,e.tgt.z+x*h,e.tgt.y+p*h*.6),g=Math.max(1.6,h*m-.3);e.cd=g<(e.cd??g)?g:Ne(e.cd??g,g,3,t);let v=e.tgt.y+p*e.cd;d&&(v=Math.min(v,this.city.cafeZone.ceil-.5)),n.position.set(e.tgt.x+f*e.cd,Math.max(v,be(e.tgt.x+f*e.cd,e.tgt.z+x*e.cd)+.5),e.tgt.z+x*e.cd),n.lookAt(e.tgt.x,e.tgt.y+.15,e.tgt.z),this.focus={x:i.x,z:i.z},this.wind.updateStreaks(t,n,this.focus)}ambience(t){let e=this.player,i=this.S,n=this.mode!=="title"&&this.inCafe(),r=this.mode==="title"?.45:this.wind.at(e.x,e.z);this.audio.wind(n?.12:r,this.wind.warn,n?1:0),this.day=Ne(this.day,hp[i.act]+(i.act===2?se(i.t/1500)*.25:0),.25,t),this.R.setDaylight(this.day),this.shutV=Ne(this.shutV,this.shutT,6,t),this.shutter.scale.y=Math.max(.02,this.shutV),this.shutter.position.y=this.city.pawnPos.y+3.1-.95*this.shutV,this.shutter.visible=this.shutV>.03,this.fireT>0&&(this.fireT-=t,this.fire.children.forEach((a,o)=>{let l=bi.time.value*(5+o)+o;a.position.set(Math.sin(l)*.14,.1+l*.3%.5,Math.cos(l*1.3)*.14),a.scale.setScalar(.5+Math.abs(Math.sin(l*2))*se(this.fireT))}),this.fireT<=0&&(this.fire.visible=!1)),this.typing&&(this.clackT-=t,this.clackT<=0&&(this.clackT=.09+Math.random()*.22,this.audio.sfx(Math.random()<.04?"ding":"clack",.35)))}render(){this.mode==="page"&&this.page.cover||this.R.render(this.focus||this.player)}}});var Vv,pe,dp,hh,fp=He(()=>{br();Ra();Vv=["Give it back.","Show him the pawn ticket.","\u201CSch\xFClerin","\u201CSchreibmaschine!","Press a key","Curtsey"],pe=(s,t=1)=>({s,n:t}),dp={A:[["new"],["talk","joyce",[pe("Tajp"),pe("Pawned where"),pe("And money")]],["wait",s=>s.S.flags.briefed],["talk","docker",[pe("It suits you"),pe("I will tell her"),pe("Is there paid work")]],["crate"],["talk","marija",[pe("From Macedonia"),pe("Give her Jo\u017Ee")]],["talk","docker",[]],["talk","svevo",[pe("typewriter is in pawn"),pe("Take the cigarette",1),pe("German word",2)],s=>s.S.flags.book>=1&&s.S.flags.cigs>=1&&s.S.flags.german>=2],["talk","joyce",[pe("English lesson",1)],s=>s.S.flags.book>=2],["talk","svevo",[pe("He has read it twice")],s=>s.S.flags.book===3],["talk","tonin",[pe("Sell him the truth")]],["sign","typewriter"],["talk","zanetti",[pe("Show him the pawn ticket"),pe("Pay the four"),pe("Tell him the machine is cursed")],s=>s.S.flags.priceTold&&s.S.flags.zTried],["talk","marija",[pe("Tell her the Irishman")],s=>s.gossip.stage("marija","curse")>=1],["afford"],["talk","zanetti",[pe("Pay the ",9),pe("\xABPer scriver!\xBB")],s=>s.S.flags.paid||s.S.flags.machine==="typewriter"],["wait",s=>s.S.carry==="typewriter"],["carryTo","joyce"],["talk","joyce",[]],["end"]],B:[["new"],["talk","joyce",[pe("Where is it"),pe("Say nothing"),pe("One lesson")]],["wait",s=>s.S.flags.briefed],["sign","hats"],["talk","zanetti",[pe("Ask for Professor Joyce"),pe("Tell him the machine is cursed")],s=>s.S.flags.zTried],["sign","arch"],["talk","isabel",[pe("are you dead"),pe("Tell her what the sign"),pe("Ask her to frighten"),pe("Promise her")]],["goto",Je.pawn.x+.5,Je.pawn.z+3.2],["wait",s=>s.S.carry,[pe("\xABPer cuser!\xBB")]],["carryTo","joyce"],["talk","joyce",[]],["talk","zanetti",[]],["wait",s=>s.S.carry==="typewriter"],["carryTo","joyce"],["talk","joyce",[pe("Give her the chapter")]],["end"]]},hh=class{constructor(t,e){this.G=t,this.plan=dp[e]||dp.A,this.i=0,this.t=0,this.gt=0,this.path=null,this.used={},this.prefs=[],this.press=0,this.stuckT=0,this.sx=0,this.sz=0,this.jit=0,this.done=!1,this.fail=null,t.page.auto=!0,this.log("route "+e)}log(t){let e=window.TT,i=this.G,n=`[${Math.round(i.S.t)}s] ${t}`;e.log.push(n),console.log("BOT "+n)}next(){this.log("done: "+JSON.stringify(this.plan[this.i].slice(0,2))),this.i++,this.gt=0,this.path=null,this.used={},this.started=!1,this.i>=this.plan.length&&(this.done=!0,window.TT.botDone=!0)}update(t){let e=this.G,i=pt.virtual;if(i.move=null,i.hold.clear(),this.t+=t,this.press-=t,this.done||this.fail)return;let n=this.plan[this.i],r=n[0];if(this.gt+=t,this.gt>900){this.fail=JSON.stringify(n.slice(0,2)),window.TT.botFail=this.fail,this.log("FAILED at "+this.fail+" mode "+e.mode);return}if(e.ui.cardNext){this.press<=0&&(i.press.add("interact"),this.press=e.mode==="ending"?1.3*(e.timeScale||1):.5);return}if(e.mode==="title"){r==="new"&&!this.started?(this.started=!0,e.newGame()):window.TT.ended&&(this.log("the end"),this.done=!0,window.TT.botDone=!0);return}if(r==="new"){e.mode==="play"&&this.next();return}if(e.mode==="page"||e.mode==="ending"||e.mode==="cards")return;if(e.mode==="talk"){this.converse(n);return}if(e.mode!=="play")return;let a=e.player,o=e.S;if(r==="wait"){n[1](e)&&this.next();return}if(r!=="end"){if(r==="talk"){let l=e.npc(n[1]);if(this.started&&!e.dialogue.active){if(!n[3]||n[3](e)){this.next();return}this.started=!1,this.press=1.2}if(this.fetch())return;let h=l.inBooth?Je.pawn.x:l.x,c=l.inBooth?Je.pawn.z+1.6:l.z;e.people.nearest(a.x,a.z)===l&&Math.hypot(h-a.x,c-a.z)<2.4?this.press<=0&&a.fall<=0&&(i.press.add("interact"),this.press=.6):this.nav(h,c,t,1.6);return}if(r==="goto"){Math.hypot(n[1]-a.x,n[2]-a.z)<1.5?this.next():this.nav(n[1],n[2],t);return}if(r==="sign"){let l=e.city.signs.find(h=>h.id===n[1]);if(o.flags["sign_"+n[1]]||!l){this.next();return}Math.hypot(l.x-a.x,l.z-a.z)<4.5&&!e.people.nearest(a.x,a.z)?this.press<=0&&(i.press.add("interact"),this.press=.6):this.nav(l.x,l.z,t,2.5);return}if(r==="crate"){if(o.flags.crate===2||o.flags.crate===0&&this.started){this.next();return}if(this.started=!0,o.carry==="crate"){this.nav(-60,-129.6,t);return}let l=e.props.crate.L;if(!l){this.next();return}Math.hypot(l.x-a.x,l.z-a.z)<1.4?this.press<=0&&(i.press.add("carry"),this.press=.6):this.nav(l.x,l.z,t,1);return}if(r==="afford"){if(this.started||(this.started=!0,this.log("waiting for the rumour; price "+e.price()+", purse "+o.money)),e.price()<=o.money){this.log("price is now "+e.price()+" (fear "+e.gossip.fear()+")"),this.next();return}Math.hypot(24-a.x,93-a.z)>2&&this.nav(24,93,t);return}if(r==="carryTo"){if(this.fetch()||!o.carry)return;let l=e.npc(n[1]);Math.hypot(l.x-a.x,l.z-a.z)<2.6?this.next():this.nav(l.x+.6,l.z+1.6,t,1.2)}}}fetch(){let t=this.G,e=t.player,i=t.S,n=pt.virtual;if(i.carry)return!1;for(let r of["typewriter","sewing"]){let a=t.props[r].L;if(!(!a||r==="sewing"&&i.flags.sewingDelivered))return Math.hypot(a.x-e.x,a.z-e.z)<1.4?this.press<=0&&e.fall<=0&&(n.press.add("carry"),this.press=.5):this.nav(a.x,a.z,1/60,1),!0}return!1}nav(t,e,i,n=.6){let r=this.G,a=r.player,o=pt.virtual;if(a.fall>0)return;if(r.needBrace()){o.hold.add("brace");return}let l=r.wind.loose.find(f=>f.chapter&&!f.wet&&Math.hypot(f.x-a.x,f.z-a.z)<14&&f.y<2.2);for(l&&r.S.pages<7&&(t=l.x,e=l.z,n=0,this.path=null),this.rp=(this.rp||0)-i,(!this.path||this.rp<=0||Math.hypot(this.ptx-t,this.ptz-e)>2.5)&&(this.path=l?[{x:t,z:e}]:r.city.path(a.x,a.z,t,e),this.pi=0,this.rp=2.5,this.ptx=t,this.ptz=e);this.pi<this.path.length-1&&Math.hypot(this.path[this.pi].x-a.x,this.path[this.pi].z-a.z)<.9;)this.pi++;let h=this.path[Math.min(this.pi,this.path.length-1)],c=h.x-a.x,u=h.z-a.z,d=Math.hypot(c,u);if(!(this.pi>=this.path.length-1&&d<n)&&!(d<.05)){if(c/=d,u/=d,this.stuckT+=i,this.stuckT>1.5){let f=Math.hypot(a.x-this.sx,a.z-this.sz);this.sx=a.x,this.sz=a.z,this.stuckT=0,f<.35&&(this.jit=.7,this.jd=Math.random()<.5?1:-1,this.path=null)}if(this.jit>0){this.jit-=i;let f=-u*this.jd,p=c*this.jd;c=c*.3+f,u=u*.3+p}o.move={x:c,z:u},r.S.carry||o.hold.add("run")}}converse(t){let e=this.G,i=e.dialogue.view,n=pt.virtual;if(t[0]==="talk"&&e.dialogue.ctx.npc?.id===t[1]&&(this.started=!0),!i||this.press>0||e.dialogue.cool>0)return;if(this.press=.12,i.kind!=="choice"){n.press.add("interact");return}let r=[...t[0]==="talk"||t[0]==="wait"?t[2]||[]:[],...this.prefs,...Vv.map(o=>pe(o,3))],a=-1;for(let o of r){let l=i.opts.findIndex(h=>!h.ask&&h.label.includes(o.s));if(l>=0&&(this.used[o.s]||0)<o.n){this.used[o.s]=(this.used[o.s]||0)+1,a=l;break}}if(a<0&&(a=i.opts.findIndex(o=>!o.ask&&/^(Go\b|No\. Not that)/.test(o.label))),a<0){let o=i.opts.map((l,h)=>h).filter(l=>!i.opts[l].ask);a=o[o.length-1]??0}this.log("says: "+i.opts[a].label),pt.rawPressed.add("Digit"+(a+1))}}});var Xv=vp(()=>{up();br();fp();async function Wv(){let s=document.getElementById("boot-msg");try{await Promise.race([Promise.all(["Federo","UnifrakturMaguntia","Special Elite","Alegreya"].map(u=>document.fonts.load(`20px "${u}"`))),new Promise(u=>setTimeout(u,4e3))])}catch{}s&&(s.textContent="Stringing the ropes\u2026"),await new Promise(u=>requestAnimationFrame(()=>setTimeout(u,0))),pt.init(document.getElementById("gl"));let t=new URLSearchParams(location.search),e=window.TT={ready:!1,log:[],frames:[],fps:0},i=new lh;e.G=i,e.renderer=i.R.info.renderer,t.get("scale")&&i.R.setScale(+t.get("scale"));let n=null;t.get("bot")&&(n=new hh(i,t.get("bot")),i.timeScale=+(t.get("speed")||6),e.bot=n),i.R.warm({x:-60,z:0}),e.ready=!0;let r=1/60,a=performance.now(),o=0,l=0,h=0,c=u=>{let d=Math.min(.1,(u-a)/1e3);if(a=u,e.frames.length<2e4&&e.frames.push(d),l+=d,h++,l>=.5&&(e.fps=h/l,l=0,h=0),i.timeScale===1&&!n)i.step(Math.min(d,.05)),pt.endFrame();else{o=Math.min(o+d*i.timeScale,.5*i.timeScale);let f=0;for(;o>=r&&f++<40;)n&&n.update(r),i.step(r),pt.endFrame(),o-=r}i.render(),requestAnimationFrame(c)};requestAnimationFrame(c)}Wv()});export default Xv();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
