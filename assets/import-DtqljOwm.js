const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/OBJLoader-CAJ1NZ_k.js","assets/three.module-BNBZbrhO.js","assets/three.core-CqgTY5tQ.js"])))=>i.map(i=>d[i]);
import{N as U,a as G,f as Un,j as Tn,g as be,c as qn,h as Pn,l as Vn,m as an,n as Bn}from"./curves-Dc9isoiw.js";import{_ as sn}from"./preload-helper-BXl3LOEh.js";import{k as _n}from"./rig-light-DpFZv2lK.js";import{a as jn,s as ve,e as Wn}from"./scalp-field-DC3GtI1o.js";import{g as Rn,l as Gn,c as Gt,a as Nn,r as Nt}from"./root-pigment-DCsY_0po.js";import{aY as cn,a as ie,aJ as Ut,aM as ht,aL as ot,aW as pt,h as qe,B as ln,j as Hn,aq as bt,f as fn,G as Yn,b1 as Jn,ax as St,a1 as Kn,aX as Xn,w as kt,V as Ae,C as Mt,e as dn,x as Ht,D as Yt,dh as Qn,M as Zn}from"./three.core-CqgTY5tQ.js";import{B as eo,C as to,r as no,p as oo}from"./import-l_RKTljB.js";import{h as hn}from"./scalp-BdX5pO6u.js";import{s as X,l as ee,r as ro}from"./surface-BUKp_N9z.js";import{g as io,f as ao,r as so}from"./flow-WVHdao0v.js";const{min:le,max:ye,floor:Xe,ceil:Jt,abs:co,sqrt:lo}=Math,Ee=.006,Oe=[-.24,.96,-.222],Ie=[81,97,89],[K,it,rt]=Ie,fe=K*it,pn=5e-4;function Br(e,t){const o=new Float32Array(fe).fill(1/0),r=new Float32Array(fe).fill(-1/0);for(const{positions:a,index:f,anchor:l}of e){const s=new Float32Array(a.length),d=t?.elements;for(let h=0;h<a.length;h+=3){const u=a[h],m=a[h+1],p=a[h+2];for(let y=0;y<3;y++)s[h+y]=((d?u*d[y]+m*d[y+4]+p*d[y+8]+d[12+y]:a[h+y])-Oe[y])/Ee}for(let h=0;h<s.length;h+=3){if(l&&l[h+1]>1.49)continue;const u=Math.round(s[h]),m=Math.round(s[h+1]),p=u+m*K;u<0||u>=K||m<0||m>=it||(o[p]=le(o[p],s[h+2]),r[p]=ye(r[p],s[h+2]))}for(let h=0;h<f.length;h+=3){const u=3*f[h],m=3*f[h+1],p=3*f[h+2];if(l&&le(l[u+1],l[m+1],l[p+1])>1.49)continue;const y=s[u],g=s[u+1],S=s[u+2],v=ye(0,Jt(le(g,s[m+1],s[p+1]))),M=le(it-1,Xe(ye(g,s[m+1],s[p+1])));if(M<v)continue;const w=ye(0,Jt(le(y,s[m],s[p]))),x=le(K-1,Xe(ye(y,s[m],s[p])));if(x<w)continue;const b=s[m]-y,k=s[m+1]-g,A=s[p]-y,z=s[p+1]-g,F=b*z-A*k;if(!(co(F)<1e-10))for(let I=v;I<=M;I++)for(let E=w;E<=x;E++){const L=((E-y)*z-(I-g)*A)/F,O=(b*(I-g)-k*(E-y))/F;if(L<0||O<0||L+O>1)continue;const $=S+L*(s[m+2]-S)+O*(s[p+2]-S),T=I*K+E;o[T]=le(o[T],$),r[T]=ye(r[T],$)}}}const n=new Float32Array(fe*rt),c=new Uint8Array(n.length);for(let a=0,f=0;a<rt;a++)for(let l=0;l<fe;l++,f++)n[f]=ye(-10,le(10,ye(o[l]-a,a-r[l])));function i(a,f){const l=n[a],s=n[f];n[a]=l<0?ye(l,le(-.5,s-1)):le(l,ye(.5,s+1))}for(let a=0;a<rt;a++){const f=a*fe,l=f+fe;for(let s=f+K;s<l;s++)i(s,s-K);for(let s=l-K-1;s>=f;s--)i(s,s+K);for(let s=f;s<l;s+=K){for(let d=s+1;d<s+K;d++)i(d,d-1);for(let d=s+K-2;d>=s;d--)i(d,d+1)}}c.fill(248);for(let a=fe+K+1;a<n.length-fe-K-1;a++){const f=(n[a]*6+n[a-1]+n[a+1]+n[a-K]+n[a+K]+n[a-fe]+n[a+fe])/12;c[a]=Math.round(128+f*Ee/pn)}return fo(c)}function fo(e){function t(r,n,c){if(n>1.53)return .06;const i=(r-Oe[0])/Ee,a=(n-Oe[1])/Ee,f=(c-Oe[2])/Ee;if(i<1||i>=K-2||a<1||a>=it-2||f<1||f>=rt-2)return .06;const l=Xe(i),s=Xe(a),d=Xe(f),h=i-l,u=a-s,m=f-d,p=l+s*K+d*fe,y=p+fe;return pn*((1-m)*((1-u)*((1-h)*e[p]+h*e[p+1])+u*((1-h)*e[p+K]+h*e[p+K+1]))+m*((1-u)*((1-h)*e[y]+h*e[y+1])+u*((1-h)*e[y+K]+h*e[y+K+1]))-128)}function o(r,n,c=.006,i=.004){let a=!1;for(let f=0;f<4;f++){const l=r[n],s=r[n+1],d=r[n+2],h=t(l,s,d);if(h>=c-1e-4)break;const u=t(l+i,s,d)-t(l-i,s,d),m=t(l,s+i,d)-t(l,s-i,d),p=t(l,s,d+i)-t(l,s,d-i),y=lo(u*u+m*m+p*p);if(y<1e-7){r[n+1]+=.012,a=!0;continue}const g=le(.022,(c-h)*le(1.4,2*i/y))/y;r[n]+=u*g,r[n+1]+=m*g,r[n+2]+=p*g,a=!0}return a}return{data:e,gap:t,project:o}}function _r(e){const t=[];return e?.traverseVisible(o=>{const r=o.geometry;o.isMesh&&r?.index&&t.push({positions:r.attributes.position.array,index:r.index.array})}),t}function un(e,t,o){if(e.fibers)return Math.floor(o*e.links.length/t);if(e.cut!=="cascade")return o;const r=e.src.length/G,n=Math.floor(o*r/t);return(o-Math.ceil(n*t/r))*r+n}function jr(e,t){let o=e.edits.find(n=>n.op==="Scissors");o||e.edits.push(o={op:"Scissors",cuts:[]});const r=new Map;for(let n=0;n<o.cuts.length;n+=2)r.set(o.cuts[n],o.cuts[n+1]);for(const[n,c]of t)r.set(n,Math.min(r.get(n)??U-1,c));o.cuts=[];for(const[n,c]of r)o.cuts.push(n,c)}function ho(e){let t=1/0,o=1/0;for(let r=1;r<e.fibers.length;r+=3){const n=e.fibers[r];r%G===1&&(o=Math.min(o,n)),t=Math.min(t,n)}return{min:Math.max(500,Math.floor(t*1e3)),max:Math.floor(o*1e3)-1}}function Wr(e,t){const{src:o,fibers:r,links:n,follicleIds:c}=e;if(t.endHeight==null)return{src:o,fibers:r};const i=r.slice(),a=o.slice(),{max:f}=ho(e);for(let l=0;l<n.length;l++){const s=l*G,d=n[l]*G,h=(Math.imul(c[l],2654435761)>>>0)/4294967296,u=Math.min(f,t.endHeight+(h*2-1)*(t.tipVariation||0))*.001;for(let m=1;m<U;m++){const p=s+m*3+1;if(i[p]>=u)continue;const y=i[p-3],g=m-1+(y-u)/(y-i[p]);mn(i,s,g),r[s]===o[d]&&r[s+1]===o[d+1]&&r[s+2]===o[d+2]&&o.subarray(d,d+G).every((S,v)=>r[s+v]===S)&&a.set(i.subarray(s,s+G),d);break}}return{src:a,fibers:i}}function Rr(e,t,o){const r=o.edits.find(l=>l.op==="Scissors"),n=[];for(const l of Un(o)||[])l[3]&&(n[l[0]]=l[3]);if(!r&&!n.length)return;const c=new Map,{out:i,ids:a}=t;if(r)for(let l=0;l<r.cuts.length;l+=2)c.set(r.cuts[l],r.cuts[l+1]);const f=t.times=new Float32Array(a.length*U);for(let l=0;l<a.length;l++){const s=un(e,a.length,l),d=l*G,h=n[a[l]];let u=c.get(s)??U-1;if(h&&(u=Math.min(u,Tn(i,d,U,s,h))),u===U-1){for(let m=0;m<U;m++)f[l*U+m]=m;continue}mn(i,d,u,f,t.widths)}}function mn(e,t,o,r,n){const c=Math.ceil(o),i=t/3;for(let a=U-1;a>=0;a--){const f=Math.min(c-1,Math.floor(a*c/(U-1))),l=Math.ceil(f*(U-1)/c),s=Math.ceil((f+1)*(U-1)/c),d=(a-l)/(s-l)*Math.min(1,o-f);if(r&&(r[i+a]=f+d),n){const h=i+f;n[i+a]=Math.round(n[h]*(1-d)+n[h+1]*d)}for(let h=0;h<3;h++){const u=t+f*3+h;e[t+a*3+h]=e[u]+(e[u+3]-e[u])*d}}}const po={},uo=5,at=new Map,Tt=["out","ids","keys","holds","zones","sourceLocks","inner","wisps"],mo=new TextEncoder;async function Kt(e){const t=await crypto.subtle.digest("SHA-256",e);return Array.from(new Uint8Array(t),o=>o.toString(16).padStart(2,"0")).join("")}async function go(e,t){const o=await Promise.all(Tt.map(async r=>{const n=e[r];return n==null?null:[r,n.constructor.name,n.length,await Kt(n)]}));return Kt(mo.encode(JSON.stringify([uo,t,e.cut,o])))}function vo(e,t,o){const r=new Worker(new URL("/assets/worker-BSz_MQjL.js",import.meta.url),{type:"module",name:"Hair lock generation"}),n={worker:r,key:e,rebuild:o,clients:new Set,progress:.04};at.set(e,n);function c(i,a){for(const f of[...n.clients])f(i,a)}r.onerror=i=>c(Error(i.message||"Hair worker failed")),r.onmessageerror=()=>c(Error("Could not read generated hair locks")),r.onmessage=({data:i})=>{if(i?.error)return c(Error(i.error));if(i?.bake?.key===e)return c(null,i.bake);if(!Number.isFinite(i?.progress))return c(Error("Unexpected hair worker result"));n.generating=!0,n.progress=i.progress,c()};try{r.postMessage({key:e,input:t,rebuild:o},Tt.flatMap(i=>t[i]?[t[i].buffer]:[]))}catch(i){throw gn(n),i}return n}function gn(e){at.get(e.key)===e&&at.delete(e.key),e.worker.onerror=e.worker.onmessageerror=e.worker.onmessage=null,e.worker.terminate()}async function yo(e,{signal:t,onProgress:o,rebuild:r=!1}={}){t?.throwIfAborted();const n={cut:e.cut};for(const f of Tt)e[f]!=null&&(n[f]=e[f].slice());o?.(0),t?.throwIfAborted();const c=po?await sn(()=>import("./_virtual_dynamic-version-DEurfdLd.js"),[]):{default:"node"},i=await go(n,c.lockVersion??c.default);t?.throwIfAborted();let a=at.get(i);return(!a||r&&!a.rebuild)&&(a=vo(i,n,r)),new Promise((f,l)=>{const s=()=>d(t.reason);function d(u,m){a.clients.delete(h)&&(t?.removeEventListener("abort",s),a.clients.size||gn(a),m?f(m):l(u))}function h(u,m){if(a.clients.has(h)){if(u)return d(u);try{o?.(m?1:a.progress,!!a.generating),m&&a.clients.has(h)&&d(null,a.clients.size>1?structuredClone(m):m)}catch(p){d(p)}}}a.clients.add(h),t?.addEventListener("abort",s,{once:!0}),h()})}function wo(e,t){if(!t)return e.set(0,0,0,0);const o=(32.25+t.tilt)*Math.PI/180,r=Math.cos(o),n=Math.sin(o),c=r*1.614-n*.027+(t.height-50)*34e-5;return e.set(r,-n,c,.0015+Math.max(0,t.ease)*8e-4)}const xo=`
#ifndef GAME_POSE
uniform vec4 hairCover;
#endif
vec3 fitToScalp(vec3 p,vec3 r,float len,float radius){
  float shift=max(0.,radius/len-1.);
  #ifndef GAME_POSE
  if(hairCover.w>0.&&radius>.02){
    vec3 limit=skinOrigin+r*((radius+hairCover.w)/len);
    // Measure the fall down the nape at the actual strand height. Using
    // the projected height would pull the free ends up into the cuff.
    float h=dot(vec2(p.y,limit.z),hairCover.xy)-hairCover.z;
    // The rolled opening dips at the back. Follow it until the yarn
    // has turned inward so long locks clear the underside as they fall.
    h+=.021*smoothstep(.024,.090,-r.z);
    float cover=smoothstep(-.045,-.004,h)*smoothstep(-.135,-.10,r.y);
    // The thick turned rib has room to keep the fringe full over
    // the forehead as it emerges from under the opening.
    float fringe=.013*smoothstep(.061,.105,r.z)*(1.-smoothstep(.004,.040,h));
    shift+=min(0.,(radius+hairCover.w+fringe)/len-1.)*cover;
    // A long lock can bridge the concave nape between scalp samples.
    // Guide it through the back opening horizontally, keeping its length.
    if(r.z<-.025){
      vec3 q=p+r*shift;
      float edge=dot(vec2(q.y,-.070),hairCover.xy)-hairCover.z;
      vec2 radial=q.xz-skinOrigin.xz;
      float tuck=smoothstep(-.068,-.019,edge)*smoothstep(.025,.061,-r.z);
      q.xz+=radial*min(0.,(.0685+hairCover.w)/length(radial)-1.)*tuck;
      return q;
    }
  }
  #endif
  return p+r*shift;
}
`,{max:bo,sqrt:At,sin:ko,cos:Mo}=Math;function qt(e,t,o,r=0,n=[],c=0){const i=3*t,{centers:a,normals:f,binormals:l,tangents:s}=e,d=o[r]-a[i],h=o[r+1]-a[i+1],u=o[r+2]-a[i+2];return n[c]=d*f[i]+h*f[i+1]+u*f[i+2],n[c+1]=d*l[i]+h*l[i+1]+u*l[i+2],n[c+2]=d*s[i]+h*s[i+1]+u*s[i+2],n}function Ao(e){const t=()=>new Float32Array(e.length);return{centers:e,tangents:t(),normals:t(),binormals:t()}}function So(e,t,o){const{centers:r,tangents:n,normals:c,binormals:i}=e;for(let a=0;a<r.length;a+=G){let f=0,l=0,s=0,d=0,h=0,u=0,m=0,p=0,y=0;for(let g=a;g<a+G;g+=3){let S=0,v=0,M=0,w=g+3;for(;w<a+G;w+=3){S=r[w]-r[g],v=r[w+1]-r[g+1],M=r[w+2]-r[g+2];const D=At(S*S+v*v+M*M);if(D){S/=D,v/=D,M/=D;break}}let x=f+S,b=l+v,k=s+M;const A=At(x*x+b*b+k*k);if(A>1e-5?(x/=A,b/=A,k/=A):S||v||M?(x=S,b=v,k=M):(x=0,b=-1,k=0),w===g+3&&(f=S,l=v,s=M),g===a)if(t)d=t.tangents[g],h=t.tangents[g+1],u=t.tangents[g+2],m=t.normals[g],p=t.normals[g+1],y=t.normals[g+2];else{const D=r[g],P=bo(0,r[g+1]-1.61),C=r[g+2]-.01;m=P*k-C*b,p=C*x-D*k,y=D*b-P*x,m*m+p*p+y*y<1e-12&&(Math.abs(k)<.9?(m=-b,p=x,y=0):(m=k,p=0,y=-x))}const z=1+d*x+h*b+u*k;if(z>1e-6){const D=-(m*x+p*b+y*k)/z;m+=D*(d+x),p+=D*(h+b),y+=D*(u+k)}const F=m*x+p*b+y*k;m-=F*x,p-=F*b,y-=F*k;const I=1/At(m*m+p*p+y*y);m*=I,p*=I,y*=I,d=x,h=b,u=k,n[g]=x,n[g+1]=b,n[g+2]=k;const E=b*y-k*p,L=k*m-x*y,O=x*p-b*m,$=(t?.twist[g/3]??0)+(o?.[g/3]??0);if(!Number.isFinite(r[g]+r[g+1]+r[g+2]+I+$))throw Error("Invalid lock station");const T=Mo($),V=ko($);c[g]=T*m+V*E,c[g+1]=T*p+V*L,c[g+2]=T*y+V*O,i[g]=T*E-V*m,i[g+1]=T*L-V*p,i[g+2]=T*O-V*y}}return e}function zo(e,t,o,r){if(t.length!==e.centers.length||r&&r.length!==t.length/3)throw Error("Mismatched moving lock stations");if(o&&(o.tangents===e.tangents||o.normals===e.normals||o.binormals===e.binormals))throw Error("Cannot overwrite rest frames");return(!o||o.tangents?.length!==t.length)&&(o=Ao(t)),o.centers=t,So(o,e,r)}const{abs:We,min:xe,max:Re,sqrt:st}=Math,zt=24,Te=.004,nt=.002,vn=.4;function Gr(e,t,o,{margin:r,foot:n,railGap:c},i){const{centers:a,kinds:f,tangents:l}=e,s=t.length/3,d=new Float32Array(s),h=new Uint8Array(s),u=new Float32Array(t.length),m=new Float32Array(s),p=new Float32Array(3),y=new Float32Array(t.length),g=new Uint8Array(s),S=new Float32Array(f.length),v=new Float32Array(f.length);for(let x=0;x<f.length;x++){const b=f[x];S[x]=b==="curl"?.81:b==="braid"?.78:b==="short"?.56:1,v[x]=b==="curl"?.08:b==="braid"?0:b==="wave"?.55:b==="short"?.22:1}function M(x,b,k){if(!x?.moving||!x.motion||!x.gap)return!1;for(let A=b;A<k;A++){const z=3*A,F=4*A,I=n[F+3]>0,E=t[z]+(I?n[F]:0),L=t[z+1]+(I?n[F+1]:0),O=t[z+2]+(I?n[F+2]:0);if(!(L>1.53||x.gap(E,L,O)>(I?c:r[A])+nt)&&x.motion(E,L,O,p)&&We(p[0])+We(p[1])+We(p[2])>8e-5)return!0}return!1}function w(x,b,k,A,z,F,I,E){const L=k/zt-1;let O=0,$=!1;for(let D=b;D<k;D++){const P=3*D,C=4*D,B=n[C+3]>0,q=t[P]+(B?n[C]:0),_=t[P+1]+(B?n[C+1]:0),R=t[P+2]+(B?n[C+2]:0),j=B?c:r[D],N=g[D];if(m[D]=0,g[D]=0,u[P]=u[P+1]=u[P+2]=0,d[D]>0&&($=!0),!x?.gap||_>1.53||!B&&!E[D]&&I[D]>j+nt+.0015){h[D]=0;continue}const W=x.gap(q,_,R);if(W>j+nt||W<-.002){h[D]=0;continue}if(F||N!==(B?2:1)||E[D]===1&&We(I[D]-W)>.002){const vt=x.gap(q+Te,_,R)-x.gap(q-Te,_,R),yt=x.gap(q,_+Te,R)-x.gap(q,_-Te,R),wt=x.gap(q,_,R+Te)-x.gap(q,_,R-Te),Rt=vt*vt+yt*yt+wt*wt;if(Rt<1e-10){h[D]=0;continue}const xt=1/st(Rt);y[P]=vt*xt,y[P+1]=yt*xt,y[P+2]=wt*xt}const Y=y[P],J=y[P+1],pe=y[P+2];if(g[D]=B?2:1,!z){h[D]=0;continue}const Ue=A&&x.motion?x.motion(q,_,R,p):0,Ce=Ue?A:0;let oe=t[P]-a[P]-o[C]-p[0]*Ce,ue=t[P+1]-a[P+1]-o[C+1]-p[1]*Ce,ce=t[P+2]-a[P+2]-o[C+2]-p[2]*Ce;const ze=Y*oe+J*ue+pe*ce;oe-=Y*ze,ue-=J*ze,ce-=pe*ze;const Fe=l[P],Ve=l[P+1],Be=l[P+2],_e=Fe*Y+Ve*J+Be*pe,mt=(oe*Fe+ue*Ve+ce*Be)/Re(.1,1-_e*_e),_t=We(oe*(Ve*pe-Be*J)+ue*(Be*Y-Fe*pe)+ce*(Fe*J-Ve*Y));oe-=.55*mt*(Fe-_e*Y),ue-=.55*mt*(Ve-_e*J),ce-=.55*mt*(Be-_e*pe);const tt=st(oe*oe+ue*ue+ce*ce),jt=xe(1,Re(0,1-(W-j)/nt)),Dn=B?n[C+3]:Re(0,r[D]-I[D]),$n=xe(.0038,.0011+.91*xe(.003,Dn)),Wt=jt*z*S[L]*(Ue===2?1.28:1)*$n,gt=tt>Wt*(h[D]?.77:1.14),je=tt<1e-8?0:gt?xe(1,.65*Wt/tt):1;h[D]=gt?1:0,gt?i.sliding++:i.gripping++,u[P]=-je*oe,u[P+1]=-je*ue,u[P+2]=-je*ce,O=Re(O,je*tt);const On=xe(1,(_t*je+.32*xe(1,z)*xe(.003,_t))*420);m[D]=vn*jt*v[L]*On}if(O===0&&!$)return 0;const T=3*b,V=3*(k-1);for(let D=b;D<k;D++){const P=D*3,C=Re(T,P-3),B=xe(V,P+3),q=(D-b+1)*.35,_=xe(1,q);for(let N=0;N<3;N++)t[P+N]+=_*(.54*u[P+N]+.23*(u[C+N]+u[B+N]));const R=_*(.54*m[D]+.23*(m[C/3]+m[B/3])),j=d[D]+(R-d[D])*(R>d[D]?.29:.14);d[D]=j>4e-4?j:0}return O}return{fan:d,awake:M,correct:w,active:g,normal:y,state:{fan:d,sliding:h,frictionNormal:y,frictionActive:g}}}function Fo(e,t){const{centers:o,axes:r,kinds:n}=e;if(!r||!n)return t;for(let c=0;c<n.length;c++){if(n[c]!=="curl")continue;const i=c*3*zt,a=i+3*zt;let f=t[i]-o[i],l=t[i+1]-o[i+1],s=t[i+2]-o[i+2];for(let d=i+3;d<a;d+=3){const h=o[d]-o[d-3],u=o[d+1]-o[d-2],m=o[d+2]-o[d-1];let p=r[d]-r[d-3],y=r[d+1]-r[d-2],g=r[d+2]-r[d-1],S=p-f,v=y-l,M=g-s;f=t[d]-o[d],l=t[d+1]-o[d+1],s=t[d+2]-o[d+2],S+=f,v+=l,M+=s;const w=st(p*p+y*y+g*g),x=st(S*S+v*v+M*M);let b=0,k=0;if(xe(w,x)>1e-7){p/=w,y/=w,g/=w,S/=x,v/=x,M/=x;const A=1+p*S+y*v+g*M;if(A>1e-5){const z=p*h+y*u+g*m;b=(z+S*h+v*u+M*m)/A,k=2*z-b}}t[d]=t[d-3]+h+k*S-b*p,t[d+1]=t[d-2]+u+k*v-b*y,t[d+2]=t[d-1]+m+k*M-b*g}}return t}function Io(e){const t=new Uint8Array(e*U*4);for(let o=0;o<t.length;o+=4)t[o]=t[o+1]=128,t[o+2]=235,t[o+3]=128;return t}const Lo=55e-6;function Nr(e,t){const o=[1/0,1/0,1/0],r=[-1/0,-1/0,-1/0];for(let p=0;p<e.length;p+=3)for(let y=0;y<3;y++)o[y]=Math.min(o[y],e[p+y]),r[y]=Math.max(r[y],e[p+y]);const n=r.map((p,y)=>p-o[y]),c=t?Math.max(t.cell,...n.map((p,y)=>p/(t.size[y]-4))):Math.max(.005,Math.max(...n)/96),[i,a,f]=t?.size??n.map(p=>Math.ceil(p/c)+4),l=i*a,s=t?t.data.fill(0):new Float32Array(l*f),[d,h,u]=o.map((p,y)=>t?Math.min(p-1.01*c,Math.max(t.origin[y],r[y]-(t.size[y]-2.01)*c)):p-c),m=1/c;for(let p=0;p<e.length;p+=G)for(let y=1;y<U;y++){const g=p+3*y,S=(e[g-3]-d)*m,v=(e[g-2]-h)*m,M=(e[g-1]-u)*m,w=(e[g]-e[g-3])*m,x=(e[g+1]-e[g-2])*m,b=(e[g+2]-e[g-1])*m,k=Math.sqrt(w*w+x*x+b*b),A=Math.ceil(k);if(!A)continue;const z=Math.max(0,((y-.5)/(U-1)-.69)/.31),F=k*Lo*m*(1-.95*z*z*(3-2*z))/A;for(let I=0;I<A;I++){const E=(I+.5)/A,L=S+E*w,O=v+E*x,$=M+E*b,T=(L|0)+i*(O|0)+l*($|0),V=L-(L|0),D=O-(O|0),P=$-($|0),C=F*(1-P),B=F*P;s[T]+=C*(1-V)*(1-D),s[T+1]+=C*V*(1-D),s[T+i]+=C*(1-V)*D,s[T+i+1]+=C*V*D,s[T+l]+=B*(1-V)*(1-D),s[T+l+1]+=B*V*(1-D),s[T+l+i]+=B*(1-V)*D,s[T+l+i+1]+=B*V*D}}return{data:s,w:i,h:a,l:f,ox:d,oy:h,oz:u,scale:m}}const yn=`
float hairDirectionalVisibility(vec4 vis, vec3 lightVS, vec3 frameN, vec3 frameB){
  vec2 axis=vec2(dot(lightVS,frameN),dot(lightVS,frameB));
  vec2 side=mix(vis.yw,vis.xz,step(vec2(0.),axis));
  // A light along the lock sees no preferred side.
  vec2 w=axis*axis;
  return clamp(dot(w,side)+(1.-w.x-w.y)*dot(vis,vec4(.25)),0.,1.);
}

// A broad direction shared by nearby fibers, transported in the deformed
// frame. Keep more of the individual tangent where curls cross or diverge.
vec3 hairSheenTangent(vec4 silk,mat3 frame,vec3 tangent){
  vec2 slope=(255.*silk.rg-128.)/255.;
  vec3 axis=frame*vec3(slope,sqrt(max(0.,1.-dot(slope,slope))));
  float blend=.40+.33*smoothstep(.4,.94,silk.b);
  return normalize(mix(tangent,axis,blend*smoothstep(.0,.65,dot(tangent,axis))));
}
float hairSheenVisibility(vec4 silk,float reach){
  return mix(reach,silk.a,.24);
}

float hairStrandTaper(float t){
  // Match the extinction used by the exposure bake. Analytic pixel
  // coverage already makes a thin cylinder increasingly transparent.
  return 1.-.95*smoothstep(.69,1.,t);
}
float hairStrandOpacity(float t,float seed){
  // Feather just the last two to three stations. Vary the onset per
  // strand so a whole lock does not terminate in a single visible band.
  return 1.-smoothstep(.887+.041*seed,1.,t);
}

// Atlas fibers already taper geometrically. Feather the final texels only
// after scaling their optical depth to keep the core weight independent.
float hairCoverage(float rawCoverage,float t,float depth,float density){
  if(density<=0.)return 0.;
  float alpha=density==1.?rawCoverage:1.-pow(max(0.,1.-rawCoverage),density);
  return alpha*(1.-smoothstep(.912+.019*depth,1.,t));
}

// Linear-light approximation of reflection, transmission and internal
// reflection. The narrow and broad lobes share the moving direction field.
// Their projected width grows with local angular variance at crossings.
vec3 hairLighting(vec3 tint,vec3 tangentVS,vec3 normalVS,vec3 viewVS,vec3 lightVS,
                  float gloss,float rootDark,float tipLight,float t,float seed,
                  float coherence,float depth,float visibility){
  float l=clamp(dot(tangentVS,lightVS),-1.,1.);
  float v=clamp(dot(tangentVS,viewVS),-1.,1.);
  float cosL=sqrt(max(.0,1.-l*l));
  float cosV=sqrt(max(.0,1.-v*v));
  float azimuth=clamp((dot(viewVS,lightVS)-v*l)/max(.14,cosL*cosV),-1.,1.);
  float front=.5+.5*azimuth;
  float facing=clamp(.52+.56*dot(normalVS,lightVS),.07,1.);
  float nv=dot(normalVS,viewVS);
  float outer=smoothstep(-.29,.62,nv);
  float root=1.-min(.88,1.33*rootDark)*(1.-smoothstep(.0,.22,t));
  float lengthGain=(1.+2.5*tipLight*t)*mix(1.,mix(.23,.35,outer),smoothstep(.32,.73,t));
  vec3 dye=max(tint,vec3(0.));
  vec3 color=dye*root*lengthGain*(1.+.07*(seed-.5));
  float pale=smoothstep(.02,.55,dot(dye,vec3(.2126,.7152,.0722)));
  float light=mix(.55,1.,visibility)*mix(.90,1.,depth);
  // Diffuse return in the interior is dyed twice. Light hair passes
  // more of this secondary light, while dark dyes retain deep shadows.
  float local=.16+.25*visibility+.11*outer;
  float incident=cosL*light*1.18*facing;
  vec3 bounce=color*sqrt(dye)*(.065+.18*(1.-visibility))*(.68+.32*cosL);
  vec3 body=color*(local+incident)+bounce;
  float h=.5*(v+l);
  float width=.245-.095*gloss+.16*(1.-coherence);
  float r=(h-.042)/width;
  float trt=(h+.109)/(width+.095);
  float tt=h/(width+.072);
  // Keep the primary glint neutral. Internal reflection picks up the
  // pigment and trails the glint as a broader, softer band.
  float sheen=gloss*light*cosL*(.64+.36*coherence)*(.23+.77*facing);
  vec3 reflection=.231*exp2(-r*r)*vec3(1.,.988,.966);
  vec3 internal=.285*exp2(-trt*trt)*sqrt(color);
  float forward=(1.-front)*(1.-front);
  float escape=mix(.11,.54,visibility)*(1.-.68*abs(nv));
  vec3 transmission=color*(.26+.72*exp2(-tt*tt))*forward*escape*cosL*(.68+.45*pale);
  body*=1.-.29*forward;
  // Extended studio source. Its broad, lower-energy band stays legible on
  // black hair and shares the same tangent on cards and individual fibers.
  float sky=dot(tangentVS,normalize(viewVS+vec3(.32,.58,.30)));
  vec3 softbox=vec3(.216,.231,.248)*exp2(-20.*sky*sky);
  return .86*(body+transmission+(reflection+internal)*(.22+.78*front)*sheen+
      softbox*gloss*light*(.22+.78*outer)*(.4+.6*front));
}
`,[Pt,ct]=Ie,Qe=Pt*ct*4,Ft=64,It=32768,Eo=.8,Co=3,Do=6,Lt=.026,$o=.3,Oo=.012,Uo=.55,To=5e-4,[Hr,Yr,Jr]=Oe,{min:Ge,max:Ne,round:Xt}=Math;function Kr(e,t,o=new Uint8Array(Qe),r=0){if(r<0||r+Qe>o.length)throw Error("Invalid hair support destination");const n=Pt;for(let c=0,i=0,a=r;c<ct;c++){const f=c>0?-n:0,l=c<ct-1?n:0;for(let s=0;s<n;s++,i++,a+=4){const d=s>0?i-1:i,h=s<n-1?i+1:i,u=Ge(e[i],Ge(e[d],e[h],e[i+f],e[i+l])+.125,Ge(e[d+f],e[d+l],e[h+f],e[h+l])+.4375),m=Ne(t[i],Ne(t[d],t[h],t[i+f],t[i+l])-.125,Ne(t[d+f],t[d+l],t[h+f],t[h+l])-.4375),p=Ne(0,Ge(65535,Xt(u*Ft)+It)),y=Ne(0,Ge(65535,Xt(m*Ft)+It));o[a]=p>>8,o[a+1]=p,o[a+2]=y>>8,o[a+3]=y}}return o}const qo=`
uniform bool checkSupport;
uniform highp sampler2D supportA,supportB;
uniform float supportMix;
vec2 supportDepth(sampler2D sheet,ivec2 uv,float z){
  vec4 q=texelFetch(sheet,uv,0)*255.;
  return (q.rb*256.+q.ga-${It}.)/${Ft}.-z;
}
vec2 supportBounds(ivec2 uv,float z){
  vec2 a=supportDepth(supportA,uv,z);
  if(supportMix<=0.)return a;
  vec2 b=supportDepth(supportB,uv,z);
  if(supportMix>=1.)return b;
  if(a.x>a.y||b.x>b.y){
    a=clamp(a,-1.,1.);
    b=clamp(b,-1.,1.);
  }
  return mix(a,b,supportMix);
}
vec4 supportSample(vec3 p){
  ivec2 uv=ivec2(p.xy);
  vec2 a=supportBounds(uv,p.z);
  vec2 b=supportBounds(uv+ivec2(1,0),p.z);
  vec2 c=supportBounds(uv+ivec2(0,1),p.z);
  vec2 e=supportBounds(uv+ivec2(1),p.z);
  vec4 lo=vec4(a.x,b.x,c.x,e.x);
  vec4 hi=-vec4(a.y,b.y,c.y,e.y);
  vec4 r=max(lo,hi);
  vec4 side=step(lo,hi)*2.-1.;
  vec4 d=clamp(r,-1.,1.);
  if(all(lessThan(r,vec4(0.))))d=r;
  else side*=1.-step(vec4(1.),abs(r));
  vec2 f=fract(p.xy);
  vec4 w=vec4(1.-f.x,f.x,1.-f.x,f.x)*vec4(1.-f.y,1.-f.y,f.y,f.y);
  return vec4(mix(d.y-d.x,d.w-d.z,f.y),mix(d.z-d.x,d.w-d.y,f.x),dot(side,w),dot(d,w));
}
vec3 drapeSupport(vec3 p,float margin,float limit){
  if(p.y>1.53)return p;
  for(int pass=0;pass<${Co};pass++){
    vec3 q=(p-vec3(${Oe.join(",")}))/${Ee};
    if(any(lessThan(q,vec3(1.)))||any(greaterThanEqual(q,vec3(${Ie.map(e=>e-2+".").join(",")}))))break;
    vec4 s=supportSample(q);
    if(s.w>=margin)break;
    float stepSize=min(limit,(margin-s.w)/max(.75,length(s.xyz)));
    p+=unitOr(s.xyz,vec3(0,1,0))*(stepSize*${Ee});
  }
  return p;
}
vec3 drapeMoving(vec3 p){
  return drapeSupport(p,${Eo},${Do}.);
}
`;function wn({length:e=Lt,margin:t=$o,limit:o=Oo,slope:r=Uo}={}){return`
vec3 drapeSpan(vec3 a,vec3 b,out float weight){
  weight=0.;
  float lengthExcess=length(b-a)-${e};
  if(lengthExcess<=0.)return b;
  vec3 m=.5*(a+b);
  vec3 shift=drapeSupport(m,${t},2.)-m;
  float d=length(shift);
  if(d<1.e-7)return b;
  float offset=min(d,min(${o},${r}*lengthExcess));
  weight=smoothstep(0.,${To},offset);
  return mix(b,m,weight)+shift*(offset/d);
}
`}const Po=wn(),xn=4,he=4,te=Math.ceil((U-1)/he),re=xn,Et=2*re+1,Ye=new Int16Array(Et**3).fill(-1),Je=(e,t,o)=>((e+re)*Et+t+re)*Et+o+re,Ze=new Float32Array(3*(4*re*re+2));for(let e=0,t=-re;t<=re;t++)for(let o=-re;o<=re;o++){const r=re-Math.abs(t)-Math.abs(o);if(!(r<0))for(const n of r?[-r,r]:[0]){Ye[Je(t,o,n)]=e;const c=Math.hypot(t,o,n);Ze.set([t/c,o/c,n/c],3*e++)}}function Xr(){return Ze.slice()}function Vo(e,t,o,r,n){const c=Math.abs(e)+Math.abs(t)+Math.abs(o);if(!(c>0&&Number.isFinite(c)))throw Error("Invalid hair view direction");const i=e<0?-1:1,a=t<0?-1:1,f=o<0?-1:1,l=re*Math.abs(e)/c,s=re*Math.abs(t)/c;let d=Math.floor(l),h=Math.floor(s);d+h>=re&&(d?d--:h--);const u=l-d,m=s-h,p=re-d-h;u+m>1&&p>1?(r[0]=Ye[Je(i*(d+1),a*(h+1),f*(p-2))],n[0]=u+m-1,n[1]=1-m,n[2]=1-u):(r[0]=Ye[Je(i*d,a*h,f*p)],n[0]=Math.max(0,1-u-m),n[1]=u,n[2]=m),r[1]=Ye[Je(i*(d+1),a*h,f*(p-1))],r[2]=Ye[Je(i*d,a*(h+1),f*(p-1))]}function Bo(e,t){return e?.resolution===xn&&e.blockSize===he&&e.blocksPerFiber===te&&e.directions instanceof Float32Array&&e.directions.length===Ze.length&&e.directions.every((o,r)=>o===Ze[r])&&e.masks instanceof Uint32Array&&e.masks.length===Ze.length/3*Math.ceil(t*te/32)}function ut(e){let t=Math.imul(e+1,2654435761);return t=Math.imul(t^t>>>16,2246822519),((t^t>>>13)>>>0)/4294967296}function Qr(e,t){const{path:o,tipLengths:r,layout:n}=e??{},c=t*te;return o instanceof Float32Array&&o.length===8*U*Math.ceil(t/8)*4&&r instanceof Float32Array&&r.length===t&&["risks","error","body","round"].every(i=>n?.[i]instanceof Uint8Array&&n[i].length===c)&&Number.isInteger(n.capacity)&&n.capacity>=2*c&&n.capacity<=4*c}const _o={length:.02,margin:.8,limit:.014,slope:.55};function jo(e,t){const o=e.length/G,r=new Uint8Array(o*te);for(let n=0;n<o;n++)for(let c=1,i=n*G+3;c<U;c++,i+=3){const a=n*te+Math.floor((c-1)/he);if(r[a]||Math.min(e[i-2],e[i+1])>1.49)continue;const f=e[i]-e[i-3],l=e[i+1]-e[i-2],s=e[i+2]-e[i-1],d=f*f+l*l+s*s;if(d<.012*.012)continue;const h=Math.max(e[i-1],e[i+2])>0,u=d>=.024*.024;if(!h&&!u)continue;const m=h?.012:.024;(h&&u||!t?.gap||t.gap(e[i-3],e[i-2],e[i-1])<=m||t.gap(e[i],e[i+1],e[i+2])<=m)&&(r[a]=1)}return r}const Wo=.065,Ro=.017,Go=wn(_o)+`
vec3 guardTip(vec3 p,vec3 prev,float restLength){
  float d=length(p-prev);
  float excess=d-max(${Wo},4.*restLength);
  if(excess<=0.)return p;
  vec3 goal=drapeMoving(mix(prev,p,restLength/d));
  return mix(p,goal,smoothstep(0.,${Ro},excess));
}
`;function No(e,t,o,r){const{out:n,ids:c}=e,i=jo(n,t),a=new Uint8Array(i.length),f=new Uint8Array(i.length),l=new Uint8Array(i.length);let s=0;for(let d=0;d<c.length;d++){const h=o?.frames.kinds?.[r[d]],u=h==="curl"||h==="braid"||h==="wave";for(let m=0;m<te;m++){const p=d*te+m,y=m*he;let g=0;for(let S=y;S<y+he&&S+2<U;S+=2){const v=d*G+S*3,M=n[v+6]-n[v],w=n[v+7]-n[v+1],x=n[v+8]-n[v+2],b=n[v+3]-n[v],k=n[v+4]-n[v+1],A=n[v+5]-n[v+2],z=Math.min(1,Math.max(0,(M*b+w*k+x*A)/(M*M+w*w+x*x||1))),F=(b-M*z)**2+(k-w*z)**2+(A-x*z)**2;g=Math.max(g,F),Math.min(n[v+1],n[v+4],n[v+7])<=1.55&&(f[p]=1)}a[p]=Math.min(255,Math.ceil(Math.sqrt(g)*1e4+ut(p)*3)),u&&g>16e-7&&(l[p]=1),s+=i[p]?4:2}}return{risks:i,error:a,body:f,round:l,capacity:s}}function Ho(e,t,o,r,n){const c=r+3*Math.max(0,n-1),i=r+3*Math.min(U-1,n+1),a=o[i]-o[c],f=o[i+1]-o[c+1],l=o[i+2]-o[c+2],{normals:s,binormals:d,tangents:h}=e,u=t*3;let m=a*s[u]+f*s[u+1]+l*s[u+2],p=a*d[u]+f*d[u+1]+l*d[u+2];const y=a*h[u]+f*h[u+1]+l*h[u+2],g=Math.abs(m)+Math.abs(p)+Math.abs(y);if(g>1e-10?(m/=g,p/=g):(m=0,p=0),y<0&&g>1e-10){const S=m;m=(1-Math.abs(p))*(m<0?-1:1),p=(1-Math.abs(S))*(p<0?-1:1)}return Math.round((m+1)*1023)+2048*Math.round((p+1)*1023)}function Yo(e,t,o,r){const{out:n,ids:c}=e,i=c.length,a=No(e,r,t,o),f=new Float32Array(8*U*Math.ceil(i/8)*4),l=new Float32Array(i);for(let s=0;s<i;s++){const d=o[s],h=(s+1)*G-3;l[s]=Math.hypot(n[h]-n[h-3],n[h+1]-n[h-2],n[h+2]-n[h-1]);for(let u=0;u<U;u++){const m=(s*U+u)*4;qt(t.frames,d*U+u,n,s*G+u*3,f,m),f[m+3]=Ho(t.frames,d*U+u,n,s*G,u)}}return{path:f,tipLengths:l,layout:a}}function lt(e,t,o=!1,r){r??=new Float32Array(e*t*(o?4:1));const n=new Ut(r,e,t,o?ht:ot,pt);return n.needsUpdate=!0,n}const He=1<<20,Jo=.23,Ko=.75;function Xo({exposure:e,fiberLocks:t,rig:o},r){if(!Bo(e,t.length))throw Error("Invalid fitted exposure masks");const{masks:n}=e,c=o.parent.length,i=t.length*te,a=Math.ceil(i/32),f=lt(512,Math.ceil((r?.capacity??i)/512)),l=lt(te,c),s=f.image.data,d=l.image.data,h=new Uint32Array(d.length*8),u=new Uint32Array(c);for(const I of t)u[I]++;const m=new Int16Array(3),p=new Float32Array(3),y=new Float32Array(8);let g=-2,S=-2,v=-2,M=-1,w=!1,x=0,b=0,k=0,A=0;function z(I,E,L,O,$){x=b=k=A=0,h.fill(0);let T=-1;for(let V=0;V<a;V++){const D=I<0?0:n[I*a+V],P=E<0?0:n[E*a+V],C=L<0?0:n[L*a+V];for(let B=D|P|C;B;B&=B-1){const q=B&-B,_=V*32+31-Math.clz32(q),R=_/te|0,j=(D&q?1:0)|(P&q?2:0)|(C&q?4:0);T!==R&&(b++,T=R);const N=_*8+j;if(k++,!O&&r?.round?.[_])s[x++]=N+He*7,s[x++]=N+He*8,$&&r.risks[_]&&A++;else if($&&r?.risks[_]){A++;const Y=O?4:2;for(let J=0;J<Y&&!(Y===4&&_%te===te-1&&J===3);J++)s[x++]=N+He*(3+J)}else O&&r&&(r.error[_]>O||$&&r.body[_])?(s[x++]=N+He,s[x++]=N+He*2):s[x++]=N;const W=t[R]*te+_%te;h[W*8+j]++}}f.needsUpdate=!0}function F(I,E,L,O=0,$=!1){Vo(I,E,L,m,p);const T=Math.max(p[0],p[1],p[2]);for(let C=0;C<3;C++)p[C]=qe.smoothstep(p[C]/T,Jo,Ko),p[C]||(m[C]=-1);const V=m[0],D=m[1],P=m[2];if(V!==g||D!==S||P!==v||O!==M||$!==w)z(V,D,P,O,$),g=V,S=D,v=P,M=O,w=$;else if(p[0]===y[1]&&p[1]===y[2]&&p[2]===y[4])return x;for(let C=1;C<=7;C++)y[C]=Math.max(C&1?p[0]:0,C&2?p[1]:0,C&4?p[2]:0);for(let C=0;C<d.length;C++){let B=0;for(let q=1;q<=7;q++)B+=h[8*C+q]*y[q];d[C]=B/(u[C/te|0]||1)}return l.needsUpdate=!0,x}return{drawList:f,represented:l,influence:y,select:F,get fiberCount(){return b},get blockCount(){return k},get bendCount(){return A}}}function Qo(e,t,o,r){const{rig:n,fiberLocks:c}=e,i=c.length,{path:a,tipLengths:f,layout:l}=e.bindings??Yo(t,n,c,o),s=Xo(e,l),d=lt(8*U,Math.ceil(i/8),!0,a),h=lt(256,Math.ceil(i/256),!0),u=h.image.data;for(let g=0;g<i;g++)u[g*4]=c[g],u[g*4+1]=ut(g+9847)+(t.ids[g]>=r?2:0),u[g*4+3]=f[g];const m=new cn,p=[];for(let g=1;g<=he;g++){const S=g*2;p.push(S-2,S-1,S,S-1,S+1,S)}m.setIndex(p),m.setDrawRange(0,he*6),m.setAttribute("position",new ie(new Float32Array(2*(he+1)*3),3)),m.instanceCount=0;function y(g){for(let S=0;S<i;S++)u[S*4+2]=g[t.ids[S]];h.needsUpdate=!0}return{geometry:m,texture:d,updateDye:y,selection:s,step:he,maps:{fiberInfo:h,drawList:s.drawList,represented:s.represented}}}const Zr=(e,t)=>(e.guideWidths?.[t]??100)*.01;function ei(e,t,o){const r=e.guideWidths;let n=r;for(const c of t)(r?.[c]??100)!==o&&(n===r&&(n=r?.slice()??Array(be).fill(100)),n[c]=o);n!==r&&(n.some(c=>c!==100)?e.guideWidths=n:delete e.guideWidths)}const Zo=(e,t=100)=>t===100?e:e+t/256;function er({fiberLocks:e,rig:{frames:t,parent:o}},{ids:r,inner:n,out:c}){const i=new Float32Array(r.length),a=new Int32Array(o.length).fill(-1);for(let l=0;l<r.length;l++){const s=e[l],d=l*G,h=d+G-3,u=(s+1)*G-3,m=Math.hypot(c[h]-t.centers[u],c[h+1]-t.centers[u+1],c[h+2]-t.centers[u+2]),p=c[h+2]>.067&&c[h+1]>1.485,y=c[d+23]>.064&&Math.abs(c[d+21])<.077,g=Math.abs(c[d])<.018&&c[d+1]>1.685;let S=!1;for(let v=d+9;v<=h&&!(c[v+1]<1.536);v+=3)if(c[v+1]<1.605&&Math.abs(Math.abs(c[v])-.076)<.014&&c[v+2]>.019){S=!0;break}i[l]=ut(l)*.68+(n?.[l]?0:.24)+Math.min(.15,m*6)+(p?.23:0)+(g?.11:0)+(y?.17:0)+(S?.23:0),(a[s]===-1||i[l]>i[a[s]])&&(a[s]=l)}for(const l of a)l>=0&&(i[l]+=2);const f=Uint16Array.from(r,(l,s)=>s);return f.sort((l,s)=>i[s]-i[l]||l-s),f.slice(0,Math.min(r.length,8e3))}function tr(e,t,o){let r=0,n=0;for(let c=1,i=t*G+3;c<U;c++,i+=3){const a=.5*(e[i+1]+e[i-2]);if(a>=1.53)continue;const f=e[i]-e[i-3],l=e[i+1]-e[i-2],s=e[i+2]-e[i-1],d=f*f+l*l+s*s;let h=d*Math.min(1,(1.53-a)/.22)*(c===U-1?1.2:1);if(o?.gap&&d>=Lt*Lt){const u=o.gap(e[i-3],e[i-2],e[i-1]),m=o.gap(e[i],e[i+1],e[i+2]);h*=Math.max(1,Math.min(3,(u-m)/.004))}h>r&&(r=h,n=c)}return n}function nr(e,t,o){const r=er(e,t),n=r.length,c=new Float32Array(Math.ceil(n/4)*4*U*4),i=new Uint8Array(n),a=new Float32Array(n*2),f=new Float32Array(n);for(let h=0;h<n;h++){const u=r[h],m=e.fiberLocks[u];i[h]=tr(t.out,u,o),a[2*h]=m,a[2*h+1]=ut(u+9847);for(let p=0;p<U;p++){const y=(h*U+p)*4;qt(e.rig.frames,m*U+p,t.out,u*G+p*3,c,y),c[y+3]=p}}const l=new Ut(c,U*4,Math.ceil(n/4),ht,pt);l.needsUpdate=!0;const s=new cn,d=[];for(let h=1;h<=U;h++){const u=2*h;d.push(u-2,u-1,u,u-1,u+1,u)}return s.setIndex(d),s.setDrawRange(0,6*(U-1)),s.setAttribute("position",new ie(new Float32Array(2*(U+1)*3),3)),s.setAttribute("detail",new bt(a,2)),s.setAttribute("spanEnd",new bt(i,1)),s.setAttribute("dyeWeight",new bt(f,1)),s.instanceCount=n,{geometry:s,texture:l,order:r,hasSpans:i.some(Boolean)}}function or({cards:e,rig:{frames:t}}){const{positions:o,indices:r,uv:n,lockIds:c,stations:i}=e,a=c.length,f=new ln,l=new Float32Array(a*4),s=l.slice(),d=l.slice(),h=new Float32Array(a*3),u=new Float32Array(a*3);for(let m=0;m<a;m++)qt(t,c[m]*U+i[m],o,m*3,l,4*m),l[4*m+3]=i[m];for(const{first:m,count:p,columns:y,tile:g}of e.cards){let S=0;for(let M=m;M<m+p;M+=y){const w=4*M,x=4*(M+y-1);for(let b=M;b<M+y;b++){const k=M===m?b:b-y,A=M+y>=m+p?b:b+y;for(let z=0;z<4;z++)s[4*b+z]=l[4*k+z],d[4*b+z]=l[4*A+z],z<3&&(h[3*b+z]=l[x+z]-l[w+z])}S+=Math.hypot(h[3*M],h[3*M+1],h[3*M+2])}const v=Math.min(120,Math.max(3,S*y/p/32e-5));for(let M=m;M<m+p;M++)u[3*M]=(M-m)%y/(y-1),u[3*M+1]=v,u[3*M+2]=qe.clamp((n[2*M+1]*g.size-g.y)/g.h,0,1)}return f.setAttribute("position",new ie(o,3)),f.setAttribute("uv",new ie(n,2)),f.setAttribute("lockId",new ie(c,1)),f.setAttribute("path",new ie(l,4)),f.setAttribute("prevPath",new ie(s,4)),f.setAttribute("nextPath",new ie(d,4)),f.setAttribute("rail",new ie(h,3)),f.setAttribute("strip",new ie(u,3)),f.setAttribute("dyeWeight",new ie(new Float32Array(a),1)),f.setIndex(new ie(r.slice(),1).setUsage(Hn)),f}function rr(e,t,o,r){const{fiberLocks:n,rig:{parent:c},cards:{lockIds:i}}=e,a=new Uint32Array(c.length),f=new Float32Array(c.length);for(const h of n)a[h]++;let l=null,s,d;return h=>{const u=h.guideWidths;if(u?!d||u.some((w,x)=>w!==d[x]):d){const w=r.maps?.fiberInfo,x=w??r.geometry.attributes.detail,b=w?w.image.data:x.array;for(let k=0;k<(r.order?.length??n.length);k++){const A=r.order?.[k]??k;b[k*(w?4:2)]=Zo(n[A],u?.[t.ids[A]])}x.needsUpdate=!0,d=u?.slice()}const m=qn(h),p=Rn(h);if((p?s&&p.every((w,x)=>s[x]===w):!s)&&l&&m.every((w,x)=>l[x]===w))return;l=m,s=p,f.fill(0);const g=Gn(e,t,p);for(let w=0;w<n.length;w++)f[n[w]]+=m[t.ids[w]];for(let w=0;w<f.length;w++)f[w]=Gt(f[w]/(a[w]||1),g?.[w]);const S=o.attributes.dyeWeight,v=r.geometry.attributes.dyeWeight;for(let w=0;w<S.count;w++)S.array[w]=f[i[w]];S.needsUpdate=!0;const M=p?m.map((w,x)=>Gt(w,p[x])):m;if(r.updateDye)return r.updateDye(M);for(let w=0;w<v.count;w++)v.array[w]=M[t.ids[r.order[w]]];v.needsUpdate=!0}}function ir(e,t){const o=e.cards,r=t.index,n=Uint32Array.from(o,(f,l)=>l),c=n.slice(),i=new Float32Array(o.length),a=new fn;return(f,l,s)=>{const d=a.multiplyMatrices(l.matrixWorldInverse,f.matrixWorld).elements;for(let u=0;u<o.length;u++){const m=o[u].lock*G;let p=0;for(let y=3;y<U;y+=5){const g=m+y*3;p+=d[2]*s[g]+d[6]*s[g+1]+d[10]*s[g+2]}i[u]=p}if(n.sort((u,m)=>i[u]-i[m]||u-m),n.every((u,m)=>u===c[m]))return;let h=0;for(let u=0;u<o.length;u++){const{indexStart:m,indexCount:p}=o[n[u]];for(let y=0;y<p;y++)r.array[h++]=e.indices[m+y]}c.set(n),r.needsUpdate=!0}}const Vt=`
uniform sampler2D framesMap,skinRadius;
uniform highp sampler3D bodyField;
uniform bool checkBody,checkScalp;
uniform vec3 skinOrigin,fieldOrigin,fieldSize;
${xo}

vec3 unitOr(vec3 v,vec3 fallbackAxis){
  float d=dot(v,v);
  return d>1.e-14?v*inversesqrt(d):fallbackAxis;
}

${qo}
#ifdef GAME_POSE
// The baked clip has its own support for each posed key. Referencing
// the static editor field here would also require an unbound 3D sampler.
vec3 drape(vec3 p){return checkSupport?drapeMoving(p):p;}
#else
float gap(vec3 q){return (textureLod(bodyField,q,0.).r*255.-128.)*.0005;}
vec3 drape(vec3 p){
  if(checkSupport)return drapeMoving(p);
  if(!checkBody||p.y>1.53)return p;
  vec3 h=1./fieldSize;
  for(int pass=0;pass<3;pass++){
    vec3 q=((p-fieldOrigin)/${Ee}+.5)*h;
    if(any(lessThan(q,h))||any(greaterThan(q,1.-h)))break;
    float d=gap(q);
    if(d>=.0059)break;
    vec3 g=vec3(gap(q+vec3(h.x,0,0))-gap(q-vec3(h.x,0,0)),
                gap(q+vec3(0,h.y,0))-gap(q-vec3(0,h.y,0)),
                gap(q+vec3(0,0,h.z))-gap(q-vec3(0,0,h.z)));
    float r=length(g);
    p+=r<1.e-6?vec3(0,.012,0):g/r*min(.025,(.006-d)*min(1.4,.012/r));
  }
  return p;
}
#endif
${jn}
vec3 clearSurface(vec3 p,float station){
  if(station<.5)return p;
  p=drape(p);
  vec3 r=p-skinOrigin;
  float len=length(r);
  if(!checkScalp||len>.2||len<1.e-6||r.y<-.135)return p;
  float clearance=mix(.00055,.0028,smoothstep(0.,4.,station));
  return projectScalp(p,r,len,clearance);
}
vec3 deformed(vec4 point, int lock, out mat3 basis){
  #ifdef GAME_POSE
  vec3 center,widthAxis;
  samplePose(lock,int(point.w),center,basis,widthAxis);
  vec3 p=center+widthAxis*point.x+basis[1]*point.y+basis[2]*point.z;
  #else
  ivec2 texel=ivec2(int(point.w)*3,lock);
  vec4 n=texelFetch(framesMap,texel,0);
  vec4 b=texelFetch(framesMap,texel+ivec2(1,0),0);
  vec4 t=texelFetch(framesMap,texel+ivec2(2,0),0);
  basis=mat3(cross(b.xyz,t.xyz),b.xyz,t.xyz);
  vec3 p=vec3(n.w,b.w,t.w)+n.xyz*point.x+b.xyz*point.y+t.xyz*point.z;
  #endif
  return clearSurface(p,point.w);
}
`,Bt=`
${yn}
uniform vec3 tint,accent,sun;
uniform vec4 finish;
uniform float power,density;
uniform bool showLocks;
vec3 palette(float id){
  return .52+.45*cos(id*2.39996+vec3(0.,2.1,4.2));
}
`,bn=`
${Nn}
uniform sampler2D arcMap;
uniform vec2 rootSpan;
uniform vec3 rootDye;
vec3 pigment(float t,float weight,int id,int j,float bend,float seed){
  // Negative span preserves the original accent ramp. With guide paint,
  // unpack both the length and accent from the existing weight channel.
  if(rootSpan.x<0.)return mix(tint,accent,weight*smoothstep(.14,.44,t));
  vec2 span=rootSpan;
  if(weight<0.){
    float code=-weight-1.;
    span.x=floor(code/4096.)*(.12/4095.);
    weight=mod(code,4096.)/4095.;
  }
  if(span.x==0.)return mix(tint,accent,weight);
  float arc=texelFetch(arcMap,ivec2(j,id),0).r;
  if(bend>0.)arc=mix(arc,texelFetch(arcMap,ivec2(max(0,j-1),id),0).r,.5*bend);
  float grow=hairGrowth(span,arc,float(id),seed);
  return hairPigment(tint,accent,weight,rootDye,grow);
}
`,kn=`
attribute float lockId;
attribute vec4 path;
attribute vec3 strip;
varying vec2 ribbon;
varying vec2 texcoord;
`,Mn=`
varying vec3 illumination;
varying vec4 materialData;
varying float backing,residual;
`,Qt=`
${Vt}
${kn}
${Mn}
${Bt}
${bn}
uniform sampler2D visibilityMap,sheenMap;
#ifdef SECTIONS
uniform sampler2D represented;
#endif
#ifdef GAME_POSE
attribute vec3 bakedTangent;
#else
attribute vec4 prevPath,nextPath;
#endif
attribute vec3 rail;
attribute float dyeWeight;
void main(){
  int id=int(lockId);
  mat3 basis,tmp;
  vec3 p=deformed(path,id,basis);
  #ifndef GAME_POSE
  vec3 p0=deformed(prevPath,id,tmp);
  vec3 p1=deformed(nextPath,id,tmp);
  #endif
  vec4 mv=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*mv;
  vec3 v=isOrthographic?vec3(0,0,1):normalize(-mv.xyz);
  vec3 l=mat3(viewMatrix)*sun;
  mat3 frame=mat3(modelViewMatrix)*basis;
  vec3 width=unitOr(frame*rail,frame[0]);
  vec3 radial=unitOr(mat3(modelViewMatrix)*vec3(p.x,max(.0,p.y-1.61),p.z-.01),frame[1]);
  #ifdef GAME_POSE
  vec3 dir=unitOr(frame*bakedTangent,frame[2]);
  #else
  vec3 dir=unitOr(mat3(modelViewMatrix)*(p1-p0),frame[2]);
  #endif
  vec3 tangent=unitOr(mix(frame[2],dir,.56),frame[2]);
  vec4 vis=texelFetch(visibilityMap,ivec2(int(path.w),id),0);
  float reach=hairDirectionalVisibility(vis,l,frame[0],frame[1]);
  vec4 silk=texelFetch(sheenMap,ivec2(int(path.w),id),0);
  tangent=hairSheenTangent(silk,frame,tangent);
  reach=hairSheenVisibility(silk,reach);
  // Evaluate the broad lobes once at each deformed rail station. The
  // atlas can still tilt a highlight within a lock. The signed slope of
  // the longitudinal lobe is proportional to -h * dh/d(width).
  #ifdef SECTIONS
    // A station on a block boundary sees the average of its two spans.
    // Remove that share from the card to avoid doubling the fringe.
    int q=int(path.w);
    float incoming=texelFetch(represented,ivec2(max(q-1,0)/${he},id),0).r;
    float outgoing=texelFetch(represented,ivec2(min(q,${U-2})/${he},id),0).r;
    float missing=1.-.5*(incoming+outgoing);
    // Even a fully exposed section only supplies the real fine hairs.
    // Preserve the virtual children carried by the atlas on thin locks.
    float shaft=smoothstep(.19,.43,strip.z);
    residual=mix(missing*missing,.48+.52*missing,shaft);
  #else
    residual=1.;
  #endif
  float seed=fract(.61803399*lockId);
  illumination=hairLighting(pigment(strip.z,dyeWeight,id,int(path.w),0.,.5),tangent,radial,v,l,
    finish.y,finish.z,finish.w,strip.z,seed,silk.b,.5,reach);
  vec3 h=.5*(l+v);
  float slope=-dot(h,tangent)*dot(h,width-tangent*dot(tangent,width));
  materialData=vec4(lockId,dot(radial,v),clamp(4.*slope,-1.,1.)*finish.y,seed);
  // The rear part and nape have very few overlapping layers. Preserve
  // their optical mass when replacing the full groom by selected fibers.
  // Bind in rest space so a swing cannot change a lock's coverage.
  backing=smoothstep(.004,.073,-position.z)*(1.-smoothstep(.055,.125,abs(position.x)));
  texcoord=uv;ribbon=strip.xy;
}
`,Zt=`
${Bt}
${Mn}
uniform sampler2D coverageMap,flowMap;
uniform float opticalScale;
varying vec2 texcoord;
varying vec2 ribbon;
float strandRandom(float x){
  float v=fract(x*.1031);
  v*=v+33.33;
  return fract(v*(v+v));
}
float grain(float u){
  float i=floor(u);
  return mix(strandRandom(i),strandRandom(i+1.),smoothstep(.06,.94,fract(u)))-.5;
}
void main(){
  vec4 data=texture2D(coverageMap,texcoord);
  vec4 flow=texture2D(flowMap,texcoord);
  // Break up the low-frequency coverage with fine flow-aligned grain.
  // Attenuate above Nyquist instead of letting it crawl during motion.
  float u=ribbon.x*ribbon.y+materialData.w*99.;
  float footprint=fwidth(u);
  float stripe=grain(u)*(1.-smoothstep(.55,1.3,footprint))+
      .85*grain(.38*u)*(1.-smoothstep(1.35,3.,footprint))+
      .46*grain(.13*u)*(1.-smoothstep(3.,7.,footprint));
  float edge=min(ribbon.x,1.-ribbon.x);
  float weight=smoothstep(0.,.19-.10*backing,edge)*smoothstep(0.,.018,data.g);
  // Suppress the reverse curtain where two layers coincide in projection.
  // Leave loose tips visible through gaps in the foreground.
  float facing=materialData.y;
  weight*=mix(.32+.68*smoothstep(-.52,.08,facing),1.,smoothstep(.58,.91,data.g));
  float opacity=hairCoverage(min(data.r,254./255.),data.g,flow.a,density*opticalScale*residual)*weight;
  // Resolve solid interiors with depth even on single-sample targets.
  // Smoothly approach opacity one at the transition into the core.
  const float opaqueAt=.92;
  #ifdef SOLID
    if(opacity<opaqueAt)discard;
    opacity=1.;
  #else
    if(opacity>=opaqueAt)discard;
    // Additional blended layers stay out of the opaque depth pass.
    float fill=backing*(1.-smoothstep(.68,.99,data.g));
    #ifdef SECTIONS
      float shaft=smoothstep(.19,.39,data.g)*(1.-smoothstep(.68,.89,data.g));
      opacity=1.-pow(1.-opacity,1.+.45*fill+.90*shaft);
    #else
      opacity=1.-pow(1.-opacity,1.+3.4*fill);
    #endif
    if(opacity<.003)discard;
    // Fine grain must never promote isolated texels to depth writers.
    opacity+=opacity*(1.-opacity)*stripe*.71;
    opacity=mix(opacity,1.,smoothstep(.84,opaqueAt,opacity));
  #endif
  float tilt=materialData.z*(flow.r-.5)*flow.b;
  vec3 c=illumination*(1.+.035*(data.b-.5)+.18*(data.a-.5)+.065*(flow.a-.5)+.32*tilt);
  gl_FragColor=vec4(showLocks?palette(materialData.x):c*power*max(.28,1.+.64*stripe),opacity);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,ar=`
