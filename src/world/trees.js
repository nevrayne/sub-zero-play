function treeBoughTexture(n){const l=surface(448,896),e=rng(n),x=Math.PI;l.lineCap="round",l.lineJoin="round";const r=35,f=891,c=448*.5,u=(e()-.5)*448*.085,b=t=>c+u*Math.sin(x*t)*(.58+.42*t),s=t=>f+(r-f)*t,m=t=>Math.pow(Math.sin(x*Math.min(1,.075+.9*t)),.6),C=(t,i,a)=>t+(i-t)*a,ee=t=>t<0?0:t>1?1:t;function y(t,i,a,o,g,S,B){l.globalAlpha=B,l.strokeStyle=S,l.lineWidth=g,l.beginPath(),l.moveTo(t,i),l.lineTo(a,o),l.stroke()}function W(t,i,a,o,g,S,B){const G=ee(S+(e()-.5)*.34),N=B&&e()<B?.35+.65*e():0,R=Math.cos(a),ae=Math.sin(a),J=t+R*o,X=i+ae*o,te=t+R*o*.14,se=i+ae*o*.14,h=ee(G*.52+(e()-.5)*.22);y(t,i,J,X,g*2.05,"rgb("+Math.round(14+24*h)+","+Math.round(23+29*h)+","+Math.round(24+29*h)+")",.94);const p=Math.round(36+52*G+90*N),_=Math.round(52+58*G+84*N),v=Math.round(51+57*G+86*N);y(te,se,J,X,g,"rgb("+p+","+_+","+v+")",.97)}function Z(t,i,a,o){const g=1-o;return[g*g*t[0]+2*g*o*i[0]+o*o*a[0],g*g*t[1]+2*g*o*i[1]+o*o*a[1]]}function O(t,i,a,o){const g=2*(1-o)*(i[0]-t[0])+2*o*(a[0]-i[0]),S=2*(1-o)*(i[1]-t[1])+2*o*(a[1]-i[1]);return Math.atan2(S,g)}function pe(t,i,a,o,g,S,B,G,N){const R=Math.cos(a),ae=Math.sin(a),J=[t,i],X=[t+R*o*.52,i+ae*o*.52],te=[X[0]+Math.cos(a+g)*o*.5,X[1]+Math.sin(a+g)*o*.5];let se=J;for(let v=1;v<=6;v++){const k=v/6,w=Z(J,X,te,k),A=C(5.2,1.25,k)*S;y(se[0],se[1],w[0],w[1],A,"rgb(40,37,33)",.95),se=w}if(G>0){const v=G>1?2+Math.floor(e()*2):1;for(let k=0;k<v;k++){const w=.22+.52*e(),A=Z(J,X,te,w),Q=O(J,X,te,w),P=e()<.5?-1:1,L=o*(.23+.17*e());pe(A[0],A[1],Q+P*(.62+.26*e()),L,-P*(.18+.16*e()),S*.86,B*.93-.04,G-1,N)}}const h=Math.max(4,o/21);for(let v=h*.6;v<o*.96;v+=h*(.82+.36*e())){const k=v/o,w=Z(J,X,te,k),A=O(J,X,te,k),Q=1-.22*k;for(const P of[-1,1]){if(e()<.1)continue;const L=e()<.36?2:1;for(let F=0;F<L;F++){const q=A+P*(.5+.38*e())+(e()-.5)*.16;W(w[0],w[1],q,(16+15*e())*Q*S,(1.6+1.4*e())*S,ee(B+(k-.5)*.28),N)}}}const p=te,_=O(J,X,te,1);for(let v=0;v<7;v++)W(p[0],p[1],_+(e()-.5)*1.5,(19+15*e())*S,(2.6+1.5*e())*S,B+.08,N)}let re=[b(0),s(0)];for(let t=1;t<=14;t++){const i=t/14,a=[b(i),s(i)],o=C(12.5,2.1,Math.pow(i,.72));y(re[0],re[1],a[0],a[1],o,"rgb(41,35,31)",.97),y(re[0]-o*.2,re[1],a[0]-o*.16,a[1],Math.max(1,o*.25),"rgb(89,79,67)",.35),re=a}const ue=29+Math.floor(e()*5),fe=.09+.11*e();for(let t=0;t<ue;t++){const i=Math.min(.975,Math.max(.025,(t+.55+(e()-.5)*.32)/ue)),a=t%2?1:-1;if(e()<.05)continue;const o=Math.min(448*.46*m(i),s(i)-25),g=o*(.58+.46*e()),S=-x/2+a*(.9-.3*i+(e()-.5)*.15);pe(b(i),s(i),S,g,-a*(.15+.17*e()),.9+.22*e(),.39+.32*i+.24*e(),1,fe)}for(let t=.03;t<.98;t+=.018+.012*e())for(const i of[-1,1])if(e()<.78){const a=-x/2+i*(.55+.38*e())+u/448*.3,o=b(t),g=s(t);W(o,g,a,17+13*e(),2.6+1.3*e(),.46+.26*e(),fe)}for(let t=0;t<12;t++)W(b(.985),s(.985),-x/2+(e()-.5)*1.55,20+15*e(),2.6+1.6*e(),.64+.2*e(),fe);l.globalAlpha=1;const me=tex(l);return me.anisotropy=4,me}function treeGeometry(n,d,z=!1,l=!1){const e=rng(20912+n*7919),x=d===2,r=d===0,f=[],c=[],u=[],b=[],s=[],m=0,C=1,ee=2;function y(t,i,a,o,g,S,B){return f.push(t,i,a),c.push(o,g),u.push(S),b.push(B),u.length-1}function W(t,i,a,o){s.push(t,i,a,i,o,a)}const Z=[0];if(n===1||n===5||n>=8)winterWood(n,d,z,l,y,W);else{let S=function(h,p,_,v,k,w,A,Q){const P=r?2:3;for(let L=0;L<=A;L++){const F=L/A,[q,j,H]=h(F),M=v*(1.12-.32*F);for(let U=0;U<P;U++){const V=U*2/(P-1)-1,ie=(w*V-k*(r?.35:abs(V)))*(.6+.4*sin(Math.PI*F)),oe=y(q+p*M*V,j+ie,H+_*M*V,U/(P-1),F,m,Q*(.49+.51*F+.12*abs(V)));L&&U&&W(oe-P-1,oe-P,oe-1,oe)}}},B=function(h,p,_,v,k,w,A,Q,P,L,F){const q=F?4:[3,5,10][d],j=F?5:[3,5,7][d];let H=0;for(let M=0;M<=q;M++){const U=M/q,V=v+(k-v)*U,[ie,oe,de]=h(V),he=Math.pow(sin(Math.PI*U),.38),ge=w*he*(1.025+.28*sin(14*U+P)+.19*cos(25*U-P)),ve=A*he*(.97+.25*cos(15*U+P)+.15*sin(32*U+P)),Y=u.length;for(let E=0;E<(M===0||M===q?1:j);E++){const I=E*tau/j,D=sin(I),$=M===0||M===q?0:cos(I),K=ge*(D*(1+.22*sin(23*U+P+3*I))+.24*cos(P+10*U)),ce=ve*(.16+.81*$+.16*sin(19*U+P+2*I))+K*Q;y(ie+K*p,oe+ce,de+K*_,$,V,C,L*(.57+.43*V+.09*$))}if(M)for(let E=0;E<j;E++){const I=(E+1)%j;M===1?s.push(H,Y+I,Y+E):M===q?s.push(H+E,H+I,Y):W(H+E,H+I,Y+E,Y+I)}H=Y}},G=function(h,p,_,v){for(let w=0;w<=4;w++){const A=w*.21,[Q,P,L]=h(A),F=.012*v*(1-.91*A),q=u.length;for(let j=0;j<5;j++){const H=tau*j/5,M=F*sin(H);y(Q+M*p,P+F*.23*cos(H),L+M*_,j/5,A,ee,.52+.2*A);const U=(j+1)%5;w&&W(q-5+j,q-5+U,q+j,q+U)}}};var pe=S,re=B,ue=G;const t=(e()-.5)*.11,i=(e()-.5)*.11,a=h=>sin(Math.PI*h*.82),o=z?4:[6,9,14][d],g=z?[0,.24,.7,1]:[0,.035,.11,.24,.46,.7,.88,1];for(let h=0;h<g.length;h++){const p=g[h],_=.052*(1-p)**.8+.003+.022*Math.exp(-52*p);for(let v=0;v<=o;v++){const k=v*tau/o,w=_*(1+.055*cos(5*k+p*7)+.035*sin(3*k-p*12)),A=y(t*a(p)+w*cos(k),p,i*a(p)+w*sin(k),v/o,p,ee,(.56+.34*Math.exp(-p*11))*(h===0?.45:1));v&&h&&W(A-o-1,A-o-2,A,A-1)}}const N=n===2||n===7,R=N?10:15+Math.floor(4*e()),ae=N?.37+.16*e():.067+.142*e(),J=.42+.53*e(),X=.038+.077*e(),te=N?.36:.52+.58*e();let se=e()*tau;for(let h=0;h<R;h++){h&&!r&&h%(x?4:7)===0&&R-h>=3&&Z.push(s.length);const p=h/(R-1),_=ae+(.978-ae)*p,v=(1-.985*p)**te*(.87+.16*sin(Math.PI*min(1,p*2+.1))),k=Math.round(10-4*p+2*e());se+=2.4+(e()-.5)*.8;for(let w=0;w<k;w++){let Y=function(D){const $=M*D,K=U*D*D;return[j+Q*$+L*K,q+ge*D-he*D*(1.44-.44*D)+ve*D**5,H+P*$+F*K]};var fe=Y;if(e()<(N?.16:.085))continue;const A=se+(w+.6*e())*tau/k,Q=cos(A),P=sin(A),L=-P,F=Q,q=_+(e()-.5)*(.043-.03*p),j=t*a(q),H=i*a(q),M=v*(.53+.51*e())*(1+.18*cos(A-n)),U=M*(e()-.5)*.29,V=M*(.255+.091*e()),ie=(e()-.5)*.09,oe=e()<J+.09*p,de=oe?.7+.5*e():.4,he=M*X*(1-.75*p)*de*(.58+.81*e()),ge=M*(.012+.14*p*p+(e()-.5)*.05),ve=M*(.006+.021*e()),E=(.79+.27*e())*(.89+.16*p);if(z){const D=h*3+w+n&7;if(l?D===0:!(D&1)){const K=(D+h+n&2?1:-1)*M*(l?.126:.081)*(.84+.16*cos(A*3));S(Y,L,F,V*(l?2.15:1.35),.038*M,K,1,E)}}else S(Y,L,F,V,.038*M,ie*V,[2,3,4][d],E);if(x&&M>.22&&G(Y,L,F,M),oe){const D=.07+.26*e(),$=.79+.18*e(),K=V*(.37+.29*e()),ce=(.012+.016*e())*Math.pow(M,.72)*de,xe=e()*tau;z||B(Y,L,F,D,$,K,ce,ie,xe,E,!1)}if(r||M<.14)continue;const I=rng(18348+n*9887+h*301+w*31);for(let D=0;D<8;D++){let we=function(le){return[ce+be*ne*le,xe-Se*le*(1.55-.55*le)+ke*le**4,Ae+ye*ne*le]};var me=we;const $=D%2?1:-1,K=.17+.079*D+.07*I(),[ce,xe,Ae]=Y(K),ne=M*(.23+.19*I())*(1-.35*K),Me=A+$*(.58+.67*I()),be=cos(Me),ye=sin(Me),Se=ne*(.046+.142*I()),ke=ne*.075*I(),ze=ne*(.33+.13*I()),Te=E*(.7+.36*I()),Pe=oe&&I()<.7,De=I()*tau;(x?D===2||D===5:D%4<2)||(S(we,-ye,be,ze,ne*.048,$*ne*.015,x?2:1,Te),Pe&&x&&B(we,-ye,be,.03,.87,ze*.63,.041*ne,0,De,Te,!0))}}}for(let h=0;h<(l?0:6);h++){const p=h*tau/6,_=cos(p),v=sin(p),k=.024+.041*e();S(w=>[t*a(.95)+_*k*w,.934+.073*w,i*a(.95)+v*k*w],-v,_,.046,.006,0,2,1.1)}}const O=new T.BufferGeometry;return O.setAttribute("position",new T.Float32BufferAttribute(f,3)),O.setAttribute("uv",new T.Float32BufferAttribute(c,2)),O.setAttribute("aPart",new T.Float32BufferAttribute(u,1)),O.setAttribute("aShade",new T.Float32BufferAttribute(b,1)),O.setIndex(s),O.computeVertexNormals(),Z.push(s.length),Z.slice(1).map((t,i)=>{const a=Z[i],o=new T.BufferGeometry;for(const[N,R]of Object.entries(O.attributes))o.setAttribute(N,R);o.setIndex(O.index),o.setDrawRange(a,t-a);const g=O.attributes.position.array;let S=1/0,B=-1/0,G=0;for(let N=a;N<t;N++){const R=3*s[N];S=min(S,g[R+1]),B=max(B,g[R+1]),G=max(G,g[R]*g[R]+g[R+2]*g[R+2])}return{band:o,low:S,high:B,radius:sqrt(G)}})}const treeVert=`attribute float aPart,aShade;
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
  float frost=smoothstep(.46,.79,patches+.34*a.r+.065*N.y);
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
  vec3 bark=vec3(.245,.184,.146)*(.35+.97*ridges+.47*cracks);
  if(vPart>2.5&&vPart<3.5){
   float splits=noiseAt(vec2(v.x*12.,local.y*18.)+patches*.54);
   float dark=smoothstep(.62,.85,splits+.19*ridges+.14*(1.-smoothstep(.0,2.,local.y)));
   bark=mix(vec3(.74,.714,.652)*(.75+.41*patches),vec3(.11,.092,.088),dark);
  }else if(vPart>3.5)bark=(vPart>4.5?vec3(.52,.362,.192):vec3(.29,.297,.31))*(.49+.87*patches);
  albedo=mix(bark,vec3(.65,.73,.81),frost);
 }
 // Skylight, blue bounce from the banks and a broad, low-contrast moon rim.
 float sky=.73+.29*N.y;
 float rim=pow(1.-clamp(dot(N,V),0.,1.),3.);
 vec3 moon=moonDirection;
 float silver=max(0.,dot(N,moon))*(.35+.65*rim)*(1.-.76*snowDensity);
 vec3 light=vec3(.135,.172,.208)*sky*(1.-.39*forestShade)+vec3(.096,.124,.18)*silver;
 vec3 towardLamps=normalize(vec3(0.,.648,-1.91)*signalFrame-pos);
 vec3 direct=headlampLight(pos)*crestShadow(pos)*sqrt(.13+.87*max(0.,dot(N,towardLamps)));
 // Diffuse return from the illuminated snow below the lower branches.
 if(signalState.w>.5&&local.y<3.8&&pos.z< -3.&&pos.z> -56.){
  vec3 foot=vec3(pos.x*.86,pos.y-local.y+.16,pos.z+.48);
  vec3 reflected=headlampLight(foot)*crestShadow(foot);
  direct+=reflected*vec3(.214,.246,.276)*max(.12,.52-.48*N.y)/(1.+.27*local.y*local.y);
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
   light=sqrt(light*light+streetTint(streetAxes[i])*power*(.051+.61*diffuse+.077*max(0.,-N.y)/(1.+.21*local.y*local.y)));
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
}`,treeModels=Array.from({length:10},(n,d)=>{const z=d===1||d===5||d>=8?noise:treeBoughTexture(31249+d*7919),l=new T.ShaderMaterial({...horizonBlend,side:T.DoubleSide,uniforms:{...uniforms,map:{value:z}},vertexShader:treeVert,fragmentShader:treeFrag});return(touchDisplay?[0,1,2,3,4]:[0,1,2]).map(e=>{const x=[800,400,160,800,800][e];return treeGeometry(d,e>=3?0:e,e>=3,e===4).map(({band:r,low:f,high:c,radius:u})=>{const b=new T.InstancedMesh(r,l,x),s=new T.InstancedBufferAttribute(new Int16Array(x*2),2,!0);return r.setAttribute("aFade",s.setUsage(T.DynamicDrawUsage)),b.instanceMatrix.setUsage(T.DynamicDrawUsage),b.renderOrder=e>=3?1:(3-e)*.25,b.frustumCulled=!1,b.count=0,scene.add(b),{mesh:b,low:f,high:c,radius:u}})})}),forest=[],treeFrustum=new T.Frustum,treeProjection=new T.Matrix4,forestGroups=[],groupTrees=16;let treeCount=0,forestCos=1,forestSin=0;function beginForest(n,d){treeCount=0,forestCos=n,forestSin=d}function placeTree(n,d,z,l,e,x,r,f){const c=forest[treeCount]??={matrix:new T.Matrix4,bounds:new T.Box3},u=forestGroups[Math.floor(treeCount/groupTrees)]??=new T.Box3;treeCount%groupTrees===0&&u.makeEmpty(),treeCount++,c.x=d,c.y=z,c.z=l,c.rot=r,c.ready=!1;const b=1-smoothSnow((Math.hypot(d,l)-38)/58);let s=0,m=0;if(b>0){const ee=snowAir.time,y=r-yaw+x*.31,W=.76+.16*sin(1.43*ee+y)+.08*sin(2.62*ee+y*3),Z=b*W*min(x,10);s=Z*clamp(snowAir.heavyX*.0028,-.036,.036),m=Z*clamp(snowAir.heavyS*.0028,-.036,.036)}c.bend=s,c.bendZ=m,c.sweep=Math.hypot(s,m);const C=e*1.35+c.sweep;c.bounds.min.set(d-C,z-.1*x,l-C),c.bounds.max.set(d+C,z+1.02*x,l+C),u.union(c.bounds),c.models=treeModels[n],c.radius=e,c.height=x,c.horizonFade=f}function prepareTree(n){const{x:d,y:z,z:l,rot:e,bend:x,bendZ:r,radius:f,height:c}=n,u=sin(e*.5),b=cos(e*.5),s=(1-u*(u+u))*f,m=b*(u+u)*f;n.matrix.set(s,x*forestCos-r*forestSin,m,d,0,c,0,z,-m,-x*forestSin-r*forestCos,s,l,0,0,0,1),n.range=Math.hypot(d,l),n.distance=n.range/clamp(c*.14,.38,1),n.ready=!0}const treeMeshes=treeModels.flat(2).map(n=>n.mesh),treePlanes=new Float64Array(6);function addTreeInstance(n,d,z){const l=n.matrix.elements;for(const{mesh:e,low:x,high:r,radius:f}of n.models[d]){const c=n.radius*f+n.sweep;let u=!0;for(let b=0;b<6;b++){const s=treeFrustum.planes[b],m=s.normal,C=m.y>=0?r:x;if(m.x*l[12]+m.y*(l[13]+n.height*C)+m.z*l[14]+s.constant+c*treePlanes[b]<-.001){u=!1;break}}u&&(e.geometry.attributes.aFade.setXY(e.count,z,n.horizonFade),e.setMatrixAt(e.count++,n.matrix))}}scene.onBeforeRender=(n,d,z)=>{treeProjection.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),treeFrustum.setFromProjectionMatrix(treeProjection),clipLandscape(z,treeFrustum),clipSnow(treeProjection);for(let r=0;r<6;r++){const f=treeFrustum.planes[r].normal;treePlanes[r]=Math.hypot(f.x,f.z)}const l=touchDisplay&&cfg.preset<2,e=(cfg.preset===1?112:91)-25*beamUniforms.snowDensity.value,x=z===camera?[.72,1,1.22][cfg.preset]:.34;for(const r of treeMeshes)r.count=0;for(let r=0;r<treeCount;r++){if(r%groupTrees===0&&!treeFrustum.intersectsBox(forestGroups[r/groupTrees])){r+=groupTrees-1;continue}const f=forest[r];if(!treeFrustum.intersectsBox(f.bounds))continue;if(f.ready||prepareTree(f),z.userData.mobileMirror){addTreeInstance(f,4,0);continue}if(l){if(f.range>e){const m=min(1,(f.range-e)/12);m<1&&addTreeInstance(f,3,m),addTreeInstance(f,4,m<1?-m:0);continue}const s=z===camera?clamp((f.distance-(cfg.preset===1?25:17))/6,0,1):1;s<1&&addTreeInstance(f,0,s),s>0&&addTreeInstance(f,3,s<1?-s:0);continue}const c=f.distance/x,u=c<9&&cfg.preset===2?2:c<26?1:0,b=u===2?(c-6)/3:u===1?(c-18)/8:0;u>0&&b>0&&addTreeInstance(f,u-1,-b),addTreeInstance(f,u,max(0,b))}for(const r of treeMeshes)if(r.visible=r.count>0,r.visible){const f=r.count,c=r.geometry.attributes.aFade;c.clearUpdateRanges(),c.addUpdateRange(0,f*2),c.needsUpdate=!0,r.instanceMatrix.clearUpdateRanges(),r.instanceMatrix.addUpdateRange(0,f*16),r.instanceMatrix.needsUpdate=!0}};const beamShadows=(()=>{const n=new T.PerspectiveCamera(60,2.6,.24,228),d=beamUniforms;n.layers.set(6);const z=[],l=[],e=new Map,x={side:T.DoubleSide,colorWrite:!1},r=new T.MeshDepthMaterial(x),f="void main(){gl_FragColor=vec4(1.);}",c=new T.ShaderMaterial({...x,fragmentShader:f,uniforms:{sections:uniforms.sections,travel:uniforms.travel},vertexShader:sectionGLSL+`
  attribute vec4 snowMark;
  attribute float settled,lateral,cover;
  void main(){
   gl_Position=projectionMatrix*modelViewMatrix*vec4(bendRoad(sectionFrame(),position+vec3(0.,snowMark.x+settled+ploughedLip(lateral,travel-position.z,cover),0.)),1.);
  }`});function u(s,m){s.layers.enable(6),l.push({mesh:s,material:m})}u(coarseMesh,c),u(detailMesh,c);for(const s of batches)s.material.depthWrite&&u(s,r);for(const s of treeMeshes){const m=s.material.uniforms.map;e.has(m)||e.set(m,new T.ShaderMaterial({...x,uniforms:{map:m},vertexShader:treeVert,fragmentShader:`
    uniform sampler2D map;
    varying vec2 v;
    varying float vPart;
    flat varying float horizon;
    void main(){
     // Thin the shadow with the crown. Anchor coverage to branch UVs.
     if(horizon>0.&&fract(dot(floor(v*128.),vec2(.75488,.56984)))<horizon)discard;
     if(vPart<.5&&texture2D(map,v).a<.32)discard;
     gl_FragColor=vec4(1.);
    }`})),u(s,e.get(m))}function b(){const s=d.beamMaps.value=touchDisplay?+(cfg.preset===2):cfg.preset;if(!s)return;const m=s===2?1280:800,C=s===2?512:320;d.beamPixel.value.set(1/m,1/C);const ee=renderer.getRenderTarget();try{for(const y of l)y.original=y.mesh.material,y.mesh.material=y.material;for(let y=0;y<s;y++){if(!z[y]){const Z=z[y]=new T.WebGLRenderTarget(m,C);Z.depthTexture=new T.DepthTexture(m,C,T.UnsignedIntType)}const W=z[y];W.setSize(m,C),n.quaternion.copy(bodyRotation),n.position.set(s===1?0:y?.616:-.616,.648,-1.91).applyQuaternion(bodyRotation),n.updateMatrixWorld(),(y?d.beamClipB:d.beamClipA).value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),renderer.setRenderTarget(W),renderer.clear(),renderer.render(scene,n),(y?d.beamDepthB:d.beamDepthA).value=W.depthTexture}}finally{for(const y of l)y.mesh.material=y.original;renderer.setRenderTarget(ee)}}return{draw:b}})();
