function windPhase(t){return t.z+.61*t.x}const airPoint={};function windExposure(t){return 1-.43*t.woods+.19*t.meadow+.68*t.white}function crossWind(t,h,o){return winterPhysics.wind(t,h,phase,seed,o)}function axialWind(t,h,o){return winterPhysics.axial(t,h,phase,o)}function windLip(t){return bankStart+1.25*t.meadow+.87}function powderLift(t){return smoothSnow((abs(t)-3.15)/4.2)*snowAir.air.drift}function snowfallRate(t,h,o=winterAt(t)){return min(1,(seed===731209?.37:0)+winterPhysics.precipitation(t,h,phase,o.woods,o.white))}const snowAir={air:{},reset(){this.time=this.dx=this.ds=this.x=this.s=this.wetTime=0,this.step(0),this.heavyX=this.x,this.heavyS=this.s,this.lagX=this.lagS=0},step(t){this.time+=t;const h=windExposure(winterAt(distance)),o=windPhase(roadPoint(distance,0,airPoint)),g=crossWind(o,this.time,h),r=axialWind(o,this.time,h);if(t){const x=1-Math.exp(-t/.32),w=((this.x+g)*.5-this.heavyX)*x,p=((this.s+r)*.5-this.heavyS)*x;this.heavyX+=w,this.heavyS+=p,this.lagX-=.32*w,this.lagS-=.32*p}this.dx+=(this.x+g)*.5*t,this.ds+=(this.s+r)*.5*t,this.x=g,this.s=r,winterPhysics.atmosphere(this.air,distance,this.time,phase,this.rate,Math.hypot(g,r)),this.wetTime+=this.air.wet*t},get rate(){return(this.rateTime!==this.time||this.rateS!==distance||this.rateSeed!==seed||this.ratePhase!==phase||this.rateWorld!==winterAt||this.rateSource!==snowfallRate)&&(this.rateValue=snowfallRate(distance,this.time),this.rateTime=this.time,this.rateS=distance,this.rateSeed=seed,this.ratePhase=phase,this.rateWorld=winterAt,this.rateSource=snowfallRate),this.rateValue},get across(){return this.x*cos(yaw)-this.s*sin(yaw)},get along(){return this.s*cos(yaw)+this.x*sin(yaw)}},blowingSnow=(()=>{const r=new T.InstancedBufferGeometry;r.setAttribute("position",new T.Float32BufferAttribute([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),r.setIndex([0,1,2,2,1,3]);const u=new T.InstancedInterleavedBuffer(new Float32Array(1040*11),11).setUsage(T.DynamicDrawUsage);for(const[c,f,l]of[["centre",3,0],["axis",2,3],["size",2,5],["parcel",4,7]])r.setAttribute(c,new T.InterleavedBufferAttribute(u,f,l));const x=new T.ShaderMaterial({uniforms:{...beamUniforms,lights:{value:lamps},lampPower:{value:lampPower},grain:{value:noise},carBounds:{value:new T.Vector2}},transparent:!0,depthWrite:!1,side:T.DoubleSide,forceSinglePass:!0,vertexShader:headlightsGLSL+`
   attribute vec3 centre;
   attribute vec4 parcel;
   attribute vec2 axis,size;
   uniform vec3 lights[9];
   uniform float lampPower[9];
   centroid varying vec3 uvSnow;
   varying vec2 carXZ;
   varying vec3 colour,packet;
   void main(){
    vec3 along=vec3(axis.x,0.,axis.y);
    vec3 eye=normalize(cameraPosition-centre);
    // Turn the thin axis towards the viewer. Retain the true length and
    // perspective of the wind axis in the mirrors and the orbit camera.
    vec3 up=normalize(cross(eye,along)+vec3(0.,.0001,0.));
    if(up.y<0.)up=-up;
    vec3 p=centre+along*(position.x*size.x)+up*(position.y*size.y);
    carXZ=p.xz;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    // Height above the local bed, including the billboard tilt.
    uvSnow=vec3(position.xy,parcel.w+p.y-centre.y);packet=parcel.xyz;
    packet.x*=smoothstep(.0,.32,length(cross(eye,along)));
    vec3 beam=snowReturn(centre)*crestShadow(centre);
    colour=vec3(.16,.19,.235)+beam*vec3(.91,.97,1.05);
    vec3 energy=colour*colour+.36*signals(centre,vec3(0.),vec3(0.),0.,1.);
    for(int i=0;i<9;i++){
     if(lampPower[i]<=0.)break;
     vec3 d=lights[i]-centre;
     energy+=streetTint(streetAxes[i])*.42*streetFlux(d,lampPower[i],streetAxes[i]);
    }
    colour=sqrt(energy);
   }`,fragmentShader:`
   uniform sampler2D grain;
   uniform vec2 carBounds;
   centroid varying vec3 uvSnow;
   varying vec2 carXZ;
   varying vec3 colour,packet;
   float n(vec2 p){return texture2D(grain,p/512.).r;}
   void main(){
    vec2 p=uvSnow.xy;
    float edge=max(0.,1.-dot(p,p));
    vec2 q=vec2(p.x-packet.z,p.y)+packet.y;
    float fold=n(q*vec2(2.4,1.8));
    q.y+=.74*fold+.23*n(q*vec2(4.,3.))+.18*p.x*p.x;
    // Filter all octaves before discarding fragments. A distant ribbon
    // spans only a few rows and cannot resolve individual streaks.
    float streak=n(q*vec2(2.6,10.));
    float fine=n(q*vec2(12.,38.));
    float contact=smoothstep(0.,max(.085,1.5*fwidth(uvSnow.z)),uvSnow.z);
    // Clip the ribbon itself at the body. Its centre may be several
    // metres away while the end sweeps past a side window.
    vec2 gap=abs(carXZ)-carBounds;
    contact*=smoothstep(0.,.32,max(gap.x,gap.y));
    if(edge<=0.||contact<=0.)discard;
    float dust=smoothstep(.39,.8,.28*fold+.5*streak+.22*fine);
    float alpha=packet.x*edge*edge*(.07+2.45*dust)*(1.-.52*smoothstep(.09,.56,uvSnow.z));
    gl_FragColor=vec4(colour,1.-exp(-alpha*contact));
   }`}),w=mesh(r,x);w.renderOrder=4,touchDisplay&&mirrorParticles.push({mesh:w,visible:!1});const p=rng(17013),ue=Array.from({length:1024},()=>{const c=p(),f=p()-.5,l=p();return{shift:c,bias:f,grain:l,phase:p()*tau,texture:p()*64,life:2.1+1.48*l,response:.23-.15*l,terminal:.72-.42*l,s:1/0,point:{},height:0,lip:0,axial:0}});return()=>{x.uniforms.carBounds.value.set(halfWidth,halfLength);const c=snowAir.time,f=Math.floor(distance/2),l=[7,11,16][cfg.preset],y=cos(yaw),b=sin(yaw),N=vehicleOrigin(),A=forward-snowAir.along,we=snowAir.across-slip,_=mode==="drive"?smoothSnow((abs(A)-1)/23):0,fe=Math.sign(A),E=clamp(we/max(4,abs(A)),-.62,.62),a=u.array;let i=0;for(let M=f-32;M<=f+32;M++){const H=M*2,J=smoothSnow((62-abs(H-distance))/23);if(!J)continue;const X=winterAt(H),S=windExposure(X),P=windLip(X);for(let Z=0;Z<l;Z++){const e=ue[(M&63)*16+Z],d=H+2*e.bias,{life:q,response:Q,terminal:C}=e,s=(c+q*e.shift)%q,Y=c-s;(e.s!==d||e.seed!==seed||e.phaseKey!==phase)&&(e.point=roadPoint(d,0,e.point),e.s=d,e.seed=seed,e.phaseKey=phase,e.lip=NaN);const n=e.point,k=windPhase(n),$=crossWind(k,Y,S),ee=$*n.c-axialWind(k,Y,S)*n.s,z=-Math.sign(ee),B=powderLift(ee);if(!B)continue;const te=z>0?1-smoothSnow(X.bay*12):1;if(!te)continue;(e.lip!==z*P||e.world!==winterAt)&&(e.lip=z*P,e.world=winterAt,e.x0=z*(P+.18*sin(d*2.3+e.phase)),e.height=roadHeight(d)+freshSnow(d,e.x0),e.axial=.54*sin(e.phase+d*.43));const se=(s-Q*(1-Math.exp(-s/Q)))*(.64+.27*e.grain),O=($+4*crossWind(k,c-s*.5,S)+crossWind(k,c,S))/6,V=axialWind(k,c-s*.5,S)+e.axial;let I=O*se,v=V*se;const ie=n.x-N.x+n.c*e.x0+I,ae=N.z-n.z+n.s*e.x0-v;let m=y*ie+b*ae,j=y*ae-b*ie,D=y*O-b*V,F=-b*O-y*V,U=0;if(_&&abs(j)<8&&abs(m)<4){const W=j*fe,Se=smoothSnow((W+5.4)/3.3),Pe=smoothSnow((8-W)/5.7),L=_*Se*Pe*smoothSnow((4-abs(m))/2.7),de=clamp((m+.86*E)*2.6,-1,1),R=smoothSnow((W-1.6)/2.5),pe=4.2*c-.96*W+.7*m;U=L*(.24+.76*R)*(.5+.5*sin(pe));const K=L*(de*(1.16-.64*R+.23*cos(pe))+E*(1+R));m+=K,I+=y*K,v-=b*K,D+=L*de*(2.6-4.1*R),F+=L*A*.38}const G=e.x0+I*n.c-v*n.s;v=d+I*n.s+v*n.c;const ne=smoothSnow((P+z*G)/1.4);if(!ne||abs(G)>P+1)continue;const oe=sprayFloor(v,G),ve=e.height+snowOffset(d,e.x0),re=9.81/C,me=(1.1+1.35*B+C)*(1-Math.exp(-s*re))/re,ge=abs(sin(s*6.4+e.phase))*(.04+.13*B)*(1-s/q),ce=max(oe+.055+ge,ve+me-C*s)+U*.49-chassisHeave,he=te*J*ne*smoothSnow(s*6)*smoothSnow((q-s)*1.5);if(!he)continue;const xe=(1.03+1.36*e.grain+.31*s)*(1-.36*U),ye=.105+.17*e.grain+.035*s+.28*U,be=B*he*(.35+.095*X.white)*(16/l)/(1+.42*s),le=1/max(.001,sqrt(D*D+F*F));a[i++]=m,a[i++]=ce,a[i++]=j,a[i++]=D*le,a[i++]=F*le,a[i++]=xe,a[i++]=ye,a[i++]=be,a[i++]=e.texture,a[i++]=s*.39,a[i++]=ce+chassisHeave-oe}}r.instanceCount=i/u.stride,w.visible=i>0,u.clearUpdateRanges(),u.addUpdateRange(0,i),u.needsUpdate=!0}})();
