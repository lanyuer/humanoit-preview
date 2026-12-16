import{an as _,al as A,am as U,ao as R}from"./fabric-BByhTvRw.js";import{S as q}from"./three.module-BNBZbrhO.js";import{a as z,d as B,l as G,h as P}from"./head-properties-DufSDUEl.js";import k from"./tables-9rvbJaqB.js";import{B as I,a as b,j as E,an as S,D as y,M,C as x,e as j,V as F,aG as V,a3 as W,b as C,bk as O,W as H,y as N,x as J,a$ as $,aJ as T,U as K}from"./three.core-CqgTY5tQ.js";const Q=k["portrait/head-textures.json"],v=new Map;let f,D=!1;async function X(e){const[a,t]=Q[e].shape,o=await fetch(P(e+".png"));if(!o.ok)throw Error("Missing head texture · "+e);const r=await o.blob(),s=new Image;s.src=URL.createObjectURL(r);try{await s.decode()}finally{URL.revokeObjectURL(s.src)}if(s.width!==t||s.height!==a)throw Error("Unexpected texture dimensions · "+e);return s}async function se(){if(!(typeof Image>"u"))return f||(f=(async()=>{await Promise.all(["albedo","structure","surface","detail",...G.slice(1)].map(async e=>{v.set(e,await X(e))})),D=!0})().catch(e=>{throw f=void 0,e})),f}function p(e,a=!1){const t=new W(v.get(e));return t.name=e,t.colorSpace=a?C:O,t.anisotropy=4,t.needsUpdate=!0,t}function Y(e){const a=v.get(e),{width:t,height:o}=a,r=Object.assign(document.createElement("canvas"),{width:t,height:o}),s=r.getContext("2d");s.drawImage(a,0,0);const l=s.getImageData(0,0,t,o),n=l.data;for(let c=0;c<n.length;c+=4)n[c+3]=n[c],n[c]=n[c+1]=n[c+2]=255;s.putImageData(l,0,0);const i=new V(r);return i.anisotropy=8,i.name=e+" coverage",i}const ie=()=>D;function Z(e,a){e&&a.fromArray(R(e))}function le(e,a,t){const{faces:o,vertex:r,uv:s}=a.layout.lashAtlas,l=new I;l.setAttribute("position",new b(new Float32Array(r.length*3),3).setUsage(E)),l.setAttribute("uv",new b(s,2)),l.setIndex(new b(o,1));const n=new S({side:y,depthWrite:!1,transparent:!0,alphaTest:.015,specularIntensity:.04});n.name="Eyelash coverage";const i=new M(l,n);i.name="Eyelash cards",i.visible=!1,i.receiveShadow=!0,e.add(i);let c;return{update(m,h){const u=m?.lashStyle,g=h?.creatorLashes||z;i.visible=!!m&&!g.bEnableGrooms&&u!=="none"&&v.has(u),i.visible&&(c!==u&&(n.map?.dispose(),n.map=Y(u),n.needsUpdate=!0,c=u),n.roughness=g.Roughness,Z(g,n.color),_(n,h??{}),t(l,r,m.lashes))},dispose(){i.removeFromParent(),l.dispose(),n.map?.dispose(),n.dispose()}}}const L=`
uniform vec4 tintTeeth,finishTeeth;
uniform sampler2D dentalBase;
uniform sampler2D dentalStructure;
uniform sampler2D dentalSurface;
uniform vec3 enamelTint;
uniform float whiteness;
uniform float gumTone;
uniform vec3 gingivaTint;
uniform vec3 plaqueTint;
uniform float plaqueAmount;
vec3 dentalHue(vec3 c,float dh,float ds) {
  float hi=max(max(c.r,c.g),c.b),lo=min(min(c.r,c.g),c.b);
  float d=max(.000001,hi-lo),s=clamp((hi-lo)/max(.000001,hi)+ds,0.,1.);
  float h=(hi==c.r?(c.g-c.b)/d:hi==c.g?2.+(c.b-c.r)/d:4.+(c.r-c.g)/d)/6.;
  vec3 z=abs(fract(h+dh+vec3(0.,2./3.,1./3.))*6.-3.);
  return hi*mix(vec3(1.),clamp(z-1.,0.,1.),s);
}
// M_teeth_unified. Structure = mask 1 R,G,A. Surface = mask 2 R,G,B.
vec4 dentalColor(vec2 coords,out float spec){
  vec3 base=texture2D(dentalBase,coords).rgb;
  vec3 a=texture2D(dentalStructure,coords).rgb;
  vec3 b=texture2D(dentalSurface,coords).rgb;
  float occlusion=pow(b.r,1.5);
  float enamel=a.r,tongue=a.b;
  vec3 tooth=base*.75*enamelTint*mix(vec3(1.),vec3(.846875,.910196,1.),b.g);
  vec3 gum=.65*dentalHue(base,-.03,.03)*gingivaTint;
  // Change enamel and gingiva before mixing the tissue masks. Preserve
  // texture, occlusion and the user's separate color multipliers.
  float bright=max(0.,whiteness);
  tooth=mix(tooth,vec3(dot(tooth,vec3(.2126,.7152,.0722))),.86*bright);
  tooth*=mix(vec3(1.),vec3(.76,.59,.38),max(0.,-whiteness))*(1.+.78*bright);
  gum*=mix(vec3(1.),gumTone<0.?vec3(1.16,.43,.39):vec3(1.24,1.91,2.16),abs(gumTone));
  vec3 color=mix(mix(gum,tooth,enamel),base,tongue);
  float plaque=plaqueAmount<=0.?0.:enamel*smoothstep(1.-plaqueAmount,1.,a.g);
  color*=mix(vec3(1.),plaqueTint,plaque);
  color*=mix(vec3(1.),.72*vec3(1.,.805458,.65),b.b);
  float rough=mix(mix(.25,.17,enamel),.35,tongue)+.25*b.b;
  spec=2.*mix(mix(.35,.09,enamel),.35,tongue)*occlusion;
  if(tintTeeth.a>0.){
    if(tintTeeth.x>=0.)color=mix(color,tintTeeth.rgb*mix(vec3(1.),color,finishTeeth.w),tintTeeth.a);
    if(finishTeeth.x>=0.)rough=mix(rough,finishTeeth.x,tintTeeth.a);
    if(finishTeeth.z>=0.)spec=mix(spec,finishTeeth.z*2.*occlusion,tintTeeth.a);
  }
  return vec4(color*occlusion,rough);
}
`,ee=`
uniform mat4 modelViewMatrix;
uniform vec2 opening;
varying vec3 localMouth;
float oralLight(vec3 dir){
  vec3 l=normalize((vec4(dir,0.)*modelViewMatrix).xyz);
  float travel=max(0.,-localMouth.z)/max(.0001,l.z);
  vec2 hit=localMouth.xy+travel*l.xy;
  float boundary=length(hit/opening);
  return (1.-smoothstep(.55,1.45,boundary))*smoothstep(.03,.4,l.z);
}
`,w=new WeakMap;function ce(){const e=new S({side:y,roughness:1,metalness:0,normalMap:p("detail"),map:p("albedo",!0)});e.name="Enamel and gums";const a={...A("Teeth"),lipCentre:{value:new F},opening:{value:new j},dentalBase:{value:e.map},dentalStructure:{value:p("structure")},dentalSurface:{value:p("surface")},whiteness:{value:0},gumTone:{value:0},enamelTint:{value:new x},gingivaTint:{value:new x},plaqueTint:{value:new x},plaqueAmount:{value:0}};return w.set(e,a),e.onBeforeCompile=t=>{Object.assign(t.uniforms,a),t.vertexShader=`uniform vec3 lipCentre; varying vec3 localMouth;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
localMouth=position-lipCentre;`),t.fragmentShader=L+ee+t.fragmentShader.replace("#include <map_fragment>",`
        float dentistrySpec;
        vec4 enamelLayer=dentalColor(vMapUv,dentistrySpec);
        diffuseColor.rgb*=enamelLayer.rgb;
      `).replace("#include <roughnessmap_fragment>","float roughnessFactor=enamelLayer.a;").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
        vec3 seen=normalize(vViewPosition);
        float dim=smoothstep(0.,.05,dot(reflect(-seen,nonPerturbedNormal),seen));
        material.specularColor*=dentistrySpec*dim;
        material.specularF90*=dentistrySpec*dim;
      `).replace("#include <lights_fragment_begin>",q.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight ); directLight.color*=oralLight(directLight.direction);")).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        reflectedLight.indirectDiffuse*=mix(.18,.94,smoothstep(-.043,-.004,localMouth.z));
      `)},{mat:e,update(t=B,o,r={}){U(a,"Teeth",r);const s=12104*3,l=12071*3,n=6135*3,i=12074*3;a.lipCentre.value.set((o[n]+o[i])/2,(o[s+1]+o[l+1])/2,(o[s+2]+o[l+2])*.35+(o[n+2]+o[i+2])*.15),a.opening.value.set(Math.max(.004,Math.abs(o[n]-o[i])*.54),Math.max(.002,Math.abs(o[s+1]-o[l+1])*.5-.003)),a.whiteness.value=t.Whiteness??0,a.gumTone.value=t.GumTone??0,a.enamelTint.value.fromArray(t.TeethColor),a.gingivaTint.value.fromArray(t.GumColor),a.plaqueTint.value.fromArray(t.PlaqueColor),a.plaqueAmount.value=t.PlaqueAmount},dispose(){w.delete(e);for(const t of["dentalBase","dentalStructure","dentalSurface"])a[t].value.dispose();e.normalMap.dispose(),e.dispose()}}}function ue(e,a,t=2048){const o=w.get(a);if(!o)return;const r=Math.min(t||2048,2048,e.capabilities.maxTextureSize),s=e.getRenderTarget(),l=new H(r,r,{depthBuffer:!1,stencilBuffer:!1}),n=new N(2,2),i=new J({uniforms:o,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=vec4(position,1.);}",fragmentShader:L+`
      varying vec2 v;
      void main(){
        float spec;
        vec4 layer=dentalColor(v,spec);
        gl_FragColor=sRGBTransferOETF(layer);
      }`}),c=new Uint8Array(r*r*4),m=new Uint8Array(r*r*4);try{e.setRenderTarget(l),e.render(new M(n,i),new $),e.readRenderTargetPixels(l,0,0,r,r,c)}finally{e.setRenderTarget(s),l.dispose(),n.dispose(),i.dispose()}for(let d=0;d<c.length;d+=4)m[d]=m[d+3]=255,m[d+1]=c[d+3],c[d+3]=255;const h=new T(c,r,r),u=new T(m,r,r);h.name="Dental base color",h.colorSpace=C,u.name="Dental roughness",h.needsUpdate=u.needsUpdate=!0;const g=new K({name:a.name,map:h,normalMap:a.normalMap,roughnessMap:u,metalnessMap:u,side:y});return{mat:g,dispose(){h.dispose(),u.dispose(),g.dispose()}}}export{Z as a,ue as b,ce as d,ie as h,le as l,se as p};
