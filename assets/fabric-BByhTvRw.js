import{s as R}from"./mesh-DYbngqGe.js";import{S as ia}from"./three.module-BNBZbrhO.js";import{c as ot,D as na,m as Se}from"./definitions-BIzs2yeh.js";import{C as q,w as O,e as U,V as Me,aI as $e,at as X,ax as W,h as ra,aG as Dt,b as la,f as Ee,a1 as Je,aJ as De,aK as ca,aL as fa,aM as Ye,H as ua,aN as Re,a as _,U as pa}from"./three.core-CqgTY5tQ.js";import{k as da,b as ha,r as ma}from"./close-light-HduKdDa9.js";import{a as va,b as ga,f as Ct}from"./package-reader-BXardeGx.js";import{a as ya,f as xa,l as ka,b as it,u as nt}from"./dorsal-contours-BEs203Xc.js";import{t as wa}from"./controls-Bbbe5UYm.js";import{gunzipSync as ba}from"./browser-9lD4cyjW.js";import{p as Et}from"./preferences-CVN7XJfO.js";import Ze from"./tables-9rvbJaqB.js";import{m as I,u as Sa,d as Ma,f as Fa,g as La,h as za,l as Da,i as Ca,j as Ea}from"./complexion-U4WFkQyL.js";import{l as Ra}from"./package-catalog-Xeo-_eqw.js";import{c as Ta}from"./content-C_5H-CQc.js";import{r as Pa}from"./surface-BUKp_N9z.js";const Oa={"Library detail":[["skinTileWidth","Tile width",110,"Width of the repeating skin sample.",40,210,1,"mm"],["skinTileBump","Bump blend",65,"Blend the library bumps with the original pores."],["skinTileRough","Roughness detail",85,"Local variation in shine from the gray map.",0,200],["skinTileColor","Color detail",75,"Fine color variation around the base tone.",0,200],["skinTileTint","Sample tint",15,"Blend the sample’s overall tint into the complexion."]],"Body detail":[["skinBodyTexture","Body texture index",2,"Choose a body normal and cavity set independently of body shape.",0,8,1,""],["skinBodyDefinition","Texture strength",100,"Adjust Studio body normals and cavity shading. Zero restores the procedural surface. The mesh stays unchanged.",0,200]],"Body pigmentation":[["skinPatchTone","Pigment patches",0,"Irregular lighter and darker areas on the body, independent of pores and freckles."],["skinPatchFlush","Uneven flush",0,"Local warmth and pallor below the neck, separate from the base tone."],["skinPatchSize","Patch size",8,"Spacing of the broadest pigment variation in the resting skin.",3,24,1,"mm"],["skinPatchSeed","Patch pattern",0,"Choose a repeatable arrangement without changing body shape.",0,99,1,""]],Pigment:[["skinMelanin","Melanin",0,"Lighten or deepen the base tone through epidermal absorption.",-100],["skinPheo","Pheomelanin",18,"Shift the pigment mix from brown-black toward red-yellow."],["skinEpidermis","Epidermis",80,"Effective thickness of the outer pigment layer.",35,160,1,"µm"],["skinWarmth","Warmth",0,"Cool to warm undertone.",-100],["skinOlive","Olive",0,"Pink to olive undertone.",-100],["skinSaturation","Saturation",100,"Chroma relative to the chosen tone.",0,160]],"Blood & color variation":[["skinBlood","Blood volume",35,"Hemoglobin absorption across the skin."],["skinOxygen","Oxygenation",76,"Mix deoxygenated and oxygenated blood spectra."],["skinFlush","Cheeks & nose",32,"Local flush on the face and ears."],["skinJoint","Joint redness",35,"Warmth at knees and ankles."],["skinEye","Under eyes",24,"Cooler, darker skin below the eyes."],["skinMottle","Mottling",36,"Broad, uneven color and fine perfusion."],["skinSun","Sun exposure",0,"Extra pigment around the forehead, cheekbones and shoulders."]],"Subsurface scattering":[["skinScatter","Scattering",78,"Blend direct diffuse light with curvature-dependent diffusion."],["skinRadius","Diffusion scale",1,"Scale all six diffusion widths together.",0,5,.05,"×"],["skinRed","Red spread",100,"Relative diffusion distance for red.",0,250],["skinGreen","Green spread",100,"Relative diffusion distance for green.",0,250],["skinBlue","Blue spread",100,"Relative diffusion distance for blue.",0,250],["skinShadow","Shadow diffusion",42,"Soften the key light’s shadow edge using nearby surface samples."],["skinIndirectAO","Separate occlusion",0,"Move baked occlusion to indirect light. Direct light follows the posed surface and its real shadows."],["skinTransmission","Backlight",48,"Light passing through thin regions such as ears and fingers."],["skinDepth","Penetration",4,"Backlight attenuation length for red light.",.5,10,.1,"mm"],["skinForward","Forward scatter",45,"Concentrate transmitted light toward the light source."]],"Oil & highlights":[["skinRoughness","Roughness",52,"Width of the broad skin reflection."],["skinIOR","Refractive index",1.42,"Surface index of refraction controlling Fresnel reflectance.",1.25,1.65,.01,""],["skinSpecular","Specular level",52,"Strength of both surface reflections."],["skinOil","Oiliness",28,"Weight of the narrower oil reflection."],["skinGloss","Oil gloss",45,"Focus the second highlight."],["skinZone","T-zone oil",42,"Extra oil across the forehead and nose."],["skinCheekOil","Cheek sheen",0,"Separate the cheekbone highlights from the T-zone.",-100],["skinOilBreak","Oil variation",0,"Break up smooth reflections with fine patches of oil."],["skinSweat","Sweat",0,"Patchy moisture that pools and sharpens highlights."],["skinFuzz","Peach fuzz",22,"Soft grazing light along the silhouette."]],"Pores & fine lines":[["skinTexture","Pore depth",65,"Relief of individual pores and fine grain."],["skinPoreScale","Pore size",100,"Size of the pore pattern in rest space.",45,220],["skinNormal","Micro normals",65,"Fine slopes of pore rims and the network of skin furrows."],["skinGrain","Fine color grain",0,"Add fine nonuniform color variation to the skin, including the cheeks and chin."],["skinCrevice","Pore contrast",56,"Local shadow inside the baked pore depressions."],["skinPoreZone","Central pore relief",0,"Enhance pore relief and shadow around the nose and inner cheeks."],["skinLines","Fine lines",16,"Fine creases near the eyes, forehead and mouth."],["skinDry","Dryness",14,"Rough, light patches with a broken surface."],["skinCavity","Cavity depth",50,"Contrast in natural folds and crevices."]],"Photo detail":[["skinMapDepth","Photo freckles",0,"Strength of the pigment pattern extracted from the front reference.",0,160],["skinMapRed","Photo color variation",0,"Subtle red and gold shifts from the reference, independent of shading.",0,150],["skinMapSheen","Photo sheen",0,"Let small glints in the photo vary local oil and roughness under moving lights."],["skinMapWarm","Freckle warmth",50,"Shift the photo freckles from umber to copper."],["skinMapCheek","Cheek coverage",100,"Photo detail across the upper cheeks.",0,160],["skinMapNose","Nose coverage",100,"Photo detail across the bridge and tip.",0,160],["skinMapOuter","Outer coverage",100,"Photo detail outside the cheeks and nose.",0,160]],"Freckles & spots":[["skinClusters","Freckle clusters",0,"Add overlapping groups of fine and broad freckles on the nose and cheeks."],["skinFreckles","Freckle density",8,"Amount of small pigment clusters on the face."],["skinFreckleSize","Freckle size",100,"Scale the freckle pattern.",40,240],["skinFreckleDark","Freckle depth",52,"Brown pigment strength within each freckle."],["skinBodySpots","Body freckles",3,"Continue freckles below the jaw."],["skinSpots","Larger spots",4,"Irregular patches of concentrated pigment."]]},Rt=Object.entries(Oa).map(([e,t])=>({name:e,controls:t.map(([a,o,s,i,r=0,l=100,c=1,n="%"])=>({id:a,label:o,default:s,tip:i,min:r,max:l,step:c,unit:n}))})),Tt=Rt.flatMap(e=>e.controls),Ba=Object.fromEntries(Tt.map(e=>[e.id,e.default])),Pt=new Map(Ra.filter(e=>e.kind==="skin").flatMap(e=>[[e.id,{item:e,gray:!1,label:e.title}],[e.id+"-gray",{item:e,gray:!0,label:e.title+" · Gray bumps"}]])),Aa={procedural:"Procedural",...Object.fromEntries(Array.from(Pt,([e,{label:t}])=>[e,t]))};function Ga(e){if(e===void 0)return"procedural";if(typeof e!="string"||!Object.hasOwn(Aa,e))throw Error("Unknown skin library item.");return e}const jo=["#f7d8c8","#f0c6ad","#e4b7a6","#e0ae90","#d9a481","#cb9074","#bd805e","#ac755d","#955f44","#814c3b","#714335","#60392e","#502e28","#402824","#332222","#26191a"],ja={Natural:{},"Soft matte":{skinOil:7,skinZone:10,skinRoughness:69,skinSpecular:39,skinDry:27,skinFuzz:38},Dewy:{skinOil:64,skinGloss:55,skinDry:3,skinRoughness:42,skinZone:46,skinSweat:15},Oily:{skinOil:72,skinZone:90,skinGloss:68,skinRoughness:36,skinPoreScale:124,skinTexture:75},"After exercise":{skinSweat:80,skinOil:56,skinZone:65,skinBlood:61,skinFlush:80,skinMottle:47},Freckled:{skinFreckles:83,skinFreckleDark:77,skinBodySpots:49,skinFreckleSize:123,skinSpots:23,skinSun:29},Weathered:{skinDry:65,skinMottle:65,skinTexture:92,skinPoreScale:140,skinLines:82,skinSpots:64,skinSun:49,skinCavity:68,skinEye:56,skinRoughness:65}},_o=["Shaded","Albedo","Roughness","Oil","Curvature","Thickness","Scattering","Specular","Normals","Micro relief","Detail fade"];function _a(e){const t={};for(const a of Tt){const o=e[a.id];t[a.id]=Number.isFinite(o)?Math.max(a.min,Math.min(a.max,o)):a.default,(a.id==="skinBodyTexture"||a.id==="skinPatchSeed")&&(t[a.id]=Math.round(t[a.id]))}return t}function Io(e,t){for(const a of Rt)if(!["Library detail","Body detail","Body pigmentation","Photo detail","Pigment","Subsurface scattering"].includes(a.name))for(const o of a.controls)e[o.id]=ja[t]?.[o.id]??o.default}const Ia={},qe=Ze["portrait/eye-graphs.json"],Na={EyeShell:"M_eye_occlusion_unified",LacrimalFluid:"M_eye_lacrimal_fluid_unified"};function Q(e,t){const a=Na[e];if(!(!a||!t?.parent.endsWith("/"+a+"."+a)))return e==="EyeShell"?qe.shell:qe.tear}const Ot=(e,t)=>{const a=Q(e,t);return a?Object.keys(t.parameters).filter(o=>Object.hasOwn(a,o)&&typeof t.parameters[o]==typeof a[o]&&o!=="Metallic"):[]};function Ua(e,t,a){const o={...Q(e,t)};for(const s of Ot(e,t))o[s]=t.parameters[s];if(a)for(const s of Object.keys(a))typeof o[s]=="number"&&(o[s]=a[s]);return o}function Va(e,t){if(!Q(e,t))return[];const o=Ua(e,t);return Object.entries(o).filter(([s,i])=>typeof i=="number"&&s!=="Metallic").map(([s,i])=>({id:s,label:s.replace(/([a-z])([A-Z])/g,"$1 $2").replace("_"," "),step:s==="Opacity"?.001:.01,min:s==="DepthOffset"?-1:0,max:1,unit:s==="DepthOffset"?" cm":"",default:i}))}function No(e){const t=[],a=[];for(const o of qe.masks)for(const s of o)t.push(e[s+"_Radius"]),a.push(e[s+"_Hardness"]);return{radius:t,hardness:a}}const ue=e=>Math.max(0,Math.min(1,e)),te=.3,rt=5.969-.215*te+2.532*te**2-10.73*te**3+5.574*te**4+.245*te**5,qa=[.506,.841,1.653],Wa=[.343,.733,1.924];function Ka({Melanin:e,Redness:t,DyeColor:a}){const o=-Math.log(Math.max(1-ue(e),1e-4)),s=ue(t),i=qa.map((f,u)=>{const d=o*((1-s)*f+s*Wa[u])+(Math.log(ue(a[u]))/rt)**2;return Math.exp(-Math.sqrt(d)*rt)}),r=.299*i[0]+.587*i[1]+.114*i[2],l=(.5+.564*(i[2]-r))*.935-.5,c=(.5+.713*(i[0]-r))*1.0650001-.5,n=[r+1.402*c,r-.34414*l-.71414*c,r+1.772*l];return i.map((f,u)=>f+(ue(n[u])-f)*s**2.2)}const Bt=Ze["studio/slot-index.json"],Xe=Object.keys(Bt),Qe=Xe.filter(e=>e.startsWith("LOD")),Ha=(e,t)=>Bt[e]?.levels?.includes(t)===!0,$a=e=>"material"+e,Uo=Xe.map($a),Fe=e=>!e.creatorMaterials?.enabled||e.creatorMaterials.inherit===!0,Vo=()=>({enabled:!1,inherit:!1,lod:Qe[0],items:{}}),Ja={LOD0:"Face · LOD 0",LOD1:"Face · LOD 1",LOD2:"Face · LOD 2",LOD3:"Face · LOD 3",LOD4:"Face · LOD 4",LOD5to7:"Face · LOD 5–7",EyeLeft:"Left eye",EyeRight:"Right eye",EyeShell:"Eye shell",LacrimalFluid:"Tear film",Teeth:"Teeth",Eyelashes:"Eyelashes",EyelashesHiLods:"Eyelashes · high LOD",Body:"Body"};function ne(e,t){const a=e.creatorMaterials;if(a?.enabled){if(t==="Face"||t==="Body"){if((e.mode??e.shade)!=="studio")return;t==="Face"&&(t=a.lod)}if(Ha(t,a.lod))return a.items[t]}}function Ya(e){return ne(e,"Eyelashes")??ne(e,"EyelashesHiLods")}const J=e=>e==="Body"||Qe.includes(e),At=e=>J(e)||e.startsWith("Eyelashes"),Gt=e=>J(e)||e==="Teeth",jt=e=>J(e)||e==="Teeth"||e.startsWith("Eyelashes")||e==="EyeLeft"||e==="EyeRight",oe=(e,t=512)=>typeof e=="string"&&e.length>0&&e.length<=t&&!/[\u0000-\u001f]/.test(e),lt=e=>oe(e)&&!["prototype","constructor","__proto__"].includes(e),Y=e=>e&&typeof e=="object"&&!Array.isArray(e),N=e=>Number.isFinite(e)&&e>=0&&e<=1,G=e=>{if(!e)throw Error("Invalid material instance or parameter range.")};function _t(e){const{asset:t,parent:a,parameters:o,textures:s}=e;G(oe(t)&&oe(a,2048)&&Y(o)&&Y(s));const i=r=>Number.isFinite(r)&&Math.abs(r)<=1e7;for(const[r,l]of Object.entries(o))G(lt(r)&&(i(l)||Array.isArray(l)&&l.length===4&&l.every(i)));for(const[r,l]of Object.entries(s))G(lt(r)&&(l===null||oe(l,2048)));return G(Object.keys(o).length<=4096&&Object.keys(s).length<=2048),{asset:t,parent:a,parameters:{...o},textures:{...s}}}function et(e){G(Y(e)&&oe(e.name,160));const t={name:e.name};if(e.source&&(t.source=_t(e.source)),e.graph!=null){G(Y(e.graph)&&t.source);const a=["EyeShell","LacrimalFluid"].flatMap(o=>Va(o,t.source));G(a.length>0),t.graph={};for(const[o,s]of Object.entries(e.graph)){const i=a.find(r=>r.id===o);G(i&&Number.isFinite(s)&&s>=i.min&&s<=i.max),t.graph[o]=s}}else["EyeShell","LacrimalFluid"].some(a=>Q(a,t.source))&&(t.graph={});e.color!=null&&(G(typeof e.color=="string"&&/^#[\da-f]{6}$/i.test(e.color)),t.color=e.color);for(const a of["strength","roughness","metal","specular","roughGain","specGain"])e[a]!=null&&(G(a.endsWith("Gain")?Number.isFinite(e[a])&&e[a]>=0&&e[a]<=4:N(e[a])),t[a]=e[a]);return t.strength??=1,t}function qo(e){G(Y(e)&&Qe.includes(e.lod)&&Y(e.items)&&typeof e.enabled=="boolean"&&typeof e.inherit=="boolean");const t={enabled:e.enabled,inherit:e.inherit,lod:e.lod,items:{}};for(const[a,o]of Object.entries(e.items))G(Xe.includes(a)),t.items[a]=et(o);return t}const Wo=e=>(G(["Humanoit material","Ultrahuman material"].includes(e?.format)&&e.version===1),et(e.instance)),Ko=e=>({format:"Humanoit material",version:1,instance:et(e)}),V=new q,ct=e=>"#"+V.fromArray(e).getHexString();function Ho(e,t){t=_t(t);const a={name:t.asset.slice(0,160),source:t,strength:1},o=t.parameters,s=Ot(e,t);for(const[i,r]of Object.entries(o)){if(s.includes(i))continue;const l=i.trim().toLowerCase().replace(/[ _-]/g,"");if(["basecolor","color","tint","colortint","basecolortint"].includes(l)&&Array.isArray(r))a.color=ct(r);else if(l==="roughness"&&N(r)&&jt(e))a.roughness=r;else if(l==="metallic"&&N(r)&&At(e))a.metal=r;else if(l==="specular"&&N(r)&&Gt(e))a.specular=r;else if(l==="roughnessglobalmultiply"&&J(e)&&Number.isFinite(r)&&r>=0&&r<=4)a.roughGain=r;else if(l==="specularglobalmultiply"&&J(e)&&Number.isFinite(r)&&r>=0&&r<=4)a.specGain=r;else if(e==="EyeShell"&&l==="shadowmultiply"&&N(r))a.strength=r,a.color="#151018";else if(e==="LacrimalFluid"&&l==="opacity"&&N(r))a.strength=r,a.color="#f5ffff";else continue;s.push(i)}return e.startsWith("Eyelashes")&&N(o.HairMelanin)&&N(o.HairRedness)&&(a.color=ct(Ka({Melanin:o.HairMelanin,Redness:o.HairRedness,DyeColor:[1,1,1]})),s.push("HairMelanin","HairRedness")),Q(e,t)&&(a.graph={}),{item:a,used:s}}function $o(e,t){const a=J(e),o=e.startsWith("Eyelashes"),s=a?t.skin:o?"#271b17":e==="Teeth"?"#eee9df":e==="EyeShell"?"#281d23":e==="LacrimalFluid"?"#cfe5f8":"#74928b";return{name:Ja[e]+" finish",color:s,strength:a?1:.64,...jt(e)?{roughness:a?.55:o?.72:.24}:{},...Gt(e)?{specular:.5}:{},...At(e)?{metal:0}:{}}}function Za(...e){return Object.fromEntries(e.flatMap(t=>[["tint"+t,{value:new O(-1,-1,-1,0)}],["finish"+t,{value:new O(-1,-1,-1,0)}]]))}function ft(e,t,a){const o=ne(a,t),s=e["tint"+t].value,i=e["finish"+t].value;if(!o||Q(t,o.source)){s.set(-1,-1,-1,0),i.set(-1,-1,-1,0);return}const{color:r,strength:l,roughness:c,metal:n,specular:f}=o;r?(V.set(r),s.set(V.r,V.g,V.b,l)):s.set(-1,-1,-1,l),i.set(c??-1,n??-1,f??-1,+Fe(a))}function Jo(e,t){const a=Ya(t);e.metalness=a?.metal==null?0:a.strength*a.metal,a&&(a.color&&(V.set(a.color),Fe(t)&&V.multiply(e.color),e.color.lerp(V,a.strength)),a.roughness!=null&&(e.roughness+=(a.roughness-e.roughness)*a.strength))}const Xa=["BaseColor","Normal","Cavity"],ut=["BaseColor","Normal","Mask"],re=[...Xa.map(e=>"mapChest"+e),...ut.map(e=>"mapBodyUnderwear"+e),...ut.slice(0,2).map(e=>"mapChestUnderwear"+e)];function Qa(e,t){const a=re.filter(f=>e[f]);if(!a.length)return{};const o=a.length,s=Math.min(t,2048,Math.max(...a.map(f=>Math.max(e[f].width,e[f].height)))),i=new Uint8Array(s*s*4*o),r={},l=document.createElement("canvas");l.width=l.height=s;const c=l.getContext("2d",{alpha:!1,willReadFrequently:!0});c.imageSmoothingQuality="high";for(const[f,u]of a.entries())r[u]=f,c.clearRect(0,0,s,s),c.drawImage(e[u],0,0,s,s),i.set(c.getImageData(0,0,s,s).data,f*s*s*4);l.width=l.height=1;const n=new $e(i,s,s,o);return n.name="Chest and garment maps",n.minFilter=X,n.magFilter=W,n.generateMipmaps=!0,n.needsUpdate=!0,{map:n,indices:r,size:s}}function es(){const e={customLayers:{value:null},customChest:{value:new Me(-1,-1,-1)},customKnit:{value:new Me(-1,-1,-1)},customCollar:{value:new U(-1,-1)},customBlend:{value:0}};let t={};function a(s={}){t.map!==s.map&&t.map?.dispose(),t=s,e.customLayers.value=t.map??null;const i=re.map(r=>t.indices?.[r]??-1);for(const[r,l]of["customChest","customKnit","customCollar"].entries())e[l].value.fromArray(i,r*3)}function o(s){e.customBlend.value=t.map?s:0}return{uniforms:e,use:a,update:o}}const ts=`
uniform highp sampler2DArray customLayers;
uniform vec3 customChest,customKnit;
uniform vec2 customCollar;
uniform float customBlend;
vec3 layerRGB(vec2 st,vec2 dx,vec2 dy,float layer){
  return textureGrad(customLayers,vec3(st,layer),dx,dy).rgb;
}
vec3 layerN(vec3 n){
  vec3 t=n*2.-1.;
  return normalize(vec3(t.x,t.y*customGreen,max(.001,t.z)));
}
void customDetail(inout vec3 color,inout float cavity,inout CustomChannels c){
  if(customBlend<=0.)return;
  vec2 st=vec2(vTileUV.x*2.,1.-vTileUV.y);
  vec2 dx=dFdx(st),dy=dFdy(st);
  if(st.x>=1.)return;
  float chest=customBlend*clamp((st.y/.985-.9)*10.,0.,1.);
  if(chest>0.){
    if(customChest.x>=0.)color=mix(color,sRGBTransferEOTF(vec4(layerRGB(st,dx,dy,customChest.x),1.)).rgb,chest);
    if(customChest.y>=0.){
      c.ts=normalize(mix(c.ts,layerN(layerRGB(st,dx,dy,customChest.y)),chest));
      c.normalAmount=mix(c.normalAmount,1.,chest);
    }
    if(customChest.z>=0.)cavity=mix(cavity,layerRGB(st,dx,dy,customChest.z).r,chest);
  }
}
// Underlayer maps can modulate the garment and its relief. The fitted panel's
// silhouette and opacity are independent of the imported mask.
void customFabric(inout vec3 cloth,inout CustomChannels c,float suit){
  if(customBlend<=0.)return;
  vec2 st=vec2(vTileUV.x*2.,1.-vTileUV.y);
  vec2 dx=dFdx(st),dy=dFdy(st);
  bool face=st.x<1.;
  vec2 ids=face?customCollar:customKnit.xy;
  float k=customBlend;
  if(face)k*=clamp((st.y/.985-.9)*10.,0.,1.);
  else {
    st.x-=1.;
    if(customKnit.z>=0.)k*=layerRGB(st,dx,dy,customKnit.z).r;
  }
  if(suit*k<=0.)return;
  if(ids.x>=0.)cloth=mix(cloth,sRGBTransferEOTF(vec4(layerRGB(st,dx,dy,ids.x),1.)).rgb,k);
  if(ids.y>=0.){
    c.clothDirection=layerN(layerRGB(st,dx,dy,ids.y));
    c.clothNormal=k;
  }
}
`,It=["BaseColor","Normal","Roughness","Cavity","Occlusion"],xe=["Face","Body"],We=xe.flatMap(e=>It.map(t=>"map"+e+t)),Yo=[...We,...re],Zo=["CM1","CM2","CM3","WM1","WM2","WM3"].map(e=>"mapFace"+e),Te={min:32,max:8192,maxArea:4096*4096*2};async function as(e){const t=e instanceof Uint8Array?e:new Uint8Array(e),a=(s,...i)=>i.every((r,l)=>t[s+l]===r);if(!a(0,137,80,78,71,13,10,26,10)&&!a(0,255,216,255)&&!(a(0,82,73,70,70)&&a(8,87,69,66,80)))throw Error("Choose a PNG, JPEG or WebP texture.");if(t.length>4e7)throw Error("Choose a texture under 40 MB.");const o=await createImageBitmap(new Blob([t]),{colorSpaceConversion:"none",premultiplyAlpha:"none"});if(Math.min(o.width,o.height)<Te.min||Math.max(o.width,o.height)>Te.max||o.width*o.height>Te.maxArea)throw o.close(),Error("Use a texture from 32 px to 8K, up to 32 megapixels.");return o}function Nt(e,t,a,o){const s=e.flat().filter(Boolean);if(!s.length)return;const i=o??Math.min(4096,a>>1,Math.max(...s.map(n=>Math.max(n.width,n.height)))),r=document.createElement("canvas");r.width=2*i,r.height=i;const l=r.getContext("2d",{alpha:!1});l.fillStyle=t===0?"#ffffff":t===1?"#8080ff":"#80ffff",l.fillRect(0,0,r.width,i),l.imageSmoothingQuality="high";for(let n=0;n<2;n++)if(e[n].some(Boolean))if(t<2)l.drawImage(e[n][0],n*i,0,i,i);else{const f=l.getImageData(n*i,0,i,i);for(let u=0;u<3;u++)if(e[n][u]){l.drawImage(e[n][u],n*i,0,i,i);const d=l.getImageData(n*i,0,i,i).data;for(let p=0;p<d.length;p+=4)f.data[p+u]=d[p]}l.putImageData(f,n*i,0)}const c=new Dt(r);return c.name=["Custom base color","Custom tangent normal","Custom roughness cavity occlusion"][t],t===0&&(c.colorSpace=la),c.anisotropy=4,c}function ss(e,t){const a=[e.map(n=>n.slice(1,2)),e.map(n=>n.slice(2,5))],o=a.flat(2).filter(Boolean);if(!o.length)return{};const s=Math.min(4096,t>>1,Math.max(...o.map(n=>Math.max(n.width,n.height)))),i=a.map(n=>n.flat().some(Boolean)),r=i.filter(Boolean).length,l=new Uint8Array(8*s*s*r);for(const[n,f]of a.entries()){if(!i[n])continue;const u=Nt(f,n+1,t,s),d=u.image;l.set(d.getContext("2d").getImageData(0,0,2*s,s).data,n&&i[0]?8*s*s:0),d.width=d.height=1,u.dispose()}const c=new $e(l,2*s,s,r);return c.name="Custom tangent and surface detail",c.generateMipmaps=!0,c.minFilter=X,c.magFilter=W,c.anisotropy=4,c.needsUpdate=!0,{map:c,maskIndex:r-1}}function os(){const e=["customAlbedo","customRelief"],t=Object.fromEntries(e.map(p=>[p,{value:null}])),a=Array.from({length:2},()=>new O(0,0,0,0));for(let p=0;p<2;p++)t["custom"+xe[p]]={value:new O(0,0,0,0)};t.customAO={value:new U},t.customGreen={value:1},t.customMaskIndex={value:0};const o=es();Object.assign(t,o.uniforms);let s="",i="",r=!1,l=!1,c=[0,0];function n(){for(const p of e){const h=t[p].value;h&&(h.dispose(),h.isCanvasTexture&&(h.image.width=h.image.height=1)),t[p].value=null}}function f(){n(),o.use(),r=l=!1,s=i=""}async function u(p,h,v=8192){const x=k=>k.filter(F=>p[F]).map(F=>F+"="+p[F].id).join(","),g=x(We),y=x(re),w=[...g!==i?We:[],...y!==s?re:[]].filter(k=>p[k]),S={},C=[];try{for(const M of w)S[M]=await as(await h(p[M].id));const k=g!==i?xe.map(M=>It.map(E=>S["map"+M+E])):null;let F;if(k&&(C.push(Nt(k.map(M=>M.slice(0,1)),0,v)),F=ss(k,v),C.push(F.map)),y!==s&&o.use(Qa(S,v)),k){n(),t.customMaskIndex.value=F.maskIndex??0;for(const[M,E]of e.entries())t[E].value=C[M]??null;for(const[M,E]of k.entries())a[M].fromArray(E.map(B=>B?1:0));c=k.map(M=>M[4]?1:0)}r=!!(g||y),s=y,i=g}catch(k){for(const F of C)F?.dispose();throw k}finally{for(const k of Object.values(S))k.close()}}function d(p){l=r&&p.textureOverrides===!0&&p.shade==="studio";const h=v=>l?ra.clamp((p["map"+v+"Strength"]??100)/100,0,1):0;for(const[v,x]of xe.entries()){const g=h(x);t["custom"+x].value.copy(a[v]).multiplyScalar(g),t.customAO.value.setComponent(v,g*c[v])}o.update(h("Body")),t.customGreen.value=p.textureDirectX?-1:1}return{restore:u,update:d,dispose:f,uniforms:t,get enabled(){return l}}}const is=`
varying vec2 vTileUV;
uniform sampler2D customAlbedo;
uniform highp sampler2DArray customRelief;
uniform float customMaskIndex;
uniform vec4 customFace,customBody;
uniform vec2 customAO;
uniform float customGreen;
struct CustomChannels {
  vec4 bodySlope;
  float normalAmount;
  vec3 ts;
  float clothNormal;
  vec3 clothDirection;
};
${ts}
CustomChannels applyMaps(inout vec3 color,inout float roughness,inout float cavity,inout float ao){
  float body=step(.5,vTileUV.x);
  vec4 flags=mix(customFace,customBody,body);
  float amount=mix(customAO.x,customAO.y,body);
  CustomChannels c;
  c.bodySlope=vec4(0.);
  c.ts=vec3(0.,0.,1.);
  c.clothNormal=0.;
  c.clothDirection=c.ts;
  c.normalAmount=flags.y;
  if(flags.x>0.)color=mix(color,texture2D(customAlbedo,vTileUV).rgb,flags.x);
  if(flags.y>0.){
    vec3 ts=texture(customRelief,vec3(vTileUV.x,1.-vTileUV.y,0.)).xyz*2.-1.;
    ts.y*=customGreen;
    c.ts=normalize(vec3(ts.xy,max(.001,ts.z)));
  }
  if(flags.z+flags.w+amount>0.){
    vec3 channels=texture(customRelief,vec3(vTileUV.x,1.-vTileUV.y,customMaskIndex)).rgb;
    roughness=mix(roughness,channels.r,flags.z);
    cavity=mix(cavity,channels.g,flags.w);
    ao=mix(ao,channels.b,amount);
  }
  return c;
}
vec3 blendSurfaceNormal(vec3 procedural,vec3 mapped,vec3 garment,CustomChannels c,float skin,float cloth){
  vec3 surface=mix(procedural,mapped,c.normalAmount*skin);
  return normalize(mix(surface,garment,c.clothNormal*cloth));
}
vec3 mapNormal(vec3 dx,vec3 dy,inout vec3 origin,vec3 procedural,CustomChannels c,float skin,float cloth){
  vec2 u=dFdx(vTileUV),v=dFdy(vTileUV);
  float signD=sign(u.x*v.y-u.y*v.x);
  vec3 t=(dx*v.y-dy*u.y)*signD;
  vec3 b=(dy*u.x-dx*v.x)*signD;
  t-=origin*dot(t,origin);
  float mixAmount=c.normalAmount*skin+c.clothNormal*cloth;
  if((mixAmount<.00001&&dot(c.bodySlope,c.bodySlope)==0.)||dot(t,t)<1.e-23)return procedural;
  t=normalize(t);
  vec3 ortho=cross(origin,t)*sign(dot(b,cross(origin,t)));
  // The broad forms affect diffuse scattering too. Keep the small-scale
  // grain in the surface normal, below any custom normal map.
  vec3 broad=t*c.bodySlope.x+ortho*c.bodySlope.y;
  procedural=normalize(procedural+broad+t*c.bodySlope.z+ortho*c.bodySlope.w);
  vec3 detail=normalize(t*c.ts.x+ortho*c.ts.y+origin*c.ts.z);
  vec3 garment=normalize(mat3(t,ortho,origin)*c.clothDirection);
  origin=normalize(origin+broad*(1.-mixAmount));
  return blendSurfaceNormal(procedural,detail,garment,c,skin,cloth);
}`,Pe=new WeakMap;function Ut(e){return Pe.has(e)||Pe.set(e,new U),Pe.get(e)}function Xo({map:e,rest:t,origin:a,x:o,y:s,z:i,vertex:r,profile:l,shoulder:c,visibility:n,definition:f=0,span:u=0}){let d=0,p;function h(){const v=[],x=new Me,g=[];for(let S=0;S<l.length;S++){const[C,k]=l[S],F=1-R(.04,.55,k),E=(.4+.6*R(.25,.83,Math.abs(C)))*(1-R(.58,.96,k))*(.94+.87*u),B=F+f*(E-F);B>0&&g.push({k:3*(c+S),weight:B})}const y=.00177-f*(55e-5-1e-4*u);function w(S){x.fromArray(t,3*S).sub(a);const C=x.dot(o),k=x.dot(s),F=x.dot(i);let M=0;for(const{k:E,weight:B}of g){const b=r[E]-C,D=r[E+1]-k,m=r[E+2]-F,L=b*b+D*D+m*m;if(L>7*y*y)continue;const P=.56+.44*R(-38e-5,7e-4,m);M=Math.max(M,B*P*Math.exp(-L/(y*y)))}M>.001&&v.push({i:S,shade:M})}return e.mask.forEach(w),e.pad.forEach(w),v}return v=>{if(!(d===v||n?.itemSize!==4)){p??=h();for(const{i:x,shade:g}of p)n.setW(x,Math.min(1,g*v));n.needsUpdate=!0,Ut(n)[e.side==="left"?"x":"y"]=v?f:0,d=v}}}function Qo(e){e.onBeforeCompile=t=>{t.vertexShader=`attribute vec3 nailContact; varying vec3 vNailContact;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vNailContact=nailContact;`),t.fragmentShader=`varying vec3 vNailContact;
`+t.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight*=exp(-vNailContact);
#include <opaque_fragment>`)}}function ei(e){const t=e?.shinDefinition;return Number.isFinite(t)?Math.max(0,Math.min(100,t))*.01:0}function pt(e){return Math.exp(-e*e)}function ti(e,t,a,o){if(!o||e<=.11||e>=.43||a<=0)return 0;const s=Math.atan2(t,a)*180/Math.PI,i=(c,n,f,u)=>pt((s-c)/n)*pt((e-f)/u),r=.93*i(26,18,.23,.082)+.73*i(61,16,.23,.092)-1.67*i(46,13,.235,.055),l=.51*i(-23,16,.235,.048)-1.17*i(-45,16,.215,.084)-1.36*i(-32,25,.164,.045)+.5*i(3,23,.17,.054);return .001*o*(r+l)*R(.11,.14,e)*R(.43,.34,e)*R(0,.32,a)}const ns=`
uniform float shinDefinition;
vec3 shinValley(vec3 q,vec2 side,float y,float depth){
  vec2 tangent=vec2(side.y,-side.x);
  float u=dot(q.xz,tangent)/6.,v=(q.y-y)/48.;
  float h=depth*exp(-u*u-v*v)*smoothstep(6.,27.,dot(q.xz,side));
  return (2.*h)*vec3(tangent.x*u/6.,v/48.,tangent.y*u/6.);
}
float shinMask(vec3 p){
  return smoothstep(.112,.157,p.y)*(1.-smoothstep(.34,.42,p.y))*smoothstep(-.014,.015,p.z);
}
vec3 shinSlope(vec3 p){
  float gain=shinMask(p)*shinDefinition;
  if(gain<=0.)return vec3(0.);
  vec3 q=vec3(1000.*abs(p.x)-130.,1000.*p.y,1000.*p.z+7.);
  // Lean of the neutral shaft relative to the lower ankle.
  q.xz+=vec2(.03,.04)*(q.y-216.);
  vec3 d=shinValley(q,vec2(.71934,.69466),225.,1.76)
        +shinValley(q,vec2(-.62932,.77715),218.,1.23);
  return gain*vec3(sign(p.x)*d.x,d.y+dot(d.xz,vec2(.03,.04)),d.z);
}
`;function Vt({bands:e,paths:t},a){for(const[o,{y:s,width:i}]of e.entries())a([[-ot,s],[ot,s]],i,!1,0,o);for(const{points:o,width:s,closed:i,lift:r}of t)a(o,s,i,r)}function ai(e,t){const a=typeof e=="string"?na[e]:e;t??=a.fit.roundness;const o=[],s=[];function i(l,c,n=!1,f=0,u){const d=u!==void 0,p=c/2,h=d?1:Math.min(1,c/a.gauge),v=d?.32:.45,x=.31+.69*t/100,g=b=>Math.sign(b)*Math.pow(Math.abs(b),x),y=[];for(let b=0;b<32;b++){const D=b*Math.PI/16,m=b<=16,L=v+g(Math.sin(D))*(m?1-v:v);y.push([p*g(Math.cos(D)),L*h,m])}const w=y.length,S=o.length,C=([b,D],[m,L])=>{const P=Math.hypot(m-b,L-D);return[(D-L)/P,(m-b)/P]};function k(b){const D=l[b],m=l.at(b-1),L=l[(b+1)%l.length],P=C(m,D),A=C(D,L);if(!n&&b===0)return A;if(!n&&b===l.length-1)return P;const j=1/Math.max(.18,1+P[0]*A[0]+P[1]*A[1]);return[(P[0]+A[0])*j,(P[1]+A[1])*j]}const F=(b,D)=>{for(let m=0;m<w;m++){const L=(m+1)%w;s.push(b+m,b+L,D+m,D+m,b+L,D+L)}},M=l.map((b,D)=>k(D)),E=n?l.length:l.length-1;for(let b=0;b<E;b++){const D=(b+1)%l.length,m=l[b],L=l[D],P=d?128:Math.max(2,Math.ceil(Math.abs(L[0]-m[0])/6));for(let A=0;A<P+(!n&&b===E-1&&!d?1:0);A++){const j=A/P,Ce=o.length;for(const[ee,aa,sa]of y){const st=fe=>(m[fe]+ee*M[b][fe])*(1-j)+(L[fe]+ee*M[D][fe])*j,ce=st(0)/Se,oa=.032*(d&&sa?Math.sin(ce*13+u*7+ee*.24)+.65*Math.cos(ce*19-ee*.4+u)+.22*Math.sin(37*ce+u*5):0)*Math.max(0,1-(ee/p)**2);o.push([ce,st(1)/Se,aa+f/6+oa])}Ce>S&&F(Ce-w,Ce)}}const B=o.length-w;if(n||d)F(B,S);else for(let b=1;b<w-1;b++)s.push(S,S+b+1,S+b,B,B+b,B+b+1)}Vt(a,i);const r=a.fitSpan??o.reduce((l,[,c])=>Math.max(l,Math.abs(c)),.1);return{points:o,faces:s,roundness:t,span:r}}function rs(e,t,{height:a,gap:o}){let s=0,i=0;for(const r of e){const l=Math.abs(t-r.y)-r.width/2;if(l<=0){const c=t-r.y+r.width/2,n=r.width-c;s=Math.max(s,.5*c/Math.hypot(c,o+.01)),i=Math.max(i,.5*n/Math.hypot(n,o+.01))}else{const c=l+r.width,n=.5*(c/Math.hypot(c,o)-l/Math.hypot(l,a+o));t<r.y?i=Math.max(i,n):s=Math.max(s,n)}}return Math.min(.98,s+i)}function ls(e){const t=document.createElement("canvas"),a=e.length>16?128:256;t.width=1024,t.height=a*e.length;const o=t.getContext("2d");o.strokeStyle="white";for(const[i,r]of e.entries()){if(o.save(),o.beginPath(),o.rect(0,i*a,t.width,a),o.clip(),o.setTransform(t.width/(168*Math.PI),0,0,-a/168,t.width/2,a*(i+.5)),Vt(r,(l,c,n)=>{o.beginPath();for(const[f,u]of l)o.lineTo(f,u);n&&o.closePath();for(const[f,u]of[[13,.035],[10,.07],[8,.12],[6,.18],[4,.24],[2,.38],[0,1]])o.lineWidth=c+f,o.globalAlpha=u,o.stroke()}),r.bandShadow){const{strength:l}=r.bandShadow;o.setTransform(1,0,0,1,0,0),o.globalCompositeOperation="destination-in",o.globalAlpha=(1-l)*r.contactShade,o.fillRect(0,i*a,t.width,a),o.globalCompositeOperation="lighter";for(let c=0;c<a;c++){const n=Se-2*Se*(c+.5)/a;o.globalAlpha=l*rs(r.bands,n,r.bandShadow),o.fillRect(0,i*a+c,t.width,1)}}o.restore()}const s=new Dt(t);return s.wrapS=Je,s.flipY=!1,s}function cs(e){const t={value:0},a={value:[]},o={value:null},s=new Ee,i={value:1};let r=[];e.addEventListener("dispose",()=>o.value?.dispose());function l(n){const f=new Map,u=[];let d=0;for(const h of n.children){const v=h.accessoryKey;if(!(!h.visible||!v))for(const x of h.children){const{bandShadow:g,contactShade:y}=x,w=g?.key??v;f.has(w)||(f.set(w,u.length),u.push(g?{...h.accessoryPattern,bandShadow:g,contactShade:y}:h.accessoryPattern));const S=a.value[d]??=new Ee;S.multiplyMatrices(x.projection,s.copy(x.matrix).invert()),S.elements[3]=f.get(w),S.elements[7]=g?1:y,d++}}t.value=d,(r.length!==u.length||r.some((h,v)=>f.get(h)!==v))&&(r=[...f.keys()],i.value=u.length||1,o.value?.dispose(),o.value=d?ls(u):null);const p=e.defines.JEWELRY_SLOTS??0;if(d>p||!d&&p){if(d){const h=2**Math.ceil(Math.log2(d));for(e.defines.JEWELRY_SLOTS=h;a.value.length<h;)a.value.push(new Ee)}else delete e.defines.JEWELRY_SLOTS;e.needsUpdate=!0}}function c(n){Object.assign(n.uniforms,{jewelryCount:t,jewelryToLocal:a,jewelryMask:o,jewelryRows:i}),e.defines.JEWELRY_SLOTS&&(n.vertexShader=`varying vec3 wearPosition;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
wearPosition=position;`),n.fragmentShader=`
      varying vec3 wearPosition;
      uniform int jewelryCount;
      uniform float jewelryRows;
      uniform mat4 jewelryToLocal[JEWELRY_SLOTS];
      uniform sampler2D jewelryMask;
    `+n.fragmentShader.replace("#include <opaque_fragment>",`
      float shadeMetal=0.;
      for(int j=0;j<jewelryCount;j++){
        mat4 m=jewelryToLocal[j];
        vec3 p=(m*vec4(wearPosition,1.)).xyz;
        if(abs(p.y)>.92 || dot(p.xz,p.xz)>1.75)continue;
        vec2 uv=vec2(.5+atan(p.x,p.z)/6.2831853,(m[0].w+.5-p.y*.5)/jewelryRows);
        float shadow=textureLod(jewelryMask,uv,0.).a*m[1].w;
        shadeMetal=max(shadeMetal,shadow*(1.-smoothstep(1.13,1.32,length(p.xz))));
      }
      outgoingLight*=1.-shadeMetal;
      #include <opaque_fragment>
    `))}return{update:l,compile:c}}const Oe=[116,96],pe=[138,118],Be=[154,106],Ae=[172,105],de=[183,84],Ge=[106,64],K=[168,50],he=[136,82],je=[128,54],dt=[143,137],_e=[166,132],Ie=[182,125],Ne=[193,109],z=(e,t,a=!1)=>({visibility:e,points:t,fine:a}),ht=[152.5,26],Ue=[163.5,63],Ve=[146.5,10],mt=[163,78],vt=[154,31],qt=[z([0,.91,0,0],[[[131.5,-25],1.66,0],[[141.5,-3],1.62,.04],[Ve,1.67,.18],[ht,1.52,.28],[[156.5,36],1.39,.58],[[162.5,48],1.63,.71],[Ue,1.78,.81],[[163.5,74],1.59,.88],[[169.5,86],1.7,.67],[[172.5,96],1.59,.32],[[177.5,116],.98,0]]),z([0,1,0,0],[[Ve,1.52,.08],[[152.5,20],1.43,.33],[[161.5,26],1.29,.9],[[166.5,34],1.16,.43],[[166.5,43],.72,0]]),z([0,.63,0,0],[[ht,1.44,.13],[[152.5,37],1.36,.39],[[156.5,43],1.18,.36],[[162.5,49],.75,0]],!0),z([0,1,0,0],[[Ve,1.43,.05],[[138.5,30],1.19,.04],[[143.5,40],1.32,.18],[[153.5,46],1.17,.5],[[163.5,51],.79,0]],!0),z([0,.23,0,0],[[Ue,1.5,.33],[[160.5,76],1.51,.62],[[157.5,91],1.18,.34],[[159.5,105],.77,0]],!0),z([0,.72,0,0],[[Ue,1.04,.09],[[170.5,76],1.09,.15],[de,.7,0]],!0),z([0,0,1,0],[[[141,-23],1.78,0],[vt,1.84,.72],[K,1.78,.9],[mt,1.54,.76],[[174,100],1.47,.62],[Ne,1.16,.25],[[199,129],.8,0]]),z([0,0,1,0],[[mt,1.43,.77],[[151,92],1.46,.59],[[144,112],1.29,.51],[[148,140],.85,0]]),z([0,0,1,0],[[vt,1.06,.51],[[145,61],1.02,.35],[[128,88],.75,0]],!0),z([0,0,1,0],[[K,1.26,.55],[[177,75],1.11,.4],[[191,92],.79,0]],!0),z([1,0,0,1],[[[102,-24],2.45,0],[[104,21],2.34,.64],[Ge,2.18,.95],[Oe,2.25,.79],[pe,1.81,.74],[Be,1.5,.31],[Ae,1.6,.58],[de,1.77,.8],[K,2.14,.78],[[158,6],2.05,.31],[[154,-24],1.89,0]]),z([1,0,0,.81],[[Ge,1.52,.78],[je,1.5,.61],[he,1.67,.88],[Be,1.41,.42]]),z([1,0,0,.2],[[he,1.12,.55],[[148,72],1.04,.35],[K,1.22,.42]],!0),z([1,0,0,.6],[[je,1.29,.46],[[124,33],1.08,.5],[[111,3],.86,0]],!0),z([1,0,0,.81],[[pe,1.21,.6],[dt,1.13,.46],[[152,168],.76,0]]),z([1,0,0,.3],[[dt,.74,.34],[[135,158],.52,0]],!0),z([1,0,0,1],[[Be,1.09,.48],[_e,.95,.55],[[172,160],.67,0]]),z([1,0,0,1],[[_e,.68,.35],[[158,154],.49,0]],!0),z([1,0,0,.71],[[Ae,.98,.44],[Ie,.87,.36],[[190,145],.53,0]]),z([1,0,0,.8],[[de,1.19,.61],[Ne,1.06,.42],[[198,133],.67,0]]),z([1,0,0,.48],[[Ne,.75,.32],[Ie,.81,.3]],!0),z([1,0,0,.19],[[Ie,.62,.23],[[176,147],.49,0]],!0),z([1,0,0,.37],[[Ge,1.17,.56],[[124,79],.96,.41],[he,1.18,.38]],!0),z([1,0,0,.61],[[K,1.33,.44],[[159,36],1.14,.53],[[149,18],.86,.38],[[137,-12],.61,0]],!0),z([1,0,0,.86],[[Oe,1.56,.63],[[111,123],1.34,.46],[[122,161],.83,0]]),z([0,0,0,.18],[[je,1.53,.71],[[131,74],1.77,.85],[[129,96],1.75,.79],[pe,1.42,.64]]),z([0,0,0,.24],[[K,1.65,.64],[[163,68],1.57,.83],[[166,85],1.48,.79],[Ae,1.26,.49]]),z([0,0,0,1],[[Oe,1.21,.56],[he,1.32,.64],[[161,88],1.25,.77],[de,1.42,.51]]),z([0,0,0,1],[[pe,.9,.47],[[151,129],.85,.42],[_e,.71,.35]],!0)];qt.map(e=>e.points);function fs(e,t){const[[a,o],s,i]=e[t],[[r,l],c,n]=e[t+1],f=r-a,u=l-o,d=Math.hypot(f,u);function p(g){const[[y,w]]=e[Math.max(0,g-1)],[[S,C]]=e[Math.min(e.length-1,g+1)],k=S-y,F=C-w;return Math.max(-1.45,Math.min(1.45,(f*F-u*k)/Math.max(1,f*k+u*F)))}function h(g,y,w){if(g===0||g===e.length-1)return 0;const S=e[g-1],C=e[g],k=e[g+1],F=(D,m)=>(m[y]-D[y])/Math.hypot(m[0][0]-D[0][0],m[0][1]-D[0][1]),M=F(S,C),E=F(C,k);if(M*E<=0)return 0;const B=3*Math.min(Math.abs(M),Math.abs(E))/Math.hypot(1,1.45);return Math.sign(M)*Math.min(B,Math.abs(2*M*E/(M+E)))*d*Math.hypot(1,w)}const v=p(t),x=p(t+1);return[[a,o,f/d,u/d],[d,v,x],[s,c,i,n],[h(t,1,v),h(t+1,1,x),h(t,2,v),h(t+1,2,x)]]}function Wt(e,t="w",a="branch"){const o=i=>"vec"+i.length+"("+i.map(r=>r.toFixed(5)).join(",")+")";return`    vec4 path=vec4(0.);
`+e.slice(1).map((i,r)=>"    footSpan(path,uv,pixel,"+t+","+a+","+fs(e,r).map(o).join(",")+");").join(`
`)}function us({points:e,visibility:t,fine:a}){return`  gain=${"dot(blend,vec4("+t.map(i=>i.toFixed(2)).join(",")+"))"+(a?"*style.y":"")};
  if(gain>.001){
${Wt(e)}
    // Combine distinct tributaries only after the contiguous tube has
    // been reconstructed. Absorption accumulates, relief blends smoothly.
    path*=gain;
    field+=vec4(path.x,path.y*path.yzw);
  }`}const ps=`
void footSpan(inout vec4 field,vec2 uv,float pixel,float w,float branch,vec4 basis,vec3 curve,vec4 shape,vec4 rates){
  vec2 q=uv-basis.xy;
  float u=dot(q,basis.zw),v=dot(q,vec2(-basis.w,basis.z));
  if(abs(v)>curve.x*.39+23.||u< -23.||u>curve.x+23.)return;
  // Partition the tube at its common tangent planes. A sample exactly
  // at a shared knot receives half from either side, avoiding a raised
  // bead where two rounded segment caps would otherwise overlap.
  vec2 along=(vec2(u,curve.x-u)+vec2(v,-v)*curve.yz)*inversesqrt(1.+curve.yz*curve.yz);
  vec2 cover=smoothstep(vec2(-1.6),vec2(1.6),along);
  if(cover.x*cover.y==0.)return;
  float t=clamp(u/curve.x,0.,1.);
  float h=t*(1.-t)*mix(curve.y,-curve.z,t);
  float slope=(1.-2.*t)*mix(curve.y,-curve.z,t)-t*(1.-t)*(curve.y+curve.z);
  // Correct the chord projection toward the actual nearest point.
  t=clamp(t+((u-curve.x*t)+slope*(v-curve.x*h))/(curve.x*(1.+slope*slope)),0.,1.);
  h=t*(1.-t)*mix(curve.y,-curve.z,t);
  vec2 delta=vec2(u,v)-curve.x*vec2(t,h);
  float blend=t*t*(3.-2.*t);
  vec2 radiusDepth=mix(shape.xz,shape.yw,blend)
    +t*(1.-t)*mix(rates.xz,-rates.yw,t);
  float radius=radiusDepth.x*w;
  float superficial=radiusDepth.y;
  // Fine branches can rise independently without making the main stem
  // thicker. Keep both ends buried and leave common tangent cuts intact.
  float weak=1.-smoothstep(.50,.86,superficial);
  superficial+=branch*weak*.46*smoothstep(.03,.44,superficial);
  radius*=1.-.15*branch;
  // A wider, weaker optical footprint survives after the surface crest
  // has disappeared. Unitless approximation to depth-dependent scattering.
  float coverDepth=1.-superficial;
  vec2 widths=vec2(1.25*radius+1.7+1.55*coverDepth,radius+.74+coverDepth);
  vec2 blurred=widths*widths+pixel*pixel;
  float dist2=dot(delta,delta);
  vec2 weight=widths*inversesqrt(blurred)*exp(-dist2/blurred);
  vec2 part=weight*(cover.x*cover.y*superficial)*vec2(.77,.21+.79*superficial);
  // Resolve the slope across the vessel in its local frame. Depth and
  // endpoint fades modulate the amplitude without raising seams at knots.
  vec2 radial=vec2(dot(delta,vec2(basis.z,-basis.w)),dot(delta,basis.wz));
  field+=vec4(part,(-2.*part.y/blurred.y)*radial);
}
float footRampSlope(float a,float b,float x){
  float t=clamp((x-a)/(b-a),0.,1.);
  return 6.*t*(1.-t)/(b-a);
}
vec3 footVessels(vec3 q,vec3 controls,float side,float pixel,vec2 style,vec2 variation,out vec2 gradient){
  float pattern=3.*style.x;
  vec4 blend=1.-smoothstep(vec4(0.),vec4(1.),abs(vec4(0.,1.,2.,3.)-pattern));
  vec2 uv=vec2(q.x,q.z-.47*(q.y-40.));
  float distal=1.-smoothstep(116.,165.,uv.y);
  float proximal=smoothstep(-12.,79.,uv.y);
  // Columns of warp are the gradients of the two warped coordinates.
  // Propagate both through the graph so a slanted vein catches the key
  // on the correct side, including under a reflected left/right chart.
  float dd=-footRampSlope(116.,165.,uv.y);
  float dp=footRampSlope(-12.,79.,uv.y);
  mat2 warp=mat2(1.,-.75*controls.x*dd,0.,1.-.8*controls.y*(dd*proximal+dp*distal));
  uv-=controls.xy*vec2(.25+.75*distal,.2+.8*distal*proximal);
  // Warp the entire graph together. Low frequency changes the course and
  // successive, weaker bands perturb local curvature without breaking joins.
  vec2 phase=vec2(side*2.71,side*1.42)+pattern*vec2(1.51,-2.09);
  // Keep the direction of the long channels. Short waves would put
  // equally prominent bends at every junction and crimp the highlights.
  float angle=.039*uv.y+.83*side;
  float swing=2.6*(blend.y-blend.z);
  warp[0]+=swing*(.039*cos(angle)*distal*warp[1]+vec2(0.,sin(angle)*dd));
  uv.x+=swing*sin(angle)*distal;
  angle=.05*uv.x+side;
  warp[1]+=3.4*blend.w*(-.05*sin(angle)*proximal*warp[0]+vec2(0.,cos(angle)*dp));
  uv.y+=3.4*blend.w*cos(angle)*proximal;
  vec2 wave=uv.yx*vec2(.056,.051)+uv*.021+phase;
  vec2 scale=vec2(2.6,2.1)*cos(wave);
  warp*=mat2(1.+.021*scale.x,.056*scale.x,.051*scale.y,1.+.021*scale.y);
  uv+=vec2(2.6,2.1)*sin(wave);
  wave=uv*vec2(.09,.076)-uv.yx*.096-phase.yx;
  scale=vec2(.68,.53)*cos(wave);
  warp*=mat2(1.+.09*scale.x,-.096*scale.x,-.096*scale.y,1.+.076*scale.y);
  uv+=vec2(.68,.53)*sin(wave);
  // Slant the network as a unit so forks remain connected.
  warp[0]+=1.85*variation.y*footRampSlope(54.,102.,uv.y)*warp[1];
  uv.x-=variation.y*(1.-1.85*smoothstep(54.,102.,uv.y));
  float branch=variation.x*smoothstep(2.,18.,uv.y)*(1.-smoothstep(63.,94.,uv.y));
  float w=controls.z*(1.+.095*sin(uv.x*.073-uv.y*.087+side));
  vec4 field=vec4(0.);
  float gain;
${qt.map(us).join(`
`)}
  field.y=sqrt(field.y);
  float depth=.83+.19*cos(.082*uv.x+.069*uv.y+side)+.10*sin(.153*uv.x-.047*uv.y);
  // Different sections of the circuit are superficial on the two feet.
  float buried=side>0.?footGauss((uv.x-158.)/16.)*footGauss((uv.y-110.)/22.):
                       footGauss((uv.x-115.)/14.)*footGauss((uv.y-93.)/22.);
  // Suppress the opposite margin and bury short spans of the network.
  // A deeper vessel loses relief much faster than it loses coloration.
  float across=smoothstep(119.,176.,uv.x);
  float dominant=mix(1.-across,across,blend.z);
  float flank=mix(1.,.53+.62*dominant,blend.y+blend.z);
  float burial=footGauss((uv.y-74.+11.*sin(.18*uv.x+pattern))/13.);
  depth*=mix(1.-.77*buried,flank*(1.-.48*burial),1.-blend.x);
  // Expose a short crest on the inner instep and let the lower part
  // disappear under the skin before the knuckles.
  float crest=footGauss((uv.y-60.-side*6.)/36.);
  depth=mix(depth,.78+.34*crest+.105*sin(.11*uv.x+.074*uv.y+side),blend.y);
  // A steeply pointed ankle stretches the proximal chart along the shin.
  // Sink the relief before that bend, leaving some diffuse color visible.
  depth=min(depth,1.18)*mix(.16,1.,smoothstep(-6.,31.,uv.y));
  // Chain rule for the square root of the sum of squared path heights.
  gradient=warp*field.zw*(depth*depth/max(.0001,field.y));
  return vec3(field.xy*vec2(.25+.78*depth,depth*depth),depth);
}
`;function ds(e,t,a,o){const s=(i,r=0)=>Number.isFinite(i)?Math.max(r,Math.min(1,i*.01)):0;if(a?.set(s(t?.left?.toeMatte),s(t?.right?.toeMatte)),o)for(const[i,r]of wa.entries()){const l=r+"JointRelief";o[i].set(s(t?.left?.[l]),s(t?.right?.[l]))}return e.set(s(t?.left?.matte),s(t?.left?.rose,-1),s(t?.right?.matte),s(t?.right?.rose,-1))}const hs=`
uniform vec4 footFinish;
uniform vec2 toeMatte;
uniform vec2 toeJoints[5];
varying vec4 vFootField,vFootVein;
varying vec4 vFootStyle;
varying vec4 vFootRelief;
float footGauss(float x){return exp(-x*x);}
${ya}
${xa}
${ka}
${ps}
// The same millimetre chart is used by the instep and the vessel paths.
// Its dimensionless slope feeds both the live normal and UV baking passes.
vec3 footSlope(vec2 gradient,float side){
  return vec3(side*gradient.x,-.47*gradient.y,gradient.y);
}
// Each toe has a short dorsal depression, a rounded shoulder and a pair
// of shallow creases. Evaluate the slopes in the rest skin so they follow
// the hinges. No horizontal color stroke or baked direction of lighting.
vec2 jointSlope(vec3 q,float pixel,float textureNoise,float compression,float side){
  if(q.z<125.||q.y<9.||q.y>33.||pixel>=2.)return vec2(0.);
  vec2 gain;
  vec3 center;
  float scale,skew;
  if(q.x<154.){
    gain=toeJoints[0];center=vec3(137.,23.,182.);scale=1.33;skew=.24;
  }else if(q.x<175.){
    gain=toeJoints[1];center=vec3(166.6,17.,183.);scale=1.;skew=.10;
  }else if(q.x<189.){
    gain=toeJoints[2];center=vec3(182.5,16.9,171.);scale=.84;skew=.32;
  }else if(q.x<201.){
    gain=toeJoints[3];center=vec3(194.7,16.,156.);scale=.72;skew=.41;
  }else{
    gain=toeJoints[4];center=vec3(205.6,15.4,138.);scale=.60;skew=.18;
  }
  float strength=side>0.?gain.x:gain.y;
  if(strength<=0.)return vec2(0.);
  vec3 d=(q-center)/scale;
  float mask=smoothstep(-4.,0.,d.y)*(1.-smoothstep(5.,7.,abs(d.x)))
    *(1.-smoothstep(8.,11.,abs(d.z)));
  if(mask<=0.)return vec2(0.);
  // Two flanking transitions around the joint. The narrower transverse
  // creases use their own curved axes and fade first at a distance.
  vec2 t=d.xz;
  vec2 joint=-dorsalSection(t,vec2(.14,-2.1),vec2(3.3,5.35),vec2(.13,0.)).yz
    +.48*dorsalSection(t,vec2(3.4,-3.2),vec2(2.45,5.8),vec2(.2,0.)).yz
    -.42*dorsalSection(t,vec2(-2.4,-2.5),vec2(2.85,5.88),vec2(.14,0.)).yz;
  vec2 u=t.yx+vec2(.14*textureNoise,0.);
  vec2 crease=-.36*dorsalSection(u,vec2(.44,-.5),vec2(.94,5.07),vec2(-skew,.038)).zy
    -.14*dorsalSection(u,vec2(-1.81,1.),vec2(.79,3.9),vec2(.17-skew,.018)).zy;
  float footprint=pixel/scale;
  float folds=(.87+.34*clamp(compression,0.,1.))*(1.-smoothstep(.39,1.36,footprint));
  return strength*mask*((1.-smoothstep(1.15,2.,footprint))*joint+folds*crease);
}
void footSkin(inout SkinSample s,vec3 p,inout float specular,out float recess){
  recess=0.;
  vec3 q=1000.*vec3(abs(p.x),p.yz);
  float pixel=length(fwidth(q))*.55;
  if(p.y>.205)return;
  vec4 detail=p.x>0.?dorsalLeft:dorsalRight;
  vec4 crest=p.x>0.?crestLeft:crestRight;
  if(dot(abs(vFootField)+abs(vFootVein)+abs(vFootRelief)+detail,vec4(1.))+crest.w<.0001)return;
  float x=q.x,y=q.y,z=q.z;
  vec3 form=dorsalHeight(q,pixel,detail);
  vec4 wall=lateralProfile(q,pixel,crest.w);
  float rise=form.x+wall.x;
  s.relief.slope+=wall.yzw*vec3(sign(p.x),1.,1.);
  // Approximate the blocked solid angle from the depth below the
  // surrounding wall, using a soft 2.4 mm horizon radius. A convex
  // shoulder stays open. Apply visibility only in the lighting pass.
  float depth=max(0.,-wall.x);
  recess=1.-1./(1.+.174*depth*depth);
  s.relief.slope+=footSlope(form.yz,sign(p.x));
  // Reuse the filtered, irregular complexion already sampled on the
  // rest mesh. A periodic pigment function reads as stripes on the instep.
  float fleck=clamp(2.4*s.variation.x,-1.,1.);
  float mottling=clamp(.73*fleck+1.18*s.variation.y,-1.,1.);
  // Work relative to the existing complexion, before applying local
  // flushing and vessel contrast. Both controls taper out at the ankle.
  float luma=dot(s.pigment,vec3(.2126,.7152,.0722));
  s.pigment=max(vec3(0.),mix(vec3(luma),s.pigment,1.+.63*vFootRelief.w))*exp2(vFootRelief.z);
  float warm=clamp(vFootField.x,-1.4,1.65);
  s.pigment*=1.+max(warm,0.)*vec3(.071,-.204,-.164)+min(warm,0.)*vec3(-.02,-.145,-.097);
  // Separate pink capillary patches from the smaller pigment grain.
  // The two scales are filtered in the rest chart so neither slides
  // when the foot swings. Keep flushed regions from becoming flat red.
  float cloud=clamp(3.3*s.variation.x-1.1*s.variation.y,-1.,1.);
  float flush=.24*cloud*vFootField.y*(.38+.62*smoothstep(.0,.84,max(warm,0.)));
  s.pigment*=exp(mottling*vFootField.y*vec3(.092,.124,.133)+flush*vec3(.071,-.102,-.078));
  s.oil=clamp(s.oil+.036*flush,0.,.94);
  float plantar=1.-smoothstep(3.,18.,y);
  s.rough=clamp(s.rough+vFootField.w*(.123*plantar-.052+.073*fleck),.1,.96);
  // Slightly lower absorption on stretched, exposed skin. The height
  // field supplies the moving highlight, never a fixed white stripe.
  float exposed=smoothstep(.09,.98,rise);
  s.pigment*=exp(crest.z*exposed*vec3(.111,.159,.173));
  float stretch=crest.z*smoothstep(0.,2.6,wall.x);
  s.pigment*=exp(stretch*vec3(.155,.216,.265));
  s.rough-=.030*clamp(rise,0.,1.);
  if(vFootVein.w>.001&&pixel<5.){
    vec2 gradient;
    vec3 vessel=footVessels(q,vFootVein.xyz,sign(p.x),pixel,vFootStyle.xy,crest.xy,gradient);
    float coverage=vFootVein.w*(1.-smoothstep(2.,5.,pixel));
    vessel.xy*=coverage;
    // Absorption is broad and faint. The narrower raised surface uses
    // the skin's own finish and receives the moving studio lights.
    // Buried blood attenuates long wavelengths preferentially. Keep the
    // shallowest crests closer to the surrounding skin tone.
    vec3 extinction=mix(vec3(.153,.068,.047),vec3(.102,.078,.069),smoothstep(.38,1.18,vessel.z));
    float absorb=vessel.x*vFootStyle.w;
    s.pigment*=exp(-extinction*absorb/(1.+.31*absorb));
    float ridge=vessel.y*vFootStyle.z;
    // A 1.407 mm height scale, with a saturating response at junctions.
    float taper=1./(1.+.50*ridge);
    float relief=1.407*coverage*vFootStyle.z*taper*taper;
    s.relief.slope+=relief*footSlope(gradient,sign(p.x));
    float shallow=crest.z*smoothstep(.09,.76,ridge);
    s.pigment*=exp(shallow*vec3(.118,.169,.19));
    s.rough-=.023*shallow;
  }
  // The coarse mesh response remains active at larger distances.
  s.rough=max(.10,s.rough-.016*min(vFootRelief.x,1.));
  // A dry surface broadens the main lobe and reduces the narrow oil
  // reflection. Preserve local roughness differences from the skin tile.
  float ridge=p.x>0.?ankleGain.x:ankleGain.y;
  if(ridge>0.&&z<150.)s.height+=ridge*ankleHeight(q);
  vec2 finish=(p.x>0.?footFinish.xy:footFinish.zw)*skinMask()*(1.-smoothstep(153.,200.,y));
  s.rough=min(.96,s.rough+.145*finish.x);
  s.oil*=1.-.89*finish.x;
  // Match the metatarsal arc. Let dry tips diffuse a broad window
  // reflection without changing the skin color or the nail material.
  float toes=(p.x>0.?toeMatte.x:toeMatte.y)*smoothstep(117.,161.,z+.48*(x-150.))
    *(1.-smoothstep(40.,80.,y))*skinMask();
  s.rough=min(.96,s.rough+.13*toes);
  s.oil*=1.-.90*toes;
  specular*=1.-.78*toes;
  // Target the instep, leaving the warmer toe pads and ankle alone.
  float instep=footGauss((z-119.)/59.)*smoothstep(8.,28.,y);
  s.pigment*=exp(finish.y*instep*vec3(.126,-.091,-.055));
  if(vFootRelief.y>.001){
    // Two short, diverging creases localized to the outer ball, only
    // during flexion. Leave the long surface between the tendons clear.
    vec3 u=q-vec3(192.,22.,106.);
    float offset=u.z+.15*u.x+.28*u.y+.007*u.x*u.x+.36*fleck;
    float fold=footGauss(offset/1.3)*footGauss(u.x/13.)
      +.56*footGauss((offset-5.+.29*u.x)/.93)*footGauss((u.x-5.)/8.);
    float gain=vFootRelief.y*footGauss(u.y/13.)*(1.-smoothstep(1.,2.6,pixel));
    s.height-=4.1*gain*fold;
    s.pigment*=1.-min(.35,.22*gain*fold);
  }
  vec2 joint=jointSlope(q,pixel,fleck,vFootField.z,p.x);
  s.relief.slope+=vec3(sign(p.x)*joint.x,0.,joint.y);
  // Only compressed dorsal skin bunches into small folds. No transverse
  // stroke through the relaxed toes, even with flexion lines turned up.
  if(vFootField.z>.6&&z>122.&&pixel<1.4){
    vec2 u=q.xz-vec2(135.,181.);
    vec2 v=q.xz-vec2(180.,158.);
    float fold=footGauss(u.x/5.9)*footGauss((u.y+.13*u.x+.031*u.x*u.x+.55*fleck)/1.1)
      +.52*footGauss(v.x/3.4)*footGauss((v.y+.51*v.x+.38*fleck)/.86);
    float depth=fold*smoothstep(.60,1.54,vFootField.z)*smoothstep(12.,21.,y);
    s.height-=1.8*depth*(1.-smoothstep(.35,1.4,pixel));
  }
}
`,gt=[8,0],yt=[7,16],xt=[.5,36],kt=[-17,23],wt=[15,33],H=(e,...t)=>({weight:e,points:t}),ms=[H("central",[[4,-46],1.45,0],[[4,-22],1.58,.81],[gt,1.45,.66],[yt,1.58,.85],[xt,1.21,.7],[[-1,51],1.03,.52],[[1,74],.65,0]),H("central",[yt,1.14,.31],[wt,1.27,.62],[[19,47],.94,.34],[[20,70],.64,0]),H("lateral",[[-25,-42],1.45,0],[[-24,-4],1.34,.25],[kt,1.13,.32],[[-21,48],.95,.43],[[-19,75],.62,0]),H("lateral",[kt,.91,.16],[[-9,32],1,.26],[xt,.88,.17]),H("central",[gt,1,.21],[[17,-13],.98,.29],[[19,-38],.72,0]),H("lateral",[wt,.89,.18],[[26,25],1.18,.26],[[30,8],.86,0])];function vs({points:e,weight:t}){return`  {
${Wt(e,"width","0.")}
    path*=${t};
    path*=path;
    field+=path.xy*path.xy;
  }`}const gs=`
void handVessels(inout SkinSample s,vec2 uv,float side,float pixel,float mask,vec4 settings){
  if(mask<=0.||settings.x+settings.y<=0.||pixel>=5.)return;
  mask*=smoothstep(-46.,-23.,uv.y)*(1.-smoothstep(55.,75.,uv.y))*(1.-smoothstep(2.,5.,pixel));
  if(mask<=0.)return;
  // The broad collecting path is visible through a thicker layer over
  // the metacarpals. The extra attenuation follows the swept vein chart.
  float cover=footGauss((uv.y-38.)/17.)*footGauss((uv.x-6.)/15.);
  float layoutMix=settings.w-.5;
  float distal=smoothstep(17.,72.,uv.y);
  uv.x-=layoutMix*mix(24.,4.,distal);
  uv+=vec2(1.85,1.43)*sin(.047*uv.yx+.028*uv+side*vec2(1.3,2.3)+layoutMix*4.);
  uv+=vec2(.61,.55)*sin(.141*uv.yx-.061*uv-side+layoutMix*6.);
  float width=settings.z*(1.+.09*sin(.137*uv.y-.08*uv.x+side));
  float central=.61+.39*smoothstep(-.48,-.07,layoutMix);
  float lateral=.48+.92*(1.-smoothstep(-.5,.01,layoutMix))+.27*smoothstep(.19,.5,layoutMix);
  vec2 field=vec2(0.);
${ms.map(vs).join(`
`)}
  field=sqrt(sqrt(field));
  // Buried segments retain a diffuse color after the skin above them
  // flattens. Attenuate reflected light, never add blue to the albedo.
  float crest=.80+.17*sin(.090*uv.y+.074*uv.x+side)+.09*sin(.164*uv.y-.051*uv.x);
  vec3 extinction=mix(vec3(.32,.110,.066),vec3(.285,.146,.117),crest);
  extinction*=1.+cover*vec3(.40,1.15,.72);
  float absorb=mask*settings.x*field.x*(.55+.5*crest);
  s.pigment*=exp(-extinction*absorb);
  float ridge=mask*settings.y*field.y*crest*crest;
  // One studio height unit is 0.105 mm.
  s.height+=6.2*ridge/(1.+.45*ridge);
}
`,Kt=[-.148,.014,.145],Ht=[.012,-.351,-.334],bt=e=>"vec3("+e.join(",")+")",ys=`
const vec3 handUndertone=${bt(Kt)};
const vec3 handBlood=${bt(Ht)};
`;function si(e,t,a){const o=(t?.saturation??0)*.0077,s=2**((t?.lightness??0)*.01),i=(t?.cool??0)*.01,r=.2126*e.r+.7152*e.g+.0722*e.b,l=(c,n)=>Math.max(0,c+(c-r)*o)*s*Math.exp(Kt[n]*i+Ht[n]*a);return e.setRGB(l(e.r,0),l(e.g,1),l(e.b,2))}const xs=`
${ys}
${gs}
// Split dense capillary color into the surface tint and the extra
// attenuation on a grazing path through the flushed tissue.
float handBloodDepth=0.;
float thumbDensity=0.;
void handSkin(inout SkinSample s,vec3 p){
  vec2 uv=vFootVein.xy;
  float pixel=.55*length(fwidth(uv));
  if(p.y<.45||abs(p.x)<.22||dot(abs(vFootField)+abs(vFootRelief)+abs(vFootStyle),vec4(1.))<.00001)return;
  float luma=dot(s.pigment,vec3(.2126,.7152,.0722));
  s.pigment=max(vec3(.0),mix(vec3(luma),s.pigment,1.+.77*vFootRelief.w))*exp2(vFootRelief.z);
  s.pigment*=exp(vFootRelief.y*handUndertone);
  // Capillary color is strongest beside and just beyond a joint. Pigment
  // variation changes its density without drawing a continuous red band.
  float fleck=clamp(2.5*s.variation.x-1.4*s.variation.y,-1.,1.);
  float cloud=clamp(1.7*s.variation.y+.87*s.variation.x,-1.,1.);
  float warm=clamp(vFootField.x,-1.,4.5)*(1.+.31*vFootField.y*fleck);
  handBloodDepth=.84*max(0.,warm-.91);
  warm-=handBloodDepth;
  vec3 transmission=max(0.,warm-1.)*vec3(.06,0.,-.055);
  s.pigment*=exp(warm*handBlood+transmission+vFootField.y*(cloud*vec3(.107,.146,.153)+fleck*vec3(.018,-.046,-.035)));
  float shine=vFootField.w*(1.+.19*fleck);
  s.rough=clamp(s.rough-.124*shine,.16,.96);
  s.oil=clamp(s.oil+.24*shine,0.,.94);
  thumbDensity=max(0.,-vFootStyle.w);
  handVessels(s,uv,sign(p.x),pixel,vFootVein.w,max(vec4(0.),vFootStyle.xzyw));
  // The coarse mesh raises the whole joint. Resolve the smaller radius
  // of the extensor hood between adjacent vertex rings as a height field.
  // Both slopes converge on the shaft instead of leaving a hard step.
  float hood=max(0.,-vFootVein.w);
  if(hood>0. && pixel<4.){
    float d=vFootVein.z;
    float shoulder=sqrt(d*d+21.5)-sqrt(d*d+1.+.38*pixel*pixel);
    s.height+=4.3*shoulder*hood*(1.-smoothstep(1.8,4.,pixel));
  }
  float crease=vFootField.z;
  if(crease>.005&&pixel<1.5){
    float d=vFootVein.z+.19*fleck;
    float fold=footGauss(d/.59)+.43*footGauss((d+2.65+.26*cloud)/.46);
    float depth=crease*fold*(1.-smoothstep(.4,1.5,pixel));
    s.height-=1.1*depth;
    s.pigment*=1.-.13*depth;
  }
}
`,ke=Object.freeze({Eyes:["None","ThinLiner","SoftSmokey","FullThinLiner","CatEye","PandaSmudge","DramaticSmudge","DoubleMod","ClassicBar"],Blush:["None","Angled","Apple","LowSweep","HighCurve"],Lips:["None","Natural","Hollywood","Cupid"]}),$t={Foundation:{bApplyFoundation:!1,PresetIndex:0,Color:[0,0,0,0],Intensity:.5,Roughness:.65,Concealer:.57},Eyes:{Type:"None",Edge:.5,SecondaryStrength:1,PrimaryColor:[.086,.013,.004,1],SecondaryColor:[0,0,0,1],Roughness:.75,Opacity:.85,Metalness:0},Blush:{Type:"None",Color:[.224,.011,.02,1],Intensity:.4,Roughness:.6},Lips:{Type:"None",Color:[.22,.01,.008,1],Roughness:.25,Opacity:.7,Metalness:1}},ie=Object.keys($t),ks=e=>va("epic/makeup/"+e);function tt(e,t){return t?e==="Foundation"?t.bApplyFoundation?"Foundation":null:t.Type==="None"?null:t.Type:null}const Jt=e=>ie.map(t=>tt(t,e?.[t])).filter(Boolean),St=e=>!!e&&ie.some(t=>tt(t,e[t]));function Yt(e={}){if(!e||typeof e!="object"||Array.isArray(e))throw Error("Invalid makeup document.");const t={};for(const[a,o]of Object.entries($t)){const s=e[a]===void 0?{}:e[a],i=(l,c)=>{if(!l)throw Error("Invalid makeup setting · "+a+" "+c)};i(s&&typeof s=="object"&&!Array.isArray(s),"layer");const r=t[a]={};for(const[l,c]of Object.entries(o)){const n=Object.hasOwn(s,l)?s[l]:c;if(Array.isArray(c)){i(Array.isArray(n)&&n.length===4&&n.every(f=>Number.isFinite(f)&&f>=0&&f<=1),l),r[l]=n.slice();continue}i(l==="Type"?ke[a].includes(n):l==="PresetIndex"?Number.isInteger(n)&&n>=-1&&n<35:l==="bApplyFoundation"?typeof n=="boolean":Number.isFinite(n)&&n>=0&&n<=1,l),r[l]=n}}return t}function Zt(e,t,a=.1,o=.1){if(t===-1)return[...e.slice(0,3),1];const s=Math.max(...e.slice(0,3)),i=Math.min(...e.slice(0,3)),r=s-i,l=1+o*(2-t%7),c=r+s*a*(1-Math.floor(t/7));return[...e.slice(0,3).map((f,u)=>{const d=r?(s-f)/r:u===0?0:1;return Math.max(0,Math.min(1,(s-c*d)*l))}),1]}const ws=e=>new q(e.skin).toArray();function oi(e){const t=Ia[String(e).replace(/^ue:/,"")];return t?Yt(t.MakeupSettings):null}function bs(e){const t=e.creatorMakeup??Yt(),a=t.Foundation;return a.PresetIndex===-1||a.Color[3]!==0&&(!e.makeupBase||e.makeupBase===e.skin)?t:{...t,Foundation:{...a,Color:Zt(ws(e),a.PresetIndex)}}}const me=new Map,Le=new Map;function Ss(e){if(e==="Foundation")return[1024,2];if(ke.Blush.includes(e))return[4096,1];if(ke.Eyes.includes(e))return[2048,2];if(ke.Lips.includes(e))return[2048,1];throw Error("Unknown makeup layer.")}async function Ms(e,t){const[a,o]=Ss(e),s=a*o,i=typeof DecompressionStream=="function"?new Uint8Array(await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()):ba(t);if(i.length!==s*a)throw Error("Damaged makeup mask · "+e);for(let r=s;r<i.length;r++)i[r]+=i[r-s];return{data:i,size:a,channels:o}}function Fs(e){if(!Le.has(e)){if(!me.has(e)){const t=async()=>{const a=await fetch(ks(e+".bin"));if(!a.ok)throw Error("Missing makeup mask · "+e);Le.set(e,await Ms(e,new Uint8Array(await a.arrayBuffer())))};me.set(e,t().finally(()=>me.delete(e)))}return me.get(e)}}const ii=e=>Promise.all(Jt(e).map(Fs)),Ls=e=>Jt(e).every(t=>Le.has(t));function zs(e){const{data:t,size:a,channels:o}=Le.get(e),s=new De(t,a,a,o===2?ca:fa);return s.name="Makeup · "+e,s.generateMipmaps=!0,s.minFilter=X,s.magFilter=W,s.anisotropy=4,s.needsUpdate=!0,s}function Ds(){const e={makeupOn:{value:!1},paintShape:{value:new U},paintFlags:{value:new O},paintOpacity:{value:new O},paintFinish:{value:new O},paintExtra:{value:new Me}},t={};for(const s of["Base","Conceal","Cheek","Primary","Secondary","Lip"])e["paint"+s]={value:new q};for(const s of ie)e["paint"+s+"Mask"]={value:null};function a(){for(const s of ie){const i=e["paint"+s+"Mask"];i.value?.dispose(),i.value=null,t[s]=null}}function o(s){const i=s.creatorMakeup,r=s.shade==="studio"&&St(i);if(e.makeupOn.value=r,!r){(!i||!St(i))&&a();return}if(!Ls(i))throw Error("Prepare makeup textures before showing this appearance.");const{Foundation:l,Blush:c,Eyes:n,Lips:f}=bs(s);for(const[d,p]of ie.entries()){const h=tt(p,i[p]);if(e.paintFlags.value.setComponent(d,h?1:0),h===t[p])continue;const v=e["paint"+p+"Mask"];v.value?.dispose(),v.value=h?zs(h):null,t[p]=h}const u=(d,p)=>e["paint"+d].value.fromArray(p);u("Base",l.Color),u("Conceal",Zt(l.Color,0,0,.17)),u("Cheek",c.Color),u("Primary",n.PrimaryColor),u("Secondary",n.SecondaryColor),u("Lip",f.Color),e.paintShape.value.set(n.Edge??.5,n.SecondaryStrength??1),e.paintOpacity.value.set(l.Intensity,n.Opacity,c.Intensity,f.Opacity),e.paintFinish.value.set(l.Roughness,n.Roughness,c.Roughness,f.Roughness),e.paintExtra.value.set(l.Concealer,n.Metalness,f.Metalness)}return{uniforms:e,dispose:a,update:o,get enabled(){return e.makeupOn.value}}}const Cs=`
uniform bool makeupOn;
uniform vec2 paintShape;
uniform sampler2D paintFoundationMask,paintEyesMask,paintBlushMask,paintLipsMask;
uniform vec4 paintFlags,paintOpacity,paintFinish;
uniform vec3 paintExtra,paintBase,paintConceal,paintCheek,paintPrimary,paintSecondary,paintLip;
struct MakeupSample {float metal;float coverage;float specular;float fuzz;};
MakeupSample applyMakeup(inout vec3 base,inout float rough,float cavity){
  MakeupSample s=MakeupSample(0.,0.,.5,1.);
  if(!makeupOn)return s;
  vec2 st=vec2(vTileUV.x*2.,1.-vTileUV.y);
  vec4 m=paintFlags*paintOpacity*(1.-step(.5,vTileUV.x));
  vec2 foundation=texture2D(paintFoundationMask,st).rg*vec2(m.x,paintExtra.x*paintFlags.x*(1.-step(.5,vTileUV.x)));
  float cheek=texture2D(paintBlushMask,st).r*m.z;
  vec2 eyes=texture2D(paintEyesMask,st).rg;
  eyes=pow(eyes,vec2(exp2((paintShape.x-.5)*2.6)))*m.y;
  eyes.y*=paintShape.y;
  float lip=texture2D(paintLipsMask,st).r*m.w;
  s.coverage=clamp(dot(foundation+eyes,vec2(1.))+cheek+lip,0.,1.);
  if(s.coverage<=0.)return s;
  base=mix(base,paintBase,foundation.x);
  base=mix(base,paintConceal,foundation.y);
  base=mix(base,paintCheek,cheek);
  base=mix(base,paintPrimary,eyes.x);
  base=mix(base,paintSecondary,eyes.y);
  base=mix(base,paintLip,lip);
  float r=mix(rough,paintFinish.x,foundation.x);
  r=mix(r,.6,foundation.y);
  r=mix(r,paintFinish.z,cheek);
  r=mix(r,paintFinish.y,eyes.x);
  r=mix(r,paintFinish.y,eyes.y);
  // The browser has a single cavity channel. Preserve its concavity
  // response while the native multi-channel micro-cavity is unavailable.
  r=mix(r,.8*r,1.-cavity);
  r=mix(r,paintFinish.w,lip);
  rough=mix(rough,clamp(r,.2,.8),s.coverage);
  s.metal=mix(mix(0.,paintExtra.y,eyes.x),paintExtra.y,eyes.y);
  s.metal=mix(s.metal,paintExtra.z,lip);
  s.fuzz=(1.-foundation.x)*(1.-foundation.y)*(1.-cheek)*(1.-eyes.x)*(1.-eyes.y)*(1.-lip);
  s.specular=mix(.5,min(.5,mix(.8*cavity,.8,lip)),s.coverage);
  return s;
}`,at=e=>typeof e=="string"&&/^#[a-f0-9]{6}$/i.test(e),Es={color:"#ffffff",opacity:50};function Xt(e){return at(e?.color)&&Number.isInteger(e.opacity)&&e.opacity>=0&&e.opacity<=100?{color:e.color,opacity:e.opacity}:Es}let Ke=Xt(Et("studioOnePiece"));const Mt=Et("baseLayerColor");let Qt=at(Mt)?Mt:null;function ni(e,t){Ke=Xt(e),Qt=at(t)?t:null}function ri(e,t=!1){if(!e.topology)return n=>n;const{offsets:a,neighbors:o}=e.topology,{anchor:s}=e,i=[],r=[];for(let n=0;n<s.length;n+=3){const f=Math.abs(s[n]),u=s[n+1],d=s[n+2],p=t?R(.195,.124,f)*R(.002,-.053,d)*R(.725,.79,u)*R(1.04,.968,u):R(.161,.114,f)*R(.045,.1,d)*R(1.13,1.19,u)*R(1.38,1.31,u);p>0&&a[n/3+1]>a[n/3]&&(i.push(n/3),r.push(p))}const l=new Float32Array(s.length),c=new Float32Array(i.length*3);return n=>{l.set(n);for(let f=0;f<(t?14:18);f++){for(let u=0;u<i.length;u++){const d=i[u],p=a[d],h=a[d+1];let v=0,x=0,g=0;for(let C=p;C<h;C++){const k=3*o[C];v+=l[k],x+=l[k+1],g+=l[k+2]}const y=.82*r[u],w=y/(h-p),S=1-y;c[3*u]=l[3*d]*S+v*w,c[3*u+1]=l[3*d+1]*S+x*w,c[3*u+2]=l[3*d+2]*S+g*w}for(let u=0;u<i.length;u++){const d=i[u]*3,p=u*3;l[d]=c[p],l[d+1]=c[p+1],l[d+2]=c[p+2]}}for(const f of i){const u=f*3,d=Math.hypot(l[u],l[u+1],l[u+2])||1;l[u]/=d,l[u+1]/=d,l[u+2]/=d}return l}}const Rs=`
uniform bool baseLayer,momentum,tailored;
uniform float seamTension;
uniform vec3 baseTint;
// Distances on the unposed body in metres. The sleeve runs along the
// forearm, independently of the crop hem, even when the wrists hang low.
void fittingSet(vec3 p,out float suit,out float seam,out vec3 fabric){
 float x=abs(p.x),y=p.y,z=p.z;
 float arm=smoothstep(.19,.285,x);
 float collar=1.416+.049*smoothstep(.002,.116,x)+.025*(1.-smoothstep(-.065,.06,z))-y;
 float cuff=momentum?dot(vec3(.526,1.115,.123)-vec3(x,y,z),vec3(.69,-.54,.48)):
                     dot(vec3(.456,1.001,.129)-vec3(x,y,z),vec3(.53,-.61,.59));
 float crop=y-1.108+.28*arm+.005*cos(21.*x);
 float upper=min(collar,min(crop,cuff));
 float hip=smoothstep(.01,.175,x);
 float waist=.964+.028*hip-y;
 float side=abs(z-.034);
 float split=exp(-side*32.)*smoothstep(.138,.185,x);
 float hem=y-.739-.014*hip-.046*split;
 if(tailored){
   // Level band at the back, curving around the iliac crest. The two
   // cuffs return up the side seam and stay attached to their legs.
   waist=1.003+.008*(1.-hip)-y;
   hem=y-.757-.008*hip-.033*exp(-abs(z+.006)*21.)*smoothstep(.121,.19,x)+.005*(1.-smoothstep(.012,.072,x));
 }
 float lower=min(min(waist,hem),.235-x);
 suit=aaPositive(max(upper,lower));
 float top=aaPositive(upper),pants=aaPositive(lower);
 float binding=piping(collar-.006,.006)+piping(crop-.008,.008)+piping(cuff-.012,.012);
 float raglan=x-.104-.56*(1.438-y);
 // Run the front stitch down the side panel, outside the moving fold.
 // Keep the rear stitch and sleeve in their own material coordinates.
 float rear=x-.099-.039*smoothstep(1.1,1.31,y);
 float panel=mix(rear,.051-z+.18*(x-.141),smoothstep(-.012,.036,z)*(1.-smoothstep(.19,.26,x)));
 float panels=mix(panel,raglan,smoothstep(1.255,1.37,y));
 float stitching=piping(panels,.0012)+piping(cuff-.022,.0013)+piping(crop-.014,.0011)+piping(collar-.011,.0011);
 float belt=piping(waist-.017,.017);
 float tape=max(piping(hem-.006,.006),piping(side,.005)*smoothstep(.14,.177,x)*aaPositive(waist-.033));
 float seams=piping(waist-.033,.0018)+piping(hem-.012,.0012)+piping(x,.0013)*aaPositive(waist-.034);
 // Shallow folds at the inside of each elbow and along the hip crease.
 float crease=cuff+.22*z+.014*sin(45.*y+21.*z);
 float sleeve=sin(crease*194.)*sin(crease*57.)*arm*smoothstep(.024,.10,cuff);
 float diagonal=y-.38*x+.009*sin(24.*x);
 vec2 fold=(diagonal-vec2(.795,.852)) / vec2(.013,.02);
 vec2 ridges=fold*exp(-fold*fold);
 float pleat=dot(ridges,vec2(2.8,1.55))*smoothstep(.038,.11,z)
            *smoothstep(.009,.072,x)*smoothstep(.014,.052,hem)*smoothstep(.04,.09,waist);
 float drape=sin(187.*(crop+.011*cos(41.*x)))*smoothstep(.09,.15,z)
            *smoothstep(.018,.05,crop)*(1.-smoothstep(.05,.106,crop));
 float folds=(.74*sleeve+.34*drape)*top+.74*pleat*pants;
 seam=top*(binding+.65*stitching)+pants*(belt+1.8*tape+.6*seams)+folds*1.7;
 fabric=baseTint;
 fabric*=1.-top*(.20*binding+.26*stitching)-pants*(.13*belt+.32*seams)+.075*folds;
 fabric=mix(fabric,baseTint*1.32+.026,.84*tape*pants);
 if(tailored){
   float back=1.-smoothstep(-.065,-.005,z);
   float crotch=back*smoothstep(.01,.04,hem)*(1.-smoothstep(.785,.854,y));
   // Short folds radiate from the inseam and lose tension toward the side.
   float dist=hem-.022-.095*x+.004*sin(x*53.);
   vec2 f=vec2(dist,dist-.015+.12*x)/vec2(.004,.005);
   vec2 ripple=f*exp(-f*f);
   float gathers=dot(ripple,vec2(1.,.55))*crotch*seamTension*
     smoothstep(.009,.034,x)*(1.-smoothstep(.045,.103,x));
   float joinLine=aaPositive(waist-.031)*(back+smoothstep(.04,.095,z)*.48);
   float center=joinLine*(piping(x,.0013)+.32*piping(x-.0028,.00055));
   float band=piping(waist-.031,.0014)+.4*piping(waist-.027,.00065);
   float cuffEdge=piping(hem-.004,.0038)+.65*piping(hem-.01,.0008);
   float selvedge=piping(z+.006,.003)*smoothstep(.128,.174,x)*aaPositive(waist-.03);
   float pressure=joinLine*exp(-x*79.)*seamTension;
   float under=back*(1.-smoothstep(.76,.836,y))*smoothstep(.002,.022,hem);
   float stitch=piping(hem-.009,.0007)+piping(waist-.028,.0007);
   float thread=stitch*(.55+.45*sin(1700.*x))*(1.-smoothstep(.0008,.002,fwidth(x)));
   float gusset=smoothstep(.039,.085,z)*(1.-smoothstep(.78,.87,y))*smoothstep(.012,.036,hem);
   float dart=exp(-abs(x-.009-.27*hem)*170.)*gusset*seamTension;
   seam=top*(binding+.65*stitching+folds)+pants*(band+cuffEdge+.32*center+selvedge+3.8*gathers+.45*thread-.7*dart);
   float knit=1.-.1*belt-.2*band-.12*center-.08*pressure-.37*under-.15*gathers+.51*cuffEdge+.43*selvedge+.27*thread-.10*dart;
   fabric=baseTint*mix(1.-.18*binding-.15*stitching+.07*folds,knit,pants);
 }
}
`;function Ts(){const e={...Za("Face","Body"),slotGains:{value:new O(1,1,1,1)}};function t(a){ft(e,"Face",a),ft(e,"Body",a);const o=ne(a,"Face"),s=ne(a,"Body");e.slotGains.value.set(o?.roughGain??1,o?.specGain??1,s?.roughGain??1,s?.specGain??1)}return{uniforms:e,update:t}}const Ps=`
uniform vec4 tintFace,tintBody,finishFace,finishBody,slotGains;
void materialInstance(inout SkinSample s,inout MakeupSample m){
  bool body=vTileUV.x>=.5;
  vec4 tint=body?tintBody:tintFace;
  if(tint.a<=0.)return;
  vec4 param=body?finishBody:finishFace;
  vec2 gain=body?slotGains.zw:slotGains.xy;
  if(tint.x>=0.)s.pigment=mix(s.pigment,tint.xyz*mix(vec3(1.),s.pigment,param.w),tint.a);
  float rough=param.x<0.?s.rough:param.x;
  s.rough=mix(s.rough,clamp(rough*gain.x,.025,1.),tint.a);
  if(param.y>=0.)m.metal=mix(m.metal,param.y,tint.a);
  float spec=param.z<0.?m.specular:param.z*2.;
  m.specular=mix(m.specular,clamp(spec*gain.y,0.,4.),tint.a);
}
`;function li(e,t){if(!e?.isSpotLight||!e.castShadow||!Number.isFinite(t)||t<=0)return 0;const{camera:a,focus:o}=e.shadow,s=2*Math.tan(e.angle*o);return 5e-4*Math.min(da,t)*(1/a.near-1/a.far)/s}const Os=`
#if defined(USE_SHADOWMAP) && defined(SHADOWMAP_TYPE_PCF_SOFT) && !defined(USE_REVERSED_DEPTH_BUFFER) && NUM_SPOT_LIGHT_SHADOWS == 1 && NUM_DIR_LIGHT_SHADOWS == 0
#define CLOSE_KEY_DISK
uniform float keyDiskScale;
float diskVisibility=1.;
vec2 receiverSlope;
void prepareKeyDisk(vec4 clip){
  // Compute the receiver plane before branching on per-fragment visibility.
  vec3 p=clip.xyz/max(clip.w,.00001);
  vec3 dx=dFdx(p),dy=dFdy(p);
  float det=dx.x*dy.y-dy.x*dx.y;
  vec2 slope=vec2(dx.z*dy.y-dy.z*dx.y,dx.x*dy.z-dy.x*dx.z);
  receiverSlope=clamp(slope*sign(det)/max(abs(det),1.e-12),vec2(-.25),vec2(.25));
}
float keyDiskShadow(sampler2D depths,vec2 size,float strength,float bias,float unusedRadius,vec4 clip){
  if(clip.w<=0.)return 1.;
  vec3 p=clip.xyz/clip.w;
  p.z+=bias;
  if(any(lessThan(p,vec3(0.)))||any(greaterThan(p,vec3(1.))))return 1.;

  // Share 36 texels between Three's 3x3 PCF Soft footprint and a 5x5
  // footprint. Fractional border weights keep both fixed to the shadow grid.
  vec2 pixel=p.xy*size;
  vec2 f=fract(pixel+.5);
  vec2 origin=pixel-f;
  vec2 slope=receiverSlope/size;
  vec3 sum=vec3(0.);
  for(int j=-2;j<=3;j++)for(int i=-2;i<=3;i++){
    vec2 offset=vec2(i,j),d=offset-f;
    vec2 a=saturate(2.-abs(d)),b=saturate(3.-abs(d));
    float dz=p.z-unpackRGBAToDepth(texture2D(depths,(origin+offset)/size));
    float gap=dz+dot(slope,d);
    float blocker=b.x*b.y*(gap>0.?1.:0.);
    sum+=vec3(a.x*a.y*(dz>0.?1.:0.),blocker,blocker*max(0.,gap));
  }

  // Match the additional per-axis variance of a disk (r²/4). The two
  // box variances differ by 4/3 texel². Clamp at the larger footprint so
  // nearby contacts stay tight without a second shadow pass or jitter.
  float radius=keyDiskScale*size.y*sum.z/max(.00001,sum.y);
  float blend=saturate(radius*radius*(3./16.));
  diskVisibility=1.-strength*mix(sum.x/9.,sum.y/25.,blend);
  return diskVisibility;
}
#else
#define keyDiskShadow getShadow
#endif
`,Ft="#include <shadowmap_pars_fragment>",Bs="#include <lights_fragment_begin>",As=`
#ifdef CLOSE_KEY_DISK
  prepareKeyDisk(vSpotLightCoord[0]);
