function treeBoughTexture(d){const h=surface(448,896),e=rng(d),b=Math.PI;h.lineCap="round",h.lineJoin="round";const a=35,r=891,c=448*.5,A=(e()-.5)*448*.085,m=n=>c+A*Math.sin(b*n)*(.58+.42*n),o=n=>r+(a-r)*n,M=n=>Math.pow(Math.sin(b*Math.min(1,.075+.9*n)),.6),E=(n,l,g)=>n+(l-n)*g,O=n=>n<0?0:n>1?1:n;function S(n,l,g,i,U,W,J){h.globalAlpha=J,h.strokeStyle=W,h.lineWidth=U,h.beginPath(),h.moveTo(n,l),h.lineTo(g,i),h.stroke()}function V(n,l,g,i,U,W,J){const Z=O(W+(e()-.5)*.34),q=J&&e()<J?.35+.65*e():0,re=Math.cos(g),ie=Math.sin(g),s=n+re*i,t=l+ie*i,y=n+re*i*.14,v=l+ie*i*.14,w=O(Z*.52+(e()-.5)*.22);S(n,l,s,t,U*2.05,"rgb("+Math.round(14+24*w)+","+Math.round(23+29*w)+","+Math.round(24+29*w)+")",.94);const x=Math.round(36+52*Z+90*q),P=Math.round(52+58*Z+84*q),k=Math.round(51+57*Z+86*q);S(y,v,s,t,U,"rgb("+x+","+P+","+k+")",.97)}function Q(n,l,g,i){const U=1-i;return[U*U*n[0]+2*U*i*l[0]+i*i*g[0],U*U*n[1]+2*U*i*l[1]+i*i*g[1]]}function ne(n,l,g,i){const U=2*(1-i)*(l[0]-n[0])+2*i*(g[0]-l[0]),W=2*(1-i)*(l[1]-n[1])+2*i*(g[1]-l[1]);return Math.atan2(W,U)}function $(n,l,g,i,U,W,J,Z,q){const re=Math.cos(g),ie=Math.sin(g),s=[n,l],t=[n+re*i*.52,l+ie*i*.52],y=[t[0]+Math.cos(g+U)*i*.5,t[1]+Math.sin(g+U)*i*.5];let v=s;for(let k=1;k<=6;k++){const f=k/6,u=Q(s,t,y,f),D=E(5.2,1.25,f)*W;S(v[0],v[1],u[0],u[1],D,"rgb(40,37,33)",.95),v=u}if(Z>0){const k=Z>1?2+Math.floor(e()*2):1;for(let f=0;f<k;f++){const u=.22+.52*e(),D=Q(s,t,y,u),N=ne(s,t,y,u),I=e()<.5?-1:1,R=i*(.23+.17*e());$(D[0],D[1],N+I*(.62+.26*e()),R,-I*(.18+.16*e()),W*.86,J*.93-.04,Z-1,q)}}const w=Math.max(4,i/21);for(let k=w*.6;k<i*.96;k+=w*(.82+.36*e())){const f=k/i,u=Q(s,t,y,f),D=ne(s,t,y,f),N=1-.22*f;for(const I of[-1,1]){if(e()<.1)continue;const R=e()<.36?2:1;for(let p=0;p<R;p++){const B=D+I*(.5+.38*e())+(e()-.5)*.16;V(u[0],u[1],B,(16+15*e())*N*W,(1.6+1.4*e())*W,O(J+(f-.5)*.28),q)}}}const x=y,P=ne(s,t,y,1);for(let k=0;k<7;k++)V(x[0],x[1],P+(e()-.5)*1.5,(19+15*e())*W,(2.6+1.5*e())*W,J+.08,q)}let X=[m(0),o(0)];for(let n=1;n<=14;n++){const l=n/14,g=[m(l),o(l)],i=E(12.5,2.1,Math.pow(l,.72));S(X[0],X[1],g[0],g[1],i,"rgb(41,35,31)",.97),S(X[0]-i*.2,X[1],g[0]-i*.16,g[1],Math.max(1,i*.25),"rgb(89,79,67)",.35),X=g}const ae=29+Math.floor(e()*5),ee=.09+.11*e();for(let n=0;n<ae;n++){const l=Math.min(.975,Math.max(.025,(n+.55+(e()-.5)*.32)/ae)),g=n%2?1:-1;if(e()<.05)continue;const i=Math.min(448*.46*M(l),o(l)-25),U=i*(.58+.46*e()),W=-b/2+g*(.9-.3*l+(e()-.5)*.15);$(m(l),o(l),W,U,-g*(.15+.17*e()),.9+.22*e(),.39+.32*l+.24*e(),1,ee)}for(let n=.03;n<.98;n+=.018+.012*e())for(const l of[-1,1])if(e()<.78){const g=-b/2+l*(.55+.38*e())+A/448*.3,i=m(n),U=o(n);V(i,U,g,17+13*e(),2.6+1.3*e(),.46+.26*e(),ee)}for(let n=0;n<12;n++)V(m(.985),o(.985),-b/2+(e()-.5)*1.55,20+15*e(),2.6+1.6*e(),.64+.2*e(),ee);h.globalAlpha=1;const se=tex(h);return se.anisotropy=4,se.needsUpdate=!0,se}function treeGeometry(d,z,F=!1,h=!1){const e=rng(20912+d*7919),b=z===2,a=z===0,r=[],c=[],A=[],m=[],o=[],M=0,E=1,O=2;function S(s,t,y,v,w,x,P){return r.push(s,t,y),c.push(v,w),A.push(x),m.push(P),A.length-1}function V(s,t,y,v){o.push(s,t,y,t,v,y)}const Q=(e()-.5)*.11,ne=(e()-.5)*.11,$=s=>sin(Math.PI*s*.82),X=F?4:[6,9,14][z],ae=F?[0,.24,.7,1]:[0,.035,.11,.24,.46,.7,.88,1];for(let s=0;s<ae.length;s++){const t=ae[s],y=.052*(1-t)**.8+.003+.022*Math.exp(-52*t);for(let v=0;v<=X;v++){const w=v*tau/X,x=y*(1+.055*cos(5*w+t*7)+.035*sin(3*w-t*12)),P=S(Q*$(t)+x*cos(w),t,ne*$(t)+x*sin(w),v/X,t,O,(.56+.34*Math.exp(-t*11))*(s===0?.45:1));v&&s&&V(P-X-1,P-X-2,P,P-1)}}function ee(s,t,y,v,w,x,P,k){const f=a?2:3;for(let u=0;u<=P;u++){const D=u/P,[N,I,R]=s(D),p=v*(1.12-.32*D);for(let B=0;B<f;B++){const C=B*2/(f-1)-1,te=(x*C-w*(a?.35:abs(C)))*(.6+.4*sin(Math.PI*D)),K=S(N+t*p*C,I+te,R+y*p*C,B/(f-1),D,M,k*(.49+.51*D+.12*abs(C)));u&&B&&V(K-f-1,K-f,K-1,K)}}}function se(s,t,y,v,w,x,P,k,f,u,D){const N=D?5:[3,5,12][z],I=D?6:[3,5,8][z];let R=0;for(let p=0;p<=N;p++){const B=p/N,C=v+(w-v)*B,[te,K,fe]=s(C),de=Math.pow(sin(Math.PI*B),.38),he=x*de*(.87+.28*sin(14*B+f)+.19*cos(25*B-f)),ue=P*de*(.86+.25*cos(15*B+f)+.15*sin(32*B+f)),G=A.length;for(let _=0;_<(p===0||p===N?1:I);_++){const L=_*tau/I,j=sin(L),H=p===0||p===N?0:cos(L),Y=he*(j*(1+.22*sin(23*B+f+3*L))+.24*cos(f+10*B)),ce=ue*(.16+.81*H+.16*sin(19*B+f+2*L))+Y*k;S(te+Y*t,K+ce,fe+Y*y,H,C,E,u*(.57+.43*C+.09*H))}if(p)for(let _=0;_<I;_++){const L=(_+1)%I;p===1?o.push(R,G+L,G+_):p===N?o.push(R+_,R+L,G):V(R+_,R+L,G+_,G+L)}R=G}}function n(s,t,y,v){for(let x=0;x<=4;x++){const P=x*.21,[k,f,u]=s(P),D=.012*v*(1-.91*P),N=A.length;for(let I=0;I<5;I++){const R=tau*I/5,p=D*sin(R);S(k+p*t,f+D*.23*cos(R),u+p*y,I/5,P,O,.52+.2*P);const B=(I+1)%5;x&&V(N-5+I,N-5+B,N+I,N+B)}}}const l=[0],g=17+Math.floor(4*e()),i=.095+.073*e(),U=.63+.31*e(),W=.052+.044*e(),J=.68+.24*e();let Z=e()*tau;for(let s=0;s<g;s++){s&&!a&&s%(b?4:7)===0&&g-s>=3&&l.push(o.length);const t=s/(g-1),y=i+(.978-i)*t,v=(1-.985*t)**J*(.87+.16*sin(Math.PI*min(1,t*2+.1))),w=Math.round(10-4*t+2*e());Z+=2.4+(e()-.5)*.8;for(let x=0;x<w;x++){let G=function(j){const H=p*j,Y=B*j*j;return[I+k*H+u*Y,N+he*j-de*j*(1.44-.44*j)+ue*j**5,R+f*H+D*Y]};var re=G;if(e()<.07)continue;const P=Z+(x+.6*e())*tau/w,k=cos(P),f=sin(P),u=-f,D=k,N=y+(e()-.5)*(.043-.03*t),I=Q*$(N),R=ne*$(N),p=v*(.64+.46*e()),B=p*(e()-.5)*.29,C=p*(.23+.085*e()),te=(e()-.5)*.09,K=e()<U+.09*t,fe=K?.7+.5*e():.4,de=p*W*(1-.75*t)*fe*(.58+.81*e()),he=p*(.012+.14*t*t+(e()-.5)*.05),ue=p*(.006+.021*e()),_=(.79+.27*e())*(.89+.16*t);if(F?h?s%4===0&&x%2===0&&ee(G,u,D,C*2.15,.038*p,te*C,1,_):s%2===0&&ee(G,u,D,C*1.35,.038*p,te*C,1,_):ee(G,u,D,C,.038*p,te*C,[2,3,5][z],_),b&&p>.22&&n(G,u,D,p),K){const j=.07+.26*e(),H=.79+.18*e(),Y=C*(.37+.29*e()),ce=(.012+.016*e())*Math.pow(p,.72)*fe,pe=e()*tau;F||se(G,u,D,j,H,Y,ce,te,pe,_,!1)}if(a||p<.14)continue;const L=rng(18348+d*9887+s*301+x*31);for(let j=0;j<8;j++){let ve=function(le){return[ce+me*oe*le,pe-Me*le*(1.55-.55*le)+ze*le**4,we+ge*oe*le]};var ie=ve;const H=j%2?1:-1,Y=.17+.079*j+.07*L(),[ce,pe,we]=G(Y),oe=p*(.23+.19*L())*(1-.35*Y),xe=P+H*(.58+.67*L()),me=cos(xe),ge=sin(xe),Me=oe*(.046+.142*L()),ze=oe*.075*L(),be=oe*(.33+.13*L()),ye=_*(.7+.36*L()),Te=K&&L()<.7,Ae=L()*tau;!b&&j%4<2||(ee(ve,-ge,me,be,oe*.048,H*oe*.015,b?2:1,ye),Te&&b&&se(ve,-ge,me,.03,.87,be*.63,.041*oe,0,Ae,ye,!0))}}}for(let s=0;s<(h?0:6);s++){const t=s*tau/6,y=cos(t),v=sin(t),w=.024+.041*e();ee(x=>[Q*$(.95)+y*w*x,.934+.073*x,ne*$(.95)+v*w*x],-v,y,.046,.006,0,2,1.1)}const q=new T.BufferGeometry;return q.setAttribute("position",new T.Float32BufferAttribute(r,3)),q.setAttribute("uv",new T.Float32BufferAttribute(c,2)),q.setAttribute("aPart",new T.Float32BufferAttribute(A,1)),q.setAttribute("aShade",new T.Float32BufferAttribute(m,1)),q.setIndex(o),q.computeVertexNormals(),l.push(o.length),l.slice(1).map((s,t)=>{const y=l[t],v=new T.BufferGeometry;for(const[f,u]of Object.entries(q.attributes))v.setAttribute(f,u);v.setIndex(q.index),v.setDrawRange(y,s-y);const w=q.attributes.position.array;let x=1/0,P=-1/0,k=0;for(let f=y;f<s;f++){const u=3*o[f];x=min(x,w[u+1]),P=max(P,w[u+1]),k=max(k,w[u]*w[u]+w[u+2]*w[u+2])}return{band:v,low:x,high:P,radius:sqrt(k)}})}const treeVert=`attribute float aPart,aShade,aFade;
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
 vec3 moon=normalize(vec3(sin(.2-driver),.23,-cos(.2-driver)));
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
}`,treeModels=Array.from({length:8},(d,z)=>{const F=treeBoughTexture(31249+z*7919),h=new T.ShaderMaterial({...horizonBlend,side:T.DoubleSide,uniforms:{...uniforms,map:{value:F}},vertexShader:treeVert,fragmentShader:treeFrag});return(touchDisplay?[0,1,2,3,4]:[0,1,2]).map(e=>{const b=[800,400,160,800,800][e];return treeGeometry(z,e>=3?0:e,e>=3,e===4).map(({band:a,low:r,high:c,radius:A})=>{const m=new T.InstancedMesh(a,h,b),o=new T.InstancedBufferAttribute(new Float32Array(b),1);return a.setAttribute("aFade",o.setUsage(T.DynamicDrawUsage)),m.instanceMatrix.setUsage(T.DynamicDrawUsage),m.renderOrder=e>=3?1:(3-e)*.25,m.frustumCulled=!1,m.count=0,scene.add(m),{mesh:m,low:r,high:c,radius:A}})})}),forest=[],treeFrustum=new T.Frustum,treeProjection=new T.Matrix4,forestGroups=[],groupTrees=16;let treeCount=0,forestCos=1,forestSin=0;function beginForest(d,z){treeCount=0,forestCos=d,forestSin=z}function placeTree(d,z,F,h,e,b,a,r){const c=forest[treeCount]??={matrix:new T.Matrix4,bounds:new T.Box3},A=forestGroups[Math.floor(treeCount/groupTrees)]??=new T.Box3;treeCount%groupTrees===0&&A.makeEmpty(),treeCount++,c.x=z,c.y=F,c.z=h,c.rot=a,c.ready=!1;const m=1-smoothSnow((abs(h)-38)/58);let o=0;if(m>0){const E=snowAir.time,O=a-yaw+b*.31,S=.76+.16*sin(1.43*E+O)+.08*sin(2.62*E+O*3);o=m*S*clamp(snowAir.heavyX*.0028,-.036,.036)*min(b,10)}c.bend=o,c.sweep=abs(o);const M=e*1.35+c.sweep;c.bounds.min.set(z-M,F-.1*b,h-M),c.bounds.max.set(z+M,F+1.02*b,h+M),A.union(c.bounds),c.models=treeModels[d],c.radius=e,c.height=b,c.horizonFade=r}function prepareTree(d){const{x:z,y:F,z:h,rot:e,bend:b,radius:a,height:r}=d,c=sin(e*.5),A=cos(e*.5),m=(1-c*(c+c))*a,o=A*(c+c)*a;d.matrix.set(m,b*forestCos,o,z,0,r,0,F,-o,-b*forestSin,m,h,0,0,0,1),d.range=Math.hypot(z,h),d.distance=d.range/clamp(r*.14,.38,1),d.ready=!0}const treeMeshes=treeModels.flat(2).map(d=>d.mesh),treePlanes=new Float64Array(6);function addTreeInstance(d,z,F){const h=d.matrix.elements;for(const{mesh:e,low:b,high:a,radius:r}of d.models[z]){const c=d.radius*r+d.sweep;let A=!0;for(let m=0;m<6;m++){const o=treeFrustum.planes[m],M=o.normal,E=M.y>=0?a:b;if(M.x*h[12]+M.y*(h[13]+d.height*E)+M.z*h[14]+o.constant+c*treePlanes[m]<-.001){A=!1;break}}A&&(e.geometry.attributes.aFade.setX(e.count,F),e.setMatrixAt(e.count++,d.matrix))}}scene.onBeforeRender=(d,z,F)=>{treeProjection.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),treeFrustum.setFromProjectionMatrix(treeProjection),clipSnow(treeProjection);for(let a=0;a<6;a++){const r=treeFrustum.planes[a].normal;treePlanes[a]=Math.hypot(r.x,r.z)}const h=touchDisplay&&cfg.preset<2,e=(cfg.preset===1?112:91)-25*beamUniforms.snowDensity.value,b=F===camera?[.72,1,1.22][cfg.preset]:.34;for(const a of treeMeshes)a.count=0;for(let a=0;a<treeCount;a++){if(a%groupTrees===0&&!treeFrustum.intersectsBox(forestGroups[a/groupTrees])){a+=groupTrees-1;continue}const r=forest[a];if(!treeFrustum.intersectsBox(r.bounds))continue;if(r.ready||prepareTree(r),F.userData.mobileMirror){addTreeInstance(r,4,2+r.horizonFade);continue}if(h){if(r.range>e){const M=min(1,(r.range-e)/12);M<1&&addTreeInstance(r,3,M),addTreeInstance(r,4,M<1?-M:2+r.horizonFade);continue}const o=F===camera?clamp((r.distance-(cfg.preset===1?25:17))/6,0,1):1;o<1&&addTreeInstance(r,0,o),o>0&&addTreeInstance(r,3,o<1?-o:2+r.horizonFade);continue}const c=r.distance/b,A=c<17?2:c<40?1:0,m=A===2?(c-14)/3:A===1?(c-34)/6:2+r.horizonFade;A>0&&m>0&&addTreeInstance(r,A-1,-m),addTreeInstance(r,A,max(0,m))}for(const a of treeMeshes)if(a.visible=a.count>0,a.visible){const r=a.geometry.attributes.aFade;r.clearUpdateRanges(),r.addUpdateRange(0,a.count),r.needsUpdate=!0,a.instanceMatrix.clearUpdateRanges(),a.instanceMatrix.addUpdateRange(0,a.count*16),a.instanceMatrix.needsUpdate=!0}};const beamShadows=(()=>{const d=new T.PerspectiveCamera(60,2.6,.24,228),z=beamUniforms;d.layers.set(6);const F=[],h=[],e=new Map,b={side:T.DoubleSide,colorWrite:!1},a=new T.MeshDepthMaterial(b),r="void main(){gl_FragColor=vec4(1.);}",c=new T.ShaderMaterial({...b,fragmentShader:r,uniforms:{sections:uniforms.sections},vertexShader:sectionGLSL+`
  attribute vec4 snowMark;
  attribute float settled;
  void main(){
   gl_Position=projectionMatrix*modelViewMatrix*vec4(bendRoad(sectionFrame(),position+vec3(0.,snowMark.x+settled,0.)),1.);
  }`});function A(o,M){o.layers.enable(6),h.push({mesh:o,material:M})}A(coarseMesh,c),A(detailMesh,c);for(const o of batches)o.material.depthWrite&&A(o,a);for(const o of treeMeshes){const M=o.material.uniforms.map;e.has(M)||e.set(M,new T.ShaderMaterial({...b,uniforms:{map:M},vertexShader:treeVert,fragmentShader:`
    uniform sampler2D map;
    varying vec2 v;
    varying float vPart;
    void main(){
     if(vPart<.5&&texture2D(map,v).a<.32)discard;
     gl_FragColor=vec4(1.);
    }`})),A(o,e.get(M))}function m(){const o=z.beamMaps.value=touchDisplay?+(cfg.preset===2):cfg.preset;if(!o)return;const M=o===2?1280:800,E=o===2?512:320;z.beamPixel.value.set(1/M,1/E);const O=renderer.getRenderTarget();try{for(const S of h)S.original=S.mesh.material,S.mesh.material=S.material;for(let S=0;S<o;S++){if(!F[S]){const Q=F[S]=new T.WebGLRenderTarget(M,E);Q.depthTexture=new T.DepthTexture(M,E,T.UnsignedIntType)}const V=F[S];V.setSize(M,E),d.quaternion.copy(bodyRotation),d.position.set(o===1?0:S?.616:-.616,.648,-1.91).applyQuaternion(bodyRotation),d.updateMatrixWorld(),(S?z.beamClipB:z.beamClipA).value.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse),renderer.setRenderTarget(V),renderer.clear(),renderer.render(scene,d),(S?z.beamDepthB:z.beamDepthA).value=V.depthTexture}}finally{for(const S of h)S.mesh.material=S.original;renderer.setRenderTarget(O)}}return{draw:m}})();
