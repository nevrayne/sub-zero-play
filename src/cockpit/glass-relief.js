function buildPaneRelief(p,S){const{kind:m,W:s,H:k,side:M}=p,l=m==="front",y=m==="door",f=m==="mirror",b=m==="rear",U=y?s/2:s,i=f?2:3,e=Math.ceil(U/i),o=Math.ceil(k/i),g=e*o,c=new T.BufferGeometry,x=[],a=new Float32Array(g*3),D=new Float32Array(g*2),r=new T.Vector3;l&&r.set(0,lean*cosine,-cosine),y&&r.set(M,0,0),f&&r.set(0,0,1),b&&r.set(0,293,376).normalize();for(let w=0;w<o;w++)for(let u=0;u<e;u++){const t=w*e+u,d=(u+.5)/e,n=(w+.5)/o;if(l&&a.set([glassLeft+glassW*d,-130+glassH*cosine*(1-n),-1190+glassH*cosine*lean*(1-n)],t*3),y){const v=sideTop-n*452;a.set([338+M*710,v,sideRear-(1-d)*sideSpan(v)],t*3)}if(f&&a.set([(d-.5)*145,(.5-n)*74,0],t*3),b){const v=(2*d-1)**2;a.set([(2*d-1)*(576+86*n),1338-376*n-v*(30-14*n),941+293*n-v*(14+30*n)],t*3)}u&&w&&x.push(t-e-1,t-1,t,t-e-1,t,t-e)}const B=new T.BufferAttribute(a.slice(),3),F=new T.BufferAttribute(D,2);c.setAttribute("position",B.setUsage(T.DynamicDrawUsage)),c.setAttribute("loadTau",F.setUsage(T.DynamicDrawUsage)),c.setIndex(x),c.computeBoundingSphere(),c.boundingSphere.radius+=100;const j=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{grain:{value:noise},light:{value:0}},vertexShader:`
   attribute vec2 loadTau;
   varying vec2 snow;
   varying vec3 point;
   void main(){
    snow=loadTau;point=position;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,fragmentShader:`
   varying vec2 snow;
   varying vec3 point;
   uniform sampler2D grain;
   uniform float light;
   void main(){
    vec3 n=normalize(cross(dFdx(point),dFdy(point)));
    // Only replace the pane pass if less than one 8-bit level passes.
    if(snow.x<log(255.))discard;
    vec3 fine=texture2D(grain,(point.xy+point.z*vec2(.72,-.39))/${(512*particleOptics.paneDiameter).toFixed(6)}).rgb-.5;
    float diffuse=.76+.19*abs(n.y)+fine.y;
    vec3 sky=vec3(.205,.252,.324)+vec3(.36,.24,.13)*light;
    gl_FragColor=vec4(sky*diffuse*(1.-.27*snow.y),1.);
   }`}),h=new T.Mesh(c,j);h.name="snow_"+m,h.visible=!1,b&&h.layers.set(3),S.add(h),p.relief=h,p.syncRelief=w=>{let u=0;for(let t=0;t<o;t++)for(let d=0;d<e;d++){const n=t*e+d,v=t*i*s+d*i,A=min(i,k-t*i),z=min(i,U-d*i);let C=0,H=0,O=0;for(let P=0;P<A;P++)for(let R=0;R<z;R++){const _=v+P*s+R;C+=w[_],H+=p.water[_],O+=p.ice[_]}const X=C/(A*z),Y=H/(A*z),G=particleOptics.paneTau(X,Y);u=max(u,G);const W=X+1e3*O/(A*z*matter.ice.density);B.setXYZ(n,a[n*3]+W*r.x,a[n*3+1]+W*r.y,a[n*3+2]+W*r.z),F.setXY(n,G,min(1,Y*36))}h.visible=u>=Math.log(255),B.needsUpdate=F.needsUpdate=!0},h.onBeforeRender=()=>{j.uniforms.light.value=min(1,lampSpill)}}function mirrorCap(p,S,m){const{bed:s,layer:k}=m,M=4,l=13,y=new T.PlaneGeometry(158,40,l-1,M-1).rotateX(-Math.PI/2),f=y.attributes.position,b=new Uint16Array(f.count),U=new T.MeshBasicMaterial({color:new T.Color(.29,.35,.43),side:T.DoubleSide}),i=new T.Mesh(y,U);i.name="snow_housing",p.add(i);for(let e=0;e<f.count;e++){const o=e%l/(l-1),g=Math.floor(e/l)/(M-1),c=S*.854+(o-.5)*.135,x=-.703+(g-.5)*.034-S*(o-.5)*.04,a=Math.round(c/s.step)+(s.W-1)/2+s.W*(120+Math.round(x/s.step));let D=a;for(let r=-2;r<=2;r++)s.y[a+r*s.W]>s.y[D]&&(D=a+r*s.W);b[e]=D}return()=>{let e=0;for(let o=0;o<f.count;o++){const g=k.depth[b[o]],c=o%l,x=!c||c===l-1||o<l||o>=f.count-l;e=max(e,g),f.setY(o,x?38:45+g)}i.position.z=-52,i.visible=e>1,f.needsUpdate=!0}}
