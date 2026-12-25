let houseMaterial,windowMaterial;function villageMaterials(){houseMaterial||(houseMaterial=new T.ShaderMaterial({uniforms:landscapeUniforms,...horizonBlend,side:T.DoubleSide,vertexShader:landscapeProjection+`
   attribute vec3 finish;
   varying vec3 pigment,eye,local;
   void main(){
    pigment=finish;local=position;
    eye=(modelMatrix*vec4(position,1.)).xyz;
    gl_Position=landscapeClip(eye);
   }`,fragmentShader:landscapeAir+`
   varying vec3 pigment,eye,local;
   void main(){
    vec3 n=normalize(cross(dFdx(eye),dFdy(eye)));
    float d=length(eye);
    float moon=max(0.,dot(n,moonDirection))*(1.-snowDensity);
    float timber=sin(31.*local.y)*(1.-smoothstep(45.,115.,d));
    vec3 albedo=pigment*(.61+moon*.89+.084*timber);
    if(pigment.r>.35)albedo=pigment;
    gl_FragColor=vec4(mix(airlight(eye),albedo,haze(d)),1.-smoothstep(700.,1020.,d));
   }`}),windowMaterial=new T.ShaderMaterial({uniforms:landscapeUniforms,transparent:!0,depthWrite:!1,blending:T.AdditiveBlending,vertexShader:landscapeProjection+landscapeAir+`
   attribute vec2 lamp;
   uniform float pixelScale;
   varying vec3 glow;
   void main(){
    vec3 eye=(modelMatrix*vec4(position,1.)).xyz;
    float d=length(eye);
    gl_Position=landscapeClip(eye);
    float power=lamp.y*haze(d);
    glow=vec3(1.,lamp.x,.47*lamp.x)*power;
    gl_PointSize=clamp(pixelScale*(6.+2000./max(48.,d)),4.,58.);
   }`,fragmentShader:`
   varying vec3 glow;
   void main(){
    float r=length(gl_PointCoord-.5);
    float bloom=exp(-134.*r*r)+.26*exp(-27.*r*r);
    gl_FragColor=vec4(glow*bloom,1.);
   }`}))}function addVillage(r,X){villageMaterials();const C=[],_=[],w=[],b=[],k=r.scale,Z=r.x-r.i*atlasSize,E=r.j*atlasSize-r.z;function S(e,[o,i,t]){e.push(Z+k*(o*r.c+t*r.s),r.base+1.3+i,E+k*(o*r.s-t*r.c))}function c(e,o,i,t,n){for(const a of[o,i,t,o,t,n])S(C,a),_.push(...e)}function m(e,o,i,t,n,a,p){for(const y of[-1,1]){const s=o+t*y,l=i+n*y;c(e,[o-t,a,l],[o+t,a,l],[o+t,p,l],[o-t,p,l]),c(e,[s,a,i-n],[s,a,i+n],[s,p,i+n],[s,p,i-n])}}const j=[.137,.158,.2],v=[.041,.033,.029],D=[.015,.019,.027];for(const{u:e,v:o,side:i,w:t,d:n,h:a,roof:p,lit:y,warm:s,paint:l}of r.plots){const I=[.039+.062*l,.041+.025*l,.051-.019*l];m(I,e,o,t,n,-.5,a),m(v,e+.51*t,o-.81,.29,.34,a,a+p+.7);for(const f of[-1,1]){const U=e+f*(t+.52),u=o+f*n,x=a+p;c(j,[U,a-.19,o-n-.5],[U,a-.19,o+n+.5],[e,x,o+n+.5],[e,x,o-n-.5]),c(I,[e-t,a,u],[e+t,a,u],[e,x,u],[e,x,u]);for(const d of[-.54,0,.54]){const F=e+d*t,h=u+.15*f,q=y&&(d||f===-i),H=q?[.79,.65*s,.26*s]:D;for(const O of[-1,1]){const V=F+O*.056,W=F+O*.64;c(H,[V,1,h],[W,1,h],[W,2.24,h],[V,2.24,h])}q&&d&&(S(w,[F,1.66,h+.24*f]),b.push(s,.47))}const g=o-i*(n+3),B=e+t*f;m(v,B,g,.06,.09,0,1.12);for(const d of[.46,.88])c(v,[B,d,g],[e+f,d,g],[e+f,d+.17,g],[B,d+.17,g])}}const A=r.rowCount*10;for(let e=-A;e<=A&&(m(v,e,4,.125,.125,-.4,7.6),m(j,e,3.54,.18,.67,6.65,6.85),S(w,[e,6.6,3]),b.push(.77,1.41),!(e+36>A));e+=36)for(let o=0;o<6;o++){const i=e+6*o,t=7.4-.74*sin(o*Math.PI/6),n=7.4-.74*sin((o+1)*Math.PI/6);c(D,[i,t,4],[i+6,n,4],[i+6,n+.041,4],[i,t+.041,4])}const z=new T.BufferGeometry,M=new T.BufferGeometry;z.setAttribute("position",new T.Float32BufferAttribute(C,3)),z.setAttribute("finish",new T.Float32BufferAttribute(_,3)),M.setAttribute("position",new T.Float32BufferAttribute(w,3)),M.setAttribute("lamp",new T.Float32BufferAttribute(b,2));const G=mesh(z,houseMaterial),P=new T.Points(M,windowMaterial);G.renderOrder=-7,P.frustumCulled=!1,scene.add(P),X.push(G,P)}
