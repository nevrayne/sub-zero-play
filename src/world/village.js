let houseMaterial,windowMaterial;function villageMaterials(){houseMaterial||(houseMaterial=new T.ShaderMaterial({uniforms:landscapeUniforms,...horizonBlend,side:T.DoubleSide,vertexShader:landscapeProjection+`
   attribute vec3 finish;
   varying vec3 pigment,eye,local;
   void main(){
    pigment=finish;local=position;
    eye=(modelMatrix*vec4(position,1.)).xyz;
    gl_Position=landscapeClip(eye);
   }`,fragmentShader:landscapeAir+`
   varying vec3 pigment,eye,local;
   uniform sampler2D grain;
   void main(){
    vec3 n=normalize(cross(dFdx(eye),dFdy(eye)));
    float d=length(eye);
    float moon=max(0.,dot(n,moonDirection))*(1.-snowDensity);
    float plank=local.y*5.2;
    float timber=1.-smoothstep(.0,.08+fwidth(plank),abs(fract(plank)-.5));
    float detail=(1.-smoothstep(.18,.67,fwidth(plank)))*(1.-abs(n.y));
    float fibre=texture2D(grain,vec2((local.x+local.z)*.011,plank*.072)).r;
    vec3 albedo=pigment*(.61+moon*.89+detail*(.12*fibre-.14*timber));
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
   }`}))}function addVillage(l,le){villageMaterials();const q=[],Y=[],V=[],X=[],E=[],$=l.scale,fe=l.x-l.i*atlasSize,ce=l.j*atlasSize-l.z;function H(e,[t,i,o]){e.push(fe+$*(t*l.c+o*l.s),l.base+1.3+i,ce+$*(t*l.s-o*l.c))}function f(e,t,i,o,a){const n=q.length/3;for(const m of a?[t,i,o,a]:[t,i,o])H(q,m),Y.push(Math.round(255*e[0]),Math.round(255*e[1]),Math.round(255*e[2]));V.push(n,n+1,n+2),a&&V.push(n,n+2,n+3)}function d(e,t,i,o,a,n,m){for(const z of[-1,1]){const g=t+o*z,h=i+a*z;f(e,[t-o,n,h],[t+o,n,h],[t+o,m,h],[t-o,m,h]),f(e,[g,n,i-a],[g,n,i+a],[g,m,i+a],[g,m,i-a])}}const b=[.17,.213,.286],p=[.041,.033,.029],k=[.015,.019,.027],S=rng(l.code^398028),de=[.123,.133,.154];for(const{u:e,v:t,side:i,w:o,d:a,h:n,roof:m,lit:z,warm:g,paint:h}of l.plots){const te=h<.22?[.055,.124,.147]:h>.8?[.115,.102,.093]:[.089+.085*h,.058,.043],L=S()<.39,x=n+m*(L?.81:1),w=o+.49,v=a+.52,N=L?.27*a:v,c=n-.14,oe=e+(S()<.5?-1:1)*.39*o,ne=t+(S()-.5)*a;d(te,e,t,o,a,-.5,n),d(k,e,t,o+.06,a+.06,-.45,.42),d(p,oe,ne,.28,.32,n,x+.53),d(b,oe,ne,.35,.39,x+.53,x+.68);for(const r of[-1,1]){let R=function(s,I,C,F,ae){const U=F?.66:0,G=F?0:.66;function D(ue,y,ie,re,se){const W=s+(F?0:r*se),Z=I+(F?r*se:0);f(ue,[W-U*y,C+ie,Z-G*y],[W+U*y,C+ie,Z+G*y],[W+U*y,C+re,Z+G*y],[W-U*y,C+re,Z-G*y])}D(de,1.13,-.11,1.32,.047),D(b,1.21,-.135,-.025,.132),D(ae?[.58+.32*S(),.66*g,.34*g]:k,.94,0,1.23,.085),ae&&(D(p,.072,0,1.23,.123),D(p,.96,.78,.855,.119),H(X,[s+(F?0:.25*r),C+.66,I+(F?.25*r:0)]),E.push(g,.33))};var me=R;const A=e+r*w,P=t+r*a,M=t+r*v,pe=t+r*N;if(f(b,[A,c,t-v],[A,c,t+v],[e,x,t+N],[e,x,t-N]),f(p,[A,c-.22,t-v],[A,c-.22,t+v],[A,c,t+v],[A,c,t-v]),L)f(b,[e-w,c,M],[e+w,c,M],[e,x,pe]),f(p,[e-w,c-.22,M],[e+w,c-.22,M],[e+w,c,M],[e-w,c,M]);else{f(te,[e-o,n,P],[e+o,n,P],[e,x,P]);const s=P+.06*r;f(k,[e-.36,n+.21,s],[e+.36,n+.21,s],[e+.36,n+.89,s],[e-.36,n+.89,s])}for(const s of n>5?[.92,3.55]:[.92]){for(const I of[-.54,.54])R(e+I*o,P,s,!0,z&&S()<.81);R(e+o*r,t+.19*a,s,!1,z&&S()<.61)}const u=t-i*(a+3),B=e+o*r;d(p,B,u,.078,.09,0,1.12),f(b,[B,1.05,u],[e+r,1.05,u],[e+r,1.15,u],[B,1.15,u]);for(const s of[.46,.88])f(p,[B,s,u],[e+r,s,u],[e+r,s+.17,u],[B,s+.17,u])}const j=t-i*a,Q=j-i*1.72;d(k,e,j,.57,.11,0,2.25);for(const r of[-1,1])d(p,e+r*.91,Q,.073,.073,0,2.18);f(b,[e-1.19,2.55,j],[e+1.19,2.55,j],[e+1.19,2.18,Q],[e-1.19,2.18,Q])}const J=l.rowCount*10;for(let e=-J;e<=J&&(d(p,e,4,.125,.125,-.4,7.6),d(b,e,3.54,.18,.67,6.65,6.85),H(X,[e,6.6,3]),E.push(.77,1.41),!(e+36>J));e+=36)for(let t=0;t<6;t++){const i=e+6*t,o=7.4-.74*sin(t*Math.PI/6),a=7.4-.74*sin((t+1)*Math.PI/6);f(k,[i,o,4],[i+6,a,4],[i+6,a+.041,4],[i,o+.041,4])}const _=new T.BufferGeometry,K=new T.BufferGeometry;_.setAttribute("position",new T.Float32BufferAttribute(q,3)),_.setAttribute("finish",new T.Uint8BufferAttribute(Y,3,!0)),_.setIndex(V),K.setAttribute("position",new T.Float32BufferAttribute(X,3)),K.setAttribute("lamp",new T.Float32BufferAttribute(E,2));const ee=mesh(_,houseMaterial),O=new T.Points(K,windowMaterial);ee.renderOrder=-7,O.renderOrder=-6,O.frustumCulled=!1,scene.add(O),le.push(ee,O)}
