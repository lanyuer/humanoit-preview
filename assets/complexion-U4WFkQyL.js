import{s as m,a as E,b as le,l as N,m as pe,c as K,p as ge,d as C,e as G,P as ce,g as y,r as we}from"./surface-BUKp_N9z.js";import{h as ee}from"./scalp-BdX5pO6u.js";import{a as xe,aJ as ye,ax as fe,at as de,aM as be,aL as te,aI as Me,a1 as Le,V as oe,C as H,e as ne,w as ie}from"./three.core-CqgTY5tQ.js";const Y=384,U=Y*Y*3;function Ve(t){if(t.length!==U)throw Error("Incorrect face map size");let e="";for(let n=0;n<U;n+=8192)e+=String.fromCharCode(...t.subarray(n,n+8192));return btoa(e)}function je(t){if(typeof t!="string"||t.length!==4*Math.ceil(U/3))throw Error("Invalid face map");const e=atob(t);if(e.length!==U)throw Error("Invalid face map length");const n=new Uint8Array(U);for(let s=0;s<U;s++)n[s]=e.charCodeAt(s);return n}function Oe(t,e){const{anchor:n,triangles:s,topology:{offsets:i,neighbors:o}}=t,a=e.tint.slice(),p=new Map;function L(l,d){for(let r=i[l];r<i[l+1];r++)d.add(o[r])}for(let l=0;l<n.length;l+=3){const d=Math.abs(n[l])*1e3-32,r=n[l+1]*1e3-1608;if(Math.abs(d)>25||Math.abs(r)>20||n[l+2]<.075)continue;const f=m(1.09,.43,(d/24)**2+(r/18)**2)*m(.075,.092,n[l+2]);if(f<=0)continue;const g=new Set;L(l/3,g);for(const h of[...g])L(h,g);g.delete(l/3),p.set(l,{i:l,mask:f,fan:[],samples:Array.from(g,h=>3*h)})}for(let l=0;l<s.length;l+=3)for(let d=0;d<3;d++){const r=p.get(3*s[l+d]);r&&r.fan.push(3*s[l+(d+1)%3],3*s[l+(d+2)%3])}const b=[...p.values()];let M;function c(l,d){const r=l?.anchor??n;if(M===r&&!d)return!1;M=r,d&&a.set(e.tint);for(const{i:f,fan:g,samples:h,mask:v}of b){let w=0,x=0,u=0;const B=r[f],R=r[f+1],T=r[f+2];for(let z=0;z<g.length;z+=2){const A=g[z],S=g[z+1],I=r[A]-B,W=r[A+1]-R,Q=r[A+2]-T,Z=r[S]-B,X=r[S+1]-R,_=r[S+2]-T;w+=W*_-Q*X,x+=Q*Z-I*_,u+=I*X-W*Z}let k=0;const O=Math.max(1e-12,Math.sqrt(w*w+x*x+u*u));for(const z of h){const A=r[z]-B,S=r[z+1]-R,I=r[z+2]-T,W=Math.sqrt(A*A+S*S+I*I+1e-10);k+=Math.max(0,(w*A+x*S+u*I)/(O*W)-.035)}const D=v*E(3.15*k/Math.max(1,h.length));a[f]=e.tint[f]*(1-.52*D),a[f+1]=e.tint[f+1]*(1-.68*D),a[f+2]=e.tint[f+2]*(1-.63*D)}return!0}return{tint:a,update:c}}const Fe=`
uniform vec2 eyeClosure;
float lidBand(float distanceToRim,float width){
  float q=distanceToRim/width;
  return exp(-q*q);
}
float lowerMargin(float x){
  float dx=x-34.;
  return 2.39+dx*dx*(.019+.002*smoothstep(35.,43.,x))-.34*(1.-smoothstep(23.,30.,x));
}
float wetMargin(vec3 p){
  float x=abs(p.x)*1000.,y=p.y*1000.-1600.;
  if(x<20.||x>46.||y<1.||y>9.||p.z<.094)return 0.;
  float line=lowerMargin(x)+.71;
  return lidBand(y-line,.45)*smoothstep(20.,25.,x)*(1.-smoothstep(42.,46.,x));
}
vec3 lidColour(vec3 p,vec4 detail){
  float x=abs(p.x)*1000.,y=p.y*1000.-1600.;
  if(x<18.||x>49.||y< -8.||y>22.||p.z<.086)return vec3(1.);
  float span=smoothstep(18.,25.,x)*(1.-smoothstep(42.,49.,x));
  float dx=x-33.;
  float upper=y-(13.4-.029*dx*dx+.024*dx);
  float lower=lowerMargin(x)-y;
  float grain=(detail.g-.5)*.39+(detail.a-.5)*.15;
  float roots=lidBand(upper-.19,.88)*(.86+.32*detail.g);
  // The upper skin turns back on itself over the tarsal plate.
  // Carry a soft contact shadow up onto the visible lip of that fold.
  float ridge=upper-4.07-.045*dx+grain;
  float fold=lidBand(ridge,.86)+.26*lidBand(ridge-1.1,1.28);
  float roll=lidBand(lower-2.56-.045*dx+grain,.96);
  float crease=lidBand(lower-3.76-.063*dx+grain,.32);
  float lashes=lidBand(lower-.32,.54)*smoothstep(23.,40.,x);
  // The fold flattens as the upper lid unrolls during a blink.
  float openLid=1.-smoothstep(.08,.97,p.x>0.?eyeClosure.x:eyeClosure.y);
  vec3 shadow=vec3(.87,1.13,1.06)*(2.25*roots+(.055+.695*openLid)*fold+.14*crease+.44*lashes);
  return exp(span*(vec3(.096,.061,.048)*roll-shadow));
}
`,he=512,ue=256,j=he*ue*4,Be=4*Math.ceil(j/3),$=t=>"lip1:"+t+":";function Pe(t,e){if(e!=="photo"&&e!=="generated")throw Error("Invalid lip map source");if(!(t instanceof Uint8Array)||t.length!==j)throw Error("Invalid lip map size");let n="";for(let s=0;s<j;s+=8192)n+=String.fromCharCode(...t.subarray(s,s+8192));return $(e)+btoa(n)}function me(t){const e=typeof t=="string"&&["photo","generated"].find(o=>t.startsWith($(o)));if(!e||t.length!==$(e).length+Be)throw Error("Invalid lip map");const n=t.slice($(e).length);if(!/[AEIMQUYcgkosw048]=$/.test(n)||/[^A-Za-z0-9+/]/.test(n.slice(0,-1)))throw Error("Invalid lip map encoding");const s=atob(n);if(s.length!==j)throw Error("Invalid lip map size");const i=new Uint8Array(j);for(let o=0;o<j;o++)i[o]=s.charCodeAt(o);return{bytes:i,source:e}}function qe(t){t.lipMap!=null&&me(t.lipMap);for(const n of["lipMapStrength","lipLowerMix","lipScattering","lipDefinition"]){const s=t[n];if(s!==void 0&&(!Number.isFinite(s)||s<0||s>100))throw Error("Invalid lip material value")}const e=t.lipLowerColor;if(e!==void 0&&(typeof e!="string"||!/^#[\da-f]{6}$/i.test(e)))throw Error("Invalid lower lip color")}const ze=[2878,6130,3104,6126,3103,6128,3087,6103,3088,6158,3122,6161,3091,6107,3092,6116,3093,6123,3094,6120,3100,6115,3096,6110,3097,6146,3107,6143,3108],Ce=[12104,21062,6163,21063,6155,21059,6151,21057,6094,21039,6096,21058,6099,21040,6089,21037,6085,21036,6087,21038,6093,21053,6137,21052,6139,21056,6133,21051,6135],se=[7826,4032,7786,4033,8693,4030,7783,4029,9124,3988,7712,3987,7820,4053,8751,3914,7603,3913,7600,3912],ae=[3953,7657,3952,7659,3954,9115,3936,7634,3935,8758,3933,7632,3929,7626,3899,7584,3900,8745,3895,7579];function V(t,e,n,s){let i=0;for(;i<e.length-2&&t[e[i+1]*3]*1e3<n;)i++;const o=e[i]*3,a=e[i+1]*3,p=pe(0,K(1,(n*.001-t[o])/(t[a]-t[o])));return N(t[o+s],t[a+s],p)*1e3-(s===1?1600:0)}function ve(t,e){return[V(t,Ce,e,1),V(t,ze,e,1)]}function Te(t,e,n){const s=G(ce*t*.877);return 23.6+5.08*s-1.41*t-1.48*ge(t,5)-e*(1.36+2.02*s)+n*(.46*C((t-.62)/.4)-.39*C((t-.13)/.27))}function Ae(t,e){return(2.37+1.06*e)*(.81+.22*G(ce*t))*(1-.746*m(.51,1.08,t))}function re(t,e,n,s,i){const o=le(t[e])*1e3,a=t[e+1]*1e3-1600,p=t[e+2]*1e3;if(a<-110||a>112||o>94||p<-35)return;let L=1,b=1,M=1;function c(l,d,r,f){L*=1+l*(d-1),b*=1+l*(r-1),M*=1+l*(f-1)}if(p>42){const l=y(o,a,43,-18,24,20),d=y(o,a,3,-31,17,13),r=y(o,a,32,7,21,11),f=y(o,a,32,.4,16,4),g=y(o,a,21,-73,37,25),h=.5+.5*G(o*.25+a*.31)*G(o*.43-a*.56);c(.73*l+.42*d,1.068,.787,.844),c(f,.884,.86,.96),c(r,.836,.755,.742),c(h*.042,1.07,.33,.46);const v=G(e*18.7254)*G(e*2.2813);c((.053+.047*l)*v,1.28,1.55,1.51);const w=m(-17,-57,a)*(1-m(57,78,o))*m(48,89,p),x=y(o,a,8,-53,24,6.4);c(K(1,w*.73+g*.29+x*.56)*n,.733,.819,.891);const u=(o-11.8)/42.2,B=pe(0,K(1,u)),R=(a-Te(B,n,Math.sign(t[e])))/(Ae(B,n)+.63),T=C(R*.88)*m(-.06,.12,u)*(1-m(.79,1.045,u));if(T>1e-4&&i.set(e,T),c(T,.217,.178,.172),c(y(o,a,35,14,16,3.85)*(1-.37*n),.607,.49,.52),a>1&&a<18&&o>16&&o<50){const k=V(t,se,o,1),O=V(t,se,o,2),D=C((a-k)/1.07)*C((p-O)/1.86)*m(17,23,o)*(1-m(45,48,o));c(D*(1-.26*n),.059,.042,.056);const z=V(t,ae,o,1),A=V(t,ae,o,2),S=C((a-z)/.71)*C((p-A)/1.15)*m(22,32,o)*(1-m(44,46,o)),I=C((a-z-.69)/.52)*C((p-A+.81)/.92);c(S,.52,.373,.355),c(I,1.091,.812,.83),c(y(o,a,19.4,5.8,3,1.85),.96,.45,.49),c(y(o,a,20.3,5.24,2.9,.53),.8,.62,.58),c(y(o,a,19.7,5.91,1.42,.43),1.19,1.12,1.1)}a<-46&&a>-81&&o<29&&p>96&&c(y(o,a,25.7,-64.9,3.1,1.94),.48,.37,.32),a>-47&&a<-22&&o<23&&c(y(o,a,17.4,-36,3.46,7),.87,.74,.716),c(y(o,a,0,-80,13,4),.87,.802,.795),c(y(o,a,45,40,19,35),.972,.92,.91)}if(o>67&&p<43){const l=y(p,a,7,-17,23,33)*m(69,85,o);c(l,1.018,.685,.623)}s[e]=L,s[e+1]=b,s[e+2]=M}function We(t){const e=new Float32Array(t.length).fill(1),n=e.slice(),s=e.slice(),i=[],o=[],a=new Map,p=new Map;for(let r=0;r<t.length;r+=3)if(t[r+1]>1.486){re(t,r,0,e,a),re(t,r,1,n,p);const f=t[r]*1e3,g=t[r+1]*1e3-1610,h=t[r+2]*1e3-10;if(g>-102&&le(f)<85){const v=Math.atan2(f,h),w=Math.atan2(g,Math.hypot(f,h)),x=m(-.071,.053,w-ee(v,!1)),u=m(-.08,.074,w-ee(v,!0))*(.24+.76*m(0,62,h));(x>0||u>0)&&o.push([r,x,u])}(e[r]!==1||n[r]!==1)&&i.push(r)}const L=Array.from(new Set([...a.keys(),...p.keys()])),b=[.217,.178,.172];let M,c,l;function d(r,f,g=68){if(r===M&&f===c&&l===g)return!1;M=r,c=f,l=g;for(const h of i)for(let v=h;v<h+3;v++)s[v]=N(e[v],n[v],r);for(const[h,v,w]of o){const x=1-.66*(f==="bun"?v:f==="crop"?w:0);for(let u=h;u<h+3;u++)s[u]=N(e[u],n[u],r)*x}if(g!==68){const h=Math.min(1.135,Math.max(0,g/68));for(const v of L)for(let w=0;w<3;w++){const x=(a.get(v)||0)*(b[w]-1),u=(p.get(v)||0)*(b[w]-1);s[v+w]=N(e[v+w]*(1+h*x)/(1+x),n[v+w]*(1+h*u)/(1+u),r)}}return!0}return d(.5),{tint:s,update:d}}function Ne(t){const e=t.anchor,n=new Float32Array(e.length);for(let s=0;s<n.length;s+=3){if(n[s]=-24,t.engine!=="epic"||s>=24049*3)continue;const i=Math.abs(e[s]*1e3),o=e[s+1]*1e3-1600,a=e[s+2]*1e3;if(i>=36||o>-42||o<-88||a<88)continue;const[p,L]=ve(e,i),b=-63.55-.04*i-.52*m(14,25,i)+.24*C((i-6)/4),M=o-b,c=M>0?p-b:b-L;n[s]=Math.min(p-o,o-L,25.5-i),n[s+1]=Math.max(-2,Math.min(2,M/Math.max(1.3,c))),n[s+2]=m(113-.023*i*i,123-.023*i*i,a)}return new xe(n,3)}async function $e(){const t=await fetch("/portrait/lip-scan/height.r8");if(t.status===404)return J(new Uint8Array(512*256).fill(128),te,"Vermilion · No scan");const e=new Uint8Array(await t.arrayBuffer());if(!t.ok||e.length!==512*256)throw Error("Expected a 512 × 256 lip height field");return J(e,te,"Vermilion relief · Infinite Scan")}function J(t,e,n){const s=new ye(t,he,ue,e);return s.name=n,s.magFilter=fe,s.minFilter=de,s.generateMipmaps=!0,s.anisotropy=4,s.needsUpdate=!0,s}function He(t){const e={value:t};let n;function s(i){if(n===i)return;let o=t;if(i!=null){const{bytes:a,source:p}=me(i);o=J(a,be,"Vermilion · "+p)}e.value!==t&&e.value.dispose(),e.value=o,n=i}return{uniform:e,update:s,dispose(){s(void 0),t.dispose()}}}const ke=`
uniform vec4 lipFinish;
uniform vec2 lipResponse; // light spread near contact and fold definition
uniform vec3 lowerLipTint;
uniform vec3 lipControls; // lower blend, custom chart present, chart strength
uniform sampler2D lipScan;
varying vec3 vLipBand;
float lipBorder(vec3 p){
  float x=abs(p.x)*1000.;
  float side=smoothstep(10.,25.,x);
  float lower=1.-smoothstep(-.4,.35,vLipBand.y);
  // Edge width is an art control, not an anatomical constant. The centre
  // of the bow can stay legible while the outer third dissolves into skin.
  float width=.94-.33*lipResponse.y+lipFinish.z*(6.15-2.55*lower+1.12*side);
  // At high softness let the bow diffuse further without washing out the lower rim.
  width+=smoothstep(.78,1.,lipFinish.z)*mix(1.55,-.32,lower)*(1.-.5*side);
  float limit=lipFinish.w*side*(1.24+1.45*lower);
  float d=vLipBand.x-limit+lipFinish.z*(.26+.87*lower)*(1.-side);
  return smoothstep(-.82*width,1.16*width,d)*(1.-lipFinish.w*smoothstep(17.,26.,x)*.87);
}
// Filter in the neutral frame. An RGBA8 chart uses signed height, pigment
// and roughness centred on byte 128. Alpha is linear wetness, not coverage.
vec4 sampleLipChart(vec3 p){
  vec2 uv=vec2(.5+p.x/.0508,.5-.5*vLipBand.y);
  vec2 du=dFdx(uv),dv=dFdy(uv);
  if(vLipBand.x<0.||vLipBand.z<=0.)return vec4(0.);
  vec4 field=textureGrad(lipScan,uv,du,dv)-vec4(vec3(128./255.),0.);
  float core=smoothstep(.025,.19,abs(vLipBand.y))*smoothstep(.0,2.7,vLipBand.x);
  if(lipControls.y<.5)
    return vec4(field.r*core*vLipBand.z*lipFinish.y*(1.-smoothstep(.014,.025,abs(p.x))),0.,0.,0.);
  // Only the height contribution follows the relief slider. No donor
  // sample is mixed in as the artist fades the captured surface.
  field*=lipControls.z*vLipBand.z*(1.-smoothstep(.020,.0254,abs(p.x)));
  field.r*=core*lipFinish.y;
  field.gba*=smoothstep(.0,1.5,vLipBand.x)*smoothstep(.015,.11,abs(vLipBand.y));
  return field;
}
// The screen direction perpendicular to the gradient of the lip band
// follows a row of grooves. Compare its 3D length on the template and
// on the deformed surface, independent of perspective and head rotation.
float lipSlopeGain(vec3 p,vec3 dx,vec3 dy){
  if(lipControls.y<.5)return 1.;
  vec2 along=vec2(dFdy(vLipBand.y),-dFdx(vLipBand.y));
  vec3 rest=dFdx(p)*along.x+dFdy(p)*along.y;
  vec3 posed=dx*along.x+dy*along.y;
  float stretch=sqrt((dot(posed,posed)+1.e-20)/(dot(rest,rest)+1.e-20));
  float weight=smoothstep(.0,2.7,vLipBand.x)*vLipBand.z*lipControls.z*lipFinish.y;
  return 1.+weight*clamp(1.35*(1.-stretch),-.56,.45);
}
float lipCoating(vec3 p){
  float rim=smoothstep(.09,1.15,abs(vLipBand.y));
  return lipBorder(p)*cosmetics.x*(1.-lipFinish.x*.85*rim);
}
vec3 colourLips(vec3 skin,vec3 p,vec4 detail,float separateAO,float pigment){
  float lip=lipBorder(p);
  float top=smoothstep(-.08,.2,vLipBand.y);
  float core=1.-smoothstep(.04,.84,abs(vLipBand.y));
  float tone=clamp(.61+.45*dot(skin,vec3(.59,.31,.1)),.48,1.1);
  // A thin, partially transmitting layer preserves the native colour
  // variation. Use a separate narrower region for the contact line.
  vec3 tissue=skin*mix(vec3(1.),mix(vec3(1.01,.52,.6),vec3(.94,.46,.54),top),lip);
  vec3 tint=mix(vermilionTint,lowerLipTint,(1.-top)*lipControls.x);
  vec3 dye=tint*tone*(1.+.22*(detail.g-.5)+.11*(detail.a-.5));
  dye*=mix(vec3(1.12,1.03,1.06),vec3(.91,.97,1.),top);
  // Finite-layer Kubelka–Munk composition. Artist RGB approximates
  // infinite-layer reflectance. Estimate channel optical depth from tint,
  // not a measured pigment concentration. At zero thickness R=0 and T=1.
  float coverage=lipCoating(p);
  vec3 Rinf=clamp(dye,.001,.985);
  vec3 attenuation=pow(vec3(1.-coverage),vec3(.48,.84,.71));
  vec3 denom=1.-Rinf*Rinf*attenuation*attenuation;
  vec3 reflectance=Rinf*(1.-attenuation*attenuation)/denom;
  vec3 transmittance=(1.-Rinf*Rinf)*attenuation/denom;
  vec3 result=reflectance+transmittance*transmittance*tissue/max(vec3(.001),1.-tissue*reflectance);
  result*=exp(-vec3(.38,1.18,.95)*lip*pigment);
  result*=1.+lip*vec3(.02,-.10,-.075)*core;
  // Tint the recessed, moist part of the fold. The actual opening and
  // its outline still come from the mesh, including for open-mouth poses.
  float recess=1.-smoothstep(.04,.38,abs(vLipBand.y));
  result*=1.-vec3(.48,.62,.57)*lip*recess*(1.-.29*vLipBand.z)*(1.-separateAO*vLipBand.z);
  return result;
}
`,Se={Skin:[["skinTexture","Texture",65],["skinRoughness","Roughness",52],["skinFlush","Flush",32],["skinFreckles","Freckles",8]],Eyes:[["eyeColor","Iris color","#845229"],["eyeIris","Iris size",50],["eyePupil","Pupil size",40],["eyeRing","Limbal ring",55],["eyeVeins","Veins",40],["eyeVesselReach","Vessel reach",65],["eyeIrisDepth","Iris depth",55],["eyeWetness","Wetness",62]],Brows:[["browColor","Brow color","#392322"],["browDensity","Density",68],["browLength","Brow length",0],["browSoftness","Brow softness",0]],Lips:[["lipColor","Lip color","#af565f"],["lipLowerColor","Lower lip color","#af565f"],["lipLowerMix","Lower lip mix",0],["lipTint","Tint",15],["lipGloss","Gloss",28],["lipGradient","Gradient tint",0],["lipFeather","Edge softness",60],["lipScattering","Light at the seam",0],["lipDefinition","Fold definition",0],["lipCorners","Corner fade",55],["lipFine","Lip relief",30],["lipMapStrength","Captured surface",100],["lipBounce","Lift baked lip shadows",0]],Nails:[["nailColor","Nail color","#edc5b7"],["nailTint","Polish",18]]},Re=Object.entries(Se).flatMap(([t,e])=>e.map(([n,s,i])=>({id:n,label:s,group:t,type:typeof i=="number"?"range":"color",min:0,max:100,step:1,default:i}))),P=Object.fromEntries(Re.map(t=>[t.id,t.default])),F=(t,e)=>E((Number.isFinite(t[e])?t[e]:P[e])*.01);function Ke(t){const e=t.anchor,n=new Float32Array(e.length/3*4);if(t.engine!=="epic")return n;const s=t.nailMask;if(s)for(let i=0;i<s.length;i++)n[i*4+3]=s[i];for(let i=0;i<Math.min(24049,e.length/3);i++){const o=Math.abs(e[3*i])*1e3,a=e[3*i+1]*1e3-1600,p=e[3*i+2]*1e3;if(a<-116||a>125)continue;let L=0,b=0,M=0;if(p>45){if(a<-45&&a>-84&&o<29&&p>90){const[r,f]=ve(e,o),g=Math.min(r-a,a-f),h=m(26.8,23.8,o);L=m(-1.12,.78,g)*h;const v=-63.39-.037*o+.22*Math.sin(.26*o),w=C((a-v)/1.65),x=m(124.1-.019*o*o,119-.021*o*o,p);b=L*Math.max(x,w)}const c=y(o,a,7.8,-34.2,6.2,3.65)*m(134,128,p)*m(1.9,4.1,o),l=Math.max(c,y(o,a,10.48,-37.33,4.75,3.15)*m(123.4,120,p)),d=y(o,a,19,5.7,2.85,2.45);b=Math.max(b,E(l*1.68)),M=.84*y(o,a,47,-18,24,19)+.61*y(o,a,5,-29,16,14)+.56*d}o>65&&p<51&&(M+=m(65,84,o)*y(p,a,8,-17,25,34)),n[i*4]=L,n[i*4+1]=b,n[i*4+2]=E(M)}return n}let Ie;const q=Y;function Ee(){const t=q,e=we(79193),n=new Uint8Array(t*t*4),s=new Float32Array(n.length);function i(o,a,p,L,b,M){for(let c=0;c<a;c++){const l=e()*t,d=e()*t,r=p+e()*(L-p),f=b*(.48+.52*e())*(M&&e()>.5?-1:1),g=Math.PI*e(),h=Math.cos(g),v=Math.sin(g),w=.87+.94*e(),x=Math.ceil(r*1.2);for(let u=Math.floor(d)-x;u<=d+x;u++)for(let B=Math.floor(l)-x;B<=l+x;B++){const R=((B-l)*h+(u-d)*v)/r,T=(-(B-l)*v+(u-d)*h)*w/r,k=R*R+T*T;if(k>=1)continue;const O=4*((u+t)%t*t+(B+t)%t)+o,D=o===2?1-m(.06,1,k):(1-k)*(1-k);s[O]+=D*f}}}i(0,13800,1.05,2.38,-.47,!1),i(0,3800,1.4,3.2,.17,!1),i(1,164,14,51,.27,!0),i(1,1800,2.8,14,.18,!0),i(2,142,2.4,7.8,.91,!1),i(2,294,1,3.4,.38,!1);for(let o=0;o<n.length;o+=4)n[o]=Math.round(E(.544+s[o]+.17*(e()-.5))*255),n[o+1]=Math.round(E(.5+s[o+1])*255),n[o+2]=Math.round(E(s[o+2])*255),n[o+3]=Math.round(e()*255);return n}function Ye(){const t=new Uint8Array(q*q*12);t.set(Ie??=Ee());const e=new Me(t,q,q,3);e.name="Dermal relief and pigment",e.wrapS=e.wrapT=Le,e.generateMipmaps=!0,e.magFilter=fe,e.minFilter=de,e.anisotropy=4,e.needsUpdate=!0;const n={eyeClosure:{value:new ne},dermis:{value:e},skinFinish:{value:new ie},cosmetics:{value:new oe},enamelTint:{value:new H},vermilionTint:{value:new H},lipFinish:{value:new ie},lipBounce:{value:0},lipShelfShade:{value:0},lipResponse:{value:new ne},lowerLipTint:{value:new H},lipControls:{value:new oe}};function s(i){n.skinFinish.value.set(F(i,"skinTexture"),F(i,"skinRoughness"),F(i,"skinFlush"),F(i,"skinFreckles")),n.cosmetics.value.set(F(i,"lipTint"),F(i,"lipGloss"),F(i,"nailTint")),n.enamelTint.value.set(i.nailColor??P.nailColor),n.vermilionTint.value.set(i.lipColor??P.lipColor),n.lowerLipTint.value.set(i.lipLowerColor??P.lipLowerColor),n.lipResponse.value.set(F(i,"lipScattering"),F(i,"lipDefinition")),n.lipControls.value.set(F(i,"lipLowerMix"),i.lipMap!=null?1:0,F(i,"lipMapStrength")),n.lipBounce.value=F(i,"lipBounce"),n.lipShelfShade.value=i.lipMap?E((i.lowerLipShade||0)*.01):0,n.lipFinish.value.set(F(i,"lipGradient"),F(i,"lipFine"),F(i,"lipFeather"),F(i,"lipCorners"))}return s(P),{uniforms:n,update:s,dispose:()=>e.dispose()}}const Je=`
uniform highp sampler2DArray dermis;
uniform vec4 skinFinish;
uniform vec3 cosmetics,enamelTint,vermilionTint;
${ke}
varying vec4 vFeatures;
vec4 complexionSample(vec3 p) {
  vec3 gradient=abs(cross(dFdx(p),dFdy(p)));
  gradient/=max(1.e-12,max(max(gradient.x,gradient.y),gradient.z));
  vec3 w=gradient*gradient;
  w*=w;
  w/=max(.00001,w.x+w.y+w.z);
  vec3 st=p*20.8;
  return texture(dermis,vec3(st.zy+.13,0.))*w.x + texture(dermis,vec3(st.xz-.61,0.))*w.y + texture(dermis,vec3(st.xy,0.))*w.z;
}
${Fe}
// The lip seal and nostrils share vFeatures.y. Keep contact color at the
// lips only. The nasal mask locates tissue, not the depth of its shadow.
float nasalRegion(vec3 p,float visibility){
  float nose=smoothstep(1.554,1.560,p.y)*(1.-smoothstep(1.570,1.580,p.y))
    *(1.-smoothstep(.015,.025,abs(p.x)))*smoothstep(.100,.108,p.z);
  return nose*max(1.-smoothstep(.55,.95,visibility),smoothstep(.05,.97,vFeatures.y));
}
vec3 complexionColor(vec3 color,vec3 p,vec4 detail,float separateAO,float lipPigment){
  float nail=smoothstep(.13,.83,vFeatures.w);
  color*=1.+skinFinish.x*((detail.r-.5)*.088+(detail.a-.5)*.04);
  color*=lidColour(p,detail);
  color=colourLips(color,p,detail,separateAO,lipPigment);
  color=mix(color,color*vec3(1.025,.953,.945)+vec3(.015,.007,.006),nail);
  color=mix(color,enamelTint,nail*cosmetics.z);
  float seal=(1.-smoothstep(1.554,1.560,p.y))*vFeatures.y;
  color*=1.-.365*seal*(1.-separateAO);
  return color;
}
float complexionRoughness(vec3 p,vec4 detail){
  float central=(1.-smoothstep(.012,.038,abs(p.x)))*smoothstep(.083,.111,p.z)*smoothstep(1.545,1.585,p.y);
  float rough=.344+.389*skinFinish.y-.039*central+.032*vFeatures.z;
  rough+=skinFinish.x*(.087*(detail.g-.5)+.13*(.52-detail.r));
  float wet=1.-smoothstep(.07,.86,abs(vLipBand.y));
  float polish=.51-.236*cosmetics.y-.032*wet+.036*smoothstep(.0,.32,vLipBand.y);
  rough=mix(rough,polish,lipBorder(p)*(.68+.32*wet));
  rough=mix(rough,.431-.196*cosmetics.z,smoothstep(.12,.78,vFeatures.w));
  vec3 duct=(vec3(abs(p.x),p.y,p.z)-vec3(.0196,1.6057,.1045))*vec3(317.,559.,455.);
  rough=mix(rough,.235,exp(-dot(duct,duct)));
  rough=mix(rough,.318,wetMargin(p));
  return mix(rough,.86,vFeatures.y);
}`;export{Re as a,ue as b,he as c,P as d,me as e,Ye as f,$e as g,Ke as h,He as i,Je as j,Te as k,Ne as l,Y as m,Ae as n,se as o,Pe as p,ae as q,We as r,Oe as s,Ve as t,je as u,qe as v};
