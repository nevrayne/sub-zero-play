function treeBoughTexture(A){const l=surface(448,896),t=rng(A),s=Math.PI;l.lineCap="round",l.lineJoin="round";const B=35,N=891,x=448*.5,F=(t()-.5)*448*.085,w=e=>x+F*Math.sin(s*e)*(.58+.42*e),u=e=>N+(B-N)*e,S=e=>Math.pow(Math.sin(s*Math.min(1,.075+.9*e)),.6),j=(e,f,v)=>e+(f-e)*v,G=e=>e<0?0:e>1?1:e;function M(e,f,v,a,I,C,R){l.globalAlpha=R,l.strokeStyle=C,l.lineWidth=I,l.beginPath(),l.moveTo(e,f),l.lineTo(v,a),l.stroke()}function X(e,f,v,a,I,C,R){const Z=G(C+(t()-.5)*.34),tt=R&&t()<R?.35+.65*t():0,i=Math.cos(v),n=Math.sin(v),m=e+i*a,r=f+n*a,d=e+i*a*.14,p=f+n*a*.14,g=G(Z*.52+(t()-.5)*.22);M(e,f,m,r,I*2.05,"rgb("+Math.round(14+24*g)+","+Math.round(23+29*g)+","+Math.round(24+29*g)+")",.94);const U=Math.round(36+52*Z+90*tt),b=Math.round(52+58*Z+84*tt),c=Math.round(51+57*Z+86*tt);M(d,p,m,r,I,"rgb("+U+","+b+","+c+")",.97)}function H(e,f,v,a){const I=1-a;return[I*I*e[0]+2*I*a*f[0]+a*a*v[0],I*I*e[1]+2*I*a*f[1]+a*a*v[1]]}function K(e,f,v,a){const I=2*(1-a)*(f[0]-e[0])+2*a*(v[0]-f[0]),C=2*(1-a)*(f[1]-e[1])+2*a*(v[1]-f[1]);return Math.atan2(C,I)}function nt(e,f,v,a,I,C,R,Z,tt){const i=Math.cos(v),n=Math.sin(v),m=[e,f],r=[e+i*a*.52,f+n*a*.52],d=[r[0]+Math.cos(v+I)*a*.5,r[1]+Math.sin(v+I)*a*.5];let p=m;for(let c=1;c<=6;c++){const y=c/6,z=H(m,r,d,y),D=j(5.2,1.25,y)*C;M(p[0],p[1],z[0],z[1],D,"rgb(40,37,33)",.95),p=z}if(Z>0){const c=Z>1?2+Math.floor(t()*2):1;for(let y=0;y<c;y++){const z=.22+.52*t(),D=H(m,r,d,z),W=K(m,r,d,z),h=t()<.5?-1:1,k=a*(.23+.17*t());nt(D[0],D[1],W+h*(.62+.26*t()),k,-h*(.18+.16*t()),C*.86,R*.93-.04,Z-1,tt)}}const g=Math.max(4,a/21);for(let c=g*.6;c<a*.96;c+=g*(.82+.36*t())){const y=c/a,z=H(m,r,d,y),D=K(m,r,d,y),W=1-.22*y;for(const h of[-1,1]){if(t()<.1)continue;const k=t()<.36?2:1;for(let V=0;V<k;V++){const et=D+h*(.5+.38*t())+(t()-.5)*.16;X(z[0],z[1],et,(16+15*t())*W*C,(1.6+1.4*t())*C,G(R+(y-.5)*.28),tt)}}}const U=d,b=K(m,r,d,1);for(let c=0;c<7;c++)X(U[0],U[1],b+(t()-.5)*1.5,(19+15*t())*C,(2.6+1.5*t())*C,R+.08,tt)}let Q=[w(0),u(0)];for(let e=1;e<=14;e++){const f=e/14,v=[w(f),u(f)],a=j(12.5,2.1,Math.pow(f,.72));M(Q[0],Q[1],v[0],v[1],a,"rgb(41,35,31)",.97),M(Q[0]-a*.2,Q[1],v[0]-a*.16,v[1],Math.max(1,a*.25),"rgb(89,79,67)",.35),Q=v}const at=29+Math.floor(t()*5),st=.09+.11*t();for(let e=0;e<at;e++){const f=Math.min(.975,Math.max(.025,(e+.55+(t()-.5)*.32)/at)),v=e%2?1:-1;if(t()<.05)continue;const a=Math.min(448*.46*S(f),u(f)-25),I=a*(.58+.46*t()),C=-s/2+v*(.9-.3*f+(t()-.5)*.15);nt(w(f),u(f),C,I,-v*(.15+.17*t()),.9+.22*t(),.39+.32*f+.24*t(),1,st)}for(let e=.03;e<.98;e+=.018+.012*t())for(const f of[-1,1])if(t()<.78){const v=-s/2+f*(.55+.38*t())+F/448*.3,a=w(e),I=u(e);X(a,I,v,17+13*t(),2.6+1.3*t(),.46+.26*t(),st)}for(let e=0;e<12;e++)X(w(.985),u(.985),-s/2+(t()-.5)*1.55,20+15*t(),2.6+1.6*t(),.64+.2*t(),st);l.globalAlpha=1;const $=tex(l);return $.anisotropy=4,$.needsUpdate=!0,$}function treeGeometry(A,P){const o=rng(20912+A*7919),l=P===2,t=P===0,s=[],B=[],N=[],x=[],F=[],w=0,u=1,S=2;function j(i,n,m,r,d,p,g){return s.push(i,n,m),B.push(r,d),N.push(p),x.push(g),N.length-1}function G(i,n,m,r){F.push(i,n,m,n,r,m)}const M=(o()-.5)*.11,X=(o()-.5)*.11,H=i=>sin(Math.PI*i*.82),K=[6,9,14][P],nt=[0,.035,.11,.24,.46,.7,.88,1];for(let i=0;i<nt.length;i++){const n=nt[i],m=.052*(1-n)**.8+.003+.022*Math.exp(-52*n);for(let r=0;r<=K;r++){const d=r*tau/K,p=m*(1+.055*cos(5*d+n*7)+.035*sin(3*d-n*12)),g=j(M*H(n)+p*cos(d),n,X*H(n)+p*sin(d),r/K,n,S,(.56+.34*Math.exp(-n*11))*(i===0?.45:1));r&&i&&G(g-K-1,g-K-2,g,g-1)}}function Q(i,n,m,r,d,p,g,U){const b=t?2:3;for(let c=0;c<=g;c++){const y=c/g,[z,D,W]=i(y),h=r*(1.12-.32*y);for(let k=0;k<b;k++){const V=k*2/(b-1)-1,et=(p*V-d*(t?.35:abs(V)))*(.6+.4*sin(Math.PI*y)),J=j(z+n*h*V,D+et,W+m*h*V,k/(b-1),y,w,U*(.49+.51*y+.12*abs(V)));c&&k&&G(J-b-1,J-b,J-1,J)}}}function at(i,n,m,r,d,p,g,U,b,c,y){const z=y?5:[3,5,12][P],D=y?6:[3,5,8][P];let W=0;for(let h=0;h<=z;h++){const k=h/z,V=r+(d-r)*k,[et,J,ct]=i(V),lt=Math.pow(sin(Math.PI*k),.38),ft=p*lt*(.87+.28*sin(14*k+b)+.19*cos(25*k-b)),dt=g*lt*(.86+.25*cos(15*k+b)+.15*sin(32*k+b)),E=N.length;for(let L=0;L<(h===0||h===z?1:D);L++){const q=L*tau/D,_=sin(q),O=h===0||h===z?0:cos(q),Y=ft*(_*(1+.22*sin(23*k+b+3*q))+.24*cos(b+10*k)),rt=dt*(.16+.81*O+.16*sin(19*k+b+2*q))+Y*U;j(et+Y*n,J+rt,ct+Y*m,O,V,u,c*(.57+.43*V+.09*O))}if(h)for(let L=0;L<D;L++){const q=(L+1)%D;h===1?F.push(W,E+q,E+L):h===z?F.push(W+L,W+q,E):G(W+L,W+q,E+L,E+q)}W=E}}function st(i,n,m,r){for(let p=0;p<=4;p++){const g=p*.21,[U,b,c]=i(g),y=.012*r*(1-.91*g),z=N.length;for(let D=0;D<5;D++){const W=tau*D/5,h=y*sin(W);j(U+h*n,b+y*.23*cos(W),c+h*m,D/5,g,S,.52+.2*g);const k=(D+1)%5;p&&G(z-5+D,z-5+k,z+D,z+k)}}}const $=[0],e=17+Math.floor(4*o()),f=.095+.073*o(),v=.63+.31*o(),a=.052+.044*o(),I=.68+.24*o();let C=o()*tau;for(let i=0;i<e;i++){i&&!t&&i%(l?4:7)===0&&e-i>=3&&$.push(F.length);const n=i/(e-1),m=f+(.978-f)*n,r=(1-.985*n)**I*(.87+.16*sin(Math.PI*min(1,n*2+.1))),d=Math.round(10-4*n+2*o());C+=2.4+(o()-.5)*.8;for(let p=0;p<d;p++){let E=function(_){const O=h*_,Y=k*_*_;return[D+U*O+c*Y,z+ft*_-lt*_*(1.44-.44*_)+dt*_**5,W+b*O+y*Y]};var Z=E;if(o()<.07)continue;const g=C+(p+.6*o())*tau/d,U=cos(g),b=sin(g),c=-b,y=U,z=m+(o()-.5)*(.043-.03*n),D=M*H(z),W=X*H(z),h=r*(.64+.46*o()),k=h*(o()-.5)*.29,V=h*(.23+.085*o()),et=(o()-.5)*.09,J=o()<v+.09*n,ct=J?.7+.5*o():.4,lt=h*a*(1-.75*n)*ct*(.58+.81*o()),ft=h*(.012+.14*n*n+(o()-.5)*.05),dt=h*(.006+.021*o()),L=(.79+.27*o())*(.89+.16*n);if(Q(E,c,y,V,.038*h,et*V,[2,3,5][P],L),l&&h>.22&&st(E,c,y,h),J){const _=.07+.26*o(),O=.79+.18*o(),Y=V*(.37+.29*o()),rt=(.012+.016*o())*Math.pow(h,.72)*ct;at(E,c,y,_,O,Y,rt,et,o()*tau,L,!1)}if(t||h<.14)continue;const q=rng(18348+A*9887+i*301+p*31);for(let _=0;_<8;_++){let mt=function(it){return[rt+ht*ot*it,xt-yt*it*(1.55-.55*it)+wt*it**4,bt+ut*ot*it]};var tt=mt;const O=_%2?1:-1,Y=.17+.079*_+.07*q(),[rt,xt,bt]=E(Y),ot=h*(.23+.19*q())*(1-.35*Y),pt=g+O*(.58+.67*q()),ht=cos(pt),ut=sin(pt),yt=ot*(.046+.142*q()),wt=ot*.075*q(),gt=ot*(.33+.13*q()),vt=L*(.7+.36*q()),Mt=J&&q()<.7,Tt=q()*tau;!l&&_%4<2||(Q(mt,-ut,ht,gt,ot*.048,O*ot*.015,l?2:1,vt),Mt&&l&&at(mt,-ut,ht,.03,.87,gt*.63,.041*ot,0,Tt,vt,!0))}}}for(let i=0;i<6;i++){const n=i*tau/6,m=cos(n),r=sin(n),d=.024+.041*o();Q(p=>[M*H(.95)+m*d*p,.934+.073*p,X*H(.95)+r*d*p],-r,m,.046,.006,0,2,1.1)}const R=new T.BufferGeometry;return R.setAttribute("position",new T.Float32BufferAttribute(s,3)),R.setAttribute("uv",new T.Float32BufferAttribute(B,2)),R.setAttribute("aPart",new T.Float32BufferAttribute(N,1)),R.setAttribute("aShade",new T.Float32BufferAttribute(x,1)),R.setIndex(F),R.computeVertexNormals(),$.push(F.length),$.slice(1).map((i,n)=>{const m=$[n],r=new T.BufferGeometry;for(const[b,c]of Object.entries(R.attributes))r.setAttribute(b,c);r.setIndex(R.index),r.setDrawRange(m,i-m);const d=R.attributes.position.array;let p=1/0,g=-1/0,U=0;for(let b=m;b<i;b++){const c=3*F[b];p=min(p,d[c+1]),g=max(g,d[c+1]),U=max(U,d[c]*d[c]+d[c+2]*d[c+2])}return{band:r,low:p,high:g,radius:sqrt(U)}})}const treeVert=`attribute float aPart,aShade,aFade;
flat varying float fade;
varying vec2 v;
varying vec3 pos,nrm,local;
varying float vPart,vShade;
void main(){
 v=uv;vPart=aPart;vShade=aShade;fade=aFade;
 vec3 sx=instanceMatrix[0].xyz,sy=instanceMatrix[1].xyz,sz=instanceMatrix[2].xyz;
 float radius=length(sx),height=length(sy);
 local=position*vec3(radius,height,radius);
 pos=(instanceMatrix*vec4(position,1.)).xyz;
 // Keep a gap under the overhanging canopy for the vehicle.
 if(height>=18.)pos.xz=mix(instanceMatrix[3].xz,pos.xz,.54+.46*smoothstep(1.3,3.8,local.y));
 nrm=normalize((sx*normal.x+sz*normal.z)/(radius*radius)+sy*normal.y/(height*height));
 gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}`,treeFrag=headlightsGLSL+`
uniform vec4 carShadow;
uniform sampler2D map,grain,bankNormal;
uniform vec3 lights[9];uniform float lampPower[9],forestShade,driver;
flat varying float fade;
varying vec2 v;
varying vec3 pos,nrm,local;
varying float vPart,vShade;
float noiseAt(vec2 p){return texture2D(grain,p/512.).r;}
void main(){
 // An orbit can put the lens inside a tree. Cut back only the foreground
 // between the lens and the nearest edge of the car, never the cubemap.
 if(carShadow.w>0. && length(cameraPosition)>3.){
  vec3 ray=cameraPosition-vec3(0.,.8,.2);
  vec3 axis=normalize(ray);
  float limit=dot(abs(axis),vec3(1.,.85,2.3));
  if(dot(pos-vec3(0.,.8,.2),axis)>limit)discard;
 }
 // Complementary screen-door masks keep opaque depth and let TAA smooth
 // the short transition between neighbouring meshes.
 // At the horizon blend into the panorama instead of perforating
 // silhouettes against the bright moon. Values 2..3 encode this fade.
 float horizon=clamp(fade-2.,0.,1.);
 if(fade!=0.&&fade<2.){
  float pixel=fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.005837))));
  if(fade>0. ? pixel<fade : pixel>=-fade)discard;
 }
 // Cut out empty areas of the branch card before sampling snow detail.
 vec4 a;
 if(vPart<.5){
  a=texture2D(map,v);
  if(a.a<.32)discard;
 }
 vec3 N=normalize(nrm);
 vec3 V=normalize(cameraPosition-pos);
 // Anchored to the tree in metres so the snow pattern stays put while driving.
 vec2 p=local.xz+local.y*vec2(.52,-.78);
 vec2 across=local.xy+local.z*vec2(-.61,.7);
 float patches=.53*noiseAt(p*5.)+.28*noiseAt(across*16.)+.19*noiseAt(p*31.);
 float fine=0.;
 vec3 albedo;
 if(vPart<.5){
  if(!gl_FrontFacing)N=-N;
  float frost=smoothstep(.48,.78,patches+.34*a.r+.065*N.y);
  albedo=mix(a.rgb*vec3(.69,.9,.82),vec3(.68,.76,.84),frost*.91);
 }else if(vPart<1.5){
  fine=.55*noiseAt(across*95.)+.45*noiseAt(p*128.);
  float cover=patches+.29*v.x+.18*fine;
  if(cover<.33)discard;
  vec2 bump=mix(texture2D(bankNormal,across*.63).xy,texture2D(bankNormal,p*.63).xy,abs(N.y))*2.-1.;
  N=normalize(N+vec3(bump.x,(patches-.5)*.77,bump.y)*.73);
  float crust=smoothstep(.32,.55,cover);
  albedo=mix(vec3(.18,.26,.29),vec3(.89,.94,1.),crust)*(.81+.22*fine+.18*patches);
 }else{
  vec2 b=v*vec2(88.,43.);
  float ridges=noiseAt(b+noiseAt(b*.22)*2.);
  float cracks=noiseAt(b*2.7);
  float frost=smoothstep(.66,.84,patches+.18*ridges+.14*sin(v.x*6.283));
  albedo=mix(vec3(.245,.184,.146)*(.35+.97*ridges+.47*cracks),vec3(.65,.73,.81),frost);
 }
 // Skylight, blue bounce from the banks and a broad, low-contrast moon rim.
 float sky=.73+.29*N.y;
 float rim=pow(1.-clamp(dot(N,V),0.,1.),3.);
 vec3 moon=normalize(vec3(sin(.2-driver),.23,-cos(.2-driver)));
 float silver=max(0.,dot(N,moon))*(.35+.65*rim)*(1.-.76*snowDensity);
 vec3 light=vec3(.069,.080,.098)*sky*(1.-.39*forestShade)+vec3(.049,.061,.082)*silver;
 vec3 direct=headlampLight(pos)*crestShadow(pos)*(.36+.64*max(0.,dot(N,V)));
 // Diffuse return from the illuminated snow below the lower branches.
 if(signalState.w>.5&&local.y<3.8&&pos.z< -3.&&pos.z> -56.){
  vec3 foot=vec3(pos.x*.86,pos.y-local.y+.16,pos.z+.48);
  vec3 reflected=headlampLight(foot)*crestShadow(foot);
  direct+=reflected*vec3(.132,.149,.17)*max(.08,.52-.48*N.y)/(1.+.27*local.y*local.y);
 }
 direct=sqrt(direct*direct+signals(pos,N,V,0.,1.));
 float glint=0.;
 for(int i=0;i<9;i++){
  // renderRoad packs active fixtures first and zeroes the rest.
  if(lampPower[i]==0.)break;
  vec3 delta=lights[i]+vec3(0.,1.04,0.)-pos;
  float q=dot(delta,delta);
  float power=streetFlux(delta,lampPower[i]);
  if(power>0.){
   vec3 L=delta*inversesqrt(max(.001,q));
   float diffuse=max(0.,.24+.76*dot(N,L));
   light=sqrt(light*light+sodium*power*(.04+.61*diffuse));
   if(vPart>.5&&vPart<1.5)
    glint+=power*pow(max(0.,dot(N,normalize(L+V))),28.)*smoothstep(.59,.93,fine);
  }
 }
 vec3 color=(light*albedo+vec3(.22,.17,.1)*glint)*vShade;
 float distanceToEye=length(pos.xz);
 float haze=smoothstep(4.,91.-25.*snowDensity,distanceToEye);
 vec3 mist=nightFog*(1.+.38*snowDensity+.28*smoothstep(2.,14.,pos.y));
 gl_FragColor=vec4(mix(color,mist,haze)+.74*direct*albedo*vShade,1.-horizon);
}`,treeModels=Array.from({length:8},(A,P)=>{const o=treeBoughTexture(31249+P*7919),l=new T.ShaderMaterial({...horizonBlend,side:T.DoubleSide,uniforms:{...uniforms,map:{value:o}},vertexShader:treeVert,fragmentShader:treeFrag});return[0,1,2].map(t=>{const s=[800,400,160][t];return treeGeometry(P,t).map(({band:B,low:N,high:x,radius:F})=>{const w=new T.InstancedMesh(B,l,s),u=new T.InstancedBufferAttribute(new Float32Array(s),1);return B.setAttribute("aFade",u.setUsage(T.DynamicDrawUsage)),w.instanceMatrix.setUsage(T.DynamicDrawUsage),w.renderOrder=(3-t)*.25,w.frustumCulled=!1,w.count=0,scene.add(w),{mesh:w,low:N,high:x,radius:F}})})}),forest=[],treeFrustum=new T.Frustum,treeProjection=new T.Matrix4;let treeCount=0;function placeTree(A,P,o,l,t,s,B,N){const x=forest[treeCount]??={matrix:new T.Matrix4,bounds:new T.Box3};treeCount++,dummy.position.set(P,o,l),dummy.rotation.set(0,B,0),dummy.scale.set(t,s,t),dummy.updateMatrix(),x.matrix.copy(dummy.matrix);const F=1-smoothSnow((abs(l)-38)/58);let w=0;if(F>0){const S=snowAir.time,j=B-yaw+s*.31,G=.76+.16*sin(1.43*S+j)+.08*sin(2.62*S+j*3);w=F*G*clamp(snowAir.heavyX*.0028,-.036,.036)*min(s,10),x.matrix.elements[4]=w*cos(yaw),x.matrix.elements[6]=-w*sin(yaw)}x.sweep=abs(w);const u=t*1.35+x.sweep;x.bounds.min.set(P-u,o-.1*s,l-u),x.bounds.max.set(P+u,o+1.02*s,l+u),x.models=treeModels[A],x.radius=t,x.height=s,x.horizonFade=N,x.distance=Math.hypot(P,l)/clamp(s*.14,.38,1)}const treeMeshes=treeModels.flat(2).map(A=>A.mesh),treePlanes=new Float64Array(6);function addTreeInstance(A,P,o){const l=A.matrix.elements;for(const{mesh:t,low:s,high:B,radius:N}of A.models[P]){const x=A.radius*N+A.sweep;let F=!0;for(let w=0;w<6;w++){const u=treeFrustum.planes[w],S=u.normal,j=S.y>=0?B:s;if(S.x*l[12]+S.y*(l[13]+A.height*j)+S.z*l[14]+u.constant+x*treePlanes[w]<-.001){F=!1;break}}F&&(t.geometry.attributes.aFade.setX(t.count,o),t.setMatrixAt(t.count++,A.matrix))}}scene.onBeforeRender=(A,P,o)=>{treeProjection.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),treeFrustum.setFromProjectionMatrix(treeProjection),clipSnow(treeProjection);for(let t=0;t<6;t++){const s=treeFrustum.planes[t].normal;treePlanes[t]=Math.hypot(s.x,s.z)}const l=o===camera?[.72,1,1.22][cfg.preset]:.34;for(const t of treeMeshes)t.count=0;for(let t=0;t<treeCount;t++){const s=forest[t];if(!treeFrustum.intersectsBox(s.bounds))continue;const B=s.distance/l,N=B<17?2:B<40?1:0,x=N===2?(B-14)/3:N===1?(B-34)/6:2+s.horizonFade;N>0&&x>0&&addTreeInstance(s,N-1,-x),addTreeInstance(s,N,max(0,x))}for(const t of treeMeshes)if(t.visible=t.count>0,t.visible){const s=t.geometry.attributes.aFade;s.clearUpdateRanges(),s.addUpdateRange(0,t.count),s.needsUpdate=!0,t.instanceMatrix.clearUpdateRanges(),t.instanceMatrix.addUpdateRange(0,t.count*16),t.instanceMatrix.needsUpdate=!0}};const beamShadows=(()=>{const A=new T.PerspectiveCamera(60,2.6,.24,228),P=beamUniforms;A.layers.set(6);const o=[],l=[],t=new Map,s={side:T.DoubleSide,colorWrite:!1},B=new T.MeshDepthMaterial(s),N="void main(){gl_FragColor=vec4(1.);}",x=new T.ShaderMaterial({...s,fragmentShader:N,vertexShader:`
  attribute vec4 snowMark;
  attribute float settled;
  void main(){
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position+vec3(0.,snowMark.x+settled,0.),1.);
  }`});function F(u,S){u.layers.enable(6),l.push({mesh:u,material:S})}F(coarseMesh,x),F(detailMesh,x);for(const u of batches)u.material.depthWrite&&F(u,B);for(const u of treeMeshes){const S=u.material.uniforms.map;t.has(S)||t.set(S,new T.ShaderMaterial({...s,uniforms:{map:S},vertexShader:treeVert,fragmentShader:`
    uniform sampler2D map;
    varying vec2 v;
    varying float vPart;
    void main(){
     if(vPart<.5&&texture2D(map,v).a<.32)discard;
     gl_FragColor=vec4(1.);
    }`})),F(u,t.get(S))}function w(){const u=P.beamMaps.value=cfg.preset;if(!u)return;const S=u===2?1280:800,j=u===2?512:320;P.beamPixel.value.set(1/S,1/j);const G=renderer.getRenderTarget();try{for(const M of l)M.original=M.mesh.material,M.mesh.material=M.material;for(let M=0;M<u;M++){if(!o[M]){const H=o[M]=new T.WebGLRenderTarget(S,j);H.depthTexture=new T.DepthTexture(S,j,T.UnsignedIntType)}const X=o[M];X.setSize(S,j),A.quaternion.copy(bodyRotation),A.position.set(u===1?0:M?.616:-.616,.648,-1.91).applyQuaternion(bodyRotation),A.updateMatrixWorld(),(M?P.beamClipB:P.beamClipA).value.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),renderer.setRenderTarget(X),renderer.clear(),renderer.render(scene,A),(M?P.beamDepthB:P.beamDepthA).value=X.depthTexture}}finally{for(const M of l)M.mesh.material=M.original;renderer.setRenderTarget(G)}}return{draw:w}})();
