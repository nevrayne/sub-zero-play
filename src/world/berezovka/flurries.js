function villageFlurries(s){const{W:f,H:w,scene:c,weather:o}=s,p=24e3,g=s.kit.random(95177),r=new T.BufferGeometry;r.setAttribute("position",new T.BufferAttribute(Float32Array.from({length:p*3},g),3));const h=c.children.filter(a=>a.isPointLight||a.name==="yard-lamp").slice(0,6),d=Array.from({length:6},()=>new T.Vector4),e={lightPoint:{value:d},grid:{value:o.grid},clock:{value:o.sky},flow:{value:o.flow},snowPhase:{value:new T.Vector4},scale:{value:1},count:{value:1},exposure:{value:0}},u=new T.ShaderMaterial({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:fallingCrystalGLSL+`
   uniform sampler2D grid;
   uniform vec4 flow,clock,lightPoint[6];
   uniform float scale,count,exposure;
   varying vec4 shape;
   varying vec3 colour;
   void main(){
    float t=clock.x;
    float f=fract(dot(position,vec3(73.21,17.3,36.57))),g=fract(dot(position,vec3(19.31,87.6,13.07)));
    vec4 habit=crystal(f,g,position,t);
    float shake=t*(1.3+2.6*g)+position.y*53.;
    vec2 p=mod((position.xz-.5)*31.+flow.xy-cameraPosition.xz+15.5,31.)-15.5;
    p+=vec2(sin(shake),cos(shake*.82))*(.038+.098*f*f);
    vec2 wp=p+cameraPosition.xz;
    vec2 dim=vec2(${f}.,${w}.),wind=normalize(flow.zw+vec2(.0001));
    float lee=texture2D(grid,(wp-wind*2.)/dim).g;
    float bank=texture2D(grid,(wp-wind*5.)/dim).g;
    float sheltered=max(lee,.55*bank);
    float eddy=sin(.91*wp.x+.68*wp.y+t*1.41);
    wp+=vec2(-wind.y,wind.x)*eddy*(.08+sheltered*.46)*(1.-habit.y);
    vec4 bed=texture2D(grid,wp/dim);
    float top=bed.r*10.625;
    float h=mod(position.y*9.-habit.w,9.)-.24+.046*cos(shake);
    float blowing=step(.87,g);
    float lift=smoothstep(3.15,7.35,length(flow.zw))*clock.w*(1.-sheltered);
    if(blowing>.5)h=.035+abs(sin(t*4.+g*91.))*(.04+f*f*.38)+.07*eddy;
    float weight=blowing>.5?lift*1.4:1.;
    weight*=smoothstep(.0,.13,h-top)*(1.-smoothstep(7.,8.7,h));
    weight*=smoothstep(.36,1.22,length(p))*(1.-smoothstep(10.,15.4,length(p)));
    weight*=smoothstep(.0,.15,1.-float(gl_VertexID)/count);
    vec3 world=vec3(wp.x,h+bed.a*.17,wp.y);
    vec4 q=viewMatrix*vec4(world,1.);
    if(q.z>=-.18||weight<.004){gl_Position=vec4(2.);gl_PointSize=1.;return;}
    gl_Position=projectionMatrix*q;
    float d=-q.z,pixel=scale/d;
    float diameter=clamp(pixel*habit.z*.83,1.68,15.);
    vec2 air=flow.zw*(1.-sheltered*.83);
    vec3 vel=mat3(viewMatrix)*vec3(air.x,-habit.x*(1.-blowing),air.y);
    vec2 trail=(vel.xy+q.xy*vel.z/d)*pixel*exposure;
    float span=min(3.,length(trail)/diameter);
    gl_PointSize=diameter*(1.+span);
    vec3 flux=vec3(.069,.102,.164)+vec3(.042,.056,.075)*clock.z;
    for(int i=0;i<6;i++){
     vec3 L=lightPoint[i].xyz-world;
     flux+=vec3(1.,.51,.19)*lightPoint[i].w*smoothstep(-.4,.8,L.y)/(1.+dot(L,L));
    }
    colour=sqrt(flux);
    shape=vec4(normalize(trail+vec2(.0001)),1.+span,weight*(.45+.53*f)/sqrt(1.+span));
   }`,fragmentShader:`
   varying vec3 colour;
   varying vec4 shape;
   void main(){
    vec2 p=gl_PointCoord*2.-1.;p.y=-p.y;
    vec2 q=vec2(dot(p,shape.xy),dot(p,vec2(-shape.y,shape.x))*shape.z);
    float d=dot(q,q);
    if(d>1.)discard;
    gl_FragColor=vec4(colour,shape.w*(1.-smoothstep(.025,.96,d)));
   }`}),i=new T.Points(r,u);return i.name="village-snow",i.frustumCulled=!1,i.renderOrder=5,c.add(i),a=>{const t=o.air;e.snowPhase.value.set(t.wet,t.pellets,t.rain,o.wetTime),e.scale.value=target.height*.5*a.projectionMatrix.elements[5],e.exposure.value=currentLens().exposure,e.count.value=max(1,(touchDisplay?[5800,9600,15800]:[9600,16700,p])[cfg.preset]*(.16+.84*t.rate)*max(smoothSnow(t.rate/.08),smoothSnow((t.wind-3)/4))),r.setDrawRange(0,Math.ceil(e.count.value));for(let l=0;l<h.length;l++){const v=h[l],n=v.position;d[l].set(n.x,n.y,n.z,min(11,v.intensity*.29))}}}
