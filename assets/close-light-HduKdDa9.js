import{S as N}from"./three.module-BNBZbrhO.js";import{C as L,e as M,w as U,h,aJ as R,ax as j,aa as Y}from"./three.core-CqgTY5tQ.js";function Q(e){const{camera:t,mapSize:i}=e;return .1*Math.tan(18*Math.PI/180)*i.x/(t.right-t.left)}const D="#include <shadowmap_pars_fragment>",V=`
#if defined(USE_SHADOWMAP) && defined(SHADOWMAP_TYPE_PCF_SOFT) && !defined(USE_REVERSED_DEPTH_BUFFER)
float studioVisibility(sampler2D depths,vec2 size,float strength,float bias,float radius,vec4 lightSpace){
  if(radius<=1.)return getShadow(depths,size,strength,bias,radius,lightSpace);
  vec3 uvz=lightSpace.xyz/lightSpace.w;
  vec3 dx=dFdx(uvz),dy=dFdy(uvz);
  if(any(lessThan(uvz,vec3(0.)))||any(greaterThan(uvz,vec3(1.))))return 1.;
  // Fit the receiver's own tangent plane in light space so an inclined
  // fold doesn't appear to cast a distant shadow onto itself.
  float det=dx.x*dy.y-dy.x*dx.y;
  vec2 slope=vec2(dx.z*dy.y-dy.z*dx.y,dx.x*dy.z-dy.x*dx.z);
  slope=clamp(slope*sign(det)/max(abs(det),1.e-12),vec2(-.48),vec2(.48));
  uvz.z+=bias;
  vec2 unit=1./size;
  const mat2 turn=mat2(-.737369,.675490,-.675490,-.737369);
  // Stable, interleaved sample directions. The projected disk grows
  // with distance to the mean blocker in the key's 0.1–10 m depth range.
  float a=6.2831853*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  vec2 dir=vec2(cos(a),sin(a));
  vec2 blockers=vec2(0.);
  for(int i=0;i<14;i++){
    float t=float(i)/13.;
    vec2 d=dir*unit*(1.8*radius*t*t);
    float z=unpackRGBAToDepth(texture2D(depths,uvz.xy+d));
    float gap=uvz.z+dot(slope,d)-z;
    // Nearby contact shadows should not spread sideways across a gap.
    float weight=smoothstep(.00005,.00032,gap)*smoothstep(.3,1.,gap*99./max(.01,1.8*t*t));
    blockers+=vec2(gap,1.)*weight;
    dir=turn*dir;
  }
  if(blockers.y<.01)return getShadow(depths,size,strength,0.,1.,vec4(uvz,1.));
  float spread=min(2.2,99.*blockers.x/blockers.y)*radius;
  if(spread<1.45)return getShadow(depths,size,strength,0.,1.,vec4(uvz,1.));
  float visible=0.;
  for(int i=0;i<32;i++){
    vec2 d=dir*unit*spread*sqrt((float(i)+.5)/32.);
    visible+=texture2DCompare(depths,uvz.xy+d,uvz.z+dot(slope,d));
    dir=turn*dir;
  }
  return mix(1.,visible/32.,strength);
}
#define getShadow studioVisibility
#endif
`;function Z(e){e.fragmentShader=e.fragmentShader.replace(D,D+`
`+V)}const K=[["keyFlagAngle","Flag rotation",-180,180,0,"°",.5],["keyFlagDepth","Flag depth",0,100,25,"%",.1],["keyFlagLength","Flag length",1,100,100,"%",.1],["keyFlagShift","Flag shift",-50,50,0,"%",.1],["keyFlagFeather","Flag feather",1,50,10,"%",.1]].map(([e,t,i,a,n,s,r])=>({id:e,label:t,min:i,max:a,default:n,unit:s,step:r})),f=256,k=e=>h.smoothstep(e,-.5,.5);function H(){const e=new R(new Uint8Array(f*f*4),f,f);return e.minFilter=e.magFilter=j,e.name="Key flag",e.userData.keyFlag={axis:new U,ends:new M,tint:new L},e}function z(e){e.map?.userData.keyFlag&&(e.map.dispose(),e.map=null)}function W(e,t,i){if(t.keyFlag!==!0)return z(e);const a=e.map??=H(),n=a.userData.keyFlag,s=K.map(c=>{const g=t[c.id];return Number.isFinite(g)?h.clamp(g,c.min,c.max):c.default}),r=s.join(",")+i;if(r===n.signature)return;n.signature=r;const[d,l,o,_,O]=s,A=h.degToRad(d),x=Math.cos(A),F=Math.sin(A),{axis:u,ends:b,tint:y}=n;u.set(x,F,.5-.01*l,100/O),b.set(.01*(_-o*.5),.01*(_+o*.5)),y.set(i);const v=a.image.data;for(let c=0,g=0;c<f;c++)for(let S=0;S<f;S++){const C=(S+.5)/f-.5,E=(c+.5)/f-.5,I=x*C+F*E,T=x*E-F*C,w=k((I-u.z)*u.w)*k((T-b.x)*u.w)*k((b.y-T)*u.w);v[g++]=Math.round(255*(1-w*(1-y.r))),v[g++]=Math.round(255*(1-w*(1-y.g))),v[g++]=Math.round(255*(1-w*(1-y.b))),v[g++]=255}a.needsUpdate=!0}const B=`
#if NUM_SPOT_LIGHT_MAPS == 1
#define STUDIO_KEY_FLAG
uniform vec4 flagAxis;
uniform vec2 flagEnds;
uniform vec3 flagTint;
vec3 studioKeyFlag(vec2 uv){
  vec2 d=uv-.5;
  float u=dot(d,flagAxis.xy);
  float v=dot(d,vec2(-flagAxis.y,flagAxis.x));
  vec3 mask=smoothstep(vec3(-.5),vec3(.5),
    vec3(u-flagAxis.z,v-flagEnds.x,flagEnds.y-v)*flagAxis.w);
  return mix(vec3(1.),flagTint,mask.x*mask.y*mask.z);
}
#endif
`;function ee(e){const t={flagAxis:{value:new U},flagEnds:{value:new M},flagTint:{value:new L}};function i(n){const s=n?.map?.userData.keyFlag;!!s!=!!e.defines.USE_KEY_FLAG&&(s?e.defines.USE_KEY_FLAG=1:delete e.defines.USE_KEY_FLAG,e.needsUpdate=!0),s&&(t.flagAxis.value.copy(s.axis),t.flagEnds.value.copy(s.ends),t.flagTint.value.copy(s.tint))}function a(n){Object.assign(n.uniforms,t),e.defines.USE_KEY_FLAG&&(n.fragmentShader=B+n.fragmentShader.replace("#include <lights_fragment_begin>",N.lights_fragment_begin).replace("spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );",`
        #ifdef STUDIO_KEY_FLAG
        spotColor=vec4(studioKeyFlag(spotLightCoord.xy),1.);
        #else
        $&
        #endif`))}return{update:i,compile:a}}const p=(e,t,i,a)=>Number.isFinite(e)?h.clamp(e,t,i):a,m=e=>typeof e=="string"&&/^#[0-9a-f]{6}$/i.test(e),P=e=>Array.isArray(e)&&e.length===3&&[0,1,2].every(t=>Number.isFinite(e[t])),$=80,G={keyDiameter:[0,$],rimPower:[0,200],rimAngle:[-180,180],rimElevation:[-80,80],...Object.fromEntries(K.map(({id:e,min:t,max:i})=>[e,[t,i]]))};function q(e,t,i){const[a,n]=G[t];return p(e[t],a,n,i)}function te(e){for(const t of["keyColor","keyFlagColor","fillColor","rimColor","ambientColor","backdrop"])m(e[t])||delete e[t];for(const t of["keyTarget","fillTarget"])P(e[t])||delete e[t];e.keyFlag!==!0&&delete e.keyFlag,e.rimIndependent!==!0&&delete e.rimIndependent,e.polishStrip!==!0&&delete e.polishStrip;for(const t of Object.keys(G))Number.isFinite(e[t])?e[t]=q(e,t):delete e[t]}function ae(e,t){m(t)&&e.color.set(t)}function ie(e,t){m(t.ambientColor)&&(e.color.set(t.ambientColor),e.groundColor.copy(e.color))}function ne(e,t){const i=e.color;if(m(t.keyColor)&&i.set(t.keyColor),!Number.isFinite(t.keyWarmth)||!t.keyWarmth)return;const a=p(t.keyWarmth*.01,-1,1,0),n=i.r*(2**(.65*a)-1),s=i.b*(2**(-.91*a)-1),r=(.2126*n+.0722*s)/.7152,d=r>i.g?i.g/r:1;i.r+=n*d,i.b+=s*d,i.g=Math.max(0,i.g-r*d)}function re(e,t,i="key"){let a;function n(r){if(t.visible=r[i+"Spot"]!==!0,t.visible){a&&(a.visible=!1,z(a));return}a||(a=new Y,a.name="Studio close-up "+i,a.castShadow=t.castShadow,a.shadow.mapSize.set(1024,1024),a.shadow.normalBias=85e-5,e.add(a,a.target));const d=r[i+"Target"];P(d)?a.target.position.fromArray(d):a.target.position.copy(t.target.position);const l=p(r[i+"Distance"],25,300,60)*.01;if(a.visible=!0,a.position.subVectors(t.position,t.target.position).setLength(l).add(a.target.position),a.angle=h.degToRad(.5*p(r[i+"Cone"],8,144,48)),a.penumbra=p(r[i+"Feather"],0,100,12)*.01,a.color.copy(t.color),a.intensity=t.intensity*l*l,i==="key"&&W(a,r,m(r.keyFlagColor)?r.keyFlagColor:"#000000"),!a.castShadow)return;a.shadow.intensity=t.shadow.intensity;const o=a.shadow.camera;o.near=.02,o.far=l+3,a.shadow.bias=-6e-5*o.near*o.far/((o.far-o.near)*l*l),o.updateProjectionMatrix()}function s(){a&&(e.remove(a,a.target),z(a),a.shadow.dispose(),a=null)}return{update:n,dispose:s,get light(){return a?.visible?a:t}}}export{K as a,ee as b,ne as c,ae as d,re as e,$ as k,q as l,te as n,Z as r,Q as s,ie as t};
