function villageInstances(v){const l=[],p=new T.Frustum,d=new T.Matrix4,i=new T.Sphere;function f(t,h,s,r,g){function a(o){const e=new T.InstancedMesh(o,s,t.length);return e.castShadow=!0,e.receiveShadow=r,e.frustumCulled=!1,e.instanceMatrix.setUsage(T.DynamicDrawUsage),v.add(e),e}const c=a(h),m=g&&a(g),n=t.map(o=>{const e=o.elements,u=Math.hypot(e[4],e[5],e[6]);return{x:e[12],z:e[14],y:u*.5,r:r?4:u*.71,matrix:o}});l.push({items:n,near:c,far:m,isSnow:r})}function M(t){t.visible=t.count!==0,t.visible&&(t.instanceMatrix.clearUpdateRanges(),t.instanceMatrix.addUpdateRange(0,t.count*16),t.instanceMatrix.needsUpdate=!0)}function x(t,h){p.setFromProjectionMatrix(d.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));for(const{near:s,far:r,items:g,isSnow:a}of l){s.count=0,r&&(r.count=0);const c=a?100:139,m=a?32:touchDisplay?46:56;for(const n of g){const o=n.x-t.position.x,e=n.z-t.position.z;if(abs(o)>c||abs(e)>c)continue;const u=o*o+e*e;if(u>c*c||(i.center.set(n.x,n.y,n.z),i.radius=n.r,!(h&&u<2704)&&!p.intersectsSphere(i)))continue;const b=r&&u>m*m?r:s;b.setMatrixAt(b.count++,n.matrix)}M(s),r&&M(r)}}return{pool:f,update:x}}function villageBillboards(v){v.updateMatrixWorld(!0);const l=new Map,p=new T.Vector3,d=new T.Vector3;v.traverse(i=>{if(!i.isSprite)return;const f=i.material;l.has(f.map)||l.set(f.map,[]),l.get(f.map).push(i)});for(const i of l.values()){const{map:f,blending:M}=i[0].material,x=[],t=[],h=[],s=[];for(const a of i){const{color:c,opacity:m}=a.material,n=x.length/3,o=c.clone().convertLinearToSRGB();d.setFromMatrixPosition(a.matrixWorld),p.setFromMatrixScale(a.matrixWorld);for(const e of[-1,1])for(const u of[-1,1])x.push(d.x,d.y,d.z),t.push(e*p.x*.5,u*p.y*.5),h.push(o.r,o.g,o.b,m);s.push(n,n+2,n+1,n+1,n+2,n+3),a.removeFromParent()}const r=new T.BufferGeometry;r.setAttribute("position",new T.Float32BufferAttribute(x,3)),r.setAttribute("sizeXY",new T.Float32BufferAttribute(t,2)),r.setAttribute("tint",new T.Float32BufferAttribute(h,4)),r.setIndex(s);const g=new T.ShaderMaterial({transparent:!0,blending:M,depthWrite:!1,uniforms:{halo:{value:f}},vertexShader:`
    attribute vec2 sizeXY;attribute vec4 tint;
    varying vec2 coord;varying vec4 light;
    void main(){
     vec4 p=modelViewMatrix*vec4(position,1.);
     float fade=1.-smoothstep(54.,92.,length(p.xyz));
     p.xy+=sizeXY*step(.001,fade);
     gl_Position=projectionMatrix*p;
     light=tint;light.a*=fade;
     coord=.5+.5*sign(sizeXY);
    }`,fragmentShader:`
    uniform sampler2D halo;varying vec2 coord;varying vec4 light;
    void main(){gl_FragColor=vec4(light.rgb,light.a*texture2D(halo,coord).a);}
   `});v.add(new T.Mesh(r,g))}}
