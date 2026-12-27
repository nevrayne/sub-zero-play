function treeBoughTexture(l){const d=surface(448,896),e=rng(l),y=Math.PI;d.lineCap="round",d.lineJoin="round";const s=35,f=891,c=448*.5,x=(e()-.5)*448*.085,w=t=>c+x*Math.sin(y*t)*(.58+.42*t),o=t=>f+(s-f)*t,b=t=>Math.pow(Math.sin(y*Math.min(1,.075+.9*t)),.6),C=(t,u,M)=>t+(u-t)*M,H=t=>t<0?0:t>1?1:t;function A(t,u,M,a,B,_,K){d.globalAlpha=K,d.strokeStyle=_,d.lineWidth=B,d.beginPath(),d.moveTo(t,u),d.lineTo(M,a),d.stroke()}function G(t,u,M,a,B,_,K){const q=H(_+(e()-.5)*.34),ee=K&&e()<K?.35+.65*e():0,ie=Math.cos(M),r=Math.sin(M),n=t+ie*a,v=u+r*a,h=t+ie*a*.14,S=u+r*a*.14,m=H(q*.52+(e()-.5)*.22);A(t,u,n,v,B*2.05,"rgb("+Math.round(14+24*m)+","+Math.round(23+29*m)+","+Math.round(24+29*m)+")",.94);const k=Math.round(36+52*q+90*ee),j=Math.round(52+58*q+84*ee),i=Math.round(51+57*q+86*ee);A(h,S,n,v,B,"rgb("+k+","+j+","+i+")",.97)}function O(t,u,M,a){const B=1-a;return[B*B*t[0]+2*B*a*u[0]+a*a*M[0],B*B*t[1]+2*B*a*u[1]+a*a*M[1]]}function oe(t,u,M,a){const B=2*(1-a)*(u[0]-t[0])+2*a*(M[0]-u[0]),_=2*(1-a)*(u[1]-t[1])+2*a*(M[1]-u[1]);return Math.atan2(_,B)}function Q(t,u,M,a,B,_,K,q,ee){const ie=Math.cos(M),r=Math.sin(M),n=[t,u],v=[t+ie*a*.52,u+r*a*.52],h=[v[0]+Math.cos(M+B)*a*.5,v[1]+Math.sin(M+B)*a*.5];let S=n;for(let i=1;i<=6;i++){const g=i/6,P=O(n,v,h,g),F=C(5.2,1.25,g)*_;A(S[0],S[1],P[0],P[1],F,"rgb(40,37,33)",.95),S=P}if(q>0){const i=q>1?2+Math.floor(e()*2):1;for(let g=0;g<i;g++){const P=.22+.52*e(),F=O(n,v,h,P),N=oe(n,v,h,P),R=e()<.5?-1:1,p=a*(.23+.17*e());Q(F[0],F[1],N+R*(.62+.26*e()),p,-R*(.18+.16*e()),_*.86,K*.93-.04,q-1,ee)}}const m=Math.max(4,a/21);for(let i=m*.6;i<a*.96;i+=m*(.82+.36*e())){const g=i/a,P=O(n,v,h,g),F=oe(n,v,h,g),N=1-.22*g;for(const R of[-1,1]){if(e()<.1)continue;const p=e()<.36?2:1;for(let U=0;U<p;U++){const W=F+R*(.5+.38*e())+(e()-.5)*.16;G(P[0],P[1],W,(16+15*e())*N*_,(1.6+1.4*e())*_,H(K+(g-.5)*.28),ee)}}}const k=h,j=oe(n,v,h,1);for(let i=0;i<7;i++)G(k[0],k[1],j+(e()-.5)*1.5,(19+15*e())*_,(2.6+1.5*e())*_,K+.08,ee)}let Y=[w(0),o(0)];for(let t=1;t<=14;t++){const u=t/14,M=[w(u),o(u)],a=C(12.5,2.1,Math.pow(u,.72));A(Y[0],Y[1],M[0],M[1],a,"rgb(41,35,31)",.97),A(Y[0]-a*.2,Y[1],M[0]-a*.16,M[1],Math.max(1,a*.25),"rgb(89,79,67)",.35),Y=M}const ae=29+Math.floor(e()*5),$=.09+.11*e();for(let t=0;t<ae;t++){const u=Math.min(.975,Math.max(.025,(t+.55+(e()-.5)*.32)/ae)),M=t%2?1:-1;if(e()<.05)continue;const a=Math.min(448*.46*b(u),o(u)-25),B=a*(.58+.46*e()),_=-y/2+M*(.9-.3*u+(e()-.5)*.15);Q(w(u),o(u),_,B,-M*(.15+.17*e()),.9+.22*e(),.39+.32*u+.24*e(),1,$)}for(let t=.03;t<.98;t+=.018+.012*e())for(const u of[-1,1])if(e()<.78){const M=-y/2+u*(.55+.38*e())+x/448*.3,a=w(t),B=o(t);G(a,B,M,17+13*e(),2.6+1.3*e(),.46+.26*e(),$)}for(let t=0;t<12;t++)G(w(.985),o(.985),-y/2+(e()-.5)*1.55,20+15*e(),2.6+1.6*e(),.64+.2*e(),$);d.globalAlpha=1;const re=surface(128,256);re.drawImage(d.canvas,0,0,128,256);const ne=tex(re);return ne.magFilter=T.NearestFilter,ne.anisotropy=2,ne.needsUpdate=!0,ne}function treeGeometry(l,z,D=!1,d=!1){const e=rng(20912+l*7919),y=z===2,s=z===0,f=[],c=[],x=[],w=[],o=[],b=0,C=1,H=2;function A(r,n,v,h,S,m,k){return f.push(r,n,v),c.push(h,S),x.push(m),w.push(k),x.length-1}function G(r,n,v,h){o.push(r,n,v,n,h,v)}const O=(e()-.5)*.11,oe=(e()-.5)*.11,Q=r=>sin(Math.PI*r*.82),Y=D?4:[6,9,14][z],ae=D?[0,.24,.7,1]:[0,.035,.11,.24,.46,.7,.88,1];for(let r=0;r<ae.length;r++){const n=ae[r],v=.052*(1-n)**.8+.003+.022*Math.exp(-52*n);for(let h=0;h<=Y;h++){const S=h*tau/Y,m=v*(1+.055*cos(5*S+n*7)+.035*sin(3*S-n*12)),k=A(O*Q(n)+m*cos(S),n,oe*Q(n)+m*sin(S),h/Y,n,H,(.56+.34*Math.exp(-n*11))*(r===0?.45:1));h&&r&&G(k-Y-1,k-Y-2,k,k-1)}}function $(r,n,v,h,S,m,k,j){const i=s?2:3;for(let g=0;g<=k;g++){const P=g/k,[F,N,R]=r(P),p=h*(1.12-.32*P);for(let U=0;U<i;U++){const W=U*2/(i-1)-1,se=(m*W-S*(s?.35:abs(W)))*(.6+.4*sin(Math.PI*P)),J=A(F+n*p*W,N+se,R+v*p*W,U/(i-1),P,b,j*(.49+.51*P+.12*abs(W)));g&&U&&G(J-i-1,J-i,J-1,J)}}}function re(r,n,v,h,S,m,k,j,i,g,P){const F=P?4:[3,5,8][z],N=P?5:[3,5,6][z];let R=0;for(let p=0;p<=F;p++){const U=p/F,W=h+(S-h)*U,[se,J,fe]=r(W),de=Math.pow(sin(Math.PI*U),.38),he=m*de*(1.025+.28*sin(14*U+i)+.19*cos(25*U-i)),ue=k*de*(.97+.25*cos(15*U+i)+.15*sin(32*U+i)),V=x.length;for(let E=0;E<(p===0||p===F?1:N);E++){const L=E*tau/N,I=sin(L),X=p===0||p===F?0:cos(L),Z=he*(I*(1+.22*sin(23*U+i+3*L))+.24*cos(i+10*U)),ce=ue*(.16+.81*X+.16*sin(19*U+i+2*L))+Z*j;A(se+Z*n,J+ce,fe+Z*v,X,W,C,g*(.57+.43*W+.09*X))}if(p)for(let E=0;E<N;E++){const L=(E+1)%N;p===1?o.push(R,V+L,V+E):p===F?o.push(R+E,R+L,V):G(R+E,R+L,V+E,V+L)}R=V}}function ne(r,n,v,h){for(let m=0;m<=4;m++){const k=m*.21,[j,i,g]=r(k),P=.012*h*(1-.91*k),F=x.length;for(let N=0;N<5;N++){const R=tau*N/5,p=P*sin(R);A(j+p*n,i+P*.23*cos(R),g+p*v,N/5,k,H,.52+.2*k);const U=(N+1)%5;m&&G(F-5+N,F-5+U,F+N,F+U)}}}const t=[0],u=15+Math.floor(4*e()),M=.095+.073*e(),a=.63+.31*e(),B=.052+.044*e(),_=.68+.24*e();let K=e()*tau;for(let r=0;r<u;r++){r&&!s&&r%(y?4:7)===0&&u-r>=3&&t.push(o.length);const n=r/(u-1),v=M+(.978-M)*n,h=(1-.985*n)**_*(.87+.16*sin(Math.PI*min(1,n*2+.1))),S=Math.round(10-4*n+2*e());K+=2.4+(e()-.5)*.8;for(let m=0;m<S;m++){let V=function(I){const X=p*I,Z=U*I*I;return[N+j*X+g*Z,F+he*I-de*I*(1.44-.44*I)+ue*I**5,R+i*X+P*Z]};var ee=V;if(e()<.07)continue;const k=K+(m+.6*e())*tau/S,j=cos(k),i=sin(k),g=-i,P=j,F=v+(e()-.5)*(.043-.03*n),N=O*Q(F),R=oe*Q(F),p=h*(.64+.46*e()),U=p*(e()-.5)*.29,W=p*(.255+.091*e()),se=(e()-.5)*.09,J=e()<a+.09*n,fe=J?.7+.5*e():.4,de=p*B*(1-.75*n)*fe*(.58+.81*e()),he=p*(.012+.14*n*n+(e()-.5)*.05),ue=p*(.006+.021*e()),E=(.79+.27*e())*(.89+.16*n);if(D){const I=r*3+m+l&7;if(d?I===0:!(I&1)){const Z=(I+r+l&2?1:-1)*p*(d?.126:.081)*(.84+.16*cos(k*3));$(V,g,P,W*(d?2.15:1.35),.038*p,Z,1,E)}}else $(V,g,P,W,.038*p,se*W,[2,3,4][z],E);if(y&&p>.22&&ne(V,g,P,p),J){const I=.07+.26*e(),X=.79+.18*e(),Z=W*(.37+.29*e()),ce=(.012+.016*e())*Math.pow(p,.72)*fe,pe=e()*tau;D||re(V,g,P,I,X,Z,ce,se,pe,E,!1)}if(s||p<.14)continue;const L=rng(18348+l*9887+r*301+m*31);for(let I=0;I<8;I++){let ve=function(le){return[ce+me*te*le,pe-Me*le*(1.55-.55*le)+ze*le**4,we+ge*te*le]};var ie=ve;const X=I%2?1:-1,Z=.17+.079*I+.07*L(),[ce,pe,we]=V(Z),te=p*(.23+.19*L())*(1-.35*Z),xe=k+X*(.58+.67*L()),me=cos(xe),ge=sin(xe),Me=te*(.046+.142*L()),ze=te*.075*L(),be=te*(.33+.13*L()),ye=E*(.7+.36*L()),Te=J&&L()<.7,Ae=L()*tau;(y?I===2||I===5:I%4<2)||($(ve,-ge,me,be,te*.048,X*te*.015,y?2:1,ye),Te&&y&&re(ve,-ge,me,.03,.87,be*.63,.041*te,0,Ae,ye,!0))}}}for(let r=0;r<(d?0:6);r++){const n=r*tau/6,v=cos(n),h=sin(n),S=.024+.041*e();$(m=>[O*Q(.95)+v*S*m,.934+.073*m,oe*Q(.95)+h*S*m],-h,v,.046,.006,0,2,1.1)}const q=new T.BufferGeometry;return q.setAttribute("position",new T.Float32BufferAttribute(f,3)),q.setAttribute("uv",new T.Float32BufferAttribute(c,2)),q.setAttribute("aPart",new T.Float32BufferAttribute(x,1)),q.setAttribute("aShade",new T.Float32BufferAttribute(w,1)),q.setIndex(o),q.computeVertexNormals(),t.push(o.length),t.slice(1).map((r,n)=>{const v=t[n],h=new T.BufferGeometry;for(const[i,g]of Object.entries(q.attributes))h.setAttribute(i,g);h.setIndex(q.index),h.setDrawRange(v,r-v);const S=q.attributes.position.array;let m=1/0,k=-1/0,j=0;for(let i=v;i<r;i++){const g=3*o[i];m=min(m,S[g+1]),k=max(k,S[g+1]),j=max(j,S[g]*S[g]+S[g+2]*S[g+2])}return{band:h,low:m,high:k,radius:sqrt(j)}})}const treeVert=`attribute float aPart,aShade;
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
}`,treeModels=Array.from({length:8},(l,z)=>{const D=treeBoughTexture(31249+z*7919),d=new T.ShaderMaterial({...horizonBlend,side:T.DoubleSide,uniforms:{...uniforms,map:{value:D}},vertexShader:treeVert,fragmentShader:treeFrag});return(touchDisplay?[0,1,2,3,4]:[0,1,2]).map(e=>{const y=[800,400,160,800,800][e];return treeGeometry(z,e>=3?0:e,e>=3,e===4).map(({band:s,low:f,high:c,radius:x})=>{const w=new T.InstancedMesh(s,d,y),o=new T.InstancedBufferAttribute(new Int16Array(y*2),2,!0);return s.setAttribute("aFade",o.setUsage(T.DynamicDrawUsage)),w.instanceMatrix.setUsage(T.DynamicDrawUsage),w.renderOrder=e>=3?1:(3-e)*.25,w.frustumCulled=!1,w.count=0,scene.add(w),{mesh:w,low:f,high:c,radius:x}})})}),forest=[],treeFrustum=new T.Frustum,treeProjection=new T.Matrix4,forestGroups=[],groupTrees=16;let treeCount=0,forestCos=1,forestSin=0;function beginForest(l,z){treeCount=0,forestCos=l,forestSin=z}function placeTree(l,z,D,d,e,y,s,f){const c=forest[treeCount]??={matrix:new T.Matrix4,bounds:new T.Box3},x=forestGroups[Math.floor(treeCount/groupTrees)]??=new T.Box3;treeCount%groupTrees===0&&x.makeEmpty(),treeCount++,c.x=z,c.y=D,c.z=d,c.rot=s,c.ready=!1;const w=1-smoothSnow((Math.hypot(z,d)-38)/58);let o=0,b=0;if(w>0){const H=snowAir.time,A=s-yaw+y*.31,G=.76+.16*sin(1.43*H+A)+.08*sin(2.62*H+A*3),O=w*G*min(y,10);o=O*clamp(snowAir.heavyX*.0028,-.036,.036),b=O*clamp(snowAir.heavyS*.0028,-.036,.036)}c.bend=o,c.bendZ=b,c.sweep=Math.hypot(o,b);const C=e*1.35+c.sweep;c.bounds.min.set(z-C,D-.1*y,d-C),c.bounds.max.set(z+C,D+1.02*y,d+C),x.union(c.bounds),c.models=treeModels[l],c.radius=e,c.height=y,c.horizonFade=f}function prepareTree(l){const{x:z,y:D,z:d,rot:e,bend:y,bendZ:s,radius:f,height:c}=l,x=sin(e*.5),w=cos(e*.5),o=(1-x*(x+x))*f,b=w*(x+x)*f;l.matrix.set(o,y*forestCos-s*forestSin,b,z,0,c,0,D,-b,-y*forestSin-s*forestCos,o,d,0,0,0,1),l.range=Math.hypot(z,d),l.distance=l.range/clamp(c*.14,.38,1),l.ready=!0}const treeMeshes=treeModels.flat(2).map(l=>l.mesh),treePlanes=new Float64Array(6);function addTreeInstance(l,z,D){const d=l.matrix.elements;for(const{mesh:e,low:y,high:s,radius:f}of l.models[z]){const c=l.radius*f+l.sweep;let x=!0;for(let w=0;w<6;w++){const o=treeFrustum.planes[w],b=o.normal,C=b.y>=0?s:y;if(b.x*d[12]+b.y*(d[13]+l.height*C)+b.z*d[14]+o.constant+c*treePlanes[w]<-.001){x=!1;break}}x&&(e.geometry.attributes.aFade.setXY(e.count,D,l.horizonFade),e.setMatrixAt(e.count++,l.matrix))}}scene.onBeforeRender=(l,z,D)=>{treeProjection.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),treeFrustum.setFromProjectionMatrix(treeProjection),clipLandscape(D,treeFrustum),clipSnow(treeProjection);for(let s=0;s<6;s++){const f=treeFrustum.planes[s].normal;treePlanes[s]=Math.hypot(f.x,f.z)}const d=touchDisplay&&cfg.preset<2,e=(cfg.preset===1?112:91)-25*beamUniforms.snowDensity.value,y=D===camera?[.72,1,1.22][cfg.preset]:.34;for(const s of treeMeshes)s.count=0;for(let s=0;s<treeCount;s++){if(s%groupTrees===0&&!treeFrustum.intersectsBox(forestGroups[s/groupTrees])){s+=groupTrees-1;continue}const f=forest[s];if(!treeFrustum.intersectsBox(f.bounds))continue;if(f.ready||prepareTree(f),D.userData.mobileMirror){addTreeInstance(f,4,0);continue}if(d){if(f.range>e){const b=min(1,(f.range-e)/12);b<1&&addTreeInstance(f,3,b),addTreeInstance(f,4,b<1?-b:0);continue}const o=D===camera?clamp((f.distance-(cfg.preset===1?25:17))/6,0,1):1;o<1&&addTreeInstance(f,0,o),o>0&&addTreeInstance(f,3,o<1?-o:0);continue}const c=f.distance/y,x=c<26?1:0,w=x===1?(c-20)/6:0;x>0&&w>0&&addTreeInstance(f,x-1,-w),addTreeInstance(f,x,max(0,w))}for(const s of treeMeshes)if(s.visible=s.count>0,s.visible){const f=s.count,c=s.geometry.attributes.aFade;c.clearUpdateRanges(),c.addUpdateRange(0,f*2),c.needsUpdate=!0,s.instanceMatrix.clearUpdateRanges(),s.instanceMatrix.addUpdateRange(0,f*16),s.instanceMatrix.needsUpdate=!0}};const beamShadows=(()=>{const l=new T.PerspectiveCamera(60,2.6,.24,228),z=beamUniforms;l.layers.set(6);const D=[],d=[],e=new Map,y={side:T.DoubleSide,colorWrite:!1},s=new T.MeshDepthMaterial(y),f="void main(){gl_FragColor=vec4(1.);}",c=new T.ShaderMaterial({...y,fragmentShader:f,uniforms:{sections:uniforms.sections},vertexShader:sectionGLSL+`
  attribute vec4 snowMark;
  attribute float settled;
  void main(){
   gl_Position=projectionMatrix*modelViewMatrix*vec4(bendRoad(sectionFrame(),position+vec3(0.,snowMark.x+settled,0.)),1.);
  }`});function x(o,b){o.layers.enable(6),d.push({mesh:o,material:b})}x(coarseMesh,c),x(detailMesh,c);for(const o of batches)o.material.depthWrite&&x(o,s);for(const o of treeMeshes){const b=o.material.uniforms.map;e.has(b)||e.set(b,new T.ShaderMaterial({...y,uniforms:{map:b},vertexShader:treeVert,fragmentShader:`
    uniform sampler2D map;
    varying vec2 v;
    varying float vPart;
    flat varying float horizon;
    void main(){
     // Thin the shadow with the crown. Anchor coverage to branch UVs.
     if(horizon>0.&&fract(dot(floor(v*128.),vec2(.75488,.56984)))<horizon)discard;
     if(vPart<.5&&texture2D(map,v).a<.32)discard;
     gl_FragColor=vec4(1.);
    }`})),x(o,e.get(b))}function w(){const o=z.beamMaps.value=touchDisplay?+(cfg.preset===2):cfg.preset;if(!o)return;const b=o===2?1280:800,C=o===2?512:320;z.beamPixel.value.set(1/b,1/C);const H=renderer.getRenderTarget();try{for(const A of d)A.original=A.mesh.material,A.mesh.material=A.material;for(let A=0;A<o;A++){if(!D[A]){const O=D[A]=new T.WebGLRenderTarget(b,C);O.depthTexture=new T.DepthTexture(b,C,T.UnsignedIntType)}const G=D[A];G.setSize(b,C),l.quaternion.copy(bodyRotation),l.position.set(o===1?0:A?.616:-.616,.648,-1.91).applyQuaternion(bodyRotation),l.updateMatrixWorld(),(A?z.beamClipB:z.beamClipA).value.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),renderer.setRenderTarget(G),renderer.clear(),renderer.render(scene,l),(A?z.beamDepthB:z.beamDepthA).value=G.depthTexture}}finally{for(const A of d)A.mesh.material=A.original;renderer.setRenderTarget(H)}}return{draw:w}})();
