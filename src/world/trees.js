function treeBoughTexture(c){const l=surface(448,896),e=rng(c),y=Math.PI;l.lineCap="round",l.lineJoin="round";const a=35,i=891,f=448*.5,p=(e()-.5)*448*.085,w=n=>f+p*Math.sin(y*n)*(.58+.42*n),o=n=>i+(a-i)*n,g=n=>Math.pow(Math.sin(y*Math.min(1,.075+.9*n)),.6),_=(n,d,v)=>n+(d-n)*v,H=n=>n<0?0:n>1?1:n;function S(n,d,v,r,U,j,J){l.globalAlpha=J,l.strokeStyle=j,l.lineWidth=U,l.beginPath(),l.moveTo(n,d),l.lineTo(v,r),l.stroke()}function E(n,d,v,r,U,j,J){const K=H(j+(e()-.5)*.34),R=J&&e()<J?.35+.65*e():0,re=Math.cos(v),ie=Math.sin(v),s=n+re*r,t=d+ie*r,M=n+re*r*.14,x=d+ie*r*.14,z=H(K*.52+(e()-.5)*.22);S(n,d,s,t,U*2.05,"rgb("+Math.round(14+24*z)+","+Math.round(23+29*z)+","+Math.round(24+29*z)+")",.94);const b=Math.round(36+52*K+90*R),k=Math.round(52+58*K+84*R),P=Math.round(51+57*K+86*R);S(M,x,s,t,U,"rgb("+b+","+k+","+P+")",.97)}function O(n,d,v,r){const U=1-r;return[U*U*n[0]+2*U*r*d[0]+r*r*v[0],U*U*n[1]+2*U*r*d[1]+r*r*v[1]]}function oe(n,d,v,r){const U=2*(1-r)*(d[0]-n[0])+2*r*(v[0]-d[0]),j=2*(1-r)*(d[1]-n[1])+2*r*(v[1]-d[1]);return Math.atan2(j,U)}function $(n,d,v,r,U,j,J,K,R){const re=Math.cos(v),ie=Math.sin(v),s=[n,d],t=[n+re*r*.52,d+ie*r*.52],M=[t[0]+Math.cos(v+U)*r*.5,t[1]+Math.sin(v+U)*r*.5];let x=s;for(let P=1;P<=6;P++){const h=P/6,m=O(s,t,M,h),F=_(5.2,1.25,h)*j;S(x[0],x[1],m[0],m[1],F,"rgb(40,37,33)",.95),x=m}if(K>0){const P=K>1?2+Math.floor(e()*2):1;for(let h=0;h<P;h++){const m=.22+.52*e(),F=O(s,t,M,m),L=oe(s,t,M,m),B=e()<.5?-1:1,C=r*(.23+.17*e());$(F[0],F[1],L+B*(.62+.26*e()),C,-B*(.18+.16*e()),j*.86,J*.93-.04,K-1,R)}}const z=Math.max(4,r/21);for(let P=z*.6;P<r*.96;P+=z*(.82+.36*e())){const h=P/r,m=O(s,t,M,h),F=oe(s,t,M,h),L=1-.22*h;for(const B of[-1,1]){if(e()<.1)continue;const C=e()<.36?2:1;for(let u=0;u<C;u++){const I=F+B*(.5+.38*e())+(e()-.5)*.16;E(m[0],m[1],I,(16+15*e())*L*j,(1.6+1.4*e())*j,H(J+(h-.5)*.28),R)}}}const b=M,k=oe(s,t,M,1);for(let P=0;P<7;P++)E(b[0],b[1],k+(e()-.5)*1.5,(19+15*e())*j,(2.6+1.5*e())*j,J+.08,R)}let Y=[w(0),o(0)];for(let n=1;n<=14;n++){const d=n/14,v=[w(d),o(d)],r=_(12.5,2.1,Math.pow(d,.72));S(Y[0],Y[1],v[0],v[1],r,"rgb(41,35,31)",.97),S(Y[0]-r*.2,Y[1],v[0]-r*.16,v[1],Math.max(1,r*.25),"rgb(89,79,67)",.35),Y=v}const ae=29+Math.floor(e()*5),ee=.09+.11*e();for(let n=0;n<ae;n++){const d=Math.min(.975,Math.max(.025,(n+.55+(e()-.5)*.32)/ae)),v=n%2?1:-1;if(e()<.05)continue;const r=Math.min(448*.46*g(d),o(d)-25),U=r*(.58+.46*e()),j=-y/2+v*(.9-.3*d+(e()-.5)*.15);$(w(d),o(d),j,U,-v*(.15+.17*e()),.9+.22*e(),.39+.32*d+.24*e(),1,ee)}for(let n=.03;n<.98;n+=.018+.012*e())for(const d of[-1,1])if(e()<.78){const v=-y/2+d*(.55+.38*e())+p/448*.3,r=w(n),U=o(n);E(r,U,v,17+13*e(),2.6+1.3*e(),.46+.26*e(),ee)}for(let n=0;n<12;n++)E(w(.985),o(.985),-y/2+(e()-.5)*1.55,20+15*e(),2.6+1.6*e(),.64+.2*e(),ee);l.globalAlpha=1;const ne=tex(l);return ne.anisotropy=4,ne.needsUpdate=!0,ne}function treeGeometry(c,A,D=!1,l=!1){const e=rng(20912+c*7919),y=A===2,a=A===0,i=[],f=[],p=[],w=[],o=[],g=0,_=1,H=2;function S(s,t,M,x,z,b,k){return i.push(s,t,M),f.push(x,z),p.push(b),w.push(k),p.length-1}function E(s,t,M,x){o.push(s,t,M,t,x,M)}const O=(e()-.5)*.11,oe=(e()-.5)*.11,$=s=>sin(Math.PI*s*.82),Y=D?4:[6,9,14][A],ae=D?[0,.24,.7,1]:[0,.035,.11,.24,.46,.7,.88,1];for(let s=0;s<ae.length;s++){const t=ae[s],M=.052*(1-t)**.8+.003+.022*Math.exp(-52*t);for(let x=0;x<=Y;x++){const z=x*tau/Y,b=M*(1+.055*cos(5*z+t*7)+.035*sin(3*z-t*12)),k=S(O*$(t)+b*cos(z),t,oe*$(t)+b*sin(z),x/Y,t,H,(.56+.34*Math.exp(-t*11))*(s===0?.45:1));x&&s&&E(k-Y-1,k-Y-2,k,k-1)}}function ee(s,t,M,x,z,b,k,P){const h=a?2:3;for(let m=0;m<=k;m++){const F=m/k,[L,B,C]=s(F),u=x*(1.12-.32*F);for(let I=0;I<h;I++){const G=I*2/(h-1)-1,se=(b*G-z*(a?.35:abs(G)))*(.6+.4*sin(Math.PI*F)),Q=S(L+t*u*G,B+se,C+M*u*G,I/(h-1),F,g,P*(.49+.51*F+.12*abs(G)));m&&I&&E(Q-h-1,Q-h,Q-1,Q)}}}function ne(s,t,M,x,z,b,k,P,h,m,F){const L=F?5:[3,5,12][A],B=F?6:[3,5,8][A];let C=0;for(let u=0;u<=L;u++){const I=u/L,G=x+(z-x)*I,[se,Q,fe]=s(G),de=Math.pow(sin(Math.PI*I),.38),he=b*de*(.87+.28*sin(14*I+h)+.19*cos(25*I-h)),ue=k*de*(.86+.25*cos(15*I+h)+.15*sin(32*I+h)),V=p.length;for(let W=0;W<(u===0||u===L?1:B);W++){const q=W*tau/B,N=sin(q),X=u===0||u===L?0:cos(q),Z=he*(N*(1+.22*sin(23*I+h+3*q))+.24*cos(h+10*I)),ce=ue*(.16+.81*X+.16*sin(19*I+h+2*q))+Z*P;S(se+Z*t,Q+ce,fe+Z*M,X,G,_,m*(.57+.43*G+.09*X))}if(u)for(let W=0;W<B;W++){const q=(W+1)%B;u===1?o.push(C,V+q,V+W):u===L?o.push(C+W,C+q,V):E(C+W,C+q,V+W,V+q)}C=V}}function n(s,t,M,x){for(let b=0;b<=4;b++){const k=b*.21,[P,h,m]=s(k),F=.012*x*(1-.91*k),L=p.length;for(let B=0;B<5;B++){const C=tau*B/5,u=F*sin(C);S(P+u*t,h+F*.23*cos(C),m+u*M,B/5,k,H,.52+.2*k);const I=(B+1)%5;b&&E(L-5+B,L-5+I,L+B,L+I)}}}const d=[0],v=17+Math.floor(4*e()),r=.095+.073*e(),U=.63+.31*e(),j=.052+.044*e(),J=.68+.24*e();let K=e()*tau;for(let s=0;s<v;s++){s&&!a&&s%(y?4:7)===0&&v-s>=3&&d.push(o.length);const t=s/(v-1),M=r+(.978-r)*t,x=(1-.985*t)**J*(.87+.16*sin(Math.PI*min(1,t*2+.1))),z=Math.round(10-4*t+2*e());K+=2.4+(e()-.5)*.8;for(let b=0;b<z;b++){let V=function(N){const X=u*N,Z=I*N*N;return[B+P*X+m*Z,L+he*N-de*N*(1.44-.44*N)+ue*N**5,C+h*X+F*Z]};var re=V;if(e()<.07)continue;const k=K+(b+.6*e())*tau/z,P=cos(k),h=sin(k),m=-h,F=P,L=M+(e()-.5)*(.043-.03*t),B=O*$(L),C=oe*$(L),u=x*(.64+.46*e()),I=u*(e()-.5)*.29,G=u*(.23+.085*e()),se=(e()-.5)*.09,Q=e()<U+.09*t,fe=Q?.7+.5*e():.4,de=u*j*(1-.75*t)*fe*(.58+.81*e()),he=u*(.012+.14*t*t+(e()-.5)*.05),ue=u*(.006+.021*e()),W=(.79+.27*e())*(.89+.16*t);if(D){const N=s*3+b+c&7;if(l?N===0:!(N&1)){const Z=(N+s+c&2?1:-1)*u*(l?.126:.081)*(.84+.16*cos(k*3));ee(V,m,F,G*(l?2.15:1.35),.038*u,Z,1,W)}}else ee(V,m,F,G,.038*u,se*G,[2,3,5][A],W);if(y&&u>.22&&n(V,m,F,u),Q){const N=.07+.26*e(),X=.79+.18*e(),Z=G*(.37+.29*e()),ce=(.012+.016*e())*Math.pow(u,.72)*fe,pe=e()*tau;D||ne(V,m,F,N,X,Z,ce,se,pe,W,!1)}if(a||u<.14)continue;const q=rng(18348+c*9887+s*301+b*31);for(let N=0;N<8;N++){let ve=function(le){return[ce+me*te*le,pe-Me*le*(1.55-.55*le)+ze*le**4,we+ge*te*le]};var ie=ve;const X=N%2?1:-1,Z=.17+.079*N+.07*q(),[ce,pe,we]=V(Z),te=u*(.23+.19*q())*(1-.35*Z),xe=k+X*(.58+.67*q()),me=cos(xe),ge=sin(xe),Me=te*(.046+.142*q()),ze=te*.075*q(),be=te*(.33+.13*q()),ye=W*(.7+.36*q()),Te=Q&&q()<.7,Ae=q()*tau;!y&&N%4<2||(ee(ve,-ge,me,be,te*.048,X*te*.015,y?2:1,ye),Te&&y&&ne(ve,-ge,me,.03,.87,be*.63,.041*te,0,Ae,ye,!0))}}}for(let s=0;s<(l?0:6);s++){const t=s*tau/6,M=cos(t),x=sin(t),z=.024+.041*e();ee(b=>[O*$(.95)+M*z*b,.934+.073*b,oe*$(.95)+x*z*b],-x,M,.046,.006,0,2,1.1)}const R=new T.BufferGeometry;return R.setAttribute("position",new T.Float32BufferAttribute(i,3)),R.setAttribute("uv",new T.Float32BufferAttribute(f,2)),R.setAttribute("aPart",new T.Float32BufferAttribute(p,1)),R.setAttribute("aShade",new T.Float32BufferAttribute(w,1)),R.setIndex(o),R.computeVertexNormals(),d.push(o.length),d.slice(1).map((s,t)=>{const M=d[t],x=new T.BufferGeometry;for(const[h,m]of Object.entries(R.attributes))x.setAttribute(h,m);x.setIndex(R.index),x.setDrawRange(M,s-M);const z=R.attributes.position.array;let b=1/0,k=-1/0,P=0;for(let h=M;h<s;h++){const m=3*o[h];b=min(b,z[m+1]),k=max(k,z[m+1]),P=max(P,z[m]*z[m]+z[m+2]*z[m+2])}return{band:x,low:b,high:k,radius:sqrt(P)}})}const treeVert=`attribute float aPart,aShade;
attribute vec2 aFade;
flat varying float fade,horizon;
varying vec2 v;
varying vec3 pos,nrm,local;
varying float vPart,vShade;
void main(){
 v=uv;vPart=aPart;vShade=aShade;fade=aFade.x;horizon=aFade.y;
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
flat varying float fade,horizon;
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
 // In a blizzard a sapling can cross both transitions at once.
 // Keep the same horizon opacity on both sides of the mask.
 if(fade!=0.){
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
}`,treeModels=Array.from({length:8},(c,A)=>{const D=treeBoughTexture(31249+A*7919),l=new T.ShaderMaterial({...horizonBlend,side:T.DoubleSide,uniforms:{...uniforms,map:{value:D}},vertexShader:treeVert,fragmentShader:treeFrag});return(touchDisplay?[0,1,2,3,4]:[0,1,2]).map(e=>{const y=[800,400,160,800,800][e];return treeGeometry(A,e>=3?0:e,e>=3,e===4).map(({band:a,low:i,high:f,radius:p})=>{const w=new T.InstancedMesh(a,l,y),o=new T.InstancedBufferAttribute(new Int16Array(y*2),2,!0);return a.setAttribute("aFade",o.setUsage(T.DynamicDrawUsage)),w.instanceMatrix.setUsage(T.DynamicDrawUsage),w.renderOrder=e>=3?1:(3-e)*.25,w.frustumCulled=!1,w.count=0,scene.add(w),{mesh:w,low:i,high:f,radius:p}})})}),forest=[],treeFrustum=new T.Frustum,treeProjection=new T.Matrix4,forestGroups=[],groupTrees=16;let treeCount=0,forestCos=1,forestSin=0;function beginForest(c,A){treeCount=0,forestCos=c,forestSin=A}function placeTree(c,A,D,l,e,y,a,i){const f=forest[treeCount]??={matrix:new T.Matrix4,bounds:new T.Box3},p=forestGroups[Math.floor(treeCount/groupTrees)]??=new T.Box3;treeCount%groupTrees===0&&p.makeEmpty(),treeCount++,f.x=A,f.y=D,f.z=l,f.rot=a,f.ready=!1;const w=1-smoothSnow((Math.hypot(A,l)-38)/58);let o=0,g=0;if(w>0){const H=snowAir.time,S=a-yaw+y*.31,E=.76+.16*sin(1.43*H+S)+.08*sin(2.62*H+S*3),O=w*E*min(y,10);o=O*clamp(snowAir.heavyX*.0028,-.036,.036),g=O*clamp(snowAir.heavyS*.0028,-.036,.036)}f.bend=o,f.bendZ=g,f.sweep=Math.hypot(o,g);const _=e*1.35+f.sweep;f.bounds.min.set(A-_,D-.1*y,l-_),f.bounds.max.set(A+_,D+1.02*y,l+_),p.union(f.bounds),f.models=treeModels[c],f.radius=e,f.height=y,f.horizonFade=i}function prepareTree(c){const{x:A,y:D,z:l,rot:e,bend:y,bendZ:a,radius:i,height:f}=c,p=sin(e*.5),w=cos(e*.5),o=(1-p*(p+p))*i,g=w*(p+p)*i;c.matrix.set(o,y*forestCos-a*forestSin,g,A,0,f,0,D,-g,-y*forestSin-a*forestCos,o,l,0,0,0,1),c.range=Math.hypot(A,l),c.distance=c.range/clamp(f*.14,.38,1),c.ready=!0}const treeMeshes=treeModels.flat(2).map(c=>c.mesh),treePlanes=new Float64Array(6);function addTreeInstance(c,A,D){const l=c.matrix.elements;for(const{mesh:e,low:y,high:a,radius:i}of c.models[A]){const f=c.radius*i+c.sweep;let p=!0;for(let w=0;w<6;w++){const o=treeFrustum.planes[w],g=o.normal,_=g.y>=0?a:y;if(g.x*l[12]+g.y*(l[13]+c.height*_)+g.z*l[14]+o.constant+f*treePlanes[w]<-.001){p=!1;break}}p&&(e.geometry.attributes.aFade.setXY(e.count,D,c.horizonFade),e.setMatrixAt(e.count++,c.matrix))}}scene.onBeforeRender=(c,A,D)=>{treeProjection.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),treeFrustum.setFromProjectionMatrix(treeProjection),clipLandscape(D,treeFrustum),clipSnow(treeProjection);for(let a=0;a<6;a++){const i=treeFrustum.planes[a].normal;treePlanes[a]=Math.hypot(i.x,i.z)}const l=touchDisplay&&cfg.preset<2,e=(cfg.preset===1?112:91)-25*beamUniforms.snowDensity.value,y=D===camera?[.72,1,1.22][cfg.preset]:.34;for(const a of treeMeshes)a.count=0;for(let a=0;a<treeCount;a++){if(a%groupTrees===0&&!treeFrustum.intersectsBox(forestGroups[a/groupTrees])){a+=groupTrees-1;continue}const i=forest[a];if(!treeFrustum.intersectsBox(i.bounds))continue;if(i.ready||prepareTree(i),D.userData.mobileMirror){addTreeInstance(i,4,0);continue}if(l){if(i.range>e){const g=min(1,(i.range-e)/12);g<1&&addTreeInstance(i,3,g),addTreeInstance(i,4,g<1?-g:0);continue}const o=D===camera?clamp((i.distance-(cfg.preset===1?25:17))/6,0,1):1;o<1&&addTreeInstance(i,0,o),o>0&&addTreeInstance(i,3,o<1?-o:0);continue}const f=i.distance/y,p=f<17?2:f<40?1:0,w=p===2?(f-14)/3:p===1?(f-34)/6:0;p>0&&w>0&&addTreeInstance(i,p-1,-w),addTreeInstance(i,p,max(0,w))}for(const a of treeMeshes)if(a.visible=a.count>0,a.visible){const i=a.geometry.attributes.aFade;i.clearUpdateRanges(),i.addUpdateRange(0,a.count*2),i.needsUpdate=!0,a.instanceMatrix.clearUpdateRanges(),a.instanceMatrix.addUpdateRange(0,a.count*16),a.instanceMatrix.needsUpdate=!0}};const beamShadows=(()=>{const c=new T.PerspectiveCamera(60,2.6,.24,228),A=beamUniforms;c.layers.set(6);const D=[],l=[],e=new Map,y={side:T.DoubleSide,colorWrite:!1},a=new T.MeshDepthMaterial(y),i="void main(){gl_FragColor=vec4(1.);}",f=new T.ShaderMaterial({...y,fragmentShader:i,uniforms:{sections:uniforms.sections},vertexShader:sectionGLSL+`
  attribute vec4 snowMark;
  attribute float settled;
  void main(){
   gl_Position=projectionMatrix*modelViewMatrix*vec4(bendRoad(sectionFrame(),position+vec3(0.,snowMark.x+settled,0.)),1.);
  }`});function p(o,g){o.layers.enable(6),l.push({mesh:o,material:g})}p(coarseMesh,f),p(detailMesh,f);for(const o of batches)o.material.depthWrite&&p(o,a);for(const o of treeMeshes){const g=o.material.uniforms.map;e.has(g)||e.set(g,new T.ShaderMaterial({...y,uniforms:{map:g},vertexShader:treeVert,fragmentShader:`
    uniform sampler2D map;
    varying vec2 v;
    varying float vPart;
    flat varying float horizon;
    void main(){
     // Thin the shadow with the crown. Anchor coverage to branch UVs.
     if(horizon>0.&&fract(dot(floor(v*128.),vec2(.75488,.56984)))<horizon)discard;
     if(vPart<.5&&texture2D(map,v).a<.32)discard;
     gl_FragColor=vec4(1.);
    }`})),p(o,e.get(g))}function w(){const o=A.beamMaps.value=touchDisplay?+(cfg.preset===2):cfg.preset;if(!o)return;const g=o===2?1280:800,_=o===2?512:320;A.beamPixel.value.set(1/g,1/_);const H=renderer.getRenderTarget();try{for(const S of l)S.original=S.mesh.material,S.mesh.material=S.material;for(let S=0;S<o;S++){if(!D[S]){const O=D[S]=new T.WebGLRenderTarget(g,_);O.depthTexture=new T.DepthTexture(g,_,T.UnsignedIntType)}const E=D[S];E.setSize(g,_),c.quaternion.copy(bodyRotation),c.position.set(o===1?0:S?.616:-.616,.648,-1.91).applyQuaternion(bodyRotation),c.updateMatrixWorld(),(S?A.beamClipB:A.beamClipA).value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),renderer.setRenderTarget(E),renderer.clear(),renderer.render(scene,c),(S?A.beamDepthB:A.beamDepthA).value=E.depthTexture}}finally{for(const S of l)S.mesh.material=S.original;renderer.setRenderTarget(H)}}return{draw:w}})();
