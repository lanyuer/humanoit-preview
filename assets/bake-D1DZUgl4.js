import{ap as U}from"./fabric-BByhTvRw.js";import{B as L,a as k,e as I,x as _,D,M as W,a$ as E,C as V,W as j,U as q,aJ as J,b as $,bk as H,ax as K,dh as Q}from"./three.core-CqgTY5tQ.js";function M(o,a){const c=o.itemSize,s=new o.array.constructor(a.length*c);for(let n=0,t=0;n<a.length;n++){const l=a[n]*c;for(let u=0;u<c;u++)s[t++]=o.array[l+u]}return new k(s,c,o.normalized)}function ee(o){const{body:a,geometry:c}=o,s=new L,n=a.baseIndex;s.setIndex(new k(a.indices.slice(),1)),s.setAttribute("position",M(c.attributes.position,n)),s.setAttribute("normal",M(o.exportNormals(),n));const t=Float32Array.from(a.uv);if(a.engine==="epic")for(let l=0;l<t.length;l+=2)t[l]*=.5;return s.setAttribute("uv",new k(t,2)),s}function X(o,a,c,s){const n=a*c,t=new Uint32Array(o[0].buffer),l=o.map(e=>new Uint32Array(e.buffer)),u=new Int32Array(n);let m=0,f=0;for(let e=0;e<n;e++)t[e]&&(e>=a&&!t[e-a]||e<n-a&&!t[e+a]||e%a!==0&&!t[e-1]||e%a<a-1&&!t[e+1])&&(u[f++]=e);function d(e,i){if(!t[i]){for(const r of l)r[i]=r[e];u[f++]=i}}for(let e=0;e<s&&m<f;e++){const i=f;for(;m<i;){const r=u[m++];r>=a&&d(r,r-a),r<n-a&&d(r,r+a),r%a&&d(r,r-1),r%a<a-1&&d(r,r+1)}}}function x(o,a,c,s,n=!1){const t=new J(o,a,c);return t.name=s,t.colorSpace=n?$:H,t.magFilter=K,t.minFilter=Q,t.generateMipmaps=!0,t.needsUpdate=!0,t}function te(o,a,c=2048,{tile:s=null}={}){const{figure:n,renderer:t}=o,{surface:l,body:u}=n,m=o.look.shade,f=u.engine==="epic"?2:1,d=s!==null,e=Math.min(c,Math.floor(t.capabilities.maxTextureSize/f)),i=d?e:e*f,r=a.clone();for(const[g,p]of Object.entries(l.attributes))r.setAttribute(g,M(p,u.baseIndex));const F={...l.uniforms,bakeOutput:{value:0},separateMaps:{value:d},bakeTile:{value:new I(d?f:1,s??0)},clayMode:{value:m==="clay"?1:0}},b=new _({uniforms:F,depthTest:!1,depthWrite:!1,side:D,vertexShader:l.attrs+`
      uniform vec2 bakeTile;
      varying vec3 surfaceP;
      varying vec3 surfaceN;
      void main(){
        `+l.assign+`
        surfaceP=position;
        surfaceN=normal;
        gl_Position=vec4(2.*vec2(uv.x*bakeTile.x-bakeTile.y,uv.y)-1.,0.,1.);
      }`,fragmentShader:`#include <common>
`+U+`
      varying vec3 surfaceP;
      varying vec3 surfaceN;
      uniform int bakeOutput;
      uniform bool separateMaps;
      void main(){
        // A combined atlas keeps its ordinary AO since it has no live lighting pass.
        SurfaceInfo s=surfaceAt(.82,0.);
        if(bakeOutput==0){
          gl_FragColor=sRGBTransferOETF(vec4(max(separateMaps?s.baseColor:s.albedo,vec3(0.)),1.));
        }else if(bakeOutput==1){
          float r=mix(s.skinRough,.77,s.cloth)-s.stocking*.117+s.micro*.16;
          gl_FragColor=vec4(1.,clamp(mix(r,.63,clayMode),.1,1.),s.paint.metal*(1.-s.cloth)*(1.-s.stocking)*(1.-clayMode),1.);
        }else if(bakeOutput==3){
          gl_FragColor=vec4(s.occlusion,s.cavity,max(s.cloth,s.stocking),1.);
        }else{
          // dFdx and dFdy now span the atlas U/V axes. Convert the physical
          // gradient to the orthonormal tangent space used by glTF viewers.
          vec3 dx=dFdx(surfaceP),dy=dFdy(surfaceP),n=normalize(surfaceN);
          vec3 t=normalize(dx-n*dot(dx,n));
          vec3 b=normalize(cross(n,t))*sign(dot(cross(n,t),dy));
          float skin=(1.-s.cloth)*(1.-s.stocking)*(1.-clayMode);
          float bump=.00042*s.seam+.000065*s.micro+.000105*skin*s.pores;
          vec3 slope=skin*s.relief.slope;
          float strain=lipSlopeGain(vForm,dx,dy);
          float u=dFdx(bump)*strain+dot(slope,dFdx(vForm));
          float v=dFdy(bump)*strain+dot(slope,dFdy(vForm));
          float x=u/max(dot(dx,t),.000001);
          float y=(v-dot(dy,t)*x)/max(dot(dy,b),.000001);
          vec3 result=normalize(vec3(clamp(-vec2(x,y),vec2(-1.4),vec2(1.4)),1.));
          result=blendSurfaceNormal(result,s.mapped.ts,s.mapped.clothDirection,s.mapped,skin,s.cloth*(1.-clayMode));
          gl_FragColor=vec4(result*.5+.5,1.);
        }
      }`}),C=new W(r,b),A=new E;C.frustumCulled=!1;const O=t.getRenderTarget(),w=t.getClearAlpha(),N=t.getClearColor(new V),h=new j(i,e,{depthBuffer:!1,stencilBuffer:!1}),v=[];try{t.setRenderTarget(h),t.setClearColor(0,0);for(let g=0;g<(d?4:3);g++){F.bakeOutput.value=g,b.uniformsNeedUpdate=!0,t.render(C,A);const p=new Uint8Array(i*e*4);t.readRenderTargetPixels(h,0,0,i,e,p);let T=0;for(let y=3;y<p.length;y+=256)p[y]&&T++;if(T<i*e/1600)throw Error("The graphics device could not bake the material atlas.");v.push(p)}}finally{t.setRenderTarget(O),t.setClearColor(N,w),r.dispose(),b.dispose(),h.dispose()}if(X(v,i,e,Math.ceil(e/185)),d)return{maps:v,w:i,h:e};const[R,z,B]=v,G=x(R,i,e,"Surface color",!0),S=x(z,i,e,"Surface roughness"),P=x(B,i,e,"Surface normal");return new q({map:G,normalMap:P,roughnessMap:S,metalnessMap:S,roughness:1,metalness:l.makeup?.enabled?1:0,name:"Character surface"})}export{te as b,ee as e};
