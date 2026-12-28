function vapourNoise(){const s=new Float32Array(16384),d=rng(73117);for(let r=4;r<=64;r*=2){const u=Float32Array.from({length:r*r},()=>d()-.5),a=.68*(4/r)**.55;for(let n=0;n<128;n++){const f=n*r/128,g=f|0,e=g*r,t=(g+1)%r*r,i=smoothSnow(f-g);for(let p=0;p<128;p++){const h=p*r/128,v=h|0,x=(v+1)%r,m=smoothSnow(h-v);s[n*128+p]+=a*((u[e+v]*(1-m)+u[e+x]*m)*(1-i)+(u[t+v]*(1-m)+u[t+x]*m)*i)}}}const o=new T.DataTexture(Uint8Array.from(s,r=>Math.min(255,Math.max(0,128+300*r))),128,128,T.RedFormat);return o.wrapS=o.wrapT=T.RepeatWrapping,o.magFilter=T.LinearFilter,o.minFilter=T.LinearMipmapLinearFilter,o.generateMipmaps=!0,o.needsUpdate=!0,o}function exhaustView(y,s){const d=new T.InstancedBufferGeometry;d.setAttribute("position",new T.Float32BufferAttribute([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),d.setIndex([0,1,2,2,1,3]);const o=new T.InstancedInterleavedBuffer(new Float32Array(1620),9).setUsage(T.DynamicDrawUsage);for(const[e,t,i]of[["centre",3,0],["radius",1,3],["parcel",4,4],["kind",1,8]])d.setAttribute(e,new T.InterleavedBufferAttribute(o,t,i));const r=vapourNoise(),u=new T.ShaderMaterial({transparent:!0,depthWrite:!1,side:T.DoubleSide,forceSinglePass:!0,uniforms:{grain:{value:r},...s?{yardLight:{value:s}}:{...beamUniforms,lights:{value:lamps},lampPower:uniforms.lampPower}},vertexShader:(s?"uniform vec4 yardLight[2];":headlightsGLSL+`
   uniform vec3 lights[9];
   uniform float lampPower[9];`)+`
   attribute vec3 centre;
   attribute float radius,kind;
   attribute vec4 parcel;
   varying vec2 uvp;
   varying vec4 cloud;
   varying vec3 tint;
   varying float mode;
   void main(){
    vec4 c=modelViewMatrix*vec4(centre,1.);
    vec2 uv=position.xy;
    uvp=uv;mode=kind;cloud=parcel;
    if(kind>2.5){
     c=modelViewMatrix*vec4(centre+vec3(uv*radius,0.),1.);
    }else if(kind>1.5){
     c=modelViewMatrix*vec4(centre+vec3(uv.x,0.,uv.y*1.35)*radius,1.);
    }else{
     c.xy+=radius*uv*vec2(1.,parcel.w);
    }
    gl_Position=projectionMatrix*c;
    if(kind>.5)return;
    cloud.x*=smoothstep(.085,.42,-c.z);
    `+(s?`
    vec3 world=(modelMatrix*vec4(centre,1.)).xyz;
    vec3 light=vec3(.156,.186,.235);
    for(int i=0;i<2;i++){
     vec3 toLamp=yardLight[i].xyz-world;
     float energy=yardLight[i].w*max(0.,normalize(toLamp).y);
     light+=vec3(.20,.118,.049)*energy/(1.+dot(toLamp,toLamp));
    }
    tint=sqrt(min(light,vec3(.89)));
    `:`
    vec3 p=(modelMatrix*vec4(centre,1.)).xyz;
    vec3 light=vec3(.034,.042,.054)+.26*signals(p,vec3(0.),vec3(0.),0.,1.);
    for(int i=0;i<9;i++){
     if(lampPower[i]<=0.)break;
     light+=.22*streetTint(streetAxes[i])*streetFlux(lights[i]-p,lampPower[i],streetAxes[i]);
    }
    tint=sqrt(min(light,vec3(1.)));
    `)+`
   }`,fragmentShader:`
   varying vec2 uvp;
   varying vec4 cloud;
   varying vec3 tint;
   varying float mode;
   uniform sampler2D grain;
   void main(){
    vec2 p=uvp;
    float r=dot(p,p);
    if(r>1.)discard;
    if(mode>2.5){
     // Thin meniscus on the bottom arc, on the face of the actual bore.
     float h=p.y+sqrt(max(0.,1.-p.x*p.x));
     float film=1.-smoothstep(.028,.143,h+.14*p.x*p.x);
     float shine=exp(-abs(h-.039)*105.)*(.62+.38*sin(29.*p.x));
     gl_FragColor=vec4(vec3(.064,.094,.12)+.51*shine,cloud.x*film);return;
    }
    if(mode>1.5){
     float n=texture2D(grain,p*.66).r;
     gl_FragColor=vec4(.051,.074,.094,cloud.x*(1.-smoothstep(.06,1.,r+.45*(n-.5))));return;
    }
    if(mode>.5){
     float glint=1.-smoothstep(.0,.11,dot(p-vec2(-.29,.43),p-vec2(-.29,.43)));
     float rim=smoothstep(.35,.91,r);
     gl_FragColor=vec4(vec3(.115,.155,.20)+vec3(.45,.5,.56)*rim+glint*.79,
                       (.66+.32*glint)*(1.-smoothstep(.68,1.,r)));return;
    }
    // Advect two scales at different rates. Keep a translucent core even
    // where the finer wisps vanish, with zero slope at the outer edge.
    vec2 drift=vec2(cloud.y*.17+cloud.z*2.7,cloud.z*1.9-cloud.y*.11);
    float n=texture2D(grain,p*.46+drift).r;
    float f=texture2D(grain,vec2(p.y,-p.x)*1.08-drift*.79+n*.12).r;
    float falloff=1.-r;
    float density=falloff*falloff*(.18+1.16*smoothstep(.12,.87,.71*n+.29*f));
    gl_FragColor=vec4(tint,1.-exp(-cloud.x*density));
   }`}),a=new T.Mesh(d,u);a.name="21073-tailpipe",a.renderOrder=4,a.frustumCulled=!1,a.visible=!1,y.add(a);let n=0;function f(e,t,i,p,h,v,x,m,w){const l=o.array,c=n++*9;l[c]=e,l[c+1]=t,l[c+2]=i,l[c+3]=p,l[c+4]=h,l[c+5]=v,l[c+6]=x,l[c+7]=m,l[c+8]=w}function g(e){if(n=0,e.patch>0&&f(.32,e.floor+.002,2.035,.013+.033*e.patch,.48*e.patch,0,0,1,2),s&&e.box.water>0&&f(.32,.264,1.9822,.0225,min(1,e.box.water*800),0,0,1,3),e.box.lip>0){const t=.0023*Math.cbrt(e.box.lip/46e-6);f(.32,.242-t,1.9827,t,1,0,0,1.32,1)}for(const t of e.drops)t.y>e.floor&&f(t.x,t.y,t.z,t.r,1,0,0,1.08+min(.9,t.age*4),1);for(let t=0;t<e.count;t++){const i=e.clouds[(e.index+e.clouds.length-e.count+t)%e.clouds.length];i.alpha>.001&&f(i.x,i.y,i.z,i.r,i.alpha,i.age,i.seed,.91,0)}a.visible=!!n,d.instanceCount=n,n&&(o.clearUpdateRanges(),o.addUpdateRange(0,n*9),o.needsUpdate=!0)}return{mesh:a,sync:g,texture:r}}
