function treeBoughTexture(S){const h=surface(448,896),t=rng(S),y=Math.PI;h.lineCap="round",h.lineJoin="round";const r=35,c=891,g=448*.5,z=(t()-.5)*448*.085,v=o=>g+z*Math.sin(y*o)*(.58+.42*o),n=o=>c+(r-c)*o,w=o=>Math.pow(Math.sin(y*Math.min(1,.075+.9*o)),.6),V=(o,i,u)=>o+(i-o)*u,J=o=>o<0?0:o>1?1:o;function A(o,i,u,s,N,_,K){h.globalAlpha=K,h.strokeStyle=_,h.lineWidth=N,h.beginPath(),h.moveTo(o,i),h.lineTo(u,s),h.stroke()}function X(o,i,u,s,N,_,K){const H=J(_+(t()-.5)*.34),U=K&&t()<K?.35+.65*t():0,rt=Math.cos(u),it=Math.sin(u),a=o+rt*s,e=i+it*s,x=o+rt*s*.14,m=i+it*s*.14,b=J(H*.52+(t()-.5)*.22);A(o,i,a,e,N*2.05,"rgb("+Math.round(14+24*b)+","+Math.round(23+29*b)+","+Math.round(24+29*b)+")",.94);const p=Math.round(36+52*H+90*U),M=Math.round(52+58*H+84*U),P=Math.round(51+57*H+86*U);A(x,m,a,e,N,"rgb("+p+","+M+","+P+")",.97)}function Z(o,i,u,s){const N=1-s;return[N*N*o[0]+2*N*s*i[0]+s*s*u[0],N*N*o[1]+2*N*s*i[1]+s*s*u[1]]}function nt(o,i,u,s){const N=2*(1-s)*(i[0]-o[0])+2*s*(u[0]-i[0]),_=2*(1-s)*(i[1]-o[1])+2*s*(u[1]-i[1]);return Math.atan2(_,N)}function $(o,i,u,s,N,_,K,H,U){const rt=Math.cos(u),it=Math.sin(u),a=[o,i],e=[o+rt*s*.52,i+it*s*.52],x=[e[0]+Math.cos(u+N)*s*.5,e[1]+Math.sin(u+N)*s*.5];let m=a;for(let P=1;P<=6;P++){const l=P/6,f=Z(a,e,x,l),F=V(5.2,1.25,l)*_;A(m[0],m[1],f[0],f[1],F,"rgb(40,37,33)",.95),m=f}if(H>0){const P=H>1?2+Math.floor(t()*2):1;for(let l=0;l<P;l++){const f=.22+.52*t(),F=Z(a,e,x,f),B=nt(a,e,x,f),q=t()<.5?-1:1,j=s*(.23+.17*t());$(F[0],F[1],B+q*(.62+.26*t()),j,-q*(.18+.16*t()),_*.86,K*.93-.04,H-1,U)}}const b=Math.max(4,s/21);for(let P=b*.6;P<s*.96;P+=b*(.82+.36*t())){const l=P/s,f=Z(a,e,x,l),F=nt(a,e,x,l),B=1-.22*l;for(const q of[-1,1]){if(t()<.1)continue;const j=t()<.36?2:1;for(let d=0;d<j;d++){const I=F+q*(.5+.38*t())+(t()-.5)*.16;X(f[0],f[1],I,(16+15*t())*B*_,(1.6+1.4*t())*_,J(K+(l-.5)*.28),U)}}}const p=x,M=nt(a,e,x,1);for(let P=0;P<7;P++)X(p[0],p[1],M+(t()-.5)*1.5,(19+15*t())*_,(2.6+1.5*t())*_,K+.08,U)}let E=[v(0),n(0)];for(let o=1;o<=14;o++){const i=o/14,u=[v(i),n(i)],s=V(12.5,2.1,Math.pow(i,.72));A(E[0],E[1],u[0],u[1],s,"rgb(41,35,31)",.97),A(E[0]-s*.2,E[1],u[0]-s*.16,u[1],Math.max(1,s*.25),"rgb(89,79,67)",.35),E=u}const st=29+Math.floor(t()*5),tt=.09+.11*t();for(let o=0;o<st;o++){const i=Math.min(.975,Math.max(.025,(o+.55+(t()-.5)*.32)/st)),u=o%2?1:-1;if(t()<.05)continue;const s=Math.min(448*.46*w(i),n(i)-25),N=s*(.58+.46*t()),_=-y/2+u*(.9-.3*i+(t()-.5)*.15);$(v(i),n(i),_,N,-u*(.15+.17*t()),.9+.22*t(),.39+.32*i+.24*t(),1,tt)}for(let o=.03;o<.98;o+=.018+.012*t())for(const i of[-1,1])if(t()<.78){const u=-y/2+i*(.55+.38*t())+z/448*.3,s=v(o),N=n(o);X(s,N,u,17+13*t(),2.6+1.3*t(),.46+.26*t(),tt)}for(let o=0;o<12;o++)X(v(.985),n(.985),-y/2+(t()-.5)*1.55,20+15*t(),2.6+1.6*t(),.64+.2*t(),tt);h.globalAlpha=1;const at=tex(h);return at.anisotropy=4,at.needsUpdate=!0,at}function treeGeometry(S,k,D=!1,h=!1){const t=rng(20912+S*7919),y=k===2,r=k===0,c=[],g=[],z=[],v=[],n=[],w=0,V=1,J=2;function A(a,e,x,m,b,p,M){return c.push(a,e,x),g.push(m,b),z.push(p),v.push(M),z.length-1}function X(a,e,x,m){n.push(a,e,x,e,m,x)}const Z=(t()-.5)*.11,nt=(t()-.5)*.11,$=a=>sin(Math.PI*a*.82),E=D?4:[6,9,14][k],st=D?[0,.24,.7,1]:[0,.035,.11,.24,.46,.7,.88,1];for(let a=0;a<st.length;a++){const e=st[a],x=.052*(1-e)**.8+.003+.022*Math.exp(-52*e);for(let m=0;m<=E;m++){const b=m*tau/E,p=x*(1+.055*cos(5*b+e*7)+.035*sin(3*b-e*12)),M=A(Z*$(e)+p*cos(b),e,nt*$(e)+p*sin(b),m/E,e,J,(.56+.34*Math.exp(-e*11))*(a===0?.45:1));m&&a&&X(M-E-1,M-E-2,M,M-1)}}function tt(a,e,x,m,b,p,M,P){const l=r?2:3;for(let f=0;f<=M;f++){const F=f/M,[B,q,j]=a(F),d=m*(1.12-.32*F);for(let I=0;I<l;I++){const C=I*2/(l-1)-1,et=(p*C-b*(r?.35:abs(C)))*(.6+.4*sin(Math.PI*F)),Q=A(B+e*d*C,q+et,j+x*d*C,I/(l-1),F,w,P*(.49+.51*F+.12*abs(C)));f&&I&&X(Q-l-1,Q-l,Q-1,Q)}}}function at(a,e,x,m,b,p,M,P,l,f,F){const B=F?5:[3,5,12][k],q=F?6:[3,5,8][k];let j=0;for(let d=0;d<=B;d++){const I=d/B,C=m+(b-m)*I,[et,Q,ft]=a(C),dt=Math.pow(sin(Math.PI*I),.38),ht=p*dt*(.87+.28*sin(14*I+l)+.19*cos(25*I-l)),ut=M*dt*(.86+.25*cos(15*I+l)+.15*sin(32*I+l)),G=z.length;for(let W=0;W<(d===0||d===B?1:q);W++){const R=W*tau/q,L=sin(R),O=d===0||d===B?0:cos(R),Y=ht*(L*(1+.22*sin(23*I+l+3*R))+.24*cos(l+10*I)),ct=ut*(.16+.81*O+.16*sin(19*I+l+2*R))+Y*P;A(et+Y*e,Q+ct,ft+Y*x,O,C,V,f*(.57+.43*C+.09*O))}if(d)for(let W=0;W<q;W++){const R=(W+1)%q;d===1?n.push(j,G+R,G+W):d===B?n.push(j+W,j+R,G):X(j+W,j+R,G+W,G+R)}j=G}}function o(a,e,x,m){for(let p=0;p<=4;p++){const M=p*.21,[P,l,f]=a(M),F=.012*m*(1-.91*M),B=z.length;for(let q=0;q<5;q++){const j=tau*q/5,d=F*sin(j);A(P+d*e,l+F*.23*cos(j),f+d*x,q/5,M,J,.52+.2*M);const I=(q+1)%5;p&&X(B-5+q,B-5+I,B+q,B+I)}}}const i=[0],u=17+Math.floor(4*t()),s=.095+.073*t(),N=.63+.31*t(),_=.052+.044*t(),K=.68+.24*t();let H=t()*tau;for(let a=0;a<u;a++){a&&!r&&a%(y?4:7)===0&&u-a>=3&&i.push(n.length);const e=a/(u-1),x=s+(.978-s)*e,m=(1-.985*e)**K*(.87+.16*sin(Math.PI*min(1,e*2+.1))),b=Math.round(10-4*e+2*t());H+=2.4+(t()-.5)*.8;for(let p=0;p<b;p++){let G=function(L){const O=d*L,Y=I*L*L;return[q+P*O+f*Y,B+ht*L-dt*L*(1.44-.44*L)+ut*L**5,j+l*O+F*Y]};var rt=G;if(t()<.07)continue;const M=H+(p+.6*t())*tau/b,P=cos(M),l=sin(M),f=-l,F=P,B=x+(t()-.5)*(.043-.03*e),q=Z*$(B),j=nt*$(B),d=m*(.64+.46*t()),I=d*(t()-.5)*.29,C=d*(.23+.085*t()),et=(t()-.5)*.09,Q=t()<N+.09*e,ft=Q?.7+.5*t():.4,dt=d*_*(1-.75*e)*ft*(.58+.81*t()),ht=d*(.012+.14*e*e+(t()-.5)*.05),ut=d*(.006+.021*t()),W=(.79+.27*t())*(.89+.16*e);if(D?h?a%4===0&&p%2===0&&tt(G,f,F,C*2.15,.038*d,et*C,1,W):a%2===0&&tt(G,f,F,C*1.35,.038*d,et*C,1,W):tt(G,f,F,C,.038*d,et*C,[2,3,5][k],W),y&&d>.22&&o(G,f,F,d),Q){const L=.07+.26*t(),O=.79+.18*t(),Y=C*(.37+.29*t()),ct=(.012+.016*t())*Math.pow(d,.72)*ft,mt=t()*tau;D||at(G,f,F,L,O,Y,ct,et,mt,W,!1)}if(r||d<.14)continue;const R=rng(18348+S*9887+a*301+p*31);for(let L=0;L<8;L++){let vt=function(lt){return[ct+pt*ot*lt,mt-Mt*lt*(1.55-.55*lt)+zt*lt**4,wt+gt*ot*lt]};var it=vt;const O=L%2?1:-1,Y=.17+.079*L+.07*R(),[ct,mt,wt]=G(Y),ot=d*(.23+.19*R())*(1-.35*Y),xt=M+O*(.58+.67*R()),pt=cos(xt),gt=sin(xt),Mt=ot*(.046+.142*R()),zt=ot*.075*R(),bt=ot*(.33+.13*R()),yt=W*(.7+.36*R()),Tt=Q&&R()<.7,At=R()*tau;!y&&L%4<2||(tt(vt,-gt,pt,bt,ot*.048,O*ot*.015,y?2:1,yt),Tt&&y&&at(vt,-gt,pt,.03,.87,bt*.63,.041*ot,0,At,yt,!0))}}}for(let a=0;a<(h?0:6);a++){const e=a*tau/6,x=cos(e),m=sin(e),b=.024+.041*t();tt(p=>[Z*$(.95)+x*b*p,.934+.073*p,nt*$(.95)+m*b*p],-m,x,.046,.006,0,2,1.1)}const U=new T.BufferGeometry;return U.setAttribute("position",new T.Float32BufferAttribute(c,3)),U.setAttribute("uv",new T.Float32BufferAttribute(g,2)),U.setAttribute("aPart",new T.Float32BufferAttribute(z,1)),U.setAttribute("aShade",new T.Float32BufferAttribute(v,1)),U.setIndex(n),U.computeVertexNormals(),i.push(n.length),i.slice(1).map((a,e)=>{const x=i[e],m=new T.BufferGeometry;for(const[l,f]of Object.entries(U.attributes))m.setAttribute(l,f);m.setIndex(U.index),m.setDrawRange(x,a-x);const b=U.attributes.position.array;let p=1/0,M=-1/0,P=0;for(let l=x;l<a;l++){const f=3*n[l];p=min(p,b[f+1]),M=max(M,b[f+1]),P=max(P,b[f]*b[f]+b[f+2]*b[f+2])}return{band:m,low:p,high:M,radius:sqrt(P)}})}const treeVert=`attribute float aPart,aShade,aFade;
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
}`,treeModels=Array.from({length:8},(S,k)=>{const D=treeBoughTexture(31249+k*7919),h=new T.ShaderMaterial({...horizonBlend,side:T.DoubleSide,uniforms:{...uniforms,map:{value:D}},vertexShader:treeVert,fragmentShader:treeFrag});return(touchDisplay?[0,1,2,3,4]:[0,1,2]).map(t=>{const y=[800,400,160,800,800][t];return treeGeometry(k,t>=3?0:t,t>=3,t===4).map(({band:r,low:c,high:g,radius:z})=>{const v=new T.InstancedMesh(r,h,y),n=new T.InstancedBufferAttribute(new Float32Array(y),1);return r.setAttribute("aFade",n.setUsage(T.DynamicDrawUsage)),v.instanceMatrix.setUsage(T.DynamicDrawUsage),v.renderOrder=t>=3?1:(3-t)*.25,v.frustumCulled=!1,v.count=0,scene.add(v),{mesh:v,low:c,high:g,radius:z}})})}),forest=[],treeFrustum=new T.Frustum,treeProjection=new T.Matrix4;let treeCount=0;function placeTree(S,k,D,h,t,y,r,c){const g=forest[treeCount]??={matrix:new T.Matrix4,bounds:new T.Box3};treeCount++,dummy.position.set(k,D,h),dummy.rotation.set(0,r,0),dummy.scale.set(t,y,t),dummy.updateMatrix(),g.matrix.copy(dummy.matrix);const z=1-smoothSnow((abs(h)-38)/58);let v=0;if(z>0){const w=snowAir.time,V=r-yaw+y*.31,J=.76+.16*sin(1.43*w+V)+.08*sin(2.62*w+V*3);v=z*J*clamp(snowAir.heavyX*.0028,-.036,.036)*min(y,10),g.matrix.elements[4]=v*cos(yaw),g.matrix.elements[6]=-v*sin(yaw)}g.sweep=abs(v);const n=t*1.35+g.sweep;g.bounds.min.set(k-n,D-.1*y,h-n),g.bounds.max.set(k+n,D+1.02*y,h+n),g.models=treeModels[S],g.radius=t,g.height=y,g.horizonFade=c,g.range=Math.hypot(k,h),g.distance=g.range/clamp(y*.14,.38,1)}const treeMeshes=treeModels.flat(2).map(S=>S.mesh),treePlanes=new Float64Array(6);function addTreeInstance(S,k,D){const h=S.matrix.elements;for(const{mesh:t,low:y,high:r,radius:c}of S.models[k]){const g=S.radius*c+S.sweep;let z=!0;for(let v=0;v<6;v++){const n=treeFrustum.planes[v],w=n.normal,V=w.y>=0?r:y;if(w.x*h[12]+w.y*(h[13]+S.height*V)+w.z*h[14]+n.constant+g*treePlanes[v]<-.001){z=!1;break}}z&&(t.geometry.attributes.aFade.setX(t.count,D),t.setMatrixAt(t.count++,S.matrix))}}scene.onBeforeRender=(S,k,D)=>{treeProjection.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),treeFrustum.setFromProjectionMatrix(treeProjection),clipSnow(treeProjection);for(let r=0;r<6;r++){const c=treeFrustum.planes[r].normal;treePlanes[r]=Math.hypot(c.x,c.z)}const h=mobileLow(),t=91-25*beamUniforms.snowDensity.value,y=D===camera?[.72,1,1.22][cfg.preset]:.34;for(const r of treeMeshes)r.count=0;for(let r=0;r<treeCount;r++){const c=forest[r];if(!treeFrustum.intersectsBox(c.bounds))continue;if(h){if(c.range>t){const w=min(1,(c.range-t)/12);w<1&&addTreeInstance(c,3,w),addTreeInstance(c,4,w<1?-w:2+c.horizonFade);continue}const n=D===camera?clamp((c.distance-17)/6,0,1):1;n<1&&addTreeInstance(c,0,n),n>0&&addTreeInstance(c,3,n<1?-n:2+c.horizonFade);continue}const g=c.distance/y,z=g<17?2:g<40?1:0,v=z===2?(g-14)/3:z===1?(g-34)/6:2+c.horizonFade;z>0&&v>0&&addTreeInstance(c,z-1,-v),addTreeInstance(c,z,max(0,v))}for(const r of treeMeshes)if(r.visible=r.count>0,r.visible){const c=r.geometry.attributes.aFade;c.clearUpdateRanges(),c.addUpdateRange(0,r.count),c.needsUpdate=!0,r.instanceMatrix.clearUpdateRanges(),r.instanceMatrix.addUpdateRange(0,r.count*16),r.instanceMatrix.needsUpdate=!0}};const beamShadows=(()=>{const S=new T.PerspectiveCamera(60,2.6,.24,228),k=beamUniforms;S.layers.set(6);const D=[],h=[],t=new Map,y={side:T.DoubleSide,colorWrite:!1},r=new T.MeshDepthMaterial(y),c="void main(){gl_FragColor=vec4(1.);}",g=new T.ShaderMaterial({...y,fragmentShader:c,vertexShader:`
  attribute vec4 snowMark;
  attribute float settled;
  void main(){
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position+vec3(0.,snowMark.x+settled,0.),1.);
  }`});function z(n,w){n.layers.enable(6),h.push({mesh:n,material:w})}z(coarseMesh,g),z(detailMesh,g);for(const n of batches)n.material.depthWrite&&z(n,r);for(const n of treeMeshes){const w=n.material.uniforms.map;t.has(w)||t.set(w,new T.ShaderMaterial({...y,uniforms:{map:w},vertexShader:treeVert,fragmentShader:`
    uniform sampler2D map;
    varying vec2 v;
    varying float vPart;
    void main(){
     if(vPart<.5&&texture2D(map,v).a<.32)discard;
     gl_FragColor=vec4(1.);
    }`})),z(n,t.get(w))}function v(){const n=k.beamMaps.value=cfg.preset;if(!n)return;const w=n===2?1280:800,V=n===2?512:320;k.beamPixel.value.set(1/w,1/V);const J=renderer.getRenderTarget();try{for(const A of h)A.original=A.mesh.material,A.mesh.material=A.material;for(let A=0;A<n;A++){if(!D[A]){const Z=D[A]=new T.WebGLRenderTarget(w,V);Z.depthTexture=new T.DepthTexture(w,V,T.UnsignedIntType)}const X=D[A];X.setSize(w,V),S.quaternion.copy(bodyRotation),S.position.set(n===1?0:A?.616:-.616,.648,-1.91).applyQuaternion(bodyRotation),S.updateMatrixWorld(),(A?k.beamClipB:k.beamClipA).value.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse),renderer.setRenderTarget(X),renderer.clear(),renderer.render(scene,S),(A?k.beamDepthB:k.beamDepthA).value=X.depthTexture}}finally{for(const A of h)A.mesh.material=A.original;renderer.setRenderTarget(J)}}return{draw:v}})();
