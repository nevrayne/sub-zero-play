function treeBoughTexture(p){const h=surface(448,896),e=rng(p),M=Math.PI;h.lineCap="round",h.lineJoin="round";const s=35,a=891,l=448*.5,x=(e()-.5)*448*.085,f=o=>l+x*Math.sin(M*o)*(.58+.42*o),r=o=>a+(s-a)*o,F=o=>Math.pow(Math.sin(M*Math.min(1,.075+.9*o)),.6),X=(o,d,y)=>o+(d-o)*y,J=o=>o<0?0:o>1?1:o;function v(o,d,y,i,U,E,te){h.globalAlpha=te,h.strokeStyle=E,h.lineWidth=U,h.beginPath(),h.moveTo(o,d),h.lineTo(y,i),h.stroke()}function L(o,d,y,i,U,E,te){const Q=J(E+(e()-.5)*.34),W=te&&e()<te?.35+.65*e():0,re=Math.cos(y),ie=Math.sin(y),n=o+re*i,t=d+ie*i,z=o+re*i*.14,b=d+ie*i*.14,S=J(Q*.52+(e()-.5)*.22);v(o,d,n,t,U*2.05,"rgb("+Math.round(14+24*S)+","+Math.round(23+29*S)+","+Math.round(24+29*S)+")",.94);const w=Math.round(36+52*Q+90*W),A=Math.round(52+58*Q+84*W),D=Math.round(51+57*Q+86*W);v(z,b,n,t,U,"rgb("+w+","+A+","+D+")",.97)}function G(o,d,y,i){const U=1-i;return[U*U*o[0]+2*U*i*d[0]+i*i*y[0],U*U*o[1]+2*U*i*d[1]+i*i*y[1]]}function Y(o,d,y,i){const U=2*(1-i)*(d[0]-o[0])+2*i*(y[0]-d[0]),E=2*(1-i)*(d[1]-o[1])+2*i*(y[1]-d[1]);return Math.atan2(E,U)}function Z(o,d,y,i,U,E,te,Q,W){const re=Math.cos(y),ie=Math.sin(y),n=[o,d],t=[o+re*i*.52,d+ie*i*.52],z=[t[0]+Math.cos(y+U)*i*.5,t[1]+Math.sin(y+U)*i*.5];let b=n;for(let D=1;D<=6;D++){const u=D/6,m=G(n,t,z,u),P=X(5.2,1.25,u)*E;v(b[0],b[1],m[0],m[1],P,"rgb(40,37,33)",.95),b=m}if(Q>0){const D=Q>1?2+Math.floor(e()*2):1;for(let u=0;u<D;u++){const m=.22+.52*e(),P=G(n,t,z,m),R=Y(n,t,z,m),I=e()<.5?-1:1,q=i*(.23+.17*e());Z(P[0],P[1],R+I*(.62+.26*e()),q,-I*(.18+.16*e()),E*.86,te*.93-.04,Q-1,W)}}const S=Math.max(4,i/21);for(let D=S*.6;D<i*.96;D+=S*(.82+.36*e())){const u=D/i,m=G(n,t,z,u),P=Y(n,t,z,u),R=1-.22*u;for(const I of[-1,1]){if(e()<.1)continue;const q=e()<.36?2:1;for(let g=0;g<q;g++){const N=P+I*(.5+.38*e())+(e()-.5)*.16;L(m[0],m[1],N,(16+15*e())*R*E,(1.6+1.4*e())*E,J(te+(u-.5)*.28),W)}}}const w=z,A=Y(n,t,z,1);for(let D=0;D<7;D++)L(w[0],w[1],A+(e()-.5)*1.5,(19+15*e())*E,(2.6+1.5*e())*E,te+.08,W)}let H=[f(0),r(0)];for(let o=1;o<=14;o++){const d=o/14,y=[f(d),r(d)],i=X(12.5,2.1,Math.pow(d,.72));v(H[0],H[1],y[0],y[1],i,"rgb(41,35,31)",.97),v(H[0]-i*.2,H[1],y[0]-i*.16,y[1],Math.max(1,i*.25),"rgb(89,79,67)",.35),H=y}const B=29+Math.floor(e()*5),K=.09+.11*e();for(let o=0;o<B;o++){const d=Math.min(.975,Math.max(.025,(o+.55+(e()-.5)*.32)/B)),y=o%2?1:-1;if(e()<.05)continue;const i=Math.min(448*.46*F(d),r(d)-25),U=i*(.58+.46*e()),E=-M/2+y*(.9-.3*d+(e()-.5)*.15);Z(f(d),r(d),E,U,-y*(.15+.17*e()),.9+.22*e(),.39+.32*d+.24*e(),1,K)}for(let o=.03;o<.98;o+=.018+.012*e())for(const d of[-1,1])if(e()<.78){const y=-M/2+d*(.55+.38*e())+x/448*.3,i=f(o),U=r(o);L(i,U,y,17+13*e(),2.6+1.3*e(),.46+.26*e(),K)}for(let o=0;o<12;o++)L(f(.985),r(.985),-M/2+(e()-.5)*1.55,20+15*e(),2.6+1.6*e(),.64+.2*e(),K);h.globalAlpha=1;const ne=tex(h);return ne.anisotropy=4,ne.needsUpdate=!0,ne}function treeGeometry(p,c,k=!1,h=!1){const e=rng(20912+p*7919),M=c===2,s=c===0,a=[],l=[],x=[],f=[],r=[],F=0,X=1,J=2;function v(n,t,z,b,S,w,A){return a.push(n,t,z),l.push(b,S),x.push(w),f.push(A),x.length-1}function L(n,t,z,b){r.push(n,t,z,t,b,z)}const G=(e()-.5)*.11,Y=(e()-.5)*.11,Z=n=>sin(Math.PI*n*.82),H=k?4:[6,9,14][c],B=k?[0,.24,.7,1]:[0,.035,.11,.24,.46,.7,.88,1];for(let n=0;n<B.length;n++){const t=B[n],z=.052*(1-t)**.8+.003+.022*Math.exp(-52*t);for(let b=0;b<=H;b++){const S=b*tau/H,w=z*(1+.055*cos(5*S+t*7)+.035*sin(3*S-t*12)),A=v(G*Z(t)+w*cos(S),t,Y*Z(t)+w*sin(S),b/H,t,J,(.56+.34*Math.exp(-t*11))*(n===0?.45:1));b&&n&&L(A-H-1,A-H-2,A,A-1)}}function K(n,t,z,b,S,w,A,D){const u=s?2:3;for(let m=0;m<=A;m++){const P=m/A,[R,I,q]=n(P),g=b*(1.12-.32*P);for(let N=0;N<u;N++){const j=N*2/(u-1)-1,se=(w*j-S*(s?.35:abs(j)))*(.6+.4*sin(Math.PI*P)),oe=v(R+t*g*j,I+se,q+z*g*j,N/(u-1),P,F,D*(.49+.51*P+.12*abs(j)));m&&N&&L(oe-u-1,oe-u,oe-1,oe)}}}function ne(n,t,z,b,S,w,A,D,u,m,P){const R=P?5:[3,5,12][c],I=P?6:[3,5,8][c];let q=0;for(let g=0;g<=R;g++){const N=g/R,j=b+(S-b)*N,[se,oe,fe]=n(j),de=Math.pow(sin(Math.PI*N),.38),ue=w*de*(.87+.28*sin(14*N+u)+.19*cos(25*N-u)),pe=A*de*(.86+.25*cos(15*N+u)+.15*sin(32*N+u)),O=x.length;for(let _=0;_<(g===0||g===R?1:I);_++){const C=_*tau/I,V=sin(C),$=g===0||g===R?0:cos(C),ee=ue*(V*(1+.22*sin(23*N+u+3*C))+.24*cos(u+10*N)),ce=pe*(.16+.81*$+.16*sin(19*N+u+2*C))+ee*D;v(se+ee*t,oe+ce,fe+ee*z,$,j,X,m*(.57+.43*j+.09*$))}if(g)for(let _=0;_<I;_++){const C=(_+1)%I;g===1?r.push(q,O+C,O+_):g===R?r.push(q+_,q+C,O):L(q+_,q+C,O+_,O+C)}q=O}}function o(n,t,z,b){for(let w=0;w<=4;w++){const A=w*.21,[D,u,m]=n(A),P=.012*b*(1-.91*A),R=x.length;for(let I=0;I<5;I++){const q=tau*I/5,g=P*sin(q);v(D+g*t,u+P*.23*cos(q),m+g*z,I/5,A,J,.52+.2*A);const N=(I+1)%5;w&&L(R-5+I,R-5+N,R+I,R+N)}}}const d=[0],y=17+Math.floor(4*e()),i=.095+.073*e(),U=.63+.31*e(),E=.052+.044*e(),te=.68+.24*e();let Q=e()*tau;for(let n=0;n<y;n++){n&&!s&&n%(M?4:7)===0&&y-n>=3&&d.push(r.length);const t=n/(y-1),z=i+(.978-i)*t,b=(1-.985*t)**te*(.87+.16*sin(Math.PI*min(1,t*2+.1))),S=Math.round(10-4*t+2*e());Q+=2.4+(e()-.5)*.8;for(let w=0;w<S;w++){let O=function(V){const $=g*V,ee=N*V*V;return[I+D*$+m*ee,R+ue*V-de*V*(1.44-.44*V)+pe*V**5,q+u*$+P*ee]};var re=O;if(e()<.07)continue;const A=Q+(w+.6*e())*tau/S,D=cos(A),u=sin(A),m=-u,P=D,R=z+(e()-.5)*(.043-.03*t),I=G*Z(R),q=Y*Z(R),g=b*(.64+.46*e()),N=g*(e()-.5)*.29,j=g*(.23+.085*e()),se=(e()-.5)*.09,oe=e()<U+.09*t,fe=oe?.7+.5*e():.4,de=g*E*(1-.75*t)*fe*(.58+.81*e()),ue=g*(.012+.14*t*t+(e()-.5)*.05),pe=g*(.006+.021*e()),_=(.79+.27*e())*(.89+.16*t);if(k?h?n%4===0&&w%2===0&&K(O,m,P,j*2.15,.038*g,se*j,1,_):n%2===0&&K(O,m,P,j*1.35,.038*g,se*j,1,_):K(O,m,P,j,.038*g,se*j,[2,3,5][c],_),M&&g>.22&&o(O,m,P,g),oe){const V=.07+.26*e(),$=.79+.18*e(),ee=j*(.37+.29*e()),ce=(.012+.016*e())*Math.pow(g,.72)*fe,he=e()*tau;k||ne(O,m,P,V,$,ee,ce,se,he,_,!1)}if(s||g<.14)continue;const C=rng(18348+p*9887+n*301+w*31);for(let V=0;V<8;V++){let xe=function(le){return[ce+me*ae*le,he-Me*le*(1.55-.55*le)+Te*le**4,we+ge*ae*le]};var ie=xe;const $=V%2?1:-1,ee=.17+.079*V+.07*C(),[ce,he,we]=O(ee),ae=g*(.23+.19*C())*(1-.35*ee),ve=A+$*(.58+.67*C()),me=cos(ve),ge=sin(ve),Me=ae*(.046+.142*C()),Te=ae*.075*C(),ye=ae*(.33+.13*C()),be=_*(.7+.36*C()),ze=oe&&C()<.7,Se=C()*tau;!M&&V%4<2||(K(xe,-ge,me,ye,ae*.048,$*ae*.015,M?2:1,be),ze&&M&&ne(xe,-ge,me,.03,.87,ye*.63,.041*ae,0,Se,be,!0))}}}for(let n=0;n<(h?0:6);n++){const t=n*tau/6,z=cos(t),b=sin(t),S=.024+.041*e();K(w=>[G*Z(.95)+z*S*w,.934+.073*w,Y*Z(.95)+b*S*w],-b,z,.046,.006,0,2,1.1)}const W=new T.BufferGeometry;return W.setAttribute("position",new T.Float32BufferAttribute(a,3)),W.setAttribute("uv",new T.Float32BufferAttribute(l,2)),W.setAttribute("aPart",new T.Float32BufferAttribute(x,1)),W.setAttribute("aShade",new T.Float32BufferAttribute(f,1)),W.setIndex(r),W.computeVertexNormals(),d.push(r.length),d.slice(1).map((n,t)=>{const z=d[t],b=new T.BufferGeometry;for(const[u,m]of Object.entries(W.attributes))b.setAttribute(u,m);b.setIndex(W.index),b.setDrawRange(z,n-z);const S=W.attributes.position.array;let w=1/0,A=-1/0,D=0;for(let u=z;u<n;u++){const m=3*r[u];w=min(w,S[m+1]),A=max(A,S[m+1]),D=max(D,S[m]*S[m]+S[m+2]*S[m+2])}return{band:b,low:w,high:A,radius:sqrt(D)}})}const treeVert=`attribute float aPart,aShade,aFade;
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
}`,treeFrag=canopyGLSL+headlightsGLSL+`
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
}`,treeModels=Array.from({length:8},(p,c)=>{const k=treeBoughTexture(31249+c*7919),h=new T.ShaderMaterial({...horizonBlend,side:T.DoubleSide,uniforms:{...uniforms,map:{value:k}},vertexShader:treeVert,fragmentShader:treeFrag});return(touchDisplay?[0,1,2,3,4]:[0,1,2]).map(e=>{const M=[800,400,160,800,800][e];return treeGeometry(c,e>=3?0:e,e>=3,e===4).map(({band:s,low:a,high:l,radius:x})=>{const f=new T.InstancedMesh(s,h,M),r=new T.InstancedBufferAttribute(new Float32Array(M),1);return s.setAttribute("aFade",r.setUsage(T.DynamicDrawUsage)),f.instanceMatrix.setUsage(T.DynamicDrawUsage),f.renderOrder=e>=3?1:(3-e)*.25,f.frustumCulled=!1,f.count=0,scene.add(f),{mesh:f,low:a,high:l,radius:x}})})}),forest=[],treeFrustum=new T.Frustum,treeProjection=new T.Matrix4,forestGroups=[],groupTrees=16;let treeCount=0,forestCos=1,forestSin=0;function beginForest(p,c){treeCount=0,forestCos=p,forestSin=c}function placeTree(p,c,k,h,e,M,s,a){const l=forest[treeCount]??={matrix:new T.Matrix4,bounds:new T.Box3},x=forestGroups[Math.floor(treeCount/groupTrees)]??=new T.Box3;treeCount%groupTrees===0&&x.makeEmpty(),treeCount++,l.x=c,l.y=k,l.z=h,l.rot=s,l.ready=!1;const f=1-smoothSnow((Math.hypot(c,h)-38)/58);let r=0,F=0;if(f>0){const J=snowAir.time,v=s-yaw+M*.31,L=.76+.16*sin(1.43*J+v)+.08*sin(2.62*J+v*3),G=f*L*min(M,10);r=G*clamp(snowAir.heavyX*.0028,-.036,.036),F=G*clamp(snowAir.heavyS*.0028,-.036,.036)}l.bend=r,l.bendZ=F,l.sweep=Math.hypot(r,F);const X=e*1.35+l.sweep;l.bounds.min.set(c-X,k-.1*M,h-X),l.bounds.max.set(c+X,k+1.02*M,h+X),x.union(l.bounds),l.models=treeModels[p],l.radius=e,l.height=M,l.horizonFade=a}function prepareTree(p){const{x:c,y:k,z:h,rot:e,bend:M,bendZ:s,radius:a,height:l}=p,x=sin(e*.5),f=cos(e*.5),r=(1-x*(x+x))*a,F=f*(x+x)*a;p.matrix.set(r,M*forestCos-s*forestSin,F,c,0,l,0,k,-F,-M*forestSin-s*forestCos,r,h,0,0,0,1),p.range=Math.hypot(c,h),p.distance=p.range/clamp(l*.14,.38,1),p.ready=!0}const treeMeshes=treeModels.flat(2).map(p=>p.mesh),treePlanes=new Float64Array(6);function addTreeInstance(p,c,k){const h=p.matrix.elements;for(const{mesh:e,low:M,high:s,radius:a}of p.models[c]){const l=p.radius*a+p.sweep;let x=!0;for(let f=0;f<6;f++){const r=treeFrustum.planes[f],F=r.normal,X=F.y>=0?s:M;if(F.x*h[12]+F.y*(h[13]+p.height*X)+F.z*h[14]+r.constant+l*treePlanes[f]<-.001){x=!1;break}}x&&(e.geometry.attributes.aFade.setX(e.count,k),e.setMatrixAt(e.count++,p.matrix))}}scene.onBeforeRender=(p,c,k)=>{treeProjection.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),treeFrustum.setFromProjectionMatrix(treeProjection),clipLandscape(k,treeFrustum),clipSnow(treeProjection);for(let s=0;s<6;s++){const a=treeFrustum.planes[s].normal;treePlanes[s]=Math.hypot(a.x,a.z)}const h=touchDisplay&&cfg.preset<2,e=(cfg.preset===1?112:91)-25*beamUniforms.snowDensity.value,M=k===camera?[.72,1,1.22][cfg.preset]:.34;for(const s of treeMeshes)s.count=0;for(let s=0;s<treeCount;s++){if(s%groupTrees===0&&!treeFrustum.intersectsBox(forestGroups[s/groupTrees])){s+=groupTrees-1;continue}const a=forest[s];if(!treeFrustum.intersectsBox(a.bounds))continue;if(a.ready||prepareTree(a),k.userData.mobileMirror){addTreeInstance(a,4,2+a.horizonFade);continue}if(h){if(a.range>e){const F=min(1,(a.range-e)/12);F<1&&addTreeInstance(a,3,F),addTreeInstance(a,4,F<1?-F:2+a.horizonFade);continue}const r=k===camera?clamp((a.distance-(cfg.preset===1?25:17))/6,0,1):1;r<1&&addTreeInstance(a,0,r),r>0&&addTreeInstance(a,3,r<1?-r:2+a.horizonFade);continue}const l=a.distance/M,x=l<17?2:l<40?1:0,f=x===2?(l-14)/3:x===1?(l-34)/6:2+a.horizonFade;x>0&&f>0&&addTreeInstance(a,x-1,-f),addTreeInstance(a,x,max(0,f))}for(const s of treeMeshes)if(s.visible=s.count>0,s.visible){const a=s.geometry.attributes.aFade;a.clearUpdateRanges(),a.addUpdateRange(0,s.count),a.needsUpdate=!0,s.instanceMatrix.clearUpdateRanges(),s.instanceMatrix.addUpdateRange(0,s.count*16),s.instanceMatrix.needsUpdate=!0}};const beamShadows=(()=>{const p=new T.PerspectiveCamera(60,2.6,.24,228),c=beamUniforms;p.layers.set(6);const k=[],h=[],e=new Map,M={side:T.DoubleSide,colorWrite:!1},s=new T.MeshDepthMaterial(M),a="void main(){gl_FragColor=vec4(1.);}",l=new T.ShaderMaterial({...M,fragmentShader:a,uniforms:{sections:uniforms.sections},vertexShader:sectionGLSL+`
  attribute vec4 snowMark;
  attribute float settled;
  void main(){
   gl_Position=projectionMatrix*modelViewMatrix*vec4(bendRoad(sectionFrame(),position+vec3(0.,snowMark.x+settled,0.)),1.);
  }`});function x(v,L){v.layers.enable(6),h.push({mesh:v,material:L})}x(coarseMesh,l),x(detailMesh,l);for(const v of batches)v.material.depthWrite&&x(v,s);for(const v of treeMeshes){const L=v.material.uniforms.map;e.has(L)||e.set(L,new T.ShaderMaterial({...M,uniforms:{map:L},vertexShader:treeVert,fragmentShader:`
    uniform sampler2D map;
    varying vec2 v;
    varying float vPart;
    void main(){
     if(vPart<.5&&texture2D(map,v).a<.32)discard;
     gl_FragColor=vec4(1.);
    }`})),x(v,e.get(L))}let f;const r=new T.OrthographicCamera(-52,52,29,-29,.2,330);r.layers.set(6);const F=new T.Vector3(0,0,-29);function X(){const v=touchDisplay?768:cfg.preset===2?2048:1024;f||(f=new T.WebGLRenderTarget(v,v/2),f.depthTexture=new T.DepthTexture(v,v/2,T.UnsignedIntType)),f.setSize(v,v/2),r.position.copy(F).addScaledVector(c.solDir.value,161),r.lookAt(F),r.updateMatrixWorld(),c.solClip.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),renderer.setRenderTarget(f),renderer.clear(),renderer.render(scene,r),c.solSoft.value=1/v,c.solMap.value=f.depthTexture}function J(){c.solSoft.value=0;const v=solar.sun&&cfg.preset>0&&(!touchDisplay||cfg.preset===2),L=solar.lamps>=.19||c.mainBeam.value>.01||c.fogBeam.value>.01,G=c.beamMaps.value=L?touchDisplay?+(cfg.preset===2):cfg.preset:0;if(!G&&!v)return;const Y=G===2?1280:800,Z=G===2?512:320;c.beamPixel.value.set(1/Y,1/Z);const H=renderer.getRenderTarget();try{for(const B of h)B.original=B.mesh.material,B.mesh.material=B.material;v&&X();for(let B=0;B<G;B++){if(!k[B]){const ne=k[B]=new T.WebGLRenderTarget(Y,Z);ne.depthTexture=new T.DepthTexture(Y,Z,T.UnsignedIntType)}const K=k[B];K.setSize(Y,Z),p.quaternion.copy(bodyRotation),p.position.set(G===1?0:B?.616:-.616,.648,-1.91).applyQuaternion(bodyRotation),p.updateMatrixWorld(),(B?c.beamClipB:c.beamClipA).value.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse),renderer.setRenderTarget(K),renderer.clear(),renderer.render(scene,p),(B?c.beamDepthB:c.beamDepthA).value=K.depthTexture}}finally{for(const B of h)B.mesh.material=B.original;renderer.setRenderTarget(H)}}return{draw:J}})();
