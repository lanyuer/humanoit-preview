const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/face-DN5RL1EH.js","assets/package-reader-BXardeGx.js","assets/character-catalog-BTNg4OKg.js","assets/package-catalog-Xeo-_eqw.js","assets/browser-9lD4cyjW.js","assets/three.module-BNBZbrhO.js","assets/three.core-CqgTY5tQ.js","assets/format-CeLCiFl4.js","assets/geometry-Uav16_Mq.js","assets/state-DwURZ07z.js"])))=>i.map(i=>d[i]);
import{n as et}from"./mesh-DYbngqGe.js";import{f as Pt}from"./face-player-BUSu29Bj.js";import{H as je}from"./archive-CNWl13j2.js";import{a as _t}from"./eye-motion-U-0tJcta.js";import{_ as Bt}from"./preload-helper-BXl3LOEh.js";import{a as It}from"./package-reader-BXardeGx.js";import{ag as Ke,ah as Dt,ai as ee,aj as vt,ak as Vt,al as Ot,am as Gt,an as Nt,k as qt}from"./fabric-BByhTvRw.js";import{V as H,f as Xe,dg as Ht,B as xt,a as oe,j as tt,M as we,an as Be,C as de,a3 as jt,a1 as bt,D as ot,e as Je,h as ct,aJ as lt,b as Xt,ax as ft,at as ut,U as Me,i as wt,G as Se,p as Wt,aH as $t,bk as Yt}from"./three.core-CqgTY5tQ.js";import{x as Zt,y as Ce,c as rt,d as Kt,i as Jt,e as Qt}from"./floor-DGk743E3.js";import{d as te,o as Mt,q as St,r as eo,s as to}from"./complexion-U4WFkQyL.js";import{a as N,l as z,s as C,d as ye,T as k,r as J,S as ce,c as st,m as le,h as oo,e as E,P as G,i as mt,b as ro,j as D,p as Ee,k as Et,f as so}from"./surface-BUKp_N9z.js";import{d as no,e as ao,f as io,b as co}from"./accents-Cwb2_rdG.js";import{gunzipSync as lo}from"./browser-9lD4cyjW.js";import"./three.module-BNBZbrhO.js";import{h as nt,s as fo,c as uo}from"./scalp-BdX5pO6u.js";import{h as at,l as mo,d as ho,a as po}from"./head-material-DrgcLD7Q.js";let he,We,Pe,$e;async function Mr(n){const e=n.creatorMaterials?.items,o=Ke("EyeShell",e?.EyeShell?.source),r=Ke("LacrimalFluid",e?.LacrimalFluid?.source);if(!o&&!r)return;const t=[];he||(We??=Bt(()=>import("./face-DN5RL1EH.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9])).then(c=>c.eyeAccessoryFit()).then(c=>{he=c}).finally(()=>{We=null}),t.push(We)),r&&!Pe&&typeof Image<"u"&&($e??=new Ht().loadAsync(It("epic/eyes/tear-normal.png")).then(c=>{Pe=c}).finally(()=>{$e=null}),t.push($e)),await Promise.all(t)}const yo=`
varying vec2 surfaceUV;
varying vec4 surfaceClip;
varying float blurUnit;
void main(){
  vec4 local=modelViewMatrix*vec4(position,1.);
  gl_Position=projectionMatrix*local;
  surfaceClip=gl_Position;
  surfaceUV=uv;
  float scale=isOrthographic?1.:max(.0001,-local.z);
  blurUnit=abs(projectionMatrix[1][1])*.01/scale;
}`,go=`
uniform sampler2D transmissionSamplerMap;
varying vec2 surfaceUV;
varying vec4 surfaceClip;
varying float blurUnit;
uniform vec4 shellRadius[4],shellHardness[4];
uniform vec3 shadowTint,blurColor;
uniform float shellBlur,shellShadow,shellStrength;
uniform vec2 shellOffsets[16];
// UMaterialExpressionSphereMask, four scalar distances per group.
float inverseMasks(vec4 distanceToEdges,vec4 radius,vec4 hardness){
  vec4 normalized=distanceToEdges*(1./max(vec4(.00001),radius));
  vec4 inner=vec4(1.)-clamp((1.-normalized)*(1./max(vec4(.00001),1.-hardness)),0.,1.);
  return (inner.x*inner.z)*(inner.y*inner.w);
}
void main(){
  vec2 uv=surfaceClip.xy/surfaceClip.w*.5+.5;
  vec4 edges=abs(vec4(surfaceUV,1.-surfaceUV));
  float blurInner=inverseMasks(edges,shellRadius[0],shellHardness[0]);
  float blurBorder=inverseMasks(edges,shellRadius[1],shellHardness[1]);
  float shadowInner=inverseMasks(edges,shellRadius[2],shellHardness[2]);
  float shadowBorder=inverseMasks(edges,shellRadius[3],shellHardness[3]);
  float blur=1.-clamp(1.-blurBorder+blurInner,0.,1.);
  float shadow=clamp((1.-shadowInner)*shadowBorder,0.,1.);
  shadow*=shadow;
  // The blur diverges at the lid contour. Implicit mip selection there
  // crosses uncovered fragments, leaving a dotted line at grazing angles.
  vec3 center=textureLod(transmissionSamplerMap,uv,0.).rgb;
  vec3 result=center;
  if(blur>0.){
    vec3 sum=vec3(0.);
    for(int i=0;i<16;i++)sum+=textureLod(transmissionSamplerMap,uv+shellOffsets[i]*(shellBlur*blurUnit),0.).rgb;
    result=mix(center,blurColor*sum*(1./16.),blur);
  }
  result*=mix(vec3(1.),shadowTint,shadow)*(1.-shellShadow*shadow);
  gl_FragColor=vec4(mix(center,result,shellStrength),1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function vo(){const n=new Be({name:"Eye occlusion",transmission:1,depthWrite:!1}),e={shellRadius:{value:new Float32Array(16)},shellHardness:{value:new Float32Array(16)},shadowTint:{value:new de},blurColor:{value:new de},shellOffsets:{value:Float32Array.from(ee.offsets.flat())},shellBlur:{value:0},shellShadow:{value:0},shellStrength:{value:1}};n.onBeforeCompile=r=>{Object.assign(r.uniforms,e),r.vertexShader=yo,r.fragmentShader=go},n.customProgramCacheKey=()=>"ultrahuman-eye-shell-1";function o(r){const t=vt("EyeShell",r.source,r.graph),{radius:c,hardness:l}=Vt(t);e.shellRadius.value.set(c),e.shellHardness.value.set(l),e.blurColor.value.fromArray(t["Blur color"]),e.shadowTint.value.fromArray(t.ShadowTint),r.color&&e.shadowTint.value.set(r.color),e.shellBlur.value=ee.blurScale*t["Blur Size"],e.shellShadow.value=t.ShadowMultiply,e.shellStrength.value=r.strength}return{mat:n,update:o}}function xo(){const n=new jt(Pe);n.flipY=!1,n.wrapS=n.wrapT=bt,n.repeat.setScalar(ee.normalScale),n.anisotropy=4,n.needsUpdate=!0;const e=new Be({name:"Lacrimal fluid",transparent:!0,depthWrite:!1,normalMap:n,metalness:ee.tear.Metallic,roughness:.06,side:ot});e.forceSinglePass=!0,e.normalScale.set(ee.normalStrength,-ee.normalStrength);const o={tearOffset:{value:0},tearFades:{value:new Je}};e.onBeforeCompile=t=>{Object.assign(t.uniforms,o),t.vertexShader=`varying float eyeRimU;uniform float tearOffset;
`+t.vertexShader.replace("#include <project_vertex>",`
      eyeRimU=uv.x;
      #include <project_vertex>
      mvPosition.xyz-=normalize(mvPosition.xyz)*min(tearOffset,max(0.,-mvPosition.z-.001));
      gl_Position=projectionMatrix*mvPosition;
    `),t.fragmentShader=`varying float eyeRimU;uniform vec2 tearFades;
`+t.fragmentShader.replace("#include <opaque_fragment>",`
      float f=fract((1.-(eyeRimU+${ee.shift}))*${ee.frequency});
      diffuseColor.a*=smoothstep(tearFades.x,max(tearFades.y,tearFades.x+.00001),f);
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"ultrahuman-tear-film-1";function r(t){const c=vt("LacrimalFluid",t.source,t.graph);o.tearOffset.value=ct.clamp(c.DepthOffset*.01,-.01,.01),o.tearFades.value.set(c.FadeStart,c.FadeEnd),e.opacity=ct.clamp(c.Opacity*t.strength,0,1),e.color.set(t.color||"#ffffff")}return{mat:e,update:r}}function ht(n,e,o,r){const{uv:t,triangles:c,ids:l}=o,f=new xt;f.setAttribute("position",new oe(new Float32Array(3*l.length),3).setUsage(tt)),f.setAttribute("uv",new oe(t,2)),f.setIndex(new oe(c,1));const a=new we(f,r.mat);a.name=e,a.visible=!1,a.userData.eyePreview=!0,n.add(a);const i=new H;return{show(u){a.visible=!!u&&u.strength>0,a.visible&&r.update(u)},set(u,p){const m=f.attributes.position;for(let s=0;s<l.length;s++)i.fromArray(u,3*l[s]).applyMatrix4(p).toArray(m.array,s*3);m.needsUpdate=!0,f.computeBoundingSphere(),r.mat.normalMap&&f.computeVertexNormals()},dispose(){a.removeFromParent(),f.dispose(),r.mat.normalMap?.dispose(),r.mat.dispose()}}}function pt(n,e){const o=Dt(n,e);if(Ke(e,o?.source))return o}function bo(n){const e=new H,o=new Xe,r=new Xe;let t,c,l,f,a,i;function u(m){const s=new Float32Array(m.length);for(let h=0;h<m.length;h+=3)e.fromArray(m,h).applyMatrix4(r).toArray(s,h);return s}function p(m,s){if(!he)return;const h=m&&s.mode==="studio",d=h&&pt(s,"EyeShell"),v=h&&pt(s,"LacrimalFluid");if(d&&!t&&(t=ht(n,"Eye shell",he.shell,vo())),v&&!c&&Pe&&(c=ht(n,"Tear film",he.tear,xo())),t?.show(d),c?.show(v),!d&&!v)return;const{anchor:g,eyeLeft:x,eyeRight:y,layout:b}=m;(l!==g||f!==x||a!==y)&&(o.set(...b.dnaToAnchor,0,0,0,1).premultiply(new Xe().makeScale(.01,.01,.01)),r.copy(o).invert(),i=he.fit(u(g),u(x),u(y)),l=g,f=x,a=y),d&&t?.set(i.shell,o),v&&c?.set(i.tear,o)}return{update:p,dispose(){t?.dispose(),c?.dispose()}}}const Ue=new Map,ie=1024*1024,Y=768;let pe;async function wo(n,e){const o=await fetch(Kt(n+".bin"));if(!o.ok)throw Error("Cannot load the local eye map "+n+".");const r=typeof DecompressionStream<"u"&&o.body?new Uint8Array(await new Response(o.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()):lo(new Uint8Array(await o.arrayBuffer()));if(r.length!==e)throw Error("Invalid eye map "+n+".");return r}async function Fe(n,e){let o=Ue.get(n);return o||(o={},Ue.set(n,o),o.load=wo(n,e).then(r=>o.bytes=r).catch(r=>{throw Ue.delete(n),r})),o.load}const re=n=>Ue.get(n)?.bytes,Ae=n=>"iris-"+Zt(n.Iris.IrisPattern);function Sr(n){return!!(re("picker")&&re("sclera")&&re(Ae(n.EyeLeft))&&re(Ae(n.EyeRight)))}async function Mo(n){!n||typeof window>"u"||(await Promise.all([Fe("picker",512*256*4),Fe("sclera",6*ie),Fe(Ae(n.EyeLeft),7*ie),Fe(Ae(n.EyeRight),7*ie)]),(!pe||pe.lost())&&(pe=At()))}const Er=n=>rt(n)?Mo(n.creatorEyes):null,So=`#version 300 es
void main(){
 vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));
 gl_Position=vec4(2.*p-1.,0.,1.);
}`,Eo=`#version 300 es
precision highp float;
uniform sampler2D picker,mask,normalMap,base,veins;
uniform vec4 uvColors,ring,iris,pupil,sclera;
uniform vec3 shade,globalTint,ringTint,limbusTint,scleraTint,transmissionTint;
uniform vec2 centre;
layout(location=0) out vec4 pigment;
layout(location=1) out vec4 normals;
mat2 rotate(float turn){
 float a=turn*6.283185307179586;
 return mat2(cos(a),sin(a),-sin(a),cos(a));
}
float circle(float d,float size,float feather,float mid){
 return 1.-smoothstep(size-mid*feather,size+(1.-mid)*feather,d);
}
vec3 paint(vec2 uv,float detail){
 vec2 variation=vec2(${Ce["Iris Color Hue Variation"]},-${Ce["Iris Color Value Variation"]});
 vec3 a=texture(picker,uv+variation).rgb;
 vec3 b=texture(picker,uv).rgb;
 vec3 c=texture(picker,uv-variation).rgb;
 return mix(mix(a,b,min(detail*2.,1.)),c,max(0.,detail*2.-1.));
}
// MF_customIris. Red modulates both color axes, green carries shadow,
// blue drives radial coverage. The structural branch reverses the pair.
vec3 pigmentFibre(vec3 masks){
 vec3 a=paint(uvColors.xy,masks.r),b=paint(uvColors.zw,masks.r);
 vec2 lo=vec2(iris.x-max(iris.y,0.000001)),hi=vec2(iris.x+max(iris.y,0.000001));
 vec2 amount=smoothstep(lo,hi,1.-masks.br);
 vec3 color=mix(mix(b,a,amount.x),mix(a,b,amount.y),iris.z);
 color*=mix(vec3(1.),mix(shade,vec3(1.),masks.g),iris.w);
 float g=dot(color,vec3(.3,.59,.11));
 return max(vec3(0.),mix(vec3(g),color,ring.z))*globalTint;
}
vec3 encode(vec3 c){
 c=max(vec3(0.),c);
 return mix(12.92*c,1.055*pow(c,vec3(1./2.4))-.055,step(vec3(.0031308),c));
}
void main(){
 vec2 q=(gl_FragCoord.xy/${Y}.-.5)*26.18-centre;
 q.y=-q.y;
 float lengthMM=length(q);
 vec2 axis=q/max(lengthMM,.00001);
 // Convert millimetres in the fitted Three eye to the authored UV extent.
 float dist=lengthMM*(.165/6.04),size=pupil.z;
 float s=dist/size;
 // MF_pupilScale with zero shift. The ring stays at radius .5.
 float r=.5*(1.-clamp((1.-s)*pupil.x,0.,1.));
 mat2 spin=rotate(ring.w);
 vec2 p=.5+spin*axis*r;
 vec4 masks=texture(mask,p);
 vec3 layer=texture(normalMap,p).rgb;
 vec3 color=pigmentFibre(masks.rgb);
 float edge=circle(r,size+(1.-ring.x),ring.y,.5);
 color*=mix(ringTint,vec3(1.),edge);
 float hole=max(circle(r,.125,.02,.5),pupil.y*circle(r,.125,${Ce["Pupil Feather Softness"]},.2));
 color*=1.-hole;
 vec2 shellUV=.5+rotate(sclera.x)*q*(.165/6.04);
 vec3 shell=texture(base,shellUV).rgb*scleraTint;
 shell*=mix(vec3(1.),transmissionTint,circle(dist,size,sclera.y,0.));
 float irritation=1.-circle(dist,sclera.w,.15,.5);
 vec3 vascular=texture(veins,shellUV).rgb;
 shell*=mix(vec3(1.),vascular*vec3(1.,.7,.7),sclera.z*irritation);
 float limbus=circle(dist,size,pupil.w,.5);
 float boundary=limbus*(1.-circle(dist,size-.055,.055,.5));
 shell*=mix(vec3(1.),limbusTint,boundary);
 vec3 rgb=mix(shell,color,limbus);
 float relief=(layer.b-.5)*limbus*(1.-hole);
 pigment=vec4(encode(rgb),.5+relief);
 vec2 norm=transpose(spin)*(layer.rg*2.-1.);
 normals=vec4(.5+vec2(norm.x,-norm.y)*.5*limbus*(1.-hole),.5,1.);
}`;function At(){const n=typeof OffscreenCanvas=="function"?new OffscreenCanvas(Y,Y):document.createElement("canvas");n.width=n.height=Y;const e=n.getContext("webgl2",{alpha:!1,depth:!1,antialias:!1,preserveDrawingBuffer:!1});if(!e)throw Error("The Creator eye material requires WebGL 2.");function o(s,h){const d=e.createShader(s);if(e.shaderSource(d,h),e.compileShader(d),!e.getShaderParameter(d,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(d));return d}const r=e.createProgram();for(const[s,h]of[[e.VERTEX_SHADER,So],[e.FRAGMENT_SHADER,Eo]]){const d=o(s,h);e.attachShader(r,d),e.deleteShader(d)}if(e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))throw Error(e.getProgramInfoLog(r));e.useProgram(r),e.disable(e.DITHER);const t=new Map,c=s=>(t.has(s)||t.set(s,e.getUniformLocation(r,s)),t.get(s)),l=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,l);const f=[e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1];for(const s of f){const h=e.createTexture();e.bindTexture(e.TEXTURE_2D,h),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,Y,Y),e.framebufferTexture2D(e.FRAMEBUFFER,s,e.TEXTURE_2D,h,0)}if(e.drawBuffers(f),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw Error("Eye material framebuffer unavailable.");const a=new Map;function i(s,h,d,v,g,x=1024,y=1024,b=e.CLAMP_TO_EDGE){e.activeTexture(e.TEXTURE0+s);const w=!a.has(h);w&&a.set(h,e.createTexture());const M=a.get(h);if(e.bindTexture(e.TEXTURE_2D,M),w){e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,b),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,b);const S=v===e.RGBA8||v===e.SRGB8_ALPHA8;e.texImage2D(e.TEXTURE_2D,0,v,x,y,0,S?e.RGBA:e.RGB,e.UNSIGNED_BYTE,g)}e.uniform1i(c(d),s)}i(0,"picker","picker",e.SRGB8_ALPHA8,re("picker"),512,256),i(1,"sclera","base",e.SRGB8,re("sclera").subarray(0,3*ie),1024,1024,e.REPEAT),i(2,"veins","veins",e.SRGB8,re("sclera").subarray(3*ie),1024,1024,e.REPEAT);const u=(s,h)=>e.uniform3f(c(s),h[0],h[1],h[2]),p=(s,h,d,v,g)=>e.uniform4f(c(s),h,d,v,g);u("shade",Ce["Iris Shadow Details Color"]);function m(s,h,d,v){const{Iris:g,Sclera:x,Pupil:y,Cornea:b}=s,w=Ae(s),M=re(w);if(!M)return!1;i(3,w,"mask",e.RGBA8,M.subarray(0,4*ie)),i(4,w+"N","normalMap",e.RGB8,M.subarray(4*ie)),e.uniform2fv(c("centre"),h),p("uvColors",g.PrimaryColorU,g.PrimaryColorV,g.SecondaryColorU,g.SecondaryColorV),p("ring",g.LimbalRingSize,g.LimbalRingSoftness,g.GlobalSaturation,g.IrisRotation),p("iris",g.ColorBlend,g.ColorBlendSoftness,+(g.BlendMethod==="Structural"),g.ShadowDetails),p("pupil",y.Dilation,y.Feather,b.Size,b.LimbusSoftness),p("sclera",x.Rotation,x.TransmissionSpread,x.VascularityIntensity,x.VascularityCoverage),u("globalTint",g.GlobalTint),u("ringTint",g.LimbalRingColor),u("limbusTint",b.LimbusColor),u("scleraTint",x.bUseCustomTint?x.Tint:[1,1,1]),u("transmissionTint",x.TransmissionColor),e.drawArrays(e.TRIANGLES,0,3);for(const[S,A]of[d,v].entries())e.readBuffer(f[S]),e.readPixels(0,0,Y,Y,e.RGBA,e.UNSIGNED_BYTE,A);return!0}return{bake:m,lost:()=>e.isContextLost()}}function Ao(n,e,o,r){return pe?.lost()&&(pe=At()),!!pe?.bake(n,e,o,r)}function Ar(n,e,o,r,t){const{position:c,normal:l,pigment:f}=e.attributes,a=c.array,i=l.array,u=i.slice(),p=_t(n.head.rawControls,r.head.raw),m=Pt(n,r,t);function s(v,g){o.moveEyes(v,c.array,g),f.array.set(o.tint.subarray(0,3*je)),f.needsUpdate=!0,c.needsUpdate=!0,l.needsUpdate=!0}function h(v){const{head:g,positions:x}=m(p(v));return c.array=x,l.array=u,et(x,e.index.array,u),u.set(i.subarray(3*je),3*je),s(g,v.pupil),g.raw}function d(){c.array=a,l.array=i,s(r.head,0)}return{update:h,restore:d}}function dt({anchor:n,triangles:e},o,r=!1){const t=o?180:104,c=o?90:36,l=Array.from({length:t*c},()=>[]),f=Math.min(n.length,24049*3),a=new Float32Array(f);function i(p,m,s,h){const d=p[m],v=p[m+1]-1.61,g=p[m+2]-.01;o?(s[h]=t*(.5+Math.atan2(d,g)/(2*Math.PI)),s[h+1]=c*(.5+Math.atan2(v,Math.hypot(d,g))/Math.PI),s[h+2]=-Math.hypot(d,v,g)):(s[h]=t*.5+d*750,s[h+1]=8+v*750,s[h+2]=g)}for(let p=0;p<f;p+=3)i(n,p,a,p);for(let p=0;p<e.length;p+=3){const m=3*e[p],s=3*e[p+1],h=3*e[p+2];if(m>=f||s>=f||h>=f||n[m+1]<1.486||!o&&(n[m+1]<1.595||n[m+1]>1.667||n[m+2]<.041))continue;const d=a[m],v=a[m+1];let g=a[s]-d,x=a[h]-d;o&&(g-=t*Math.round(g/t),x-=t*Math.round(x/t));const y=a[s+1]-v,b=a[h+1]-v,w=g*b-y*x;if(Math.abs(w)<1e-10)continue;const M=Math.floor(d+Math.min(0,g,x)),S=Math.floor(d+Math.max(0,g,x)),A=Math.max(0,Math.floor(v+Math.min(0,y,b))),F=Math.min(c-1,Math.floor(v+Math.max(0,y,b))),L={x:m,y:s,z:h,u:d,v,xx:b/w,xy:-x/w,yx:-y/w,yy:g/w};for(let R=A;R<=F;R++)for(let T=M;T<=S;T++)l[R*t+(T+t)%t].push(L)}const u=[0,0,0];return function(m){const s=new Uint16Array(m.length),h=new Float32Array(m.length);for(let d=0;d<m.length;d+=3){i(m,d,u,0);const v=(Math.floor(u[0])+t)%t,g=Math.max(0,Math.min(c-1,Math.floor(u[1])));let x=-1/0;for(const y of l[g*t+v]){let b=u[0]-y.u;o&&(b-=t*Math.round(b/t));const w=u[1]-y.v,M=y.xx*b+y.xy*w,S=y.yx*b+y.yy*w,A=1-M-S,F=Math.min(0,M,S,A),L=A*a[y.x+2]+M*a[y.y+2]+S*a[y.z+2]+F;if(L<=x)continue;x=L,s[d]=y.x/3,s[d+1]=y.y/3,s[d+2]=y.z/3;const R=1/(Math.max(0,A)+Math.max(0,M)+Math.max(0,S));h[d]=Math.max(0,A)*R,h[d+1]=Math.max(0,M)*R,h[d+2]=Math.max(0,S)*R}x===-1/0&&o&&(s[d]=16642,h[d]=1)}return function(v,g){if(!g&&!r){v.set(m);return}const x=g?.anchor??n,y=r?0:g.scale;for(let b=0;b<m.length;b+=3){const w=s[b]*3,M=s[b+1]*3,S=s[b+2]*3,A=h[b],F=h[b+1],L=h[b+2];for(let R=0;R<3;R++){const T=w+R,V=M+R,Q=S+R;v[b+R]=y*m[b+R]+A*(x[T]-y*n[T])+F*(x[V]-y*n[V])+L*(x[Q]-y*n[Q])}}}}}function Ro(n,e){const o=new WeakMap,r=e.getObjectByName("Individual brow hairs"),t=e.getObjectByName("Hair");let c,l;function f(a,i,u,p){const m=a.geometry,s=m.attributes.position;let h=o.get(a);if(!(!h&&!i&&!p?.strength)){if(!h||h.frame!==u)p?(a.visible=p.density>0,h={warp:no(m,p,l??=dt(n,!1,!0)),frame:u}):h={warp:(c??=dt(n,!0))(s.array.slice()),frame:u},o.set(a,h);else if(h.head===i)return;h.warp(s.array,i),h.head=i,s.needsUpdate=!0,p?(et(s.array,m.index.array,m.attributes.normal.array),m.attributes.normal.needsUpdate=!0):m.computeVertexNormals(),m.computeBoundingSphere()}}return function(i,u,p=i){f(r,i,u.key,u),t.traverse(m=>{m.isMesh&&f(m,p)})}}const K=26.18,Ie=n=>[-.37*n,-1.18],O=Y,be=O/K,Ye=new Map;function To(n){const e=J(n),o=Float32Array.from({length:65536},()=>e()*2-1);return(r,t,c)=>{const l=r*t,f=Math.floor(l),a=Math.floor(c),i=C(0,1,l-f),u=C(0,1,c-a),p=(f%t+t)%t*317,m=((f+1)%t+t)%t*317,s=a*1571,h=s+1571;return z(z(o[s+p&65535],o[s+m&65535],i),z(o[h+p&65535],o[h+m&65535],i),u)}}const Z=1024,ke=160;function Rt(n){const e=To(n),o=new Float32Array(Z*ke*9);for(let r=0;r<Z;r++){const t=r/Z,c=.285+.089*e(t,22,5)+.064*e(t,52,1)+.03*e(t,127,4),l=e(t,16,15)*.16+e(t,40,3)*.08;for(let f=0;f<ke;f++){const a=f/(ke-1),i=t+.004*e(t,17,a*3)+.0018*e(t,53,a*6)+7e-4*e(t,116,a*9),u=a-c,m=C(.09,.76,e(i,66,a*7)+.18*e(i,183,a*19))*(.25+.75*ye(u/.21)),s=ye((u+.028*e(i,90,1))/.057),h=e(i,89,a*4)+.5*e(i,163,a*6),d=e(i,318,a*6)+.56*e(i,478,a*11)+.36*e(i,380,a*25),v=e(i,56,a*5)+.56*e(i,112,a*10)+.31*e(i,224,a*20)+.18*e(i,448,a*40),g=e(t,641,a*88),x=C(.4,.72,a)*Math.pow(.5+.5*Math.cos(54*a+1.8*e(t,12,4)+e(t,60,a*3)),5),y=(f*Z+r)*9;o[y]=.97+l+.24*s,o[y+1]=N(.42-.88*u+.26*e(i,31,a*3)+.14*h),o[y+2]=.44+.28*s,o[y+3]=h,o[y+4]=d,o[y+5]=g,o[y+6]=m,o[y+7]=x,o[y+8]=v}}return o}function zo(n,e,o){const r=J(n),t=new Uint8Array(O*O*4);function c(f,a,i,u,p){const m=(f+e)*be+O*.5-.5,s=(a+o)*be+O*.5-.5,h=i*be+(p?1.22:.47),d=Math.ceil(h*1.85),v=Math.max(0,Math.floor(m)-d),g=Math.min(O-1,Math.ceil(m)+d),x=Math.max(0,Math.floor(s)-d),y=Math.min(O-1,Math.ceil(s)+d);for(let b=x;b<=y;b++)for(let w=v;w<=g;w++){const M=(b*O+w)*4+Number(p),S=((w-m)**2+(b-s)**2)/(h*h);t[M]=Math.max(t[M],Math.round(u*Math.exp(-S)))}}function l(f,a,i,u,p,m,s){const d=r()*k,v=s?.12:.38,g=s?65:174;let x=0,y=.48+r(),b=i;for(let w=0;w<p;w+=.032){const M=Math.sqrt(f*f+a*a);if(M<6.21||M>14.5)break;const S=1-w/p,A=(.46+.54*S)*C(0,.24,S),F=u*A,L=g*A*Math.min(1,u/.025);if(c(f,a,F,L,s),!s&&M<6.75&&S>.1){const R=r()<.5?-1:1;for(let T=0;T<33;T++)b+=R*.085,f+=Math.cos(b)*.021,a+=Math.sin(b)*.021,c(f,a,F*.78,L*(1-T/33),!1);break}x=.86*x+(r()-.5)*v*.16,b+=x+.075*(i-b)+v*.043*Math.sin(7*w+d),f+=.032*Math.cos(b),a+=.032*Math.sin(b),m&&w>y&&S>.19&&(l(f,a,b+(r()<.5?-1:1)*(.29+.72*r()),u*.62,(p-w)*(.46+.6*r()),m-1,s),y=w+.75+1.75*r())}}for(const f of[!0,!1]){const a=f?21:48;for(let i=0;i<a;i++){const u=k*(i+r())/a,p=11.75+r()*1.75,m=f?.059+.031*r():.019+.024*r();l(p*Math.cos(u),p*Math.sin(u),u+Math.PI+(r()-.5)*.61,m,4+r()*5,f?1:2,f)}}return t}function Lo(n){if(Ye.has(n))return Ye.get(n);const e=n<0?7891:80997,[o,r]=Ie(n),t=[],c=[],l=Rt(e),f=zo(e,o,r),a=J(e);for(let u=0,p=0;u<O;u++)for(let m=0;m<O;m++,p+=4){const s=(m+.5)/be-K/2,h=(u+.5)/be-K/2,d=Math.sqrt((s-o)**2+(h-r)**2),v=C(6.4,13,d),g=f[p],x=f[p+1],y=a()*5;f[p]=205-31*v+y,f[p+1]=200-49*v+y,f[p+2]=199-44*v+y,(g||x)&&c.push(p,g,x,Math.round(d*100)),f[p+3]=128,d<8.3&&t.push(p,d,Math.floor((Math.atan2(h-r,s-o)/k+1)%1*Z))}const i={base:f,atlas:l,seed:e,vessels:new Uint32Array(c),samples:new Float32Array(t)};return Ye.set(n,i),i}const ae=n=>Math.round(Math.min(255,Math.max(0,n)));function Fo(n){const{base:e,atlas:o,seed:r,vessels:t,samples:c}=Lo(n);let l=o,f=0;const a=e.slice(),i=new lt(a,O,O);i.name="Iris stroma and sclera",i.colorSpace=Xt,i.generateMipmaps=!0,i.magFilter=ft,i.minFilter=ut,i.anisotropy=4;let u,p,m;function s(h){if(rt(h)){const I=h.creatorEyes[n===1?"EyeLeft":"EyeRight"],B=JSON.stringify(I);if(B===u)return p;if(m||(m=new lt(new Uint8Array(O*O*4),O,O),m.name="Iris normal and fibre orientation",m.generateMipmaps=!0,m.magFilter=ft,m.minFilter=ut),Ao(I,Ie(n),a,m.image.data))return i.needsUpdate=!0,m.needsUpdate=!0,u=B,p=6.04*I.Cornea.Size/.165}const{eyeColor:d=te.eyeColor,eyeIris:v=te.eyeIris,eyePupil:g=te.eyePupil,eyeRing:x=te.eyeRing,eyeVeins:y=te.eyeVeins,eyeVesselReach:b=te.eyeVesselReach,eyeFibres:w=50,eyeFractal:M=50,eyeCrypts:S=50,eyeFurrows:A=50,eyeRelief:F=50,eyeRotation:L=0,eyeSeed:R=0,eyeInnerColor:T="#c5843e",eyeInnerMix:V=0}=h,Q=[d,v,g,x,y,b,w,M,S,A,F,L,R,T,V].join("|");if(Q===u)return p;u=Q,f!==R&&(f=R,l=R?Rt(r+R*7919):o);const Ve=Math.round(Z*L/360),j=new de(T).getHex(),ge=new de(d).getHex(),Oe=ge>>16,se=ge>>8&255,fe=ge&255;p=6.04*(.774+.452*N(v*.01));const ue=.245+.43*N(g*.01),ve=N(x*.01),Ge=N(y*.01);a.set(e);const ne=10.5-5.35*N(b*.01);for(let I=0;I<t.length;I+=4){const B=t[I],q=t[I+3]*.01,X=Ge*C(ne-1,ne+1.65,q),W=t[I+1]*X,_=t[I+2]*X;a[B]=ae(e[B]-.12*W-.43*_),a[B+1]=ae(e[B+1]-.9*W-.94*_),a[B+2]=ae(e[B+2]-.66*W-.52*_)}for(let I=0;I<c.length;I+=3){const B=c[I],q=c[I+1]/p;if(q>1.09)continue;const X=N((q-ue)/(1-ue)),W=X*(ke-1),_=((c[I+2]+Ve)%Z+Math.floor(W)*Z)*9,U=X<1?_+Z*9:_,P=W-Math.floor(W),$=z(l[_+1],l[U+1],P),Re=z(l[_+3],l[U+3],P)*w*.02,Ne=z(l[_+8],l[U+8],P)*Math.max(0,M*.02-1),xe=z(l[_+4],l[U+4],P)*M*.02+Ne,me=z(l[_+5],l[U+5],P)*M*.02,it=z(l[_+6],l[U+6],P)*S*.02,Ct=z(l[_+7],l[U+7],P)*A*.02,Ut=Math.max(.23,z(l[_],l[U],P)+.19*Re+.155*xe+.07*me-.46*it-.17*Ct),kt=N(z(l[_+2],l[U+2],P)+.32*xe+.21*Re-.5*it),qe=V*.01*C(.65,.06,X-.32*$),Te=C(ue-.012,ue+.022,q),ze=1-C(.966,1.072,q),Le=C(.94-.24*ve,.987,q)*(.29+.55*ve),He=Ut*(1-.38*ye(X/.086))*(1-Le);a[B]=ae(z(a[B],z(12,He*(z(Oe,j>>16,qe)*.89+9+$*26)+Le*21,Te),ze)),a[B+1]=ae(z(a[B+1],z(9,He*(z(se,j>>8&255,qe)*.88+11+$*9)+Le*24,Te),ze)),a[B+2]=ae(z(a[B+2],z(13,He*(z(fe,j&255,qe)*.85+17-$*fe*.28)+Le*28,Te),ze)),a[B+3]=ae(128+245*F*.02*(kt-.5)*Te*ze)}return i.needsUpdate=!0,p}return{map:i,update:s,get normal(){return m}}}const Tt=[[[938,13803,961,13766,962,14673,959,13762,958,15104,917,13691,916,13801,982,14730,843,13585,842,13581,841],[938,882,13635,881,13640,883,15095,865,13614,864,14737,862,13608,858,13607,828,13564,829,14726,824,13555]],[[4009,...Mt],[4009,...St]]],Co=[[938,924,19215,13702,18762,902,13673,901,13670,900,14739,871,18735,13623,18733,13562,830,14741,13557,18712],[4009,3995,22228,7722,21775,3973,7692,3972,7689,3971,8760,3942,21748,7642,21746,7586,3901,8762,7577,21725]];function Qe(n,e,o,r){let t=1;for(;t<e.length-1&&Math.abs(n[3*e[t]])<o;)t++;const c=3*e[t-1],l=3*e[t],f=Math.abs(n[c]),a=N((o-f)/Math.max(1e-5,Math.abs(n[l])-f));return r&&r.set(z(n[c],n[l],a),z(n[c+1],n[l+1],a),z(n[c+2],n[l+2],a)),1e3*z(n[c+1],n[l+1],a)-1600}function Uo(n,e,o){const r=Tt[o.x<0?0:1][e?0:1];Qe(n,r,Math.abs(o.x),o),o.y+=e?8e-5:-9e-5,o.z-=e?26e-6:95e-6}function ko(n){const e=[];for(const a of[0,1])for(const i of[-1,1]){let u=0;for(let p=3;p<n.length;p+=3)i*n[p+a]>i*n[u+a]&&(u=p);e.push(u)}const o=new H,r=o.clone(),t=o.clone(),c=o.clone();function l(a,i){return r.fromArray(a,e[1]).sub(o.fromArray(a,e[0])).normalize(),t.fromArray(a,e[3]).sub(o.fromArray(a,e[2])),c.crossVectors(r,t).normalize(),t.crossVectors(c,r),i.set(r.x,t.x,c.x,r.y,t.y,c.y,r.z,t.z,c.z)}const f=l(n,new wt).transpose();return(a,i)=>l(a,i).multiply(f)}function Po(n,e,o){const r=Fo(e),t=new Me({map:r.map,roughness:.23});t.name="Cornea and iris";const c=Tt[e<0?0:1][0],l=Co[e<0?0:1],f=e<0?"eyeRight":"eyeLeft",a=e===1?"EyeLeft":"EyeRight",i={...Ot("EyeShell","LacrimalFluid",a),eyeAxis:{value:new wt},eyeOffset:{value:o.clone()},eyeCentre:{value:new Je(...Ie(e))},eyeLids:{value:new Float32Array(66)},eyeSpan:{value:new Je},creatorEye:{value:0},irisNormalField:{value:r.map},eyeRadius:{value:6},eyeWet:{value:1},eyeDepth:{value:1},eyePulse:{value:0}};i.tintGlobe=i["tint"+a],i.finishGlobe=i["finish"+a],t.onBeforeCompile=s=>{Object.assign(s.uniforms,i),s.vertexShader=_o+s.vertexShader.replace("#include <begin_vertex>",Bo),s.fragmentShader=Io+s.fragmentShader.replace("#include <map_fragment>",Do).replace("#include <normal_fragment_maps>",Vo).replace("#include <opaque_fragment>",Oo)},t.customProgramCacheKey=()=>"forma-eye-2",t.addEventListener("dispose",()=>r.normal?.dispose());let u,p;function m(s,h,d=0){s=Jt(s,e===1?"left":"right");for(const b of[a,"EyeShell","LacrimalFluid"])Gt(i,b,s);i.eyePulse.value=d,i.eyeRadius.value=r.update(s),i.creatorEye.value=+(rt(s)&&!!r.normal),i.irisNormalField.value=r.normal||r.map,i.eyeWet.value=N((s.eyeWetness??te.eyeWetness)*.01),i.eyeDepth.value=N((s.eyeIrisDepth??te.eyeIrisDepth)*.01);const v=h?.anchor??n.anchor;if(v===u)return;u=v,h?(p??=ko(h.layout[f+"Base"]),p(h[f],i.eyeAxis.value),i.eyeOffset.value.set(0,0,0)):(i.eyeAxis.value.identity(),i.eyeOffset.value.copy(o));const g=Math.abs(v[c[0]*3]),x=Math.abs(v[l.at(-1)*3]);i.eyeSpan.value.set(g*1e3,Math.max(1,(x-g)*1e3));const y=i.eyeLids.value;for(let b=0;b<=32;b++){const w=z(g,x,b/32);y[2*b]=Qe(v,c,w)-.31,y[2*b+1]=Qe(v,l,w)-.07}}return{material:t,update:m}}const zt=`
varying vec2 vLidPoint;
varying mat3 vEyeFrame;
`,_o=zt+`
uniform mat3 eyeAxis;
uniform vec3 eyeOffset;
`,Bo=`
#include <begin_vertex>
vLidPoint=(position.xy+eyeOffset.xy-vec2(0.,1.6))*1000.;
vEyeFrame=mat3(normalize(normalMatrix*eyeAxis[0]),normalize(normalMatrix*eyeAxis[1]),normalize(normalMatrix*eyeAxis[2]));
`,Io=zt+`
uniform vec4 tintGlobe,finishGlobe,tintEyeShell,tintLacrimalFluid;
uniform vec2 eyeCentre,eyeSpan,eyeLids[33];
uniform float eyeRadius,eyeWet,eyeDepth,eyePulse,creatorEye;
uniform sampler2D irisNormalField;
float gaussian(float x){return exp(-x*x);}
`,Do=`
vec2 q=(vMapUv-.5)*${K}-eyeCentre;
float r=length(q)/eyeRadius;
float corneal=1.-smoothstep(.78,1.12,r);
vec3 V=isOrthographic?vec3(0.,0.,1.):normalize(vViewPosition);
vec3 localView=V*vEyeFrame;
vec2 dome=q/(eyeRadius*1.39);
vec3 cap=normalize(vec3(dome,sqrt(max(.01,1.-dot(dome,dome)))));
// One effective refracting interface. Subtract the frontal ray so that the
// editor's size controls describe apparent radii in the reference view.
float irisIOR=mix(1.336,1.41,creatorEye);
vec3 ray=refract(-localView,cap,1./irisIOR);
vec3 axial=refract(vec3(0.,0.,-1.),cap,1./irisIOR);
float chamber=(1.05+3.1*eyeDepth)*max(0.,1.-r*r);
vec2 travel=(ray.xy/max(.32,-ray.z)-axial.xy/max(.32,-axial.z))*chamber;
// Keep the outer iris and the vessels fixed. The pulse changes the
// pupil opening without repainting or reuploading the fibre atlas.
vec2 inner=q+travel;
vec2 pulse=inner*eyePulse*(1.-smoothstep(.33,.94,length(inner)/eyeRadius));
vec2 through=vMapUv+(travel-pulse)/${K};
vec4 stroma=texture2D(map,through);
vec2 layer=travel*.105/${K};
vec4 fibre=texture2D(map,through-layer);
vec3 tissue=mix(stroma.rgb,fibre.rgb,.33*fibre.a);
float structure=stroma.a-.5;
tissue*=1.+mix(.39,.08,creatorEye)*structure;
diffuseColor.rgb*=mix(tissue,vec3(dot(tissue,vec3(.28,.59,.13))),.14*corneal);
if(tintGlobe.a>0.&&tintGlobe.x>=0.){
  vec3 color=tintGlobe.rgb*mix(vec3(1.),diffuseColor.rgb,finishGlobe.w);
  diffuseColor.rgb=mix(diffuseColor.rgb,color,tintGlobe.a);
}
float across=clamp((abs(vLidPoint.x)-eyeSpan.x)/eyeSpan.y,.0,.99999);
float slot=across*32.;
int indexLid=int(slot);
vec2 lid=mix(eyeLids[indexLid],eyeLids[indexLid+1],fract(slot));
float above=lid.x-vLidPoint.y;
float below=vLidPoint.y-lid.y;
float openEye=smoothstep(.12,2.8,lid.x-lid.y);
float corners=smoothstep(.02,.31,across)*(1.-smoothstep(.76,1.,across));
float contact=(.16+.84*smoothstep(-.6,4.8,above))*(.33+.67*smoothstep(-.13,1.87,below));
contact*=mix(.47,1.,corners);
diffuseColor.rgb*=contact*mix(vec3(1.23,.77,.74),vec3(1.),corners);
if(tintEyeShell.a>0.&&tintEyeShell.x>=0.)
  diffuseColor.rgb=mix(diffuseColor.rgb,tintEyeShell.rgb,(1.-contact)*tintEyeShell.a);
`,Vo=`
// Diffuse light reaches a recessed, slightly concave iris. The surface
// reflection uses the convex optical normal instead of this normal.
vec3 wetN=normalize(mix(normal,vEyeFrame*cap,corneal));
vec2 tangent=creatorEye>.5?(texture2D(irisNormalField,through).xy*2.-1.):vec2(0.);
vec3 irisN=normalize(vEyeFrame*vec3(-q*.049+tangent,1.));
normal=normalize(mix(normal,irisN,corneal));
`,Oo=`
vec3 R=reflect(-V,wetN);
float fresnel=.022+.978*pow(1.-saturate(dot(wetN,V)),5.);
vec3 up=viewMatrix[1].xyz;
vec3 shine=vec3(0.);
vec3 film=vec3(0.);
vec3 focused=vec3(0.);
vec2 irisPoint=(q+travel)/eyeRadius;
float lower=below-.25-.035*sin(41.*across);
float aa=max(.04,.55*fwidth(below));
float meniscus=gaussian(lower/(.065+aa))*.11/(.065+aa)
  +.14*gaussian((lower-.12)/(.24+aa));
float visibility=smoothstep(-.27,.66,above)*smoothstep(-.19,.67,below)*openEye;
float glintAA=clamp(.45*length(fwidth(R)),.008,.23);
#if NUM_DIR_LIGHTS > 0
  for(int i=0;i<NUM_DIR_LIGHTS;i++){
    vec3 L=directionalLights[i].direction;
    vec3 power=directionalLights[i].color;
    vec3 right=normalize(cross(up,L)+vec3(.00001));
    vec2 panel=vec2(dot(R,right),dot(R,cross(L,right)));
    float facing=smoothstep(.5,.95,dot(R,L));
    // A broad diffuser and its narrower side strip, in the light's
    // own frame. Both follow rotation, exposure and the active mood.
    panel.y+=.061;
    vec2 edge=abs(panel)-vec2(.092,.053);
    float distanceToLight=length(max(edge,0.))-.051;
    float box=1.-smoothstep(-glintAA,glintAA+.011,distanceToLight);
    box*=.68+.32*smoothstep(-.08,.08,panel.y);
    box*=1.-.45*gaussian((panel.x-.066)/(.007+.28*glintAA));
    float strip=gaussian((panel.x+.201)/(.016+glintAA))*gaussian(panel.y/.088);
    float skirt=exp(-11.*dot(panel,panel));
    shine+=power*facing*(box*25.+strip*9.+skirt*1.92);
    // Concentrate incident light in a soft crescent opposite the lamp.
    vec3 source=L*vEyeFrame;
    float arc=smoothstep(.08,.48,-dot(irisPoint,source.xy));
    focused+=power*arc*max(0.,source.z)*gaussian((length(irisPoint)-.68)/.21);
    float align=dot(L,up);
    float sparkle=gaussian((dot(R-L,right))/.28);
    film+=power*max(0.,align)*(.044+.33*sparkle);
  }
#endif
float sky=smoothstep(-.18,.55,dot(up,R));
vec3 reflected=shine+vec3(.68,.97,1.38)*sky*(.31+.69*corneal);
float gloss=mix(.09,1.55,eyeWet);
if(tintGlobe.a>0.&&finishGlobe.x>=0.)gloss=mix(gloss,1.55*(1.-finishGlobe.x),tintGlobe.a);
if(tintLacrimalFluid.a>0.&&tintLacrimalFluid.x>=0.)
  film=mix(film,tintLacrimalFluid.rgb*(film+.3),tintLacrimalFluid.a);
outgoingLight=totalDiffuse*mix(1.,.78,corneal)+totalEmissiveRadiance;
outgoingLight+=diffuseColor.rgb*focused*corneal*.34;
outgoingLight+=gloss*visibility*mix(.18,1.,corneal)*min(.22,fresnel)*reflected;
outgoingLight+=gloss*openEye*meniscus*film*corners*(.68+.19*sin(127.*across)+.13*cos(69.*across));
#include <opaque_fragment>
`,Ze=K/2;function Go(n,e,o){const[r,t]=Ie(o),c=32*o,l=9.83,f=94.8,a=new Wt(Ze*.001,72,46),{position:i,uv:u,normal:p}=a.attributes,m=new H;for(let g=0;g<i.count;g++){const x=i.getX(g)*1e3,y=i.getY(g)*1e3;if(i.getZ(g)>0){const b=i.getZ(g)*1e3,w=le(0,1-(mt(x-r)+mt(y-t))/42),M=4*.765*w/42;m.set(x/b+(x-r)*M,y/b+(y-t)*M,1).normalize(),p.setXYZ(g,m.x,m.y,m.z),i.setZ(g,i.getZ(g)+.001*.765*w*w)}u.setXY(g,.5+x/(2*Ze),.5+y/(2*Ze))}const s=new H(c*.001,1.6+l*.001,f*.001),{material:h,update:d}=Po(n,o,s),v=new we(a,h);return v.name=o<0?"Right eye":"Left eye",v.position.copy(s),e.add(v),d}function yt(n,e,o,r){const t=J(o<0?22713:73622),c=new H;for(const l of[!0,!1]){const f=oo(n.anchor,l?Mt:St),a=l?108:68;for(let i=0;i<a;i++){const u=(i+t()*.9)/a;f.getPointAt(u,c);const p=C(0,.25,u)*(1-.53*C(.823,1,u)),m=(.27+p*.73)*(.53+.42*t())*(1-r*.237),s=(u-.25)*(l?6.83:3.57)*(1-r*.281)+(t()-.5)*1.33,h=l?(.57+1.45*u)*m:-(.53+1.25*t())*m,d=(l?5.1:2.37)*m,v=(l?.136:.071)*(.49+.56*t())*(.68+.48*p),g=(l?.152:.66)*(.72+.59*t());for(let x=0;x<=6;x++){const y=x/6,b=v*(1-y*y*.99),w=c.x+s*y*.82,M=c.y+(l?0:.09)+h*y+(l?1.17:-.31)*m*y*y-(l?.32:-.042)*E(y*G),S=c.z-(l?.19:.094)+d*(.62*y+.38*E(G*.5*y));for(const A of[-1,1])e.vertex((w+A*b)*o,M-A*b*(u-.25),S-A*b*.31,.5+A*.5,y,g);x&&e.connect(e.size-4,2,o<0)}}}}function No(n,e){const o=new Se;o.name="Eyes",e.add(o);const r=new Se;r.name="Brows and lashes",e.add(r);const t=new ce,c=new ce,l=[];for(const d of[-1,1])l.push(Go(n,o,d)),yt(n,t,d,0),yt(n,c,d,1);const f=new Me({color:3087126,roughness:.77,vertexColors:!0,side:ot});f.name="Lashes",f.transparent=!0,f.depthWrite=!1,f.opacity=.83,f.onBeforeCompile=d=>{d.vertexShader=`varying vec2 vStrand;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vStrand=uv;`),d.fragmentShader=`varying vec2 vStrand;
`+d.fragmentShader.replace("#include <opaque_fragment>",`
      diffuseColor.a*=1.-.59*smoothstep(.52,1.,vStrand.y);
      diffuseColor.a*=1.-.46*smoothstep(.26,.5,abs(vStrand.x-.5));
      #include <opaque_fragment>`)};const a=ao(r),i=t.mesh("Lashes",f);r.add(i);const u=i.geometry.attributes.position;function p(d){for(let v=0;v<t.p.length;v++)u.array[v]=z(t.p[v],c.p[v],d);u.needsUpdate=!0,i.geometry.computeVertexNormals(),i.geometry.computeBoundingSphere()}const m=new Me({color:new de(.48,.477,.485),roughness:.72});m.name="Sculpt";const s=o.children.map(d=>d.material);let h;return{update(d,v,g,x=0){const{mode:y,hairColor:b,browColor:w}=v;for(const A of l)A(v,g,x);r.visible=y==="studio",o.children.forEach((A,F)=>{A.material=y==="studio"?s[F]:m}),h!==d&&(p(d),h=d);const M=.21*b.r+.72*b.g+.07*b.b;a.color.set(w??b);const S=.21*a.color.r+.72*a.color.g+.07*a.color.b;a.color.multiplyScalar(1.82/(1+3.37*S)),f.color.copy(b).multiplyScalar(5.14/(1+21*M));for(const A of[a,f])for(const F of["r","g","b"])A.color[F]=st(1,le(.008,A.color[F]))},materials:[m,...s]}}function Lt(n,e,o){const r=nt(o,e),t=E(o)*D(r),c=E(r),l=D(o)*D(r),{axis:f,front:a}=n,i=Math.atan2(t,c*a.y+l*a.z),u=Math.acos(c*f.y+l*f.z),p=(m,s,h)=>{const d=u-m*.01,v=i+s/(le(.16,E(d))*92),g=D(v)*E(d),x=D(d),y=Math.asin(g*a.y+x*f.y),b=Math.atan2(E(v)*E(d),g*a.z+x*f.z);n.sample(b,y,h)};return p.lengthMM=100*u,p}function qo(n,e,o,r){const t=e?34:29,c={};for(let l=0;l<t;l++){const f=(e?2.39:2.28)*((l+r())/t-.5),a=le(0,D(f)),i=a*a,u=Lt(n,e,f),p=(e?48+67*i:u.lengthMM-12)*(.76+.19*r()),m=(e?.25:1.32)+r()*11,s=(2.81+r()*4.27)*(e?.86+i*.33:1),h=.89+.32*r(),d=(.57+r()*.92)*(e?.57+i*1.64:.57+.2*a),v=r(),g=(r()-.5)*7.23,x=30,y=4;for(let b=0;b<=x;b++){const w=b/x,M=Ee(E(G*w),.93),S=e?-29.25*i*w:3.8*E(f*2.7)*w,A=g*M+2.16*E(8*w+v*2)*M+S;for(let F=0;F<=y;F++){const L=F/y*2-1,R=L*s*(.04+.96*M);u(m+w*p,A+R,c);const T=d*M*(1-L*L)-.27,V=c.tone*(.879+.18*(1-L*L))*h;o.vertex(c.x+c.nx*T,c.y+c.ny*T,c.z+c.nz*T,v+R/40,w*p/103,V)}b&&o.connect(o.size-2*(y+1),y+1)}}}function Ho(n,e,o,r){const t={},c=new H,l=c.clone(),f=c.clone(),a=c.clone(),i=713;for(let u=0;u<i;u++){const p=k*((u+r())/i-.5);if(e&&ro(p)>1.29)continue;const m=r()>.946,s=(.055+.129*r())*(m?.61:1),h=m?r()*19:-r()*4.4,d=m?31+43*r():7.3+11*r(),v=(r()-.5)*(m?14:6.5),g=1.31+1.27*r(),x=Lt(n,e,p),y=m?12:6,b=r()*k,w=m?1.74+4.37*r():.41+.57*r();for(let M=-1;M<=y;M++){const S=M/y,A=h+S*d,F=v*S+.79*E(G*S)*E(S*4.7+b);x(A,F,t);const L=le(.36-t.lift,0)+w*E(G*S)-.22;if(f.set(t.nx,t.ny,t.nz),c.set(t.x,t.y,t.z).addScaledVector(f,L),M>=0){const R=s*(.074+.926*E(G*Ee(S,.8)));a.subVectors(c,l).cross(f).normalize().multiplyScalar(R);for(const T of[-1,1])o.vertex(c.x+a.x*T,c.y+a.y*T,c.z+a.z*T,p+.001*T,S,g*(.66+.34*S));M&&o.connect(o.size-4,2)}l.copy(c)}}}function jo(n,e,o,r){const t={};for(let c=0;c<18;c++){const l=c<11?0:1,f=1.122+l*.069+r()*.074,a=r(),i=r()*2.2-1.1,u=c===0||c===11?.62:.107+.193*a,p=.347+r()*.279-.105*l,m=1.04+r()*.8;for(let s=0;s<=22;s++){const h=s/22,d=(f+.086*E(G*h*1.81)+.051*h)*e,v=.257-p*h;n.sample(d,v,t);const g=-.51+le(0,.46-t.lift)+E(G*h)*(4.5+i)+3.96*h*h,x=u*(1-.96*h*h);for(const y of[-1,1]){const b=x*y*e;o.vertex(t.x+t.nx*g+b*D(d),t.y+t.ny*g,t.z+t.nz*g-b*E(d),a+.0017*y,h,m)}s&&o.connect(o.size-4,2,e>0)}}}function Xo(n,e){const{axis:o,front:r}=n,t=114,c=29,l={};for(let f=0;f<=c;f++){const a=f/c,i=8e-4+.653*a,u=1.07*Ee(1-a,2.16);for(let p=0;p<=t;p++){const m=k*(p/t-.5),s=m+u+.051*E(4*m+.36)*E(G*a),h=E(i)*E(s),d=E(i)*D(s),v=D(i),g=Math.atan2(h,r.z*d+o.z*v),x=Math.asin(r.y*d+o.y*v);n.sample(g,x,l);const y=l.flow-Math.round((l.flow-s)/k)*k,b=z(m,y,C(.018,.471,i)),w=.736*E(11*b+6*i)+.438*D(16*b+.7)+.256*E(25*b-i*6),M=ye((i-.086)/.343),S=4.37*M-.77+1.19*w*M*C(.006,.133,i),A=l.tone*(.73+.27*C(0,.123,i)+w*.213*M);e.vertex(l.x+S*l.nx,l.y+S*l.ny,l.z+S*l.nz,12*b/k,i*1.12,A)}f&&e.connect(e.size-2*(t+1),t+1,!0)}}function Wo(n,e){const o=J(e?46547:192384),r=new ce,t=new ce;if(qo(n,e,r,o),e&&Xo(n,r),Ho(n,e,t,o),!e)for(const c of[-1,1])jo(n,c,t,o);return{locks:r,edge:t}}function $o(n){const e=new ce,{pole:o,axis:r,front:t}=n,c=new H(1,0,0),l=c.clone();function f(u,p,m,s,h,d){l.copy(o).addScaledVector(c,u).addScaledVector(t,p).addScaledVector(r,m),e.vertex(l.x,l.y,l.z,s,h,d)}function a(u,p,m,s=!1){for(let h=0;h<=p;h++){for(let d=0;d<=u;d++)m(d/u,h/p);h&&e.connect(e.size-2*(u+1),u+1,s)}}a(62,12,(u,p)=>{const m=k*u,s=17.41+4.1*E(G*p)+.78*E(m*6+p);f(s*D(m),s*E(m),-10+p*23,u*2+.25*p,p,.74+.14*E(5*m))},!0);function i(u,p,m){const s=u*k,h=s+3.62*p-.15*D(4.31*p+s),d=(G-.002)*(p-.5),v=D(d),g=(2.04*E(5*s-.62*p)+1.24*D(9*s+1.89*p)+.64*E(16*s+p))*C(.01,.52,v),x=v*(36.4+g+m),y=5.12*v*D(s+p*3.62+.57),b=19.4+E(d)*(25.6+g*.72+m)+y-6.1*C(.806,.99,p);return[x*D(h)+.94*v,x*E(h),b]}a(120,42,(u,p)=>{const m=k*u,[s,h,d]=i(u,p,0),v=.84+.93*Ee(E(G*p),.79)+.32*E(5*m-.62*p)+.14*E(9*m);f(s,h,d,u*5+.016*E(k*u*7+p*2),p*1.55,v)},!0);for(let u=0;u<7;u++){const p=(u+.125)/7;a(6,36,(m,s)=>{const h=E(G*s),d=(m-.5)*2,v=p+.056*d+.038*E(p*k+s*6),g=-.73+Ee(h,.67)*(1-d*d)*(2.39+1.23*E(2*u)),[x,y,b]=i(v,.078+.87*s,g);f(x,y,b,.46*m,s*1.49,1.41+.36*h+.17*D(u))},!0)}return e}function Yo(){const n=J(7562813),e=new Float32Array(512);for(let t=0;t<e.length;t++)e[t]=n()-.5;const o=(t,c)=>{const l=t*c,f=Math.floor(l);return z(e[(f+c)%c],e[(f+c+1)%c],l-f)},r=Et(512,128,(t,c)=>{const l=k*c,f=t+.004*E(l+k*4*t)+.002*E(l*2+k*8*t),i=.777+.33*o(f,256)+.19*o(f,128)+.156*o(f,64)+.207*o(f,21)+.038*D(l*2+f*k*37)+.023*(n()-.5);return[i,i,i]},!0);return r.name="Combed fibres",r}function Zo(n,e){const o=new ce,r=244,t=G*.5-1e-4,c={};o.fade=[];let l;for(let f=0;f<=r;f++){const a=(f/r-.5)*k,i=nt(a,e),u=[i,i+.015,i+.032];for(let m=Math.floor((t-i-.046)/.029);m>=0;m--)u.push(t-m*.029);const p=o.size;for(const m of u)n.sample(a,m,c),o.vertex(c.x,c.y,c.z,c.flow/k*12,c.rho*1.12,c.tone),o.fade.push(c.fade);if(l){let m=0,s=0;for(;m+1<l.grid.length||s+1<u.length;){const h=(l.grid[m+1]??1/0)<(u[s+1]??1/0);o.tri.push(l.offset+m,p+s,h?l.offset+ ++m:p+ ++s)}}l={grid:u,offset:p}}return o.wrap=l.grid.length,o}function Ko(){const n=J(630125),e=Float32Array.from({length:512},()=>n()),o=Et(512,64,(r,t)=>{const c=512*r+2.1*E(t*4.5+r*k*2)+4.37*t,l=e[(512+Math.floor(c))%512],f=.28+.258*l+.017*E(r*k*11)+.027*E(r*k*5),a=.704+.15*l+.086*E(r*k*11),i=C(f-.23,f+.25,t)*(1-C(.71,1,t));return[a,a,a,i]});return o.wrapS=bt,o.name="Hairline feathering",o}function Jo(n,e){const t=new ce,c={};t.fade=[];for(let l=0;l<=9;l++){const f=l/9;for(let a=0;a<=320;a++){const i=k*(a/320-.5),u=(e?.113:.094)+.018*ye(i/.73),p=(f-.61)*u,m=i+p*E(i*2)*.57,s=nt(i,e)+p;n.sample(m,s,c);const h=le(.61-c.lift,.48);t.vertex(c.x+h*c.nx,c.y+h*c.ny,c.z+h*c.nz,12*a/320,f,1.47),t.fade.push(st(1,c.fade*1.06))}l&&t.connect((l-1)*321,321)}return t}function Qo(n){const{data:e,width:o,height:r}=n.image,t=new Uint8Array(e.length);for(let l=0;l<r;l++)for(let f=0;f<o;f++){const a=(l*o+f)*4,i=(s,h)=>e[4*((l+r+h)%r*o+(f+o+s)%o)]/255,u=(i(-1,0)-i(1,0))*.45,p=(i(0,-1)-i(0,1))*.13,m=1/Math.hypot(u,p,1);t[a]=128+127*u*m,t[a+1]=128+127*p*m,t[a+2]=128+127*m,t[a+3]=255}const c=n.clone();return c.source=new $t({data:t,width:o,height:r}),c.colorSpace=Yt,c.name="Fibre relief",c.needsUpdate=!0,c}function er(n,e,o,r){const t=[];let c,l,f;function a(u,p,m=!1){const s=u.mesh(p,m?o:e);if(m&&(s.renderOrder=2),u.wrap){const v=s.geometry.attributes.normal,g=new H,x=g.clone();for(let y=0;y<u.wrap;y++){const b=v.count-u.wrap+y;g.fromBufferAttribute(v,y).add(x.fromBufferAttribute(v,b)).normalize(),v.setXYZ(y,g.x,g.y,g.z),v.setXYZ(b,g.x,g.y,g.z)}}const h=s.geometry.attributes.color,d=new Float32Array(h.count);for(let v=0;v<d.length;v++)d[v]=h.getX(v);t.push({obj:s,edge:m,attr:h,tones:d,fade:u.fade}),n.add(s)}function i({skin:u,hairColor:p,mode:m}){if(!(!l?.equals(p)||!f?.equals(u)||c!==m))return;const h=p.toArray(),d=u.toArray();for(const{obj:v,edge:g,attr:x,tones:y,fade:b}of t){if(m==="clay")x.array.fill(1);else for(let w=0;w<x.count;w++){const M=b?b[w]:0;for(let S=0;S<3;S++)x.array[3*w+S]=st(1,z(h[S]*y[w],d[S]*(g?.67:.77),M))}x.needsUpdate=!0,v.visible=!g||m==="studio",v.material=m==="clay"?r:g?o:e}c=m,l=p.clone(),f=u.clone()}return{add:a,update:i,root:n}}function tr(n,e){const o=fo(n),r=Yo(),t=Qo(r),c=new Be({map:r,normalMap:t,vertexColors:!0,roughness:.669,ior:1.39,anisotropy:.39,anisotropyRotation:G*.5,sheen:1,sheenRoughness:.54});c.name="Combed hair";const l=new Me({color:new de(.367,.365,.378),roughness:.72});l.name="Hair sculpt";const f=Ko(),a=new Me({map:f,transparent:!0,depthWrite:!1,vertexColors:!0,roughness:.87});a.name="Fine hairline";const i={},u=new Se;u.name="Hair",e.add(u);let p;function m(s){const h=s==="crop",d=uo(o,h),v=new Se;v.name=h?"Swept crop":"Pinned bun";const g=er(v,c,a,l);g.add(Zo(d,h),"Hairline and crown"),g.add(Jo(d,h),"Hairline",!0);const x=Wo(d,h);return g.add(x.locks,"Swept locks"),g.add(x.edge,"Hairline wisps"),s==="bun"&&g.add($o(d),"Gathered chignon"),g}return{update(s){const{hair:h,hairColor:d}=s;p!==h&&(u.clear(),(h==="bun"||h==="crop")&&(i[h]||(i[h]=m(h)),u.add(i[h].root)),p=h),c.sheenColor.copy(d).multiplyScalar(.12),i[h]?.update(s)},dispose(){u.clear();for(const s of Object.values(i))s.root.traverse(h=>h.geometry?.dispose());r.dispose(),t.dispose(),c.dispose(),l.dispose(),a.dispose(),f.dispose()}}}function De(n){n.attributes.position.needsUpdate=!0;const{position:e}=n.attributes;n.attributes.normal||n.setAttribute("normal",new oe(new Float32Array(e.array.length),3).setUsage(tt));const o=n.attributes.normal;et(e.array,n.index.array,o.array),o.needsUpdate=!0,n.computeBoundingSphere(),n.boundingBox&&n.computeBoundingBox()}function _e(n,e,o,r){const t=new xt;return t.setIndex(new oe(e,1)),t.setAttribute("position",new oe(new Float32Array(n.length),3).setUsage(tt)),t.setAttribute("uv",new oe(o,2)),r&&t.setAttribute("color",new oe(r,3)),t}function gt(n,e,o){const r=n.geometry,t=n.position.clone(),c=o[e+"Base"],l=o[e],f=new Float32Array(c.length*2/3);for(let u=0,p=0;u<c.length;u+=3,p+=2)f[p]=.5+(c[u]-t.x)*1e3/K,f[p+1]=.5+(c[u+1]-t.y)*1e3/K;const a=_e(c,l,f);function i(){n.geometry=r,n.position.copy(t)}return{update(u){if(!u){i();return}n.geometry=a,n.position.set(0,0,0),a.attributes.position.array.set(u[e]),De(a)},dispose(){i(),a.dispose()}}}function Ft(n,e,o){const r=n.attributes.position.array;for(let t=0,c=0;t<e.length;t++){const l=e[t]*3;r[c++]=o[l],r[c++]=o[l+1],r[c++]=o[l+2]}De(n)}function or(n,e){const o=e.layout.teethAtlas;if(o?.vertex&&at()){const{vertex:u,faces:p,uv:m}=o,s=_e(new Float32Array(3*u.length),p,m),h=ho(),d=new we(s,h.mat);d.name="Teeth",d.receiveShadow=!0,n.add(d);let v;return{update(g,x){g&&(h.update(x?.creatorDental,g.anchor,x),v!==g.teeth&&Ft(s,u,g.teeth),v=g.teeth)},dispose(){d.removeFromParent(),s.dispose(),h.dispose()}}}const{toothUV:r,teeth:t,teethBase:c}=e.layout,l=new Float32Array(e.teeth.length);for(let u=0,p=0;u<r.length;u+=2,p+=3){const m=r[u],s=r[u+1],h=c[p+2],d=s>.801,v=.13+.75*C(.067,.115,h),g=s>.615?d?1-C(.925,.952,s):C(.701,.724,s):0,x=.44+.56*ye((m-.5)/.322),y=v*x,b=s>.615?[.29,.079,.064]:[.132,.031,.029],w=[.705,.643,.553];for(let M=0;M<3;M++)l[p+M]=y*(b[M]+g*(w[M]-b[M]))}const f=_e(e.teeth,t,r,l),a=new Be({vertexColors:!0,roughness:.92,specularIntensity:.023,side:ot});a.name="Enamel and gums";const i=new we(f,a);return i.name="Teeth",i.receiveShadow=!0,n.add(i),{update(u){u&&(f.attributes.position.array.set(u.teeth),De(f))},dispose(){i.removeFromParent(),f.dispose(),a.dispose()}}}function rr(n,{lashBase:e,strips:o},r){if(!e)return()=>{};const t=[],c=J(7573),l=[[],[],[],[]];for(const[f,{cursor:a,across:i,top:u}]of n.entries()){const p=e[3*o[a]]*(1-i)+e[3*o[a+1]]*i;l[2*u+ +(p>0)].push({x:p,offset:6*(r+1)*f})}for(const f of l){let a=-1/0,i;for(const u of f.sort((p,m)=>p.x-m.x))u.x>a&&(a=u.x+76e-5+.00112*c(),i={members:[],reach:.7+.48*c(),sway:.0016*(c()-.5)},t.push(i)),i.members.push({...u,follow:.72+.26*c()})}return(f,a)=>{if(a)for(const{members:i,reach:u,sway:p}of t)for(let m=0;m<3;m++){let s=0;for(const{offset:h}of i)s+=.5*(f[h+m]+f[h+m+3])/i.length;for(let h=1;h<=r;h++){const d=h/r,v=h*6+m;let g=0;for(const{offset:y}of i)g+=.5*(f[y+v]+f[y+v+3])/i.length;const x=s+(g-s)*u+(m===0?p*d:0);for(const{offset:y,follow:b}of i){const w=y+v,M=(x-.5*(f[w]+f[w+3]))*a*b*d;f[w]+=M,f[w+3]+=M}}}}}function sr(n,e){const o=n.getObjectByName("Lashes"),{strips:r,stripTop:t,stripCounts:c}=e.layout,l=J(218782),f=[],a=[],i=[],u=[],p=10;let m=0;for(let v=0;v<c.length;v++){const g=t[v],x=c[v],y=g?2+(l()<.32?1:0):1+(l()<.49?1:0);for(let b=0;b<y;b++){const w=(b+.11+l()*.78)/y,M=(l()-.5)*.32,S=(.67+.57*l())*(g?64e-6:32e-6),A=(.63+.59*l())*(g?.16:.61),F=.71+.32*l();f.push({cursor:m,steps:x,across:w,drift:M,radius:S,top:g,length:F,curl:l()});for(let L=0;L<=p;L++){const R=a.length/2,T=L/p;a.push(0,T,1,T);for(let V=0;V<6;V++)u.push(A);L&&i.push(R-2,R-1,R,R-1,R+1,R)}}m+=x*2}const s=_e(u,new Uint16Array(i),new Float32Array(a),new Float32Array(u)),h=rr(f,e.layout,p),d=new we(s,o.material);return d.name="Articulated lashes",d.receiveShadow=!0,o.parent.add(d),{update(v,g){const x=g?.creatorLashes;if(o.visible=!v,d.visible=!!v&&v.lashStyle!=="none"&&(v.lashStyle==="default"||x?.bEnableGrooms!==!1||!at()),!d.visible)return;x&&po(x,d.material.color),d.material.roughness=x?.Roughness??.77,Nt(d.material,g??{});const y=v.lashes,b=s.attributes.position.array,w=new H,M=w.clone(),S=w.clone(),A=w.clone();function F(R,T,V){R.fromArray(y,3*r[T]).lerp(A.fromArray(y,3*r[T+1]),V)}let L=0;for(const{cursor:R,steps:T,across:V,drift:Q,radius:Ve,top:j,length:ge,curl:Oe}of f){F(w,R,V),F(M,R+2*(T-1),V+Q),F(S,R+2*Math.floor(T/2),V+Q*.25),M.lerp(w,1-ge);const se=w.distanceTo(M);if(S.lerp(A.lerpVectors(w,M,.5),.37),A.copy(w),Uo(v.anchor,j,w),A.subVectors(w,A),M.add(A),S.add(A),j){const _=v.raw[w.x<0?v.layout.blinkRight:v.layout.blinkLeft],U=C(.32,1,_),P=U*.0032*C(.016,.028,Math.abs(w.x))*C(.049,.038,Math.abs(w.x));w.y+=21e-5*U,w.z+=P,S.z+=P,M.z+=P,S.y-=U*se*.12;const $=se*(.09+.16*Oe-.185*U);S.y+=$*.32,M.y+=$}const fe=(x?.[j?"UpperLength":"LowerLength"]??.5)-.5,ue=(x?.Fan??.5)-.5,ve=(x?.Curl??.5)-.5;M.lerp(w,-fe*1.32),S.lerp(w,-fe*.94),M.y+=(j?1:-1)*se*(ve*.92+fe*.56),M.x+=Math.sign(w.x)*se*ue*C(.018,.044,Math.abs(w.x)),S.z+=se*ve*.3;const Ge=Math.abs(v.anchor[(w.x<0?938:4009)*3]),ne=C(.0017,.005,Math.abs(w.x)-Ge);S.z=Math.max(S.z,w.z+45e-5*(1-ne)),S.lerp(w,1-ne),M.lerp(w,1-ne);const I=M.x-w.x,B=M.y-w.y,q=(x?.FibreWidth??.5)-.5,X=1+q*(q>0?j?2.2:5.4:1.36),W=Ve*X*ne/Math.max(1e-4,Math.hypot(I,B));for(let _=0;_<=p;_++){const U=_/p,P=1-U,$=P*P*w.x+2*P*U*S.x+U*U*M.x,Re=P*P*w.y+2*P*U*S.y+U*U*M.y,Ne=P*P*w.z+2*P*U*S.z+U*U*M.z,xe=W*(1-.96*U*U);for(let me=-1;me<=1;me+=2)b[L++]=$+me*xe*B,b[L++]=Re-me*xe*I,b[L++]=Ne}}h(b,x?.Clumping),De(s)},dispose(){d.removeFromParent(),s.dispose()}}}function nr(n){let e,o,r,t,c=!1;return{update(l,f){if(!(!l&&!o)){if(o||(o=[gt(n.getObjectByName("Right eye"),"eyeRight",l.layout),gt(n.getObjectByName("Left eye"),"eyeLeft",l.layout),or(n,l),sr(n,l)]),o.length===4&&l?.layout.lashAtlas?.vertex&&at()&&o.push(mo(n.getObjectByName("Brows and lashes"),l,Ft)),e!==l||r!==f?.creatorDental||t!==f?.creatorLashes||f?.creatorLashes||f?.creatorMaterials||c){c=!!f?.creatorMaterials;for(const a of o)a.update(l,f);e=l,r=f?.creatorDental,t=f?.creatorLashes}n.getObjectByName("Teeth").visible=!!l}},dispose(){if(o)for(const l of o)l.dispose()}}}function Rr(n,e){const o=new Se;o.name="Portrait";const r=so(n.anchor,o),t=eo(n.anchor),c=io(n.anchor,t),l=to(n,c),f=No(n,o),a=tr(n,o),i=bo(o),u=nr(o),p=Ro(n,o);function m(x){e&&e.set(x?.raw[x.layout.blinkLeft]??0,x?.raw[x.layout.blinkRight]??0)}let s;function h(x,y,b=0){r(y,x.anchor),m(x),f.update(s.frame,s.options,x,b),u.update(x,s.options),i.update(x,s.options),l.update(x,!1)}function d(x,y){const b=y.bodyEditing&&s?s.frame:N(.5+.5*y.frame),w=x.head??x.rest?.head;r(x.positions,w?.anchor),o.visible=y.mode!=="wire",m(w),s={frame:b,options:y,head:w},f.update(b,y,w,x.preview?.pupil??0),a.update(y),u.update(w,y),i.update(w,y);const M=co(y,b,w?.brows);p(w,M,x.preview?.scalp);const S=c.update(y,t.update(b,y.hair,M.density*(1-M.strength)),M);return l.update(w,S)}function v(){i.dispose(),u.dispose(),a.dispose();const x=new Set(f.materials);o.traverse(y=>{y.geometry?.dispose(),y.material&&x.add(y.material)});for(const y of x)y.map?.dispose(),y.dispose();o.removeFromParent(),o.clear()}function g(x){if(!(!s||!qt(x))){for(const y of Qt)s.options[y]=x[y];f.update(s.frame,s.options,s.head)}}return{group:o,tint:l.tint,update:d,moveEyes:h,previewEyes:g,dispose:v}}export{Er as a,dt as b,Mo as c,Rr as d,Ar as e,Sr as h,Mr as p};
