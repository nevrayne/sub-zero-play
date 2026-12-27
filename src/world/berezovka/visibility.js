function villageInstances(v){const l=[],d=new T.Frustum,g=new T.Matrix4,a=new T.Sphere;function f(t,h,c,r,m){function s(o){const e=new T.InstancedMesh(o,c,t.length);return e.castShadow=!0,e.receiveShadow=r,e.frustumCulled=!1,e.instanceMatrix.setUsage(T.DynamicDrawUsage),v.add(e),e}const u=s(h),i=m&&s(m),n=t.map(o=>{const e=o.elements,p=Math.hypot(e[4],e[5],e[6]);return{x:e[12],z:e[14],y:p*.5,r:r?4:p*.71,matrix:o}});l.push({items:n,near:u,far:i,isSnow:r})}function M(t){t.visible=t.count!==0,t.visible&&(t.instanceMatrix.clearUpdateRanges(),t.instanceMatrix.addUpdateRange(0,t.count*16),t.instanceMatrix.needsUpdate=!0)}function x(t,h){d.setFromProjectionMatrix(g.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));for(const{near:c,far:r,items:m,isSnow:s}of l){c.count=0,r&&(r.count=0);const u=s?100:139;for(const i of m){const n=i.x-t.position.x,o=i.z-t.position.z;if(abs(n)>u||abs(o)>u)continue;const e=n*n+o*o;if(e>u*u||(a.center.set(i.x,i.y,i.z),a.radius=i.r,!(h&&e<2704)&&!d.intersectsSphere(a)))continue;const p=r&&e>4356?r:c;p.setMatrixAt(p.count++,i.matrix)}M(c),r&&M(r)}}return{pool:f,update:x}}function villageBillboards(v){v.updateMatrixWorld(!0);const l=new Map,d=new T.Vector3,g=new T.Vector3;v.traverse(a=>{if(!a.isSprite)return;const f=a.material;l.has(f.map)||l.set(f.map,[]),l.get(f.map).push(a)});for(const a of l.values()){const{map:f,blending:M}=a[0].material,x=[],t=[],h=[],c=[];for(const s of a){const{color:u,opacity:i}=s.material,n=x.length/3,o=u.clone().convertLinearToSRGB();g.setFromMatrixPosition(s.matrixWorld),d.setFromMatrixScale(s.matrixWorld);for(const e of[-1,1])for(const p of[-1,1])x.push(g.x,g.y,g.z),t.push(e*d.x*.5,p*d.y*.5),h.push(o.r,o.g,o.b,i);c.push(n,n+2,n+1,n+1,n+2,n+3),s.removeFromParent()}const r=new T.BufferGeometry;r.setAttribute("position",new T.Float32BufferAttribute(x,3)),r.setAttribute("sizeXY",new T.Float32BufferAttribute(t,2)),r.setAttribute("tint",new T.Float32BufferAttribute(h,4)),r.setIndex(c);const m=new T.ShaderMaterial({transparent:!0,blending:M,depthWrite:!1,uniforms:{halo:{value:f}},vertexShader:`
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
   `});v.add(new T.Mesh(r,m))}}