${Vt}
${Bt}
${bn}
#ifdef SECTIONS
${Go}
#else
${Po}
#endif
uniform sampler2D visibilityMap,sheenMap;
#ifdef GAME_POSE
uniform highp usampler2D detailPath;
uniform vec3 pathScale;
vec4 fineSample(ivec2 coord){
  uvec4 v=texelFetch(detailPath,coord,0);
  vec2 slope=vec2(float(v.w&255u),float(v.w>>8u));
  vec2 code=floor(slope*(2046./255.)+.5);
  return vec4((vec3(v.xyz)-32768.)*pathScale,code.x+2048.*code.y);
}
#else
uniform sampler2D detailPath;
vec4 fineSample(ivec2 coord){return texelFetch(detailPath,coord,0);}
#endif
uniform float viewportHeight,detailCount;
#ifdef SECTIONS
uniform sampler2D drawList,fiberInfo;
uniform float influence[8];
uniform float curveDetail;
uniform int detailStride;
vec3 decodeTangent(float bits){
  vec2 v=vec2(mod(bits,2048.),floor(bits/2048.))/1023.-1.;
  vec3 t=vec3(v,1.-abs(v.x)-abs(v.y));
  t.xy-=clamp(-t.z,0.,1.)*sign(t.xy);
  return normalize(t);
}
#else
attribute vec2 detail;
attribute float dyeWeight,spanEnd;
#endif
varying vec4 strandColor;
varying vec2 edgeRadius;
void main(){
  #ifdef SECTIONS
    int code=int(texelFetch(drawList,ivec2(gl_InstanceID%512,gl_InstanceID/512),0).r);
    int lane=code>>20;
    int section=(code&1048575)/8;
    int fiber=section/${te};
    int start=(section%${te})*${he};
    int row=gl_VertexID/2;
    // Lane 0 uses the current zoom stride. Lanes 1 and 2 preserve a
    // sharp bend at distance. Lanes 3..6 can bend each span over cloth.
    // Lanes 7..8 interpolate the most curved visible sections up close.
    bool midpoint=false;
    if(lane>=3){
      start+=(lane>=7?lane-7:lane-3)*(2/detailStride);
      midpoint=row%2==1&&start+row/2<${U-1};
      row=(row+1)/2;
    }else if(lane>0)start+=(lane-1)*2;
    else row*=detailStride;
    int j=min(${U-1},start+row);
    vec4 info=texelFetch(fiberInfo,ivec2(fiber%256,fiber/256),0);
    vec2 detail=vec2(info.x,fract(info.y));
    float dyeWeight=info.z;
    int id=int(info.x);
    float radiusScale=info.y>=2.?.15:1.;
    ivec2 base=ivec2((fiber%8)*${U},fiber/8);
  #else
    float radiusScale=1.;
    int id=int(detail.x),row=gl_VertexID/2;
    int split=checkSupport && spanEnd>0.?int(spanEnd):${U};
    int j=min(${U-1},row>split?row-1:row);
    // Four centerlines per row, keeping this within WebGL2 texture limits.
    ivec2 base=ivec2((gl_InstanceID%4)*${U},gl_InstanceID/4);
  #endif
  mat3 basis,tmp;
  float bend=0.;
  #ifdef SECTIONS
    vec4 knot=fineSample(base+ivec2(j,0));
    vec3 p=deformed(vec4(knot.xyz,float(j)),id,basis);
    mat3 frame=mat3(modelViewMatrix)*basis;
    vec3 dir=normalize(frame*decodeTangent(knot.w));
    if(midpoint||(checkSupport&&j==${U-1})){
      vec4 q=fineSample(base+ivec2(j-1,0));
      vec3 p0=deformed(vec4(q.xyz,float(j-1)),id,tmp);
      if(checkSupport&&j==${U-1})p=guardTip(p,p0,info.w);
      if(midpoint){
        if(lane>=7){
          // Cubic Hermite at one half using the two baked tangents.
          // Neither endpoint moves. Clamp the bulge across hard folds.
          vec3 a=tmp*decodeTangent(q.w),b=basis*decodeTangent(knot.w);
          vec3 delta=p-p0;
          float len=length(delta);
          vec3 offset=(a-b)*min(.003,.125*len);
          p=clearSurface(.5*(p0+p)+curveDetail*offset,float(j)-.5);
          vec3 mid=1.5*delta-.25*len*(a+b);
          dir=unitOr(mat3(modelViewMatrix)*mid,dir);
          bend=1.;
        }else{
          vec3 chord=unitOr(mat3(modelViewMatrix)*(p-p0),dir);
          p=drapeSpan(p0,p,bend);
          dir=unitOr(mix(dir,chord,bend),dir);
        }
      }
    }
  #else
    vec3 p=deformed(texelFetch(detailPath,base+ivec2(j,0),0),id,basis);
    vec3 p0=deformed(texelFetch(detailPath,base+ivec2(max(0,j-1),0),0),id,tmp);
    vec3 p1=deformed(texelFetch(detailPath,base+ivec2(min(${U-1},j+1),0),0),id,tmp);
    if(row==split && split<${U}){
      vec3 endpoint=p;
      p=drapeSpan(p0,endpoint,bend);
      p1=mix(p1,endpoint,bend);
    }
    mat3 frame=mat3(modelViewMatrix)*basis;
    vec3 dir=unitOr(mat3(modelViewMatrix)*(p1-p0),frame[2]);
  #endif
  vec4 mv=modelViewMatrix*vec4(p,1.);
  vec3 v=isOrthographic?vec3(0,0,1):normalize(-mv.xyz);
  vec3 l=mat3(viewMatrix)*sun;
  vec3 side=unitOr(cross(dir,v),frame[0]);
  float t=(float(j)-.5*bend)/${U-1}.;
  float px=.5*viewportHeight*projectionMatrix[1][1]/(isOrthographic?1.:max(.001,-mv.z));
  // Only the integer part identifies the lock for motion, dye and light.
  float localWidth=fract(detail.x)*2.56;
  if(localWidth>0.)radiusScale*=localWidth;
  float radius=finish.x*radiusScale*px*hairStrandTaper(t);
  float edge=(gl_VertexID%2==0?-1.:1.)*(radius+.72);
  edgeRadius=vec2(edge,radius);
  mv.xyz+=side*(edge/px);
  gl_Position=projectionMatrix*mv;
  vec4 vis=texelFetch(visibilityMap,ivec2(j,id),0);
  float reach=hairDirectionalVisibility(vis,l,frame[0],frame[1]);
  vec3 normalVS=unitOr(mat3(modelViewMatrix)*vec3(p.x,max(.0,p.y-1.61),p.z-.01),frame[1]);
  vec3 tangent=unitOr(mix(frame[2],dir,.58),dir);
  vec4 silk=texelFetch(sheenMap,ivec2(j,id),0);
  tangent=hairSheenTangent(silk,frame,tangent);
  reach=hairSheenVisibility(silk,reach);
  float seed=mix(fract(float(id)*.61803399),detail.y,.4);
  vec3 c=hairLighting(pigment(t,dyeWeight,id,j,bend,detail.y),tangent,normalVS,v,l,
    finish.y,finish.z,finish.w,t,seed,silk.b,.76,reach);
  float facing=dot(normalVS,v);
  #ifdef SECTIONS
    float fade=influence[code%8];
    float opacity=mix(.28,1.,smoothstep(-.42,.28,facing));
    opacity*=mix(smoothstep(-.08,.2,facing),1.,smoothstep(.15,.42,t));
    opacity=mix(opacity,1.,smoothstep(.53,.84,t));
  #else
    float fade=smoothstep(0.,max(1.,detailCount*.15),detailCount-float(gl_InstanceID));
    float opacity=mix(.18+.82*smoothstep(-.44,.09,facing),1.,smoothstep(.54,.86,t));
  #endif
  float fiberGain=mix(.46,1.77,detail.y);
  strandColor=vec4(showLocks?palette(float(id)):power*c*fiberGain,fade*opacity*hairStrandOpacity(t,seed));
}
`,sr=`
varying vec4 strandColor;
varying vec2 edgeRadius;
void main(){
  float r=edgeRadius.y;
  float coverage=clamp(min(2.*r,r+.72-abs(edgeRadius.x))/1.44,0.,1.);
  gl_FragColor=vec4(strandColor.rgb,coverage*strandColor.a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,cr=`
${Vt}
${kn}
void main(){
  mat3 basis;
  vec3 p=deformed(path,int(lockId),basis);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  texcoord=uv;ribbon=strip.xy;
}
`,lr=`
#include <common>
#include <packing>
${yn}
uniform sampler2D coverageMap;
uniform float density;
varying vec2 texcoord;
varying vec2 ribbon;
void main(){
  vec4 data=texture2D(coverageMap,texcoord);
  float edge=min(ribbon.x,1.-ribbon.x);
  // Threshold in shadow texels, independent of the viewing camera.
  // The existing PCF filter integrates a thin lock into a partial shadow.
  float alpha=hairCoverage(data.r,data.g,.5,density)*smoothstep(0.,.22,edge);
  float mask=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  if(alpha<.23+.66*mask)discard;
  gl_FragColor=packDepthToRGBA(gl_FragCoord.z);
}
`;function De(e,t,o,r=ht,n=Jn){const c=new Ut(e,t,o,r,n);return c.needsUpdate=!0,c}function en(e,t){const o=De(e[t],e.size,e.size);return o.magFilter=o.minFilter=St,e.mips?.length&&(o.mipmaps=[e,...e.mips].map(r=>({data:r[t],width:r.size,height:r.size})),o.minFilter=Qn,o.anisotropy=4),o}function fr(e){const t=e.centers.slice(),o=new Float32Array(t.length/3),r=new Float32Array(o.length*12),n=De(r,3*U,o.length/U,ht,pt);let c=null,i=e;function a(l,s){const{normals:d,binormals:h,tangents:u,centers:m}=i=l,p=s instanceof Uint8Array;let y=0;for(let g=0,S=0,v=0;g<m.length;g+=3,S+=12,v++){const M=s?s[v]*(p?vn/255:1):0;if(v%U===0)y=0;else if(l!==e){const w=e.kinds[v/U|0];if(w!=="curl"&&w!=="braid"){let x=0;for(let b=g;b<g+3;b++)x+=(u[b]-u[b-3])*(d[b]+d[b-3])-(e.tangents[b]-e.tangents[b-3])*(e.normals[b]+e.normals[b-3]);y=Math.max(-.45,Math.min(.45,.96*y+.5*x))}}for(let w=0;w<3;w++)r[S+w]=d[g+w]*(1+M)+u[g+w]*y,r[S+w+4]=h[g+w],r[S+w+8]=u[g+w],r[S+4*w+3]=m[g+w]}n.needsUpdate=!0}a(e);function f(l,s){if(!l){i!==e&&a(e);return}if(l.length!==o.length*4||s&&s.length!==o.length)throw Error("Lock count changed. Rebuild Dynamic.");for(let d=0,h=0;d<o.length;d++,h+=3){for(let u=0;u<3;u++)t[h+u]=e.centers[h+u]+l[4*d+u];o[d]=l[4*d+3]}Fo(e,t),c=zo(e,t,c,o),a(c,s)}return{texture:n,applyMotion:f,get current(){return i}}}function dr(e,t,o,r,n){const{cards:c,rig:i,optics:a}=e,f=i.parent.length;if(!f||!c.cards.length||e.fiberLocks.length!==t.ids.length||i.frames.centers.length!==f*U*3||a.visibility.length!==f*U*4)throw Error("The fitted hairstyle and lock bake disagree.");const l=new Yn;l.name="Hair Studio locks";const s=fr(i.frames),d=or(e),h=e.exposure?Qo(e,t,r,n):nr(e,t,r),u=h.order?.length??t.ids.length,m=h.step??U-1,p=rr(e,t,d,h),y=ir(c,d),g=De(o?.data??new Uint8Array(1),o?.w??1,o?.h??1,ot);g.magFilter=g.minFilter=St,g.wrapS=Kn;const S=new Xn(r?.data??new Uint8Array([255]),...r?Ie:[1,1,1]);S.format=ot,S.magFilter=S.minFilter=St,S.needsUpdate=!0;const v=()=>De(new Uint8Array(Qe),Pt,ct),M={framesMap:s.texture,visibilityMap:De(a.visibility,U,f),arcMap:De(i.frames.arcLengths,U,f,ot,pt),sheenMap:De(a.sheen??Io(f),U,f),supportA:v(),supportB:v(),coverageMap:en(c.atlas,"coverage"),flowMap:en(c.atlas,"flow"),skinRadius:g,bodyField:S,detailPath:h.texture,...h.maps},w={};for(const[C,B]of Object.entries({...M,checkScalp:!!o,checkBody:!!r,checkSupport:!1,supportMix:0,hairCover:new kt,rootDye:new Mt,rootSpan:new dn(-1,0),skinOrigin:new Ae(...ve),fieldOrigin:new Ae(...Oe),fieldSize:new Ae(...Ie),power:1,density:1,opticalScale:1,viewportHeight:1,detailCount:u,detailStride:1,curveDetail:1,influence:h.selection?.influence,showLocks:!1,tint:new Mt,accent:new Mt,sun:new Ae(0,1,0),finish:new kt}))w[C]={value:B};function x(C,B,q,_,R,j){const N=new Ht({name:C,uniforms:w,vertexShader:q,fragmentShader:_,transparent:j,depthWrite:!j,side:Yt,forceSinglePass:!0}),W=new Zn(B,N);return W.name=C,W.frustumCulled=!1,W.renderOrder=R,l.add(W),W}const b=x("Lock coverage",d,Qt,Zt,2,!1);b.material.defines.SOLID=1,b.castShadow=!0,b.customDepthMaterial=new Ht({name:"Lock shadow",uniforms:w,side:Yt,vertexShader:cr,fragmentShader:lr});const k=x("Lock fringe",d,Qt,Zt,3,!0),A=x("Fine hairs",h.geometry,ar,sr,4,!0);if(h.selection)for(const C of[b,k,A])C.material.defines.SECTIONS=1;const z=new fn,F={locks:f,cards:c.cards.length,cardTriangles:d.index.count/3,detailLimit:u,detailCount:0,detailSections:0,triangles:0,frameBytes:s.texture.image.data.byteLength},I=new kt,E=new Ae;b.onBeforeRender=(C,B,q)=>{const _=w.viewportHeight.value=C.getCurrentViewport(I).w;E.fromArray(ve).applyMatrix4(l.matrixWorld).applyMatrix4(q.matrixWorldInverse);const R=.1*_*q.projectionMatrix.elements[5]/(q.isOrthographicCamera?1:Math.max(.01,-E.z));let j;if(h.selection){const W=z.multiplyMatrices(q.matrixWorldInverse,l.matrixWorld).elements,Y=Math.max(0,Math.min(18,Math.ceil((184-R)/4))),J=Y?2:1;w.curveDetail.value=qe.smoothstep(R,184,265),F.detailStride=w.detailStride.value=J,h.geometry.setDrawRange(0,6*m/J),j=h.selection.select(W[2],W[6],W[10],Y,w.checkSupport.value),F.detailCount=h.selection.fiberCount,F.detailSections=h.selection.blockCount,F.contactSections=h.selection.bendCount,w.opticalScale.value=.39}else{const W=2400*(1-qe.smoothstep(w.density.value,0,.32)),Y=Math.min(F.detailLimit,Math.max(W,(R-55)*6+4900*qe.smoothstep(R,200,600)));j=Math.ceil(Y),w.detailCount.value=Y,w.opticalScale.value=.39-.18*Y/F.detailLimit,F.detailCount=j}h.geometry.instanceCount=j;const N=w.opticalScale.value*w.density.value>=.45;d.setDrawRange(0,N?d.index.count:0),F.triangles=(N?2:1)*F.cardTriangles+j*h.geometry.drawRange.count/3,y(l,q,s.current.centers)},b.onAfterRender=()=>d.setDrawRange(0,d.index.count);let L=null,O=!1;function $(C,B,q=0){if(!C){w.checkSupport.value=!1,w.supportMix.value=0,h.geometry.setDrawRange(0,6*m);return}if(C.length!==Qe||B&&B.length!==Qe||!Number.isFinite(q)||q<0||q>1)throw Error("Invalid moving hair support. Rebuild Dynamic.");M.supportA.image.data.set(C),M.supportA.needsUpdate=!0,B&&q>0&&(M.supportB.image.data.set(B),M.supportB.needsUpdate=!0),w.checkSupport.value=!0,w.supportMix.value=B?q:0,!h.selection&&h.hasSpans&&h.geometry.setDrawRange(0,6*(m+1))}function T(C){L=C&&C!==r?C:null;const B=L??r;B&&(Object.assign(S.image,{data:B.data,width:Ie[0],height:Ie[1],depth:Ie[2]}),S.needsUpdate=!0),w.checkBody.value=!!L||!!r&&!O}function V(C,B=!1){wo(w.hairCover.value,C.hairCover),O=B,w.checkBody.value=!!L||!!r&&!B;const q=C.groom,_=C.shade==="clay"||C.shade==="rig";_n(w.sun.value,C).normalize(),w.power.value=2**(C.exposure||0)*(.45+.55*(C.keyPower??100)/100),w.density.value=(q.coverage??100)*.01,w.tint.value.set(_?"#aaa8ae":C.hairColor),w.accent.value.set(_?"#aaa8ae":q.accent??Pn),w.rootDye.value.set(_?"#aaa8ae":q.rootColor??Nt.rootColor),w.rootSpan.value.set(q.strandDetail===!0?(q.rootLength??0)*.001:-1,(q.rootFeather??Nt.rootFeather)*.001);const R=h.selection?21e-7*q.width:21e-7*Math.min(q.width,39)+39e-8*Math.max(q.width-39,0);w.finish.value.set(R,.01*q.gloss,.01*q.roots,.01*q.tips),p(q)}function D(C){w.showLocks.value=C==="Locks"}function P(){l.removeFromParent();for(const C of[b,k,A])C.material.dispose();b.customDepthMaterial.dispose();for(const C of Object.values(M))C.dispose();d.dispose(),h.geometry.dispose(),l.clear()}return{mesh:l,update:V,applyMotion:s.applyMotion,dispose:P,setDebug:D,useSurface:T,useSupport:$,stats:F,get frames(){return s.current}}}function hr(e,t,o){const{out:r,ids:n,inner:c}=o,i=new Uint32Array(n.length),a=e.renderLockId&&new Int32Array(n.length),f=e.wispStart==null?void 0:new Uint8Array(n.length);for(let l=0;l<n.length;l++)i[l]=un(e,n.length,l),a&&(a[l]=e.renderLockId[i[l]]),f&&(f[l]=n[l]>=e.wispStart?1:0);return{out:r,ids:n,keys:i,inner:c,sourceLocks:a,wisps:f,holds:t.holds,zones:t.zones,cut:e.cut}}function ti(e,t,o=yo,r=dr){let n,c,i,a,f,l={phase:"idle"};const s=new Set;function d(g){l=g;for(const{fn:S}of s){if(l!==g)break;S(g)}}function h(){clearTimeout(i),i=null;const g=c;c=null,g?.controller.abort()}function u(g){h(),a?.dispose(),a=f=null,n=g,d({phase:"idle"})}function m({rebuild:g=!1}={}){if(!n)return Promise.reject(Error("Show and fit the hairstyle before preparing locks."));if(c&&(!g||c.rebuild))return c.promise;if(f&&!g)return Promise.resolve(f);h();const{base:S,current:v,fibers:M,scalp:w,contact:x}=n,b=new AbortController,k=performance.now(),{signal:A}=b,z=c={controller:b,rebuild:g},F=(I,E=!1)=>{c===z&&d({phase:"building",progress:I,generating:E})};return z.promise=Promise.resolve().then(async()=>{try{A.throwIfAborted();const I=await o(hr(S,v,M),{signal:A,rebuild:g,onProgress:F});A.throwIfAborted();const E=a,L=f,O=E?.mesh.visible,$=r(I,M,w,x,S.wispStart);A.aborted&&($.dispose(),A.throwIfAborted()),E&&(E.mesh.visible=!1),a=$,f=I;try{e.add(a.mesh),A.throwIfAborted(),t(),A.throwIfAborted()}catch(T){throw a===$?(a=E,f=L,E&&(E.mesh.visible=O),$.dispose()):E?.dispose(),T}return E?.dispose(),d({phase:"ready",cached:I.cached,elapsed:performance.now()-k,stats:a.stats,parents:I.rig.parentCount}),A.throwIfAborted(),I}catch(I){throw A.throwIfAborted(),c===z&&d({phase:"error",message:I.message}),I}finally{c===z&&(c=null)}}),z.promise}function p(){!n||i||c||f||l.phase==="error"||typeof Worker>"u"||(i=setTimeout(()=>{i=null,m().catch(()=>{})},125))}function y(g,S){if(S?.aborted)return;const v={fn:g,remove(){S?.removeEventListener("abort",v.remove),s.delete(v)}};s.add(v),S?.addEventListener("abort",v.remove,{once:!0}),g(l)}return{ensure:m,bind:u,schedule:p,watch:y,get status(){return l},get bake(){return f},get view(){return a},dispose(){for(const g of s)g.remove();u(null)}}}const Ct=1/120,{sqrt:tn,max:pr,min:nn,sin:ft,abs:ur}=Math,mr=[0,0,0];function gr(e,t,o=[],r,n){const{out:c,holds:i}=e,a=c.slice(),f=a.slice(),l=new Float32Array(a.length/3*4),s=new Float32Array(a.length/3),d=new Uint32Array(s.length);let h=0;for(let p=0;p<i.length;p+=4){const y=nn(p+4,i.length);for(let g=2;g<U;g++)for(let S=p;S<y;S++){const v=S*U+g;s[v]=nn(1,pr(0,(g/(U-1)-i[S])*6)),s[v]&&(d[h++]=v)}}const u=[1,2,4].map(p=>{const y=new Float32Array(h),g=new Float32Array(h);for(let S=0;S<h;S++){const v=d[S];if(v%U<p)continue;const M=3*v,w=3*(v-p);y[S]=Math.hypot(c[M]-c[w],c[M+1]-c[w+1],c[M+2]-c[w+2])}return{span:p,len:y,lambda:g}});function m(p,y=0,g=mr,S){const v=t.stiffness*.01,M=t.wind*.01,w=1-t.damping*(S?.0035:.006);for(let x=0;x<h;x++){const b=d[x],k=s[b],A=b*3,z=b%U/(U-1),F=S?.0016+v**2*.017+.006*(1-z):.002+v**2*.056+.002*(1-z);let I=y*(.6+2*z),E=S?0:-5,L=0;if(M&&(I+=M*(13+5*ft(p*4+a[A+1]*9)),L=M*4*ft(p*6+b*.002)),S){const O=a[A]-ve[0],$=a[A+1]-ve[1],T=a[A+2]-ve[2];I+=S.y*T-S.z*$,E+=S.z*O-S.x*T,L+=S.x*$-S.y*O}for(let O=0;O<3;O++){const $=a[A+O],T=O===0?I:O===1?E:L;a[A+O]+=(($-f[A+O])*w+(T+g[O])*Ct*Ct)*k+(c[A+O]-$)*F,f[A+O]=$}}for(const x of u)x.lambda.fill(0);for(let x=0;x<4;x++){for(const{span:b,len:k,lambda:A}of u){const z=b===1?2e-4:(1-v)*.18+.002;for(let F=0;F<h;F++){if(!k[F])continue;const I=d[F],E=I*3,L=E-b*3,O=a[E]-a[L],$=a[E+1]-a[L+1],T=a[E+2]-a[L+2],V=tn(O*O+$*$+T*T)||1e-7,D=(k[F]-V-z*A[F])/(s[I]+s[I-b]+z);A[F]+=D;const P=D/V*s[I],C=D/V*s[I-b];a[E]+=O*P,a[E+1]+=$*P,a[E+2]+=T*P,a[L]-=O*C,a[L+1]-=$*C,a[L+2]-=T*C}}for(let b=0;b<h;b++){const k=d[b]*3;if(n&&a[k+1]<1.53){const A=a[k],z=a[k+1],F=a[k+2];if(n.project(a,k,.008)){f[k]+=a[k]-A,f[k+1]+=a[k+1]-z,f[k+2]+=a[k+2]-F;for(let I=0;I<3;I++)f[k+I]+=.16*(a[k+I]-f[k+I])}}for(let A=0;A<o.length;A++){const z=o[A],F=a[k+1]-z[1];if(ur(F)>z[4])continue;const I=a[k]-z[0],E=a[k+2]-z[2],L=(I/z[3])**2+(F/z[4])**2+(E/z[5])**2;if(L>=1||L<1e-9)continue;const O=1/tn(L)-1;a[k]+=I*O,a[k+1]+=F*O,a[k+2]+=E*O}}}for(let x=0;x<h;x++){const b=d[x];if(r){const k=b*3,A=a[k],z=a[k+1],F=a[k+2];r.project(a,k),f[k]+=a[k]-A,f[k+1]+=a[k+1]-z,f[k+2]+=a[k+2]-F}for(let k=0;k<3;k++)l[b*4+k]=a[3*b+k]-c[3*b+k]}}return{step:m,p:a,delta:l}}const vr=e=>e<1.65?ft(12*e)*ft(Math.PI*e/1.65)*29:0;function ni(e,t,o,r=90,n,c){const i=gr(e,t,o,n,c),a=new Float32Array(r*e.out.length);for(let f=0;f<r;f++){for(let l=0;l<4;l++){const s=(4*f+l)*Ct;i.step(s,vr(s))}a.set(i.p,f*e.out.length)}return a}const{min:et,max:Le,round:de,abs:ke,sqrt:Dt}=Math;function yr(){const e=[],t=[],o=Math.PI*(3-Dt(5));for(let r=0;r<96;r++){const n=o*r,c=(r+.5)/48-1,i=Dt(1-c*c),a=i*Math.sin(n),f=i*Math.cos(n);Math.asin(c)>hn(Math.atan2(a,f),!1)?e.push(.85*a,1.11*c,1.05*f):(f>.5||c<-.75)&&t.push(.85*a,1.25*c,1.05*f)}return[e,t]}const[wr,xr]=yr();function br({positions:e,indices:t},o){const r=o*o;if(!t.length||t.length>6e5||e.length>18e5)return;const n=[1/0,1/0,1/0],c=[-1/0,-1/0,-1/0];for(let v=0;v<e.length;v+=3)for(let M=0;M<3;M++)n[M]=et(n[M],e[v+M]),c[M]=Le(c[M],e[v+M]);const i=c.map((v,M)=>v-n[M]),a=(o-3)/Le(...i);if(!Number.isFinite(a)||et(...i)*a<6)return;const[f,l,s]=i.map(v=>v*a),d=new Float32Array(o**3).fill(1e5),h=[f,l,s].map(v=>.5*(o-1-v)),u=new Float32Array(e.length);for(let v=0;v<u.length;v++)u[v]=(e[v]-n[v%3])*a+h[v%3];let m=3e6;for(let v=0;v<t.length;v+=3){const M=t[v]*3,w=t[v+1]*3,x=t[v+2]*3,b=u[M],k=u[M+1],A=u[M+2],z=u[w]-b,F=u[w+1]-k,I=u[w+2]-A,E=u[x]-b,L=u[x+1]-k,O=u[x+2]-A,$=Le(1,Math.ceil(Le(ke(z),ke(F),ke(I),ke(E),ke(L),ke(O))));if(m-=($+1)*($+2)/2,m<0||!Number.isFinite($))return;for(let T=0;T<=$;T++)for(let V=0;V<=$-T;V++){const D=de(b+(T*z+V*E)/$)+o*de(k+(T*F+V*L)/$)+r*de(A+(T*I+V*O)/$);d[D]=0}}const p=new Int16Array(o),y=new Float32Array(o),g=new Float32Array(o);for(const v of[1,o,r])for(let M=0;M<d.length;M+=o*v)for(let w=M;w<M+v;w++){let x=-1;for(let b=0;b<o;b++){const k=d[w+b*v];if(k>1e4)continue;let A;for(;x>=0;){const z=p[x];if(A=.5*(b+z+(k-y[x])/(b-z)),A>g[x])break;x--}++x,p[x]=b,y[x]=k,g[x]=x?A:-1/0}if(!(x<0))for(let b=0,k=0;b<o;b++){for(;k<x&&g[k+1]<b;)k++;d[w+b*v]=y[k]+(b-p[k])**2}}for(let v=0;v<d.length;v++)d[v]=Dt(d[v]);return{w:f,h:l,l:s,sample:S};function S(v,M,w){const x=de(v+h[0]),b=de(M+h[1]),k=de(w+h[2]);return x<0||x>o-1||b<0||b>o-1||k<0||k>o-1?1/0:d[x+b*o+k*r]}}function on(e,t){const o=br(e,t);if(!o)return;const{w:r,h:n,l:c,sample:i}=o,a=[];for(const d of[0,-90,90,180]){let v=function(F,I,E,L){if(i(F,I,E)<L*.4||n-I>L*2.57||n-I<.89*L||L<g/5||L>g*.68)return;let O=0,$=0,T=0;for(let q=0;q<p.length;q+=3){const _=p[q]*L,R=p[q+1]*L,j=p[q+2]*L,N=i(F+_*1.13,I+R*1.13,E+j*1.13)/L,W=i(F+_*.62,I+R*.62,E+j*.62)/L;O+=Le(0,1-N/.32),N<.18&&T++,$+=Le(0,1-W/.3)}let V=0;for(let q=0;q<y.length;q+=3){const _=y[q]*L,R=y[q+1]*L,j=y[q+2]*L;V+=Le(0,1-et(i(F+_,I+R,E+j),i(F+_*.67,I+R*.67,E+j*.67))/.27)}const D=V*3/y.length;let P=0;for(const q of[-.4,-.2,0,.2,.4])for(const _ of[-.05,-.3,-.55,-.8,-1.05]){const R=F+L*q*h,j=E+L*q*u,N=I+L*_;let W=L;for(let Y=.8;Y<2.8;Y+=.13)W=et(W,i(R-u*L*Y,N,j+h*L*Y));P+=Le(0,1-W/(L*.18))}const C=P/25,B=(O-$)*3/p.length-.42*D-.78*C-.1*ke(F/r-.5)-.1*ke(E/c-.5);B>S.score&&(S={score:B,x:F,y:I,z:E,r:L,blocked:D,hits:T*3/p.length})};const h=de(Math.cos(d*Math.PI/180)),u=de(Math.sin(d*Math.PI/180)),m=F=>F.map((I,E)=>E%3===1?I:E%3===0?h*I-u*F[E+2]:h*I+u*F[E-2]),p=m(wr),y=m(xr),g=u?c:r;let S={score:-1/0};for(let F=g/4.8;F<g*.65;F*=1.18)for(let I=1.12;I<2.4;I+=.25)for(let E=0;E<5;E++)for(let L=0;L<5;L++)v(r*(.28+.11*E),n-I*F,c*(.28+.11*L),F);if(!Number.isFinite(S.score))continue;for(const F of[.09,.06,.03]){const{x:I,y:E,z:L,r:O}=S;for(let $=-1;$<=1;$++)for(let T=-1;T<=1;T++)for(let V=-1;V<=1;V++)for(let D=-1;D<=1;D++)v(I+$*O*F,E+T*O*F,L+V*O*F,O*(1+D*F))}const{x:M,y:w,z:x,r:b}=S,k=(r*.5-M)*100/b,A=(c*.5-x)*100/b,z={scale:de(100*g/(2.2*b)),x:de(h*k+u*A),y:de((n-w)*100/b-127),z:de(10-u*k+h*A),yaw:d};a.push({...S,fit:z})}a.sort((d,h)=>h.score-d.score);const[f,l]=a;if(!l||f.score<.6||f.score-l.score<.15||f.hits<.8||f.blocked>.15)return;const{fit:s}=f;if(!(s.scale>220||s.scale<40||Math.hypot(s.x/85,s.y/111,(s.z-10)/105)>1))return s}function kr(e){const t=on(e,68);if(!t)return;const o=on(e,53);if(!(!o||t.yaw!==o.yaw||ke(t.scale-o.scale)>.15*et(t.scale,o.scale))&&!(Math.hypot(t.x-o.x,t.y-o.y,t.z-o.z)>25))return t}const{hypot:ne,atan2:dt,cos:Pe,sin:me,max:Se,min:Me,abs:$t,sqrt:Mr,floor:ae,PI:Ot}=Math,se=48,H=320,Q=H/2,Z=()=>new Float32Array(H*H),rn=[1,-1,H,-H];function we(e,t,o){const r=ae(t)+ae(o)*H,n=t-ae(t),c=o-ae(o);return ee(ee(e[r],e[r+1],n),ee(e[r+H],e[r+H+1],n),c)}function ge(e,t){const o=Z();for(let r=0;r<t;r++){for(let n=H+1;n<e.length-H-1;n++)o[n]=.25*(e[n-1]+2*e[n]+e[n+1]);for(let n=H+1;n<e.length-H-1;n++)e[n]=.25*(o[n-H]+2*o[n]+o[n+H])}return e}function Ar(e,t,o){const r=e.attributes.position.array,n=e.index.array,{width:c,height:i,gray:a,uv:f}=t;if(n.length>6e5)return;const l=new Float32Array(r.length);for(let A=0;A<r.length;A+=3){const z=r[A],F=r[A+1]-ve[1],I=r[A+2]-ve[2],E=ne(z,I),L=se*dt(E,F)/Se(1e-10,E);if(l[A]=Q+L*z,l[A+1]=Q+L*I,l[A+2]=ne(z,F,I)*1e3,F<-.118||ne(L*z,L*I)>Q-5||l[A+2]>180||l[A+2]<40)return}const s=Z(),d=Z(),h=Z(),u=Z(),m=Z(),p=Z();let y=0,g=0;for(let A=0;A<n.length;A+=3){const z=n[A]*3,F=n[A+1]*3,I=n[A+2]*3,E=l[z],L=l[z+1],O=l[F]-E,$=l[F+1]-L,T=l[I]-E,V=l[I+1]-L,D=O*V-T*$;if($t(D)<1e-6)continue;const P=Math.ceil(E+Me(0,O,T)),C=E+Se(0,O,T),B=Math.ceil(L+Me(0,$,V)),q=L+Se(0,$,V);if(y+=(ae(C)-P+1)*(ae(q)-B+1),y>6e6)return;for(let _=B;_<=q;_++)for(let R=P;R<=C;R++){const j=((R-E)*V-(_-L)*T)/D,N=((_-L)*O-(R-E)*$)/D,W=1-j-N;if(Me(W,j,N)<-1e-5)continue;const Y=l[z+2]*W+l[F+2]*j+l[I+2]*N,J=R+_*H;if(d[J]&&$t(d[J]-Y)>15&&g++,Y<=d[J])continue;const pe=oe=>(f[oe]*W+f[oe+2]*j+f[oe+4]*N)/65535,Ue=Me(c-1,Se(0,ae(pe(A*2)*c))),Ce=Me(i-1,Se(0,ae((1-pe(A*2+1))*i)));s[J]=t.coverage[A/3]/255,d[J]=Y,h[J]=a[Ce*c+Ue]}}const S=Z(),v=[];let M=0,w=0,x=0,b=0;for(let A=H+1;A<d.length-H-1;A++){const z=A%H-Q,F=ae(A/H)-Q,I=dt(z,F),E=Ot/2-ne(z,F)/se;if(u[A]=o(I,E),p[A]=(E-hn(I,!1))*se,!d[A]||(p[A]<-3&&(M+=s[A]),p[A]<0||u[A]<45))continue;const[L,O,$,T,V,D]=Wn[z<0?0:1],P=u[A]*.001,C=ne((me(I)*Pe(E)*P-L)/T,(me(E)*P+ve[1]-O)/V,(Pe(I)*Pe(E)*P+ve[2]-$)/D);p[A]=Me(p[A],(C-1.36)*12),!(p[A]<0)&&(v.push(A),m[A]=1,S[A]=d[A]-u[A],S[A]<-6&&w++,S[A]>45&&x++,s[A]>.1&&s[A]<.8&&b++)}const k=v.length;if(!(k<se*se||M>.06*k||g>.06*k||w>.1*k||x>.05*k||b<.025*k))return{coverage:s,mask:m,lift:S,tone:h,skin:u,edge:p,cells:v}}function Sr({lift:e,mask:t,tone:o,coverage:r,cells:n}){const c=Z(),i=Z(),a=Z(),f=ge(t.slice(),18),l=ge(e.slice(),8),s=ge(r.slice(),5);for(const v of n)if(!rn.some(M=>!t[v+M]))for(const M of[o,e]){const w=M[v+1]-M[v-1],x=M[v+H]-M[v-H],b=w*w+x*x,k=1/(b+(M===o?100:9));c[v]+=(x*x-w*w)*k,i[v]-=2*w*x*k,a[v]+=b*k}ge(c,8),ge(i,8),ge(a,8);const d=Z(),h=Z();let u=0,m=0,p=0;for(const v of n){const M=.5*dt(i[v],c[v]),w=Pe(M),x=me(M),b=ne(c[v],i[v])/(a[v]+.06),k=f[v+1]-f[v-1],A=f[v+H]-f[v-H],F=X(4,14,l[v])*s[v]*b*(k*w+A*x);u+=F*w,m+=F*x,p+=$t(F),d[v]=w,h[v]=x}const y=ne(u,m);if(p<1||y<.28*p)return;u/=y,m/=y;const g=Z(),S=Z();for(const v of n){const M=v%H-Q,w=ae(v/H)-Q,x=X(0,se*1.8,ne(M,w))*(1-X(3,16,l[v])),b=u+M*x/se,k=m+w*x/se,A=b*d[v]+k*h[v]<0?-1:1,z=X(.05,.48,ne(c[v],i[v])/(a[v]+.06));g[v]=ee(b,d[v]*A,z),S[v]=ee(k,h[v]*A,z)}for(let v=0;v<12;v++)for(const M of n){let w=.25*g[M],x=.25*S[M];for(const z of rn)w+=g[M+z],x+=S[M+z];const b=w*d[M]+x*h[M],k=ne(c[M],i[M])/(a[M]+.06);w=ee(w,d[M]*b,k),x=ee(x,h[M]*b,k);const A=ne(w,x)||1;g[M]=w/A,S[M]=x/A}for(const v of n){const M=f[v+1]-f[v-1],w=f[v+H]-f[v-H],x=ne(M,w)||1,b=X(2,13,l[v]),k=v%H-Q,A=ae(v/H)-Q,z=(1-X(.6,.97,s[v]))*.76,F=ee(ee(g[v],u,.26*b),k/se,z),I=ee(ee(S[v],m,.26*b),A/se,z),E=X(.015,.13,x)*X(4,12,l[v])*X(.3,.69,s[v]);g[v]=ee(F,M/x,E*.82),S[v]=ee(I,w/x,E*.82)}return ge(g,11),ge(S,11),{u:g,v:S,height:l,support:s,extent:f}}function zr(e,t,o,r=2e4){if(!t?.coverage||!o||r<2)return;const n=Ar(e,t,o);if(!n)return;const{cells:c,mask:i,skin:a,edge:f}=n,l=Sr(n);if(!l)return;const{u:s,v:d,height:h,support:u,extent:m}=l,p=ge(n.coverage.slice(),200);for(const z of c){const F=X(10,19,h[z]);p[z]=ee(X(.46,.99,p[z])**5,1,F)}const y=new Float32Array(r*G),g=ro(317),S=new Uint8Array(r*U),v=new Float64Array(c.length);let M=0;for(let z=0;z<c.length;z++){const F=c[z],I=F%H-Q,E=ae(F/H)-Q,L=ne(I,E)/se,O=L?me(L)/L:1,$=X(2,12,h[F])*(1-X(.45,.96,m[F])),V=X(.6,4,f[F])*O*X(.31,.86,u[F])*(1+7*$);M+=V,v[z]=M}if(!M)return;const w=Z(),x=Z(),b=Z(),k=new Float32Array(r*U*2),A=Vn(r);for(let z=0;z<r;z++){if(z===A){ge(w,4);let j=0,N=0;for(const W of c){const Y=ne(W%H-Q,ae(W/H)-Q)/se,J=Y?me(Y)/Y:1;x[W]=J*X(.32,.87,u[W])*X(.25,2,f[W]),N+=x[W],j+=w[W]}if(!N||!j)return;M=0;for(let W=0;W<c.length;W++){const Y=c[W];M+=Se(0,1.05*x[Y]*j/N-w[Y]),v[W]=M}}if(!(M>0))return;let F=0,I=c.length-1;const E=M*g();for(;F<I;){const j=F+I>>1;E<v[j]?I=j:F=j+1}const L=c[F],O=z*G;let $=L%H+(g()-.5)*.98,T=ae(L/H)+(g()-.5)*.98;const V=X(.4,.98,u[L]),D=(6+V*(16+Me(26,Se(0,h[L])*1.6)))*(.62+.66*g()),P=z<A?.45+.64*Mr(g()):.14+.26*g(),C=g()*2*Ot,B=(g()-.5)*(z<A?.18:1.2),q=D/(U-1);let _=s[L],R=d[L];for(let j=0;j<U;j++){const N=j/(U-1),W=O+j*3;if(j){_=ee(_,we(s,$,T),.45),R=ee(R,we(d,$,T),.45);const ue=q/Se(.5,ne(_,R)),ce=$+ue*(_+B*R),ze=T+ue*(R-B*_),Fe=X(.15,.86,we(i,ce,ze))*X(1,6,we(f,ce,ze))*X(.48,.93,we(u,ce,ze));$+=(ce-$)*Fe,T+=(ze-T)*Fe}const Y=ne($-Q,T-Q)/se,J=dt($-Q,T-Q);k[2*(z*U+j)]=$,k[2*(z*U+j)+1]=T,b[Math.round($)+Math.round(T)*H]+=1;const pe=we(p,$,T);j&&(w[Math.round($)+Math.round(T)*H]+=q*V);const Ue=Se(1.5,we(h,$,T)+.52*me(C+4*N))*(.05+1.05*pe),Ce=P*Ue*me(Me(1,N/.31)*Ot*.5)*(1-.22*N*N),oe=(we(a,$,T)+Ce)*.001;y[W]=oe*me(Y)*me(J),y[W+1]=ve[1]+oe*Pe(Y),y[W+2]=ve[2]+oe*me(Y)*Pe(J)}}ge(b,6);for(let z=0;z<S.length;z++){const F=k[z*2],I=k[z*2+1],E=we(p,F,I),L=ne(F-Q,I-Q)/se,O=r*U/c.length*(L?me(L)/L:1),$=Me(1,.42*O/(we(b,F,I)+.1));S[z]=Math.round(255*E*ee($,1,X(.65,.96,E)))}return{fibers:y,widths:S}}function Fr(e,t,o,r){const n="/hair-solver/",c={id:1,mesh:e,params:t},i=window.crossOriginIsolated,a=crypto.randomUUID(),f=i?new Worker(n+"solver-worker.js",{type:"module"}):new BroadcastChannel("humanoit.mesh."+a);let l,s;return new Promise((d,h)=>{const u=p=>h(Error(p));s=()=>u("Solve cancelled"),r.addEventListener("abort",s),window.addEventListener("pagehide",s);function m(){if(clearTimeout(l),l=setTimeout(()=>u("Hair solve timed out. Try a simpler mesh."),18e4),i){const p=[e.positions.buffer,e.indices.buffer];e.triangleUv&&p.push(e.triangleUv.buffer,e.baseColorTex.rgba8.buffer),f.postMessage(c,p)}else f.postMessage(c)}f.onmessage=({data:p})=>{p.type==="ready"&&!i&&m(),p.type==="progress"&&o(p.percent),p.type==="done"&&d(p.groom),p.type==="error"&&u(p.error)},f.onmessageerror=()=>u("Could not transfer the hair mesh."),i?(f.onerror=p=>u(p.message||"Hair worker failed."),m()):(l=setTimeout(()=>u("Hair window did not start. Close other editor tabs and reload."),12e3),window.open(n+"solve.html#"+a,"_blank","popup,width=390,height=215")||u("Allow pop-ups for this editor and approve the shape again."))}).finally(()=>{clearTimeout(l),r.removeEventListener("abort",s),window.removeEventListener("pagehide",s),i?f.terminate():(f.postMessage({type:"stop"}),f.close())})}async function oi(e){if(e.size>96e6)throw Error("Use a wig under 96 MB.");let t;if(/\.obj$/i.test(e.name)){const{OBJLoader:u}=await sn(async()=>{const{OBJLoader:m}=await import("./OBJLoader-CAJ1NZ_k.js");return{OBJLoader:m}},__vite__mapDeps([0,1,2]));t=new u().parse(await e.text())}else t=await no(e);t.updateMatrixWorld(!0);let o=0,r=0,n;if(t.traverse(u=>{if(!u.isMesh)return;const m=u.material?.map;n=m&&u.geometry.attributes[m.channel?"uv"+m.channel:"uv"]&&(!o||m===n)?m:null,o+=u.geometry.attributes.position.count,r+=u.geometry.index?.count??u.geometry.attributes.position.count}),!o||r%3||r>6e6||o>6e6)throw Error("Choose a triangulated hair-only mesh under 2M triangles.");const c=new Float32Array(o*3),i=new Uint32Array(r),a=new Ae,f=new dn,l=n?.image?.width&&n.image.height&&r<=6e5?new Float32Array(r*2):null;l&&n.matrixAutoUpdate&&n.updateMatrix();let s=0,d=0;t.traverse(u=>{if(!u.isMesh)return;const m=u.geometry.attributes.position,p=u.geometry.index,y=l&&u.geometry.attributes[n.channel?"uv"+n.channel:"uv"];for(let g=0;g<(p?.count??m.count);g++){const S=p?p.getX(g):g;l&&(f.fromBufferAttribute(y,S).applyMatrix3(n.matrix),l[2*d]=f.x,l[2*d+1]=n.flipY?f.y:1-f.y),i[d++]=s+S}for(let g=0;g<m.count;g++)a.fromBufferAttribute(m,g).applyMatrix4(u.matrixWorld).toArray(c,3*s++);u.geometry.dispose();for(const g of[u.material].flat()){for(const S of Object.values(g))S?.isTexture&&S.dispose();g.dispose()}});const h=l?oo(n.image,l):void 0;return{positions:c,indices:i,flowMap:h,fit:kr({positions:c,indices:i})}}const An=1212238129,Sn=1212238130,zn=1212238131,Ke=1212238132,Fn=1212238133,$e=2e4;function In(e){const t=[["src",Float32Array,be*G],["fibers",Float32Array,$e*G],["follicleIds",Uint32Array,$e]];return e&&t.push(["guideLockId",Int32Array,be],["renderLockId",Int32Array,$e]),t.push(["links",Uint16Array,$e]),t}const Ln=e=>e.reduce((t,[,o,r])=>t+o.BYTES_PER_ELEMENT*r,20);function En({src:e,fibers:t,links:o}){if(o.some(r=>r>=be))throw Error("Invalid hair guide reference.");for(const r of[e,t])for(let n=0;n<r.length;n++)if(!(Math.abs(r[n])<=5))throw Error("Invalid curve coordinates.")}function Ir(e){if(e.positions!==void 0||e.indices!==void 0||e.flowMap!==void 0||e.widths!==void 0)throw Error("A strand-only asset cannot contain a wig mesh, flow map or width samples.");const t=an(e,be,$e),o=In(t);for(const[c,i,a]of o)if(!(e[c]instanceof i)||e[c].length!==a)throw Error("Invalid strand-only hair "+c+".");En(e);const r=new ArrayBuffer(Ln(o));new Uint32Array(r,0,5).set([Fn,U,be,$e,Number(t)]);let n=20;for(const[c,i,a]of o)new i(r,n,a).set(e[c]),n+=a*i.BYTES_PER_ELEMENT;return r}function Lr(e){const[,t,o,r,n]=new Uint32Array(e,0,5),c=In(n);if(t!==U||o!==be||r!==$e||n>1||e.byteLength!==Ln(c))throw Error("Invalid strand-only hair file.");const i={strandOnly:!0};let a=20;for(const[f,l,s]of c)i[f]=new l(e,a,s),a+=i[f].byteLength;return En(i),i}function ri(e,t){if(e.cut==="custom"!=!!t||!!e.strandOnly!=!!t?.strandOnly||e.strandOnly&&e.pending)throw Error("The hairstyle and its source asset do not match.");if(t&&!e.pending&&!t.src)throw Error("The hairstyle has no solved strands.");if(t?.src&&t.src.length<be*G){const o=t.src.length/G,r=([n])=>n>=o;if(e.lockGroups?.some(n=>n.guides.some(c=>c>=o))||e.guideWidths?.some((n,c)=>c>=o&&n!==100)||e.edits?.some(n=>n.op==="Shape"&&n.hits.some(r)||n.op==="Refine"&&n.locks.some(r)))throw Error("The hairstyle references a missing hair guide.")}}function Cn(e,t,o,r,n){return 20+(e+t+o+r*G+(n?o/G+r:0))*4+r*2}function ii(e){if(e.strandOnly===!0)return Ir(e);if(e.strandOnly||e.follicleIds!==void 0)throw Error("Invalid strand-only hair asset.");const t=e.src?.length||0,o=e.links?.length||0,r=an(e,t/G,o);if(t%G||t>be*G||o>2e4||!!o!=!!t||(e.fibers?.length??0)!==o*G)throw Error("Invalid hair curve counts.");const n=e.flowMap;if(n&&!eo(n,e.indices.length))throw Error("Invalid hair flow map.");if(e.widths!==void 0&&(!n?.coverage||!o||!(e.widths instanceof Uint8Array)||e.widths.length!==o*U))throw Error("Invalid hair width samples.");const c=n?12+n.uv.byteLength+n.gray.byteLength+(n.coverage?.length??0)+(e.widths?.length??0):0,i=new ArrayBuffer(Cn(e.positions.length,e.indices.length,t,o,r)+c);new Uint32Array(i,0,5).set([n?.coverage?Ke:n?zn:r?Sn:An,e.positions.length,e.indices.length,t,o]);let a=20;n&&(new Uint32Array(i,a,3).set([n.width,n.height,Number(r)+(e.widths?2:0)]),a+=12);for(const f of[e.positions,e.indices,e.src,e.fibers,e.guideLockId,e.renderLockId,e.links,n?.uv,n?.gray,n?.coverage,e.widths])f&&(new f.constructor(i,a,f.length).set(f),a+=f.byteLength);return i}function ai(e){const t=e instanceof ArrayBuffer?e:e.buffer.slice(e.byteOffset,e.byteOffset+e.byteLength);if(t.byteLength<20)throw Error("Invalid wig file.");const[o,r,n,c,i]=new Uint32Array(t,0,5);if(o===Fn)return Lr(t);const a=o===zn||o===Ke;if(a&&t.byteLength<32)throw Error("Invalid hair flow map.");const[f,l,s]=a?new Uint32Array(t,20,3):[0,0,0];if(a&&(!f||!l||f>1024||l>1024||s>(o===Ke?3:1)||!i&&s))throw Error("Invalid hair flow map.");const d=o===Sn||!!(s&1),h=a?12+n*4+f*l+(o===Ke?n/3+(s&2?U*i:0):0):0;if(o!==An&&!a&&!d||d&&!c||!r||!n||r%3||n%3||r>18e6||n>6e6||c%G||c>be*G||i>2e4||!!i!=!!c||t.byteLength!==Cn(r,n,c,i,d)+h)throw Error("Invalid wig file.");let u=a?32:20;function m(y,g){const S=new y(t,u,g);return u+=S.byteLength,S}const p={positions:m(Float32Array,r),indices:m(Uint32Array,n)};if(c&&(p.src=m(Float32Array,c),p.fibers=m(Float32Array,i*G),d&&(p.guideLockId=m(Int32Array,c/G),p.renderLockId=m(Int32Array,i)),p.links=m(Uint16Array,i)),a&&(p.flowMap={width:f,height:l,uv:m(Uint16Array,2*n),gray:m(Uint8Array,f*l)}),o===Ke&&(p.flowMap.coverage=m(Uint8Array,n/3)),s&2&&(p.widths=m(Uint8Array,i*U)),p.indices.some(y=>y>=r/3)||p.links?.some(y=>y>=c/G)||[p.positions,p.src,p.fibers].some(y=>y?.some(g=>!Number.isFinite(g))))throw Error("Corrupt hair geometry.");return p}function si(e,t){const o=new ln;o.setAttribute("position",new ie(e.positions.slice(),3)),o.setIndex(new ie(e.indices,1)),o.rotateX(t.pitch*Math.PI/180),o.rotateY(t.yaw*Math.PI/180),o.computeBoundingBox();const r=o.boundingBox,n=r.getCenter(new Ae),c=r.getSize(new Ae);if(c.x<1e-7||c.y<1e-7||c.z<1e-7)throw Error("The wig needs three-dimensional volume.");const i=.22/c.x*t.scale*.01;if(o.translate(-n.x,-r.max.y,-n.z),o.scale(i,i*t.height*.01,i*t.depth*.01),o.translate(t.x*.001,1.737+t.y*.001,t.z*.001),t.hairline||t.drape||t.sweep){const a=o.attributes.position,f=new Ae,l=qe.smoothstep;for(let s=0;s<a.count;s++){f.fromBufferAttribute(a,s);const d=1.61-f.y,h=l(f.z,-.028,.064),u=l(d,.075,.36)*h,m=(t.hairline||0)*Math.PI/180*(1-l(d,-.05,.03))*l(f.z,-.07,.04),p=f.y-1.61;f.y=1.61+p*Math.cos(m)-f.z*Math.sin(m),f.z=p*Math.sin(m)+f.z*Math.cos(m)+(t.drape||0)*.001*u,f.x+=(t.sweep||0)*.001*u,a.setXYZ(s,f.x,f.y,f.z)}o.computeBoundingBox()}return o.computeVertexNormals(),o}const ci={scale:100,height:100,depth:100,x:0,y:0,z:0,pitch:0,yaw:0,parting:0,follow:!0,comb:!1,bangs:!1};function li(e,t){const o=t.widths?{frizz:0,hold:94,gloss:40,clump:0,width:133,coverage:145,renderMode:"strands"}:e.fit.follow?{frizz:2,hold:so(t.fibers),gloss:36,clump:8,width:115,coverage:132}:e.fit.comb?{frizz:3,hold:40,gloss:34,clump:16,width:115}:e.fit.longLocks?{frizz:5,hold:40,gloss:36,clump:25,width:115}:{},{rootOffsets:r,guideWidths:n,lockGroups:c,...i}=e;return{...i,...o,pending:!1,density:t.links.length,edits:[]}}function fi(e,t,o,r,n,c){if(r.aborted)throw Error("Solve cancelled");if(c&&n?.coverage&&t.follow&&!t.parting&&!t.longLocks){const s=zr(e,n,c);if(s)return Promise.resolve({...io(s.fibers),widths:s.widths})}const i=e.attributes.position.array.slice(),a=new Int32Array(e.index.array);for(let s=0;s<i.length;s+=3){const d=i[s+1];i[s+1]=-i[s+2],i[s+2]=d-1.61}const f={positions:i,indices:a,vertexCount:i.length/3,triangleCount:a.length/3,baseColorLinear:[.16,.08,.05]};n&&Object.assign(f,to(n,a.length));const l={frontAxis:4,partingMode:t.parting,seed:317,strandCount:2e4,pointsPerCurve:24,flowPrecision:2,rootRadiusMm:.108,tipRadiusMm:.028,volumeLoft:1,headClearanceMm:1.5,threadMode:"half"};return Fr(f,l,o,r).then(s=>t.follow?ao(s,t):Bn(s,t))}export{Br as A,Wr as B,Rr as C,gr as D,vr as E,Ct as F,ut as G,te as H,Bo as I,he as J,vn as K,Fo as L,zo as M,lr as N,sr as O,Zt as P,qo as Q,cr as R,ar as S,Qt as T,Qr as U,Zo as V,Vo as W,or as X,Xr as Y,er as Z,yn as _,fi as a,li as b,jr as c,ho as d,ii as e,un as f,ci as g,_r as h,Qe as i,ni as j,ai as k,hr as l,Zr as m,Ee as n,Oe as o,Ie as p,Gr as q,oi as r,ei as s,Kr as t,Nr as u,ri as v,xo as w,wo as x,ti as y,si as z};
