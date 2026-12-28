function buildPaneRelief(p,k){const{kind:g,W:i,H:D,side:x}=p,l=g==="front",w=g==="door",c=g==="mirror",b=g==="rear",U=w?i/2:i,s=c?2:3,e=Math.ceil(U/s),o=Math.ceil(D/s),h=e*o,f=new T.BufferGeometry,M=[],r=new Float32Array(h*3),S=new Float32Array(h*2),a=new T.Vector3;l&&a.set(0,lean*cosine,-cosine),w&&a.set(x,0,0),c&&a.set(0,0,1),b&&a.set(0,293,376).normalize();for(let y=0;y<o;y++)for(let u=0;u<e;u++){const t=y*e+u,d=(u+.5)/e,n=(y+.5)/o;if(l&&r.set([glassLeft+glassW*d,-130+glassH*cosine*(1-n),-1190+glassH*cosine*lean*(1-n)],t*3),w){const m=sideTop-n*452;r.set([338+x*710,m,sideRear-(1-d)*sideSpan(m)],t*3)}if(c&&r.set([(d-.5)*145,(.5-n)*74,0],t*3),b){const m=(2*d-1)**2;r.set([(2*d-1)*(576+86*n),1338-376*n-m*(30-14*n),941+293*n-m*(14+30*n)],t*3)}u&&y&&M.push(t-e-1,t-1,t,t-e-1,t,t-e)}const A=new T.BufferAttribute(r.slice(),3),z=new T.BufferAttribute(S,2);f.setAttribute("position",A.setUsage(T.DynamicDrawUsage)),f.setAttribute("loadMM",z.setUsage(T.DynamicDrawUsage)),f.setIndex(M),f.computeBoundingSphere(),f.boundingSphere.radius+=100;const R=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{grain:{value:noise},light:{value:0}},vertexShader:`
   attribute vec2 loadMM;
   varying vec2 snow;
   varying vec3 point;
   void main(){
    snow=loadMM;point=position;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,fragmentShader:`
   varying vec2 snow;
   varying vec3 point;
   uniform sampler2D grain;
   uniform float light;
   void main(){
    vec3 n=normalize(cross(dFdx(point),dFdy(point)));
    vec3 fine=texture2D(grain,(point.xy+point.z*vec2(.72,-.39))*.00051).rgb-.5;
    if(snow.x<${w||c?"2.6":"1.6"}+fine.x*.86)discard;
    float rim=exp(-snow.x*.18);
    float diffuse=.76+.19*abs(n.y)+fine.y*.22+.15*rim;
    vec3 sky=vec3(.205,.252,.324)+vec3(.36,.24,.13)*light;
    gl_FragColor=vec4(sky*diffuse*(1.-.27*snow.y),1.);
   }`}),v=new T.Mesh(f,R);v.name="snow_"+g,v.visible=!1,b&&v.layers.set(3),k.add(v),p.relief=v,p.syncRelief=y=>{let u=0;for(let t=0;t<o;t++)for(let d=0;d<e;d++){const n=t*e+d,m=t*s*i+d*s,_=min(s,D-t*s),j=min(s,U-d*s);let C=0;for(let F=0;F<_;F++)for(let P=0;P<j;P++)C+=y[m+F*i+P];const B=C/(_*j);u=max(u,B);const W=B+1.09*p.ice[m];A.setXYZ(n,r[n*3]+W*a.x,r[n*3+1]+W*a.y,r[n*3+2]+W*a.z),z.setXY(n,B,min(1,p.water[m]*36))}v.visible=u>.95,A.needsUpdate=z.needsUpdate=!0},v.onBeforeRender=()=>{R.uniforms.light.value=min(1,lampSpill)}}function mirrorCap(p,k,g){const{bed:i,layer:D}=g,x=4,l=13,w=new T.PlaneGeometry(158,40,l-1,x-1).rotateX(-Math.PI/2),c=w.attributes.position,b=new Uint16Array(c.count),U=new T.MeshBasicMaterial({color:new T.Color(.29,.35,.43),side:T.DoubleSide}),s=new T.Mesh(w,U);s.name="snow_housing",p.add(s);for(let e=0;e<c.count;e++){const o=e%l/(l-1),h=Math.floor(e/l)/(x-1),f=k*.854+(o-.5)*.135,M=-.703+(h-.5)*.034-k*(o-.5)*.04,r=Math.round(f/i.step)+(i.W-1)/2+i.W*(120+Math.round(M/i.step));let S=r;for(let a=-2;a<=2;a++)i.y[r+a*i.W]>i.y[S]&&(S=r+a*i.W);b[e]=S}return()=>{let e=0;for(let o=0;o<c.count;o++){const h=D.depth[b[o]],f=o%l,M=!f||f===l-1||o<l||o>=c.count-l;e=max(e,h),c.setY(o,M?38:45+h)}s.position.z=-52,s.visible=e>1,c.needsUpdate=!0}}