#endif
`+ia.lights_fragment_begin.replace("getShadow( spotShadowMap[ i ]","keyDiskShadow( spotShadowMap[ i ]");function Gs(e){const t={value:0},a=ha(e);function o(i,r){a.update(r),i>0!=t.value>0&&(i>0?e.defines.USE_KEY_DISK=1:delete e.defines.USE_KEY_DISK,e.needsUpdate=!0),t.value=i}function s(i){i.uniforms.keyDiskScale=t,t.value>0&&(i.fragmentShader=i.fragmentShader.replace(Ft,Ft+`
`+Os).replace(Bs,As)),a.compile(i)}return{update:o,compile:s}}const He=Ze["studio/quality-presets.json"],Z=Object.keys(He.presets),js={AutoExposureBias:[-15,15],BloomIntensity:[0,8],LensFlareIntensity:[0,16],VignetteIntensity:[0,1],BlueCorrection:[0,1],ExpandGamut:[0,1],ToneCurveAmount:[0,1],MotionBlurAmount:[0,1],MotionBlurMax:[0,100],PathTracingMaxBounces:[1,128]},_s={fstop:0,focus:0},Is={fstop:[0,32],focus:[0,1e4]},Ns=(e,[t,a])=>Math.max(t,Math.min(e,a));function ze(e){const t=Z[e];return{name:t??"NewProfile",flags:{...He.presets[t??"Medium"]},post:{...He.post},optics:{..._s}}}function Us(e="Epic"){return{selected:Math.max(0,Z.indexOf(e)),profiles:Z.map((t,a)=>ze(a))}}const we=e=>e>=0&&e<Z.length,ea=e=>e?.studio?null:e?.profiles?.[e.selected]??null;function Vs(e,t){let a=e,o=1;for(;t.some(s=>s.name===a);)a=e+"_"+o++;return a}function ci(e,t,a){const{profiles:o,selected:s}=e,i=o[s];switch(t){case"select":if(!Number.isInteger(a)||!o[a])throw Error("Unknown rendering profile");e.selected=a;break;case"reset":if(!we(s))throw Error("Choose a built-in profile to reset.");o[s]=ze(s);break;case"remove":if(we(s))throw Error("Built-in profiles cannot be removed.");o.splice(s,1),e.selected=0;break;case"clone":case"add":{const r=t==="clone"?structuredClone(i):ze(-1);r.name=Vs(t==="clone"?i.name+"_Clone":r.name,o),o.push(r),e.selected=o.length-1;break}case"rename":{if(we(s))throw Error("Built-in profile names are reserved.");const r=typeof a=="string"?a.trim():"";if(!r||r.length>120)throw Error("Enter a profile name of 1 to 120 characters.");if(Z.includes(r))throw Error("Epic, High and Medium are reserved profile names.");i.name=r;break}default:throw Error("Unknown profile operation")}return ea(e)}function fi(e){if(!e||!Array.isArray(e.profiles)||e.profiles.length<3)throw Error("Invalid rendering profile list");const t=Us();for(let a=0;a<e.profiles.length;a++){const o=e.profiles[a],s=ze(a);if(!o||typeof o!="object"||typeof o.name!="string"||!o.name.trim()||o.name.length>2048)throw Error("Invalid profile name");!we(a)&&!Z.includes(o.name)&&(s.name=o.name);for(const[i,r]of[["flags",{PreviewScreenPercentage:[1,400]}],["post",js],["optics",Is]])for(const[l,c]of Object.entries(s[i])){const n=o[i]?.[l];if(n!==void 0){if(typeof n!=typeof c||typeof n=="number"&&!Number.isFinite(n))throw Error("Invalid rendering option "+l);if(r[l]){const f=Ns(n,r[l]);s[i][l]=["PreviewScreenPercentage","PathTracingMaxBounces"].includes(l)?Math.round(f):f}else typeof c=="boolean"&&(s[i][l]=n)}}t.profiles[a]=s}return Number.isInteger(e.selected)&&t.profiles[e.selected]&&(t.selected=e.selected),e.studio===!0&&(t.studio=!0),t}function ui(e,t,a,o,s=!1){const i=!s&&a?.flags.bPreviewingScreenPercentage?a.flags.PreviewScreenPercentage/100:1,r=Math.min(i,o/Math.max(1,e,t),Math.sqrt((s?24:10)*1e6/Math.max(1,e*t)));return[Math.max(1,Math.round(e*r)),Math.max(1,Math.round(t*r))]}let Lt=0,ve;async function qs(){const e=await fetch("/studio/micro-normal.bin"),t=new Uint8Array(await e.arrayBuffer());if(!e.ok||t.length!==1024*1024*4)throw Error("Invalid baked skin micro-normal map");const a=new De(t,1024,1024,Ye);return a.name="Pore slopes • cavity • second moment",a.wrapS=a.wrapT=Je,a.generateMipmaps=!0,a.magFilter=W,a.minFilter=X,a.anisotropy=4,a.needsUpdate=!0,a}async function Ws(){ve??=qs().catch(a=>{throw ve=null,a});const e=await ve;Lt++;let t=!1;return{texture:e,release(){t||(t=!0,--Lt===0&&(ve=null,e.dispose()))}}}const Ks=`
uniform sampler2D skinMicro;
struct MicroSample {vec3 slope;float cavity;float variance;float fade;};
MicroSample skinNormals(vec3 p,float scale,float amount){
  vec3 dx=dFdx(p),dy=dFdy(p);
  float footprint=max(length(dx),length(dy))/scale;
  float fade=1.-smoothstep(.00038,.0012,footprint);
  MicroSample m;
  m.slope=vec3(0.);
  m.cavity=0.;
  m.variance=.00865*amount*amount;
  m.fade=fade;
  // At full-body distances preserve the footprint-averaged roughness and
  // skip all three fetches. The transition depends on resolution and zoom.
  if(fade<=0.||amount<=0.)return m;
  vec3 w=abs(cross(dx,dy));
  w/=max(1.e-16,max(w.x,max(w.y,w.z)));
  w*=w;w*=w;
  w/=max(1.e-6,w.x+w.y+w.z);
  float frequency=1./(.0512*scale);
  vec3 uv=p*frequency;
  dx*=frequency;dy*=frequency;
  vec4 a=textureGrad(skinMicro,uv.zy+.321,dx.zy,dy.zy);
  vec4 b=textureGrad(skinMicro,uv.xz-.084,dx.xz,dy.xz);
  vec4 c=textureGrad(skinMicro,uv.xy,dx.xy,dy.xy);
  vec2 bias=vec2(128./255.);
  vec3 slope=vec3(0.,a.g-bias.y,a.r-bias.x)*w.x
            +vec3(b.r-bias.x,0.,b.g-bias.y)*w.y
            +vec3(c.rg-bias,0.)*w.z;
  vec2 moments=a.ba*w.x+b.ba*w.y+c.ba*w.z;
  float variance=max(0.,.25*moments.y-dot(slope,slope));
  m.slope=slope*(amount*fade);
  m.cavity=(moments.x-.12783)*fade*amount;
  m.variance=mix(.00865,variance,fade)*amount*amount;
  return m;
}`,ge=new Map;async function Hs(e){const t=await ga(e);if(t.length!==2048*2048*4)throw Error("Invalid body detail map");const a=new De(t,2048,2048,Ye);return a.name="Body normal and cavity · 1002 · "+e,a.generateMipmaps=!0,a.minFilter=X,a.magFilter=W,a.anisotropy=4,a.needsUpdate=!0,a}async function ta(e=2){if(!Number.isInteger(e)||e<0||e>8)throw Error("Invalid body texture index");let t=ge.get(e);t||(t={owners:0,pending:Hs(e).catch(s=>(ge.delete(e),console.warn(s.message),null))},ge.set(e,t));const a=await t.pending;if(!a)return null;t.owners++;let o=!1;return{texture:a,index:e,release(){o||(o=!0,--t.owners===0&&(ge.delete(e),a.dispose()))}}}function $s(e,t,a){let o=e,s=e.index,i=0;return{async select(r){if(!o||r===s)return;s=r;const l=++i;if(o.index===r){a("");return}a("Loading body texture "+r+"…");const c=await ta(r);if(i!==l){c?.release();return}if(!c){a("Body texture "+r+" unavailable. Showing "+o.index+".");return}t.value=c.texture,o.release(),o=c,a("")},dispose(){i++,o?.release(),o=null}}}const Js=`
#ifdef STUDIO_PREVIEW
uniform sampler2D bodyDetailMap;
uniform float bodyDefinition;
// UV tile 1002 uses the original body layout, independently of the face.
// Filter out the fine grain under the opaque fitting layer. Its broad
// contours can still catch light without changing the fabric or opacity.
void bodyRelief(vec3 p,float suit,float stocking,inout CustomChannels mapped,inout float cavity){
  vec2 uv=vec2(2.*vTileUV.x-1.,1.-vTileUV.y);
  vec2 dx=dFdx(uv),dy=dFdy(uv);
  float amount=bodyDefinition*(1.-stocking)*(1.-smoothstep(1.31,1.346,p.y));
  float panel=smoothstep(.925,.985,p.y)*(1.-smoothstep(1.16,1.21,p.y));
  amount*=mix(1.,panel,suit);
  if(amount<=0.||uv.x<0.)return;
  float lod=.5*log2(max(1.,max(dot(dx,dx),dot(dy,dy))*2048.*2048.));
  vec4 broad=textureLod(bodyDetailMap,uv,max(2.3,lod));
  vec4 detail=textureGrad(bodyDetailMap,uv,dx,dy);
  vec2 slope=(broad.xy*2.-1.)/max(.4,broad.z*2.-1.);
  vec2 fine=(detail.xy*2.-1.)/max(.4,detail.z*2.-1.)-slope;
  // Increase the larger forms without magnifying pores at high strength.
  mapped.bodySlope.xy=amount*slope;
  mapped.bodySlope.zw=min(amount,1.)*(1.-suit)*fine;
  cavity*=1.-min(.72,amount*mix(detail.a,broad.a,suit))*(1.-customBody.w);
}
#endif
`;function Ys(e,t,a,o,s){if(!Number.isInteger(o)||!Number.isInteger(s)||s<2||2*s>=o||[e,t,a].some(p=>p.length!==o*o*4))throw Error("Invalid skin sample dimensions.");const i=o-s,r=i*i*4,l=new Uint8ClampedArray(r*2),c=Float32Array.from({length:i},(p,h)=>h<s?.5-.5*Math.cos(Math.PI*h/s):1),n=new Float64Array(6),f=[e,e,e,t,a,a],u=[0,1,2,1,0,1];for(let p=0;p<i;p++)for(let h=0;h<i;h++){const v=c[h],x=c[p],g=(h+p*i)*4,y=(h+p*o)*4,w=h<s?y+4*i:y,S=p<s?y+4*i*o:y,C=S+w-y;for(let k=0;k<6;k++){const F=f[k],M=u[k],E=g+(k<4?k:r+k-4);l[E]=x*(v*F[y+M]+(1-v)*F[w+M])+(1-x)*(v*F[S+M]+(1-v)*F[C+M]),n[k]+=l[E]}}const d=Array.from(n,p=>p/(i*i*255));for(let p=0;p<i;p++)for(let h=0;h<i;h++){const v=(p*i+h)*4+3,x=h===i-1?v+4-4*i:v+4,g=h===0?v+4*i-4:v-4,y=p===i-1?v+4*i-r:v+4*i,w=p===0?v+r-4*i:v-4*i;l[v-1+r]=128+2*(l[x]-l[g]),l[v+r]=128+2*(l[y]-l[w])}return{data:new Uint8Array(l.buffer),width:i,mean:d}}async function Zs(e){const t=await createImageBitmap(await Ta(e),{colorSpaceConversion:"none"});try{if(t.width!==2048||t.height!==2048)throw Error("Invalid skin map.");const a=document.createElement("canvas");a.width=a.height=2048;const o=a.getContext("2d");return o.drawImage(t,0,0),o.getImageData(0,0,2048,2048).data}finally{t.close()}}async function Xs(e){const t=await Promise.all(e.keys.map(Zs)),{data:a,width:o,mean:s}=Ys(...t,2048,144),i=new $e(a,o,o,2);return i.name=e.title,i.wrapS=i.wrapT=Je,i.generateMipmaps=!0,i.minFilter=X,i.magFilter=W,i.needsUpdate=!0,{texture:i,mean:s}}const ae=new Map;function Qs(e){const t=ae.get(e)??{pending:Xs(e),users:0};return ae.set(e,t),t.users++,t.pending.then(a=>({...a,release(){--t.users===0&&(a.texture.dispose(),ae.delete(e))}}),a=>{throw ae.get(e)===t&&ae.delete(e),a})}function eo(e,t=Qs){const a={skinSampleMap:{value:null},skinSample:{value:new O},skinSampleMean:{value:new O},skinSampleMode:{value:new O}};let o,s,i,r,l,c=!1,n=!1;function f(){const g=i,y=r&&o;a.skinSample.value.set(y?g.skinTileWidth*.001:0,g.skinTileBump*.01,g.skinTileRough*.01,g.skinTileColor*.01),a.skinSampleMode.value.setZ(r?.gray?1:0).setW(g.skinTileTint*.01)}function u(){o?.release(),o=null,a.skinSampleMap.value=null}function d(g,y){if(!c){if(r=Pt.get(Ga(g)),i=y,r&&r.item!==l&&(u(),s=null,n=!1,l=r.item),f(),!r){n&&(n=!1,e(""));return}o||s||n||p(r.item)}}function p(g){e("Loading "+g.title+"…");const y=t(g).then(w=>{if(c||s!==y){w.release();return}o=w,a.skinSampleMap.value=w.texture,a.skinSampleMean.value.fromArray(w.mean),a.skinSampleMode.value.setX(w.mean[4]).setY(w.mean[5]),f(),e("")},()=>{c||s!==y||(n=!!r,e(n?g.title+" is missing or invalid. Showing procedural skin. Check Settings → Integrations → Packages.":""))}).finally(()=>{s===y&&(s=null)});s=y}async function h(){for(;s;)await s;if(n)throw Error(r.item.title+" is unavailable. Download it in Packages or choose Procedural before baking.")}function v(g){!n||g.detail!==r?.item.id||(n=!1,p(r.item))}globalThis.addEventListener?.("humanoit-library-installed",v);function x(){globalThis.removeEventListener?.("humanoit-library-installed",v),c=!0,u()}return{uniforms:a,update:d,dispose:x,ready:h,get failed(){return n}}}const to=`
uniform highp sampler2DArray skinSampleMap;
uniform vec4 skinSample,skinSampleMean,skinSampleMode;
vec2 sampleSlope(vec2 uv){
  vec4 pair=texture(skinSampleMap,vec3(uv,1.));
  vec2 normal=(pair.rg-skinSampleMode.xy)*vec2(-2.,2.);
  vec2 gray=(pair.ba-128./255.)*(255./180.);
  return mix(normal,gray,skinSampleMode.z);
}
void libraryDetail(vec3 p,float zone,float region,inout MicroSample relief,inout vec3 color,inout float rough){
  if(skinSample.x<=0.)return;
  vec3 uv=p/skinSample.x;
  vec3 weights=abs(cross(dFdx(p),dFdy(p)));
  weights/=max(max(weights.x,weights.y),max(weights.z,1.e-16));
  weights*=weights;weights*=weights;weights/=max(dot(weights,vec3(1.)),.00001);
  vec2 u=uv.zy+vec2(.231,.417),v=uv.xz+.617,w=uv.xy+vec2(.384,.766);
  vec4 tile=weights.x*texture(skinSampleMap,vec3(u,0.))+weights.y*texture(skinSampleMap,vec3(v,0.))+weights.z*texture(skinSampleMap,vec3(w,0.));
  vec2 a=sampleSlope(u),b=sampleSlope(v),c=sampleSlope(w);
  vec3 slope=vec3(0.,a.yx)*weights.x+vec3(b.x,0.,b.y)*weights.y+vec3(c,0.)*weights.z;
  relief.slope=mix(relief.slope,clamp(slope,vec3(-.29),vec3(.29))*relief.fade*region,skinSample.y*zone);
  relief.cavity*=1.-.55*skinSample.y;
  rough=clamp(rough+skinSample.z*zone*(tile.a-skinSampleMean.a),.22,.92);
  vec3 mean=max(skinSampleMean.rgb,vec3(.01));
  color*=exp(skinSample.w*2.25*clamp((tile.rgb-mean)/mean,vec3(-.19),vec3(.19)));
  // Calibrate tint relative to the default Petite swatch in linear light.
  color*=mix(vec3(1.),pow(mean/(vec3(231.,187.,170.)/255.),vec3(2.2)),skinSampleMode.w);
}
`,le=8,$=I/le,T=$-2;let ye;function ao(){if(ye)return ye;const e=Pa(152023),t=new Uint8Array(I*I*4),a=T*T*T;let o=new Float32Array(a),s=new Float32Array(a);for(let i=0;i<3;i++){for(let r=0;r<a;r++)o[r]=e()-.5;for(const r of[1,T,T*T]){for(let c=0;c<a;c++){const n=Math.floor(c/r)%T,f=n?c-r:c+(T-1)*r,u=n<T-1?c+r:c-(T-1)*r;s[c]=(o[f]+4*o[c]+o[u])/6}const l=s;s=o,o=l}for(let r=0;r<T;r++)for(let l=0;l<$;l++)for(let c=0;c<$;c++){const n=r%le*$+c+(Math.floor(r/le)*$+l)*I,f=(c+T-1)%T,u=(l+T-1)%T;t[4*n+i]=Math.round(128+125*Math.tanh(o[(r*T+u)*T+f]*3.6))}}return ye=t,ye}const so=`
uniform vec4 skinPatches;
vec3 patchSlice(vec2 xy,float z){
  vec2 tile=vec2(mod(z,${le}.),floor(z/${le}.));
  vec2 uv=(tile*${$}.+1.5+xy)/${I}.;
  return textureLod(dermis,vec3(uv,2.),0.).rgb;
}
vec3 patchVolume(vec3 p){
  vec3 coord=mod(p,${T}.);
  float z=floor(coord.z);
  vec3 v=mix(patchSlice(coord.xy,z),patchSlice(coord.xy,mod(z+1.,${T}.)),fract(coord.z));
  return (v-128./255.)*6.6;
}
vec3 bodyVariation(vec3 p){
  // Avoid facial and neck skin. Keep the pattern on the same tissue
  // as it bends, irrespective of projection, seams or library tile size.
  float weight=1.-smoothstep(1.285,1.425,p.y);
  if(max(skinPatches.x,skinPatches.y)<=0.)return vec3(1.);
  vec3 q=p*skinPatches.z+vec3(.764,1.327,1.891)*skinPatches.w;
  float px=max(length(dFdx(q)),length(dFdy(q)));
  if(weight<=0.)return vec3(1.);
  // Rotate and decorrelate each octave. Fade it as its spacing drops
  // below a pixel, without lowering the contrast of larger patches.
  vec3 broad=patchVolume(q)*(.66*(1.-smoothstep(.45,1.6,px)));
  vec3 mid=patchVolume(2.61*q.zxy+16.77)*(.62*(1.-smoothstep(.17,.61,px)));
  vec3 fine=patchVolume(5.93*q.yzx+8.19)*(.44*(1.-smoothstep(.076,.27,px)));
  vec3 field=broad+mid.gbr+fine.brg;
  float pigment=clamp(field.r+.18*(field.b*field.b-.75),-2.8,2.8)*skinPatches.x;
  float flush=clamp(field.g+.22*field.g*field.b,-2.8,2.8)*skinPatches.y;
  return exp(-weight*(pigment*vec3(.082,.105,.124)+flush*vec3(-.018,.049,.033)));
}
`,oo=[[.08,.233,.455,.649],[.22,.1,.336,.344],[.432,.118,.198,0],[.753,.113,.007,.007],[1.411,.358,.004,0],[2.722,.078,0,0]],se=129,be=65;let io;function no(){const e=new Uint16Array(se*be*4);for(let t=0;t<be;t++){const a=1.5*(t/(be-1))**2,o=[];for(const[s,i,r,l]of oo)for(let c=-32;c<=32;c++){const n=c/8,f=a*s*n;Math.abs(f)>Math.PI||o.push([Math.cos(f),Math.sin(f),Math.exp(-.5*n*n),i,r,l])}for(let s=0;s<se;s++){const i=s*2/(se-1)-1,r=Math.sqrt(1-i*i);let l=0,c=0,n=0,f=0,u=0,d=0;for(const[h,v,x,g,y,w]of o){const S=x*(Math.max(0,h*i+v*r)-Math.max(0,i));l+=S*g,c+=S*y,n+=S*w,f+=x*g,u+=x*y,d+=x*w}const p=(t*se+s)*4;e[p]=Re.toHalfFloat(l/f),e[p+1]=Re.toHalfFloat(c/u),e[p+2]=Re.toHalfFloat(n/d)}}return e}function ro(){const e=new De(io??=no(),se,be,Ye,ua);return e.magFilter=e.minFilter=W,e.name="Skin diffusion • cosine × curvature",e.needsUpdate=!0,e}const lo=`
uniform sampler2D skinDiffusion;
uniform vec2 skinRenderFlags;
uniform vec4 skinSpread,skinBack,skinLight;
float skinExposure,skinWeight,skinOilWeight,skinFilmWidth,skinCurvature;
vec3 skinMacroNormal,skinEnergy;
vec3 diffuseProfile(float cosine,vec3 curvature){
  vec3 uv=(sqrt(clamp(curvature/1.5,0.,1.))*64.+.5)/65.;
  float x=(cosine*64.+64.5)/129.;
  return vec3(texture2D(skinDiffusion,vec2(x,uv.r)).r,
              texture2D(skinDiffusion,vec2(x,uv.g)).g,
              texture2D(skinDiffusion,vec2(x,uv.b)).b);
}
void RE_Direct_Dermal(const in IncidentLight light, const in vec3 pos, const in vec3 N,
 const in vec3 V, const in vec3 coatNormal, const in PhysicalMaterial mat,
 inout ReflectedLight sum) {
  if(skinWeight<=0.){
    RE_Direct_Physical(light,pos,N,V,coatNormal,mat,sum);
    return;
  }
  vec3 L=light.direction;
  float nl=saturate(dot(N,L)),t=clamp(dot(skinMacroNormal,L),-1.,1.);
  // Mix two complete GGX lobes with a common Fresnel response.
  PhysicalMaterial oilMat=mat;
  oilMat.roughness=min(mat.roughness,skinFilmWidth);
  vec3 base=BRDF_GGX_Multiscatter(L,V,N,mat);
  vec3 oil=BRDF_GGX(L,V,N,oilMat);
  vec3 sheen=mix(base,oil,skinWeight*skinOilWeight);
  // Leave the broad tissue response under a smoother mobile surface film.
  // Occlusion at the contact seam is applied after direct lighting.
  float film=lipCoating(vForm);
  if(film>0.){
    PhysicalMaterial coat=mat;
    coat.roughness=clamp(.45-.265*cosmetics.y,.205,.5);
    float glancing=pow(1.-saturate(dot(N,V)),5.);
    float fresnel=.032+.968*glancing;
    coat.specularColor=vec3(.032);
    float amount=film*cosmetics.y;
    sheen=mix(sheen*(1.-fresnel*amount),BRDF_GGX(L,V,N,coat),amount);
  }
  sum.directSpecular+=nl*light.color*sheen;

  vec3 scatter=skinSpread.rgb*skinCurvature;
  vec3 filtered=max(vec3(0.),vec3(max(t,0.))+diffuseProfile(t,scatter));
  vec3 blend=skinWeight*skinSpread.a*min(vec3(1.),skinSpread.rgb*vec3(1.4,.83,.62));
  vec3 delta=(filtered-nl)*blend*skinRenderFlags.x;
  // Projected rest-space chord, with an obliquity correction. Thick
  // regions fade fully before the 32 mm cap in the baked attribute.
  float back=max(0.,-t);
  float phase=mix(1.,pow(saturate(-dot(L,V)),4.),skinBack.z);
  // A thin MSAA triangle may cover a sample outside its pixel center.
  // Keep the exponential in its physical domain even at a degenerate rim.
  float thickness=clamp(vOptics.y,0.,32.);
  float depth=thickness/max(.0001,skinBack.y*(.62+.38*back));
  vec3 trans=exp(-depth*vec3(1.,2.45,3.65))*vec3(.86,.46,.32);
  trans*=skinWeight*skinBack.x*back*phase*(1.-smoothstep(19.,31.,thickness))*skinRenderFlags.y;
  vec3 lit=light.color*BRDF_Lambert(mat.diffuseColor);
  vec3 response=nl+delta+trans;
  // A direct light on the side of an opened fold should not retain
  // the deep red of a grazing ray. Only the dense component varies.
  if(handBloodDepth>0.)
    response*=exp(handBlood*handBloodDepth*(1.-smoothstep(.41,.95,t)));
  // The crest over the thumb joint loses more of a direct lamp than the
  // soft pad at its sides. Keep ambient light and surface glints intact.
  if(thumbDensity>0.)
    response*=exp2(-.71*thumbDensity*smoothstep(.2,.76,t));
  sum.directDiffuse+=lit*response;
  skinEnergy+=lit*(abs(delta)+trans);

  float fuzz=pow(1.-saturate(dot(skinMacroNormal,V)),3.)*(.14+.86*max(t,0.));
  sum.directSpecular+=light.color*fuzz*skinLight.y*.19*skinWeight;
}
#undef RE_Direct
#define RE_Direct RE_Direct_Dermal
`,co=`
// Allow uncoated tissue to diffuse. The less translucent lip coating
// independently attenuates scattering and leaves a sharper reflection.
skinWeight=skinExposure*max(skinMask(),.74*lipBorder(vForm)*(1.-lipCoating(vForm))*(1.-vFeatures.y));
// A contact shadow blocks the external lamp, not transport inside the
// tissue. Use the same diffusion lookup at the posed lip roll, including
// the exposed rim of the seal. Derivatives measure local curvature in
// inverse millimetres and are evaluated outside divergent branches.
float outerLip=lipBorder(vForm)*vLipBand.z*skinRegion.w;
float kx=length(dFdx(skinMacroNormal))/max(1.e-5,1000.*length(dx));
float ky=length(dFdy(skinMacroNormal))/max(1.e-5,1000.*length(dy));
skinCurvature=mix(vOptics.x,max(vOptics.x,min(1.5,max(kx,ky))),outerLip);
skinWeight=max(skinWeight,skinExposure*outerLip);
skinEnergy=vec3(0.);
skinOilWeight=surface.oil;
skinFilmWidth=clamp(.49-.214*skinOil.y-.04*surface.sweat+2.8*surface.relief.variance,.245,.55);
`,fo=`
if(skinLight.z>.5 && skinExposure>0.){
  int mode=int(skinLight.z);
  vec3 inspect=surface.pigment;
  if(mode==2)inspect=vec3(surface.skinRough);
  if(mode==3)inspect=vec3(skinOilWeight);
  if(mode==4)inspect=vec3(vOptics.x*2.);
  if(mode==5)inspect=vec3(vOptics.y/32.);
  if(mode==6)inspect=skinEnergy*4.;
  if(mode==7)inspect=totalSpecular;
  if(mode==8)inspect=normal*.5+.5;
  if(mode==9)inspect=vec3(.5)+surface.relief.slope*2.1;
  if(mode==10)inspect=vec3(surface.relief.fade);
  outgoingLight=mix(outgoingLight,inspect,skinExposure);
}
`,uo=`
#if defined(USE_SHADOWMAP) && !defined(SHADOWMAP_TYPE_VSM) && (NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SPOT_LIGHT_SHADOWS > 0)
  #if NUM_DIR_LIGHT_SHADOWS > 0
  #define STUDIO_SHADOW directionalShadowMap[0]
  vec4 lightSpace=vDirectionalShadowCoord[0];
  DirectionalLightShadow keyShadow=directionalLightShadows[0];
  vec3 keyEnergy=directionalLights[0].color;
  vec3 keyDirection=directionalLights[0].direction;
  #else
  #define STUDIO_SHADOW spotShadowMap[0]
  vec4 lightSpace=vSpotLightCoord[0];
  SpotLightShadow keyShadow=spotLightShadows[0];
  IncidentLight closeKey;
  getSpotLightInfo(spotLights[0],geometryPosition,closeKey);
  vec3 keyEnergy=closeKey.color;
  #ifdef STUDIO_KEY_FLAG
    keyEnergy*=studioKeyFlag(lightSpace.xy/max(.00001,lightSpace.w));
  #endif
  vec3 keyDirection=closeKey.direction;
  #endif
  vec3 shadowPos=lightSpace.xyz/max(.00001,lightSpace.w);
  vec3 du=dFdx(shadowPos),dv=dFdy(shadowPos);
  float keyCos=saturate(dot(skinMacroNormal,keyDirection));
  float strength=skinBack.w*skinWeight*skinSpread.a*keyCos*skinRenderFlags.x;
  if(receiveShadow && strength>0. && skinSpread.r>0. && lightSpace.w>0.){
    #ifdef CLOSE_KEY_DISK
    // Reuse the spot visibility already integrated for the direct light.
    float centerShadow=diskVisibility;
    #else
    float centerShadow=getShadow(STUDIO_SHADOW,keyShadow.shadowMapSize,keyShadow.shadowIntensity,
      keyShadow.shadowBias,keyShadow.shadowRadius,lightSpace);
    #endif
    // Orthonormalize the local axes before applying the world-space radius.
    float proj=dot(dx,dy)/max(dot(dx,dx),1.e-14);
    vec3 sx=du/max(length(dx),1.e-7);
    vec3 sy=(dv-proj*du)/max(length(dy-proj*dx),1.e-7);
    float visibility=0.;
    for(int tap=0;tap<8;tap++){
      float angle=float(tap)*2.399963;
      vec3 offset=(sx*cos(angle)+sy*sin(angle))*(.00062+float(tap)*.00034)*min(3.,skinSpread.r);
      vec3 coord=shadowPos+offset;
      visibility+=texture2DCompare(STUDIO_SHADOW,coord.xy,coord.z+keyShadow.shadowBias);
    }
    float broadShadow=mix(1.,visibility*.125,keyShadow.shadowIntensity);
    vec3 penumbra=(broadShadow-centerShadow)*min(skinSpread.rgb,vec3(1.))*vec3(.66,.18,.07);
    vec3 change=penumbra*strength*keyEnergy*BRDF_Lambert(material.diffuseColor);
    reflectedLight.directDiffuse=max(vec3(0.),reflectedLight.directDiffuse+change);
    skinEnergy+=abs(change);
  }
  #undef STUDIO_SHADOW
