function villageFlurries(c){const{W:v,H:u,scene:f,weather:o,vehicle:m}=c,g=24e3,w=c.kit.random(95177),s=new T.BufferGeometry;s.setAttribute("position",new T.BufferAttribute(Float32Array.from({length:g*3},w),3));const d=f.children.filter(a=>a.isPointLight||a.name==="yard-lamp").slice(0,6),p=Array.from({length:6},()=>new T.Vector4),i={lightPoint:{value:p},grid:{value:o.grid},clock:{value:o.sky},flow:{value:o.flow},snowPhase:{value:new T.Vector4},scale:{value:1},count:{value:1},exposure:{value:0}},x=new T.ShaderMaterial({uniforms:i,transparent:!0,depthWrite:!1,vertexShader:fallingCrystalGLSL+`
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
    vec2 dim=vec2(${v}.,${u}.),wind=normalize(flow.zw+vec2(.0001));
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
   }`}),r=new T.Points(s,x);r.name="village-snow",r.frustumCulled=!1,r.renderOrder=5,f.add(r);const h=new Set;return m.traverse(a=>{const e=a.material;if(!e?.defines?.SZ_YARD||h.has(e)||!(e.defines.SZ_GLASS||e.defines.SZ_ENAMEL))return;h.add(e);const l=e.onBeforeCompile;e.onBeforeCompile=(t,n)=>{l.call(e,t,n),t.uniforms.roofCover={value:o.fall},t.fragmentShader=`uniform vec4 roofCover;
`+t.fragmentShader.replace("#include <opaque_fragment>",`
    float facingUp=smoothstep(.04,.91,n.y);
    float load=smoothstep(.0003,.009,roofCover.y*(.23+grain.r*.72+.46*dust)*facingUp);
    float glaze=roofCover.z*.18+roofCover.w*.12;
    outgoingLight=mix(outgoingLight,outgoingLight*.82+vec3(.042,.063,.078),glaze);
    outgoingLight=mix(outgoingLight,vec3(.092,.123,.175)*(.49+.64*grain.g+.33*dust)+outgoingLight*.32,load);
    #ifdef SZ_GLASS
     diffuseColor.a+=load*.85;
    #endif
    #include <opaque_fragment>`)}}),a=>{const e=o.air;i.snowPhase.value.set(e.wet,e.pellets,e.rain,o.wetTime),i.scale.value=target.height*.5*a.projectionMatrix.elements[5],i.exposure.value=currentLens().exposure,i.count.value=max(1,(touchDisplay?[5800,9600,15800]:[9600,16700,g])[cfg.preset]*(.16+.84*e.rate)*max(smoothSnow(e.rate/.08),smoothSnow((e.wind-3)/4))),s.setDrawRange(0,Math.ceil(i.count.value));for(let l=0;l<d.length;l++){const t=d[l],n=t.position;p[l].set(n.x,n.y,n.z,min(11,t.intensity*.29))}}}
