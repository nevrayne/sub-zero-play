function windExposure(t){return 1-.43*t.woods+.19*t.meadow+.68*t.white}function crossWind(t,s,i){const h=sin(.119*s+1.23+.46*sin(phase)+.0017*t),l=6.15+1.58*sin(1.42*s-.108*t+phase)+1.16*sin(.59*s+.058*t)+.76*sin(2.31*s-.28*t+phase*3);return(seed&1?1:-1)*clamp(h*2.7,-1,1)*l*i}function axialWind(t,s,i){return i*(1.15+1.04*sin(.34*s+.018*t+phase))}function windLip(t){return bankStart+1.25*t.meadow+.87}function powderLift(t){return smoothSnow((abs(t)-3.15)/4.2)}function snowfallRate(t,s,i=winterAt(t)){const h=.5+.3*sin(t*.021-s*.136+phase)+.2*sin(t*.057+s*.31+1.6*phase),l=smoothSnow((h-.62)/.38)*smoothSnow((abs(t)-90)/130),r=(.045+.19*h+.13*l)*(1-.4*i.woods),p=smoothSnow((sin(.046*t-.52*s+phase)+.47*sin(.083*t-.31*s)-.51)/.89)*(1-.82*i.woods)*smoothSnow((abs(t)-90)/130);return min(1,(seed===731209?.37:0)+r+(.81+.19*h-r)*i.white+p*(.22-.16*i.white))}const snowAir={reset(){this.time=this.dx=this.ds=this.x=this.s=0,this.step(0),this.heavyX=this.x,this.heavyS=this.s,this.lagX=this.lagS=0},step(t){this.time+=t;const s=windExposure(winterAt(distance)),i=crossWind(distance,this.time,s),h=axialWind(distance,this.time,s);if(t){const r=1-Math.exp(-t/.32),f=((this.x+i)*.5-this.heavyX)*r,p=((this.s+h)*.5-this.heavyS)*r;this.heavyX+=f,this.heavyS+=p,this.lagX-=.32*f,this.lagS-=.32*p}this.dx+=(this.x+i)*.5*t,this.ds+=(this.s+h)*.5*t,this.x=i,this.s=h},get rate(){return(this.rateTime!==this.time||this.rateS!==distance||this.rateSeed!==seed||this.ratePhase!==phase||this.rateWorld!==winterAt||this.rateSource!==snowfallRate)&&(this.rateValue=snowfallRate(distance,this.time),this.rateTime=this.time,this.rateS=distance,this.rateSeed=seed,this.ratePhase=phase,this.rateWorld=winterAt,this.rateSource=snowfallRate),this.rateValue},get across(){return this.x*cos(yaw)-this.s*sin(yaw)},get along(){return this.s*cos(yaw)+this.x*sin(yaw)}},blowingSnow=(()=>{const l=new T.InstancedBufferGeometry;l.setAttribute("position",new T.Float32BufferAttribute([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),l.setIndex([0,1,2,2,1,3]);const r=new T.InstancedInterleavedBuffer(new Float32Array(1040*11),11).setUsage(T.DynamicDrawUsage);for(const[u,m,d]of[["centre",3,0],["axis",2,3],["size",2,5],["parcel",4,7]])l.setAttribute(u,new T.InterleavedBufferAttribute(r,m,d));const f=new T.ShaderMaterial({uniforms:{...beamUniforms,lights:{value:lamps},lampPower:{value:lampPower},grain:{value:noise},carBounds:{value:new T.Vector2}},transparent:!0,depthWrite:!1,side:T.DoubleSide,forceSinglePass:!0,vertexShader:headlightsGLSL+`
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
   }`}),p=mesh(l,f);p.renderOrder=4,touchDisplay&&mirrorParticles.push({mesh:p,visible:!1});const v=rng(17013),ce=Array.from({length:1024},()=>{const u=v(),m=v()-.5,d=v();return{shift:u,bias:m,grain:d,phase:v()*tau,texture:v()*64,life:2.1+1.48*d,response:.23-.15*d,terminal:.72-.42*d,s:1/0,start:0,height:0,lip:0,axial:0}});return()=>{f.uniforms.carBounds.value.set(halfWidth,halfLength);const u=snowAir.time,m=Math.floor(distance/2),d=[7,11,16][cfg.preset],g=cos(yaw),x=sin(yaw),he=route(distance)+offset,S=forward-snowAir.along,le=snowAir.across-slip,O=mode==="drive"?smoothSnow((abs(S)-1)/23):0,ue=Math.sign(S),_=clamp(le/max(4,abs(S)),-.62,.62),c=r.array;let n=0;for(let k=m-32;k<=m+32;k++){const W=k*2,E=smoothSnow((62-abs(W-distance))/23);if(!E)continue;const A=winterAt(W),z=windExposure(A),y=windLip(A);for(let L=0;L<d;L++){const e=ce[(k&63)*16+L],o=W+2*e.bias,{life:P,response:J,terminal:R}=e,a=(u+P*e.shift)%P,de=u-a,H=crossWind(o,de,z),b=-Math.sign(H),X=powderLift(H);if(!X)continue;const N=b>0?1-smoothSnow(A.bay*12):1;if(!N)continue;(e.s!==o||e.seed!==seed||e.phaseKey!==phase||e.lip!==b*y||e.world!==winterAt)&&(e.s=o,e.seed=seed,e.phaseKey=phase,e.lip=b*y,e.world=winterAt,e.x0=b*(y+.18*sin(o*2.3+e.phase)),e.start=route(o)+e.x0,e.height=roadHeight(o)+freshSnow(o,e.x0),e.axial=.54*sin(e.phase+o*.43));const Q=(a-J*(1-Math.exp(-a/J)))*(.64+.27*e.grain),Z=(H+4*crossWind(o,u-a*.5,z)+crossWind(o,u,z))/6,C=axialWind(o,u-a*.5,z)+e.axial;let V=e.start+Z*Q,q=o+C*Q;const Y=V-he,$=distance-q;let w=g*Y+x*$,j=g*$-x*Y,M=g*Z-x*C,B=-x*Z-g*C,I=0;if(O&&abs(j)<8&&abs(w)<4){const D=j*ue,xe=smoothSnow((D+5.4)/3.3),ye=smoothSnow((8-D)/5.7),F=O*xe*ye*smoothSnow((4-abs(w))/2.7),oe=clamp((w+.86*_)*2.6,-1,1),U=smoothSnow((D-1.6)/2.5),re=4.2*u-.96*D+.7*w;I=F*(.24+.76*U)*(.5+.5*sin(re));const K=F*(oe*(1.16-.64*U+.23*cos(re))+_*(1+U));w+=K,V+=g*K,q-=x*K,M+=F*oe*(2.6-4.1*U),B+=F*S*.38}const G=V-route(q),ee=smoothSnow((y+b*G)/1.4);if(!ee||abs(G)>y+1)continue;const te=sprayFloor(q,G),pe=e.height+snowOffset(o,e.x0),se=9.81/R,fe=(1.1+1.35*X+R)*(1-Math.exp(-a*se))/se,me=abs(sin(a*6.4+e.phase))*(.04+.13*X)*(1-a/P),ae=max(te+.055+me,pe+fe-R*a)+I*.49-chassisHeave,ne=N*E*ee*smoothSnow(a*6)*smoothSnow((P-a)*1.5);if(!ne)continue;const we=(1.03+1.36*e.grain+.31*a)*(1-.36*I),ve=.105+.17*e.grain+.035*a+.28*I,ge=X*ne*(.35+.095*A.white)*(16/d)/(1+.42*a),ie=1/max(.001,sqrt(M*M+B*B));c[n++]=w,c[n++]=ae,c[n++]=j,c[n++]=M*ie,c[n++]=B*ie,c[n++]=we,c[n++]=ve,c[n++]=ge,c[n++]=e.texture,c[n++]=a*.39,c[n++]=ae+chassisHeave-te}}l.instanceCount=n/r.stride,p.visible=n>0,r.clearUpdateRanges(),r.addUpdateRange(0,n),r.needsUpdate=!0}})();