#endif
`,po=[266232,466840,480360,246072,102580,62816,44480,33209.2,26629.2,23684.4,20932.8,20035.2,24202.4,39956.8,53236,43016,32613.2,44496,50104,14400.8,3200,1506,942,610,442,368,319.6,294,277.6,276,290],ho=[223296,303956,407560,528600,413280,103292,23388.8,16156.4,14550,16684,20862,25773.6,31589.6,39036.4,46592,53412,53788,45072,37020,28324.4,14677.2,9443.6,6509.6,5148.8,4345.2,3750.12,3226.56,2795.12,2407.92,2051.96,1794.28],mo=po.map((e,t)=>{const a=400+10*t,o=(l,c,n)=>Math.exp(-.5*((a-l)*(a<l?c:n))**2),s=1.056*o(599.8,.0264,.0323)+.362*o(442,.0624,.0374)-.065*o(501.1,.049,.0382),i=.821*o(568.8,.0213,.0247)+.286*o(530.9,.0613,.0322),r=1.217*o(437,.0845,.0278)+.681*o(459,.0385,.0725);return{x:s,y:i,z:r,eu:66e9*a**-3.33,ph:29e13*a**-4.75,o:e,h:ho[t]}});function zt(e,t,a,o,s){let i=0,r=0,l=0;for(const{x:c,y:n,z:f,eu:u,ph:d,o:p,h}of mo){const v=2*a*e*(u+(d-u)*t),x=o*(h+(p-h)*s)*(Math.LN10*150/645e3),g=Math.exp(-v)*(.37*Math.exp(-.42*x)+.63*Math.exp(-2.4*x));i+=c*g,r+=n*g,l+=f*g}return[3.2406*i-1.5372*r-.4986*l,-.9689*i+1.8758*r+.0415*l,.0557*i-.204*r+1.057*l]}function vo(e,t){const a=.036+.145*(1-t)**3,o=zt(a,.18,.08,.012,.76),s=e.skinMelanin/100,i=zt(a+(s<0?a*.98:.32)*s,e.skinPheo/100,e.skinEpidermis/1e3,e.skinBlood*.012/35,e.skinOxygen/100),r=e.skinWarmth*.003,l=e.skinOlive*.002,c=[r-.45*l,l,-r-.55*l],n=i.map((d,p)=>Math.log(Math.max(.006,d/o[p]))),f=.27*n[0]+.63*n[1]+.1*n[2],u=.56/(1+.64*Math.abs(f));return n.map((d,p)=>Math.exp(f+u*(d-f)+c[p]))}async function go(e,t){const a=e==="epic"?await Ct("studio/epic.skin"):await fetch("/studio/"+e+".skin"),o=new Uint8Array(await a.arrayBuffer());if(!a.ok||o.length!==t*2)throw Error("Skin optics data does not match "+e+" mesh");const s=new Float32Array(t*2);for(let i=0;i<s.length;i+=2)s[i]=o[i]/510,s[i+1]=o[i+1]*32/255;return new _(s,2)}function yo(e){const t=ro(),a=new q,o=e.uniforms.dermis.value;let s,i=!1;const r={skinDiffusion:{value:t}};for(const c of["Photo","Coverage","Surface","Gain","Spread","Back","Oil","Light","Relief","Pattern","Region","Specks","Patches"])r["skin"+c]={value:new O};function l(c){const n=_a(c);if(!i&&(n.skinPatchTone||n.skinPatchFlush)&&(o.image.data.set(ao(),8*I*I),i=!0,o.needsUpdate=!0),r.skinPatches.value.set(n.skinPatchTone*.01,n.skinPatchFlush*.01,1e3/n.skinPatchSize,n.skinPatchSeed),s!==c.faceMap){if(c.faceMap){const d=Sa(c.faceMap),p=o.image.data;for(let h=0,v=4*I*I;h<d.length;h+=3,v+=4)p[v]=d[h],p[v+1]=d[h+1],p[v+2]=d[h+2];o.needsUpdate=!0}s=c.faceMap}r.skinPhoto.value.set(s?n.skinMapDepth*.01:0,s?n.skinMapRed*.01:0,n.skinMapWarm*.01,n.skinClusters*.01),r.skinCoverage.value.set(n.skinMapNose*.01,n.skinMapCheek*.01,n.skinMapOuter*.01,s?n.skinMapSheen*.01:0),r.skinSurface.value.set(n.skinCheekOil*.01,n.skinOilBreak*.01,n.skinPoreZone*.01,n.skinGrain*.01);const f=vo(n,a.set(c.skin).r),u=n.skinRadius*.01;return r.skinGain.value.set(...f,n.skinSaturation*.01),r.skinSpread.value.set(u*n.skinRed,u*n.skinGreen,u*n.skinBlue,n.skinScatter*.01),r.skinBack.value.set(n.skinTransmission*.01,n.skinDepth,n.skinForward*.01,n.skinShadow*.01),r.skinOil.value.set(n.skinOil*.01,n.skinGloss*.01,n.skinZone*.01,n.skinSweat*.01),r.skinLight.value.set(n.skinSpecular*.01,n.skinFuzz*.01,r.skinLight.value.z,((n.skinIOR-1)/(n.skinIOR+1))**2),r.skinRelief.value.set(n.skinPoreScale*.01,n.skinLines*.01,n.skinDry*.01,n.skinCavity*.01),r.skinPattern.value.set(n.skinMottle*.01,n.skinFreckleSize*.01,n.skinFreckleDark*.01,n.skinSpots*.01),r.skinRegion.value.set(n.skinEye*.01,n.skinJoint*.01,n.skinSun*.01,n.skinIndirectAO*.01),r.skinSpecks.value.set(n.skinBodySpots*.01,n.skinNormal*.01,n.skinCrevice*.01,0),e.uniforms.skinFinish.value.set(n.skinTexture*.01,n.skinRoughness*.01,n.skinFlush*.01,n.skinFreckles*.01),n}return{uniforms:r,update:l,dispose(){t.dispose()}}}const xo=Ks+to+so+`

