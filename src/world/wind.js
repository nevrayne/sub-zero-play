function windExposure(t){return 1-.43*t.woods+.19*t.meadow+.68*t.white}function crossWind(t,s,o){const h=sin(.119*s+1.23+.46*sin(phase)+.0017*t),l=6.15+1.58*sin(1.42*s-.108*t+phase)+1.16*sin(.59*s+.058*t)+.76*sin(2.31*s-.28*t+phase*3);return(seed&1?1:-1)*clamp(h*2.7,-1,1)*l*o}function axialWind(t,s,o){return o*(1.15+1.04*sin(.34*s+.018*t+phase))}function windLip(t){return bankStart+1.25*t.meadow+.87}function powderLift(t){return smoothSnow((abs(t)-3.15)/4.2)}function snowfallRate(t,s,o=winterAt(t)){const h=.5+.3*sin(t*.021-s*.136+phase)+.2*sin(t*.057+s*.31+1.6*phase),l=smoothSnow((h-.62)/.38)*smoothSnow((abs(t)-90)/130),r=(.045+.19*h+.13*l)*(1-.4*o.woods),f=smoothSnow((sin(.046*t-.52*s+phase)+.47*sin(.083*t-.31*s)-.51)/.89)*(1-.82*o.woods)*smoothSnow((abs(t)-90)/130);return min(1,(seed===731209?.37:0)+r+(.81+.19*h-r)*o.white+f*(.22-.16*o.white))}const snowAir={reset(){this.time=this.dx=this.ds=this.x=this.s=0,this.step(0),this.heavyX=this.x,this.heavyS=this.s,this.lagX=this.lagS=0},step(t){this.time+=t;const s=windExposure(winterAt(distance)),o=crossWind(distance,this.time,s),h=axialWind(distance,this.time,s);if(t){const r=1-Math.exp(-t/.32),w=((this.x+o)*.5-this.heavyX)*r,f=((this.s+h)*.5-this.heavyS)*r;this.heavyX+=w,this.heavyS+=f,this.lagX-=.32*w,this.lagS-=.32*f}this.dx+=(this.x+o)*.5*t,this.ds+=(this.s+h)*.5*t,this.x=o,this.s=h},get rate(){return(this.rateTime!==this.time||this.rateS!==distance||this.rateSeed!==seed||this.ratePhase!==phase||this.rateWorld!==winterAt||this.rateSource!==snowfallRate)&&(this.rateValue=snowfallRate(distance,this.time),this.rateTime=this.time,this.rateS=distance,this.rateSeed=seed,this.ratePhase=phase,this.rateWorld=winterAt,this.rateSource=snowfallRate),this.rateValue},get across(){return this.x*cos(yaw)-this.s*sin(yaw)},get along(){return this.s*cos(yaw)+this.x*sin(yaw)}},blowingSnow=(()=>{const l=new T.InstancedBufferGeometry;l.setAttribute("position",new T.Float32BufferAttribute([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),l.setIndex([0,1,2,2,1,3]);const r=new T.InstancedInterleavedBuffer(new Float32Array(1040*11),11).setUsage(T.DynamicDrawUsage);for(const[p,m,u]of[["centre",3,0],["axis",2,3],["size",2,5],["parcel",4,7]])l.setAttribute(p,new T.InterleavedBufferAttribute(r,m,u));const w=new T.ShaderMaterial({uniforms:{...beamUniforms,lights:{value:lamps},lampPower:{value:lampPower},grain:{value:noise},carBounds:{value:new T.Vector2}},transparent:!0,depthWrite:!1,side:T.DoubleSide,forceSinglePass:!0,vertexShader:headlightsGLSL+`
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
   }`}),f=mesh(l,w);f.renderOrder=4,touchDisplay&&mirrorParticles.push({mesh:f,visible:!1});const x=rng(17013),de=Array.from({length:1024},()=>{const p=x(),m=x()-.5,u=x();return{shift:p,bias:m,grain:u,phase:x()*tau,texture:x()*64,life:2.1+1.48*u,response:.23-.15*u,terminal:.72-.42*u,s:1/0,point:{},height:0,lip:0,axial:0}});return()=>{w.uniforms.carBounds.value.set(halfWidth,halfLength);const p=snowAir.time,m=Math.floor(distance/2),u=[7,11,16][cfg.preset],y=cos(yaw),b=sin(yaw),K=vehicleOrigin(),A=forward-snowAir.along,ue=snowAir.across-slip,N=mode==="drive"?smoothSnow((abs(A)-1)/23):0,fe=Math.sign(A),_=clamp(ue/max(4,abs(A)),-.62,.62),c=r.array;let a=0;for(let P=m-32;P<=m+32;P++){const R=P*2,E=smoothSnow((62-abs(R-distance))/23);if(!E)continue;const X=winterAt(R),S=windExposure(X),k=windLip(X);for(let H=0;H<u;H++){const e=de[(P&63)*16+H],i=R+2*e.bias,{life:q,response:J,terminal:Z}=e,n=(p+q*e.shift)%q,Q=p-n;(e.s!==i||e.seed!==seed||e.phaseKey!==phase)&&(e.point=roadPoint(i,0,e.point),e.s=i,e.seed=seed,e.phaseKey=phase,e.lip=NaN);const d=e.point,Y=crossWind(i,Q,S),$=Y*d.c-axialWind(i,Q,S)*d.s,z=-Math.sign($),M=powderLift($);if(!M)continue;const ee=z>0?1-smoothSnow(X.bay*12):1;if(!ee)continue;(e.lip!==z*k||e.world!==winterAt)&&(e.lip=z*k,e.world=winterAt,e.x0=z*(k+.18*sin(i*2.3+e.phase)),e.height=roadHeight(i)+freshSnow(i,e.x0),e.axial=.54*sin(e.phase+i*.43));const te=(n-J*(1-Math.exp(-n/J)))*(.64+.27*e.grain),C=(Y+4*crossWind(i,p-n*.5,S)+crossWind(i,p,S))/6,O=axialWind(i,p-n*.5,S)+e.axial;let B=C*te,v=O*te;const se=d.x-K.x+d.c*e.x0+B,ne=K.z-d.z+d.s*e.x0-v;let g=y*se+b*ne,V=y*ne-b*se,I=y*C-b*O,D=-b*C-y*O,F=0;if(N&&abs(V)<8&&abs(g)<4){const U=V*fe,be=smoothSnow((U+5.4)/3.3),Se=smoothSnow((8-U)/5.7),W=N*be*Se*smoothSnow((4-abs(g))/2.7),le=clamp((g+.86*_)*2.6,-1,1),L=smoothSnow((U-1.6)/2.5),pe=4.2*p-.96*U+.7*g;F=W*(.24+.76*L)*(.5+.5*sin(pe));const G=W*(le*(1.16-.64*L+.23*cos(pe))+_*(1+L));g+=G,B+=y*G,v-=b*G,I+=W*le*(2.6-4.1*L),D+=W*A*.38}const j=e.x0+B*d.c-v*d.s;v=i+B*d.s+v*d.c;const ae=smoothSnow((k+z*j)/1.4);if(!ae||abs(j)>k+1)continue;const ie=sprayFloor(v,j),we=e.height+snowOffset(i,e.x0),oe=9.81/Z,me=(1.1+1.35*M+Z)*(1-Math.exp(-n*oe))/oe,ve=abs(sin(n*6.4+e.phase))*(.04+.13*M)*(1-n/q),re=max(ie+.055+ve,we+me-Z*n)+F*.49-chassisHeave,ce=ee*E*ae*smoothSnow(n*6)*smoothSnow((q-n)*1.5);if(!ce)continue;const ge=(1.03+1.36*e.grain+.31*n)*(1-.36*F),xe=.105+.17*e.grain+.035*n+.28*F,ye=M*ce*(.35+.095*X.white)*(16/u)/(1+.42*n),he=1/max(.001,sqrt(I*I+D*D));c[a++]=g,c[a++]=re,c[a++]=V,c[a++]=I*he,c[a++]=D*he,c[a++]=ge,c[a++]=xe,c[a++]=ye,c[a++]=e.texture,c[a++]=n*.39,c[a++]=re+chassisHeave-ie}}l.instanceCount=a/r.stride,f.visible=a>0,r.clearUpdateRanges(),r.addUpdateRange(0,a),r.needsUpdate=!0}})();
