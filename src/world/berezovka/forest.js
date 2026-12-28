function berezovkaForest(c){const{scene:B,collision:F,trees:u,nearRoad:S,blocks:_,waterAt:D,touch:C,room:G,range:s,R:x,choose:w,sq:h,W:g,H:b,ao:I,dot:R,c:V,bank:y,geoSnow:X,snow:Y}=c,Z=[[7,10,166,45],[93,43,69,34],[247,1,122,28],[371,12,100,64],[361,55,31,20],[462,70,37,120],[6,128,24,107],[16,250,42,111],[21,364,81,44],[121,360,36,32],[215,363,56,30],[274,339,51,24],[360,373,117,30],[475,260,48,136],[397,309,41,20],[246,82,14,9],[137,100,15,12],[162,276,22,18],[100,209,29,17],[34,222,21,24],[325,226,11,12],[185,146,11,13],[320,155,27,17],[269,137,19,14],[40,51,44,22],[382,205,15,32],[45,146,22,6],[66,237,19,9],[212,214,21,14]];for(let e=0;e<19600;e++){const t=s(-12,g+12),o=s(-6,b+18);if(abs(t-D(o))<8.5||S(t,o,3.8))continue;const i=Z.reduce((a,[n,l,p,r])=>max(a,1-h((t-n)/p)-h((o-l)/r)),0),v=.026+.11*max(0,sin(t*.136+o*.09)+sin(o*.39)+cos(t*.162)-1);if(x()>max(v,.63*i**.71))continue;const f=s(.63,1.31)*(i>0?13.7:8.6),M=x()<(i?.17:.51);_.some(a=>abs(a.x-t)<31&&abs(a.z-o)<30&&C(a,G(t,o,5.6,5.6)))||u.some(a=>abs(a[0]-t)<3&&h(a[0]-t)+h(a[1]-o)<h(min(2.94,f*.24)))||u.push([t,o,f,M?1:w([0,2,3,4,6,7])])}for(let e=0;e<2200;e++){const t=s(-50,g+50),o=s(-50,b+50);t>0&&o>0&&t<g&&o<b||abs(t-D(o))<9||S(t,o,3.8)||u.push([t,o,s(7,17),w([0,1,1,2,6])])}const d=new T.Object3D,z=villageInstances(B);c.updateInstances=z.update;for(const e of y.children)e.updateMatrix();const k=new T.SphereGeometry(1,6,4),m=k.attributes.position;for(let e=0;e<m.count;e++){const t=m.getY(e),o=.83+.25*(1-t);m.setXYZ(e,m.getX(e)*o,t*.91,m.getZ(e)*o)}k.computeVertexNormals();const P=Y.clone();P.onBeforeCompile=e=>villageSnowShader(e,c,!1,!0),z.pool(y.children.map(e=>e.matrix),X,P,!0,k),y.removeFromParent();const q=c.breeze=new T.Vector4;for(let e=0;e<8;e++){const t=u.filter(n=>n[3]===e);if(!t.length)continue;const o=treeModels[e][touchDisplay?3:0][0].mesh,i=o.geometry,v=o.material.uniforms.map.value;c.shared.add(i),c.shared.add(v);const f=[],M=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{needles:{value:v},breeze:{value:q}},vertexShader:`
    uniform vec4 breeze;
    attribute float aPart,aShade;
    varying float part,f,bright,height,depth;
    varying vec2 coord;varying vec3 n,local;
    void main(){
     coord=uv;part=aPart;f=aShade;
     vec3 scale=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
     n=normalize(mat3(instanceMatrix)*(normal/(scale*scale)));height=position.y;local=scale*position;
     bright=fract(sin(dot(instanceMatrix[3].xz,vec2(4.21,6.17)))*4129.);
     vec4 tree=instanceMatrix*vec4(position,1.);
     tree.xz+=breeze.xy*local.y*height*(.0011+.00038*sin(2.1*breeze.z+bright*7.));
     gl_Position=projectionMatrix*viewMatrix*tree;
     depth=gl_Position.w;
    }`,fragmentShader:`
    uniform sampler2D needles;uniform vec4 breeze;
    varying float part,f,bright,height,depth;
    varying vec2 coord;varying vec3 n,local;
    void main(){
     float sun=dot(normalize(n),normalize(vec3(-.72,.8,-.4)));
     float l=clamp(f*.86+.27*height+.16*bright,.3,1.3);
     vec3 c;
     if(part<.5){
      vec4 px=texture2D(needles,coord);
      if(px.a<.26)discard;
      c=(vec3(.044,.075,.126)+px.rgb*vec3(.44,.55,.72))*(.64+.38*l);
     }else if(part<1.5){
      c=mix(vec3(.18,.234,.31),vec3(.63,.758,.91),(.52+.3*sun)*l)*(.37+.64*height);
     }else{
      c=vec3(.129,.138,.176);
      if(part>2.5){
       // Birch bark breaks horizontally, particularly at the foot.
       vec2 p=vec2(coord.x,local.y);
       float mottled=texture2D(needles,p*vec2(.056,.067)+bright).r;
       float cracks=texture2D(needles,p*vec2(.032,.15)+.018*mottled).r;
       float dark=smoothstep(.57,.84,cracks+.17*mottled+.19*(1.-smoothstep(.0,1.15,p.y)));
       c=mix(vec3(.39,.423,.46)*(.63+.51*mottled),c*.56,dark);
       c*=1.-.41*smoothstep(.08,.42,height);
      }
      c*=.56+.58*max(sun,0.);
     }
     gl_FragColor=vec4(mix(c*.73,vec3(.213,.267,.35),1.0-exp(-breeze.w*breeze.w*depth*depth)),1.);
    }`});for(const[n,l,p]of t){const r=s(.18,.29)*p*(e===1?1.32:1);d.scale.set(r,p,r),d.position.set(n,0,l),d.rotation.set(0,x()*tau,0),d.updateMatrix(),f.push(d.matrix.clone());const j=max(.14,r*.13);F.wall(n,l,j,j),I(n,l,r*1.76,r*1.68,0,e===1?"#18243c8f":"#0f1f3aeb"),R(V,n+2.17,l+1.24,p*.5,r*.92,.5,e===1?"#18243626":"#1a283c4f")}const a=touchDisplay?treeModels[e][4][0].mesh.geometry:treeGeometry(e,0,!0,!0)[0].band;touchDisplay&&c.shared.add(a),z.pool(f,i,M,!1,a)}}
