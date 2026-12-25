function treeBoughTexture(c){const f=surface(448,896),e=rng(c),M=Math.PI;f.lineCap="round",f.lineJoin="round";const s=35,i=891,d=448*.5,g=(e()-.5)*448*.085,h=o=>d+g*Math.sin(M*o)*(.58+.42*o),a=o=>i+(s-i)*o,F=o=>Math.pow(Math.sin(M*Math.min(1,.075+.9*o)),.6),O=(o,u,y)=>o+(u-o)*y,$=o=>o<0?0:o>1?1:o;function x(o,u,y,r,B,V,te){f.globalAlpha=te,f.strokeStyle=V,f.lineWidth=B,f.beginPath(),f.moveTo(o,u),f.lineTo(y,r),f.stroke()}function R(o,u,y,r,B,V,te){const ee=$(V+(e()-.5)*.34),q=te&&e()<te?.35+.65*e():0,re=Math.cos(y),ie=Math.sin(y),n=o+re*r,t=u+ie*r,z=o+re*r*.14,b=u+ie*r*.14,S=$(ee*.52+(e()-.5)*.22);x(o,u,n,t,B*2.05,"rgb("+Math.round(14+24*S)+","+Math.round(23+29*S)+","+Math.round(24+29*S)+")",.94);const w=Math.round(36+52*ee+90*q),A=Math.round(52+58*ee+84*q),D=Math.round(51+57*ee+86*q);x(z,b,n,t,B,"rgb("+w+","+A+","+D+")",.97)}function _(o,u,y,r){const B=1-r;return[B*B*o[0]+2*B*r*u[0]+r*r*y[0],B*B*o[1]+2*B*r*u[1]+r*r*y[1]]}function Y(o,u,y,r){const B=2*(1-r)*(u[0]-o[0])+2*r*(y[0]-u[0]),V=2*(1-r)*(u[1]-o[1])+2*r*(y[1]-u[1]);return Math.atan2(V,B)}function E(o,u,y,r,B,V,te,ee,q){const re=Math.cos(y),ie=Math.sin(y),n=[o,u],t=[o+re*r*.52,u+ie*r*.52],z=[t[0]+Math.cos(y+B)*r*.5,t[1]+Math.sin(y+B)*r*.5];let b=n;for(let D=1;D<=6;D++){const p=D/6,v=_(n,t,z,p),P=O(5.2,1.25,p)*V;x(b[0],b[1],v[0],v[1],P,"rgb(40,37,33)",.95),b=v}if(ee>0){const D=ee>1?2+Math.floor(e()*2):1;for(let p=0;p<D;p++){const v=.22+.52*e(),P=_(n,t,z,v),C=Y(n,t,z,v),N=e()<.5?-1:1,j=r*(.23+.17*e());E(P[0],P[1],C+N*(.62+.26*e()),j,-N*(.18+.16*e()),V*.86,te*.93-.04,ee-1,q)}}const S=Math.max(4,r/21);for(let D=S*.6;D<r*.96;D+=S*(.82+.36*e())){const p=D/r,v=_(n,t,z,p),P=Y(n,t,z,p),C=1-.22*p;for(const N of[-1,1]){if(e()<.1)continue;const j=e()<.36?2:1;for(let m=0;m<j;m++){const I=P+N*(.5+.38*e())+(e()-.5)*.16;R(v[0],v[1],I,(16+15*e())*C*V,(1.6+1.4*e())*V,$(te+(p-.5)*.28),q)}}}const w=z,A=Y(n,t,z,1);for(let D=0;D<7;D++)R(w[0],w[1],A+(e()-.5)*1.5,(19+15*e())*V,(2.6+1.5*e())*V,te+.08,q)}let X=[h(0),a(0)];for(let o=1;o<=14;o++){const u=o/14,y=[h(u),a(u)],r=O(12.5,2.1,Math.pow(u,.72));x(X[0],X[1],y[0],y[1],r,"rgb(41,35,31)",.97),x(X[0]-r*.2,X[1],y[0]-r*.16,y[1],Math.max(1,r*.25),"rgb(89,79,67)",.35),X=y}const U=29+Math.floor(e()*5),J=.09+.11*e();for(let o=0;o<U;o++){const u=Math.min(.975,Math.max(.025,(o+.55+(e()-.5)*.32)/U)),y=o%2?1:-1;if(e()<.05)continue;const r=Math.min(448*.46*F(u),a(u)-25),B=r*(.58+.46*e()),V=-M/2+y*(.9-.3*u+(e()-.5)*.15);E(h(u),a(u),V,B,-y*(.15+.17*e()),.9+.22*e(),.39+.32*u+.24*e(),1,J)}for(let o=.03;o<.98;o+=.018+.012*e())for(const u of[-1,1])if(e()<.78){const y=-M/2+u*(.55+.38*e())+g/448*.3,r=h(o),B=a(o);R(r,B,y,17+13*e(),2.6+1.3*e(),.46+.26*e(),J)}for(let o=0;o<12;o++)R(h(.985),a(.985),-M/2+(e()-.5)*1.55,20+15*e(),2.6+1.6*e(),.64+.2*e(),J);f.globalAlpha=1;const ne=tex(f);return ne.anisotropy=4,ne.needsUpdate=!0,ne}function treeGeometry(c,l,k=!1,f=!1){const e=rng(20912+c*7919),M=l===2,s=l===0,i=[],d=[],g=[],h=[],a=[],F=0,O=1,$=2;function x(n,t,z,b,S,w,A){return i.push(n,t,z),d.push(b,S),g.push(w),h.push(A),g.length-1}function R(n,t,z,b){a.push(n,t,z,t,b,z)}const _=(e()-.5)*.11,Y=(e()-.5)*.11,E=n=>sin(Math.PI*n*.82),X=k?4:[6,9,14][l],U=k?[0,.24,.7,1]:[0,.035,.11,.24,.46,.7,.88,1];for(let n=0;n<U.length;n++){const t=U[n],z=.052*(1-t)**.8+.003+.022*Math.exp(-52*t);for(let b=0;b<=X;b++){const S=b*tau/X,w=z*(1+.055*cos(5*S+t*7)+.035*sin(3*S-t*12)),A=x(_*E(t)+w*cos(S),t,Y*E(t)+w*sin(S),b/X,t,$,(.56+.34*Math.exp(-t*11))*(n===0?.45:1));b&&n&&R(A-X-1,A-X-2,A,A-1)}}function J(n,t,z,b,S,w,A,D){const p=s?2:3;for(let v=0;v<=A;v++){const P=v/A,[C,N,j]=n(P),m=b*(1.12-.32*P);for(let I=0;I<p;I++){const Z=I*2/(p-1)-1,ae=(w*Z-S*(s?.35:abs(Z)))*(.6+.4*sin(Math.PI*P)),oe=x(C+t*m*Z,N+ae,j+z*m*Z,I/(p-1),P,F,D*(.49+.51*P+.12*abs(Z)));v&&I&&R(oe-p-1,oe-p,oe-1,oe)}}}function ne(n,t,z,b,S,w,A,D,p,v,P){const C=P?5:[3,5,12][l],N=P?6:[3,5,8][l];let j=0;for(let m=0;m<=C;m++){const I=m/C,Z=b+(S-b)*I,[ae,oe,fe]=n(Z),de=Math.pow(sin(Math.PI*I),.38),he=w*de*(.87+.28*sin(14*I+p)+.19*cos(25*I-p)),ue=A*de*(.86+.25*cos(15*I+p)+.15*sin(32*I+p)),H=g.length;for(let G=0;G<(m===0||m===C?1:N);G++){const W=G*tau/N,L=sin(W),Q=m===0||m===C?0:cos(W),K=he*(L*(1+.22*sin(23*I+p+3*W))+.24*cos(p+10*I)),ce=ue*(.16+.81*Q+.16*sin(19*I+p+2*W))+K*D;x(ae+K*t,oe+ce,fe+K*z,Q,Z,O,v*(.57+.43*Z+.09*Q))}if(m)for(let G=0;G<N;G++){const W=(G+1)%N;m===1?a.push(j,H+W,H+G):m===C?a.push(j+G,j+W,H):R(j+G,j+W,H+G,H+W)}j=H}}function o(n,t,z,b){for(let w=0;w<=4;w++){const A=w*.21,[D,p,v]=n(A),P=.012*b*(1-.91*A),C=g.length;for(let N=0;N<5;N++){const j=tau*N/5,m=P*sin(j);x(D+m*t,p+P*.23*cos(j),v+m*z,N/5,A,$,.52+.2*A);const I=(N+1)%5;w&&R(C-5+N,C-5+I,C+N,C+I)}}}const u=[0],y=17+Math.floor(4*e()),r=.095+.073*e(),B=.63+.31*e(),V=.052+.044*e(),te=.68+.24*e();let ee=e()*tau;for(let n=0;n<y;n++){n&&!s&&n%(M?4:7)===0&&y-n>=3&&u.push(a.length);const t=n/(y-1),z=r+(.978-r)*t,b=(1-.985*t)**te*(.87+.16*sin(Math.PI*min(1,t*2+.1))),S=Math.round(10-4*t+2*e());ee+=2.4+(e()-.5)*.8;for(let w=0;w<S;w++){let H=function(L){const Q=m*L,K=I*L*L;return[N+D*Q+v*K,C+he*L-de*L*(1.44-.44*L)+ue*L**5,j+p*Q+P*K]};var re=H;if(e()<.07)continue;const A=ee+(w+.6*e())*tau/S,D=cos(A),p=sin(A),v=-p,P=D,C=z+(e()-.5)*(.043-.03*t),N=_*E(C),j=Y*E(C),m=b*(.64+.46*e()),I=m*(e()-.5)*.29,Z=m*(.23+.085*e()),ae=(e()-.5)*.09,oe=e()<B+.09*t,fe=oe?.7+.5*e():.4,de=m*V*(1-.75*t)*fe*(.58+.81*e()),he=m*(.012+.14*t*t+(e()-.5)*.05),ue=m*(.006+.021*e()),G=(.79+.27*e())*(.89+.16*t);if(k){const L=n*3+w+c&7;if(f?L===0:!(L&1)){const K=(L+n+c&2?1:-1)*m*(f?.126:.081)*(.84+.16*cos(A*3));J(H,v,P,Z*(f?2.15:1.35),.038*m,K,1,G)}}else J(H,v,P,Z,.038*m,ae*Z,[2,3,5][l],G);if(M&&m>.22&&o(H,v,P,m),oe){const L=.07+.26*e(),Q=.79+.18*e(),K=Z*(.37+.29*e()),ce=(.012+.016*e())*Math.pow(m,.72)*fe,pe=e()*tau;k||ne(H,v,P,L,Q,K,ce,ae,pe,G,!1)}if(s||m<.14)continue;const W=rng(18348+c*9887+n*301+w*31);for(let L=0;L<8;L++){let xe=function(le){return[ce+me*se*le,pe-Me*le*(1.55-.55*le)+Te*le**4,we+ge*se*le]};var ie=xe;const Q=L%2?1:-1,K=.17+.079*L+.07*W(),[ce,pe,we]=H(K),se=m*(.23+.19*W())*(1-.35*K),ve=A+Q*(.58+.67*W()),me=cos(ve),ge=sin(ve),Me=se*(.046+.142*W()),Te=se*.075*W(),ye=se*(.33+.13*W()),be=G*(.7+.36*W()),ze=oe&&W()<.7,Se=W()*tau;!M&&L%4<2||(J(xe,-ge,me,ye,se*.048,Q*se*.015,M?2:1,be),ze&&M&&ne(xe,-ge,me,.03,.87,ye*.63,.041*se,0,Se,be,!0))}}}for(let n=0;n<(f?0:6);n++){const t=n*tau/6,z=cos(t),b=sin(t),S=.024+.041*e();J(w=>[_*E(.95)+z*S*w,.934+.073*w,Y*E(.95)+b*S*w],-b,z,.046,.006,0,2,1.1)}const q=new T.BufferGeometry;return q.setAttribute("position",new T.Float32BufferAttribute(i,3)),q.setAttribute("uv",new T.Float32BufferAttribute(d,2)),q.setAttribute("aPart",new T.Float32BufferAttribute(g,1)),q.setAttribute("aShade",new T.Float32BufferAttribute(h,1)),q.setIndex(a),q.computeVertexNormals(),u.push(a.length),u.slice(1).map((n,t)=>{const z=u[t],b=new T.BufferGeometry;for(const[p,v]of Object.entries(q.attributes))b.setAttribute(p,v);b.setIndex(q.index),b.setDrawRange(z,n-z);const S=q.attributes.position.array;let w=1/0,A=-1/0,D=0;for(let p=z;p<n;p++){const v=3*a[p];w=min(w,S[v+1]),A=max(A,S[v+1]),D=max(D,S[v]*S[v]+S[v+2]*S[v+2])}return{band:b,low:w,high:A,radius:sqrt(D)}})}const treeVert=`attribute float aPart,aShade;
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
}`,treeFrag=canopyGLSL+headlightsGLSL+`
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
 if(solData.x>0.){
    float sun=solarShade(pos+N*.09);
    float ambient=(.52+.37*sky+.13*N.y)*(.74+.26*smoothstep(0.,6.,local.y));
    light=mix(light,solFill*ambient+solKey*sun*(.14+1.03*max(0.,dot(N,solDir))),solData.x);
    direct*=.07+.93*solData.w;
 }
 vec3 color=(light*albedo+vec3(.22,.17,.1)*glint)*vShade;
 float distanceToEye=length(pos.xz);
 float haze=smoothstep(4.,91.-25.*snowDensity,distanceToEye);
 vec3 mist=nightFog*(1.+.38*snowDensity+.28*smoothstep(2.,14.,pos.y));
 haze=mix(haze,1.-exp(-(.004+.008*solData.y+.021*snowDensity*snowDensity)*max(0.,distanceToEye-4.)),solData.x);
 mist=mix(mist,solMist,solData.x);
 gl_FragColor=vec4(mix(color,mist,haze)+.74*direct*albedo*vShade,1.-horizon);
}`,treeModels=Array.from({length:8},(c,l)=>{const k=treeBoughTexture(31249+l*7919),f=new T.ShaderMaterial({...horizonBlend,side:T.DoubleSide,uniforms:{...uniforms,map:{value:k}},vertexShader:treeVert,fragmentShader:treeFrag});return(touchDisplay?[0,1,2,3,4]:[0,1,2]).map(e=>{const M=[800,400,160,800,800][e];return treeGeometry(l,e>=3?0:e,e>=3,e===4).map(({band:s,low:i,high:d,radius:g})=>{const h=new T.InstancedMesh(s,f,M),a=new T.InstancedBufferAttribute(new Int16Array(M*2),2,!0);return s.setAttribute("aFade",a.setUsage(T.DynamicDrawUsage)),h.instanceMatrix.setUsage(T.DynamicDrawUsage),h.renderOrder=e>=3?1:(3-e)*.25,h.frustumCulled=!1,h.count=0,scene.add(h),{mesh:h,low:i,high:d,radius:g}})})}),forest=[],treeFrustum=new T.Frustum,treeProjection=new T.Matrix4,forestGroups=[],groupTrees=16;let treeCount=0,forestCos=1,forestSin=0;function beginForest(c,l){treeCount=0,forestCos=c,forestSin=l}function placeTree(c,l,k,f,e,M,s,i){const d=forest[treeCount]??={matrix:new T.Matrix4,bounds:new T.Box3},g=forestGroups[Math.floor(treeCount/groupTrees)]??=new T.Box3;treeCount%groupTrees===0&&g.makeEmpty(),treeCount++,d.x=l,d.y=k,d.z=f,d.rot=s,d.ready=!1;const h=1-smoothSnow((Math.hypot(l,f)-38)/58);let a=0,F=0;if(h>0){const $=snowAir.time,x=s-yaw+M*.31,R=.76+.16*sin(1.43*$+x)+.08*sin(2.62*$+x*3),_=h*R*min(M,10);a=_*clamp(snowAir.heavyX*.0028,-.036,.036),F=_*clamp(snowAir.heavyS*.0028,-.036,.036)}d.bend=a,d.bendZ=F,d.sweep=Math.hypot(a,F);const O=e*1.35+d.sweep;d.bounds.min.set(l-O,k-.1*M,f-O),d.bounds.max.set(l+O,k+1.02*M,f+O),g.union(d.bounds),d.models=treeModels[c],d.radius=e,d.height=M,d.horizonFade=i}function prepareTree(c){const{x:l,y:k,z:f,rot:e,bend:M,bendZ:s,radius:i,height:d}=c,g=sin(e*.5),h=cos(e*.5),a=(1-g*(g+g))*i,F=h*(g+g)*i;c.matrix.set(a,M*forestCos-s*forestSin,F,l,0,d,0,k,-F,-M*forestSin-s*forestCos,a,f,0,0,0,1),c.range=Math.hypot(l,f),c.distance=c.range/clamp(d*.14,.38,1),c.ready=!0}const treeMeshes=treeModels.flat(2).map(c=>c.mesh),treePlanes=new Float64Array(6);function addTreeInstance(c,l,k){const f=c.matrix.elements;for(const{mesh:e,low:M,high:s,radius:i}of c.models[l]){const d=c.radius*i+c.sweep;let g=!0;for(let h=0;h<6;h++){const a=treeFrustum.planes[h],F=a.normal,O=F.y>=0?s:M;if(F.x*f[12]+F.y*(f[13]+c.height*O)+F.z*f[14]+a.constant+d*treePlanes[h]<-.001){g=!1;break}}g&&(e.geometry.attributes.aFade.setXY(e.count,k,c.horizonFade),e.setMatrixAt(e.count++,c.matrix))}}scene.onBeforeRender=(c,l,k)=>{treeProjection.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),treeFrustum.setFromProjectionMatrix(treeProjection),clipLandscape(k,treeFrustum),clipSnow(treeProjection);for(let s=0;s<6;s++){const i=treeFrustum.planes[s].normal;treePlanes[s]=Math.hypot(i.x,i.z)}const f=touchDisplay&&cfg.preset<2,e=(cfg.preset===1?112:91)-25*beamUniforms.snowDensity.value,M=k===camera?[.72,1,1.22][cfg.preset]:.34;for(const s of treeMeshes)s.count=0;for(let s=0;s<treeCount;s++){if(s%groupTrees===0&&!treeFrustum.intersectsBox(forestGroups[s/groupTrees])){s+=groupTrees-1;continue}const i=forest[s];if(!treeFrustum.intersectsBox(i.bounds))continue;if(i.ready||prepareTree(i),k.userData.mobileMirror){addTreeInstance(i,4,0);continue}if(f){if(i.range>e){const F=min(1,(i.range-e)/12);F<1&&addTreeInstance(i,3,F),addTreeInstance(i,4,F<1?-F:0);continue}const a=k===camera?clamp((i.distance-(cfg.preset===1?25:17))/6,0,1):1;a<1&&addTreeInstance(i,0,a),a>0&&addTreeInstance(i,3,a<1?-a:0);continue}const d=i.distance/M,g=d<17?2:d<40?1:0,h=g===2?(d-14)/3:g===1?(d-34)/6:0;g>0&&h>0&&addTreeInstance(i,g-1,-h),addTreeInstance(i,g,max(0,h))}for(const s of treeMeshes)if(s.visible=s.count>0,s.visible){const i=s.geometry.attributes.aFade;i.clearUpdateRanges(),i.addUpdateRange(0,s.count*2),i.needsUpdate=!0,s.instanceMatrix.clearUpdateRanges(),s.instanceMatrix.addUpdateRange(0,s.count*16),s.instanceMatrix.needsUpdate=!0}};const beamShadows=(()=>{const c=new T.PerspectiveCamera(60,2.6,.24,228),l=beamUniforms;c.layers.set(6);const k=[],f=[],e=new Map,M={side:T.DoubleSide,colorWrite:!1},s=new T.MeshDepthMaterial(M),i="void main(){gl_FragColor=vec4(1.);}",d=new T.ShaderMaterial({...M,fragmentShader:i,uniforms:{sections:uniforms.sections},vertexShader:sectionGLSL+`
  attribute vec4 snowMark;
  attribute float settled;
  void main(){
   gl_Position=projectionMatrix*modelViewMatrix*vec4(bendRoad(sectionFrame(),position+vec3(0.,snowMark.x+settled,0.)),1.);
  }`});function g(x,R){x.layers.enable(6),f.push({mesh:x,material:R})}g(coarseMesh,d),g(detailMesh,d);for(const x of batches)x.material.depthWrite&&g(x,s);for(const x of treeMeshes){const R=x.material.uniforms.map;e.has(R)||e.set(R,new T.ShaderMaterial({...M,uniforms:{map:R},vertexShader:treeVert,fragmentShader:`
    uniform sampler2D map;
    varying vec2 v;
    varying float vPart;
    flat varying float horizon;
    void main(){
     // Thin the shadow with the crown. Anchor coverage to branch UVs.
     if(horizon>0.&&fract(dot(floor(v*128.),vec2(.75488,.56984)))<horizon)discard;
     if(vPart<.5&&texture2D(map,v).a<.32)discard;
     gl_FragColor=vec4(1.);
    }`})),g(x,e.get(R))}let h;const a=new T.OrthographicCamera(-52,52,29,-29,.2,330);a.layers.set(6);const F=new T.Vector3(0,0,-29);function O(){const x=touchDisplay?768:cfg.preset===2?2048:1024;h||(h=new T.WebGLRenderTarget(x,x/2),h.depthTexture=new T.DepthTexture(x,x/2,T.UnsignedIntType)),h.setSize(x,x/2),a.position.copy(F).addScaledVector(l.solDir.value,161),a.lookAt(F),a.updateMatrixWorld(),l.solClip.value.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),renderer.setRenderTarget(h),renderer.clear(),renderer.render(scene,a),l.solSoft.value=1/x,l.solMap.value=h.depthTexture}function $(){l.solSoft.value=0;const x=solar.sun&&cfg.preset>0&&(!touchDisplay||cfg.preset===2),R=solar.lamps>=.19||l.mainBeam.value>.01||l.fogBeam.value>.01,_=l.beamMaps.value=R?touchDisplay?+(cfg.preset===2):cfg.preset:0;if(!_&&!x)return;const Y=_===2?1280:800,E=_===2?512:320;l.beamPixel.value.set(1/Y,1/E);const X=renderer.getRenderTarget();try{for(const U of f)U.original=U.mesh.material,U.mesh.material=U.material;x&&O();for(let U=0;U<_;U++){if(!k[U]){const ne=k[U]=new T.WebGLRenderTarget(Y,E);ne.depthTexture=new T.DepthTexture(Y,E,T.UnsignedIntType)}const J=k[U];J.setSize(Y,E),c.quaternion.copy(bodyRotation),c.position.set(_===1?0:U?.616:-.616,.648,-1.91).applyQuaternion(bodyRotation),c.updateMatrixWorld(),(U?l.beamClipB:l.beamClipA).value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),renderer.setRenderTarget(J),renderer.clear(),renderer.render(scene,c),(U?l.beamDepthB:l.beamDepthA).value=J.depthTexture}}finally{for(const U of f)U.mesh.material=U.original;renderer.setRenderTarget(X)}}return{draw:$}})();
