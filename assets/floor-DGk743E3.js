import{a as ue}from"./complexion-U4WFkQyL.js";import{a as de}from"./package-reader-BXardeGx.js";import me from"./tables-9rvbJaqB.js";import{a8 as ye}from"./fabric-BByhTvRw.js";import{t as W}from"./definitions-BIzs2yeh.js";import{O as q,x as L,aO as J,aP as he,aQ as pe,D as ge,V as ve,e as R,S as xe,M as x,y as K,c as k,W as we,ax as Q,h as be,C as Me}from"./three.core-CqgTY5tQ.js";const w=me["portrait/creator-eye-data.json"],X=Object.freeze(["Iris","Pupil","Cornea","Sclera"]),Y=Array.from({length:9},(e,t)=>"Iris00"+(t+1)),Ee=w.ranges,Z=w.reset,Se=w.initial,Be=w.stock,Ve=w.constants,Ge=e=>Y.indexOf(e)+1,Oe=e=>e==="right"?"EyeRight":"EyeLeft",We=e=>de("epic/eyes/"+e),Ce=e=>ye[String(e).replace(/^ue:/,"")]?.EyesSettings;function qe(e,t){return e.creatorEyes??Ce(t)??Se}const je=e=>e?.eyeSource==="creator"&&!!e.creatorEyes,Fe={IrisPattern:Y,BlendMethod:["Radial","Structural"]},I=e=>{throw Error("Invalid eye preset · "+e)};function Pe(e,t,r,a){const o=Ee[e]?.[t];return o?((!Number.isFinite(r)||r<o[0]-1e-6||r>o[1]+1e-6)&&I(t),r):Array.isArray(a)?((!Array.isArray(r)||r.length!==4||!r.every(s=>Number.isFinite(s)&&s>=0&&s<=32))&&I(t),[...r]):((typeof a=="boolean"?typeof r!="boolean":!Fe[t]?.includes(r))&&I(t),r)}function T(e){return Object.fromEntries(X.map(t=>[t,Object.fromEntries(Object.entries(Z[t]).map(([r,a])=>[r,Pe(t,r,e?.[t]?.[r],a)]))]))}function U(e){return{EyeLeft:T(e?.EyeLeft),EyeRight:T(e?.EyeRight)}}function Je(e,t,r,a){const o=e[Oe(t)],s=T({...o,[r]:{...o[r],...a}});return{EyeLeft:t==="right"?e.EyeLeft:s,EyeRight:t==="left"?e.EyeRight:structuredClone(s)}}function Ke(e,t){return["EyeLeft","EyeRight"].every(r=>X.every(a=>Object.keys(Z[a]).every(o=>{const s=e[r][a][o],c=t[r][a][o];return o==="Tint"&&!e[r][a].bUseCustomTint?!0:Array.isArray(s)?s.every((d,f)=>d===c[f]):s===c})))}const ee=(e,t)=>({format:"humanoit.eyes/1",name:String(t).slice(0,72),eyes:U(e)});function ze(e){const t=typeof e=="string"?JSON.parse(e):e;return(!["humanoit.eyes/1","ultrahuman.eyes/1"].includes(t?.format)||typeof t.name!="string")&&I("Choose an eye settings JSON file."),ee(t.eyes,t.name)}const Re=[["eyeInnerColor","Inner color","#c5843e"],["eyeInnerMix","Inner pigment",0],["eyeFibres","Radial fibres",50],["eyeFractal","Fractal detail",50],["eyeCrypts","Crypt depth",50],["eyeFurrows","Contraction furrows",50],["eyeRelief","Surface relief",50],["eyeRotation","Iris rotation",0,360],["eyeSeed","Pattern seed",0,99999]].map(([e,t,r,a=100])=>({id:e,label:t,default:r,min:0,max:a,step:1})),p=Object.fromEntries([...ue.filter(e=>e.group==="Eyes"),...Re].map(e=>[e.id,e])),ke=[...Object.keys(p),"eyeSides","eyeSource","creatorEyes"],te=["eyeIrisDepth","eyeWetness"],Ie=(e,t)=>e.eyeSides?.[t]?{...e,...e.eyeSides[t]}:e;function H(e,t,r,a){if(t==="both"){e[r]=a;for(const o of Object.values(e.eyeSides||{}))delete o[r]}else{const o=e.eyeSides??={},s=o[t]??={};s[r]=a}}function _(e,t){if(!e||typeof e!="object"||Array.isArray(e))throw Error("Invalid eye settings");const r={};for(const a of t){const o=e[a],s=p[a];if(typeof s.default=="string"?!/^#[a-f\d]{6}$/i.test(o):!Number.isFinite(o)||o<s.min||o>s.max)throw Error("Invalid eye setting · "+s.label);r[a]=o}return r}function Qe(e){return Object.fromEntries(Object.entries(e).map(([t,r])=>{if(!["left","right"].includes(t))throw Error("Invalid eye side");return[t,_(r,Object.keys(p).filter(a=>Object.hasOwn(r,a)))]}))}const N="humanoit.procedural-eyes/1";function He(e,t){const r=je(e),a=r?te:Object.keys(p),o=c=>{const d=Ie(e,c);return Object.fromEntries(a.map(f=>[f,d[f]??p[f].default]))};return{...r?ee(e.creatorEyes,t):{format:N,name:t.slice(0,72)},left:o("left"),right:o("right")}}function Xe(e){const t=typeof e=="string"?JSON.parse(e):e,r=[N,"ultrahuman.procedural-eyes/1"].includes(t?.format);if(typeof t?.name!="string")throw Error("Choose an eye settings JSON file.");const a=r?{format:N,name:t.name.slice(0,72)}:ze(t);if(!r&&!t.left&&!t.right)return a;const o=r?Object.keys(p):te;return{...a,left:_(t.left,o),right:_(t.right,o)}}function Ye(e,t){e.eyeSource=t.eyes?"creator":"studio",t.eyes&&(e.creatorEyes=U(t.eyes));for(const[r,a]of Object.entries(t.left||{}))H(e,"both",r,a),a!==t.right[r]&&H(e,"right",r,t.right[r])}function De(e,t){const r=[];for(const a of e.children)if(a.visible){if(a===t?.group)for(const o of a.children){if(!o.visible)continue;const s=t.items.find(c=>c.id===o.userData.previewGarmentId);W[s?.type]?.slot==="feet"&&r.push(o.geometry)}else if(W[a.userData.ultrahumanGarment?.type]?.slot==="feet")for(const o of a.children)o.visible&&o.isMesh&&r.push(o.geometry)}return r}function Ze(e,t,{closeUp:r=!1,key:a}={}){const o=r?1.9:3.7,s=r?1536:768,c=y=>new we(y,y,{minFilter:Q,magFilter:Q,depthBuffer:!1}),d=c(s),f=c(s),b=c(s),D=c(s/2),M=new q(-o/2,o/2,o/2,-o/2,.01,5);M.position.set(0,3,0),M.up.set(0,0,-1),M.lookAt(0,0,0);const E=new L({side:ge,transparent:!0,blending:pe,blendEquation:he,blendSrc:J,blendDst:J,depthWrite:!1,depthTest:!1,vertexShader:`varying float h; void main(){
      vec4 w=modelMatrix*vec4(position,1.0);h=max(0.,w.y);
      gl_Position=projectionMatrix*viewMatrix*w;
    }`,fragmentShader:`varying float h;
      void main(){gl_FragColor=vec4(exp(-h*${r?210:48}.),exp(-h*3.65),exp(-h*${r?"22.0":"7.5"}),0.);}`}),h=E.clone(),g=new ve;h.uniforms.slope={value:new R},h.vertexShader=`uniform vec2 slope;
    varying float h;
    void main(){
      vec4 w=modelMatrix*vec4(position,1.);
      h=max(0.,w.y);
      w.xz-=slope*h;
      gl_Position=projectionMatrix*viewMatrix*w;
    }`,h.fragmentShader=`varying float h;
    void main(){gl_FragColor=vec4(0.,0.,0.,exp(-h*1.85));}`;const l=new xe,A=new x(void 0,E);A.frustumCulled=!1,l.add(A);const re=new q(-1,1,1,-1,0,1),S=new L({uniforms:{image:{value:null},d:{value:new R}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D image;uniform vec2 d;varying vec2 v;
    void main(){vec4 col=vec4(0.);float sum=0.;
      for(int i=-12;i<=12;i++){
        float x=float(i)/12.;float w=exp(-4.*x*x);
        col+=w*texture2D(image,v+x*d);
        sum+=w;
      }
      gl_FragColor=col/sum;
    }`}),$=new x(new K(2,2),S),m=new L({uniforms:{nearMap:{value:b.texture},farMap:{value:D.texture},deep:{value:1},guides:{value:1},shoes:{value:!1},keyShadow:{value:0},center:{value:new R},radius:{value:new R}},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetUnits:1,vertexShader:`varying vec2 v;
      varying float sweep;
      varying float fade;
      uniform bool shoes;
      uniform vec2 center,radius;
      void main(){
        v=uv;
        vec4 point=modelViewMatrix*vec4(position,1.);
        float pitch=viewMatrix[1].z;
        sweep=shoes&&isOrthographic?1.-smoothstep(0.,.17,pitch):0.;
        fade=mix(1.,smoothstep(-.035,0.,pitch),sweep);
        vec2 axis=vec2(viewMatrix[0].z,viewMatrix[2].z);
        float depth=modelViewMatrix[3].z-point.z+dot(axis,center);
        float pivot=dot(abs(axis),radius)*.36;
        point.y+=sweep*(.0015+.047*(depth+pivot)+.20*max(0.,depth)*max(0.,depth));
        // In an elevation the whole receiver can overlap the farther foot.
        // Move it behind the subject without changing its ortho projection.
        point.z-=sweep*${o};
        gl_Position=projectionMatrix*point;
      }`,fragmentShader:`varying vec2 v;
      varying float sweep;
      varying float fade;
      uniform sampler2D nearMap,farMap;uniform float deep,guides,keyShadow;
      void main(){
        vec2 p=(v-.5)*${o};
        float r=length(p);
        vec4 t=texture2D(nearMap,v);
        vec4 f=texture2D(farMap,v);
        float shadow=clamp(${r?".61*t.r+.19*t.b+.14*f.g":".84*t.r+.34*t.b+.59*f.g"},0.,.97);
        if(sweep>0.){
          // At grazing angles many centimetres of ground collapse into a
          // pixel. Filter along that axis. The ratio of height falloffs
          // distinguishes a raised sole from partial coverage at its edge.
          vec2 d=vec2(viewMatrix[0].z,-viewMatrix[2].z)*(.042/${o});
          vec4 soft=.32*t+.22*(texture2D(nearMap,v+d)+texture2D(nearMap,v-d))
            +.12*(texture2D(nearMap,v+2.*d)+texture2D(nearMap,v-2.*d));
          float pressure=clamp(t.r/max(.001,t.g),0.,1.);
          float contact=min(.96,.75*soft.r*pressure+.28*soft.b+.63*f.g);
          float projected=mix(f.a,soft.a,.45*smoothstep(.015,.24,f.g));
          shadow=mix(shadow,contact+keyShadow*projected*(1.-contact),sweep);
        }
        float glow=exp(-dot(p,p)*1.65);
        vec3 dark=mix(vec3(.62,.64,.71),vec3(.024,.028,.045),deep);
        vec3 lit=mix(vec3(.92,.94,.98),vec3(.71,.76,.84),deep);
        float a=exp(-dot(p,p)*mix(1.95,1.6,deep))*(.4+.36*deep);
        vec3 base=mix(dark,lit,glow);
        float grid=1.-smoothstep(0.,.6*fwidth(r)+.0005,abs(r-.676));
        float ring=guides*(1.-sweep)*.22*grid;
        float opacity=1.-(1.-a)*(1.-ring)*(1.-shadow);
        vec3 result=mix(base,lit,ring/(ring+a+.00001));
        result=mix(result,vec3(.035,.035,.064),shadow/max(.0001,opacity));
        gl_FragColor=vec4(result,fade*opacity*smoothstep(0.,.24,${r?.91:1.8}-r));
      }`}),u=new x(new K(o,o,48,48),m);u.rotation.x=-Math.PI/2,u.position.y=r?0:-.0015,u.renderOrder=-2,t.add(u);const oe=u.position.y,O=new k,ae=new k;function se(y,B,ne){A.geometry=y;const v=B?De(B,ne):[];for(;l.children.length>v.length+1;)l.remove(l.children.at(-1));let C=0;O.makeEmpty();for(const[n,i]of v.entries()){const P=l.children[n+1];if(P)P.geometry=i;else{const z=new x(i,E);z.frustumCulled=!1,l.add(z)}O.union(ae.setFromBufferAttribute(i.attributes.position)),C=Math.min(C,O.min.y-Math.max(0,y.boundingBox.min.y))}if(u.position.y=C+oe,l.position.y=-C,m.uniforms.shoes.value=!!v.length,v.length){const{min:n,max:i}=O;m.uniforms.center.value.set((n.x+i.x)/2,(n.z+i.z)/2),m.uniforms.radius.value.set((i.x-n.x)/2,(i.z-n.z)/2)}const j=m.uniforms.keyShadow;if(j.value=0,v.length&&a){g.subVectors(a.position,a.target.position).normalize();const n=Math.max(.2,g.y);h.uniforms.slope.value.set(g.x/n,g.z/n),j.value=.54*be.smoothstep(g.y,0,.35)*Math.min(1,a.intensity/2)}for(const n of l.children){let i=n.children[0];!i&&j.value&&(i=new x(n.geometry,h),i.frustumCulled=!1,n.add(i)),i&&(i.visible=j.value>0,i.geometry=n.geometry)}const ce=e.getRenderTarget(),fe=e.getClearAlpha(),le=e.getClearColor(new Me);e.setClearColor(0,0),e.setRenderTarget(d),e.render(l,M);function F(n,i,P,z){S.uniforms.image.value=n.texture,S.uniforms.d.value.set(P/o,z/o),e.setRenderTarget(i),e.render($,re)}const V=r?.007:.03,G=r?.145:.278;F(d,f,V,0),F(f,b,0,V),F(b,f,G,0),F(f,D,0,G),e.setRenderTarget(ce),e.setClearColor(le,fe)}function ie(){u.removeFromParent();for(const y of[u.geometry,$.geometry,E,h,S,m,b,f,D,d])y.dispose()}return{floor:u,surface:m,refresh:se,destroy:ie}}export{Ke as a,Be as b,je as c,We as d,ke as e,Se as f,U as g,p as h,Ie as i,Oe as j,Y as k,Ye as l,He as m,Ce as n,te as o,H as p,qe as q,Xe as r,Ee as s,Je as t,Qe as u,Ze as v,De as w,Ge as x,Ve as y};
