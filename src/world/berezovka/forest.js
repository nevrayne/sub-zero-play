function berezovkaForest(l){const{scene:j,collision:F,trees:u,nearRoad:D,blocks:_,waterAt:S,touch:B,room:G,range:c,R:x,choose:w,sq:d,W:g,H:b,ao:I,dot:R,c:X,bank:y,geoSnow:Y,snow:Z}=l,q=[[7,10,166,45],[93,43,69,34],[247,1,122,28],[371,12,100,64],[361,55,31,20],[462,70,37,120],[6,128,24,107],[16,250,42,111],[21,364,81,44],[121,360,36,32],[215,363,56,30],[274,339,51,24],[360,373,117,30],[475,260,48,136],[397,309,41,20],[246,82,14,9],[137,100,15,12],[162,276,22,18],[100,209,29,17],[34,222,21,24],[325,226,11,12],[185,146,11,13],[320,155,27,17],[269,137,19,14],[40,51,44,22],[382,205,15,32],[45,146,22,6],[66,237,19,9],[212,214,21,14]];for(let e=0;e<19600;e++){const t=c(-12,g+12),a=c(-6,b+18);if(abs(t-S(a))<8.5||D(t,a,3.8))continue;const r=q.reduce((o,[n,i,f,s])=>max(o,1-d((t-n)/f)-d((a-i)/s)),0),v=.026+.11*max(0,sin(t*.136+a*.09)+sin(a*.39)+cos(t*.162)-1);if(x()>max(v,.63*r**.71))continue;const p=c(.63,1.31)*(r>0?13.7:8.6),k=x()<(r?.17:.51);_.some(o=>abs(o.x-t)<31&&abs(o.z-a)<30&&B(o,G(t,a,5.6,5.6)))||u.some(o=>abs(o[0]-t)<3&&d(o[0]-t)+d(o[1]-a)<d(min(2.94,p*.24)))||u.push([t,a,p,k?1:w([0,2,3,4,6,7])])}for(let e=0;e<2200;e++){const t=c(-50,g+50),a=c(-50,b+50);t>0&&a>0&&t<g&&a<b||abs(t-S(a))<9||D(t,a,3.8)||u.push([t,a,c(7,17),w([0,1,1,2,6])])}const h=new T.Object3D,z=villageInstances(j);l.updateInstances=z.update;for(const e of y.children)e.updateMatrix();const M=new T.SphereGeometry(1,6,4),m=M.attributes.position;for(let e=0;e<m.count;e++){const t=m.getY(e),a=.83+.25*(1-t);m.setXYZ(e,m.getX(e)*a,t*.91,m.getZ(e)*a)}M.computeVertexNormals(),z.pool(y.children.map(e=>e.matrix),Y,Z,!0,M),y.removeFromParent();for(let e=0;e<8;e++){const t=u.filter(n=>n[3]===e);if(!t.length)continue;const a=treeModels[e][touchDisplay?3:0][0].mesh,r=a.geometry,v=a.material.uniforms.map.value;l.shared.add(r),l.shared.add(v);const p=[],k=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{needles:{value:v}},vertexShader:`
    attribute float aPart,aShade;
    varying float part,f,bright,height,depth;
    varying vec2 coord;varying vec3 n,local;
    void main(){
     coord=uv;part=aPart;f=aShade;
     vec3 scale=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
     n=normalize(mat3(instanceMatrix)*(normal/(scale*scale)));height=position.y;local=scale*position;
     bright=fract(sin(dot(instanceMatrix[3].xz,vec2(4.21,6.17)))*4129.);
     gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);
     depth=gl_Position.w;
    }`,fragmentShader:`
    uniform sampler2D needles;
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
     gl_FragColor=vec4(mix(c*.73,vec3(.213,.267,.35),1.0-exp(-.000196*depth*depth)),1.);
    }`});for(const[n,i,f]of t){const s=c(.18,.29)*f*(e===1?1.32:1);h.scale.set(s,f,s),h.position.set(n,0,i),h.rotation.set(0,x()*tau,0),h.updateMatrix(),p.push(h.matrix.clone());const P=max(.14,s*.13);F.wall(n,i,P,P),I(n,i,s*1.76,s*1.68,0,e===1?"#18243c8f":"#0f1f3aeb"),R(X,n+2.17,i+1.24,f*.5,s*.92,.5,e===1?"#18243626":"#1a283c4f")}const o=touchDisplay?treeModels[e][4][0].mesh.geometry:treeGeometry(e,0,!0,!0)[0].band;touchDisplay&&l.shared.add(o),z.pool(p,r,k,!1,o)}}
