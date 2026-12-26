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
    if(d>=1020.)discard;
    gl_FragColor=vec4(mix(airlight(eye),albedo,haze(d)),1.-smoothstep(700.,1020.,d));
   }`}),windowMaterial=new T.ShaderMaterial({uniforms:landscapeUniforms,depthWrite:!1,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor,vertexShader:landscapeProjection+landscapeAir+`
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
   }`}))}function addVillage(r,W){villageMaterials();const C=[],_=[],w=[],S=[],D=r.scale,X=r.x-r.i*atlasSize,E=r.j*atlasSize-r.z;function A(e,[o,i,t]){e.push(X+D*(o*r.c+t*r.s),r.base+1.3+i,E+D*(o*r.s-t*r.c))}function c(e,o,i,t,n){for(const a of[o,i,t,o,t,n])A(C,a),_.push(...e)}function m(e,o,i,t,n,a,p){for(const b of[-1,1]){const s=o+t*b,l=i+n*b;c(e,[o-t,a,l],[o+t,a,l],[o+t,p,l],[o-t,p,l]),c(e,[s,a,i-n],[s,a,i+n],[s,p,i+n],[s,p,i-n])}}const O=[.137,.158,.2],y=[.041,.033,.029],k=[.015,.019,.027];for(const{u:e,v:o,side:i,w:t,d:n,h:a,roof:p,lit:b,warm:s,paint:l}of r.plots){const G=[.039+.062*l,.041+.025*l,.051-.019*l];m(G,e,o,t,n,-.5,a),m(y,e+.51*t,o-.81,.29,.34,a,a+p+.7);for(const d of[-1,1]){const I=e+d*(t+.52),u=o+d*n,x=a+p;c(O,[I,a-.19,o-n-.5],[I,a-.19,o+n+.5],[e,x,o+n+.5],[e,x,o-n-.5]),c(G,[e-t,a,u],[e+t,a,u],[e,x,u],[e,x,u]);for(const f of[-.54,0,.54]){const B=e+f*t,h=u+.15*d,U=b&&(f||d===-i),H=U?[.79,.65*s,.26*s]:k;for(const Z of[-1,1]){const q=B+Z*.056,V=B+Z*.64;c(H,[q,1,h],[V,1,h],[V,2.24,h],[q,2.24,h])}U&&f&&(A(w,[B,1.66,h+.24*d]),S.push(s,.47))}const g=o-i*(n+3),P=e+t*d;m(y,P,g,.06,.09,0,1.12);for(const f of[.46,.88])c(y,[P,f,g],[e+d,f,g],[e+d,f+.17,g],[P,f+.17,g])}}const F=r.rowCount*10;for(let e=-F;e<=F&&(m(y,e,4,.125,.125,-.4,7.6),m(O,e,3.54,.18,.67,6.65,6.85),A(w,[e,6.6,3]),S.push(.77,1.41),!(e+36>F));e+=36)for(let o=0;o<6;o++){const i=e+6*o,t=7.4-.74*sin(o*Math.PI/6),n=7.4-.74*sin((o+1)*Math.PI/6);c(k,[i,t,4],[i+6,n,4],[i+6,n+.041,4],[i,t+.041,4])}const z=new T.BufferGeometry,M=new T.BufferGeometry;z.setAttribute("position",new T.Float32BufferAttribute(C,3)),z.setAttribute("finish",new T.Float32BufferAttribute(_,3)),M.setAttribute("position",new T.Float32BufferAttribute(w,3)),M.setAttribute("lamp",new T.Float32BufferAttribute(S,2));const j=mesh(z,houseMaterial),v=new T.Points(M,windowMaterial);j.renderOrder=-7,v.renderOrder=-6,v.frustumCulled=!1,scene.add(v),W.push(j,v)}
