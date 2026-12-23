function treeBoughTexture(z){const e=surface(448,896),t=rng(z),n=Math.PI;e.lineCap="round",e.lineJoin="round";const v=35,q=891,u=448*.5,D=(t()-.5)*448*.085,i=o=>u+D*Math.sin(n*o)*(.58+.42*o),m=o=>q+(v-q)*o,P=o=>Math.pow(Math.sin(n*Math.min(1,.075+.9*o)),.6),V=(o,f,x)=>o+(f-o)*x,X=o=>o<0?0:o>1?1:o;function w(o,f,x,s,N,W,E){e.globalAlpha=E,e.strokeStyle=W,e.lineWidth=N,e.beginPath(),e.moveTo(o,f),e.lineTo(x,s),e.stroke()}function H(o,f,x,s,N,W,E){const R=X(W+(t()-.5)*.34),tt=E&&t()<E?.35+.65*t():0,rt=Math.cos(x),c=Math.sin(x),a=o+rt*s,p=f+c*s,l=o+rt*s*.14,b=f+c*s*.14,g=X(R*.52+(t()-.5)*.22);w(o,f,a,p,N*2.05,"rgb("+Math.round(14+24*g)+","+Math.round(23+29*g)+","+Math.round(24+29*g)+")",.94);const y=Math.round(36+52*R+90*tt),_=Math.round(52+58*R+84*tt),r=Math.round(51+57*R+86*tt);w(l,b,a,p,N,"rgb("+y+","+_+","+r+")",.97)}function Q(o,f,x,s){const N=1-s;return[N*N*o[0]+2*N*s*f[0]+s*s*x[0],N*N*o[1]+2*N*s*f[1]+s*s*x[1]]}function J(o,f,x,s){const N=2*(1-s)*(f[0]-o[0])+2*s*(x[0]-f[0]),W=2*(1-s)*(f[1]-o[1])+2*s*(x[1]-f[1]);return Math.atan2(W,N)}function Z(o,f,x,s,N,W,E,R,tt){const rt=Math.cos(x),c=Math.sin(x),a=[o,f],p=[o+rt*s*.52,f+c*s*.52],l=[p[0]+Math.cos(x+N)*s*.5,p[1]+Math.sin(x+N)*s*.5];let b=a;for(let r=1;r<=6;r++){const d=r/6,M=Q(a,p,l,d),S=V(5.2,1.25,d)*W;w(b[0],b[1],M[0],M[1],S,"rgb(40,37,33)",.95),b=M}if(R>0){const r=R>1?2+Math.floor(t()*2):1;for(let d=0;d<r;d++){const M=.22+.52*t(),S=Q(a,p,l,M),I=J(a,p,l,M),j=t()<.5?-1:1,h=s*(.23+.17*t());Z(S[0],S[1],I+j*(.62+.26*t()),h,-j*(.18+.16*t()),W*.86,E*.93-.04,R-1,tt)}}const g=Math.max(4,s/21);for(let r=g*.6;r<s*.96;r+=g*(.82+.36*t())){const d=r/s,M=Q(a,p,l,d),S=J(a,p,l,d),I=1-.22*d;for(const j of[-1,1]){if(t()<.1)continue;const h=t()<.36?2:1;for(let k=0;k<h;k++){const C=S+j*(.5+.38*t())+(t()-.5)*.16;H(M[0],M[1],C,(16+15*t())*I*W,(1.6+1.4*t())*W,X(E+(d-.5)*.28),tt)}}}const y=l,_=J(a,p,l,1);for(let r=0;r<7;r++)H(y[0],y[1],_+(t()-.5)*1.5,(19+15*t())*W,(2.6+1.5*t())*W,E+.08,tt)}let $=[i(0),m(0)];for(let o=1;o<=14;o++){const f=o/14,x=[i(f),m(f)],s=V(12.5,2.1,Math.pow(f,.72));w($[0],$[1],x[0],x[1],s,"rgb(41,35,31)",.97),w($[0]-s*.2,$[1],x[0]-s*.16,x[1],Math.max(1,s*.25),"rgb(89,79,67)",.35),$=x}const ot=29+Math.floor(t()*5),at=.09+.11*t();for(let o=0;o<ot;o++){const f=Math.min(.975,Math.max(.025,(o+.55+(t()-.5)*.32)/ot)),x=o%2?1:-1;if(t()<.05)continue;const s=Math.min(448*.46*P(f),m(f)-25),N=s*(.58+.46*t()),W=-n/2+x*(.9-.3*f+(t()-.5)*.15);Z(i(f),m(f),W,N,-x*(.15+.17*t()),.9+.22*t(),.39+.32*f+.24*t(),1,at)}for(let o=.03;o<.98;o+=.018+.012*t())for(const f of[-1,1])if(t()<.78){const x=-n/2+f*(.55+.38*t())+D/448*.3,s=i(o),N=m(o);H(s,N,x,17+13*t(),2.6+1.3*t(),.46+.26*t(),at)}for(let o=0;o<12;o++)H(i(.985),m(.985),-n/2+(t()-.5)*1.55,20+15*t(),2.6+1.6*t(),.64+.2*t(),at);e.globalAlpha=1;const st=tex(e);return st.anisotropy=4,st.needsUpdate=!0,st}function treeGeometry(z,A,F=!1){const e=rng(20912+z*7919),t=A===2,n=A===0,v=[],q=[],u=[],D=[],i=[],m=0,P=1,V=2;function X(c,a,p,l,b,g,y){return v.push(c,a,p),q.push(l,b),u.push(g),D.push(y),u.length-1}function w(c,a,p,l){i.push(c,a,p,a,l,p)}const H=(e()-.5)*.11,Q=(e()-.5)*.11,J=c=>sin(Math.PI*c*.82),Z=F?4:[6,9,14][A],$=F?[0,.24,.7,1]:[0,.035,.11,.24,.46,.7,.88,1];for(let c=0;c<$.length;c++){const a=$[c],p=.052*(1-a)**.8+.003+.022*Math.exp(-52*a);for(let l=0;l<=Z;l++){const b=l*tau/Z,g=p*(1+.055*cos(5*b+a*7)+.035*sin(3*b-a*12)),y=X(H*J(a)+g*cos(b),a,Q*J(a)+g*sin(b),l/Z,a,V,(.56+.34*Math.exp(-a*11))*(c===0?.45:1));l&&c&&w(y-Z-1,y-Z-2,y,y-1)}}function ot(c,a,p,l,b,g,y,_){const r=n?2:3;for(let d=0;d<=y;d++){const M=d/y,[S,I,j]=c(M),h=l*(1.12-.32*M);for(let k=0;k<r;k++){const C=k*2/(r-1)-1,nt=(g*C-b*(n?.35:abs(C)))*(.6+.4*sin(Math.PI*M)),K=X(S+a*h*C,I+nt,j+p*h*C,k/(r-1),M,m,_*(.49+.51*M+.12*abs(C)));d&&k&&w(K-r-1,K-r,K-1,K)}}}function at(c,a,p,l,b,g,y,_,r,d,M){const S=M?5:[3,5,12][A],I=M?6:[3,5,8][A];let j=0;for(let h=0;h<=S;h++){const k=h/S,C=l+(b-l)*k,[nt,K,lt]=c(C),ft=Math.pow(sin(Math.PI*k),.38),dt=g*ft*(.87+.28*sin(14*k+r)+.19*cos(25*k-r)),ht=y*ft*(.86+.25*cos(15*k+r)+.15*sin(32*k+r)),G=u.length;for(let L=0;L<(h===0||h===S?1:I);L++){const B=L*tau/I,U=sin(B),O=h===0||h===S?0:cos(B),Y=dt*(U*(1+.22*sin(23*k+r+3*B))+.24*cos(r+10*k)),it=ht*(.16+.81*O+.16*sin(19*k+r+2*B))+Y*_;X(nt+Y*a,K+it,lt+Y*p,O,C,P,d*(.57+.43*C+.09*O))}if(h)for(let L=0;L<I;L++){const B=(L+1)%I;h===1?i.push(j,G+B,G+L):h===S?i.push(j+L,j+B,G):w(j+L,j+B,G+L,G+B)}j=G}}function st(c,a,p,l){for(let g=0;g<=4;g++){const y=g*.21,[_,r,d]=c(y),M=.012*l*(1-.91*y),S=u.length;for(let I=0;I<5;I++){const j=tau*I/5,h=M*sin(j);X(_+h*a,r+M*.23*cos(j),d+h*p,I/5,y,V,.52+.2*y);const k=(I+1)%5;g&&w(S-5+I,S-5+k,S+I,S+k)}}}const o=[0],f=17+Math.floor(4*e()),x=.095+.073*e(),s=.63+.31*e(),N=.052+.044*e(),W=.68+.24*e();let E=e()*tau;for(let c=0;c<f;c++){c&&!n&&c%(t?4:7)===0&&f-c>=3&&o.push(i.length);const a=c/(f-1),p=x+(.978-x)*a,l=(1-.985*a)**W*(.87+.16*sin(Math.PI*min(1,a*2+.1))),b=Math.round(10-4*a+2*e());E+=2.4+(e()-.5)*.8;for(let g=0;g<b;g++){let G=function(U){const O=h*U,Y=k*U*U;return[I+_*O+d*Y,S+dt*U-ft*U*(1.44-.44*U)+ht*U**5,j+r*O+M*Y]};var tt=G;if(e()<.07)continue;const y=E+(g+.6*e())*tau/b,_=cos(y),r=sin(y),d=-r,M=_,S=p+(e()-.5)*(.043-.03*a),I=H*J(S),j=Q*J(S),h=l*(.64+.46*e()),k=h*(e()-.5)*.29,C=h*(.23+.085*e()),nt=(e()-.5)*.09,K=e()<s+.09*a,lt=K?.7+.5*e():.4,ft=h*N*(1-.75*a)*lt*(.58+.81*e()),dt=h*(.012+.14*a*a+(e()-.5)*.05),ht=h*(.006+.021*e()),L=(.79+.27*e())*(.89+.16*a);if(F?c%2===0&&ot(G,d,M,C*1.35,.038*h,nt*C,1,L):ot(G,d,M,C,.038*h,nt*C,[2,3,5][A],L),t&&h>.22&&st(G,d,M,h),K){const U=.07+.26*e(),O=.79+.18*e(),Y=C*(.37+.29*e()),it=(.012+.016*e())*Math.pow(h,.72)*lt,ut=e()*tau;F||at(G,d,M,U,O,Y,it,nt,ut,L,!1)}if(n||h<.14)continue;const B=rng(18348+z*9887+c*301+g*31);for(let U=0;U<8;U++){let gt=function(ct){return[it+mt*et*ct,ut-wt*ct*(1.55-.55*ct)+Mt*ct**4,yt+pt*et*ct]};var rt=gt;const O=U%2?1:-1,Y=.17+.079*U+.07*B(),[it,ut,yt]=G(Y),et=h*(.23+.19*B())*(1-.35*Y),vt=y+O*(.58+.67*B()),mt=cos(vt),pt=sin(vt),wt=et*(.046+.142*B()),Mt=et*.075*B(),xt=et*(.33+.13*B()),bt=L*(.7+.36*B()),zt=K&&B()<.7,Tt=B()*tau;!t&&U%4<2||(ot(gt,-pt,mt,xt,et*.048,O*et*.015,t?2:1,bt),zt&&t&&at(gt,-pt,mt,.03,.87,xt*.63,.041*et,0,Tt,bt,!0))}}}for(let c=0;c<6;c++){const a=c*tau/6,p=cos(a),l=sin(a),b=.024+.041*e();ot(g=>[H*J(.95)+p*b*g,.934+.073*g,Q*J(.95)+l*b*g],-l,p,.046,.006,0,2,1.1)}const R=new T.BufferGeometry;return R.setAttribute("position",new T.Float32BufferAttribute(v,3)),R.setAttribute("uv",new T.Float32BufferAttribute(q,2)),R.setAttribute("aPart",new T.Float32BufferAttribute(u,1)),R.setAttribute("aShade",new T.Float32BufferAttribute(D,1)),R.setIndex(i),R.computeVertexNormals(),o.push(i.length),o.slice(1).map((c,a)=>{const p=o[a],l=new T.BufferGeometry;for(const[r,d]of Object.entries(R.attributes))l.setAttribute(r,d);l.setIndex(R.index),l.setDrawRange(p,c-p);const b=R.attributes.position.array;let g=1/0,y=-1/0,_=0;for(let r=p;r<c;r++){const d=3*i[r];g=min(g,b[d+1]),y=max(y,b[d+1]),_=max(_,b[d]*b[d]+b[d+2]*b[d+2])}return{band:l,low:g,high:y,radius:sqrt(_)}})}const treeVert=`attribute float aPart,aShade,aFade;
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
}`,treeModels=Array.from({length:8},(z,A)=>{const F=treeBoughTexture(31249+A*7919),e=new T.ShaderMaterial({...horizonBlend,side:T.DoubleSide,uniforms:{...uniforms,map:{value:F}},vertexShader:treeVert,fragmentShader:treeFrag});return(touchDisplay?[0,1,2,3]:[0,1,2]).map(t=>{const n=[800,400,160,800][t];return treeGeometry(A,t===3?0:t,t===3).map(({band:v,low:q,high:u,radius:D})=>{const i=new T.InstancedMesh(v,e,n),m=new T.InstancedBufferAttribute(new Float32Array(n),1);return v.setAttribute("aFade",m.setUsage(T.DynamicDrawUsage)),i.instanceMatrix.setUsage(T.DynamicDrawUsage),i.renderOrder=t===3?1:(3-t)*.25,i.frustumCulled=!1,i.count=0,scene.add(i),{mesh:i,low:q,high:u,radius:D}})})}),forest=[],treeFrustum=new T.Frustum,treeProjection=new T.Matrix4;let treeCount=0;function placeTree(z,A,F,e,t,n,v,q){const u=forest[treeCount]??={matrix:new T.Matrix4,bounds:new T.Box3};treeCount++,dummy.position.set(A,F,e),dummy.rotation.set(0,v,0),dummy.scale.set(t,n,t),dummy.updateMatrix(),u.matrix.copy(dummy.matrix);const D=1-smoothSnow((abs(e)-38)/58);let i=0;if(D>0){const P=snowAir.time,V=v-yaw+n*.31,X=.76+.16*sin(1.43*P+V)+.08*sin(2.62*P+V*3);i=D*X*clamp(snowAir.heavyX*.0028,-.036,.036)*min(n,10),u.matrix.elements[4]=i*cos(yaw),u.matrix.elements[6]=-i*sin(yaw)}u.sweep=abs(i);const m=t*1.35+u.sweep;u.bounds.min.set(A-m,F-.1*n,e-m),u.bounds.max.set(A+m,F+1.02*n,e+m),u.models=treeModels[z],u.radius=t,u.height=n,u.horizonFade=q,u.distance=Math.hypot(A,e)/clamp(n*.14,.38,1)}const treeMeshes=treeModels.flat(2).map(z=>z.mesh),treePlanes=new Float64Array(6);function addTreeInstance(z,A,F){const e=z.matrix.elements;for(const{mesh:t,low:n,high:v,radius:q}of z.models[A]){const u=z.radius*q+z.sweep;let D=!0;for(let i=0;i<6;i++){const m=treeFrustum.planes[i],P=m.normal,V=P.y>=0?v:n;if(P.x*e[12]+P.y*(e[13]+z.height*V)+P.z*e[14]+m.constant+u*treePlanes[i]<-.001){D=!1;break}}D&&(t.geometry.attributes.aFade.setX(t.count,F),t.setMatrixAt(t.count++,z.matrix))}}scene.onBeforeRender=(z,A,F)=>{treeProjection.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),treeFrustum.setFromProjectionMatrix(treeProjection),clipSnow(treeProjection);for(let n=0;n<6;n++){const v=treeFrustum.planes[n].normal;treePlanes[n]=Math.hypot(v.x,v.z)}const e=mobileLow(),t=F===camera?[.72,1,1.22][cfg.preset]:.34;for(const n of treeMeshes)n.count=0;for(let n=0;n<treeCount;n++){const v=forest[n];if(!treeFrustum.intersectsBox(v.bounds))continue;if(e){const i=F===camera?clamp((v.distance-17)/6,0,1):1;i<1&&addTreeInstance(v,0,i),i>0&&addTreeInstance(v,3,i<1?-i:2+v.horizonFade);continue}const q=v.distance/t,u=q<17?2:q<40?1:0,D=u===2?(q-14)/3:u===1?(q-34)/6:2+v.horizonFade;u>0&&D>0&&addTreeInstance(v,u-1,-D),addTreeInstance(v,u,max(0,D))}for(const n of treeMeshes)if(n.visible=n.count>0,n.visible){const v=n.geometry.attributes.aFade;v.clearUpdateRanges(),v.addUpdateRange(0,n.count),v.needsUpdate=!0,n.instanceMatrix.clearUpdateRanges(),n.instanceMatrix.addUpdateRange(0,n.count*16),n.instanceMatrix.needsUpdate=!0}};const beamShadows=(()=>{const z=new T.PerspectiveCamera(60,2.6,.24,228),A=beamUniforms;z.layers.set(6);const F=[],e=[],t=new Map,n={side:T.DoubleSide,colorWrite:!1},v=new T.MeshDepthMaterial(n),q="void main(){gl_FragColor=vec4(1.);}",u=new T.ShaderMaterial({...n,fragmentShader:q,vertexShader:`
  attribute vec4 snowMark;
  attribute float settled;
  void main(){
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position+vec3(0.,snowMark.x+settled,0.),1.);
  }`});function D(m,P){m.layers.enable(6),e.push({mesh:m,material:P})}D(coarseMesh,u),D(detailMesh,u);for(const m of batches)m.material.depthWrite&&D(m,v);for(const m of treeMeshes){const P=m.material.uniforms.map;t.has(P)||t.set(P,new T.ShaderMaterial({...n,uniforms:{map:P},vertexShader:treeVert,fragmentShader:`
    uniform sampler2D map;
    varying vec2 v;
    varying float vPart;
    void main(){
     if(vPart<.5&&texture2D(map,v).a<.32)discard;
     gl_FragColor=vec4(1.);
    }`})),D(m,t.get(P))}function i(){const m=A.beamMaps.value=cfg.preset;if(!m)return;const P=m===2?1280:800,V=m===2?512:320;A.beamPixel.value.set(1/P,1/V);const X=renderer.getRenderTarget();try{for(const w of e)w.original=w.mesh.material,w.mesh.material=w.material;for(let w=0;w<m;w++){if(!F[w]){const Q=F[w]=new T.WebGLRenderTarget(P,V);Q.depthTexture=new T.DepthTexture(P,V,T.UnsignedIntType)}const H=F[w];H.setSize(P,V),z.quaternion.copy(bodyRotation),z.position.set(m===1?0:w?.616:-.616,.648,-1.91).applyQuaternion(bodyRotation),z.updateMatrixWorld(),(w?A.beamClipB:A.beamClipA).value.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),renderer.setRenderTarget(H),renderer.clear(),renderer.render(scene,z),(w?A.beamDepthB:A.beamDepthA).value=H.depthTexture}}finally{for(const w of e)w.mesh.material=w.original;renderer.setRenderTarget(X)}}return{draw:i}})();