uniform vec4 skinPhoto,skinCoverage,skinSurface;
uniform vec4 skinGain,skinOil,skinRelief,skinPattern,skinRegion,skinSpecks;
centroid varying vec2 vOptics;
float skinMask(){
  return (1.-vFeatures.x)*(1.-vFeatures.y)*(1.-smoothstep(.09,.8,vFeatures.w));
}
float patchAt(vec2 p,vec2 center,vec2 size){
  vec2 q=(p-center)/size;
  return exp(-dot(q,q));
}
struct SkinSample {
 vec3 pigment; MicroSample relief;
 float oil; float sweat; float rough; float height; vec2 fold; vec2 variation;
};
SkinSample sampleSkin(vec3 p,vec3 base){
  vec2 q=vec2(abs(p.x),p.y-1.6)*1000.;
  float zone=skinMask();
  float face=smoothstep(1.455,1.52,p.y);
  float front=smoothstep(.054,.094,p.z)*face;
  float eyes=front*patchAt(q,vec2(32.,-2.),vec2(19.,7.));
  float center=front*min(1.,patchAt(q,vec2(0.,-18.),vec2(16.,29.))
                          +patchAt(q,vec2(0.,30.),vec2(45.,24.)));
  float shoulder=patchAt(vec2(abs(p.x),p.y),vec2(.178,1.36),vec2(.106,.08));
  float sun=clamp(shoulder+front*(.25+.7*center+.8*vFeatures.z),0.,1.);
  float region=(.68+.32*face)*(1.-.6*eyes)*(.79+.18*center+.21*vFeatures.z);
  float cheek=front*patchAt(q,vec2(39.,-16.),vec2(25.,18.));
  float nose=front*patchAt(q,vec2(0.,-16.),vec2(15.,25.));
  float pores=skinSurface.z*(nose+cheek);
  region*=1.+pores;
  MicroSample relief=skinNormals(p,skinRelief.x,1.34*zone*region*skinSpecks.y);
  vec4 fine=complexionSample(p/skinRelief.x);
  vec4 broad=complexionSample(p*.277+vec3(.34,.73,.16));
  vec4 spots=complexionSample(p/skinPattern.y+vec3(.021,.051,.011));
  float mottle=.72*(broad.g-.5)+.28*(fine.g-.5);
  float dry=skinRelief.z*smoothstep(.25,.83,broad.g+.24*(fine.a-.5));
  float sweat=skinOil.w*smoothstep(.13,.89,1.-broad.g+.42*(spots.g-.5)+.25*center);
  float oil=clamp(skinOil.x*(.39+.44*fine.g)+skinOil.z*center*.42
                   +.59*sweat-.18*dry,0.,.9);
  float sheen=cheek*skinSurface.x+front*skinSurface.y*(fine.g-.5+fine.r-.5);
  oil=clamp(oil+.64*sheen,0.,.9);
  float rough=complexionRoughness(p,fine)-.155*sheen;
  rough=clamp(rough+zone*(.145*dry-.088*sweat-.046*center*skinOil.z),.22,.94);

  rough=clamp(rough+.119*relief.cavity+.85*relief.variance,.22,.94);
  oil=clamp(oil-.24*relief.cavity,0.,.9);

  // Small bands follow the eye socket and forehead. Suppress subpixel lines.
  float forehead=patchAt(q,vec2(0.,41.),vec2(44.,14.));
  vec2 corner=q-vec2(46.,7.);
  float lines=front*(forehead*pow(.5+.5*cos(.94*q.y+.0019*q.x*q.x+3.*broad.g),9.)
    +patchAt(q,vec2(55.,6.),vec2(10.,9.))*pow(.5+.5*cos(14.*atan(corner.y,corner.x+.001)+2.*fine.g),6.)
    +eyes*pow(.5+.5*cos(q.y*1.97-.004*corner.x*corner.x+4.*broad.g),6.));
  lines*=skinRelief.y*(1.-smoothstep(.7,2.6,fwidth(q.y)));

  float density=mix(skinSpecks.x,skinFinish.w,face);
  float weight=mix(.57,.14+.86*vFeatures.z,face);
  float freckles=density*spots.b*smoothstep(.55-.56*density,.95-.47*density,spots.b+spots.g*.32);
  float pigment=weight*freckles*skinPattern.z*2.+skinPattern.w*broad.b*(.23+.77*sun);
  // Independent scales break up the repeated stamp spacing. The captured
  // map is sampled on the undeformed head so it follows pose and expression.
  if(skinPhoto.w>0.){
    float small=complexionSample(p*1.52/skinPattern.y+.43).b;
    float large=complexionSample(p*.69/skinPattern.y+.16).b;
    pigment+=skinPhoto.w*(nose+cheek)*(.32+1.2*broad.g)*(.61*small+.33*large);
  }
  float red=0.;
  if(skinPhoto.x+skinPhoto.y+skinCoverage.w>0.){
    vec2 uv=(p.xy-vec2(0.,1.59))/.18+.5;
    vec3 detail=texture(dermis,vec3(uv,1.)).rgb;
    float coverage=mix(mix(skinCoverage.z,skinCoverage.y,cheek),skinCoverage.x,nose);
    float fade=front*coverage*(1.-smoothstep(.47,.5,max(abs(uv.x-.5),abs(uv.y-.5))));
    float sheenDetail=detail.b*skinCoverage.w*fade*zone;
    rough=max(.22,rough-.18*sheenDetail);
    oil=min(.9,oil+.46*sheenDetail);
    float spots=fade*detail.r*skinPhoto.x;
    red=fade*(detail.g-128./255.)*skinPhoto.y;
    base*=exp(-spots*mix(vec3(.77,.87,.98),vec3(.38,1.02,1.36),skinPhoto.z));
  }
  vec3 tone=base*skinGain.rgb;
  tone=mix(vec3(dot(tone,vec3(.2126,.7152,.0722))),tone,skinGain.w);
  float joints=exp(-pow(abs(p.y-.477)*19.,2.))+.41*exp(-pow(abs(p.y-.09)*35.,2.));
  float flush=vFeatures.z*(skinFinish.z-.32)+skinPattern.x*mottle+skinRegion.y*joints*.6;
  vec3 varied=tone*exp(vec3(.12,-.34,-.23)*flush-vec3(.87,1.37,1.63)*pigment
                -vec3(.39,.53,.27)*eyes*skinRegion.x-vec3(.29,.47,.68)*sun*skinRegion.z);
  varied*=exp(red*vec3(.27,-.32,-.48));
  varied*=1.+front*skinSurface.w*((fine.r-.5)*.34+(fine.a-.5)*.17+(spots.g-.5)*.18);
  varied*=1.+.136*dry-.19*lines-.081*sweat;
  varied*=exp(-skinSpecks.z*(1.+pores)*relief.cavity*vec3(.30,.39,.45));
  SkinSample sampleData;
  libraryDetail(p,zone,region,relief,varied,rough);
  varied*=bodyVariation(p);
  sampleData.relief=relief;
  sampleData.variation=vec2(broad.g,fine.g)-.5;
  vec4 chart=sampleLipChart(p);
  sampleData.fold=vec2(chart.r,chart.a)*lipResponse.y*lipControls.y;
  sampleData.pigment=complexionColor(clamp(mix(tone,varied,zone),.001,1.),p,fine,skinRegion.w,chart.g);
  sampleData.height=((fine.r-.5)*.49*skinFinish.x*(.68+.32*face)+dry*(fine.a-.5)*.28-.82*lines)*zone;
  // A wider dynamic range makes small captured furrows legible under
  // oblique light. Keep the original scan calibration for legacy faces.
  sampleData.height+=mix(2.14,3.65,lipControls.y)*chart.r;
  // A personal chart carries independent roughness and wetness. Only the
  // original scalar scan uses ridge height as a proxy for roughness.
  sampleData.rough=clamp(rough-.28*chart.r*(1.-lipControls.y)+.44*chart.b-.13*chart.a,.2,.95);
  sampleData.oil=mix(oil,.94,chart.a);
  sampleData.sweat=sweat;
  return sampleData;
}`,pi={...Ma,...Ba,skinLibrary:"procedural",skin:"#e4b7a6",top:"#292936",shorts:"#22232e",trim:"#b1adb8",hairColor:"#302328",clothing:!1,hair:"none",showHair:!0,stockings:0,stockTop:54,skirtLength:0,skirt:!1,light:"nocturne",shade:"studio",details:74};function ko(e){const t=new Float32Array(e.anchor.length/3*2),a=e.engine==="momentum";for(let o=0,s=0;o<e.anchor.length;o+=3,s+=2){const i=Math.abs(e.anchor[o]),r=e.anchor[o+1],l=e.anchor[o+2],c=o/3,n=a?e.regions.arms[c]:Math.min(1,e.regions.bicep[c]+e.regions.elbow[c]+e.regions.forearm[c]+e.regions.wrist[c]+e.regions.hand[c]),f=R(.065,-.04,l),u=1.386+.024*f+.076*R(0,.114,i)-r,d=.186-.055*R(1.207,1.386,r)-i-.057*n+.012*f,p=.23-i-.05*n,h=Math.min(u,d+.025*R(1.23,1.17,r),p);t[s]=a?Math.min(h+.02,(e.regions.shirt[c]-.5)*.055+.18*R(1.1,1.03,r),p+.14):h,t[s+1]=r+.042*(i-.106)}return t}const wo=Ea+xo+is+Js+Cs+Ps+`
uniform vec3 skinColor,studioFabric;
uniform vec2 nailTransmission;
uniform bool meshTop,meshShorts;
uniform float knitOpacity,knitHeight,detailLevel,clayMode;
varying vec2 vCut;
varying vec3 vForm;
varying vec3 vPigment;
varying vec4 vShade;
${hs}
${xs}
float aaPositive(float x) {
  float blur=max(.00012,fwidth(x)*.55);
  return smoothstep(-blur,blur,x);
}
float piping(float x,float size){
  float w=max(.00012,fwidth(x)*.53);
  return 1.-smoothstep(size-w,size+w,abs(x));
}
float grain(vec3 p) {
  p=fract(p*.1031);
  p+=dot(p,p.yzx+33.33);
  return fract((p.x+p.y)*p.z);
}
void fabricGrain(vec3 p,out float fibres,out float speck){
  float weaveScale=max(fwidth(p.y),fwidth(p.x));
  float visibility=1.-smoothstep(.00024,.0015,weaveScale);
  float stitchA=sin(5100.*(p.y+.34*p.x+.52*p.z));
  float stitchB=sin(4800.*(p.y-.39*p.x-.36*p.z));
  fibres=(stitchA*stitchB)*visibility;
  speck=(grain(floor(p*1060.))-.5)*(.15+.85*visibility);
}
${Rs}
${ns}
uniform float lipBounce,lipShelfShade;
struct SurfaceInfo {
 MakeupSample paint;
 vec3 albedo; vec3 baseColor; CustomChannels mapped; float cavity; float occlusion; float footRecess; vec2 fold; float stocking; float cloth; float seam; float micro; float skinRough; float pores; float oil; float sweat; vec3 pigment; MicroSample relief;
};
SurfaceInfo surfaceAt(float facing,float nasal) {
 vec3 p=vForm; float y=p.y; float x=abs(p.x);
 float shade=clamp(vShade.x,0.,1.);
 float cavity=clamp(vShade.y,0.,1.);
 // Baked neutral occlusion can duplicate shading from the posed upper lip.
 // Attenuate only the exterior, retaining contact at the seal and nostrils.
 vec3 upper=(vec3(x,y,p.z)-vec3(.004,1.548,.125))/vec3(.023,.011,.02);
 float bounce=lipBounce*exp(-dot(upper,upper))*(1.-vFeatures.y)*(1.-clayMode);
 shade=mix(shade,1.,bounce);
 cavity=mix(cavity,1.,bounce);
 SkinSample tissue=sampleSkin(p,skinColor*vPigment);
 CustomChannels mapped=applyMaps(tissue.pigment,tissue.rough,cavity,shade);
 customDetail(tissue.pigment,cavity,mapped);
 MakeupSample paint=applyMakeup(tissue.pigment,tissue.rough,cavity);
 materialInstance(tissue,paint);
 float footRecess;
 footSkin(tissue,p,paint.specular,footRecess);
 handSkin(tissue,p);
 if(shinDefinition>0.)tissue.relief.slope+=shinSlope(p);
 vec3 skin=tissue.pigment;
 float fibres=0.,speck=0.;
 float suit,seam,stocking=0.;
 vec3 fabric;
 // Show clothing controls actual garments. The same neutral Studio
 // surface remains wherever a fitted mesh does not replace it.
 #ifdef STUDIO_PREVIEW
   float sides=mix(.235-x,vCut.x,smoothstep(1.02,1.16,y));
   suit=aaPositive(min(sides,vCut.y-.735));
   seam=0.;
   fabric=studioFabric;
 #else
   fabricGrain(p,fibres,speck);
   fittingSet(p,suit,seam,fabric);
 #endif
 float waist=y-1.038-.013*smoothstep(0.,.16,x);
 if(meshTop)suit*=1.-aaPositive(waist);
 if(meshShorts)suit*=aaPositive(waist);
 if(meshTop&&meshShorts)suit=0.;
 seam*=suit;
 if(knitOpacity>=.002){
   fabricGrain(p,fibres,speck);
   float rim=pow(1.-facing,1.5);
   float cuff=knitHeight-vCut.y;
   stocking=aaPositive(cuff);
   float welt=aaPositive(cuff)*aaPositive(.025-cuff);
   float rib=piping(cuff-.002,.002)+piping(cuff-.021,.00095);
   float toe=1.-smoothstep(.015,.056,p.y);
   float density=clamp(knitOpacity*(.72+.43*rim+.46*welt+.22*toe+.26*rib)+.07*rim,0.,.93);
   vec3 sock=skin*vec3(.86,.88,.94)*pow(1.-density,1.48)+vec3(.016,.017,.023)*density;
   sock+=vec3(.052,.047,.057)*pow(facing,6.)*density;
   sock*=1.+detailLevel*(.17*fibres+.14*speck);
   skin=mix(skin,sock,stocking);
   seam+=(welt*.68+rib*.46)*stocking;
 }
 customFabric(fabric,mapped,suit);
 #ifdef STUDIO_PREVIEW
   bodyRelief(p,suit,stocking,mapped,cavity);
 #endif
 vec3 base=mix(skin,fabric*(1.+.04*fibres+.09*speck),suit);
 base=mix(base,mix(vec3(.48,.477,.485),vec3(.316,.32,.345),suit),clayMode);
 vec3 rawColor=base;
 vec3 ao=mix(vec3(.44,.335,.32),vec3(1.),pow(shade,1.22));
 // Live nasal shading uses visibility in the lighting pass, never twice.
 float separate=mix(skinRegion.w,1.,nasal)*(1.-suit)*(1.-stocking)*(1.-clayMode);
 base*=mix(ao,vec3(1.),separate);
 base*=.8+.2*cavity;
 base*=1.+(.5-skinRelief.w)*.92*(1.-cavity)*(1.-suit)*(1.-stocking)*(1.-clayMode);
 SurfaceInfo material;
 material.paint=paint;
 material.albedo=base;
 material.baseColor=rawColor;
 material.mapped=mapped;
 material.occlusion=shade;
 material.footRecess=footRecess;
 material.cavity=cavity;
 material.skinRough=tissue.rough;
 material.pores=tissue.height;
 material.fold=tissue.fold;
 material.pigment=tissue.pigment;
 material.oil=tissue.oil;
 material.sweat=tissue.sweat;
 material.relief=tissue.relief;
 material.stocking=stocking;
 material.cloth=suit;
 material.seam=seam;
 material.micro=(speck*.21+fibres*.14)*detailLevel*(.08+.92*max(stocking,suit));
 return material;
}`;async function di(e,{studio:t=!1}={}){const a=Fa(),o=yo(a),s=os(),i=Ds(),r=Ts(),l={...r.uniforms,studioFabric:{value:new q},...s.uniforms,...i.uniforms,...a.uniforms,...o.uniforms,skinRenderFlags:{value:new U(1,1)},shinDefinition:{value:0},ankleGain:{value:new U},dorsalLeft:{value:new O(0,0,0,0)},dorsalRight:{value:new O(0,0,0,0)},crestLeft:{value:new O(0,0,0,0)},crestRight:{value:new O(0,0,0,0)},skinColor:{value:new q},footFinish:{value:new O(0,0,0,0)},toeMatte:{value:new U},toeJoints:{value:Array.from({length:5},()=>new U)},tailored:{value:!1},seamTension:{value:1},baseTint:{value:new q},baseLayer:{value:!0},momentum:{value:e.engine==="momentum"},meshTop:{value:!1},meshShorts:{value:!1},knitOpacity:{value:0},knitHeight:{value:.563},detailLevel:{value:1},clayMode:{value:0}},c=new pa({color:16777215,roughness:.54}),n=eo(m=>{c.userData.skinLibraryStatus=m,c.dispatchEvent({type:"bodytexture"})});Object.assign(l,n.uniforms),c.addEventListener("dispose",n.dispose),c.addEventListener("dispose",a.dispose),c.addEventListener("dispose",o.dispose),c.addEventListener("dispose",s.dispose),c.addEventListener("dispose",i.dispose);const f=e.anchor.length/3,u=new _(new Float32Array(f*3).fill(1),3),d=new Float32Array(f*4);for(let m=0;m<f;m++)d[4*m]=d[4*m+1]=1;const[p,h]=await Promise.all([go(e.engine,f),e.engine==="epic"?Ct("studio/epic.ao"):fetch("/studio/"+e.engine+".ao")]);if(h.ok){const m=new Uint8Array(await h.arrayBuffer());if(m.length===f*2)for(let L=0;L<f;L++)d[4*L]=m[2*L]/255,d[4*L+1]=m[2*L+1]/255}const[v,x,g]=await Promise.all([Ws(),La(),t&&e.engine==="epic"?ta():null]);l.bodyDetailMap={value:g?.texture??null},l.bodyDefinition={value:0};const y=g&&$s(g,l.bodyDetailMap,m=>{c.userData.bodyTextureStatus=m,c.dispatchEvent({type:"bodytexture"})});y&&c.addEventListener("dispose",y.dispose);const w=Ca(x);l.lipScan=w.uniform,c.addEventListener("dispose",w.dispose),l.skinMicro={value:v.texture},c.addEventListener("dispose",v.release);const S={footRelief:new _(new Float32Array(f*4),4),footField:new _(new Float32Array(f*4),4),footVein:new _(new Float32Array(f*4),4),footStyle:new _(new Float32Array(f*4),4),optics:p,lipBand:Da(e),features:new _(za(e),4),form:new _(e.anchor,3),cut:new _(ko(e),2),pigment:u,shade:new _(d,4)};l.nailTransmission={value:Ut(S.shade)};const C=`
    attribute vec3 form,pigment,lipBand;
    varying vec2 vTileUV;
    varying vec3 vLipBand;
    attribute vec2 optics;
    attribute vec4 shade;
    attribute vec4 footRelief;
    varying vec4 vFootRelief;
    centroid varying vec2 vOptics;
    attribute vec2 cut;
    attribute vec4 features,footField,footVein,footStyle;
    varying vec4 vFootField,vFootVein,vFootStyle;
    varying vec4 vFeatures;
    varying vec2 vCut;
    varying vec3 vForm,vPigment;
    varying vec4 vShade;`,k="vTileUV=uv; vLipBand=lipBand; vOptics=optics; vFeatures=features; vCut=cut; vForm=form; vPigment=pigment; vShade=shade; vFootRelief=footRelief; vFootField=footField; vFootVein=footVein; vFootStyle=footStyle;",F=cs(c),M=Gs(c);c.onBeforeCompile=m=>{ma(m),Object.assign(m.uniforms,l),m.vertexShader=C+`
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+k),m.fragmentShader=wo+`
`+m.fragmentShader.replace("#include <lights_physical_pars_fragment>",`#include <lights_physical_pars_fragment>
`+lo).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
      // At a folded lip corner the area-weighted shared vertex normal
      // can point behind a tiny triangle. Keep its tangent direction,
      // limiting only the component along the actual deformed facet.
      vec3 fold=vec3(abs(vForm.x),vForm.yz)-vec3(.024,1.535,.110);
      bool atSeal=!momentum && dot(fold,fold)<.000144;
      vec3 facet=vec3(0.);
      if(atSeal){
        vec3 area=cross(dx,dy);
        facet=area*inversesqrt(max(1.e-24,dot(area,area)));
        float projection=dot(normal,facet);
        if(projection<.24)normal=normalize(normal+(.24-projection)*facet);
      }
      vec3 facingView=normalize(vViewPosition);
      float facing=saturate(dot(facingView,normal));
      // Respect authored base colors that replace the procedural complexion.
      bool proceduralFace=!momentum;
      float nasal=proceduralFace ? nasalRegion(vForm,vShade.x)*(1.-customFace.x) : 0.;
      SurfaceInfo surface=surfaceAt(facing,nasal);
      diffuseColor.rgb=surface.albedo;
      skinMacroNormal=normal;
      skinExposure=(1.-surface.cloth)*(1.-surface.stocking)*(1.-clayMode);
      ${co}
      // A highly visible lower rim still diffuses light even where the
      // inner-wall mask saturates. Use the existing skin profile and thickness.
      nasal*=skinExposure;
      float access=smoothstep(.13,.91,surface.occlusion);
      float rim=nasal*access;
      skinWeight=max(skinWeight,.35*rim);
      metalnessFactor=surface.paint.metal*skinExposure;
      skinOilWeight*=surface.paint.fuzz;
      roughnessFactor=mix(surface.skinRough,.77,surface.cloth)-surface.stocking*.117+surface.micro*.16;
      roughnessFactor=mix(roughnessFactor,.63,clayMode);
      // A derivative height gradient resolves the fine binding of the fabric
      // without depending on UV scale or tangent discontinuities.
      vec3 bx=cross(dy,normal),by=cross(normal,dx);
      float det=dot(dx,bx);
      float bump=.00042*surface.seam+.000065*surface.micro+.000105*skinExposure*surface.pores;
      vec3 slope=skinExposure*surface.relief.slope;
      vec2 grad=vec2(dot(slope,dFdx(vForm)),dot(slope,dFdy(vForm)));
      float strain=lipSlopeGain(vForm,dx,dy);
      vec3 stepN=sign(det)*((dFdx(bump)*strain+grad.x)*bx+(dFdy(bump)*strain+grad.y)*by);
      normal=normalize(max(1.e-10,abs(det))*normal-stepN);
      vec3 broadNormal=normal;
      normal=mapNormal(dx,dy,skinMacroNormal,normal,surface.mapped,skinExposure,surface.cloth*(1.-clayMode));
      // A stretched, polished joint retains the broader hood and tendon
      // shape while reducing the imprint of fine registered skin lines.
      float jointGloss=vForm.y>.45?skinExposure*smoothstep(.04,.94,vFootField.w):0.;
      if(jointGloss>0.){
        normal=normalize(mix(normal,broadNormal,.52*jointGloss));
        skinFilmWidth=mix(skinFilmWidth,min(.30,skinFilmWidth),jointGloss);
      }
      // Resolve the broader ridges in diffuse lighting as well as in the
      // oil highlight. Keep this local to exposed dorsal skin.
      float dorsal=skinExposure*smoothstep(.02,.6,max(vFootRelief.x,vFootVein.w*vFootStyle.z));
      if(shinDefinition>0.)dorsal=max(dorsal,1.27*skinExposure*shinMask(vForm)*smoothstep(0.,.6,shinDefinition));
      if(dorsal>0.){
        float response=.62-.09*smoothstep(.02,.6,-vFootVein.w);
        skinMacroNormal=normalize(mix(skinMacroNormal,normal,response*dorsal));
      }
      if(atSeal && dot(normal,facet)<.12)
        normal=normalize(normal+(.12-dot(normal,facet))*facet);
      `).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
      material.specularColor=mix(material.specularColor,vec3(skinLight.w*surface.paint.specular*2.),skinWeight*(1.-metalnessFactor));`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      ${uo}
      // Separate AO normally affects only ambient irradiance.
      if(handBloodDepth>0.)reflectedLight.indirectDiffuse*=exp(.8*handBlood*handBloodDepth);
      float ambient=mix(1.,surface.occlusion,skinRegion.w*skinExposure);
      // The studio fill and edge lights have no shadow maps. Limit their
      // reach inside the opening and keep bounced light warm at the rim.
      vec3 bounce=mix(vec3(.21,.13,.105),vec3(.86,.70,.66),access);
      reflectedLight.indirectDiffuse*=mix(vec3(ambient),surface.occlusion*bounce,nasal);
      reflectedLight.directDiffuse*=mix(1.,mix(.014,.77,access*access),nasal);
      reflectedLight.indirectSpecular*=mix(ambient,access,nasal);
      // The short lateral hollow partly shields grazing studio lights.
      // Keep a soft diffuse return from the surrounding tissue.
      float blocked=surface.footRecess*skinExposure;
      reflectedLight.indirectDiffuse*=1.-blocked;
      reflectedLight.indirectSpecular*=1.-blocked;
      reflectedLight.directDiffuse*=1.-blocked*vec3(.66,.82,.84);
      reflectedLight.directSpecular*=1.-.82*blocked;
      // Nearby toe walls block the sky and reflections. Keep some direct
      // light in the narrowest gaps to approximate soft tissue transport.
      if(skinExposure>0. && vShade.z+vShade.w>0.){
        // A smoothed normal on the underside of the web can face away
        // from the eye even on a visible triangle. Fade its direct lobe at
        // grazing angles and preserve light scattered into the recess.
        float underside=1.-smoothstep(.008,.016,vForm.y);
        float grazing=1.-smoothstep(-.09,.09,dot(skinMacroNormal,facingView));
        float visibleWeb=1.-skinExposure*grazing*underside*smoothstep(0.,.025,vShade.z);
        reflectedLight.directDiffuse*=visibleWeb;
        reflectedLight.directSpecular*=visibleWeb;
        // Two facing walls reduce the open fraction of the hemisphere
        // on both sides. Keep slightly more long-wavelength return.
        float openSky=1.-clamp(vShade.z,0.,1.);
        float enclosed=(1.-openSky*openSky)*skinExposure;
        float fold=clamp(vShade.w,0.,1.)*skinExposure;
        // The thin skin in a nail groove returns more red light. The
        // transfer remains absorptive in all three channels.
        float transfer=vForm.x>0.?nailTransmission.x:nailTransmission.y;
        vec3 absorption=vec3(1.30,1.36,1.37)-transfer*vec3(.72,-.072,-.23);
        vec3 bounceLight=exp(-vec3(.47,.73,.78)*enclosed-absorption*fold);
        reflectedLight.indirectDiffuse*=bounceLight*(1.-.86*enclosed);
        reflectedLight.directDiffuse*=bounceLight*(1.-.57*enclosed);
        reflectedLight.indirectSpecular*=(1.-.96*enclosed)*exp(-1.68*fold);
        reflectedLight.directSpecular*=(1.-.88*enclosed)*exp(-2.04*fold);
      }
      // Translucent tissue scatters light into the outer contact crease.
      // Confine the lift to the exposed rim, retaining the occluded cavity.
      if(lipResponse.x>0. && vLipBand.z>0.){
        float seam=1.-smoothstep(.0,.77,abs(vLipBand.y));
        float spread=seam*lipResponse.x*skinExposure*lipBorder(vForm)*vLipBand.z;
        reflectedLight.indirectDiffuse+=spread*surface.albedo*vec3(.88,.62,.56);
      }
      // Only mapped folds carry a signed height and a measured wetness
      // response. They travel with the lip even when the highlight moves.
      float groove=clamp(surface.fold.x*1.10,-.38,.12)*skinExposure;
      reflectedLight.indirectDiffuse*=1.+groove;
      reflectedLight.directDiffuse*=1.+groove;
      float wet=surface.fold.y*skinExposure;
      // The film thins towards the rim and corners. Keep glints
      // on the rolled wet surface instead of the skin over the bow.
      float rimFilm=max(smoothstep(.015,.023,abs(vForm.x)),smoothstep(.4,.93,vLipBand.y));
      float dryEdge=rimFilm*lipBorder(vForm)*vLipBand.z*skinExposure*lipResponse.x;
      reflectedLight.directSpecular*=(1.+wet*.9)*(1.-.92*dryEdge);
      reflectedLight.indirectSpecular+=wet*.29*vec3((reflectedLight.directDiffuse.r+reflectedLight.indirectDiffuse.r)/max(.1,surface.albedo.r));
      reflectedLight.indirectSpecular*=(1.+wet*.48)*(1.-.85*dryEdge);
      // Fine creases occlude some fill light even outside specular highlights.
      float crease=lipControls.y*clamp(-surface.pores*.56,0.,.52)*skinExposure*outerLip;
      reflectedLight.indirectDiffuse*=1.-crease;
      reflectedLight.directDiffuse*=1.-.46*crease;
      // Approximate short-range occlusion below a projecting lower rim.
      // Its distance follows the anatomical rim through pose changes.
      // Keep it out of the pigment texture and fade on upward facing skin.
      if(lipShelfShade>0. && vLipBand.y<-.85 && vLipBand.z>0.){
        float d=(vLipBand.x+.92)/1.31;
        float zone=exp(-d*d)*(1.-smoothstep(.006,.018,abs(vForm.x)));
        float fold=lipShelfShade*zone*skinExposure*vLipBand.z*(1.-smoothstep(.0,.62,inverseTransformDirection(skinMacroNormal,viewMatrix).y));
        reflectedLight.indirectDiffuse*=1.-.93*fold;
        reflectedLight.indirectSpecular*=1.-.90*fold;
        reflectedLight.directDiffuse*=1.-.67*fold;
      }
      // Occlude reflections behind the lip seal and in the nostrils. A
      // front-facing lip keeps its own glossy highlight and pore response.
      float polish=.67+.21*lipBorder(vForm)+.25*vFeatures.w;
      float inner=vFeatures.y*(1.-.35*rim);
      float reflection=mix(1.,mix(polish,skinLight.x*1.56,skinMask())*(1.-.992*inner),skinExposure);
      reflectedLight.directSpecular*=reflection*mix(1.,access,nasal);
      reflectedLight.indirectSpecular*=reflection;`).replace("#include <opaque_fragment>",`
      float grazing=pow(1.-facing,3.);
      outgoingLight+=grazing*(surface.cloth*.035+surface.stocking*.043)*vec3(.9,.93,1.);
      ${fo}
      #include <opaque_fragment>`),F.compile(m),M.compile(m)};function E(){l.baseTint.value.set(Qt??l.skinColor.value),l.studioFabric.value.set(Ke.color).lerp(l.skinColor.value,1-Ke.opacity/100)}function B(m){const L=ea(m)?.flags;l.skinRenderFlags.value.set(L?.bSubsurfaceScattering===!1?0:1,L?.bTransmissionForAllLights===!1?0:1)}function b(m){a.update(m)}function D(m,L){B(m.quality),r.update(m),s.update(m),i.update(m),w.update(m.lipMap),a.update(m);const P=o.update(m);n.update(Fe(m)?m.skinLibrary:"procedural",P),y?.select(P.skinBodyTexture),l.bodyDefinition.value=g&&m.shade==="studio"&&Fe(m)?P.skinBodyDefinition*.01:0;const A=m.clothing===!1;l.baseLayer.value=A,l.tailored.value=e.engine==="epic"&&!!m.tailored,l.seamTension.value=(m.seamTension??70)/70;const j=m.footDetail;l.ankleGain.value.set(it(j?.left),it(j?.right)),ds(l.footFinish.value,j,l.toeMatte.value,l.toeJoints.value),nt(l.dorsalLeft.value,l.crestLeft.value,j?.left),nt(l.dorsalRight.value,l.crestRight.value,j?.right),l.skinColor.value.set(m.skin),E(),l.knitOpacity.value=A?0:m.stockings*.01,l.knitHeight.value=.497+.00128*m.stockTop,l.meshTop.value=!A&&!!m.meshTop,l.meshShorts.value=!A&&!!m.meshShorts,l.clayMode.value=m.shade==="studio"?0:1,l.detailLevel.value=m.details*.01,L&&(u.array.set(L),u.needsUpdate=!0)}return{attributes:S,uniforms:l,material:c,shadows:F,keyDisk:M,update:D,updatePolish:b,quality:B,refreshBaseTint:E,attrs:C,assign:k,overrides:s,makeup:i,library:n}}export{jt as $,js as A,Is as B,Z as C,ai as D,Es as E,Qt as F,Ke as G,ni as H,Aa as I,Tt as J,_a as K,Ga as L,Rt as M,_o as N,jo as O,ja as P,Io as Q,Ba as R,Ho as S,Vo as T,Xe as U,Ja as V,Bt as W,Qe as X,$a as Y,Wo as Z,$o as _,Zt as a,At as a0,Gt as a1,Ko as a2,Va as a3,ei as a4,ti as a5,qo as a6,Zo as a7,Ia as a8,Qo as a9,Xo as aa,si as ab,ri as ac,ui as ad,li as ae,ys as af,Q as ag,ne as ah,qe as ai,Ua as aj,No as ak,Za as al,ft as am,Jo as an,Ka as ao,wo as ap,ws as b,di as c,Yt as d,ke as e,Ls as f,bs as g,St as h,ks as i,Vt as j,Fe as k,xe as l,Uo as m,oi as n,It as o,ii as p,Xa as q,ut as r,pi as s,Yo as t,as as u,ea as v,we as w,Us as x,fi as y,ci as z};
