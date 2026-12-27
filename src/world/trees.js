function treeBoughTexture(r){const d=surface(448,896),t=rng(r),b=Math.PI;d.lineCap="round",d.lineJoin="round";const F=35,a=891,e=448*.5,v=(t()-.5)*448*.085,f=o=>e+v*Math.sin(b*o)*(.58+.42*o),n=o=>a+(F-a)*o,y=o=>Math.pow(Math.sin(b*Math.min(1,.075+.9*o)),.6),P=(o,h,w)=>o+(h-o)*w,V=o=>o<0?0:o>1?1:o;function z(o,h,w,i,N,_,K){d.globalAlpha=K,d.strokeStyle=_,d.lineWidth=N,d.beginPath(),d.moveTo(o,h),d.lineTo(w,i),d.stroke()}function G(o,h,w,i,N,_,K){const R=V(_+(t()-.5)*.34),tt=K&&t()<K?.35+.65*t():0,it=Math.cos(w),c=Math.sin(w),s=o+it*i,x=h+c*i,u=o+it*i*.14,A=h+c*i*.14,m=V(R*.52+(t()-.5)*.22);z(o,h,s,x,N*2.05,"rgb("+Math.round(14+24*m)+","+Math.round(23+29*m)+","+Math.round(24+29*m)+")",.94);const S=Math.round(36+52*R+90*tt),j=Math.round(52+58*R+84*tt),l=Math.round(51+57*R+86*tt);z(u,A,s,x,N,"rgb("+S+","+j+","+l+")",.97)}function X(o,h,w,i){const N=1-i;return[N*N*o[0]+2*N*i*h[0]+i*i*w[0],N*N*o[1]+2*N*i*h[1]+i*i*w[1]]}function ot(o,h,w,i){const N=2*(1-i)*(h[0]-o[0])+2*i*(w[0]-h[0]),_=2*(1-i)*(h[1]-o[1])+2*i*(w[1]-h[1]);return Math.atan2(_,N)}function Q(o,h,w,i,N,_,K,R,tt){const it=Math.cos(w),c=Math.sin(w),s=[o,h],x=[o+it*i*.52,h+c*i*.52],u=[x[0]+Math.cos(w+N)*i*.5,x[1]+Math.sin(w+N)*i*.5];let A=s;for(let l=1;l<=6;l++){const g=l/6,k=X(s,x,u,g),U=P(5.2,1.25,g)*_;z(A[0],A[1],k[0],k[1],U,"rgb(40,37,33)",.95),A=k}if(R>0){const l=R>1?2+Math.floor(t()*2):1;for(let g=0;g<l;g++){const k=.22+.52*t(),U=X(s,x,u,k),L=ot(s,x,u,k),C=t()<.5?-1:1,p=i*(.23+.17*t());Q(U[0],U[1],L+C*(.62+.26*t()),p,-C*(.18+.16*t()),_*.86,K*.93-.04,R-1,tt)}}const m=Math.max(4,i/21);for(let l=m*.6;l<i*.96;l+=m*(.82+.36*t())){const g=l/i,k=X(s,x,u,g),U=ot(s,x,u,g),L=1-.22*g;for(const C of[-1,1]){if(t()<.1)continue;const p=t()<.36?2:1;for(let I=0;I<p;I++){const W=U+C*(.5+.38*t())+(t()-.5)*.16;G(k[0],k[1],W,(16+15*t())*L*_,(1.6+1.4*t())*_,V(K+(g-.5)*.28),tt)}}}const S=u,j=ot(s,x,u,1);for(let l=0;l<7;l++)G(S[0],S[1],j+(t()-.5)*1.5,(19+15*t())*_,(2.6+1.5*t())*_,K+.08,tt)}let Y=[f(0),n(0)];for(let o=1;o<=14;o++){const h=o/14,w=[f(h),n(h)],i=P(12.5,2.1,Math.pow(h,.72));z(Y[0],Y[1],w[0],w[1],i,"rgb(41,35,31)",.97),z(Y[0]-i*.2,Y[1],w[0]-i*.16,w[1],Math.max(1,i*.25),"rgb(89,79,67)",.35),Y=w}const at=29+Math.floor(t()*5),$=.09+.11*t();for(let o=0;o<at;o++){const h=Math.min(.975,Math.max(.025,(o+.55+(t()-.5)*.32)/at)),w=o%2?1:-1;if(t()<.05)continue;const i=Math.min(448*.46*y(h),n(h)-25),N=i*(.58+.46*t()),_=-b/2+w*(.9-.3*h+(t()-.5)*.15);Q(f(h),n(h),_,N,-w*(.15+.17*t()),.9+.22*t(),.39+.32*h+.24*t(),1,$)}for(let o=.03;o<.98;o+=.018+.012*t())for(const h of[-1,1])if(t()<.78){const w=-b/2+h*(.55+.38*t())+v/448*.3,i=f(o),N=n(o);G(i,N,w,17+13*t(),2.6+1.3*t(),.46+.26*t(),$)}for(let o=0;o<12;o++)G(f(.985),n(.985),-b/2+(t()-.5)*1.55,20+15*t(),2.6+1.6*t(),.64+.2*t(),$);d.globalAlpha=1;const rt=surface(128,256);rt.drawImage(d.canvas,0,0,128,256);const nt=tex(rt);return nt.magFilter=T.NearestFilter,nt.anisotropy=2,nt.needsUpdate=!0,nt}function treeGeometry(r,M,D=!1,d=!1){const t=rng(20912+r*7919),b=M===2,F=M===0,a=[],e=[],v=[],f=[],n=[],y=0,P=1,V=2;function z(c,s,x,u,A,m,S){return a.push(c,s,x),e.push(u,A),v.push(m),f.push(S),v.length-1}function G(c,s,x,u){n.push(c,s,x,s,u,x)}const X=(t()-.5)*.11,ot=(t()-.5)*.11,Q=c=>sin(Math.PI*c*.82),Y=D?4:[6,9,14][M],at=D?[0,.24,.7,1]:[0,.035,.11,.24,.46,.7,.88,1];for(let c=0;c<at.length;c++){const s=at[c],x=.052*(1-s)**.8+.003+.022*Math.exp(-52*s);for(let u=0;u<=Y;u++){const A=u*tau/Y,m=x*(1+.055*cos(5*A+s*7)+.035*sin(3*A-s*12)),S=z(X*Q(s)+m*cos(A),s,ot*Q(s)+m*sin(A),u/Y,s,V,(.56+.34*Math.exp(-s*11))*(c===0?.45:1));u&&c&&G(S-Y-1,S-Y-2,S,S-1)}}function $(c,s,x,u,A,m,S,j){const l=F?2:3;for(let g=0;g<=S;g++){const k=g/S,[U,L,C]=c(k),p=u*(1.12-.32*k);for(let I=0;I<l;I++){const W=I*2/(l-1)-1,st=(m*W-A*(F?.35:abs(W)))*(.6+.4*sin(Math.PI*k)),J=z(U+s*p*W,L+st,C+x*p*W,I/(l-1),k,y,j*(.49+.51*k+.12*abs(W)));g&&I&&G(J-l-1,J-l,J-1,J)}}}function rt(c,s,x,u,A,m,S,j,l,g,k){const U=k?4:[3,5,8][M],L=k?5:[3,5,6][M];let C=0;for(let p=0;p<=U;p++){const I=p/U,W=u+(A-u)*I,[st,J,ft]=c(W),dt=Math.pow(sin(Math.PI*I),.38),ut=m*dt*(1.025+.28*sin(14*I+l)+.19*cos(25*I-l)),ht=S*dt*(.97+.25*cos(15*I+l)+.15*sin(32*I+l)),Z=v.length;for(let E=0;E<(p===0||p===U?1:L);E++){const q=E*tau/L,B=sin(q),H=p===0||p===U?0:cos(q),O=ut*(B*(1+.22*sin(23*I+l+3*q))+.24*cos(l+10*I)),ct=ht*(.16+.81*H+.16*sin(19*I+l+2*q))+O*j;z(st+O*s,J+ct,ft+O*x,H,W,P,g*(.57+.43*W+.09*H))}if(p)for(let E=0;E<L;E++){const q=(E+1)%L;p===1?n.push(C,Z+q,Z+E):p===U?n.push(C+E,C+q,Z):G(C+E,C+q,Z+E,Z+q)}C=Z}}function nt(c,s,x,u){for(let m=0;m<=4;m++){const S=m*.21,[j,l,g]=c(S),k=.012*u*(1-.91*S),U=v.length;for(let L=0;L<5;L++){const C=tau*L/5,p=k*sin(C);z(j+p*s,l+k*.23*cos(C),g+p*x,L/5,S,V,.52+.2*S);const I=(L+1)%5;m&&G(U-5+L,U-5+I,U+L,U+I)}}}const o=[0],h=15+Math.floor(4*t()),w=.095+.073*t(),i=.63+.31*t(),N=.052+.044*t(),_=.68+.24*t();let K=t()*tau;for(let c=0;c<h;c++){c&&!F&&c%(b?4:7)===0&&h-c>=3&&o.push(n.length);const s=c/(h-1),x=w+(.978-w)*s,u=(1-.985*s)**_*(.87+.16*sin(Math.PI*min(1,s*2+.1))),A=Math.round(10-4*s+2*t());K+=2.4+(t()-.5)*.8;for(let m=0;m<A;m++){let Z=function(B){const H=p*B,O=I*B*B;return[L+j*H+g*O,U+ut*B-dt*B*(1.44-.44*B)+ht*B**5,C+l*H+k*O]};var tt=Z;if(t()<.07)continue;const S=K+(m+.6*t())*tau/A,j=cos(S),l=sin(S),g=-l,k=j,U=x+(t()-.5)*(.043-.03*s),L=X*Q(U),C=ot*Q(U),p=u*(.64+.46*t()),I=p*(t()-.5)*.29,W=p*(.255+.091*t()),st=(t()-.5)*.09,J=t()<i+.09*s,ft=J?.7+.5*t():.4,dt=p*N*(1-.75*s)*ft*(.58+.81*t()),ut=p*(.012+.14*s*s+(t()-.5)*.05),ht=p*(.006+.021*t()),E=(.79+.27*t())*(.89+.16*s);if(D){const B=c*3+m+r&7;if(d?B===0:!(B&1)){const O=(B+c+r&2?1:-1)*p*(d?.126:.081)*(.84+.16*cos(S*3));$(Z,g,k,W*(d?2.15:1.35),.038*p,O,1,E)}}else $(Z,g,k,W,.038*p,st*W,[2,3,4][M],E);if(b&&p>.22&&nt(Z,g,k,p),J){const B=.07+.26*t(),H=.79+.18*t(),O=W*(.37+.29*t()),ct=(.012+.016*t())*Math.pow(p,.72)*ft,pt=t()*tau;D||rt(Z,g,k,B,H,O,ct,st,pt,E,!1)}if(F||p<.14)continue;const q=rng(18348+r*9887+c*301+m*31);for(let B=0;B<8;B++){let vt=function(lt){return[ct+mt*et*lt,pt-Mt*lt*(1.55-.55*lt)+zt*lt**4,wt+gt*et*lt]};var it=vt;const H=B%2?1:-1,O=.17+.079*B+.07*q(),[ct,pt,wt]=Z(O),et=p*(.23+.19*q())*(1-.35*O),xt=S+H*(.58+.67*q()),mt=cos(xt),gt=sin(xt),Mt=et*(.046+.142*q()),zt=et*.075*q(),bt=et*(.33+.13*q()),yt=E*(.7+.36*q()),Tt=J&&q()<.7,At=q()*tau;(b?B===2||B===5:B%4<2)||($(vt,-gt,mt,bt,et*.048,H*et*.015,b?2:1,yt),Tt&&b&&rt(vt,-gt,mt,.03,.87,bt*.63,.041*et,0,At,yt,!0))}}}for(let c=0;c<(d?0:6);c++){const s=c*tau/6,x=cos(s),u=sin(s),A=.024+.041*t();$(m=>[X*Q(.95)+x*A*m,.934+.073*m,ot*Q(.95)+u*A*m],-u,x,.046,.006,0,2,1.1)}const R=new T.BufferGeometry;return R.setAttribute("position",new T.Float32BufferAttribute(a,3)),R.setAttribute("uv",new T.Float32BufferAttribute(e,2)),R.setAttribute("aPart",new T.Float32BufferAttribute(v,1)),R.setAttribute("aShade",new T.Float32BufferAttribute(f,1)),R.setIndex(n),R.computeVertexNormals(),o.push(n.length),o.slice(1).map((c,s)=>{const x=o[s],u=new T.BufferGeometry;for(const[l,g]of Object.entries(R.attributes))u.setAttribute(l,g);u.setIndex(R.index),u.setDrawRange(x,c-x);const A=R.attributes.position.array;let m=1/0,S=-1/0,j=0;for(let l=x;l<c;l++){const g=3*n[l];m=min(m,A[g+1]),S=max(S,A[g+1]),j=max(j,A[g]*A[g]+A[g+2]*A[g+2])}return{band:u,low:m,high:S,radius:sqrt(j)}})}const treeVert=`attribute float aPart,aShade;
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
  float frost=floor(4.*smoothstep(.46,.79,patches+.34*a.r+.065*N.y)+.5)*.25;
  albedo=mix(a.rgb*vec3(.53,.87,.94),vec3(.7,.82,.96),frost*.94);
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
  float crust=smoothstep(.38,.51,cover);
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
 vec3 light=vec3(.198,.271,.356)*sky*(1.-.39*forestShade)+vec3(.096,.124,.18)*silver;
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
 albedo=floor(albedo*7.+.5)/7.;
 vec3 color=(light*albedo+vec3(.22,.17,.1)*glint)*vShade;
 float distanceToEye=length(pos.xz);
 float haze=smoothstep(3.,127.-34.*snowDensity,distanceToEye);
 vec3 mist=nightFog*(.79+.092*snowDensity-.07*smoothstep(2.,14.,pos.y));
 gl_FragColor=vec4(mix(color,mist,haze)+.74*direct*albedo*vShade,1.-horizon);
}`,treeModels=Array.from({length:8},(r,M)=>{const D=treeBoughTexture(31249+M*7919),d=new T.ShaderMaterial({...horizonBlend,side:T.DoubleSide,uniforms:{...uniforms,map:{value:D}},vertexShader:treeVert,fragmentShader:treeFrag});return(touchDisplay?[0,1,2,3,4]:[0,1,2]).map(t=>{const b=[800,400,160,800,800][t];return treeGeometry(M,t>=3?0:t,t>=3,t===4).map(({band:F,low:a,high:e,radius:v})=>{const f=new T.InstancedMesh(F,d,b),n=new T.InstancedBufferAttribute(new Int16Array(b*2),2,!0);return F.setAttribute("aFade",n.setUsage(T.DynamicDrawUsage)),f.instanceMatrix.setUsage(T.DynamicDrawUsage),f.renderOrder=t>=3?1:(3-t)*.25,f.frustumCulled=!1,f.count=0,scene.add(f),{mesh:f,low:a,high:e,radius:v}})})}),forest=[],treeFrustum=new T.Frustum,treeProjection=new T.Matrix4,forestGroups=[],groupTrees=16;let treeCount=0,forestCos=1,forestSin=0,previousMain=!1;function beginForest(r,M){treeCount=0,forestCos=r,forestSin=M,previousMain=!1}function placeTree(r,M,D,d,t,b,F,a){const e=forest[treeCount]??={id:treeCount,matrix:new T.Matrix4,bounds:new T.Box3},v=forestGroups[Math.floor(treeCount/groupTrees)]??=new T.Box3;treeCount%groupTrees===0&&v.makeEmpty(),treeCount++,e.x=M,e.y=D,e.z=d,e.rot=F,e.ready=!1;const f=1-smoothSnow((Math.hypot(M,d)-38)/58);let n=0,y=0;if(f>0){const V=snowAir.time,z=F-yaw+b*.31,G=.76+.16*sin(1.43*V+z)+.08*sin(2.62*V+z*3),X=f*G*min(b,10);n=X*clamp(snowAir.heavyX*.0028,-.036,.036),y=X*clamp(snowAir.heavyS*.0028,-.036,.036)}e.bend=n,e.bendZ=y,e.sweep=Math.hypot(n,y);const P=t*1.35+e.sweep;e.bounds.min.set(M-P,D-.1*b,d-P),e.bounds.max.set(M+P,D+1.02*b,d+P),v.union(e.bounds),e.models=treeModels[r],e.radius=t,e.height=b,e.horizonFade=a}function prepareTree(r){const{x:M,y:D,z:d,rot:t,bend:b,bendZ:F,radius:a,height:e}=r,v=sin(t*.5),f=cos(t*.5),n=(1-v*(v+v))*a,y=f*(v+v)*a;r.matrix.set(n,b*forestCos-F*forestSin,y,M,0,e,0,D,-y,-b*forestSin-F*forestCos,n,d,0,0,0,1),r.range=Math.hypot(M,d),r.distance=r.range/clamp(e*.14,.38,1),r.ready=!0}const treeMeshes=treeModels.flat(2).map(r=>r.mesh),treePlanes=new Float64Array(6);function addTreeInstance(r,M,D){const d=r.matrix.elements;for(const{mesh:t,low:b,high:F,radius:a}of r.models[M]){const e=r.radius*a+r.sweep;let v=!0;for(let n=0;n<6;n++){const y=treeFrustum.planes[n],P=y.normal,V=P.y>=0?F:b;if(P.x*d[12]+P.y*(d[13]+r.height*V)+P.z*d[14]+y.constant+e*treePlanes[n]<-.001){v=!1;break}}if(!v)continue;const f=t.userData;if(previousMain){if(t.count<f.previous&&f.order[t.count]===r.id){t.count++;continue}f.order[t.count]=r.id,f.first=min(f.first,t.count)}t.geometry.attributes.aFade.setXY(t.count,D,r.horizonFade),t.setMatrixAt(t.count++,r.matrix)}}scene.onBeforeRender=(r,M,D)=>{treeProjection.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),treeFrustum.setFromProjectionMatrix(treeProjection),clipLandscape(D,treeFrustum),clipSnow(treeProjection);for(let a=0;a<6;a++){const e=treeFrustum.planes[a].normal;treePlanes[a]=Math.hypot(e.x,e.z)}const d=touchDisplay&&cfg.preset<2,t=(cfg.preset===1?112:91)-25*beamUniforms.snowDensity.value,b=D===camera?[.72,1,1.22][cfg.preset]:.34,F=D===camera&&camera.userData.stereo;for(const a of treeMeshes){const e=a.userData;F&&(e.order??=new Uint32Array(a.instanceMatrix.count),e.previous=previousMain?a.count:0,e.first=1/0),a.count=0}previousMain=F;for(let a=0;a<treeCount;a++){if(a%groupTrees===0&&!treeFrustum.intersectsBox(forestGroups[a/groupTrees])){a+=groupTrees-1;continue}const e=forest[a];if(!treeFrustum.intersectsBox(e.bounds))continue;if(e.ready||prepareTree(e),D.userData.mobileMirror){addTreeInstance(e,4,0);continue}if(d){if(e.range>t){const P=min(1,(e.range-t)/12);P<1&&addTreeInstance(e,3,P),addTreeInstance(e,4,P<1?-P:0);continue}const y=D===camera?clamp((e.distance-(cfg.preset===1?25:17))/6,0,1):1;y<1&&addTreeInstance(e,0,y),y>0&&addTreeInstance(e,3,y<1?-y:0);continue}const v=e.distance/b,f=v<26?1:0,n=f===1?(v-20)/6:0;f>0&&n>0&&addTreeInstance(e,f-1,-n),addTreeInstance(e,f,max(0,n))}for(const a of treeMeshes)if(a.visible=a.count>0,a.visible){const e=F?a.userData.first:0;if(e>=a.count)continue;const v=a.count-e,f=a.geometry.attributes.aFade;f.clearUpdateRanges(),f.addUpdateRange(e*2,v*2),f.needsUpdate=!0,a.instanceMatrix.clearUpdateRanges(),a.instanceMatrix.addUpdateRange(e*16,v*16),a.instanceMatrix.needsUpdate=!0}};const beamShadows=(()=>{const r=new T.PerspectiveCamera(60,2.6,.24,228),M=beamUniforms;r.layers.set(6);const D=[],d=[],t=new Map,b={side:T.DoubleSide,colorWrite:!1},F=new T.MeshDepthMaterial(b),a="void main(){gl_FragColor=vec4(1.);}",e=new T.ShaderMaterial({...b,fragmentShader:a,uniforms:{sections:uniforms.sections},vertexShader:sectionGLSL+`
  attribute vec4 snowMark;
  attribute float settled;
  void main(){
   gl_Position=projectionMatrix*modelViewMatrix*vec4(bendRoad(sectionFrame(),position+vec3(0.,snowMark.x+settled,0.)),1.);
  }`});function v(n,y){n.layers.enable(6),d.push({mesh:n,material:y})}v(coarseMesh,e),v(detailMesh,e);for(const n of batches)n.material.depthWrite&&v(n,F);for(const n of treeMeshes){const y=n.material.uniforms.map;t.has(y)||t.set(y,new T.ShaderMaterial({...b,uniforms:{map:y},vertexShader:treeVert,fragmentShader:`
    uniform sampler2D map;
    varying vec2 v;
    varying float vPart;
    flat varying float horizon;
    void main(){
     // Thin the shadow with the crown. Anchor coverage to branch UVs.
     if(horizon>0.&&fract(dot(floor(v*128.),vec2(.75488,.56984)))<horizon)discard;
     if(vPart<.5&&texture2D(map,v).a<.32)discard;
     gl_FragColor=vec4(1.);
    }`})),v(n,t.get(y))}function f(){const n=M.beamMaps.value=touchDisplay?+(cfg.preset===2):cfg.preset;if(!n)return;const y=n===2?1280:800,P=n===2?512:320;M.beamPixel.value.set(1/y,1/P);const V=renderer.getRenderTarget();try{for(const z of d)z.original=z.mesh.material,z.mesh.material=z.material;for(let z=0;z<n;z++){if(!D[z]){const X=D[z]=new T.WebGLRenderTarget(y,P);X.depthTexture=new T.DepthTexture(y,P,T.UnsignedIntType)}const G=D[z];G.setSize(y,P),r.quaternion.copy(bodyRotation),r.position.set(n===1?0:z?.616:-.616,.648,-1.91).applyQuaternion(bodyRotation),r.updateMatrixWorld(),(z?M.beamClipB:M.beamClipA).value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),renderer.setRenderTarget(G),renderer.clear(),renderer.render(scene,r),(z?M.beamDepthB:M.beamDepthA).value=G.depthTexture}}finally{for(const z of d)z.mesh.material=z.original;renderer.setRenderTarget(V)}}return{draw:f}})();
