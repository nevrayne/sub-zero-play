function treeBoughTexture(d){const h=surface(448,896),e=rng(d),y=Math.PI;h.lineCap="round",h.lineJoin="round";const a=35,r=891,c=448*.5,m=(e()-.5)*448*.085,w=n=>c+m*Math.sin(y*n)*(.58+.42*n),o=n=>r+(a-r)*n,g=n=>Math.pow(Math.sin(y*Math.min(1,.075+.9*n)),.6),W=(n,l,v)=>n+(l-n)*v,O=n=>n<0?0:n>1?1:n;function S(n,l,v,i,U,E,K){h.globalAlpha=K,h.strokeStyle=E,h.lineWidth=U,h.beginPath(),h.moveTo(n,l),h.lineTo(v,i),h.stroke()}function G(n,l,v,i,U,E,K){const H=O(E+(e()-.5)*.34),q=K&&e()<K?.35+.65*e():0,re=Math.cos(v),ie=Math.sin(v),s=n+re*i,t=l+ie*i,M=n+re*i*.14,x=l+ie*i*.14,z=O(H*.52+(e()-.5)*.22);S(n,l,s,t,U*2.05,"rgb("+Math.round(14+24*z)+","+Math.round(23+29*z)+","+Math.round(24+29*z)+")",.94);const b=Math.round(36+52*H+90*q),P=Math.round(52+58*H+84*q),k=Math.round(51+57*H+86*q);S(M,x,s,t,U,"rgb("+b+","+P+","+k+")",.97)}function Z(n,l,v,i){const U=1-i;return[U*U*n[0]+2*U*i*l[0]+i*i*v[0],U*U*n[1]+2*U*i*l[1]+i*i*v[1]]}function ne(n,l,v,i){const U=2*(1-i)*(l[0]-n[0])+2*i*(v[0]-l[0]),E=2*(1-i)*(l[1]-n[1])+2*i*(v[1]-l[1]);return Math.atan2(E,U)}function $(n,l,v,i,U,E,K,H,q){const re=Math.cos(v),ie=Math.sin(v),s=[n,l],t=[n+re*i*.52,l+ie*i*.52],M=[t[0]+Math.cos(v+U)*i*.5,t[1]+Math.sin(v+U)*i*.5];let x=s;for(let k=1;k<=6;k++){const f=k/6,u=Z(s,t,M,f),F=W(5.2,1.25,f)*E;S(x[0],x[1],u[0],u[1],F,"rgb(40,37,33)",.95),x=u}if(H>0){const k=H>1?2+Math.floor(e()*2):1;for(let f=0;f<k;f++){const u=.22+.52*e(),F=Z(s,t,M,u),N=ne(s,t,M,u),I=e()<.5?-1:1,R=i*(.23+.17*e());$(F[0],F[1],N+I*(.62+.26*e()),R,-I*(.18+.16*e()),E*.86,K*.93-.04,H-1,q)}}const z=Math.max(4,i/21);for(let k=z*.6;k<i*.96;k+=z*(.82+.36*e())){const f=k/i,u=Z(s,t,M,f),F=ne(s,t,M,f),N=1-.22*f;for(const I of[-1,1]){if(e()<.1)continue;const R=e()<.36?2:1;for(let p=0;p<R;p++){const B=F+I*(.5+.38*e())+(e()-.5)*.16;G(u[0],u[1],B,(16+15*e())*N*E,(1.6+1.4*e())*E,O(K+(f-.5)*.28),q)}}}const b=M,P=ne(s,t,M,1);for(let k=0;k<7;k++)G(b[0],b[1],P+(e()-.5)*1.5,(19+15*e())*E,(2.6+1.5*e())*E,K+.08,q)}let X=[w(0),o(0)];for(let n=1;n<=14;n++){const l=n/14,v=[w(l),o(l)],i=W(12.5,2.1,Math.pow(l,.72));S(X[0],X[1],v[0],v[1],i,"rgb(41,35,31)",.97),S(X[0]-i*.2,X[1],v[0]-i*.16,v[1],Math.max(1,i*.25),"rgb(89,79,67)",.35),X=v}const ae=29+Math.floor(e()*5),ee=.09+.11*e();for(let n=0;n<ae;n++){const l=Math.min(.975,Math.max(.025,(n+.55+(e()-.5)*.32)/ae)),v=n%2?1:-1;if(e()<.05)continue;const i=Math.min(448*.46*g(l),o(l)-25),U=i*(.58+.46*e()),E=-y/2+v*(.9-.3*l+(e()-.5)*.15);$(w(l),o(l),E,U,-v*(.15+.17*e()),.9+.22*e(),.39+.32*l+.24*e(),1,ee)}for(let n=.03;n<.98;n+=.018+.012*e())for(const l of[-1,1])if(e()<.78){const v=-y/2+l*(.55+.38*e())+m/448*.3,i=w(n),U=o(n);G(i,U,v,17+13*e(),2.6+1.3*e(),.46+.26*e(),ee)}for(let n=0;n<12;n++)G(w(.985),o(.985),-y/2+(e()-.5)*1.55,20+15*e(),2.6+1.6*e(),.64+.2*e(),ee);h.globalAlpha=1;const se=tex(h);return se.anisotropy=4,se.needsUpdate=!0,se}function treeGeometry(d,A,D=!1,h=!1){const e=rng(20912+d*7919),y=A===2,a=A===0,r=[],c=[],m=[],w=[],o=[],g=0,W=1,O=2;function S(s,t,M,x,z,b,P){return r.push(s,t,M),c.push(x,z),m.push(b),w.push(P),m.length-1}function G(s,t,M,x){o.push(s,t,M,t,x,M)}const Z=(e()-.5)*.11,ne=(e()-.5)*.11,$=s=>sin(Math.PI*s*.82),X=D?4:[6,9,14][A],ae=D?[0,.24,.7,1]:[0,.035,.11,.24,.46,.7,.88,1];for(let s=0;s<ae.length;s++){const t=ae[s],M=.052*(1-t)**.8+.003+.022*Math.exp(-52*t);for(let x=0;x<=X;x++){const z=x*tau/X,b=M*(1+.055*cos(5*z+t*7)+.035*sin(3*z-t*12)),P=S(Z*$(t)+b*cos(z),t,ne*$(t)+b*sin(z),x/X,t,O,(.56+.34*Math.exp(-t*11))*(s===0?.45:1));x&&s&&G(P-X-1,P-X-2,P,P-1)}}function ee(s,t,M,x,z,b,P,k){const f=a?2:3;for(let u=0;u<=P;u++){const F=u/P,[N,I,R]=s(F),p=x*(1.12-.32*F);for(let B=0;B<f;B++){const C=B*2/(f-1)-1,te=(b*C-z*(a?.35:abs(C)))*(.6+.4*sin(Math.PI*F)),Q=S(N+t*p*C,I+te,R+M*p*C,B/(f-1),F,g,k*(.49+.51*F+.12*abs(C)));u&&B&&G(Q-f-1,Q-f,Q-1,Q)}}}function se(s,t,M,x,z,b,P,k,f,u,F){const N=F?5:[3,5,12][A],I=F?6:[3,5,8][A];let R=0;for(let p=0;p<=N;p++){const B=p/N,C=x+(z-x)*B,[te,Q,fe]=s(C),de=Math.pow(sin(Math.PI*B),.38),he=b*de*(.87+.28*sin(14*B+f)+.19*cos(25*B-f)),ue=P*de*(.86+.25*cos(15*B+f)+.15*sin(32*B+f)),V=m.length;for(let _=0;_<(p===0||p===N?1:I);_++){const L=_*tau/I,j=sin(L),Y=p===0||p===N?0:cos(L),J=he*(j*(1+.22*sin(23*B+f+3*L))+.24*cos(f+10*B)),ce=ue*(.16+.81*Y+.16*sin(19*B+f+2*L))+J*k;S(te+J*t,Q+ce,fe+J*M,Y,C,W,u*(.57+.43*C+.09*Y))}if(p)for(let _=0;_<I;_++){const L=(_+1)%I;p===1?o.push(R,V+L,V+_):p===N?o.push(R+_,R+L,V):G(R+_,R+L,V+_,V+L)}R=V}}function n(s,t,M,x){for(let b=0;b<=4;b++){const P=b*.21,[k,f,u]=s(P),F=.012*x*(1-.91*P),N=m.length;for(let I=0;I<5;I++){const R=tau*I/5,p=F*sin(R);S(k+p*t,f+F*.23*cos(R),u+p*M,I/5,P,O,.52+.2*P);const B=(I+1)%5;b&&G(N-5+I,N-5+B,N+I,N+B)}}}const l=[0],v=17+Math.floor(4*e()),i=.095+.073*e(),U=.63+.31*e(),E=.052+.044*e(),K=.68+.24*e();let H=e()*tau;for(let s=0;s<v;s++){s&&!a&&s%(y?4:7)===0&&v-s>=3&&l.push(o.length);const t=s/(v-1),M=i+(.978-i)*t,x=(1-.985*t)**K*(.87+.16*sin(Math.PI*min(1,t*2+.1))),z=Math.round(10-4*t+2*e());H+=2.4+(e()-.5)*.8;for(let b=0;b<z;b++){let V=function(j){const Y=p*j,J=B*j*j;return[I+k*Y+u*J,N+he*j-de*j*(1.44-.44*j)+ue*j**5,R+f*Y+F*J]};var re=V;if(e()<.07)continue;const P=H+(b+.6*e())*tau/z,k=cos(P),f=sin(P),u=-f,F=k,N=M+(e()-.5)*(.043-.03*t),I=Z*$(N),R=ne*$(N),p=x*(.64+.46*e()),B=p*(e()-.5)*.29,C=p*(.23+.085*e()),te=(e()-.5)*.09,Q=e()<U+.09*t,fe=Q?.7+.5*e():.4,de=p*E*(1-.75*t)*fe*(.58+.81*e()),he=p*(.012+.14*t*t+(e()-.5)*.05),ue=p*(.006+.021*e()),_=(.79+.27*e())*(.89+.16*t);if(D?h?s%4===0&&b%2===0&&ee(V,u,F,C*2.15,.038*p,te*C,1,_):s%2===0&&ee(V,u,F,C*1.35,.038*p,te*C,1,_):ee(V,u,F,C,.038*p,te*C,[2,3,5][A],_),y&&p>.22&&n(V,u,F,p),Q){const j=.07+.26*e(),Y=.79+.18*e(),J=C*(.37+.29*e()),ce=(.012+.016*e())*Math.pow(p,.72)*fe,pe=e()*tau;D||se(V,u,F,j,Y,J,ce,te,pe,_,!1)}if(a||p<.14)continue;const L=rng(18348+d*9887+s*301+b*31);for(let j=0;j<8;j++){let ve=function(le){return[ce+me*oe*le,pe-Me*le*(1.55-.55*le)+ze*le**4,we+ge*oe*le]};var ie=ve;const Y=j%2?1:-1,J=.17+.079*j+.07*L(),[ce,pe,we]=V(J),oe=p*(.23+.19*L())*(1-.35*J),xe=P+Y*(.58+.67*L()),me=cos(xe),ge=sin(xe),Me=oe*(.046+.142*L()),ze=oe*.075*L(),be=oe*(.33+.13*L()),ye=_*(.7+.36*L()),Te=Q&&L()<.7,Ae=L()*tau;!y&&j%4<2||(ee(ve,-ge,me,be,oe*.048,Y*oe*.015,y?2:1,ye),Te&&y&&se(ve,-ge,me,.03,.87,be*.63,.041*oe,0,Ae,ye,!0))}}}for(let s=0;s<(h?0:6);s++){const t=s*tau/6,M=cos(t),x=sin(t),z=.024+.041*e();ee(b=>[Z*$(.95)+M*z*b,.934+.073*b,ne*$(.95)+x*z*b],-x,M,.046,.006,0,2,1.1)}const q=new T.BufferGeometry;return q.setAttribute("position",new T.Float32BufferAttribute(r,3)),q.setAttribute("uv",new T.Float32BufferAttribute(c,2)),q.setAttribute("aPart",new T.Float32BufferAttribute(m,1)),q.setAttribute("aShade",new T.Float32BufferAttribute(w,1)),q.setIndex(o),q.computeVertexNormals(),l.push(o.length),l.slice(1).map((s,t)=>{const M=l[t],x=new T.BufferGeometry;for(const[f,u]of Object.entries(q.attributes))x.setAttribute(f,u);x.setIndex(q.index),x.setDrawRange(M,s-M);const z=q.attributes.position.array;let b=1/0,P=-1/0,k=0;for(let f=M;f<s;f++){const u=3*o[f];b=min(b,z[u+1]),P=max(P,z[u+1]),k=max(k,z[u]*z[u]+z[u+2]*z[u+2])}return{band:x,low:b,high:P,radius:sqrt(k)}})}const treeVert=`attribute float aPart,aShade,aFade;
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
uniform vec3 lights[9],moonDirection;uniform float lampPower[9],forestShade,driver;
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
#ifdef SZ_MOBILE
 float closeUp=1.-smoothstep(9.+5.*signalState.w,23.+7.*signalState.w,length(pos));
 float patches=.53*noiseAt(p*5.)+.235;
 if(closeUp>0.)patches+=closeUp*(.28*noiseAt(across*16.)+.19*noiseAt(p*31.)-.235);
#else
 float patches=.53*noiseAt(p*5.)+.28*noiseAt(across*16.)+.19*noiseAt(p*31.);
#endif
 float fine=0.;
 vec3 albedo;
 if(vPart<.5){
  if(!gl_FrontFacing)N=-N;
  float frost=smoothstep(.48,.78,patches+.34*a.r+.065*N.y);
  albedo=mix(a.rgb*vec3(.69,.9,.82),vec3(.68,.76,.84),frost*.91);
 }else if(vPart<1.5){
#ifdef SZ_MOBILE
  fine=closeUp>0.?mix(.5,noiseAt(across*95.),closeUp):.5;
#else
  fine=.55*noiseAt(across*95.)+.45*noiseAt(p*128.);
#endif
  float cover=patches+.29*v.x+.18*fine;
  if(cover<.33)discard;
#ifdef SZ_MOBILE
  vec2 bump=vec2(0.);
  if(closeUp>0.)bump=closeUp*(texture2D(bankNormal,p*.63).xy*2.-1.);
#else
  vec2 bump=mix(texture2D(bankNormal,across*.63).xy,texture2D(bankNormal,p*.63).xy,abs(N.y))*2.-1.;
#endif
  N=normalize(N+vec3(bump.x,(patches-.5)*.77,bump.y)*.73);
  float crust=smoothstep(.32,.55,cover);
  albedo=mix(vec3(.18,.26,.29),vec3(.89,.94,1.),crust)*(.81+.22*fine+.18*patches);
 }else{
  vec2 b=v*vec2(88.,43.);
#ifdef SZ_MOBILE
  float ridges=noiseAt(b+patches*2.);
  float cracks=closeUp>0.?mix(.5,noiseAt(b*2.7),closeUp):.5;
#else
  float ridges=noiseAt(b+noiseAt(b*.22)*2.);
  float cracks=noiseAt(b*2.7);
#endif
  float frost=smoothstep(.66,.84,patches+.18*ridges+.14*sin(v.x*6.283));
  albedo=mix(vec3(.245,.184,.146)*(.35+.97*ridges+.47*cracks),vec3(.65,.73,.81),frost);
 }
 // Skylight, blue bounce from the banks and a broad, low-contrast moon rim.
 float sky=.73+.29*N.y;
 float rim=pow(1.-clamp(dot(N,V),0.,1.),3.);
 vec3 moon=moonDirection;
 float silver=max(0.,dot(N,moon))*(.35+.65*rim)*(1.-.76*snowDensity);
 vec3 light=vec3(.069,.080,.098)*sky*(1.-.39*forestShade)+vec3(.049,.061,.082)*silver;
 vec3 towardLamps=normalize(vec3(0.,.648,-1.91)*signalFrame-pos);
 vec3 direct=headlampLight(pos)*crestShadow(pos)*sqrt(.13+.87*max(0.,dot(N,towardLamps)));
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
  vec3 delta=lights[i]-pos;
  float q=dot(delta,delta);
  float power=streetFlux(delta,lampPower[i],streetAxes[i]);
  if(power>0.){
   vec3 L=delta*inversesqrt(max(.001,q));
   float diffuse=max(0.,.24+.76*dot(N,L));
   light=sqrt(light*light+streetTint(streetAxes[i])*power*(.04+.61*diffuse));
   if(vPart>.5&&vPart<1.5)
    glint+=power*pow(max(0.,dot(N,normalize(L+V))),28.)*smoothstep(.59,.93,fine);
  }
 }
 vec3 color=(light*albedo+vec3(.22,.17,.1)*glint)*vShade;
 float distanceToEye=length(pos.xz);
 float haze=smoothstep(4.,91.-25.*snowDensity,distanceToEye);
 vec3 mist=nightFog*(1.+.38*snowDensity+.28*smoothstep(2.,14.,pos.y));
 gl_FragColor=vec4(mix(color,mist,haze)+.74*direct*albedo*vShade,1.-horizon);
}`,treeModels=Array.from({length:8},(d,A)=>{const D=treeBoughTexture(31249+A*7919),h=new T.ShaderMaterial({...horizonBlend,side:T.DoubleSide,uniforms:{...uniforms,map:{value:D}},vertexShader:treeVert,fragmentShader:treeFrag});return(touchDisplay?[0,1,2,3,4]:[0,1,2]).map(e=>{const y=[800,400,160,800,800][e];return treeGeometry(A,e>=3?0:e,e>=3,e===4).map(({band:a,low:r,high:c,radius:m})=>{const w=new T.InstancedMesh(a,h,y),o=new T.InstancedBufferAttribute(new Float32Array(y),1);return a.setAttribute("aFade",o.setUsage(T.DynamicDrawUsage)),w.instanceMatrix.setUsage(T.DynamicDrawUsage),w.renderOrder=e>=3?1:(3-e)*.25,w.frustumCulled=!1,w.count=0,scene.add(w),{mesh:w,low:r,high:c,radius:m}})})}),forest=[],treeFrustum=new T.Frustum,treeProjection=new T.Matrix4,forestGroups=[],groupTrees=16;let treeCount=0,forestCos=1,forestSin=0;function beginForest(d,A){treeCount=0,forestCos=d,forestSin=A}function placeTree(d,A,D,h,e,y,a,r){const c=forest[treeCount]??={matrix:new T.Matrix4,bounds:new T.Box3},m=forestGroups[Math.floor(treeCount/groupTrees)]??=new T.Box3;treeCount%groupTrees===0&&m.makeEmpty(),treeCount++,c.x=A,c.y=D,c.z=h,c.rot=a,c.ready=!1;const w=1-smoothSnow((Math.hypot(A,h)-38)/58);let o=0,g=0;if(w>0){const O=snowAir.time,S=a-yaw+y*.31,G=.76+.16*sin(1.43*O+S)+.08*sin(2.62*O+S*3),Z=w*G*min(y,10);o=Z*clamp(snowAir.heavyX*.0028,-.036,.036),g=Z*clamp(snowAir.heavyS*.0028,-.036,.036)}c.bend=o,c.bendZ=g,c.sweep=Math.hypot(o,g);const W=e*1.35+c.sweep;c.bounds.min.set(A-W,D-.1*y,h-W),c.bounds.max.set(A+W,D+1.02*y,h+W),m.union(c.bounds),c.models=treeModels[d],c.radius=e,c.height=y,c.horizonFade=r}function prepareTree(d){const{x:A,y:D,z:h,rot:e,bend:y,bendZ:a,radius:r,height:c}=d,m=sin(e*.5),w=cos(e*.5),o=(1-m*(m+m))*r,g=w*(m+m)*r;d.matrix.set(o,y*forestCos-a*forestSin,g,A,0,c,0,D,-g,-y*forestSin-a*forestCos,o,h,0,0,0,1),d.range=Math.hypot(A,h),d.distance=d.range/clamp(c*.14,.38,1),d.ready=!0}const treeMeshes=treeModels.flat(2).map(d=>d.mesh),treePlanes=new Float64Array(6);function addTreeInstance(d,A,D){const h=d.matrix.elements;for(const{mesh:e,low:y,high:a,radius:r}of d.models[A]){const c=d.radius*r+d.sweep;let m=!0;for(let w=0;w<6;w++){const o=treeFrustum.planes[w],g=o.normal,W=g.y>=0?a:y;if(g.x*h[12]+g.y*(h[13]+d.height*W)+g.z*h[14]+o.constant+c*treePlanes[w]<-.001){m=!1;break}}m&&(e.geometry.attributes.aFade.setX(e.count,D),e.setMatrixAt(e.count++,d.matrix))}}scene.onBeforeRender=(d,A,D)=>{treeProjection.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),treeFrustum.setFromProjectionMatrix(treeProjection),clipLandscape(D,treeFrustum),clipSnow(treeProjection);for(let a=0;a<6;a++){const r=treeFrustum.planes[a].normal;treePlanes[a]=Math.hypot(r.x,r.z)}const h=touchDisplay&&cfg.preset<2,e=(cfg.preset===1?112:91)-25*beamUniforms.snowDensity.value,y=D===camera?[.72,1,1.22][cfg.preset]:.34;for(const a of treeMeshes)a.count=0;for(let a=0;a<treeCount;a++){if(a%groupTrees===0&&!treeFrustum.intersectsBox(forestGroups[a/groupTrees])){a+=groupTrees-1;continue}const r=forest[a];if(!treeFrustum.intersectsBox(r.bounds))continue;if(r.ready||prepareTree(r),D.userData.mobileMirror){addTreeInstance(r,4,2+r.horizonFade);continue}if(h){if(r.range>e){const g=min(1,(r.range-e)/12);g<1&&addTreeInstance(r,3,g),addTreeInstance(r,4,g<1?-g:2+r.horizonFade);continue}const o=D===camera?clamp((r.distance-(cfg.preset===1?25:17))/6,0,1):1;o<1&&addTreeInstance(r,0,o),o>0&&addTreeInstance(r,3,o<1?-o:2+r.horizonFade);continue}const c=r.distance/y,m=c<17?2:c<40?1:0,w=m===2?(c-14)/3:m===1?(c-34)/6:2+r.horizonFade;m>0&&w>0&&addTreeInstance(r,m-1,-w),addTreeInstance(r,m,max(0,w))}for(const a of treeMeshes)if(a.visible=a.count>0,a.visible){const r=a.geometry.attributes.aFade;r.clearUpdateRanges(),r.addUpdateRange(0,a.count),r.needsUpdate=!0,a.instanceMatrix.clearUpdateRanges(),a.instanceMatrix.addUpdateRange(0,a.count*16),a.instanceMatrix.needsUpdate=!0}};const beamShadows=(()=>{const d=new T.PerspectiveCamera(60,2.6,.24,228),A=beamUniforms;d.layers.set(6);const D=[],h=[],e=new Map,y={side:T.DoubleSide,colorWrite:!1},a=new T.MeshDepthMaterial(y),r="void main(){gl_FragColor=vec4(1.);}",c=new T.ShaderMaterial({...y,fragmentShader:r,uniforms:{sections:uniforms.sections},vertexShader:sectionGLSL+`
  attribute vec4 snowMark;
  attribute float settled;
  void main(){
   gl_Position=projectionMatrix*modelViewMatrix*vec4(bendRoad(sectionFrame(),position+vec3(0.,snowMark.x+settled,0.)),1.);
  }`});function m(o,g){o.layers.enable(6),h.push({mesh:o,material:g})}m(coarseMesh,c),m(detailMesh,c);for(const o of batches)o.material.depthWrite&&m(o,a);for(const o of treeMeshes){const g=o.material.uniforms.map;e.has(g)||e.set(g,new T.ShaderMaterial({...y,uniforms:{map:g},vertexShader:treeVert,fragmentShader:`
    uniform sampler2D map;
    varying vec2 v;
    varying float vPart;
    void main(){
     if(vPart<.5&&texture2D(map,v).a<.32)discard;
     gl_FragColor=vec4(1.);
    }`})),m(o,e.get(g))}function w(){const o=A.beamMaps.value=touchDisplay?+(cfg.preset===2):cfg.preset;if(!o)return;const g=o===2?1280:800,W=o===2?512:320;A.beamPixel.value.set(1/g,1/W);const O=renderer.getRenderTarget();try{for(const S of h)S.original=S.mesh.material,S.mesh.material=S.material;for(let S=0;S<o;S++){if(!D[S]){const Z=D[S]=new T.WebGLRenderTarget(g,W);Z.depthTexture=new T.DepthTexture(g,W,T.UnsignedIntType)}const G=D[S];G.setSize(g,W),d.quaternion.copy(bodyRotation),d.position.set(o===1?0:S?.616:-.616,.648,-1.91).applyQuaternion(bodyRotation),d.updateMatrixWorld(),(S?A.beamClipB:A.beamClipA).value.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse),renderer.setRenderTarget(G),renderer.clear(),renderer.render(scene,d),(S?A.beamDepthB:A.beamDepthA).value=G.depthTexture}}finally{for(const S of h)S.mesh.material=S.original;renderer.setRenderTarget(O)}}return{draw:w}})();
