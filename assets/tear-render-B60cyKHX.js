import{a as _e}from"./three.module-BNBZbrhO.js";import{af as $e}from"./fabric-BByhTvRw.js";import{s as O,c as J}from"./mesh-DYbngqGe.js";import{V as K,w as R,C as Re,a as Xe,h as fe,f as B,aJ as de,a1 as ge,at as he,ax as pe,aE as Ze,D as Ae,U as Je,a3 as Qe,b as et,bk as tt,B as at,x as ot,R as it,e as nt,aI as rt,aM as st,aW as lt,aR as ct}from"./three.core-CqgTY5tQ.js";import{C as ft,e as dt,d as ue,n as gt,H as ht,f as Ue,M as we}from"./damage-record-BoouRpJ2.js";import Ve from"./tables-9rvbJaqB.js";import{r as pt}from"./close-light-HduKdDa9.js";const ut=$e+`
varying vec4 vFold;
varying vec3 vGrowth;
float foldWeight=0.;
void cuticleDirect(IncidentLight lamp,vec3 P,vec3 N,vec3 V,vec3 coat,
                   PhysicalMaterial M,inout ReflectedLight reflected){
  RE_Direct(lamp,P,N,V,coat,M,reflected);
  if(foldWeight<=0.)return;
  vec3 support=normalize(N-.53*vGrowth*dot(N,vGrowth));
  vec3 wrap=vec3(.30,.23,.25);
  vec3 diffuse=max(vec3(0.),dot(support,lamp.direction)+wrap)/((1.+wrap)*(1.+wrap));
  reflected.directDiffuse+=foldWeight*(diffuse-saturate(dot(N,lamp.direction)))
                          *lamp.color*RECIPROCAL_PI*M.diffuseColor;
}
#undef RE_Direct
#define RE_Direct cuticleDirect
`,vt=`
#ifdef LIVING_CUTICLE
  foldWeight=1.;
#else
  foldWeight=smoothstep(.025,.30,vFold.z);
  #ifdef USE_CLEARCOAT
    material.clearcoat*=1.-foldWeight;
    material.clearcoatRoughness=mix(material.clearcoatRoughness,min(.54+geometryRoughness,1.),foldWeight);
  #endif
  material.roughness=mix(material.roughness,min(.54+geometryRoughness,1.),foldWeight);
#endif
float foldSkin=smoothstep(0.,.41,vFold.z);
float grain=texture2D(foldGrain,mat2(.14,.05,-.05,.14)*vFold.xy).g;
float fleck=texture2D(foldGrain,mat2(.15,-.32,.32,.15)*vFold.xy).g;
float variation=clamp(9.*(grain+.68*fleck-1.68*.855),-1.,1.);
float lip=vFold.w+.155*variation;
float ridge=1.-smoothstep(.035,.47,abs(lip-.49));
float side=smoothstep(.67,3.85,abs(vFold.x));
float warmth=.29*side-.21*ridge+.15*variation+.075;
float cool=.19*ridge-.05*side;
vec3 tint=handBlood*warmth+handUndertone*cool+.20*variation+.061*ridge;
material.diffuseColor*=exp(foldSkin*(tint-vec3(.204,.234,.232)));
material.roughness=clamp(material.roughness+.11*foldSkin*variation,.0525,1.);
#ifdef LIVING_CUTICLE
  // Keep the groove seated and let the outer bank reveal the actual skin
  // beneath it. The exposed side remains opaque at grazing angles.
  float facing=smoothstep(.015,.51,dot(normal,normalize(vViewPosition)));
  float thin=smoothstep(.45,.94,vFold.z)*(.28+.72*smoothstep(.33,.88,lip));
  diffuseColor.a*=1.-.96*thin*facing;
#endif
`;function mt(e,t){t&&(e.uniforms.foldGrain={value:t});const o=t?`#define LIVING_CUTICLE
uniform sampler2D foldGrain;`:"#define foldGrain roughnessMap";e.vertexShader=`attribute vec2 nailFold;
    varying vec4 vFold;
    varying vec3 vGrowth;
  `+e.vertexShader.replace("void main() {",`void main() {
    vFold=vec4((uv-.5)*24.,nailFold);
    vGrowth=normalize(normalMatrix*vec3(0.,1.,0.));`);const a="#include <lights_physical_fragment>";e.fragmentShader=e.fragmentShader.replace("void main() {",o+`
`+ut+`
void main() {`).replace(a,a+`
`+vt)}const ze=new WeakMap,yt=`
varying vec4 vNailGap, vPalm;
uniform vec3 edgeDelta, palmColor;
uniform float nailClarity, nailBacking;
vec3 throughLight=vec3(0.);
void plateDirect(IncidentLight lamp,vec3 P,vec3 N,vec3 V,vec3 coat,
                 PhysicalMaterial M,inout ReflectedLight reflected){
  #ifdef USE_CLEARCOAT
    // The real emitter has finite area. Keep a delta light from burning
    // through a softer studio catchlight when viewed under magnification.
    M.clearcoatRoughness=max(.235,M.clearcoatRoughness);
  #endif
  RE_Direct_Physical(lamp,P,N,V,coat,M,reflected);
  throughLight+=lamp.color*(.25*RECIPROCAL_PI*pow2(1.-dot(N,lamp.direction)));
}
#undef RE_Direct
#define RE_Direct plateDirect

// Approximate the opposite palm as a diffuse sphere. Its apparent area
// and orientation change with the hands, independently of the camera.
float palmPhase(vec3 toNail,vec3 L){
  float c=clamp(dot(toNail,L),-1.,1.);
  return (2./3.)*RECIPROCAL_PI*(sqrt(max(0.,1.-c*c))+(PI-acos(c))*c);
}
vec3 palmLight(vec3 P,vec3 N,float air){
  if(vPalm.w<=0.)return vec3(0.);
  vec3 delta=P-vPalm.xyz;
  float coverage=pow2(vPalm.w)/(pow2(vPalm.w)+dot(delta,delta));
  if(coverage<.004)return vec3(0.);
  vec3 dir=delta*inversesqrt(max(dot(delta,delta),1e-9));
  vec3 power=vec3(0.);
  IncidentLight lamp;
  #if NUM_SPOT_LIGHTS>0
    for(int i=0;i<NUM_SPOT_LIGHTS;i++){
      getSpotLightInfo(spotLights[i],vPalm.xyz,lamp);
      power+=lamp.color*palmPhase(dir,lamp.direction);
    }
  #endif
  #if NUM_DIR_LIGHTS>0
    for(int i=0;i<NUM_DIR_LIGHTS;i++){
      getDirectionalLightInfo(directionalLights[i],lamp);
      power+=lamp.color*palmPhase(dir,lamp.direction);
    }
  #endif
  float r=sqrt(coverage),c=dot(dir,N);
  float facing=(max(0.,r-c)+nailBacking*mix(.72,.96,air)*max(0.,r+c))/(1.+r);
  return power*palmColor*(RECIPROCAL_PI*coverage*facing);
}
`,xt=`
float gap=vNailGap.x;
float air=mix(smoothstep(-.88,.88,gap),smoothstep(-3.2,3.2,gap),.31);
air=mix(air,vNailGap.y,.05);
diffuseColor.rgb+=edgeDelta*(air-vNailGap.y)*vNailGap.z;
`,_t=`
// The existing, longitudinal relief map also controls the fraction of
// light scattered back at the surface versus transmitted through the plate.
float grooves=clamp(roughnessFactor/max(roughness,.05)-.855,-.2,.2);
float path=1.+grooves*.85;
vec3 scatter=(1.-foldWeight)*palmLight(geometryPosition,geometryNormal,air)
            +air*nailClarity*.46*throughLight/path;
reflectedLight.directDiffuse+=material.diffuseColor*scatter;
reflectedLight.indirectDiffuse*=mix(1.,mix(.54,1.02,air),nailBacking*(1.-foldWeight));
reflectedLight.directDiffuse*=mix(1.,path,nailBacking*(.26+.74*air));
`,wt=`
float facing=saturate(dot(geometryNormal,geometryViewDir));
float pass=.48*nailClarity/path*smoothstep(1.,1.15,vNailGap.w)*(1.-pow(1.-facing,5.));
diffuseColor.a*=1.-pass;
outgoingLight/=1.-pass;
#ifndef TONE_MAPPING
  // Let each channel approach white independently. One hot colour
  // channel can otherwise carve a dark pin out of a white reflection.
  vec3 shoulder=max(vec3(0.),outgoingLight-.68);
  outgoingLight-=shoulder*shoulder/(.32+shoulder);
#endif
`;function pa(e,t,o){const a=p=>e.jointNames.indexOf(p+(t.side==="left"?"_r":"_l"))*3,i=a("hand"),s=a("middle_01"),n=a("index_01"),c=a("pinky_01"),h=new K,l=new K,r=new R(0,0,0,0),g={skinDisc:{value:r},palmColor:{value:new Re},edgeDelta:{value:new K},nailClarity:{value:0},nailBacking:{value:1}};function f(p,{origin:u,x:v,y,z:x}){if(!p||Math.min(i,s,n,c)<0||Math.max(i,s,n,c)+2>=p.length){r.w=0;return}const _=.7*h.fromArray(p,n).distanceTo(l.fromArray(p,c));h.fromArray(p,i).lerp(l.fromArray(p,s),.5).sub(u),r.set(h.dot(v),h.dot(y),h.dot(x),_)}function d(p,u,v,y,x,_,w){ze.set(p,g),g.palmColor.value.copy(u);const b=y.clone().lerp(x,_);g.edgeDelta.value.set(v.r-b.r,v.g-b.g,v.b-b.b),g.nailClarity.value=Math.min(1,(1-_)*w*Math.exp(1.1*(.45-o))),g.nailBacking.value=Math.min(1,2*(1-_));const k=g.nailClarity.value>0;p.transparent!==k&&(p.transparent=k,p.needsUpdate=!0)}function m(p){Object.assign(p.uniforms,g),p.vertexShader=p.vertexShader.replace("void main() {",`
      attribute vec4 nailGap;
      uniform vec4 skinDisc;
      varying vec4 vNailGap,vPalm;
      void main() {
        vNailGap=nailGap;
        vPalm=vec4((modelViewMatrix*vec4(skinDisc.xyz,1.)).xyz,skinDisc.w*length(modelViewMatrix[0].xyz));
    `);const u="#include <color_fragment>",v="#include <aomap_fragment>",y="#include <opaque_fragment>";p.fragmentShader=p.fragmentShader.replace("void main() {",yt+`
void main() {`).replace(u,u+`
`+xt).replace(v,_t+`
`+v).replace(y,wt+`
`+y),mt(p)}return{compile:m,set:d,update:f}}function ua(e,t){const o=e.getAttribute("nailGap");if(!o)return;e.deleteAttribute("nailGap"),e.deleteAttribute("nailFold");const a=ze.get(t);if(!a)return;const i=e.getAttribute("color"),s=a.edgeDelta.value,n=new Xe(new Float32Array(i.count*4),4),c=new Uint8Array(i.count);for(const l of e.groups)if(l.materialIndex===1)for(let r=l.start;r<l.start+l.count;r++)c[e.index.getX(r)]=1;const h=t.clone();h.transparent=!1;for(let l=0;l<i.count;l++){const r=o.getX(l),g=o.getY(l),f=.69*O(-.88,.88,r)+.31*O(-3.2,3.2,r),d=c[l]?0:.95*(f-g)*o.getZ(l),m=c[l]?0:.48*a.nailClarity.value*O(1,1.15,o.getW(l));n.setXYZW(l,J(i.getX(l)+s.x*d,0,1),J(i.getY(l)+s.y*d,0,1),J(i.getZ(l)+s.z*d,0,1),1-m),n.getW(l)<1&&(h.transparent=!0)}return e.setAttribute("color",n),h}const ie=Ve["Addons/stockings/contact.txt"],q=!!ie,j=new Uint8Array(896*128*4);if(ie){const e=atob(ie);for(let t=0,o=0;t<4;t++){let a=t;for(;a<j.length;){if(o+2>e.length)throw Error("Invalid stocking contact data.");a+=4*e.charCodeAt(o++);for(let i=e.charCodeAt(o++);i>0;i--)j[a]=e.charCodeAt(o++),a+=4}}}const bt=[[.502,.549],[.478,.609],[.506,.449],[.457,.567],[.443,.513],[.506,.44],[.521,.602]];let Ie;function Pe(e){Ie=e}function va(e,t){const o=Math.max(0,.24-(e-t));return Math.min(1,e+o*o/.96*Math.min(1,t*8))}function ma(e,t){if(!q)throw Error("This tear pattern needs the Stocking detail package. See Settings → Packages.");const{hole:o,stretch:a}=t;e.pattern=t;const[i,s]=bt[o],n=o>=5?1:-1;return e.uAxis=e.cross.clone().multiplyScalar(n/e.width),e.vAxis=e.tangent.clone().multiplyScalar(1/e.length),e.u=i-(t.dx??0)*n/e.width,e.v=s-(t.dy??0)/e.length,e.depth=e.region==="toe"?.014:e.region==="heel"?.022:.022+.021*O(.13,.35,e.center.y)+.018*O(.53,.78,e.center.y),e.runScale=a*(o>=5?1/.78:1),e}function E(e,t,o,a,i,s){if(t<=0||t>=1||o<=0||o>=1)return 0;const n=Math.max(0,Math.min(s-1.001,t*s-.5)),c=Math.max(0,Math.min(s-1.001,o*s-.5)),h=n|0,l=c|0,r=n-h,g=c-l,f=((e*s+l)*s+h)*4+a,d=f+s*4;return((1-g)*(i[f]*(1-r)+i[f+4]*r)+g*(i[d]*(1-r)+i[d+4]*r))/255}function ya(e,t,o,a,i,s=!1){const{center:n,normal:c,uAxis:h,vAxis:l,pattern:r}=t;if(o<0!=n.x<0)return!1;o-=n.x,a-=n.y,i-=n.z;const g=Math.abs(o*c.x+a*c.y+i*c.z);if(g>=t.depth)return!1;const f=o*h.x+a*h.y+i*h.z,d=o*l.x+a*l.y+i*l.z,m=t.u+f,p=t.v+d,u=t.kind==="run",v=u?.5+f*t.width/(t.length*.45):m,y=u?.67+d:.5+(p-.5)/t.runScale,x=!u&&m>0&&m<1&&p>0&&p<1;if(!x&&(v<=0||v>=1||y<=0||y>=1))return!1;const _=!s&&Ie,w=_||j,b=_?1024:128,k=1-O(.7,1,g/t.depth),M=x?E(r.hole,m,p,0,w,b)*k:0,S=.25*O(.45,.85,M)*(1-O(.85,.94,M)),T=x&&M<.94?E(r.hole,m,p,3,w,b)*k:0,F=(u?.25+.5*t.progress:1)*k;let U=E(r.run,v,y,1,w,b);if(_&&U>0&&r.stretch>1){const Ye=E(7,v,1-Math.abs(p-2*Math.floor(p*.5)-1),0,w,b);U*=1-.8*Ye*Math.min(1,.25+O(1,2,r.stretch))}const je=Math.min(1,1.64*E(r.run,v,y,2,w,b)*F);return e.cut=M,e.run=F*Math.min(.72,U)*(1-M),e.edge=1-(1-T)*(1-je),e.rim=S,!0}async function kt(e,t,o){const a=new Uint8Array(e.length/4),i=t*4;for(let s=0,n=0;s<e.length;s+=i*2){if(s%(i*128)===0&&o&&!await o())return null;for(let c=s;c<s+i;c+=8)for(let h=c;h<c+4;h++)a[n++]=e[h]+e[h+4]+e[h+i]+e[h+i+4]+2>>2}return a}const be={wool:[.058,.27,.19,.56],denim:[.033,.43,.24,.8],canvas:[.017,.54,.26,.93],flannel:[.023,.3,.17,.57],woven:[.022,.35,.2,.63],fleece:[.036,.31,.15,.45],jersey:[.024,.34,.19,.54],crepe:[.019,.32,.21,.38],leather:[.071,.31,.27,.35]};function St(e,t,o){const a=o?.regions[t];if(!a||a.material?.metalness>.2||e==="glasses")return;let i;if(e==="highTops"?["canvas","tongue","piping","whole"].includes(t)?i="canvas":t==="laces"&&(i="woven"):a.fabric==="leather"?["rubber","thread"].includes(t)||(i="leather"):e==="checkShirt"?i="flannel":e==="slipDress"&&a.fabric==="jersey"?i="crepe":e==="hoodie"&&a.fabric==="jersey"&&t!=="cord"?i="fleece":Object.hasOwn(be,a.fabric)&&(i=a.fabric),i)return{name:i,fabric:a.fabric,params:be[i]}}const Ct=new Set(Ve.textiles);function De(e){return Ct.has("Addons/textiles/"+e+".png")?"/textiles/"+e+".png":null}const P=64,D=32,W=2e-4,ne=new WeakMap,Mt=`
uniform vec4 g_pullEdges[${P}],g_pullRect,g_pullViewport;
uniform int g_pullCount;
uniform float g_pullFade;
float stockingEdge(float face,float gap){
  if(g_pullCount==0||g_pullFade<=0.)return 0.;
  vec2 p=(gl_FragCoord.xy-g_pullViewport.xy)/max(1.,g_pullViewport.w);
  float width=max(.0001,g_pearlPullEdgeWidth);
  if(any(lessThan(p,g_pullRect.xy-width))||any(greaterThan(p,g_pullRect.zw+width)))return 0.;
  float nearest=width*width;
  for(int i=0;i<${P};i++){
    if(i>=g_pullCount)break;
    vec4 ends=g_pullEdges[i];
    vec2 d=ends.zw-ends.xy,v=p-ends.xy;
    v-=d*clamp(dot(v,d)/max(dot(d,d),1.e-10),0.,1.);
    nearest=min(nearest,dot(v,v));
  }
  return (1.-smoothstep(0.,width,sqrt(nearest)))*g_pullFade;
}
`;function Tt(e,t){const{restFaces:o,baseVertex:a,count:i}=e,s=[],n=[],c=[],h=new Map,l=new Map;function r(f){let d=h.get(f);return d||(d={k:f*3,x:0,y:0,z:0,degree:0,first:null,second:null},h.set(f,d),s.push(d)),d}function g(f,d,m){if(f===d||!(t[f]||t[d]))return;if(f>d){const v=f;f=d,d=v}const p=f*i+d,u=l.get(p);if(u)u.other=m;else{const v={a:r(f),b:r(d),face:m,other:null};l.set(p,v),n.push(v)}}for(let f=0;f<o.length;f+=3){const d=a[o[f]],m=a[o[f+1]],p=a[o[f+2]];if(!(t[d]||t[m]||t[p]))continue;const u={k:f,a:r(d),b:r(m),c:r(p),inv:0,front:!1,removed:!1,x0:0,y0:0,x1:0,y1:0};c.push(u),g(d,m,u),g(m,p,u),g(p,d,u)}return{vertices:s,edges:n,faces:c}}const I=e=>Math.max(0,Math.min(D-1,Math.floor(e)));function Lt(e,t,o){const{vertices:a,faces:i}=e.patch,{grid:s}=e,n=t.attrs.position,c=t.geometry.index.array,h=e.modelView.elements,l=e.clip.elements;for(const u of a){const v=u.k,y=n[v],x=n[v+1],_=n[v+2],w=l[3]*y+l[7]*x+l[11]*_+l[15];u.x=.5+.5*(l[0]*y+l[4]*x+l[8]*_+l[12])/w,u.y=.5+.5*(l[1]*y+l[5]*x+l[9]*_+l[13])/w,u.z=-(h[2]*y+h[6]*x+h[10]*_+h[14])}for(const u of s)u.length=0;let r=1/0,g=1/0,f=-1/0,d=-1/0;for(const u of i){const{a:v,b:y,c:x,k:_}=u;u.removed=c[_]===c[_+1]||c[_]===c[_+2]||c[_+1]===c[_+2];const w=(y.x-v.x)*(x.y-v.y)-(y.y-v.y)*(x.x-v.x);u.front=w>=0,u.inv=0,!(u.removed||Math.min(v.z,y.z,x.z)<=o.near||Math.abs(w)<1e-12)&&(u.inv=1/w,u.x0=Math.min(v.x,y.x,x.x)-W,u.x1=Math.max(v.x,y.x,x.x)+W,u.y0=Math.min(v.y,y.y,x.y)-W,u.y1=Math.max(v.y,y.y,x.y)+W,r=Math.min(r,u.x0),f=Math.max(f,u.x1),g=Math.min(g,u.y0),d=Math.max(d,u.y1))}if(r===1/0)return!1;const m=D/Math.max(1e-6,f-r),p=D/Math.max(1e-6,d-g);e.minX=r,e.minY=g,e.sx=m,e.sy=p;for(const u of i)if(u.inv){const v=I((u.x0-r)*m),y=I((u.x1-r)*m),x=I((u.y0-g)*p),_=I((u.y1-g)*p);for(let w=x;w<=_;w++)for(let b=v;b<=y;b++)s[w*D+b].push(u)}return!0}function Ft(e,t,o,a){const i=(t.z+o.z)*.5,s=a?.5:o.z/(t.z+o.z),n=o.x-t.x,c=o.y-t.y,h=t.x+n*s,l=t.y+c*s,r=Math.sqrt(n*n+c*c);if(r<1e-10)return!0;const g=-c*1e-4/r,f=n*1e-4/r;let d=!1,m=!1;const p=I((h-e.minX)*e.sx),u=I((l-e.minY)*e.sy);for(const v of e.grid[u*D+p]){if(h<v.x0||h>v.x1||l<v.y0||l>v.y1)continue;const{a:y,b:x,c:_,inv:w}=v,b=((h-y.x)*(_.y-y.y)-(l-y.y)*(_.x-y.x))*w,k=((x.x-y.x)*(l-y.y)-(x.y-y.y)*(h-y.x))*w,M=1-b-k,S=(g*(_.y-y.y)-f*(_.x-y.x))*w,T=((x.x-y.x)*f-(x.y-y.y)*g)*w;if(d||=M-S-T>=0&&b+S>=0&&k+T>=0,m||=M+S+T>=0&&b-S>=0&&k-T>=0,d&&m)return!0;if(M<0||b<0||k<0)continue;if((a?M*y.z+b*x.z+k*_.z:1/(M/y.z+b/x.z+k/_.z))<i-.001)return!0}return!1}function ke(e,t){e.degree++===0?e.first=t:e.second=t}function Ot(e,t,o){const a=e.x-t.x,i=e.y-t.y,s=o.x-t.x,n=o.y-t.y,c=fe.clamp((s*a+n*i)/Math.max(1e-12,s*s+n*n),0,1);return(a-c*s)**2+(i-c*n)**2}function Rt(e,t,o){for(let a=0;a<16;a++){for(const n of e)n.degree=0;for(const n of t)ke(n.a,n),ke(n.b,n);let i=!1;for(const n of e){if(n.degree!==2)continue;const c=n.first,h=n.second;if(!c.a||!h.a||c.a!==n&&c.b!==n||h.a!==n&&h.b!==n)continue;const l=c.a===n?c.b:c.a,r=h.a===n?h.b:h.a;l===r||Ot(n,l,r)>o*o||(c.a=l,c.b=r,h.a=null,i=!0)}if(!i)break;let s=0;for(const n of t)n.a&&(t[s++]=n);t.length=s}}const Se=e=>(e.a.x-e.b.x)**2+(e.a.y-e.b.y)**2;function At(e,t,o){const{vertices:a,edges:i}=e.patch,{segments:s,packed:n,rect:c,viewport:h}=e;if(s.length=0,c.set(0,0,0,0),!Lt(e,t,o))return;for(const{a:f,b:d,face:m,other:p}of i){const u=m.removed?!1:m.front,v=p&&!p.removed?p.front:!1;u!==v&&(Math.min(f.z,d.z)<=o.near||Ft(e,f,d,o.isOrthographicCamera)||s.push({a:f,b:d}))}if(!s.length)return;const l=h.z/Math.max(1,h.w);for(const f of a)f.x*=l;let r=7e-4;do Rt(a,s,r),r*=2;while(s.length>P&&r<.025);s.length>P&&(s.sort((f,d)=>Se(d)-Se(f)),s.length=P),c.set(1/0,1/0,-1/0,-1/0);let g=0;for(const{a:f,b:d}of s)n[g++]=f.x,n[g++]=f.y,n[g++]=d.x,n[g++]=d.y,c.x=Math.min(c.x,f.x,d.x),c.y=Math.min(c.y,f.y,d.y),c.z=Math.max(c.z,f.x,d.x),c.w=Math.max(c.w,f.y,d.y)}function Ut(e,t,o,a){const{shell:i,viewport:s,projection:n,modelView:c}=t,h=t.view.multiplyMatrices(a.matrixWorldInverse,e.matrixWorld);if(o.getCurrentViewport(t.current),!(t.camera===a&&s.equals(t.current)&&c.equals(h)&&n.equals(a.projectionMatrix)&&!t.dirty)){t.dirty=!1,t.camera=a,s.copy(t.current),c.copy(h),n.copy(a.projectionMatrix),t.clip.multiplyMatrices(n,c),At(t,i,a);for(const l of t.slots)l.g_pullViewport.value.copy(s),l.g_pullRect.value.copy(t.rect),l.g_pullCount.value=t.segments.length,l.g_pullFade.value=t.fade,t.segments.length&&l.g_pullEdges.value.set(t.packed)}}function Vt(e,t,o){const a={shell:t,before:e.onBeforeRender,slots:e.material.map(o),grid:Array.from({length:D**2},()=>[]),segments:[],packed:new Float32Array(4*P),current:new R,viewport:new R,rect:new R,view:new B,modelView:new B,projection:new B,clip:new B,active:new Uint8Array(t.count),next:new Uint8Array(t.count)};return e.onBeforeRender=function(i,s,n,c,h,l){a.before.call(this,i,s,n,c,h,l),Ut(this,a,i,n)},ne.set(e,a),a}function xa(e,t,o,a){let i=ne.get(e),s=0;for(const r of o)s=Math.max(s,r.lift);if(s<2e-4){if(i){for(const r of i.slots)r.g_pullCount.value=r.g_pullFade.value=0;e.onBeforeRender=i.before,ne.delete(e)}return}i??=Vt(e,t,a);const{next:n,active:c}=i;n.fill(0);let h=!1;for(const r of o){if(r.lift<2e-4)continue;if(!r.grip){h=!0;continue}const{ids:g,weights:f}=r.grip;for(const d of g)f[d]>.002&&(n[d]=1)}if(h){const{lift:r}=t.attrs;for(let g=0;g<n.length;g++)r[g]>.002*s&&(n[g]=1)}let l=!i.patch;for(let r=0;!l&&r<n.length;r++)l=n[r]!==c[r];l&&(i.patch=Tt(t,n),c.set(n)),i.fade=fe.smoothstep(s,0,.015),i.dirty=!0}const zt=`
#ifdef CLOTH_TEAR
uniform highp sampler2D g_tearTable;
uniform highp sampler2DArray g_tearAtlas;
uniform vec2 g_tearRange;

bool inTearMask(vec2 uv){
  return all(greaterThan(uv,vec2(0.)))&&all(lessThan(uv,vec2(1.)));
}
vec4 tearMask(float layer,vec2 uv,mat2 footprint){
  if(!inTearMask(uv))return vec4(0.);
  return textureGrad(g_tearAtlas,vec3(uv,layer),footprint[0],footprint[1]);
}

// A loose column spreads from the grip, losing a few courses at a time.
// Only the envelope moves during a pull. The stitches stay in place.
float looseColumn(vec2 p,vec2 pixel,float progress){
  float reach=max(-p.y/.76,p.y/.24);
  if(abs(p.x)>.06||reach>=progress)return 0.;
  float strength=smoothstep(0.,.11,progress-reach)*smoothstep(.33,.835,sqrt(progress));
  float drift=.005*sin(23.*p.y)+.002*sin(71.*p.y);
  float x=p.x-drift;
  float line=1.-smoothstep(.002,.019+.5*pixel.x,abs(x));
  line*=min(1.,.021/max(pixel.x,.0001));

  float row=77.*p.y+.13*sin(49.*x);
  vec2 noise=fract((floor(row)+13.5)*vec2(.75487767,.56984029));
  float width=.023+.025*noise.x;
  float broken=1.-smoothstep(.45*width,width,abs(x+.013*(noise.y-.5)));
  float strand=1.-smoothstep(.05,.22,abs(fract(row)-.5));
  float loss=broken*strand*smoothstep(.25,.9,noise.y);
  float resolved=1.-smoothstep(.18,.85,77.*pixel.y);
  return strength*(.114*line+.32*loss*resolved);
}

// Channels are opening, thinning, rim height and edge shadow.
vec4 stockingDamage(vec3 rest){
  mat2x3 pixel=mat2x3(dFdx(rest),dFdy(rest));
  if(vTearSupport.y<=0.)return vec4(0.);
  vec4 damage=vec4(0.);
  float runnerUp=0.;
  for(int i=int(g_tearRange.x);i<int(g_tearRange.y);i++){
    vec4 origin=texelFetch(g_tearTable,ivec2(0,i),0);
    if(origin.x*vTearSupport.z<0.)continue;
    vec4 across=texelFetch(g_tearTable,ivec2(1,i),0);
    vec4 along=texelFetch(g_tearTable,ivec2(2,i),0);
    vec3 local=rest-origin.xyz;
    vec3 axis=normalize(cross(across.xyz,along.xyz));
    float depth=abs(dot(axis,local))/origin.w;
    if(depth>=1.)continue;

    float fade=1.-smoothstep(.7,1.,depth);
    mat3x2 frame=transpose(mat2x3(across.xyz,along.xyz));
    vec2 offset=frame*local;
    mat2 footprint=frame*pixel;
    vec4 mark=texelFetch(g_tearTable,ivec2(3,i),0);
    vec2 uv=offset+vec2(across.w,along.w);
    vec2 trailUV;
    mat2 trailPixel;
    vec4 hole=vec4(0.);
    if(mark.w<1.){
      // A partial run has no cutout. Its width tracks the length of
      // the run, independent of the opening that may eventually form.
      float aspect=length(along.xyz)/length(across.xyz);
      if(mark.w<0.){
        vec2 scale=vec2(aspect,1.);
        vec2 span=abs(footprint[0])+abs(footprint[1]);
        damage.y=max(damage.y,fade*looseColumn(offset*scale,span*scale,-mark.w));
        continue;
      }
      trailUV=vec2(.5,.67)+offset*vec2(aspect/.45,1.);
      trailPixel=mat2(aspect/.45,0.,0.,1.)*footprint;
      fade*=.25+.5*mark.w;
    }else{
      hole=fade*tearMask(mark.x,uv,footprint);
      trailUV=vec2(uv.x,.5+(uv.y-.5)/mark.z);
      // Keep the original stitch footprint even as courses separate.
      trailPixel=footprint;
    }

    vec2 trail=tearMask(mark.y,trailUV,trailPixel).gb;
    float stretch=mark.z*(mark.x>=5.?.78:1.);
    if(trail.x>0.&&stretch>1.&&textureSize(g_tearAtlas,0).z>7){
      // Mirror only the detail coordinate. Derive its footprint from
      // the unfolded row so a turn never collapses the mip level.
      float row=1.-abs(mod(uv.y,2.)-1.);
      mat2 detailPixel=mat2(vec2(trailPixel[0].x,footprint[0].y),
                            vec2(trailPixel[1].x,footprint[1].y));
      float detail=tearMask(7.,vec2(trailUV.x,row),detailPixel).r;
      trail.x*=1.-.8*detail*min(1.,.25+smoothstep(1.,2.,stretch));
    }
    float thin=fade*min(.72,trail.x)*(1.-hole.r);
    float thread=min(1.,1.64*fade*trail.y);
    float edge=mix(hole.a,1.,thread);
    float rim=.25*smoothstep(.45,.85,hole.r)*(1.-smoothstep(.85,.94,hole.r));
    // Fine bridges in the widest opening rise wherever several nearby
    // stitches are missing. Sample an eight-texel neighborhood.
    if(mark.x==6.&&mark.w>=1.&&hole.r<.94&&inTearMask(uv)){
      float gaps=textureLod(g_tearAtlas,vec3(uv,6.),textureSize(g_tearAtlas,0).x==512?2.:3.).r;
      rim=max(rim,.48*fade*smoothstep(.10,.64,gaps));
    }
    runnerUp=max(runnerUp,min(damage.x,hole.r));
    damage=max(damage,vec4(hole.r,thin,rim,edge));
  }
  // Union only the two deepest openings, even when more than two masks
  // overlap. Additional runs cannot enlarge the cut by repeated blending.
  float join=max(0.,.24-damage.x+runnerUp);
  damage.x=min(1.,damage.x+join*join*min(1.,8.*runnerUp)/.96);
  return damage;
}

vec2 tearSlope(vec2 uv,float height){
  mat2 basis=mat2(dFdx(uv),dFdy(uv));
  vec2 delta=vec2(dFdx(height),dFdy(height));
  if(height==0.||abs(determinant(basis))<=1.e-10)return vec2(0.);
  vec2 gradient=.00035*delta*inverse(basis);
  return gradient*inversesqrt(1.+dot(gradient,gradient)/.09);
}
#endif
`,It=`
#ifdef CLOTH_TEAR
  if(g_tearRange.x<g_tearRange.y){
    float side=vTearSupport.z;
    vec3 rest=.001*vec3(vAnkleRest.x+130.*side,vAnkleRest.y*side,vAnkleRest.z-4.);
    vec4 wearMask=stockingDamage(rest);
    slope-=tearSlope(clothUV,.8*wearMask.z-.12*wearMask.y);
    if(wearMask.x>.94&&g_diagnostic==0)discard;
    float shadow=wearMask.w*(1.-smoothstep(.003,.020,liftM));
    float cover=mix(diffuseColor.a*(1.-wearMask.y),1.,.65*max(shadow,wearMask.z));
    float tone=(1.-.94*wearMask.z)*(1.-shadow);
    diffuseColor.a=cover*(1.-wearMask.x);
    diffuseColor.rgb*=tone;
    clothSheen*=tone;
    clothPearl*=tone;
  }
#endif
`,ve=[{x:2,other:8,from:47,to:177,slack:.036},{x:-25,other:19,from:370,to:610,slack:.005},{x:-32,other:33,from:666,to:862,slack:.003},{x:30,other:21,from:-209,to:-94,slack:.009}],Y={limit:.29681249,power:.72},$={limit:.087566666,power:1.26},H={wale:[.002,.092],extension:[.035,.22],lift:[.001,.014]};function Q(e,t){const o=Math.max(0,Math.min(1,(t[1]-e)/(t[1]-t[0])));return o*o*(3-2*o)}function _a(e,t,o,a,i,s,n,c,h){e.x=e.y=0;const l=t.wrinkleMap;if(!l)return;const r=Math.abs(a),g=r<65&&i>94,f=g?3:r<270?0:r<630?1:2,d=ve[f],m=g?-i:r;if(m<=d.from||m>=d.to)return;const p=Q(c,H.wale)*Q(n,H.extension)*Q(h,H.lift);if(!p)return;const v=(t.baseWrinkleMap?0:d.slack)+Math.max(s,-.5*c),y=Math.min(1,v/Y.limit)**Y.power,x=Math.min(1,n/$.limit)**$.power,_=Math.min(1,Math.max(1.5*y,x))*t.tensionNormalBoost,w=p*t.wrinkleStrength*y*(1+_)/254,b=o-Math.sign(a)*d.x,k=(g?r:i)-d.other,M=Math.atan2(b,k)/(2*Math.PI),S=f*2+(a<0?0:1),T=l.offset(.5+M,(S+(m-d.from)/(d.to-d.from))/8);e.x=(l.data[T]-128)*w,e.y=(l.data[T+1]-128)*w}const Pt=ve.map(e=>`vec4(${e.x}.,${e.other}.,${e.from}.,${e.to-e.from}.)`),Dt=`
#ifdef CLOTH_STOCKING_FOLDS
const vec4 foldCharts[4]=vec4[4](${Pt.join(",")});
const vec4 foldSlack=vec4(${ve.map(e=>e.slack).join(",")});

vec2 stockingFolds(float shortening,float elongation,float liftM){
  if(!g_wrinkleMapSet)return vec2(0.);
  float h=abs(vAnkleRest.y);
  bool toe=h<65.&&vAnkleRest.z>94.;
  int zone=toe?3:h<270.?0:h<630.?1:2;
  // Static chart selection keeps neighboring fragments on the same
  // mip at the ankle seam on Metal-backed WebGL.
  vec4 band=toe?foldCharts[3]:h<270.?foldCharts[0]:h<630.?foldCharts[1]:foldCharts[2];
  float side=step(0.,vAnkleRest.y);
  float t=((toe?-vAnkleRest.z:h)-band.z)/band.w;
  vec2 radial=vec2(vAnkleRest.x,toe?h:vAnkleRest.z)-band.xy*vec2(sign(vAnkleRest.y),1.);
  float angle=dot(radial,radial)>0.?atan(radial.x,radial.y):0.;
  vec2 uv=vec2(.5+angle/6.28318530718,(2.*float(zone)+side+clamp(t,0.,1.))/8.);
  // A quad straddling the back seam takes the short arc around the axis.
  // Capture gradients before rejecting individual fragments.
  vec2 dx=dFdx(uv),dy=dFdy(uv);
  dx.x-=round(dx.x);
  dy.x-=round(dy.x);
  if(t<=0.||t>=1.)return vec2(0.);

  float cover=(1.-smoothstep(${H.wale.join(",")},vWaleStrain))
             *(1.-smoothstep(${H.extension.join(",")},elongation))
             *(1.-smoothstep(${H.lift.join(",")},liftM));
  if(cover==0.)return vec2(0.);
  float slack=g_baseWrinkleMapSet?0.:foldSlack[zone];
  vec2 strain=vec2(slack+max(shortening,-.5*vWaleStrain),elongation);
  vec2 load=clamp(strain/vec2(${Y.limit},${$.limit}),0.,1.);
  vec2 response=pow(load,vec2(${Y.power},${$.power}));
  float boost=min(1.,max(1.5*response.x,response.y))*g_tensionNormalBoost;
  vec2 yarn=textureGrad(g_wrinkleMap,uv,dx,dy).rg*255.-128.;
  return yarn*(cover*g_wrinkleStrength*response.x*(1.+boost)/(2.*127.));
}
#endif
`;function Ht(){let a=261188;const i=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296-.5,s=new Float32Array(512*512),n=new Uint8ClampedArray(4*512*512),c=(f,d)=>(d+512)%512*512+(f+512)%512,h=new Float32Array(512*512);for(let f=8;f<=512;f*=2){const d=Float32Array.from({length:f*f},i);for(let m=0;m<512;m++)for(let p=0;p<512;p++){const u=p*f/512,v=m*f/512,y=Math.floor(u),x=Math.floor(v),_=u-y,w=v-x,b=(y+1)%f,k=(x+1)%f;h[m*512+p]+=(1-w)*((1-_)*d[x*f+y]+_*d[x*f+b])+w*((1-_)*d[k*f+y]+_*d[k*f+b])}}const l=Float32Array.from({length:64},i),r=Float32Array.from({length:64},i);for(let f=0;f<512;f++)for(let d=0;d<512;d++){const m=c(d,f),p=Math.floor(d/8),u=Math.floor(f/8),v=(d+.5)/8-p-.5,y=(f+.5)/8-u-.5,x=(p-u+64)%4<2,_=x?v:y,w=x?y:v,b=x?l[p]:r[u],k=Math.sin(16*_+6.283*w+b*5),M=Math.sqrt(Math.max(0,1-4*_*_)),S=Math.sin((p-u+v-y+.5)*Math.PI*.5),T=.61*M+.39*Math.abs(S);s[m]=T+.045*k+.13*i(),n[4*m+2]=127+203*(T-.73)+24*k+48*b+62*i()+(x?17:-17),n[4*m+3]=127+78*h[m]}for(let f=0;f<512;f++)for(let d=0;d<512;d++){const m=c(d,f);n[4*m]=127.5+202*(s[c(d-1,f)]-s[c(d+1,f)]),n[4*m+1]=127.5+202*(s[c(d,f-1)]-s[c(d,f+1)])}const g=new de(new Uint8Array(n.buffer),512,512);return g.name="Pleated twill",g.wrapS=g.wrapT=ge,g.minFilter=he,g.magFilter=pe,g.generateMipmaps=!0,g.anisotropy=8,g.needsUpdate=!0,g}let ee,te=0;function He(e,t,o,a=!1){!!t.value!==o&&(o?(t.value=ee??=Ht(),te++,e.defines[a?"CLOTH_COUTURE":"CLOTH_TWILL"]=1):(t.value=null,delete e.defines.CLOTH_TWILL,delete e.defines.CLOTH_COUTURE,te--,te===0&&(ee.dispose(),ee=null)),e.needsUpdate=!0)}const Nt=`
  vec2 tileUV=clothUV*vec2(15.,18.)*(g_weaveTiling/7.5);
  // Small changes in yarn spacing break up the diagonal at grazing angles.
  vec2 drift=vec2(texture2D(g_twill,tileUV*.31).a,texture2D(g_twill,tileUV*.37).a)-.5;
  vec4 yarn=texture2D(g_twill,tileUV+.009*drift);
  float dye=texture2D(g_twill,tileUV*.43).a-.5;
  float nap=yarn.a-.5;
  float pick=yarn.b-.5;
  vec2 slope=(yarn.rg-.5)*(.86*relieved);
  float microLoop=2.64*pick+2.23*nap+2.62*dye;
  float h=1000.*vFabricUV.y;
  float aa=max(.055,.54*fwidth(h));
  float stripe=0.;
  float seam=0.;
  if(g_stripedHem){
    float offset=h-g_stripeOffset-.5*g_stripeWidth;
    float pitch=g_stripeWidth+g_stripeGap;
    float nearest=offset-step(.5*pitch,offset)*pitch;
    float border=abs(nearest)-.5*g_stripeWidth;
    // Dye changes on the yarn boundary. Pull a little dark warp through
    // the pale weft, and seat the two bands against a narrow recessed edge.
    float edge=border-.38*pick-.24*nap;
    stripe=1.-smoothstep(-aa,aa,edge);
    seam=exp(-abs(border-.23)/(.38+aa))*.55/(.55+aa);
    float interlace=smoothstep(.06,.34,-pick);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.87,.93,1.04)*g_stripeColor,stripe*(1.-.49*interlace));
    microLoop=mix(microLoop,1.67*pick+.52*nap+.52*dye,stripe);
    slope+=vec2(sc,-cc)*sign(nearest)*seam*.11;
  }
  // The turned edge catches grazing light. Use a low contrast lockstitch
  // in the cloth dye so that it disappears cleanly at outfit distance.
  float lip=exp(-h/(.43+aa))*.54/(.54+aa);
  float turn=(1.-smoothstep(0.,5.+aa,h))*(1.-stripe);
  float line=exp(-abs(h-1.45)/(.16+aa))*.32/(.32+aa);
  float dash=.5+.5*cos(2327.*vPleatGrain.x)*clothResolved(vec2(vPleatGrain.x*370.,0.));
  slope+=vec2(-sc,cc)*(.42*lip-.13*line);
  diffuseColor.rgb*=1.-.38*seam+1.8*lip+.3*turn+line*(.56*dash-.29);
  roughnessFactor+=.11*nap-.045*stripe;

  // Column 2 is the outside press, 3 the hidden valley. The return
  // shades the next face, while a narrow roll catches the key at the lip.
  float phase=mod(vPleatGrain.y,5.);
  float exposure=vPleatGrain.z*smoothstep(.032,.094,vFabricRegion.z);
  float footprint=max(.002,fwidth(vPleatGrain.y));
  float ridge=abs(phase-2.);
  float roll=exp(-ridge/(.043+.42*footprint))*.043/(.043+.42*footprint);
  float valley=mod(phase+2.,5.);
  float cavity=exp(-2.12*valley);
  if(phase>=2.&&phase<3.)cavity=.38+.62*(phase-2.);
  float edgeLight=exposure*roll*(1.-.76*stripe);
  slope+=vec2(cc,sc)*sign(2.-phase)*.35*edgeLight;
  float twillShade=(1.-exposure*.77*cavity)*(1.-.18*seam);
  // A pressed edge compresses the nap. At a raking angle, the fibres on
  // the exposed side pick up a thin broken line of light.
  float pressed=exposure*exp(-ridge/(.017+.42*footprint))*.017/(.017+.42*footprint);
  float fiber=clamp(1.+1.6*pick+nap,.25,1.75);
  twillShade*=1.+pressed*(.65-.81*stripe)*fiber+.45*lip*fiber;
  twillShade*=1.+.16*exposure*cavity*(fiber-1.);
  twillShade*=1.-.15*smoothstep(20.,132.,h);
  twillShade*=max(.08,1.+g_weaveContrast*(.82*nap+.92*dye+.56*pick)*(1.-.58*stripe));
  diffuseColor.rgb*=mix(vec3(.90,.94,.81),vec3(1.),stripe)*(1.+.85*edgeLight+.22*grazing*grazing);
`,Ne=`
vec2 knitAmounts(float mean,float magnitude){
  return .5*(max(abs(mean),magnitude)+vec2(mean,-mean));
}
// Keep in sync with knitCoverage in shader-settings.js for portable maps.
float knitCoverage(vec2 cover,float foot,float stretchPct,vec2 amounts){
  #ifdef CLOTH_STOCKING
  // The slider marks the midpoint of the leg response. Ease the shoulders
  // of a sheer veil and retain the opaque yarn floor in a dense knit.
  float ratio=.5*amounts.x/(stretchPct*.01);
  float t=min(1.,ratio);
  const float shoulder=.12;
  float u=min(1.,min(t,1.-t)/shoulder);
  float side=shoulder*u*u*u*(1.-.5*u)/(1.-shoulder);
  float clear=t<shoulder?side:t>1.-shoulder?1.-side:(t-.5*shoulder)/(1.-shoulder);
  float dense=smoothstep(.45,.76,cover.x);
  float leg=cover.x*(1.-mix(clear,.28*smoothstep(0.,1.,t),dense));
  float reinforced=cover.y*exp2(-.4*ratio);
  float density=mix(leg,reinforced,foot);
  #else
  float coverage=mix(cover.x,cover.y,foot);
  float span=stretchPct*.01*(1.+.6*foot);
  float thinning=amounts.x/(amounts.x+span)*(.84-.44*coverage)*(1.-.32*foot);
  float density=coverage*(1.-thinning);
  #endif
  return min(1.,density*(1.+.3*min(1.,amounts.y/.22)));
}
float knitSeparation(float liftM){
  return smoothstep(.001,.012,liftM);
}
`;function Et({vertexShader:e,fragmentShader:t}){const o=`varying vec4 vKnitState; varying vec2 vKnitUV; varying float vKnitFoot; uniform vec4 knitOptions;
`;return{vertexShader:o+`attribute float lift, damage, foot, strain, knitMagnitude;
`+e.replace("#include <begin_vertex>",`#include <begin_vertex>
      vKnitState=vec4(lift,damage,strain,knitMagnitude);
      vKnitUV=mat2(knitOptions.z,knitOptions.w,-knitOptions.w,knitOptions.z)*uv;
      vKnitFoot=foot;`),fragmentShader:o+`#define CLOTH_STOCKING
`+Ne+`
      uniform vec4 knitDensity;
      uniform bool knitMaskSet, knitOpacitySet;
      uniform sampler2D knitMask, knitOpacity;
    `+t.replace("#include <alphatest_fragment>",`
      if(knitDensity.x<=0.)discard;
      float foot=knitMaskSet?texture2D(knitMask,vKnitUV).r:max(knitOptions.x,vKnitFoot);
      float mapped=knitOpacitySet?texture2D(knitOpacity,vKnitUV).r:1.;
      float gap=knitSeparation(vKnitState.x);
      if(gap<=0.||vKnitState.y>=.82)discard;
      vec2 amounts=knitAmounts(vKnitState.z,vKnitState.w)*knitOptions.y;
      float density=knitCoverage(knitDensity.yz,foot,knitDensity.w,amounts);
      float pathLength=mix(1.,.42,smoothstep(.002,.065,vKnitState.x));
      float alpha=mapped*knitDensity.x*(1.-pow(max(1.-density,.00001),pathLength));
      alpha*=gap*.62*(1.-smoothstep(.34,.82,vKnitState.y));
      // The studio's soft PCF filter spans three shadow texels per axis.
      // Give every 3×3 footprint all nine thresholds exactly once. Sampling
      // this pattern in stretched yarn UVs casts moving diamonds on the skin.
      vec2 cell=floor(gl_FragCoord.xy);
      float rank=3.*mod(cell.x+cell.y,3.)+mod(cell.x+2.*cell.y,3.);
      if(alpha*9.<=rank+.5)discard;`)}}const Ce=`
#ifdef CLOTH_TWILL
varying vec3 vPleatGrain;
#endif
varying float vOcclusion;
#ifdef CLOTH_LAYER_CONTACT
varying float vLayerContact;
#endif
varying vec3 vAnkleRest;
#ifdef CLOTH_TEAR
varying vec3 vTearSupport;
#endif
varying float vWaleStrain;
#ifdef CLOTH_KNIT
varying float vKnitMagnitude;
#endif
varying vec2 vFabricUV;
varying vec4 vFabricState;
varying vec4 vFabricRegion;
`;function Bt(e,t){const o={color:"vec3",boolean:"bool",number:"float",texture:"sampler2D"},a=["uniform int g_kind, g_diagnostic;","uniform float g_regionFoot, g_legOpacity;","uniform bool g_regionBand, g_ribbon;"];t.forEach(([i],s)=>a.push("const int FAB_"+i.toUpperCase()+" = "+s+";"));for(const[i,s]of e)["color","roughness","metalness","opacity"].includes(i)||(a.push("uniform "+o[s.type]+" g_"+i+";"),s.type==="texture"&&a.push("#ifdef CLOTH_MAP_"+i,"uniform bool g_"+i+"Set;","#else","const bool g_"+i+"Set=false;","#endif"));return a.join(`
`)+`
`}const Gt=`
#ifdef CLOTH_KNIT
${Ne}
#endif
#if defined(CLOTH_TWILL) || defined(CLOTH_COUTURE)
uniform sampler2D g_twill;
#endif
#ifdef CLOTH_WOOL
uniform sampler2D g_woolLoops;
#endif
uniform bool g_builtinWeave;
#ifdef CLOTH_SWATCH
uniform sampler2D g_swatch;
uniform bool g_swatchSet;
uniform vec4 g_sampleProperties;
#endif
float clothRandom(vec2 q){
  vec3 p=fract(q.xyx*vec3(.1031,.1030,.0973));
  p+=dot(p,p.yzx+33.33);
  return fract((p.x+p.y)*p.z);
}
float clothResolved(vec2 coord){
  vec2 d=fwidth(coord);
  return 1.-smoothstep(.23,.81,max(d.x,d.y));
}
#ifdef CLOTH_STOCKING
// Successive courses interlock half a stitch apart. At a glancing view the
// stitches across the leg disappear before the rows along it do. Filter the
// two frequencies separately so stretching a row still reveals its yarn.
vec3 stockingYarn(vec2 uv){
  vec2 px=fwidth(uv);
  float course=1.-smoothstep(.26,.72,px.y);
  float loop=1.-smoothstep(.26,.72,px.x+.5*px.y);
  vec2 a=uv*6.2831853;
  float stitch=a.x-.5*a.y;
  float bend=sin(stitch)*loop,crest=cos(stitch)*loop;
  float row=a.y+.58*bend;
  float flank=sin(row)*course,top=cos(row)*course;
  return vec3(.11*bend+.075*crest*flank,
              (.145+.052*crest)*flank-.044*bend,
              (.58+.25*crest)*top+.27*crest);
}
#endif
float yarnGlint(vec2 coord,vec2 aspect){
  vec2 cell=floor(coord);
  vec2 center=.5+(vec2(clothRandom(cell),clothRandom(cell+19.))-.5)*vec2(.64,.36);
  vec2 p=(fract(coord)-center)*aspect;
  #ifdef CLOTH_KNIT
    // Each fleck belongs to one loop. Vary its slant and size without
    // changing the sample as a light, camera or leg moves.
    float tilt=(clothRandom(cell+41.)-.5)*1.6*g_pearlRandomness;
    vec2 axis=normalize(vec2(1.,tilt));
    vec2 q=fract(coord)-center;
    p=vec2(dot(q,axis),dot(q,vec2(-axis.y,axis.x)))*aspect;
    p*=1.+.64*g_pearlRandomness*(clothRandom(cell+5.)-.5);
  #endif
  float selected=step(1.-g_pearlGlintDensity,clothRandom(floor(coord)+vec2(3.,55.)));
  return selected*(.32+.68*clothRandom(cell-28.))*exp(-12.*dot(p,p));
}
vec3 clothUnit(vec3 v){
  return v*inversesqrt(max(dot(v,v),1.e-26));
}
mat3 clothFrame(vec3 n, vec2 st){
  vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
  vec2 a=dFdx(st),b=dFdy(st);
  float orient=sign(a.x*b.y-a.y*b.x);
  vec3 warp=(dx*b.y-dy*a.y)*orient;
  warp-=n*dot(warp,n);
  if(dot(warp,warp)<1.e-24)warp=cross(abs(n.y)<.94?vec3(0.,1.,0.):vec3(1.,0.,0.),n);
  warp=clothUnit(warp);
  vec3 weft=cross(n,warp);
  if(dot(weft,dy*a.x-dx*b.x)*orient<0.)weft=-weft;
  return mat3(warp,weft,n);
}
${Dt}
${zt}
float clothPattern(vec2 uv){
  vec2 a=uv*6.2831853;
  float visible=clothResolved(uv);
  if(g_kind==FAB_WOVEN){
    // Irregular yarn colour at two scales, stable in material coordinates.
    vec2 q=uv*vec2(.74,.61);
    vec2 cell=floor(q),w=smoothstep(vec2(0.),vec2(1.),fract(q));
    float fleck=mix(mix(clothRandom(cell),clothRandom(cell+vec2(1,0)),w.x),
                    mix(clothRandom(cell+vec2(0,1)),clothRandom(cell+vec2(1)),w.x),w.y)-.5;
    return visible*(.58*cos(a.x)*cos(a.y)+.24*sin(a.y))+1.45*fleck*clothResolved(q);
  }
  if(g_kind==FAB_RIB)return visible*(.64*cos(a.x)+.36*sin(a.x*2.));
  if(g_kind==FAB_DENIM)return visible*sin(a.x-.5*a.y);
  if(g_kind==FAB_SATIN)return visible*(.8*sin(a.y)+.2*cos(.25*a.x));
  if(g_kind==FAB_LEATHER)return visible*(clothRandom(floor(uv*1.3))-.5);
  if(g_kind==FAB_HOSIERY||g_kind==FAB_SILK||g_kind==FAB_JERSEY){
    // An interlocking pair of sloped loops, with the reverse pass in shadow.
    float arch=.19+.61*cos(a.x);
    return visible*(.53*cos(a.y+arch)+.31*sin(a.x)*sin(a.y-arch)+.16*cos(2.*a.x));
  }
  return visible*(cos(a.x)*cos(a.y)+.28*sin(a.y));
}
float clothLace(vec2 uv){
  vec2 cell=uv*g_laceScale;
  vec2 p=fract(cell)-.5;
  float angle=atan(p.y,p.x+.00001);
  float petal=abs(length(p)-(.282+.1*cos(6.*angle)));
  float edge=min(petal,min(abs(p.x-p.y),abs(p.x+p.y)));
  float thick=.016+.108*g_laceDensity;
  float aa=max(.002,.54*length(fwidth(cell)));
  float pattern=1.-smoothstep(thick-aa,thick+aa,edge);
  return mix(.19+.71*g_laceDensity,pattern,clothResolved(cell));
}
// A damaged loop first thins and loses adjacent courses. As it opens,
// irregular vertical ladders give way to isolated transverse filaments.
vec2 clothRun(vec2 uv,float damage){
  vec2 yarn=uv*vec2(644.,375.);
  yarn.x+=.23*sin(.36*yarn.y)+.41*sin(.071*yarn.y);
  yarn.y+=.16*sin(.47*yarn.x);
  vec2 px=fwidth(yarn);
  vec2 cell=floor(yarn);
  vec2 t=smoothstep(vec2(.08),vec2(.92),fract(yarn));
  float column=mix(clothRandom(vec2(cell.x,17.)),clothRandom(vec2(cell.x+1.,17.)),t.x);
  float row=mix(clothRandom(vec2(29.,cell.y)),clothRandom(vec2(29.,cell.y+1.)),t.y);
  float fine=clothResolved(yarn);
  float d=damage+fine*((column-.5)*.058+(row-.5)*.036);
  float thin=smoothstep(.20,.58,d);
  float opening=smoothstep(.60,.82,d);
  float rim=(1.-smoothstep(.016,.099,abs(d-.584)))*thin;
  float a=clamp(px.y*.6,.04,.4);
  float distanceToRow=abs(fract(yarn.y+.067*sin(1.7*yarn.x))-.5);
  float thread=(1.-smoothstep(.074-a,.074+a,distanceToRow))*smoothstep(.52,.65,row)*fine;
  float trail=smoothstep(.012,.15,damage)*(1.-thin);
  float missing=smoothstep(.12,.74,column);
  float ladder=mix(.47,missing*(.48+.52*row),fine);
  float retain=(1.-thin*(.22+(.5-column)*fine*.28))*(1.-opening);
  retain*=1.-.40*trail*ladder;
  retain+=thread*opening*(1.-smoothstep(.88,1.,damage));
  return vec2(saturate(retain+.24*rim),rim);
}
vec3 clothHeat(float value){
  vec3 low=mix(vec3(.018,.08,.34),vec3(.03,.74,.67),smoothstep(0.,.46,value));
  vec3 high=mix(vec3(1.,.68,.07),vec3(.9,.03,.01),smoothstep(.64,1.,value));
  return mix(low,high,smoothstep(.41,.66,value));
}
vec3 clothAxis;
float clothSheen;
float clothSparkle;
float clothRim;
float clothPearl;
#ifdef CLOTH_STOCKING
float stockingContour;
float stockingFiber;
${Mt}
// Select reflective loops independently from the rare, hotter reflections.
// Keep the grain bound to the rest cut. Once a fleck shrinks below a pixel,
// the broad yarn lobe carries its average and the discrete highlight fades.
void stockingPearls(vec2 coord,float grazing,float yarn,float lift,inout vec2 slope,inout float rough){
  float band=smoothstep(min(.95,g_pearlEdgeStart),1.,grazing);
  float edge=max(stockingContour,pow(band,max(.1,g_pearlEdgeWidthPower)));
  float footprint=max(length(dFdx(coord)),length(dFdy(coord)));
  float resolved=1.-smoothstep(1.5,3.,footprint);
  vec2 cell=floor(coord);
  float patchHash=clothRandom(floor(cell/5.));
  float grain=.045*mix(.6,1.3,patchHash)*edge,glint=0.;
  vec2 h=vec2(clothRandom(cell),clothRandom(cell+19.));
  if(resolved>0.&&edge>0.){
    vec2 q=fract(coord)-(.2+.6*h);
    float size=clothRandom(cell+41.);
    float shine=clothRandom(cell-28.);
    float chance=clothRandom(cell+vec2(3.,55.));
    float aspect=clothRandom(cell+vec2(-19.,85.));
    float angle=6.2831853*clothRandom(cell+5.);
    vec2 axis=vec2(cos(angle),sin(angle));
    q=vec2(dot(axis,q),dot(vec2(-axis.y,axis.x),q)*mix(.85,1.65,aspect));
    float radius=.11+.16*size;
    float aa=clamp(.35*footprint,.015,.4);
    float disc=1.-smoothstep(max(0.,radius-aa),radius+aa,length(q));
    disc*=step(mix(.12,.42,patchHash),aspect);
    float bright=mix(1.,.025+2.775*pow4(shine),g_pearlRandomness);
    grain=mix(grain,disc*bright*smoothstep(.0,.025,chance+edge-1.),resolved);
    float count=g_pearlGlintDensity*edge;
    glint=disc*resolved*(.4+.6*size)*smoothstep(.0,.025,shine+count-1.);
  }
  float response=g_pearlStrength*grain*edge;
  float spec=saturate(response*g_pearlSpecularStrength);
  slope+=(h*2.-1.)*.32*max(saturate(response),.7*spec);
  rough=max(.18,rough-.24*max(saturate(response),spec));
  stockingFiber=max(.1,1.+(.63+lift)*yarn);
  clothPearl=g_pearlStrength*(.022+edge*(grain+.035+g_pearlEdgeStrength*stockingContour));
  clothSparkle=g_pearlStrength*g_pearlGlintStrength*edge*glint;
}
#endif
float clothLobe(vec3 h,vec3 n,float shift,float smoothness){
  #ifdef CLOTH_STOCKING
  vec3 strand=clothUnit(clothAxis+n*(shift*.32-dot(clothAxis,n)));
  #else
  vec3 strand=clothUnit(clothAxis+n*(shift*.32));
  #endif
  float q=dot(strand,h);
  float width=mix(7.,135.,smoothness*smoothness);
  return exp(-width*q*q)*pow(saturate(dot(h,n)),2.+5.*smoothness);
}
// Extend the standard light loop after its visibility and shadow sampling.
// Tints, shifts and widths describe separate specular returns from the yarn.
void clothDirect(const in IncidentLight light,const in vec3 p,const in vec3 n,
  const in vec3 view,const in vec3 ccNormal,const in PhysicalMaterial mat,
  inout ReflectedLight reflected){
  RE_Direct_Physical(light,p,n,view,ccNormal,mat,reflected);
  if(clothSheen<=0.&&clothPearl<=0.&&clothRim<=0.&&clothSparkle<=0.)return;
  vec3 h=clothUnit(view+light.direction);
  float diffuseFacing=saturate(dot(light.direction,n));
  vec3 highlights=g_primaryTint*clothLobe(h,n,g_primaryShift,g_primarySmoothness);
  if(g_secondaryLobe)highlights+=.68*g_secondaryTint*clothLobe(h,n,g_secondaryShift,g_secondarySmoothness);
  #ifdef CLOTH_STOCKING
  // Nylon returns light along the yarn, with a broader reflection as the
  // strand turns away. The visible rim picks up the actual backlight colour.
  float reflectedFace=saturate(dot(h,n));
  float back=saturate(-dot(light.direction,view));
  float wrap=saturate(.5+.5*dot(light.direction,n));
  float hot=pow4(reflectedFace);
  vec3 spec=highlights*(.077*clothSheen*stockingFiber*diffuseFacing);
  float flash=clothSparkle*(.13+.42*hot);
  float pearl=clothPearl*g_pearlSpecularStrength*(.07+.18*hot);
  float contour=.055*stockingContour*g_pearlEdgeStrength*g_pearlStrength;
  spec+=(flash+pearl+contour)*wrap;
  // A light crossing a taut, open course catches the individual yarns.
  float taut=smoothstep(.002,.035,vFabricState.w);
  float fiber=pow2(max(0.,stockingFiber-.56));
  spec+=g_secondaryTint*(.045*clothSheen*taut*wrap*min(fiber,3.));
  spec+=clothRim*g_rimColor*stockingFiber*(.006+.095*back*back)*wrap;
  reflected.directSpecular+=light.color*spec;
  #else
  float pearlHot=pow(saturate(dot(h,n)),12.);
  vec3 reflectedYarn=highlights*(.061*clothSheen)+
    vec3(1.,.926,.94)*clothPearl*(.022*g_pearlSpecularStrength*pearlHot+clothSparkle*(.057+.58*pearlHot));
  float backlit=saturate(-dot(light.direction,view));
  vec3 transmission=clothRim*g_rimColor*(.005+.053*backlit*backlit);
  reflected.directSpecular+=light.color*(reflectedYarn*diffuseFacing+transmission);
  #endif
}
#undef RE_Direct
#define RE_Direct clothDirect
`,Wt=`
  float radiansGrain=radians(g_rotation);
  float sc=sin(radiansGrain),cc=cos(radiansGrain);
  vec2 clothUV=mat2(cc,sc,-sc,cc)*vFabricUV;
  vec2 mapUV=clothUV*g_mapScale;
  #ifdef CLOTH_TWILL
    clothUV=mat2(cc,sc,-sc,cc)*vec2(vPleatGrain.x,vFabricUV.y);
  #endif
  mat3 yarnBasis=clothFrame(normal,clothUV);
  vec3 clothView=isOrthographic?vec3(0.,0.,1.):clothUnit(vViewPosition);
  float clothFace=saturate(dot(normal,clothView));
  float grazing=1.-clothFace;
  float wear=saturate(vFabricState.y);
  float liftM=max(0.,vFabricState.w);
  #ifdef CLOTH_KNIT
  vec2 amounts=g_tensionMode?knitAmounts(vFabricState.x,vKnitMagnitude):vec2(0.);
  float elongation=amounts.x;
  float shortening=amounts.y;
  float separated=knitSeparation(liftM);
  #else
  float elongation=g_tensionMode?max(0.,vFabricState.x):0.;
  float shortening=g_tensionMode?max(0.,-vFabricState.x):0.;
  #endif
  float compression=smoothstep(.023,.21,shortening);
  float draw=smoothstep(.005,.7,elongation);
  vec2 yarnUV=clothUV*vec2(50.,61.)*g_weaveTiling;
  float relieved=g_weaveNormalStrength*(1.+draw*g_tensionNormalBoost);
  #ifdef CLOTH_TWILL
    ${Nt}
  #elif defined(CLOTH_COUTURE)
    #ifdef CLOTH_INTERLOCK
    // Compact cotton jersey. Resolve opposing loops up close, then fade
    // to the smaller variations in dye retained by the filtered grain.
    vec2 repeatUV=clothUV*g_weaveTiling;
    vec4 grain=texture2D(g_twill,repeatUV*vec2(1.7,4.4));
    vec4 fleck=texture2D(g_twill,repeatUV*.59);
    float nap=.75+.5*grain.a;
    float loop=clothPattern(yarnUV*1.55);
    float microLoop=1.3*loop+2.9*(grain.a-.5)+1.7*(fleck.a-.5);
    vec2 slope=(vec2(loop,clothPattern(yarnUV*1.55+vec2(.25,.3)))*.17+
      (grain.rg-.5)*.38)*relieved;
    roughnessFactor=.29+.68*roughnessFactor+.08*(grain.a-.5);
    diffuseColor.rgb*=vec3(.82,.8,.8);
    diffuseColor.rgb+=nap*(.009+.115*sqrt(diffuseColor.rgb))*pow(grazing,3.2);
    #else
    // Mip-filtered interlaced thread, plus the slower mottling of the
    // dye bath. The fine structure vanishes first as the camera pulls out.
    vec2 yarn=clothUV*g_weaveTiling*vec2(1.84,1.52);
    vec4 batch=texture2D(g_twill,yarn*.173);
    vec4 thread=texture2D(g_twill,yarn+.012*(batch.rg-.5));
    vec4 grain=texture2D(g_twill,yarn*.57+vec2(.3,.1));
    float microLoop=3.2*(thread.b-.5)+2.25*(thread.a-.5)+2.1*(grain.a-.5)+1.5*(batch.a-.5);
    vec2 slope=((thread.rg-.5)*.84+(grain.rg-.5)*.32)*relieved;
    float nap=.6+.3*grain.a+.3*thread.b;
    roughnessFactor=.58+.36*roughnessFactor+.09*(grain.a-.5);
    diffuseColor.rgb*=vec3(.89,.86,.91)*(1.-.08*clothFace);
    diffuseColor.rgb+=(.009+.14*sqrt(diffuseColor.rgb))*nap*pow(grazing,2.6);
    diffuseColor.a*=1.+.38*grazing*grazing*(1.-diffuseColor.a);
    #endif
  #elif defined(CLOTH_WOOL)
    // Rib centres coincide with the raised columns on the physical cut.
    // Yarn dye and the wrist trim remain in rest coordinates while spinning
    // the grain changes the stitch direction independently.
    vec2 mm=clothUV*1000.;
    float hem=vFabricUV.y*1000.;
    float ribScale=g_woolRepeat;
    vec2 stitch=mm/vec2(ribScale,8.*g_woolCourse)*(g_weaveTiling/12.);
    float rib=cos(stitch.x*6.2831853);
    vec2 drift=vec2(sin(stitch.y*3.4+stitch.x),cos(stitch.x*5.1+1.3*stitch.y));
    vec4 yarn=texture2D(g_woolLoops,stitch+.012*drift);
    vec2 heatherUV=stitch*vec2(17.,25.);
    float grain=(clothRandom(floor(heatherUV))-.5)*clothResolved(heatherUV);
    float relief=clothResolved(stitch)*sin(stitch.x*6.2831853);
    vec2 slope=(1.12*(yarn.rg*2.-1.)+vec2(.34*relief,0.))*relieved;
    float groove=1.-smoothstep(.04,.27+fwidth(rib),abs(rib+.13));
    float microLoop=1.59*(yarn.b-.725)+.056*rib-.31*groove;
    float haze=yarn.a-.35;
    float fibers=1.+.72*g_woolHeather*grain+.65*g_woolFuzz*haze;
    if(g_woolGradient){
      float fade=pow(smoothstep(0.,g_woolFade,hem),.76);
      diffuseColor.rgb=mix(g_woolHemColor,diffuseColor.rgb,fade);
    }
    if(g_woolStripe){
      float aa=max(.12,.55*fwidth(hem));
      float edge=abs(hem-g_woolStripeOffset+.63*(yarn.b-.65))-.5*g_woolStripeWidth;
      diffuseColor.rgb=mix(diffuseColor.rgb,g_woolStripeColor,1.-smoothstep(-aa,aa,edge));
    }
    diffuseColor.rgb*=max(.12,fibers);
    float nap=g_woolFuzz*(.68+.58*yarn.a)*grazing*grazing;
    diffuseColor.rgb+=nap*(.046+.30*sqrt(diffuseColor.rgb));
  #elif defined(CLOTH_STOCKING)
    vec2 slope;
    float microLoop;
    if(g_builtinWeave&&g_weaveNormalMapSet){
      // The normal tile holds 51 by 58 pairs of crossed yarns. Follow
      // the garment's rest grain even while the pinch fans it open.
      vec2 thread=texture2D(g_weaveNormalMap,clothUV*vec2(1.04,.72)*g_weaveTiling).rg*2.-1.;
      slope=thread*g_weaveNormalStrength;
      microLoop=dot(thread,vec2(.63,1.12));
    }else{
      vec3 stitch=stockingYarn(yarnUV);
      microLoop=stitch.z;
      slope=stitch.xy*relieved;
    }
  #else
    // The narrow satin weave runs much finer than the decorative rib.
    // Suppress broad periodic stripes along the pinched bow and tails.
    if(g_ribbon&&g_kind==FAB_SATIN)yarnUV*=vec2(2.3,2.8);
    float microLoop=clothPattern(yarnUV);
    vec2 slope=vec2(microLoop,clothPattern(yarnUV+vec2(.23,.36)))*(.136*relieved);
  #endif
  if(g_weaveNormalMapSet&&!g_builtinWeave)slope+=(texture2D(g_weaveNormalMap,clothUV*g_weaveTiling).xy*2.-1.)*relieved;
  if(g_normalMapSet)slope+=texture2D(g_normalMap,mapUV).xy*2.-1.;
  #ifndef CLOTH_TWILL
  // Stripes follow the rest cut so they fold with the pleats. Filter at a
  // pixel footprint and retain a fine stitched thread along the turned hem.
  if(g_kind==FAB_WOVEN&&g_stripedHem){
    float h=vFabricUV.y*1000.;
    float aa=max(.16,.5*fwidth(h));
    float d=h-g_stripeOffset-.5*g_stripeWidth;
    float border=min(abs(d),abs(d-g_stripeWidth-g_stripeGap))-.5*g_stripeWidth;
    float stripe=1.-smoothstep(-aa,aa,border);
    float stitch=1.-smoothstep(.3,.3+aa,abs(h-1.4));
    float thread=.5+.5*cos(2180.*vFabricUV.x)*clothResolved(vFabricUV*347.);
    diffuseColor.rgb=mix(diffuseColor.rgb,g_stripeColor,clamp(stripe+.45*stitch*thread,0.,1.));
  }
  #endif
  if(g_kind==FAB_WOVEN&&vFabricRegion.z<.08){
    float waistMm=vFabricRegion.z*1000.;
    float softness=max(.23,fwidth(waistMm)*.55);
    float lip=1.-smoothstep(33.-softness,33.+softness,waistMm);
    float line=1.-smoothstep(.23,.55+softness,min(abs(waistMm-32.5),abs(waistMm-1.)));
    float piping=exp(-.45*abs(waistMm-35.));
    diffuseColor.rgb*=1.-.11*lip-.53*line-.29*piping;
    slope.y+=.14*line-.16*piping;
  }
  if(g_colorMapSet)diffuseColor.rgb*=texture2D(g_colorMap,mapUV).rgb;
  if(g_opacityMapSet)diffuseColor.a*=texture2D(g_opacityMap,mapUV).r;
  if(g_roughnessMapSet)roughnessFactor*=texture2D(g_roughnessMap,mapUV).r;
  vec2 restSlope=vec2(0.);
  if(g_baseWrinkleMapSet)restSlope=texture2D(g_baseWrinkleMap,mapUV).xy*2.-1.;
  float tuck=0.;
  #ifdef CLOTH_STOCKING_FOLDS
    if(g_tensionMode&&g_wrinkleStrength>0.){
      vec2 folds=stockingFolds(shortening,elongation,liftM);
      slope+=mat2(cc,sc,-sc,cc)*folds;
      tuck=min(1.,.7*length(folds));
      diffuseColor.rgb*=1.-.13*tuck;
    }
    restSlope*=1.-smoothstep(.001,.014,liftM);
    diffuseColor.rgb*=max(.04,1.+microLoop*g_weaveContrast);
  #else
  // Compressed courses gather into short creases across the direction of pull.
  // A few local, interrupted ridges on gathered cloth. Uniform compression
  // over a whole garment should never generate parallel contour stripes.
  vec2 wrinkleUV=clothUV*vec2(14.,102.);
  float bandPhase=wrinkleUV.y+.27*sin(3.3*wrinkleUV.x+wrinkleUV.y*.17)+.25*cos(2.1*wrinkleUV.x-wrinkleUV.y*.34);
  float gathered=smoothstep(.07,.91,sin(.71*bandPhase+1.3*wrinkleUV.x)*cos(.19*bandPhase-2.8*wrinkleUV.x));
  float localSlope=sin(6.2831853*bandPhase)+.38*cos(10.9*bandPhase);
  float fold=localSlope*clothResolved(wrinkleUV)*gathered;
  vec2 foldSlope=vec2(fold*.17,fold);
  float foldWeight=compression;
  if(g_wrinkleMapSet)foldSlope=texture2D(g_wrinkleMap,mapUV).xy*2.-1.;
  if(g_tensionMode&&(g_kind==FAB_HOSIERY||g_kind==FAB_SILK)){
    float h=abs(vAnkleRest.y);
    float zone=smoothstep(-12.,22.,vAnkleRest.z)*smoothstep(58.,73.,h)*(1.-smoothstep(110.,128.,h));
    float ease=(1.-smoothstep(.002,.092,vWaleStrain))*(1.-smoothstep(.001,.014,liftM))
              *(1.-smoothstep(.035,.22,elongation));
    restSlope*=mix(1.,ease,zone);
    foldWeight=mix(compression,smoothstep(.018,.235,-vWaleStrain)*ease,zone);
  }
  slope+=foldSlope*foldWeight*(.017*g_wrinkleStrength);
  diffuseColor.rgb*=max(.04,1.+microLoop*g_weaveContrast-.068*foldWeight*abs(fold));
  #endif
  slope+=restSlope*(1.-draw)*(.017*g_wrinkleStrength);
  clothRim=0.;
  clothSheen=0.;
  clothSparkle=0.;
  clothPearl=0.;
  if(g_regionBand){
    // A folded lip and inset line of stitching follow the cut (including
    // tilted bands) independently of material rotation or pattern scale.
    float dist=vFabricRegion.z;
    float aa=max(.00004,.6*fwidth(dist));
    float piping=1.-smoothstep(.00078-aa,.00078+aa,dist);
    float stitch=1.-smoothstep(.00023-aa,.00023+aa,abs(dist-.0021));
    float loops=cos(1570.*vFabricUV.x)*clothResolved(vFabricUV*250.);
    diffuseColor.rgb*=1.-.37*piping+.36*stitch*(.72+.28*loops);
    slope.y+=.13*piping-.075*stitch;
  }
  if(g_kind==FAB_LACE)diffuseColor.a*=clothLace(clothUV);
  if(g_kind==FAB_VELVET)diffuseColor.rgb*=.69+1.15*grazing*grazing;
  if(g_kind==FAB_DENIM)diffuseColor.rgb+=vec3(.041,.044,.047)*max(0.,microLoop);
  #if CLOTH_HOSIERY_SURFACE
  if(g_kind==FAB_SILK){
    vec2 detailUV=clothUV*g_detailTiling;
    if(g_detailNormalSet)slope+=(texture2D(g_detailNormal,detailUV).xy*2.-1.)*g_detailNormalPower;
    if(g_detailOcclusionSet)diffuseColor.rgb*=mix(1.,texture2D(g_detailOcclusion,detailUV).r,g_detailOcclusionPower);
    if(g_emissionMapSet)totalEmissiveRadiance+=texture2D(g_emissionMap,clothUV*g_emissionTiling).rgb*g_emissionColor*g_emissionPower;
  }
  if(g_kind==FAB_HOSIERY||g_kind==FAB_SILK){
    float clearAtStretch=1.;
    float coverage=1.;
    if(g_kind==FAB_HOSIERY){
      float footWeight=max(vFabricRegion.x,g_regionFoot);
      if(g_footMaskSet)footWeight=texture2D(g_footMask,mapUV).r;
      #ifdef CLOTH_KNIT
        coverage=knitCoverage(vec2(g_frostBodyCoverage,g_frostFootCoverage),footWeight,g_thinningStretch,amounts);
      #else
        coverage=mix(g_frostBodyCoverage,g_frostFootCoverage,footWeight);
      #endif
      // The knit bridges the space between toes. Where air separates yarn
      // from skin, transmitted detail softens and adjacent rows cast shade.
      // This is a rest gap in metres. Pulling still opens the weave below.
      float bridge=smoothstep(.0006,.006,vFabricRegion.w);
      coverage*=1.+.09*bridge;
      diffuseColor.rgb*=1.-.11*bridge;
      clearAtStretch=g_frostClearAtStretch;
      #ifdef CLOTH_STOCKING
      stockingContour=stockingEdge(clothFace,liftM);
      stockingPearls(clothUV*g_pearlGrainScale,grazing,microLoop,smoothstep(.002,.04,liftM),slope,roughnessFactor);
      // Stretch removes the veil between yarns. The remaining filaments
      // retain their matte finish even where the gaps have become large.
      float matte=max(coverage,(1.-footWeight)*sqrt(g_frostBodyCoverage)*draw);
      roughnessFactor=mix(roughnessFactor,1.-g_frostMatteSmoothness,.21*matte);
      #else
      float angle=pow(grazing,2.8);
      float boundary=saturate(fwidth(footWeight)*g_frostBoundaryWidth+fwidth(draw)*g_frostBoundaryWidth+angle);
      coverage*=1.+.095*g_frostBoundaryStrength*boundary;
      roughnessFactor=mix(roughnessFactor,1.-g_frostMatteSmoothness,.21*coverage);
      vec2 grainUV=clothUV*g_pearlGrainScale;
      float grainVisibility=clothResolved(grainUV);
      vec2 grainCell=floor(grainUV);
      float grain=clothRandom(grainCell),randomness=grainVisibility*g_pearlRandomness;
      float edge=pow(saturate((grazing-g_pearlEdgeStart)/max(.001,1.-g_pearlEdgeStart)),g_pearlEdgeWidthPower);
      float pull=4.*smoothstep(0.,g_pearlPullEdgeWidth,liftM)*(1.-smoothstep(0.,g_pearlPullEdgeWidth,liftM));
      #ifdef CLOTH_KNIT
        float contour=saturate(fwidth(separated)*g_frostBoundaryWidth);
        pull=max(pull,contour*(.3+.7*edge));
      #endif
      clothPearl=g_pearlStrength*(1.+(grain-.5)*randomness)*(1.+g_pearlEdgeStrength*(edge+pull));
      // Foreshortening compresses several rows into one pixel on the
      // instep. Fade to the combined reflection of nearby yarns there,
      // maintaining sparse highlights anchored to the garment at both scales.
      vec2 wideGrain=grainUV*vec2(.79,.34);
      float wideVisibility=clothResolved(wideGrain)*footWeight;
      float wideSparkle=.84*wideVisibility*yarnGlint(wideGrain,vec2(2.6,1.98));
      clothSparkle=g_pearlGlintStrength*mix(.56,1.38,footWeight)*mix(wideSparkle,yarnGlint(grainUV,vec2(2.14,1.)),grainVisibility);
      #ifndef CLOTH_KNIT
        diffuseColor.rgb+=clothPearl*vec3(.012,.009,.013)*(edge+pull);
      #endif
      #endif
    }
    if(g_regionFoot>.5&&g_legOpacity>=0.&&vFabricRegion.y>=0.){
      float opacityMix=smoothstep(0.,1.,vFabricRegion.y);
      float localOpacity=mix(g_legOpacity,opacity,opacityMix);
      diffuseColor.a=opacity>0.?diffuseColor.a*(localOpacity/opacity):0.;
    }
    roughnessFactor=mix(roughnessFactor,max(.67,roughnessFactor),vFabricRegion.x);
    #ifdef CLOTH_STOCKING
    float loopDensity=(mix(.075,.056,vFabricRegion.x)+.32*draw)*microLoop;
    #else
    float loopDensity=mix(.12,.07,vFabricRegion.x)*microLoop;
    #endif
    #ifdef CLOTH_KNIT
    float density=coverage*(1.+.099*tuck+loopDensity);
    #ifndef CLOTH_STOCKING
      density*=1.-.22*separated;
    #endif
    // The two-pass transparent path reverses winding for its back draw.
    // Settled knit uses one pass with the usual front-facing convention.
    #ifdef FLIP_SIDED
      diffuseColor.a*=.68*separated;
    #else
      if(!gl_FrontFacing)diffuseColor.a*=.68*separated;
    #endif
    #else
    float density=coverage*(1.+.32*compression+.099*tuck+loopDensity)/(1.+clearAtStretch*elongation*1.6);
    #endif
    // Longer optical path through the yarn at grazing angles. Zero coverage
    // stays truly transparent and the opacity control remains an upper bound.
    float pathLength=1./(.46+.54*clothFace);
    #ifdef CLOTH_STOCKING
    // A long pull reduces optical depth continuously, while the folded
    // silhouette sees several strands in projection. The fitted allowance
    // and the gap between toes do not count as a pull.
    float detached=smoothstep(.002,.065,liftM);
    #ifndef CLOTH_KNIT
      detached*=smoothstep(0.,.06,elongation);
    #endif
    pathLength*=mix(1.,.42,detached);
    float veil=1.-pow(1.-clamp(density,0.,.99999),pathLength);
    float grazingFade=1.-smoothstep(.025,.18,clothFace);
    veil*=1.-.55*grazingFade*(1.-smoothstep(.003,.02,liftM));
    float boundary=smoothstep(0.,1.,stockingContour)*g_frostBoundaryStrength;
    diffuseColor.a*=mix(veil,1.,.22*boundary*saturate(4.*density));
    #else
    diffuseColor.a*=1.-pow(1.-clamp(density,0.,.99999),pathLength);
    #endif
  }
  #endif
  if(g_kind==FAB_SATIN||g_kind==FAB_VELVET||g_kind==FAB_HOSIERY||g_kind==FAB_SILK){
    float noiseRim=1.;
    if(g_rimNoiseSet)noiseRim=texture2D(g_rimNoise,clothUV*g_rimNoiseTiling).r;
    clothRim=pow(grazing,g_rimPower)*noiseRim*g_rimTransmission;
    clothSheen=g_specularStrength*(1.-.47*draw);
    if(g_ribbon&&g_kind==FAB_SATIN&&!g_regionBand){
      float grain=clothRandom(floor(clothUV*2600.))-.5;
      float edge=vFabricRegion.z;
      float pixel=max(.00004,.58*fwidth(edge));
      float roll=1.-smoothstep(.00048-pixel,.00048+pixel,edge);
      slope.y+=.29*roll;
      diffuseColor.rgb*=1.+.24*grain*clothResolved(clothUV*1900.);
      // Broad anisotropic return across the fan and finer along the ends.
      float nap=pow(saturate(dot(normal,clothView)),8.);
      float gloss=smoothstep(.8,1.,clothSheen);
      float threads=clothResolved(clothUV*vec2(440.,1350.))*sin(8482.*clothUV.y);
      diffuseColor.rgb*=.84+.09*threads;
      diffuseColor.rgb+=.035*roll*(.6+nap);
      clothSheen*=1.+.26*roll;
      diffuseColor.rgb+=mix(.018,.096,gloss)*nap*clothSheen*g_primaryTint;
    }
    if(g_kind==FAB_HOSIERY||g_kind==FAB_SILK){
      #ifdef CLOTH_STOCKING
      clothSheen*=(1.25-.52*vFabricRegion.x)*(1.+1.5*smoothstep(.003,.036,liftM));
      clothRim*=1.-.21*vFabricRegion.x;
      #else
      clothSheen*=1.25-.94*vFabricRegion.x;
      clothRim*=1.-.54*vFabricRegion.x;
      #endif
    }
  }
  #ifdef CLOTH_COUTURE
    clothSheen*=.15*nap;
    clothRim*=.32;
  #endif
  ${It}
  #ifdef CLOTH_TEAR
    if(g_tearRange.y>g_tearRange.x)wear=vTearSupport.x;
  #endif
  vec2 run=clothRun(clothUV,wear);
  diffuseColor.a*=run.x;
  diffuseColor.rgb*=1.-.56*run.y;
  slope.x+=.35*run.y;
  if(g_diagnostic==0){
    #ifdef OPAQUE
      if(run.x<.48)discard;
    #else
      if(diffuseColor.a<.003)discard;
    #endif
  }
  #ifdef CLOTH_SWATCH
    float cavity=1.;
    if(g_swatchSet){
      // Physical repeat in panel space. Break up larger leather creases
      // without breaking the grain across stretched triangles or animated folds.
      vec2 sampleUV=clothUV/g_sampleProperties.x;
      if(g_kind==FAB_LEATHER){
        sampleUV+=.17*sin(2.19*sampleUV.yx+sin(3.7*sampleUV.xy));
      }
      vec4 grainTile=texture2D(g_swatch,sampleUV);
      #ifdef CLOTH_BUNDLES
        // Low-frequency yarn bundles survive minification of the individual
        // strands. The same UV and grain orientation keep them on the cut.
        vec4 bundle=texture2D(g_swatch,sampleUV*vec2(.347,.403)+vec2(.61,.29));
        grainTile.rg+=.18*(bundle.rg-.5);
        grainTile.b+=.16*(bundle.b-.5);
        if(!g_colorMapSet)diffuseColor.rgb*=1.+.18*(bundle.a-.91);
      #endif
      if(!g_normalMapSet&&!g_weaveNormalMapSet)
        slope+=(grainTile.rg*2.-1.)*g_sampleProperties.y;
      if(!g_roughnessMapSet)
        roughnessFactor+=(grainTile.b-.5)*g_sampleProperties.z;
      cavity=mix(1.,grainTile.a,g_sampleProperties.w);
      // Preserve dye midtones. The deep parts of the weave catch less
      // light. Direct highlights still follow the perturbed normal.
      diffuseColor.rgb*=1.+.56*(cavity-1.+.09*g_sampleProperties.w);
    }
  #endif
  normal=clothUnit(yarnBasis*vec3(slope*g_normalStrength,1.));
  clothAxis=g_strandTangent?yarnBasis[0]:yarnBasis[1];
  roughnessFactor=clamp(roughnessFactor,.06,1.);
`,Kt=`
  #ifdef CLOTH_SWATCH
    outgoingLight-=(1.-cavity)*(reflectedLight.indirectDiffuse+.45*reflectedLight.indirectSpecular);
  #endif
  #ifdef CLOTH_TWILL
    outgoingLight*=twillShade;
  #endif
  #ifdef CLOTH_STOCKING
    // Preserve the reflected light on a transparent, detached strand.
    // Three blends the entire fragment by alpha. Return part of the
    // specular term independently, fading it away in the open gaps.
    float freeYarn=smoothstep(.001,.038,liftM);
    float reflectance=min(.86,diffuseColor.a*(1.+2.35*freeYarn));
    float extra=max(0.,reflectance-diffuseColor.a);
    vec3 reflection=reflectedLight.directSpecular+reflectedLight.indirectSpecular;
    outgoingLight+=reflection*extra/max(.01,diffuseColor.a);
  #endif
  if(vOcclusion>0.){
    outgoingLight*=1.-.76*vOcclusion;
    diffuseColor.a+=.62*vOcclusion*(1.-diffuseColor.a)*min(1.,diffuseColor.a*3.);
  }
  #ifdef CLOTH_LAYER_CONTACT
    // A near layer blocks a far larger fraction of the hemispheric fill
    // than of a directional key. Keep the shape of the direct highlight.
    vec3 baseLight=reflectedLight.indirectDiffuse+reflectedLight.indirectSpecular;
    vec3 fraction=baseLight/(baseLight+reflectedLight.directDiffuse+reflectedLight.directSpecular+.00001);
    outgoingLight*=1.-vLayerContact*(.39+.60*fraction);
    #ifdef CLOTH_STOCKING
      // The leg seen through an open knit receives the same shade. Never
      // turn fully open stitches into a solid silhouette.
      diffuseColor.a+=.62*vLayerContact*(1.-diffuseColor.a)*smoothstep(.0,.55,diffuseColor.a);
    #endif
  #endif
  if(g_diagnostic!=0){
    float heat=g_diagnostic==1?.44+vFabricState.x*1.7:g_diagnostic==2?vFabricState.z:vFabricState.y;
    outgoingLight=clothHeat(saturate(heat))*(.63+.37*clothFace);
    diffuseColor.a=1.;
  }
`;function qt(e,t,o,a){Object.assign(e.uniforms,t),e.vertexShader=Ce+`
    #ifdef CLOTH_TWILL
      attribute vec3 pleatGrain;
    #endif
    #ifdef CLOTH_KNIT
      attribute float knitMagnitude;
    #endif
    #ifdef CLOTH_LAYER_CONTACT
      attribute vec2 layerContact;
    #else
      attribute float occlusion;
    #endif
    attribute vec3 ankleRest;
    #ifdef CLOTH_TEAR
      attribute vec3 tearSupport;
    #endif
    attribute float waleStrain, strain, damage, contact, lift, foot, footBlend, edgeDistance, toeClearance;
  `+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
    #ifdef CLOTH_TWILL
      vPleatGrain=pleatGrain;
    #endif
    #ifdef CLOTH_KNIT
      vKnitMagnitude=knitMagnitude;
    #endif
    #ifdef CLOTH_TEAR
      vTearSupport=tearSupport;
    #endif
    #ifdef CLOTH_LAYER_CONTACT
      vOcclusion=layerContact.x;
      vLayerContact=layerContact.y;
    #else
      vOcclusion=occlusion;
    #endif
    vAnkleRest=ankleRest; vWaleStrain=waleStrain; vFabricUV=uv;
    vFabricState=vec4(strain,damage,contact,lift);
    vFabricRegion=vec4(foot,footBlend,edgeDistance,toeClearance);`),e.fragmentShader=Ce+Bt(o,a)+e.fragmentShader.replace("#include <lights_physical_pars_fragment>",`#include <lights_physical_pars_fragment>
`+Gt).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+Wt).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
      #ifdef CLOTH_COUTURE
        material.specularColor*=.29;
      #endif
      if(g_kind==FAB_HOSIERY||g_kind==FAB_SILK)material.specularColor*=.73-.4*vFabricRegion.x;
    `).replace("#include <opaque_fragment>",Kt+`
#include <opaque_fragment>`)}const C=384;function jt(){const e=C/6,t=C/8,o=new Float32Array(C*C).fill(-.36),a=new Float32Array(C*C),i=new Float32Array(C*C);let s=7709869;const n=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296-.5,c=(r,g)=>(g+C)%C*C+(r+C)%C;function h(r,g,f,d,m,p,u){const v=d*e,y=Math.ceil(r-v),x=Math.floor(r+v);for(let _=Math.ceil(g-v);_<=g+v;_++){const w=(_-g)/v;for(let b=y;b<=x;b++){const k=(b-r)/v,M=1-k*k-w*w;if(M<=0)continue;const S=c(b,_),T=f+d*Math.sqrt(M);T<=o[S]||(o[S]=T,a[S]=u+4.6*(w*m-k*p))}}}for(let r=0;r<6;r++)for(let g=0;g<8;g++){const f=(r+.075*n())*e,d=(g+.128*n())*t,m=r<2||r===5;for(const p of[-1,1]){const u=.208+.031*n(),v=n()*6.28;for(let y=0;y<=36;y++){const x=y/36,_=Math.PI*x;if(m){const w=.044+.363*x+.04*Math.sin(_);h(f+p*w*e,d+t*(1.46*x-.73),.05-.2*Math.cos(2*_),u,p*.22,1,v+7.4*x)}else{const w=x-.5;h(f+e*(p*.24+w*.92),d+t*(p*.24+.23*Math.cos(Math.PI*w)),-.038-.19*Math.cos(2*_),u,1,-w,v+7.4*x)}}}}for(let r=0;r<4900;r++){const g=n()*C,f=n()*C,d=n()*Math.PI*2,m=6+28*(n()+.5),p=n()*3;for(let u=0;u<m;u++){const v=d+p*u/m,y=Math.round(g+u*Math.cos(v)),x=Math.round(f+u*Math.sin(v));i[c(y,x)]+=Math.sin(Math.PI*u/m)}}const l=new Uint8ClampedArray(C*C*4);for(let r=0;r<C;r++)for(let g=0;g<C;g++){const f=r*C+g,d=(o[c(g-1,r)]-o[c(g+1,r)])*e*.5,m=(o[c(g,r-1)]-o[c(g,r+1)])*e*.5,p=Math.cos(3*a[f]),u=n(),v=1/Math.sqrt(1+d*d+m*m);l[4*f]=127.5+117*d*v+13*p+u*26,l[4*f+1]=127.5+117*m*v+13*Math.sin(3*a[f])+u*26,l[4*f+2]=91+o[f]*257+38*v+p*8+u*31,l[4*f+3]=i[f]*142+u*60+38}return new Uint8Array(l.buffer)}let Yt;function $t(e){return Yt??=e??jt()}function Xt(){const e=new de($t(),C,C);return e.name="Wool loops",e.wrapS=e.wrapT=ge,e.minFilter=he,e.magFilter=pe,e.anisotropy=4,e.generateMipmaps=!0,e.needsUpdate=!0,e}let ae=null,oe=0;function Ee(e,t,o){!!t.value!==o&&(o?(t.value=ae??=Xt(),oe++,e.defines.CLOTH_WOOL=1):(t.value=null,delete e.defines.CLOTH_WOOL,oe--,oe===0&&(ae.dispose(),ae=null)),e.needsUpdate=!0)}const X=new WeakMap,re=new Map,Be="/stockings/stocking-weave.png",Ge="/stockings/stocking-folds.png",me=new Map(ue.flatMap(([e])=>Ue(e,2)).map(e=>[e.key,e])),Zt=["none","strain","contact","damage"];function ye(e){return X.get(e)?.uniforms}const G=new WeakMap;function Me(e){const t=new ot({...Et(e),clipping:!0,uniforms:{knitDensity:{value:new R},knitOptions:{value:new R},knitMask:{value:null},knitMaskSet:{value:!1},knitOpacity:{value:null},knitOpacitySet:{value:!1},referencePosition:{value:new K},nearDistance:{value:0},farDistance:{value:1}}});return t.depthPacking=it,t}function Jt(e,t,o,a,i,s,n){const c=G.get(t),h=n?t.material[n.materialIndex]:t.material,{uniforms:l}=s,r=ye(h);if(c.active&&r?.g_knitVersion.value===2&&!r.g_diagnostic.value){const g=fe.degToRad(r.g_rotation.value),f=r.g_mapScale.value;l.knitDensity.value.set(h.opacity,r.g_frostBodyCoverage.value,r.g_frostFootCoverage.value,r.g_thinningStretch.value),l.knitOptions.value.set(r.g_regionFoot.value,+r.g_tensionMode.value,f*Math.cos(g),f*Math.sin(g)),l.knitMask=r.g_footMask,l.knitMaskSet=r.g_footMaskSet,l.knitOpacity=r.g_opacityMap,l.knitOpacitySet=r.g_opacityMapSet}else l.knitDensity.value.x=0;s===t.customDistanceMaterial&&(l.referencePosition.value.setFromMatrixPosition(a.matrixWorld),l.nearDistance.value=a.near,l.farDistance.value=a.far),s.uniformsNeedUpdate=!0}function Qt(e){const t=new at;return t.index=e.index,t.attributes=e.attributes,t.groups=e.groups,t.drawRange=e.drawRange,e.boundingSphere||e.computeBoundingSphere(),e.boundingBox||e.computeBoundingBox(),t.boundingSphere=e.boundingSphere,t.boundingBox=e.boundingBox,t}function wa(e,t){let o=!1;for(const i of e.material){const s=ye(i);if(s?.g_knitVersion.value!==2)continue;const n=!!t&&!s.g_diagnostic.value;i.forceSinglePass===n&&(i.forceSinglePass=!n,i.needsUpdate=!0),n&&i.opacity>0&&(o=!0)}let a=G.get(e);o&&!a&&(a={before:e.onBeforeShadow,surface:e.geometry,lifted:Qt(e.geometry)},G.set(e,a),e.customDepthMaterial=Me(_e.depth),e.customDistanceMaterial=Me(_e.distanceRGBA),e.onBeforeShadow=Jt),a&&(a.active=o,e.geometry=o?a.lifted:a.surface),e.castShadow=o}function ba(e){const t=G.get(e);t&&(e.castShadow=!1,e.onBeforeShadow=t.before,e.geometry=t.surface,t.lifted.attributes={},t.lifted.index=null,t.lifted.dispose(),G.delete(e),e.customDepthMaterial.dispose(),e.customDistanceMaterial.dispose(),e.customDepthMaterial=e.customDistanceMaterial=void 0)}function ea(){const e={g_pullEdges:{value:new Float32Array(256)},g_pullRect:{value:new R},g_pullViewport:{value:new R},g_pullCount:{value:0},g_pullFade:{value:0},g_builtinWeave:{value:!1},g_tearTable:{value:null},g_tearAtlas:{value:null},g_tearRange:{value:new nt},g_ribbon:{value:!1},g_regionFoot:{value:0},g_regionBand:{value:!1},g_legOpacity:{value:-1},g_diagnostic:{value:0},g_kind:{value:0},g_woolLoops:{value:null},g_twill:{value:null},g_knitVersion:{value:1}};for(const[t,o]of me){const a="g_"+t;let i=o.default;o.type==="texture"&&(i=null,e[a+"Set"]={value:!1}),o.type==="color"&&(i=new Re(i)),e[a]={value:i}}return e}const Z=new Set;let se=!1;function Te(){se=!1;const e=[...Z],t=new Set;Z.clear();for(const{state:o,resource:a,apply:i}of e)!a.listeners.has(i)||!o.refresh||t.has(o.refresh)||(t.add(o.refresh),o.refresh())}function ta(e){Z.add(e),!se&&(se=!0,typeof requestAnimationFrame=="function"?requestAnimationFrame(Te):queueMicrotask(Te))}function We(e,t){const o=e.images.get(t);if(!o)return;Z.delete(o),e.images.delete(t);const{resource:a,apply:i}=o;a.listeners.delete(i),a.listeners.size||(re.delete(a.id),a.texture.dispose()),e.uniforms["g_"+t].value=null,e.uniforms["g_"+t+"Set"].value=!1}function Le(e,t,o){if(e.precompile||o===e.images.get(t)?.uri||(We(e,t),!o||typeof Image>"u"))return;const a=t==="colorMap"||t==="emissionMap",i=(a?"color:":"data:")+o;let s=re.get(i);if(!s){const h=new Image,l=new Qe(h);l.colorSpace=a?et:tt,l.wrapS=l.wrapT=ge,l.anisotropy=4,s={id:i,texture:l,listeners:new Set,ready:!1},re.set(i,s),h.onload=()=>{if(s.listeners.size&&!(o!==Ge&&o!==Be&&(h.naturalWidth>512||h.naturalHeight>512))){s.ready=!0,l.needsUpdate=!0;for(const r of s.listeners)r(!0)}},h.src=o}const n=h=>{e.uniforms["g_"+t].value=s.texture,e.uniforms["g_"+t+"Set"].value=!0,h&&e.refresh&&ta(c)},c={state:e,resource:s,uri:o,apply:n};s.listeners.add(n),e.images.set(t,c),s.ready&&n(!1)}function aa(e,t){if(!e.settings||t?.shader!==e.shader||t?.knitVersion!==e.previous.knitVersion)return!0;for(const o of Ue(e.settings.shader,e.settings.knitVersion))if(t?.[o.key]!==e.previous[o.key])return!0;return!1}function oa(e,t,o={}){const a=X.get(e);if(!a)return e;const{uniforms:i}=a;o.refresh&&(a.refresh=o.refresh),i.g_ribbon.value=o.type==="ribbon";const s=i.g_regionBand.value;o.region!=null&&(i.g_regionFoot.value=["foot","heel","toe"].includes(o.region)?1:0,i.g_regionBand.value=o.region==="band"),i.g_legOpacity.value=Number.isFinite(o.legOpacity)?o.legOpacity:-1;const n=Math.max(0,Zt.indexOf(o.diagnostic)),c=o.type==="stocking"?"hosiery":"woven",h=a.fallback!==c||s!==i.g_regionBand.value||aa(a,t);if(!h&&i.g_diagnostic.value===n)return e;if(h){const m=ft(t,c);a.shader=t?.shader,a.previous={...t},a.settings=m,a.fallback=c;const{shader:p,color:u,roughness:v,metalness:y,opacity:x}=m,_=o.type==="stocking"&&p==="hosiery";_!==!!e.defines.CLOTH_STOCKING&&(_?e.defines.CLOTH_STOCKING=1:delete e.defines.CLOTH_STOCKING,e.needsUpdate=!0);const w=q&&_&&!i.g_regionBand.value&&!m.weaveNormalMap;i.g_builtinWeave.value=w;const b=q&&dt(o.type,o.region??e.name,p)&&!m.wrinkleMap;b!==!!e.defines.CLOTH_STOCKING_FOLDS&&(b?e.defines.CLOTH_STOCKING_FOLDS=1:delete e.defines.CLOTH_STOCKING_FOLDS,e.needsUpdate=!0),i.g_knitVersion.value=m.knitVersion??1;const k=m.knitVersion===2;k!==!!e.defines.CLOTH_KNIT&&(k?e.defines.CLOTH_KNIT=1:delete e.defines.CLOTH_KNIT,e.forceSinglePass=k,e.needsUpdate=!0);const M=a.interlock&&p==="jersey";if(M!==!!e.defines.CLOTH_INTERLOCK&&(M?e.defines.CLOTH_INTERLOCK=1:delete e.defines.CLOTH_INTERLOCK,e.needsUpdate=!0),e.color.set(u),e.roughness=v,e.metalness=y,e.opacity=x,i.g_kind.value=ue.findIndex(([S])=>S===p),He(e,i.g_twill,a.pleated&&p==="woven"||a.couture&&["satin","woven","jersey","velvet"].includes(p),a.couture),a.precompile&&p==="wool"?e.defines.CLOTH_WOOL=1:Ee(e,i.g_woolLoops,p==="wool"),a.swatch){const S=a.swatch.fabric===p?De(a.swatch.name):null;Le(a,"swatch",S)}for(const[S,T]of me){const F=b&&S==="wrinkleMap"?Ge:w&&S==="weaveNormalMap"?Be:m[S]??T.default;if(T.type==="texture"){const U="CLOTH_MAP_"+S;!!F!=!!e.defines[U]&&(F?e.defines[U]=1:delete e.defines[U],e.needsUpdate=!0),Le(a,S,F)}else T.type==="color"?i["g_"+S].value.set(F):i["g_"+S].value=F}}i.g_diagnostic.value=n;const l=a.settings,r=+(l.shader==="hosiery"||l.shader==="silk");e.defines.CLOTH_HOSIERY_SURFACE!==r&&(e.defines.CLOTH_HOSIERY_SURFACE=r,e.needsUpdate=!0);const g=!!r||l.shader==="lace",f=!n&&(g||l.opacity<1||!!l.opacityMap),d=l.twoSided===!1?Ze:Ae;return(e.transparent!==f||e.side!==d)&&(e.transparent=f,e.side=d,e.depthWrite=!f,e.needsUpdate=!0),e}function ka(e,t={}){const o=gt[t.type],a=o?.materialFor?.(t.region)??new Je({side:Ae});a.name=t.region||"Fabric",t.type==="stocking"&&(a.polygonOffset=!0,a.polygonOffsetUnits=-4),t.type==="stocking"&&t.region!=="band"&&(a.defines.CLOTH_TEAR=1),a.defaultAttributeValues={tearSupport:[0,0,0],occlusion:[0],ankleRest:[0,0,0],waleStrain:[0],knitMagnitude:[0],strain:[0],contact:[0],lift:[0],damage:[0],foot:[0],footBlend:[-1],edgeDistance:[1],toeClearance:[0],uv:[0,0]};const i=["suntunic","sunveil","sandTop","sandShorts"].includes(t.type)&&!["gold","jewel","snaps"].includes(t.region),s=i&&["sandTop","sandShorts"].includes(t.type),n={couture:i,interlock:s,pleated:!!t.pleated,precompile:t.precompile,uniforms:ea(),images:new Map},c=St(t.type,t.region,o);c&&De(c.name)&&(n.swatch=c,a.defines.CLOTH_SWATCH=1,["flannel","crepe","denim","fleece","woven"].includes(c.name)&&(a.defines.CLOTH_BUNDLES=1),Object.assign(n.uniforms,{g_swatch:{value:null},g_swatchSet:{value:!1},g_sampleProperties:{value:new R(...c.params)}}));const h=o?.regions[t.region]?.material?.metalness>.4&&["hardware","eyelets","snaps"].includes(t.region)&&t.type!=="eyeletBelt";return X.set(a,n),h&&(a.defines.CLOTH_TRIM=1),a.defines.CLOTH_HOSIERY_SURFACE=0,a.customProgramCacheKey=()=>"ultrahuman-fabric-v1",a.onBeforeCompile=l=>{pt(l),qt(l,n.uniforms,me,ue),h&&ht(l)},a.addEventListener("dispose",()=>{He(a,n.uniforms.g_twill,!1),Ee(a,n.uniforms.g_woolLoops,!1);for(const l of n.images.keys())We(n,l);X.delete(a),n.refresh=null}),oa(a,e,t),o?.finish?.(a,t.region,t),a}const ia="/stockings/stocking-tears.bin",A=new Set,Fe=new WeakMap;let L,V,xe,z,N;function Ke(e){if(e!==L){L!==z&&L!==N&&L.dispose(),L=e;for(const t of A)for(const o of t.slots)o.g_tearAtlas.value=L}}const na=new ct,Oe=new B;function Sa(e,t,o){if(z&&N){const a=t*Math.abs(e.projectionMatrix.elements[5])*.5/(e.isPerspectiveCamera?Math.max(e.near,o-.32):1);let i=!e.userData.studioViewport;for(const s of A){const n=s.mesh;if(!(n?.geometry.boundingBox&&!s.editing&&(Oe.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(n.matrixWorld),!na.setFromProjectionMatrix(Oe).intersectsBox(n.geometry.boundingBox)))&&(s.editing||a*s.extent>(L===z?320:440))){i=!0;break}}Ke(i?z:N)}return L?.image.width??0}function le(e,t,o){const a=new rt(e,t,t,o);return a.minFilter=he,a.magFilter=pe,a.generateMipmaps=!0,a.needsUpdate=!0,a}async function ra(e){try{const t=await fetch(ia,{signal:e.signal});if(!t.ok)throw Error("HTTP "+t.status);const o=new Uint8Array(await new Response(t.body.pipeThrough(new DecompressionStream("deflate"))).arrayBuffer());if(e!==V)return;if(o.length!==8*1024*1024*4)throw Error("Invalid stocking mask size");Pe(o),Ke(z=le(o,1024,8));for(const a of A)a.refresh?.();return kt(o,1024,()=>new Promise(a=>setTimeout(()=>a(e===V),0))).then(a=>{if(!(!a||e!==V)){N=le(a,512,8);for(const i of A)i.refresh?.()}}),!0}catch(t){e.signal.aborted||console.error("Stocking detail failed to load",t)}}function qe(e){A.size||(L=le(j,128,7),V=new AbortController,xe=ra(V)),A.add(e)}function ce(e){if(A.delete(e)){e.table?.dispose();for(const t of e.slots)t.g_tearAtlas.value=t.g_tearTable.value=null,t.g_tearRange.value.set(0,0);if(!A.size){V.abort(),V=xe=null;for(const t of new Set([L,z,N]))t?.dispose();L=z=N=null,Pe(null)}}}async function Ca(e,t){if(!e.some(a=>a.damageBake?.generator===2))return t();const o={slots:[]};qe(o);try{if(!await xe)throw Error("Stocking tear artwork is unavailable. Reload the editor before exporting.");return t()}finally{ce(o)}}function Ma(e,t,o,a){if(!q||typeof document>"u"||!t)return;let i=Fe.get(e);if(i&&(i.mesh=a),i?.runs===t)return;if(!t.some(c=>c.pattern)){i&&(i.runs=t,ce(i));return}i||(i={slots:e.map(ye),refresh:o,mesh:a},Fe.set(e,i),e[0].addEventListener("dispose",()=>ce(i))),i.runs=t,i.editing=t.some(c=>c.preview),i.extent=t.reduce((c,h)=>h.pattern?Math.max(c,1/h.uAxis.length(),1/h.vAxis.length()):c,0),A.has(i)||(qe(i),i.table=new de(new Float32Array(we*16),4,we,st,lt));const s=i.table.image.data;let n=0;for(let c=0;c<e.length;c++){const h=n,l=i.slots[c];for(const r of t){if(!r.pattern||r.region!==e[c].name)continue;const g=n++*16;r.center.toArray(s,g),s[g+3]=r.depth,r.uAxis.toArray(s,g+4),s[g+7]=r.u,r.vAxis.toArray(s,g+8),s[g+11]=r.v,s[g+12]=r.pattern.hole,s[g+13]=r.pattern.run,s[g+14]=r.runScale,s[g+15]=r.preview?-r.progress:r.kind==="opening"?1:r.progress}l.g_tearTable.value=i.table,l.g_tearAtlas.value=L,l.g_tearRange.value.set(h,n)}i.table.needsUpdate=!0}export{mt as a,Ma as b,ka as c,ya as d,wa as e,xa as f,ba as g,ye as h,_a as i,Ca as j,ua as k,va as m,pa as n,ma as p,q as s,Sa as t,oa as u,$t as w};
