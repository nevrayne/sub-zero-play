function treeBoughTexture(d){const h=surface(448,896),t=rng(d),b=Math.PI;h.lineCap="round",h.lineJoin="round";const s=35,r=891,c=448*.5,A=(t()-.5)*448*.085,m=n=>c+A*Math.sin(b*n)*(.58+.42*n),o=n=>r+(s-r)*n,M=n=>Math.pow(Math.sin(b*Math.min(1,.075+.9*n)),.6),V=(n,l,g)=>n+(l-n)*g,E=n=>n<0?0:n>1?1:n;function S(n,l,g,i,N,_,K){h.globalAlpha=K,h.strokeStyle=_,h.lineWidth=N,h.beginPath(),h.moveTo(n,l),h.lineTo(g,i),h.stroke()}function X(n,l,g,i,N,_,K){const O=E(_+(t()-.5)*.34),R=K&&t()<K?.35+.65*t():0,rt=Math.cos(g),it=Math.sin(g),a=n+rt*i,e=l+it*i,y=n+rt*i*.14,v=l+it*i*.14,w=E(O*.52+(t()-.5)*.22);S(n,l,a,e,N*2.05,"rgb("+Math.round(14+24*w)+","+Math.round(23+29*w)+","+Math.round(24+29*w)+")",.94);const x=Math.round(36+52*O+90*R),P=Math.round(52+58*O+84*R),k=Math.round(51+57*O+86*R);S(y,v,a,e,N,"rgb("+x+","+P+","+k+")",.97)}function Z(n,l,g,i){const N=1-i;return[N*N*n[0]+2*N*i*l[0]+i*i*g[0],N*N*n[1]+2*N*i*l[1]+i*i*g[1]]}function nt(n,l,g,i){const N=2*(1-i)*(l[0]-n[0])+2*i*(g[0]-l[0]),_=2*(1-i)*(l[1]-n[1])+2*i*(g[1]-l[1]);return Math.atan2(_,N)}function $(n,l,g,i,N,_,K,O,R){const rt=Math.cos(g),it=Math.sin(g),a=[n,l],e=[n+rt*i*.52,l+it*i*.52],y=[e[0]+Math.cos(g+N)*i*.5,e[1]+Math.sin(g+N)*i*.5];let v=a;for(let k=1;k<=6;k++){const f=k/6,u=Z(a,e,y,f),D=V(5.2,1.25,f)*_;S(v[0],v[1],u[0],u[1],D,"rgb(40,37,33)",.95),v=u}if(O>0){const k=O>1?2+Math.floor(t()*2):1;for(let f=0;f<k;f++){const u=.22+.52*t(),D=Z(a,e,y,u),q=nt(a,e,y,u),I=t()<.5?-1:1,U=i*(.23+.17*t());$(D[0],D[1],q+I*(.62+.26*t()),U,-I*(.18+.16*t()),_*.86,K*.93-.04,O-1,R)}}const w=Math.max(4,i/21);for(let k=w*.6;k<i*.96;k+=w*(.82+.36*t())){const f=k/i,u=Z(a,e,y,f),D=nt(a,e,y,f),q=1-.22*f;for(const I of[-1,1]){if(t()<.1)continue;const U=t()<.36?2:1;for(let p=0;p<U;p++){const B=D+I*(.5+.38*t())+(t()-.5)*.16;X(u[0],u[1],B,(16+15*t())*q*_,(1.6+1.4*t())*_,E(K+(f-.5)*.28),R)}}}const x=y,P=nt(a,e,y,1);for(let k=0;k<7;k++)X(x[0],x[1],P+(t()-.5)*1.5,(19+15*t())*_,(2.6+1.5*t())*_,K+.08,R)}let H=[m(0),o(0)];for(let n=1;n<=14;n++){const l=n/14,g=[m(l),o(l)],i=V(12.5,2.1,Math.pow(l,.72));S(H[0],H[1],g[0],g[1],i,"rgb(41,35,31)",.97),S(H[0]-i*.2,H[1],g[0]-i*.16,g[1],Math.max(1,i*.25),"rgb(89,79,67)",.35),H=g}const st=29+Math.floor(t()*5),tt=.09+.11*t();for(let n=0;n<st;n++){const l=Math.min(.975,Math.max(.025,(n+.55+(t()-.5)*.32)/st)),g=n%2?1:-1;if(t()<.05)continue;const i=Math.min(448*.46*M(l),o(l)-25),N=i*(.58+.46*t()),_=-b/2+g*(.9-.3*l+(t()-.5)*.15);$(m(l),o(l),_,N,-g*(.15+.17*t()),.9+.22*t(),.39+.32*l+.24*t(),1,tt)}for(let n=.03;n<.98;n+=.018+.012*t())for(const l of[-1,1])if(t()<.78){const g=-b/2+l*(.55+.38*t())+A/448*.3,i=m(n),N=o(n);X(i,N,g,17+13*t(),2.6+1.3*t(),.46+.26*t(),tt)}for(let n=0;n<12;n++)X(m(.985),o(.985),-b/2+(t()-.5)*1.55,20+15*t(),2.6+1.6*t(),.64+.2*t(),tt);h.globalAlpha=1;const at=tex(h);return at.anisotropy=4,at.needsUpdate=!0,at}function treeGeometry(d,z,F=!1,h=!1){const t=rng(20912+d*7919),b=z===2,s=z===0,r=[],c=[],A=[],m=[],o=[],M=0,V=1,E=2;function S(a,e,y,v,w,x,P){return r.push(a,e,y),c.push(v,w),A.push(x),m.push(P),A.length-1}function X(a,e,y,v){o.push(a,e,y,e,v,y)}const Z=(t()-.5)*.11,nt=(t()-.5)*.11,$=a=>sin(Math.PI*a*.82),H=F?4:[6,9,14][z],st=F?[0,.24,.7,1]:[0,.035,.11,.24,.46,.7,.88,1];for(let a=0;a<st.length;a++){const e=st[a],y=.052*(1-e)**.8+.003+.022*Math.exp(-52*e);for(let v=0;v<=H;v++){const w=v*tau/H,x=y*(1+.055*cos(5*w+e*7)+.035*sin(3*w-e*12)),P=S(Z*$(e)+x*cos(w),e,nt*$(e)+x*sin(w),v/H,e,E,(.56+.34*Math.exp(-e*11))*(a===0?.45:1));v&&a&&X(P-H-1,P-H-2,P,P-1)}}function tt(a,e,y,v,w,x,P,k){const f=s?2:3;for(let u=0;u<=P;u++){const D=u/P,[q,I,U]=a(D),p=v*(1.12-.32*D);for(let B=0;B<f;B++){const j=B*2/(f-1)-1,et=(x*j-w*(s?.35:abs(j)))*(.6+.4*sin(Math.PI*D)),Q=S(q+e*p*j,I+et,U+y*p*j,B/(f-1),D,M,k*(.49+.51*D+.12*abs(j)));u&&B&&X(Q-f-1,Q-f,Q-1,Q)}}}function at(a,e,y,v,w,x,P,k,f,u,D){const q=D?5:[3,5,12][z],I=D?6:[3,5,8][z];let U=0;for(let p=0;p<=q;p++){const B=p/q,j=v+(w-v)*B,[et,Q,ft]=a(j),dt=Math.pow(sin(Math.PI*B),.38),ht=x*dt*(.87+.28*sin(14*B+f)+.19*cos(25*B-f)),ut=P*dt*(.86+.25*cos(15*B+f)+.15*sin(32*B+f)),G=A.length;for(let W=0;W<(p===0||p===q?1:I);W++){const C=W*tau/I,L=sin(C),Y=p===0||p===q?0:cos(C),J=ht*(L*(1+.22*sin(23*B+f+3*C))+.24*cos(f+10*B)),ct=ut*(.16+.81*Y+.16*sin(19*B+f+2*C))+J*k;S(et+J*e,Q+ct,ft+J*y,Y,j,V,u*(.57+.43*j+.09*Y))}if(p)for(let W=0;W<I;W++){const C=(W+1)%I;p===1?o.push(U,G+C,G+W):p===q?o.push(U+W,U+C,G):X(U+W,U+C,G+W,G+C)}U=G}}function n(a,e,y,v){for(let x=0;x<=4;x++){const P=x*.21,[k,f,u]=a(P),D=.012*v*(1-.91*P),q=A.length;for(let I=0;I<5;I++){const U=tau*I/5,p=D*sin(U);S(k+p*e,f+D*.23*cos(U),u+p*y,I/5,P,E,.52+.2*P);const B=(I+1)%5;x&&X(q-5+I,q-5+B,q+I,q+B)}}}const l=[0],g=17+Math.floor(4*t()),i=.095+.073*t(),N=.63+.31*t(),_=.052+.044*t(),K=.68+.24*t();let O=t()*tau;for(let a=0;a<g;a++){a&&!s&&a%(b?4:7)===0&&g-a>=3&&l.push(o.length);const e=a/(g-1),y=i+(.978-i)*e,v=(1-.985*e)**K*(.87+.16*sin(Math.PI*min(1,e*2+.1))),w=Math.round(10-4*e+2*t());O+=2.4+(t()-.5)*.8;for(let x=0;x<w;x++){let G=function(L){const Y=p*L,J=B*L*L;return[I+k*Y+u*J,q+ht*L-dt*L*(1.44-.44*L)+ut*L**5,U+f*Y+D*J]};var rt=G;if(t()<.07)continue;const P=O+(x+.6*t())*tau/w,k=cos(P),f=sin(P),u=-f,D=k,q=y+(t()-.5)*(.043-.03*e),I=Z*$(q),U=nt*$(q),p=v*(.64+.46*t()),B=p*(t()-.5)*.29,j=p*(.23+.085*t()),et=(t()-.5)*.09,Q=t()<N+.09*e,ft=Q?.7+.5*t():.4,dt=p*_*(1-.75*e)*ft*(.58+.81*t()),ht=p*(.012+.14*e*e+(t()-.5)*.05),ut=p*(.006+.021*t()),W=(.79+.27*t())*(.89+.16*e);if(F?h?a%4===0&&x%2===0&&tt(G,u,D,j*2.15,.038*p,et*j,1,W):a%2===0&&tt(G,u,D,j*1.35,.038*p,et*j,1,W):tt(G,u,D,j,.038*p,et*j,[2,3,5][z],W),b&&p>.22&&n(G,u,D,p),Q){const L=.07+.26*t(),Y=.79+.18*t(),J=j*(.37+.29*t()),ct=(.012+.016*t())*Math.pow(p,.72)*ft,pt=t()*tau;F||at(G,u,D,L,Y,J,ct,et,pt,W,!1)}if(s||p<.14)continue;const C=rng(18348+d*9887+a*301+x*31);for(let L=0;L<8;L++){let vt=function(lt){return[ct+mt*ot*lt,pt-Mt*lt*(1.55-.55*lt)+zt*lt**4,wt+gt*ot*lt]};var it=vt;const Y=L%2?1:-1,J=.17+.079*L+.07*C(),[ct,pt,wt]=G(J),ot=p*(.23+.19*C())*(1-.35*J),xt=P+Y*(.58+.67*C()),mt=cos(xt),gt=sin(xt),Mt=ot*(.046+.142*C()),zt=ot*.075*C(),bt=ot*(.33+.13*C()),yt=W*(.7+.36*C()),Tt=Q&&C()<.7,At=C()*tau;!b&&L%4<2||(tt(vt,-gt,mt,bt,ot*.048,Y*ot*.015,b?2:1,yt),Tt&&b&&at(vt,-gt,mt,.03,.87,bt*.63,.041*ot,0,At,yt,!0))}}}for(let a=0;a<(h?0:6);a++){const e=a*tau/6,y=cos(e),v=sin(e),w=.024+.041*t();tt(x=>[Z*$(.95)+y*w*x,.934+.073*x,nt*$(.95)+v*w*x],-v,y,.046,.006,0,2,1.1)}const R=new T.BufferGeometry;return R.setAttribute("position",new T.Float32BufferAttribute(r,3)),R.setAttribute("uv",new T.Float32BufferAttribute(c,2)),R.setAttribute("aPart",new T.Float32BufferAttribute(A,1)),R.setAttribute("aShade",new T.Float32BufferAttribute(m,1)),R.setIndex(o),R.computeVertexNormals(),l.push(o.length),l.slice(1).map((a,e)=>{const y=l[e],v=new T.BufferGeometry;for(const[f,u]of Object.entries(R.attributes))v.setAttribute(f,u);v.setIndex(R.index),v.setDrawRange(y,a-y);const w=R.attributes.position.array;let x=1/0,P=-1/0,k=0;for(let f=y;f<a;f++){const u=3*o[f];x=min(x,w[u+1]),P=max(P,w[u+1]),k=max(k,w[u]*w[u]+w[u+2]*w[u+2])}return{band:v,low:x,high:P,radius:sqrt(k)}})}const treeVert=`attribute float aPart,aShade,aFade;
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
}`,treeModels=Array.from({length:8},(d,z)=>{const F=treeBoughTexture(31249+z*7919),h=new T.ShaderMaterial({...horizonBlend,side:T.DoubleSide,uniforms:{...uniforms,map:{value:F}},vertexShader:treeVert,fragmentShader:treeFrag});return(touchDisplay?[0,1,2,3,4]:[0,1,2]).map(t=>{const b=[800,400,160,800,800][t];return treeGeometry(z,t>=3?0:t,t>=3,t===4).map(({band:s,low:r,high:c,radius:A})=>{const m=new T.InstancedMesh(s,h,b),o=new T.InstancedBufferAttribute(new Float32Array(b),1);return s.setAttribute("aFade",o.setUsage(T.DynamicDrawUsage)),m.instanceMatrix.setUsage(T.DynamicDrawUsage),m.renderOrder=t>=3?1:(3-t)*.25,m.frustumCulled=!1,m.count=0,scene.add(m),{mesh:m,low:r,high:c,radius:A}})})}),forest=[],treeFrustum=new T.Frustum,treeProjection=new T.Matrix4,forestGroups=[],groupTrees=16;let treeCount=0,forestCos=1,forestSin=0;function beginForest(d,z){treeCount=0,forestCos=d,forestSin=z}function placeTree(d,z,F,h,t,b,s,r){const c=forest[treeCount]??={matrix:new T.Matrix4,bounds:new T.Box3},A=forestGroups[Math.floor(treeCount/groupTrees)]??=new T.Box3;treeCount%groupTrees===0&&A.makeEmpty(),treeCount++,c.x=z,c.y=F,c.z=h,c.rot=s,c.ready=!1;const m=1-smoothSnow((abs(h)-38)/58);let o=0;if(m>0){const V=snowAir.time,E=s-yaw+b*.31,S=.76+.16*sin(1.43*V+E)+.08*sin(2.62*V+E*3);o=m*S*clamp(snowAir.heavyX*.0028,-.036,.036)*min(b,10)}c.bend=o,c.sweep=abs(o);const M=t*1.35+c.sweep;c.bounds.min.set(z-M,F-.1*b,h-M),c.bounds.max.set(z+M,F+1.02*b,h+M),A.union(c.bounds),c.models=treeModels[d],c.radius=t,c.height=b,c.horizonFade=r}function prepareTree(d){const{x:z,y:F,z:h,rot:t,bend:b,radius:s,height:r}=d,c=sin(t*.5),A=cos(t*.5),m=(1-c*(c+c))*s,o=A*(c+c)*s;d.matrix.set(m,b*forestCos,o,z,0,r,0,F,-o,-b*forestSin,m,h,0,0,0,1),d.range=Math.hypot(z,h),d.distance=d.range/clamp(r*.14,.38,1),d.ready=!0}const treeMeshes=treeModels.flat(2).map(d=>d.mesh),treePlanes=new Float64Array(6);function addTreeInstance(d,z,F){const h=d.matrix.elements;for(const{mesh:t,low:b,high:s,radius:r}of d.models[z]){const c=d.radius*r+d.sweep;let A=!0;for(let m=0;m<6;m++){const o=treeFrustum.planes[m],M=o.normal,V=M.y>=0?s:b;if(M.x*h[12]+M.y*(h[13]+d.height*V)+M.z*h[14]+o.constant+c*treePlanes[m]<-.001){A=!1;break}}A&&(t.geometry.attributes.aFade.setX(t.count,F),t.setMatrixAt(t.count++,d.matrix))}}scene.onBeforeRender=(d,z,F)=>{treeProjection.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),treeFrustum.setFromProjectionMatrix(treeProjection),clipSnow(treeProjection);for(let s=0;s<6;s++){const r=treeFrustum.planes[s].normal;treePlanes[s]=Math.hypot(r.x,r.z)}const h=touchDisplay&&cfg.preset<2,t=(cfg.preset===1?112:91)-25*beamUniforms.snowDensity.value,b=F===camera?[.72,1,1.22][cfg.preset]:.34;for(const s of treeMeshes)s.count=0;for(let s=0;s<treeCount;s++){if(s%groupTrees===0&&!treeFrustum.intersectsBox(forestGroups[s/groupTrees])){s+=groupTrees-1;continue}const r=forest[s];if(!treeFrustum.intersectsBox(r.bounds))continue;if(r.ready||prepareTree(r),F.userData.mobileMirror){addTreeInstance(r,4,2+r.horizonFade);continue}if(h){if(r.range>t){const M=min(1,(r.range-t)/12);M<1&&addTreeInstance(r,3,M),addTreeInstance(r,4,M<1?-M:2+r.horizonFade);continue}const o=F===camera?clamp((r.distance-(cfg.preset===1?25:17))/6,0,1):1;o<1&&addTreeInstance(r,0,o),o>0&&addTreeInstance(r,3,o<1?-o:2+r.horizonFade);continue}const c=r.distance/b,A=c<17?2:c<40?1:0,m=A===2?(c-14)/3:A===1?(c-34)/6:2+r.horizonFade;A>0&&m>0&&addTreeInstance(r,A-1,-m),addTreeInstance(r,A,max(0,m))}for(const s of treeMeshes)if(s.visible=s.count>0,s.visible){const r=s.geometry.attributes.aFade;r.clearUpdateRanges(),r.addUpdateRange(0,s.count),r.needsUpdate=!0,s.instanceMatrix.clearUpdateRanges(),s.instanceMatrix.addUpdateRange(0,s.count*16),s.instanceMatrix.needsUpdate=!0}};const beamShadows=(()=>{const d=new T.PerspectiveCamera(60,2.6,.24,228),z=beamUniforms;d.layers.set(6);const F=[],h=[],t=new Map,b={side:T.DoubleSide,colorWrite:!1},s=new T.MeshDepthMaterial(b),r="void main(){gl_FragColor=vec4(1.);}",c=new T.ShaderMaterial({...b,fragmentShader:r,vertexShader:`
  attribute vec4 snowMark;
  attribute float settled;
  void main(){
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position+vec3(0.,snowMark.x+settled,0.),1.);
  }`});function A(o,M){o.layers.enable(6),h.push({mesh:o,material:M})}A(coarseMesh,c),A(detailMesh,c);for(const o of batches)o.material.depthWrite&&A(o,s);for(const o of treeMeshes){const M=o.material.uniforms.map;t.has(M)||t.set(M,new T.ShaderMaterial({...b,uniforms:{map:M},vertexShader:treeVert,fragmentShader:`
    uniform sampler2D map;
    varying vec2 v;
    varying float vPart;
    void main(){
     if(vPart<.5&&texture2D(map,v).a<.32)discard;
     gl_FragColor=vec4(1.);
    }`})),A(o,t.get(M))}function m(){const o=z.beamMaps.value=touchDisplay?+(cfg.preset===2):cfg.preset;if(!o)return;const M=o===2?1280:800,V=o===2?512:320;z.beamPixel.value.set(1/M,1/V);const E=renderer.getRenderTarget();try{for(const S of h)S.original=S.mesh.material,S.mesh.material=S.material;for(let S=0;S<o;S++){if(!F[S]){const Z=F[S]=new T.WebGLRenderTarget(M,V);Z.depthTexture=new T.DepthTexture(M,V,T.UnsignedIntType)}const X=F[S];X.setSize(M,V),d.quaternion.copy(bodyRotation),d.position.set(o===1?0:S?.616:-.616,.648,-1.91).applyQuaternion(bodyRotation),d.updateMatrixWorld(),(S?z.beamClipB:z.beamClipA).value.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse),renderer.setRenderTarget(X),renderer.clear(),renderer.render(scene,d),(S?z.beamDepthB:z.beamDepthA).value=X.depthTexture}}finally{for(const S of h)S.mesh.material=S.original;renderer.setRenderTarget(E)}}return{draw:m}})();
