function treeBoughTexture(c){const f=surface(448,896),t=rng(c),b=Math.PI;f.lineCap="round",f.lineJoin="round";const U=35,r=891,e=448*.5,u=(t()-.5)*448*.085,l=s=>e+u*Math.sin(b*s)*(.58+.42*s),n=s=>r+(U-r)*s,y=s=>Math.pow(Math.sin(b*Math.min(1,.075+.9*s)),.6),P=(s,d,g)=>s+(d-s)*g,V=s=>s<0?0:s>1?1:s;function A(s,d,g,i,I,j,J){f.globalAlpha=J,f.strokeStyle=j,f.lineWidth=I,f.beginPath(),f.moveTo(s,d),f.lineTo(g,i),f.stroke()}function E(s,d,g,i,I,j,J){const K=V(j+(t()-.5)*.34),C=J&&t()<J?.35+.65*t():0,rt=Math.cos(g),it=Math.sin(g),a=s+rt*i,o=d+it*i,w=s+rt*i*.14,v=d+it*i*.14,M=V(K*.52+(t()-.5)*.22);A(s,d,a,o,I*2.05,"rgb("+Math.round(14+24*M)+","+Math.round(23+29*M)+","+Math.round(24+29*M)+")",.94);const x=Math.round(36+52*K+90*C),S=Math.round(52+58*K+84*C),k=Math.round(51+57*K+86*C);A(w,v,a,o,I,"rgb("+x+","+S+","+k+")",.97)}function X(s,d,g,i){const I=1-i;return[I*I*s[0]+2*I*i*d[0]+i*i*g[0],I*I*s[1]+2*I*i*d[1]+i*i*g[1]]}function ot(s,d,g,i){const I=2*(1-i)*(d[0]-s[0])+2*i*(g[0]-d[0]),j=2*(1-i)*(d[1]-s[1])+2*i*(g[1]-d[1]);return Math.atan2(j,I)}function $(s,d,g,i,I,j,J,K,C){const rt=Math.cos(g),it=Math.sin(g),a=[s,d],o=[s+rt*i*.52,d+it*i*.52],w=[o[0]+Math.cos(g+I)*i*.5,o[1]+Math.sin(g+I)*i*.5];let v=a;for(let k=1;k<=6;k++){const h=k/6,m=X(a,o,w,h),F=P(5.2,1.25,h)*j;A(v[0],v[1],m[0],m[1],F,"rgb(40,37,33)",.95),v=m}if(K>0){const k=K>1?2+Math.floor(t()*2):1;for(let h=0;h<k;h++){const m=.22+.52*t(),F=X(a,o,w,m),q=ot(a,o,w,m),N=t()<.5?-1:1,_=i*(.23+.17*t());$(F[0],F[1],q+N*(.62+.26*t()),_,-N*(.18+.16*t()),j*.86,J*.93-.04,K-1,C)}}const M=Math.max(4,i/21);for(let k=M*.6;k<i*.96;k+=M*(.82+.36*t())){const h=k/i,m=X(a,o,w,h),F=ot(a,o,w,h),q=1-.22*h;for(const N of[-1,1]){if(t()<.1)continue;const _=t()<.36?2:1;for(let p=0;p<_;p++){const B=F+N*(.5+.38*t())+(t()-.5)*.16;E(m[0],m[1],B,(16+15*t())*q*j,(1.6+1.4*t())*j,V(J+(h-.5)*.28),C)}}}const x=w,S=ot(a,o,w,1);for(let k=0;k<7;k++)E(x[0],x[1],S+(t()-.5)*1.5,(19+15*t())*j,(2.6+1.5*t())*j,J+.08,C)}let Y=[l(0),n(0)];for(let s=1;s<=14;s++){const d=s/14,g=[l(d),n(d)],i=P(12.5,2.1,Math.pow(d,.72));A(Y[0],Y[1],g[0],g[1],i,"rgb(41,35,31)",.97),A(Y[0]-i*.2,Y[1],g[0]-i*.16,g[1],Math.max(1,i*.25),"rgb(89,79,67)",.35),Y=g}const at=29+Math.floor(t()*5),tt=.09+.11*t();for(let s=0;s<at;s++){const d=Math.min(.975,Math.max(.025,(s+.55+(t()-.5)*.32)/at)),g=s%2?1:-1;if(t()<.05)continue;const i=Math.min(448*.46*y(d),n(d)-25),I=i*(.58+.46*t()),j=-b/2+g*(.9-.3*d+(t()-.5)*.15);$(l(d),n(d),j,I,-g*(.15+.17*t()),.9+.22*t(),.39+.32*d+.24*t(),1,tt)}for(let s=.03;s<.98;s+=.018+.012*t())for(const d of[-1,1])if(t()<.78){const g=-b/2+d*(.55+.38*t())+u/448*.3,i=l(s),I=n(s);E(i,I,g,17+13*t(),2.6+1.3*t(),.46+.26*t(),tt)}for(let s=0;s<12;s++)E(l(.985),n(.985),-b/2+(t()-.5)*1.55,20+15*t(),2.6+1.6*t(),.64+.2*t(),tt);f.globalAlpha=1;const nt=tex(f);return nt.anisotropy=4,nt.needsUpdate=!0,nt}function treeGeometry(c,z,D=!1,f=!1){const t=rng(20912+c*7919),b=z===2,U=z===0,r=[],e=[],u=[],l=[],n=[],y=0,P=1,V=2;function A(a,o,w,v,M,x,S){return r.push(a,o,w),e.push(v,M),u.push(x),l.push(S),u.length-1}function E(a,o,w,v){n.push(a,o,w,o,v,w)}const X=(t()-.5)*.11,ot=(t()-.5)*.11,$=a=>sin(Math.PI*a*.82),Y=D?4:[6,9,14][z],at=D?[0,.24,.7,1]:[0,.035,.11,.24,.46,.7,.88,1];for(let a=0;a<at.length;a++){const o=at[a],w=.052*(1-o)**.8+.003+.022*Math.exp(-52*o);for(let v=0;v<=Y;v++){const M=v*tau/Y,x=w*(1+.055*cos(5*M+o*7)+.035*sin(3*M-o*12)),S=A(X*$(o)+x*cos(M),o,ot*$(o)+x*sin(M),v/Y,o,V,(.56+.34*Math.exp(-o*11))*(a===0?.45:1));v&&a&&E(S-Y-1,S-Y-2,S,S-1)}}function tt(a,o,w,v,M,x,S,k){const h=U?2:3;for(let m=0;m<=S;m++){const F=m/S,[q,N,_]=a(F),p=v*(1.12-.32*F);for(let B=0;B<h;B++){const G=B*2/(h-1)-1,st=(x*G-M*(U?.35:abs(G)))*(.6+.4*sin(Math.PI*F)),Q=A(q+o*p*G,N+st,_+w*p*G,B/(h-1),F,y,k*(.49+.51*F+.12*abs(G)));m&&B&&E(Q-h-1,Q-h,Q-1,Q)}}}function nt(a,o,w,v,M,x,S,k,h,m,F){const q=F?5:[3,5,12][z],N=F?6:[3,5,8][z];let _=0;for(let p=0;p<=q;p++){const B=p/q,G=v+(M-v)*B,[st,Q,ft]=a(G),dt=Math.pow(sin(Math.PI*B),.38),ut=x*dt*(.87+.28*sin(14*B+h)+.19*cos(25*B-h)),ht=S*dt*(.86+.25*cos(15*B+h)+.15*sin(32*B+h)),Z=u.length;for(let W=0;W<(p===0||p===q?1:N);W++){const R=W*tau/N,L=sin(R),H=p===0||p===q?0:cos(R),O=ut*(L*(1+.22*sin(23*B+h+3*R))+.24*cos(h+10*B)),ct=ht*(.16+.81*H+.16*sin(19*B+h+2*R))+O*k;A(st+O*o,Q+ct,ft+O*w,H,G,P,m*(.57+.43*G+.09*H))}if(p)for(let W=0;W<N;W++){const R=(W+1)%N;p===1?n.push(_,Z+R,Z+W):p===q?n.push(_+W,_+R,Z):E(_+W,_+R,Z+W,Z+R)}_=Z}}function s(a,o,w,v){for(let x=0;x<=4;x++){const S=x*.21,[k,h,m]=a(S),F=.012*v*(1-.91*S),q=u.length;for(let N=0;N<5;N++){const _=tau*N/5,p=F*sin(_);A(k+p*o,h+F*.23*cos(_),m+p*w,N/5,S,V,.52+.2*S);const B=(N+1)%5;x&&E(q-5+N,q-5+B,q+N,q+B)}}}const d=[0],g=17+Math.floor(4*t()),i=.095+.073*t(),I=.63+.31*t(),j=.052+.044*t(),J=.68+.24*t();let K=t()*tau;for(let a=0;a<g;a++){a&&!U&&a%(b?4:7)===0&&g-a>=3&&d.push(n.length);const o=a/(g-1),w=i+(.978-i)*o,v=(1-.985*o)**J*(.87+.16*sin(Math.PI*min(1,o*2+.1))),M=Math.round(10-4*o+2*t());K+=2.4+(t()-.5)*.8;for(let x=0;x<M;x++){let Z=function(L){const H=p*L,O=B*L*L;return[N+k*H+m*O,q+ut*L-dt*L*(1.44-.44*L)+ht*L**5,_+h*H+F*O]};var rt=Z;if(t()<.07)continue;const S=K+(x+.6*t())*tau/M,k=cos(S),h=sin(S),m=-h,F=k,q=w+(t()-.5)*(.043-.03*o),N=X*$(q),_=ot*$(q),p=v*(.64+.46*t()),B=p*(t()-.5)*.29,G=p*(.23+.085*t()),st=(t()-.5)*.09,Q=t()<I+.09*o,ft=Q?.7+.5*t():.4,dt=p*j*(1-.75*o)*ft*(.58+.81*t()),ut=p*(.012+.14*o*o+(t()-.5)*.05),ht=p*(.006+.021*t()),W=(.79+.27*t())*(.89+.16*o);if(D){const L=a*3+x+c&7;if(f?L===0:!(L&1)){const O=(L+a+c&2?1:-1)*p*(f?.126:.081)*(.84+.16*cos(S*3));tt(Z,m,F,G*(f?2.15:1.35),.038*p,O,1,W)}}else tt(Z,m,F,G,.038*p,st*G,[2,3,5][z],W);if(b&&p>.22&&s(Z,m,F,p),Q){const L=.07+.26*t(),H=.79+.18*t(),O=G*(.37+.29*t()),ct=(.012+.016*t())*Math.pow(p,.72)*ft,pt=t()*tau;D||nt(Z,m,F,L,H,O,ct,st,pt,W,!1)}if(U||p<.14)continue;const R=rng(18348+c*9887+a*301+x*31);for(let L=0;L<8;L++){let vt=function(lt){return[ct+mt*et*lt,pt-Mt*lt*(1.55-.55*lt)+zt*lt**4,wt+gt*et*lt]};var it=vt;const H=L%2?1:-1,O=.17+.079*L+.07*R(),[ct,pt,wt]=Z(O),et=p*(.23+.19*R())*(1-.35*O),xt=S+H*(.58+.67*R()),mt=cos(xt),gt=sin(xt),Mt=et*(.046+.142*R()),zt=et*.075*R(),bt=et*(.33+.13*R()),yt=W*(.7+.36*R()),Tt=Q&&R()<.7,At=R()*tau;!b&&L%4<2||(tt(vt,-gt,mt,bt,et*.048,H*et*.015,b?2:1,yt),Tt&&b&&nt(vt,-gt,mt,.03,.87,bt*.63,.041*et,0,At,yt,!0))}}}for(let a=0;a<(f?0:6);a++){const o=a*tau/6,w=cos(o),v=sin(o),M=.024+.041*t();tt(x=>[X*$(.95)+w*M*x,.934+.073*x,ot*$(.95)+v*M*x],-v,w,.046,.006,0,2,1.1)}const C=new T.BufferGeometry;return C.setAttribute("position",new T.Float32BufferAttribute(r,3)),C.setAttribute("uv",new T.Float32BufferAttribute(e,2)),C.setAttribute("aPart",new T.Float32BufferAttribute(u,1)),C.setAttribute("aShade",new T.Float32BufferAttribute(l,1)),C.setIndex(n),C.computeVertexNormals(),d.push(n.length),d.slice(1).map((a,o)=>{const w=d[o],v=new T.BufferGeometry;for(const[h,m]of Object.entries(C.attributes))v.setAttribute(h,m);v.setIndex(C.index),v.setDrawRange(w,a-w);const M=C.attributes.position.array;let x=1/0,S=-1/0,k=0;for(let h=w;h<a;h++){const m=3*n[h];x=min(x,M[m+1]),S=max(S,M[m+1]),k=max(k,M[m]*M[m]+M[m+2]*M[m+2])}return{band:v,low:x,high:S,radius:sqrt(k)}})}const treeVert=`attribute float aPart,aShade;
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
}`,treeModels=Array.from({length:8},(c,z)=>{const D=treeBoughTexture(31249+z*7919),f=new T.ShaderMaterial({...horizonBlend,side:T.DoubleSide,uniforms:{...uniforms,map:{value:D}},vertexShader:treeVert,fragmentShader:treeFrag});return(touchDisplay?[0,1,2,3,4]:[0,1,2]).map(t=>{const b=[800,400,160,800,800][t];return treeGeometry(z,t>=3?0:t,t>=3,t===4).map(({band:U,low:r,high:e,radius:u})=>{const l=new T.InstancedMesh(U,f,b),n=new T.InstancedBufferAttribute(new Int16Array(b*2),2,!0);return U.setAttribute("aFade",n.setUsage(T.DynamicDrawUsage)),l.instanceMatrix.setUsage(T.DynamicDrawUsage),l.renderOrder=t>=3?1:(3-t)*.25,l.frustumCulled=!1,l.count=0,scene.add(l),{mesh:l,low:r,high:e,radius:u}})})}),forest=[],treeFrustum=new T.Frustum,treeProjection=new T.Matrix4,forestGroups=[],groupTrees=16;let treeCount=0,forestCos=1,forestSin=0,previousMain=!1;function beginForest(c,z){treeCount=0,forestCos=c,forestSin=z,previousMain=!1}function placeTree(c,z,D,f,t,b,U,r){const e=forest[treeCount]??={id:treeCount,matrix:new T.Matrix4,bounds:new T.Box3},u=forestGroups[Math.floor(treeCount/groupTrees)]??=new T.Box3;treeCount%groupTrees===0&&u.makeEmpty(),treeCount++,e.x=z,e.y=D,e.z=f,e.rot=U,e.ready=!1;const l=1-smoothSnow((Math.hypot(z,f)-38)/58);let n=0,y=0;if(l>0){const V=snowAir.time,A=U-yaw+b*.31,E=.76+.16*sin(1.43*V+A)+.08*sin(2.62*V+A*3),X=l*E*min(b,10);n=X*clamp(snowAir.heavyX*.0028,-.036,.036),y=X*clamp(snowAir.heavyS*.0028,-.036,.036)}e.bend=n,e.bendZ=y,e.sweep=Math.hypot(n,y);const P=t*1.35+e.sweep;e.bounds.min.set(z-P,D-.1*b,f-P),e.bounds.max.set(z+P,D+1.02*b,f+P),u.union(e.bounds),e.models=treeModels[c],e.radius=t,e.height=b,e.horizonFade=r}function prepareTree(c){const{x:z,y:D,z:f,rot:t,bend:b,bendZ:U,radius:r,height:e}=c,u=sin(t*.5),l=cos(t*.5),n=(1-u*(u+u))*r,y=l*(u+u)*r;c.matrix.set(n,b*forestCos-U*forestSin,y,z,0,e,0,D,-y,-b*forestSin-U*forestCos,n,f,0,0,0,1),c.range=Math.hypot(z,f),c.distance=c.range/clamp(e*.14,.38,1),c.ready=!0}const treeMeshes=treeModels.flat(2).map(c=>c.mesh),treePlanes=new Float64Array(6);function addTreeInstance(c,z,D){const f=c.matrix.elements;for(const{mesh:t,low:b,high:U,radius:r}of c.models[z]){const e=c.radius*r+c.sweep;let u=!0;for(let n=0;n<6;n++){const y=treeFrustum.planes[n],P=y.normal,V=P.y>=0?U:b;if(P.x*f[12]+P.y*(f[13]+c.height*V)+P.z*f[14]+y.constant+e*treePlanes[n]<-.001){u=!1;break}}if(!u)continue;const l=t.userData;if(previousMain){if(t.count<l.previous&&l.order[t.count]===c.id){t.count++;continue}l.order[t.count]=c.id,l.first=min(l.first,t.count)}t.geometry.attributes.aFade.setXY(t.count,D,c.horizonFade),t.setMatrixAt(t.count++,c.matrix)}}scene.onBeforeRender=(c,z,D)=>{treeProjection.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),treeFrustum.setFromProjectionMatrix(treeProjection),clipLandscape(D,treeFrustum),clipSnow(treeProjection);for(let r=0;r<6;r++){const e=treeFrustum.planes[r].normal;treePlanes[r]=Math.hypot(e.x,e.z)}const f=touchDisplay&&cfg.preset<2,t=(cfg.preset===1?112:91)-25*beamUniforms.snowDensity.value,b=D===camera?[.72,1,1.22][cfg.preset]:.34,U=D===camera&&camera.userData.stereo;for(const r of treeMeshes){const e=r.userData;U&&(e.order??=new Uint32Array(r.instanceMatrix.count),e.previous=previousMain?r.count:0,e.first=1/0),r.count=0}previousMain=U;for(let r=0;r<treeCount;r++){if(r%groupTrees===0&&!treeFrustum.intersectsBox(forestGroups[r/groupTrees])){r+=groupTrees-1;continue}const e=forest[r];if(!treeFrustum.intersectsBox(e.bounds))continue;if(e.ready||prepareTree(e),D.userData.mobileMirror){addTreeInstance(e,4,0);continue}if(f){if(e.range>t){const P=min(1,(e.range-t)/12);P<1&&addTreeInstance(e,3,P),addTreeInstance(e,4,P<1?-P:0);continue}const y=D===camera?clamp((e.distance-(cfg.preset===1?25:17))/6,0,1):1;y<1&&addTreeInstance(e,0,y),y>0&&addTreeInstance(e,3,y<1?-y:0);continue}const u=e.distance/b,l=u<17?2:u<40?1:0,n=l===2?(u-14)/3:l===1?(u-34)/6:0;l>0&&n>0&&addTreeInstance(e,l-1,-n),addTreeInstance(e,l,max(0,n))}for(const r of treeMeshes)if(r.visible=r.count>0,r.visible){const e=U?r.userData.first:0;if(e>=r.count)continue;const u=r.count-e,l=r.geometry.attributes.aFade;l.clearUpdateRanges(),l.addUpdateRange(e*2,u*2),l.needsUpdate=!0,r.instanceMatrix.clearUpdateRanges(),r.instanceMatrix.addUpdateRange(e*16,u*16),r.instanceMatrix.needsUpdate=!0}};const beamShadows=(()=>{const c=new T.PerspectiveCamera(60,2.6,.24,228),z=beamUniforms;c.layers.set(6);const D=[],f=[],t=new Map,b={side:T.DoubleSide,colorWrite:!1},U=new T.MeshDepthMaterial(b),r="void main(){gl_FragColor=vec4(1.);}",e=new T.ShaderMaterial({...b,fragmentShader:r,uniforms:{sections:uniforms.sections},vertexShader:sectionGLSL+`
  attribute vec4 snowMark;
  attribute float settled;
  void main(){
   gl_Position=projectionMatrix*modelViewMatrix*vec4(bendRoad(sectionFrame(),position+vec3(0.,snowMark.x+settled,0.)),1.);
  }`});function u(n,y){n.layers.enable(6),f.push({mesh:n,material:y})}u(coarseMesh,e),u(detailMesh,e);for(const n of batches)n.material.depthWrite&&u(n,U);for(const n of treeMeshes){const y=n.material.uniforms.map;t.has(y)||t.set(y,new T.ShaderMaterial({...b,uniforms:{map:y},vertexShader:treeVert,fragmentShader:`
    uniform sampler2D map;
    varying vec2 v;
    varying float vPart;
    flat varying float horizon;
    void main(){
     // Thin the shadow with the crown. Anchor coverage to branch UVs.
     if(horizon>0.&&fract(dot(floor(v*128.),vec2(.75488,.56984)))<horizon)discard;
     if(vPart<.5&&texture2D(map,v).a<.32)discard;
     gl_FragColor=vec4(1.);
    }`})),u(n,t.get(y))}function l(){const n=z.beamMaps.value=touchDisplay?+(cfg.preset===2):cfg.preset;if(!n)return;const y=n===2?1280:800,P=n===2?512:320;z.beamPixel.value.set(1/y,1/P);const V=renderer.getRenderTarget();try{for(const A of f)A.original=A.mesh.material,A.mesh.material=A.material;for(let A=0;A<n;A++){if(!D[A]){const X=D[A]=new T.WebGLRenderTarget(y,P);X.depthTexture=new T.DepthTexture(y,P,T.UnsignedIntType)}const E=D[A];E.setSize(y,P),c.quaternion.copy(bodyRotation),c.position.set(n===1?0:A?.616:-.616,.648,-1.91).applyQuaternion(bodyRotation),c.updateMatrixWorld(),(A?z.beamClipB:z.beamClipA).value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),renderer.setRenderTarget(E),renderer.clear(),renderer.render(scene,c),(A?z.beamDepthB:z.beamDepthA).value=E.depthTexture}}finally{for(const A of f)A.mesh.material=A.original;renderer.setRenderTarget(V)}}return{draw:l}})();
