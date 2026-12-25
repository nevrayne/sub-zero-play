function windExposure(t){return 1-.43*t.woods+.19*t.meadow+.68*t.white}function crossWind(t,e,i){const c=sin(.119*e+1.23+.46*sin(phase)+.0017*t),h=6.15+1.58*sin(1.42*e-.108*t+phase)+1.16*sin(.59*e+.058*t)+.76*sin(2.31*e-.28*t+phase*3);return(seed&1?1:-1)*clamp(c*2.7,-1,1)*h*i}function axialWind(t,e,i){return i*(1.15+1.04*sin(.34*e+.018*t+phase))}function windLip(t){return bankStart+1.25*t.meadow+.87}function powderLift(t){return smoothSnow((abs(t)-3.15)/4.2)}function snowfallRate(t,e,i=winterAt(t)){const c=.5+.3*sin(t*.021-e*.136+phase)+.2*sin(t*.057+e*.31+1.6*phase),h=smoothSnow((c-.62)/.38)*smoothSnow((abs(t)-90)/130),a=(.045+.19*c+.13*h)*(1-.4*i.woods),u=smoothSnow((sin(.046*t-.52*e+phase)+.47*sin(.083*t-.31*e)-.51)/.89)*(1-.82*i.woods)*smoothSnow((abs(t)-90)/130);return min(1,(seed===731209?.37:0)+a+(.81+.19*c-a)*i.white+u*(.22-.16*i.white))}const snowAir={reset(){this.time=this.dx=this.ds=this.x=this.s=0,this.step(0),this.heavyX=this.x,this.heavyS=this.s,this.lagX=this.lagS=0},step(t){this.time+=t;const e=windExposure(winterAt(distance)),i=crossWind(distance,this.time,e),c=axialWind(distance,this.time,e);if(t){const a=1-Math.exp(-t/.32),p=((this.x+i)*.5-this.heavyX)*a,u=((this.s+c)*.5-this.heavyS)*a;this.heavyX+=p,this.heavyS+=u,this.lagX-=.32*p,this.lagS-=.32*u}this.dx+=(this.x+i)*.5*t,this.ds+=(this.s+c)*.5*t,this.x=i,this.s=c},get rate(){return(this.rateTime!==this.time||this.rateS!==distance||this.rateSeed!==seed||this.ratePhase!==phase||this.rateWorld!==winterAt||this.rateSource!==snowfallRate)&&(this.rateValue=snowfallRate(distance,this.time),this.rateTime=this.time,this.rateS=distance,this.rateSeed=seed,this.ratePhase=phase,this.rateWorld=winterAt,this.rateSource=snowfallRate),this.rateValue},get across(){return this.x*cos(yaw)-this.s*sin(yaw)},get along(){return this.s*cos(yaw)+this.x*sin(yaw)}},blowingSnow=(()=>{const h=new T.InstancedBufferGeometry;h.setAttribute("position",new T.Float32BufferAttribute([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),h.setIndex([0,1,2,2,1,3]);const a=new T.InstancedInterleavedBuffer(new Float32Array(1040*11),11).setUsage(T.DynamicDrawUsage);for(const[d,g,m]of[["centre",3,0],["axis",2,3],["size",2,5],["parcel",4,7]])h.setAttribute(d,new T.InterleavedBufferAttribute(a,g,m));const p=new T.ShaderMaterial({uniforms:{...beamUniforms,lights:{value:lamps},lampPower:{value:lampPower},grain:{value:noise}},transparent:!0,depthWrite:!1,side:T.DoubleSide,forceSinglePass:!0,vertexShader:headlightsGLSL+`
   attribute vec3 centre;
   attribute vec4 parcel;
   attribute vec2 axis,size;
   uniform vec3 lights[9];
   uniform float lampPower[9];
   centroid varying vec3 uvSnow;
   varying vec3 colour,packet;
   void main(){
    vec3 along=vec3(axis.x,0.,axis.y);
    vec3 eye=normalize(cameraPosition-centre);
    // Turn the thin axis towards the viewer. Retain the true length and
    // perspective of the wind axis in the mirrors and the orbit camera.
    vec3 up=normalize(cross(eye,along)+vec3(0.,.0001,0.));
    if(up.y<0.)up=-up;
    vec3 p=centre+along*(position.x*size.x)+up*(position.y*size.y);
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    // Height above the local bed, including the billboard tilt.
    uvSnow=vec3(position.xy,parcel.w+p.y-centre.y);packet=parcel.xyz;
    packet.x*=smoothstep(.0,.32,length(cross(eye,along)));
    vec3 beam=snowReturn(centre)*crestShadow(centre);
    colour=vec3(.16,.19,.235)+beam*vec3(.91,.97,1.05);
    colour=sqrt(colour*colour+.36*signals(centre,vec3(0.),vec3(0.),0.,1.));
    for(int i=0;i<9;i++){
     vec3 d=lights[i]-centre;
     colour=sqrt(colour*colour+streetTint(streetAxes[i])*.42*streetFlux(d,lampPower[i],streetAxes[i]));
    }
   }`,fragmentShader:`
   uniform sampler2D grain;
   centroid varying vec3 uvSnow;
   varying vec3 colour,packet;
   float n(vec2 p){return texture2D(grain,p/512.).r;}
   void main(){
    vec2 p=uvSnow.xy;
    float edge=max(0.,1.-dot(p,p));
    vec2 q=vec2(p.x-packet.z,p.y)+packet.y;
    float fold=n(q*vec2(2.4,1.8));
    q.y+=.54*fold+.19*n(q*vec2(4.,3.));
    // Filter all octaves before discarding fragments. A distant ribbon
    // spans only a few rows and cannot resolve individual streaks.
    float streak=n(q*vec2(3.2,7.));
    float fine=n(q*vec2(14.,29.));
    float contact=smoothstep(0.,max(.085,1.5*fwidth(uvSnow.z)),uvSnow.z);
    if(edge<=0.||contact<=0.)discard;
    float dust=smoothstep(.44,.8,.42*fold+.4*streak+.18*fine);
    float alpha=packet.x*edge*edge*(.08+2.1*dust);
    gl_FragColor=vec4(colour,1.-exp(-alpha*contact));
   }`}),u=mesh(h,p);u.renderOrder=4,touchDisplay&&mirrorParticles.push({mesh:u,visible:!1});const v=rng(17013),Q=Array.from({length:1024},()=>({shift:v(),bias:v()-.5,grain:v(),phase:v()*tau,texture:v()*64}));return()=>{const d=snowAir.time,g=Math.floor(distance/2),m=[7,11,16][cfg.preset],w=cos(yaw),x=sin(yaw),Y=route(distance)+offset,r=a.array;let n=0;for(let y=g-32;y<=g+32;y++){const q=y*2,M=winterAt(q),S=windExposure(M),R=smoothSnow((62-abs(q-distance))/23);if(!R)continue;const D=windLip(M);for(let U=0;U<m;U++){const o=Q[(y&63)*16+U],l=q+2*o.bias,b=2.1+1.48*o.grain,s=(d+b*o.shift)%b,Z=d-s,X=crossWind(l,Z,S),W=-Math.sign(X),A=powderLift(X);if(!A)continue;const B=W*(D+.18*sin(l*2.3+o.phase)),$=route(l)+B,L=.23-.15*o.grain,j=(s-L*(1-Math.exp(-s/L)))*(.64+.27*o.grain),k=(X+4*crossWind(l,d-s*.5,S)+crossWind(l,d,S))/6,z=axialWind(l,d-s*.5,S)+.54*sin(o.phase+l*.43),C=$+k*j,f=l+z*j,P=C-route(f),G=smoothSnow((D+W*P)/1.4);if(!G||abs(P)>D+1)continue;const V=roadHeight(f)+terrain(f,P)+powderDepth(f,P),tt=roadHeight(l)+terrain(l,B),F=.72-.42*o.grain,_=9.81/F,et=(1.1+1.35*A+F)*(1-Math.exp(-s*_))/_,st=abs(sin(s*6.4+o.phase))*(.04+.13*A)*(1-s/b),E=max(V+.055+st,tt+et-F*s)-chassisHeave,O=C-Y,J=distance-f,H=w*O+x*J,I=w*J-x*O,K=R*G*smoothSnow(s*6)*smoothSnow((b-s)*1.5)*smoothSnow((H*H+I*I-6)/17);if(!K)continue;const nt=.88+1.17*o.grain+.29*s,it=.09+.19*o.grain+.035*s,at=A*K*(.28+.09*M.white)*(16/m)/(1+.42*s),N=1/max(.001,Math.hypot(k,z));r[n++]=H,r[n++]=E,r[n++]=I,r[n++]=(w*k-x*z)*N,r[n++]=(-x*k-w*z)*N,r[n++]=nt,r[n++]=it,r[n++]=at,r[n++]=o.texture,r[n++]=s*.39,r[n++]=E+chassisHeave-V}}h.instanceCount=n/a.stride,u.visible=n>0,a.clearUpdateRanges(),a.addUpdateRange(0,n),a.needsUpdate=!0}})();
