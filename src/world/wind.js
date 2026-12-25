function windPhase(t){return t.z+.61*t.x}const airPoint={};function windExposure(t){return 1-.43*t.woods+.19*t.meadow+.68*t.white}function crossWind(t,s,o){const h=sin(.119*s+1.23+.46*sin(phase)+.0017*t),i=6.15+1.58*sin(1.42*s-.108*t+phase)+1.16*sin(.59*s+.058*t)+.76*sin(2.31*s-.28*t+phase*3);return(seed&1?1:-1)*clamp(h*2.7,-1,1)*i*o}function axialWind(t,s,o){return o*(1.15+1.04*sin(.34*s+.018*t+phase))}function windLip(t){return bankStart+1.25*t.meadow+.87}function powderLift(t){return smoothSnow((abs(t)-3.15)/4.2)}function snowfallRate(t,s,o=winterAt(t)){const h=.5+.3*sin(t*.021-s*.136+phase)+.2*sin(t*.057+s*.31+1.6*phase),i=smoothSnow((h-.62)/.38)*smoothSnow((abs(t)-90)/130),l=(.045+.19*h+.13*i)*(1-.4*o.woods),f=smoothSnow((sin(.046*t-.52*s+phase)+.47*sin(.083*t-.31*s)-.51)/.89)*(1-.82*o.woods)*smoothSnow((abs(t)-90)/130);return min(1,(seed===731209?.37:0)+l+(.81+.19*h-l)*o.white+f*(.22-.16*o.white))}const snowAir={reset(){this.time=this.dx=this.ds=this.x=this.s=0,this.step(0),this.heavyX=this.x,this.heavyS=this.s,this.lagX=this.lagS=0},step(t){this.time+=t;const s=windExposure(winterAt(distance)),o=windPhase(roadPoint(distance,0,airPoint)),h=crossWind(o,this.time,s),i=axialWind(o,this.time,s);if(t){const m=1-Math.exp(-t/.32),f=((this.x+h)*.5-this.heavyX)*m,w=((this.s+i)*.5-this.heavyS)*m;this.heavyX+=f,this.heavyS+=w,this.lagX-=.32*f,this.lagS-=.32*w}this.dx+=(this.x+h)*.5*t,this.ds+=(this.s+i)*.5*t,this.x=h,this.s=i},get rate(){return(this.rateTime!==this.time||this.rateS!==distance||this.rateSeed!==seed||this.ratePhase!==phase||this.rateWorld!==winterAt||this.rateSource!==snowfallRate)&&(this.rateValue=snowfallRate(distance,this.time),this.rateTime=this.time,this.rateS=distance,this.rateSeed=seed,this.ratePhase=phase,this.rateWorld=winterAt,this.rateSource=snowfallRate),this.rateValue},get across(){return this.x*cos(yaw)-this.s*sin(yaw)},get along(){return this.s*cos(yaw)+this.x*sin(yaw)}},blowingSnow=(()=>{const i=new T.InstancedBufferGeometry;i.setAttribute("position",new T.Float32BufferAttribute([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),i.setIndex([0,1,2,2,1,3]);const l=new T.InstancedInterleavedBuffer(new Float32Array(1040*11),11).setUsage(T.DynamicDrawUsage);for(const[d,v,p]of[["centre",3,0],["axis",2,3],["size",2,5],["parcel",4,7]])i.setAttribute(d,new T.InterleavedBufferAttribute(l,v,p));const m=new T.ShaderMaterial({uniforms:{...beamUniforms,lights:{value:lamps},lampPower:{value:lampPower},grain:{value:noise},carBounds:{value:new T.Vector2}},transparent:!0,depthWrite:!1,side:T.DoubleSide,forceSinglePass:!0,vertexShader:headlightsGLSL+`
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
   }`}),f=mesh(i,m);f.renderOrder=4,touchDisplay&&mirrorParticles.push({mesh:f,visible:!1});const w=rng(17013),ue=Array.from({length:1024},()=>{const d=w(),v=w()-.5,p=w();return{shift:d,bias:v,grain:p,phase:w()*tau,texture:w()*64,life:2.1+1.48*p,response:.23-.15*p,terminal:.72-.42*p,s:1/0,point:{},height:0,lip:0,axial:0}});return()=>{m.uniforms.carBounds.value.set(halfWidth,halfLength);const d=snowAir.time,v=Math.floor(distance/2),p=[7,11,16][cfg.preset],y=cos(yaw),b=sin(yaw),N=vehicleOrigin(),P=forward-snowAir.along,fe=snowAir.across-slip,_=mode==="drive"?smoothSnow((abs(P)-1)/23):0,we=Math.sign(P),E=clamp(fe/max(4,abs(P)),-.62,.62),r=l.array;let a=0;for(let X=v-32;X<=v+32;X++){const H=X*2,J=smoothSnow((62-abs(H-distance))/23);if(!J)continue;const q=winterAt(H),S=windExposure(q),k=windLip(q);for(let Z=0;Z<p;Z++){const e=ue[(X&63)*16+Z],u=H+2*e.bias,{life:M,response:Q,terminal:C}=e,n=(d+M*e.shift)%M,Y=d-n;(e.s!==u||e.seed!==seed||e.phaseKey!==phase)&&(e.point=roadPoint(u,0,e.point),e.s=u,e.seed=seed,e.phaseKey=phase,e.lip=NaN);const c=e.point,z=windPhase(c),$=crossWind(z,Y,S),ee=$*c.c-axialWind(z,Y,S)*c.s,A=-Math.sign(ee),B=powderLift(ee);if(!B)continue;const te=A>0?1-smoothSnow(q.bay*12):1;if(!te)continue;(e.lip!==A*k||e.world!==winterAt)&&(e.lip=A*k,e.world=winterAt,e.x0=A*(k+.18*sin(u*2.3+e.phase)),e.height=roadHeight(u)+freshSnow(u,e.x0),e.axial=.54*sin(e.phase+u*.43));const se=(n-Q*(1-Math.exp(-n/Q)))*(.64+.27*e.grain),O=($+4*crossWind(z,d-n*.5,S)+crossWind(z,d,S))/6,V=axialWind(z,d-n*.5,S)+e.axial;let I=O*se,g=V*se;const ne=c.x-N.x+c.c*e.x0+I,ae=N.z-c.z+c.s*e.x0-g;let x=y*ne+b*ae,j=y*ae-b*ne,D=y*O-b*V,F=-b*O-y*V,U=0;if(_&&abs(j)<8&&abs(x)<4){const W=j*we,Se=smoothSnow((W+5.4)/3.3),ke=smoothSnow((8-W)/5.7),L=_*Se*ke*smoothSnow((4-abs(x))/2.7),de=clamp((x+.86*E)*2.6,-1,1),R=smoothSnow((W-1.6)/2.5),pe=4.2*d-.96*W+.7*x;U=L*(.24+.76*R)*(.5+.5*sin(pe));const K=L*(de*(1.16-.64*R+.23*cos(pe))+E*(1+R));x+=K,I+=y*K,g-=b*K,D+=L*de*(2.6-4.1*R),F+=L*P*.38}const G=e.x0+I*c.c-g*c.s;g=u+I*c.s+g*c.c;const ie=smoothSnow((k+A*G)/1.4);if(!ie||abs(G)>k+1)continue;const oe=sprayFloor(g,G),me=e.height+snowOffset(u,e.x0),re=9.81/C,ve=(1.1+1.35*B+C)*(1-Math.exp(-n*re))/re,ge=abs(sin(n*6.4+e.phase))*(.04+.13*B)*(1-n/M),ce=max(oe+.055+ge,me+ve-C*n)+U*.49-chassisHeave,he=te*J*ie*smoothSnow(n*6)*smoothSnow((M-n)*1.5);if(!he)continue;const xe=(1.03+1.36*e.grain+.31*n)*(1-.36*U),ye=.105+.17*e.grain+.035*n+.28*U,be=B*he*(.35+.095*q.white)*(16/p)/(1+.42*n),le=1/max(.001,sqrt(D*D+F*F));r[a++]=x,r[a++]=ce,r[a++]=j,r[a++]=D*le,r[a++]=F*le,r[a++]=xe,r[a++]=ye,r[a++]=be,r[a++]=e.texture,r[a++]=n*.39,r[a++]=ce+chassisHeave-oe}}i.instanceCount=a/l.stride,f.visible=a>0,l.clearUpdateRanges(),l.addUpdateRange(0,a),l.needsUpdate=!0}})();
