function windExposure(t){return 1-.43*t.woods+.19*t.meadow+.68*t.white}function crossWind(t,e,o){const c=sin(.119*e+1.23+.46*sin(phase)+.0017*t),h=6.15+1.58*sin(1.42*e-.108*t+phase)+1.16*sin(.59*e+.058*t)+.76*sin(2.31*e-.28*t+phase*3);return(seed&1?1:-1)*clamp(c*2.7,-1,1)*h*o}function axialWind(t,e,o){return o*(1.15+1.04*sin(.34*e+.018*t+phase))}function windLip(t){return bankStart+1.25*t.meadow+.87}function powderLift(t){return smoothSnow((abs(t)-3.15)/4.2)}function snowfallRate(t,e,o=winterAt(t)){const c=.5+.3*sin(t*.021-e*.136+phase)+.2*sin(t*.057+e*.31+1.6*phase),h=smoothSnow((c-.62)/.38)*smoothSnow((abs(t)-90)/130),a=(.045+.19*c+.13*h)*(1-.4*o.woods),u=smoothSnow((sin(.046*t-.52*e+phase)+.47*sin(.083*t-.31*e)-.51)/.89)*(1-.82*o.woods)*smoothSnow((abs(t)-90)/130);return min(1,(seed===731209?.37:0)+a+(.81+.19*c-a)*o.white+u*(.22-.16*o.white))}const snowAir={reset(){this.time=this.dx=this.ds=this.x=this.s=0,this.step(0),this.heavyX=this.x,this.heavyS=this.s,this.lagX=this.lagS=0},step(t){this.time+=t;const e=windExposure(winterAt(distance)),o=crossWind(distance,this.time,e),c=axialWind(distance,this.time,e);if(t){const a=1-Math.exp(-t/.32),p=((this.x+o)*.5-this.heavyX)*a,u=((this.s+c)*.5-this.heavyS)*a;this.heavyX+=p,this.heavyS+=u,this.lagX-=.32*p,this.lagS-=.32*u}this.dx+=(this.x+o)*.5*t,this.ds+=(this.s+c)*.5*t,this.x=o,this.s=c},get rate(){return snowfallRate(distance,this.time)},get across(){return this.x*cos(yaw)-this.s*sin(yaw)},get along(){return this.s*cos(yaw)+this.x*sin(yaw)}},blowingSnow=(()=>{const h=new T.InstancedBufferGeometry;h.setAttribute("position",new T.Float32BufferAttribute([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),h.setIndex([0,1,2,2,1,3]);const a=new T.InstancedInterleavedBuffer(new Float32Array(1040*11),11).setUsage(T.DynamicDrawUsage);for(const[d,f,m]of[["centre",3,0],["axis",2,3],["size",2,5],["parcel",4,7]])h.setAttribute(d,new T.InterleavedBufferAttribute(a,f,m));const p=new T.ShaderMaterial({uniforms:{...beamUniforms,lights:{value:lamps},lampPower:{value:lampPower},grain:{value:noise}},transparent:!0,depthWrite:!1,side:T.DoubleSide,forceSinglePass:!0,vertexShader:headlightsGLSL+`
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
   }`}),u=mesh(h,p);u.renderOrder=4;const v=rng(17013),V=Array.from({length:1024},()=>({shift:v(),bias:v()-.5,grain:v(),phase:v()*tau,texture:v()*64}));return()=>{const d=snowAir.time,f=Math.floor(distance/2),m=[7,11,16][cfg.preset],w=cos(yaw),x=sin(yaw),Y=route(distance)+offset,r=a.array;let n=0;for(let y=f-32;y<=f+32;y++){const M=y*2,P=winterAt(M),b=windExposure(P),R=smoothSnow((62-abs(M-distance))/23);if(!R)continue;const D=windLip(P);for(let U=0;U<m;U++){const i=V[(y&63)*16+U],l=M+2*i.bias,S=2.1+1.48*i.grain,s=(d+S*i.shift)%S,Z=d-s,X=crossWind(l,Z,b),B=-Math.sign(X),k=powderLift(X);if(!k)continue;const L=B*(D+.18*sin(l*2.3+i.phase)),$=route(l)+L,W=.23-.15*i.grain,j=(s-W*(1-Math.exp(-s/W)))*(.64+.27*i.grain),A=(X+4*crossWind(l,d-s*.5,b)+crossWind(l,d,b))/6,z=axialWind(l,d-s*.5,b)+.54*sin(i.phase+l*.43),C=$+A*j,g=l+z*j,q=C-route(g),G=smoothSnow((D+B*q)/1.4);if(!G||abs(q)>D+1)continue;const _=roadHeight(g)+terrain(g,q)+powderDepth(g,q),tt=roadHeight(l)+terrain(l,L),F=.72-.42*i.grain,E=9.81/F,et=(1.1+1.35*k+F)*(1-Math.exp(-s*E))/E,st=abs(sin(s*6.4+i.phase))*(.04+.13*k)*(1-s/S),O=max(_+.055+st,tt+et-F*s)-chassisHeave,J=C-Y,K=distance-g,H=w*J+x*K,I=w*K-x*J,N=R*G*smoothSnow(s*6)*smoothSnow((S-s)*1.5)*smoothSnow((H*H+I*I-6)/17);if(!N)continue;const nt=.88+1.17*i.grain+.29*s,ot=.09+.19*i.grain+.035*s,at=k*N*(.28+.09*P.white)*(16/m)/(1+.42*s),Q=1/max(.001,Math.hypot(A,z));r[n++]=H,r[n++]=O,r[n++]=I,r[n++]=(w*A-x*z)*Q,r[n++]=(-x*A-w*z)*Q,r[n++]=nt,r[n++]=ot,r[n++]=at,r[n++]=i.texture,r[n++]=s*.39,r[n++]=O+chassisHeave-_}}h.instanceCount=n/a.stride,u.visible=n>0,a.clearUpdateRanges(),a.addUpdateRange(0,n),a.needsUpdate=!0}})();
