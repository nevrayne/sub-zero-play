const snowGrainGLSL=`
 vec2 snowFacet(sampler2D field,vec2 mm,float diameter){
  float base=${particleOptics.paneDiameter.toFixed(7)};
  vec2 uv=mm/(512.*base);
  vec2 a=texture2D(field,uv).gb-.5,b=texture2D(field,.5*uv).gb-.5;
  float t=clamp(diameter/base-1.,0.,1.);
  return mix(a,b,t)*min(1.,diameter/base)*inversesqrt(t*t+(1.-t)*(1.-t));
 }
`;function snowSkin(U,K,m=null,L=!1){const{bed:u,layer:O}=U,{x:E,y:a,z:H,active:X,W:h,n:z,lid:p,step:Z}=u,g=L?new T.MeshBasicMaterial({color:new T.Color(.35,.42,.51),side:T.DoubleSide}):new T.MeshPhongMaterial({color:15332351,specular:4540756,shininess:19,side:T.DoubleSide});g.transparent=!0,g.depthWrite=!1,g.forceSinglePass=!0,g.customProgramCacheKey=()=>L?"snow-reflected":"snow-shell",g.onBeforeCompile=i=>{i.uniforms.crystals={value:noise};const d=`varying vec3 frostPoint,phaseLoad;
`;i.vertexShader=d+`attribute vec3 snowState;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
frostPoint=position;phaseLoad=snowState;`),i.fragmentShader=d+`uniform sampler2D crystals;
`+snowGrainGLSL+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    vec2 uv=frostPoint.xz+frostPoint.y*vec2(.34,-.41);
    // At the steep pillars the actual painted shell carries the film.
    ${L?"":"if(abs(frostPoint.x)>.635&&abs(frostPoint.z)<1.19&&frostPoint.y>.953&&frostPoint.y<1.36)discard;"}
    if(phaseLoad.x<=0.)discard;
    float damp=phaseLoad.z;
    vec2 grad=snowFacet(crystals,uv*1000.,phaseLoad.y);
    vec3 grain=vec3(grad.x,0.,grad.y)*(1.-damp);
    diffuseColor.a*=1.-exp(-phaseLoad.x);
    diffuseColor.rgb*=1.+grain.x;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
    normal=normalize(normal+mat3(viewMatrix)*grain);`).replace("#include <lights_phong_fragment>",`#include <lights_phong_fragment>
    material.specularShininess+=64.*damp;
    material.specularColor*=.45+1.6*damp;`)};const I=[];function W(i){const d=[],b=new Map,n=[],c=new Int32Array(z).fill(-1);function w(e){return c[e]===-1&&(c[e]=n.length,n.push(e)),c[e]}function x(e,t){b.delete(t*z+e)||b.set(e*z+t,[e,t])}function _(e,t,o){if(!a[e]||!a[t]||!a[o]||Math.max(a[e],a[t],a[o])-Math.min(a[e],a[t],a[o])>.125||m&&(u.sidePane(e)||u.sidePane(t)||u.sidePane(o))||m&&(!!p[e]!==i||p[e]!==p[t]||p[e]!==p[o]))return;const f=w(e),S=w(t),M=w(o);d.push(f,S,M),x(f,S),x(S,M),x(M,f)}for(const e of X)_(e,e+h,e+1),_(e,e-h,e-1);const C=n.length,B=new Map;function y(e){return B.has(e)||(B.set(e,n.length),n.push(n[e])),B.get(e)}for(const[e,t]of b.values())d.push(t,e,y(e),t,y(e),y(t));const r=new T.BufferGeometry,s=()=>new T.BufferAttribute(new Float32Array(3*n.length),3).setUsage(T.DynamicDrawUsage),D=s(),A=s(),F=s();r.setAttribute("position",D),r.setAttribute("normal",F),r.setAttribute("snowState",A),r.setIndex(d);const l=new T.Mesh(r,g);l.name=i?"snow_lid":"snow_shell",l.receiveShadow=!0,l.renderOrder=1,i?(m.add(l),l.position.copy(m.position).negate()):K.add(l),L&&(l.scale.setScalar(1e3),l.layers.set(2));for(let e=0;e<n.length;e++){const t=n[e],o=f=>m&&p[f]!==p[t]&&Math.abs(a[f]-a[t])<.08?Z*.5:0;D.setXYZ(e,E(t)+o(t+1)-o(t-1),a[t],H(t)+o(t+h)-o(t-h))}r.computeBoundingSphere(),r.boundingSphere.radius+=.25,I.push({mesh:l,top:C,vertices:n,pos:D,state:A,norm:F,moving:i})}W(!1),m&&W(!0);let $=-1;const v=new Float32Array(z),P={};return()=>{if($===U.revision)return;$=U.revision;const{depth:i,water:d,ice:b}=O;for(let n=0;n<X.length;n++){const c=X[n];v[c]=a[c]+.001*(i[c]+1.09*b[c])}for(const{mesh:n,top:c,vertices:w,pos:x,state:_,norm:C,moving:B}of I){let y=!1;for(let r=0;r<w.length;r++){const s=w[r],D=v[s],A=i[s],F=b[s],l=A+F,e=r>=c;x.setY(r,e?a[s]-.001:l?D:a[s]);const t=1/Math.sqrt(1+u.slopeX[s]**2+u.slopeZ[s]**2);particleOptics.layer(P,O.solid[s],A,d[s],t),_.setXYZ(r,P.tau,P.diameter,P.wet),P.tau>0&&(y=!0);const o=v[s-1],f=v[s+1],S=v[s-h],M=v[s+h],Y=Math.abs(o-f)<.16?(o-f)/(2*Z):-u.slopeX[s],q=Math.abs(S-M)<.16?(S-M)/(2*Z):-u.slopeZ[s],G=1/Math.sqrt(1+Y*Y+q*q);C.setXYZ(r,Y*G,G,q*G)}n.visible=y,x.needsUpdate=_.needsUpdate=C.needsUpdate=!0}}}
