const pumpIslands=Array.from({length:4},(s,e)=>{const D=e%2?16.65:9.35,b=e<2?4.7:-4.7;return{x:D,z:b,w:1.65,d:4.98,pumpZ:b+.68,number:e+1,reason:"\u0421\u0442\u043E\u043B\u043A\u043D\u043E\u0432\u0435\u043D\u0438\u0435 \u0441 \u043E\u0441\u0442\u0440\u043E\u0432\u043A\u043E\u043C \u0410\u0417\u0421"}}),priceTower={x:16.65,z:14.9,w:2.28,d:1.18,reason:"\u0421\u0442\u043E\u043B\u043A\u043D\u043E\u0432\u0435\u043D\u0438\u0435 \u0441\u043E \u0441\u0442\u0435\u043B\u043E\u0439 \u0410\u0417\u0421"},shopFront=22.3,stationRoofs=[{width:16.2,length:21},{width:17,length:20},{width:16.7,length:19}];function canopyExposure(){const s=stationPose();if(!s)return 1;const{width:e,length:D}=stationRoofs[winterBlock(distance).chain],b=max(abs(s.x-13)-e*.5,abs(s.z)-D*.5);return smoothSnow((b+2.5)/3)}const stationSolids=[...pumpIslands,priceTower,{x:shopFront+2.25,z:0,w:5.2,d:16,reason:"\u0421\u0442\u043E\u043B\u043A\u043D\u043E\u0432\u0435\u043D\u0438\u0435 \u0441 \u043C\u0430\u0433\u0430\u0437\u0438\u043D\u043E\u043C \u0410\u0417\u0421"}];function stationPose(){const s=winterBlock(distance).station,e=distance-s;return abs(e)>36?null:{x:offset-vergeShift,z:-e,angle:yaw-heading(s)}}const stationBrands=[{network:"lukoil",name:"\u041B\u0423\u041A\u041E\u0419\u041B",grade:100,quality:100,price:1.8,color:"#cb1025",stripe:"#ff2635",ink:"#ff382f",shop:"\u041C\u0418\u041D\u0418\u041C\u0410\u0420\u041A\u0415\u0422"},{network:"bashneft",name:"\u0411\u0410\u0428\u041D\u0415\u0424\u0422\u042C",grade:95,quality:85,price:1.2,color:"#00874b",stripe:"#c50264",ink:"#6dff9d",shop:"\u043C\u0430\u0440\u043A\u0435\u0442"},{network:"gazprom",name:"\u0413\u0410\u0417\u041F\u0420\u041E\u041C\u041D\u0415\u0424\u0422\u042C",grade:98,quality:95,price:1.5,color:"#0054b5",stripe:"#0083e0",ink:"#eafaff",shop:"\u041A\u0410\u0424\u0415"}];function stationAtlas(s){const e=surface(2048,2048),D={},b=stationBrands[s],{color:d,stripe:y,ink:Q}=b,u="#f6f7fa",H="#151921";function r(o,a,t,c,i){e.fillStyle=i,e.fillRect(o,a,t,c)}function g(o,...a){e.fillStyle=o,e.beginPath();for(let t=0;t<a.length;t+=2)e.lineTo(a[t],a[t+1]);e.fill()}function p(o,a,t,c,i,f,P="bold Arial"){const S=P.indexOf(" ");e.font=P.slice(0,S)+" "+c+"px "+P.slice(S+1),e.textAlign="center",e.textBaseline="middle",e.fillStyle=i,e.save(),e.translate(a,t),e.scale(min(1.3,f/e.measureText(o).width),1),e.fillText(o,0,0),e.restore()}function w(o,a,t,c,i,f){e.save(),e.translate(a,t),e.beginPath(),e.rect(0,0,c,i),e.clip(),f(c,i),e.restore(),D[o]=[(a+1)/2048,1-(t+i-1)/2048,(c-2)/2048,(i-2)/2048]}function V(o,a,t){e.save(),e.translate(o,a),e.scale(t/100,t/100),s===0?(r(-50,-50,100,100,d),e.lineWidth=10,e.lineCap="round",e.lineJoin="round",e.strokeStyle=u,e.stroke(new Path2D("M-37 -34V24Q-37 37 -24 37H38L18 -2L36 -35 M-17 -34V6C-17 21 5 21 5 6V-35"))):s===1?(disk(e,0,0,49,"#00bf61"),e.beginPath(),e.arc(0,0,49,0,tau),e.clip(),g("#ec0082",-50,-50,50,-50,50,-25,0,9,-50,-25),g("#c0e79d",-50,-28,0,2,0,27,-50,-3),g(u,0,2,50,-29,50,-4,0,27)):(e.fillStyle=d,e.fill(new Path2D("M0 -50Q22 -19 0 7Q10 -15 0 -29Q-10 -15 0 7Q-22 -19 0 -50 M-4 9Q-25 43 7 28L-4 16L8 4H36V42H4Q-38 42 -35 10V-3H-4Z"))),e.restore()}function C(o,a,t,c,i){s===0?(p("\u041B\u0423\u041A",o-t*.25,a,c,i,t*.49,"900 Arial"),p("\u0419\u041B",o+t*.335,a,c,i,t*.32,"900 Arial"),e.save(),e.translate(o+t*.08,a),e.scale(t*.00144,c*.009),e.fillStyle=i,e.fill(new Path2D("M0 -49C-13 -21 -50 -7 -50 12C-50 52 50 52 50 12C50 -7 13 -21 0 -49M-7 30Q-45 18 -15 -10Q-27 12 -7 30Z"),"evenodd"),e.restore()):(V(o-t*.43,a,c*1.08),p(b.name,o+t*.07,a,c*.84,i,t*.84,"900 Arial"))}function A(o){if(s===0){if(r(0,0,2048,144,o?d:"#d2d6d9"),o)r(72,77,1170,5,u);else for(const t of[-1,1])for(let c=0;c<3;c++){const i=1024+t*(958-c*49);g(d,i,24,i-21*t,24,i-52*t,72,i-21*t,120,i,120,i-30*t,72)}C(o?1640:1040,75,o?535:632,113,o?u:"#eb0c1a")}else if(s===1)r(0,0,2048,144,"#30363a"),g(d,816,0,2048,0,2048,144,743,144),g(y,1520,0,2048,0,2048,144,1447,144),g("#54ffa0",744,140,810,1,1522,1,1514,12,818,12,754,140),r(1520,0,528,9,"#ff62b3"),C(378,75,647,102,u);else{r(0,0,2048,144,d),r(0,0,859,144,u);for(let t=0;t<4;t++)for(let c=0;c<5;c++){const i=780+c*58+t*16,f=t*36;g((c+t)%3?"#0071cd":u,i,f,i+44,f,i+66,f+31,i+22,f+31)}C(392,71,694,105,d)}for(let t=0;t<2048;t+=144)r(t,0,1.8,144,"#10172851");r(0,134,2048,10,"#00000042")}w("front",0,0,2048,144,()=>A(!1)),w("side",0,160,2048,144,()=>A(!0));const x=[String(b.grade),"92","\u0414\u0422","\u0413\u0410\u0417"],h=["$"+b.price.toFixed(2),"$1.10","$1.30","$0.80"];w("totem",0,328,448,1680,()=>{r(0,0,448,1680,s===1?"#242c30":u),s===0&&r(0,0,448,422,d),V(224,207,s===0?398:298),p(b.name,224,484,76,s===1?u:d,406,"900 Arial"),s===1&&g("#00bf63",0,755,448,553,448,1388,0,1388),r(22,570,404,103,s===1?"#1f252b":"#dce4ec"),p("\u0410\u0418-"+b.grade,222,626,78,s===1?u:"#1284c9",372,"italic Arial"),x.forEach((o,a)=>{const t=712+147*a;e.fillStyle="#0c131b",e.beginPath(),e.roundRect(15,t,418,126,s===0?42:9),e.fill(),p(o,84,t+65,62,"#dbe1ec",110),e.shadowColor=Q,e.shadowBlur=9,p(h[a],281,t+66,89,Q,271,"bold monospace"),e.shadowBlur=0}),r(0,1340,448,146,s===1?y:d),p("24 \u0447   \u2022   \u041A\u0410\u0424\u0415",224,1415,54,u,401),r(0,1494,448,186,"#32383f"),p("\u2192",224,1570,154,u,304)}),w("pump",464,328,640,768,()=>{r(0,0,640,768,"#c7cace"),r(14,14,612,380,H);for(let o=0;o<3;o++)r(207,45+o*110,358,89,"#a5baa2"),p(["\u0421\u0423\u041C\u041C\u0410","\u041B\u0418\u0422\u0420\u042B","\u0426\u0415\u041D\u0410"][o],106,87+o*110,30,u,152),p(o===2?h[0]:o?"0.00":"$0.00",389,92+o*110,67,H,310,"bold monospace");r(15,419,610,101,d),x.forEach((o,a)=>{const t=48+147*a;r(t,555,105,159,"#353844"),r(t+12,570,81,75,[y,"#269448","#2b75b6","#15171b"][a]),p(o,t+52,608,40,u,75),r(t+27,668,52,19,"#9b9e8e")}),p(b.name,320,473,53,u,567)});for(let o=0;o<4;o++)w("number"+o,464+386*o,1112,370,208,()=>{r(0,0,370,208,d),r(0,159,370,49,"#151921"),p(String(o+1),95,80,144,u,138),p("\u0415\u0412\u0420\u041E 5",251,79,40,u,176),p("\u0410\u0418-"+b.grade+"    92    \u0414\u0422    \u0413\u0410\u0417",185,183,31,u,339)});w("shop",464,1340,1536,185,()=>{r(0,0,1536,185,s===1?y:d),p(b.shop,464,95,120,u,821),p("24   |   \u041A\u0410\u0424\u0415",1214,95,68,u,530)}),w("panel",1120,328,896,768,()=>{if(r(0,0,896,768,"#ccd5de"),s===1)g(d,0,574,896,8,896,768,0,768),g(y,361,768,896,442,896,768);else if(s===2)for(let o=0;o<3;o++)g(d,130+o*196,734,289+o*196,734,450+o*196,573,298+o*196,573);V(452,361,263)}),w("shelves",464,1544,1568,488,()=>{const o=rng(6432+s);r(0,0,1568,488,gradient(e,0,488,"#f3d9a8","#967a51","#3a2a27"));for(let a=0;a<11;a++){const t=a*144,c=a<3||a===8;if(r(t+12,24,121,7,"#fffada"),a===5||a===6){r(t,107,142,87,"#412c20"),p(a===5?"\u041A\u041E\u0424\u0415":"\u0412\u042B\u041F\u0415\u0427\u041A\u0410",t+71,133,18,"#ffecb3",130);for(let f=0;f<3;f++)r(t+15,153+12*f,55+o()*65,3,"#c09876");r(t,282,144,177,"#643c24"),r(t,276,144,12,"#ba9b79"),r(t+18,238,56,38,"#261e20");continue}const i=c?66:175+Math.floor(o()*42);r(t,i,137,455-i,"#292929"),r(t+5,i+5,126,37,c?"#d8fbff":d);for(let f=438;f>i+80;f-=55){const P=~~(o()*360);r(t+4,f,130,6,"#a69b90");for(let S=0;S<8;S++){const F=21+o()*24,l=t+7+15.7*S;r(l,f-F,13,F,"hsl("+(P+o()*32)+",49%,"+(23+o()*39)+"%)"),r(l,f-F*.78,12,6,"#fff7e29a"),r(l+1,f+1,8,4,"#ffe6ae"),c&&r(l+3,f-F-5,6,6,"#aeb4b6")}}c&&r(t+4,i+46,3,382-i,"#efffff")}});const z=tex(e);return z.anisotropy=8,{map:z,areas:D}}function stationMesh(s,e){const D=[],b=[],d=[],y=[],Q=[],u=new T.BoxGeometry,H=new T.PlaneGeometry,r=new T.CylinderGeometry(1,1,1,12),g=new T.Object3D,p=new T.Matrix3,w=new T.Vector3,V=new T.Color,{color:C,stripe:A}=stationBrands[s],x="#8a9197",h="#e1e4e6",z="#11151c",o="#383e48",a=1,t=2,c=3,i=4,f=5,P=6,S=7;function F(n,m,j,q,v,N,O,B,k=0,M=null,G=0){const oe=D.length/3,K=n.attributes;g.position.set(m,j,q),g.scale.set(v,N,O),g.rotation.set(0,G,0),g.updateMatrix(),p.getNormalMatrix(g.matrix),V.set(B).convertLinearToSRGB();const Y=M&&e[M];for(let I=0;I<K.position.count;I++)w.fromBufferAttribute(K.position,I).applyMatrix4(g.matrix),D.push(w.x,w.y,w.z),w.fromBufferAttribute(K.normal,I).applyMatrix3(p).normalize(),b.push(w.x,w.y,w.z),d.push(V.r,V.g,V.b,k),Y?y.push(Y[0]+K.uv.getX(I)*Y[2],Y[1]+K.uv.getY(I)*Y[3]):y.push(0,0);for(const I of n.index.array)Q.push(oe+I)}const l=(...n)=>F(u,...n),R=(n,m,j,q,v,N,O=0,B=P)=>F(H,n,m,j,q,v,1,h,B,N,O),J=-Math.PI/2;function X(n,m,j){const q=new T.CatmullRomCurve3(n.map(N=>new T.Vector3(...N))),v=new T.TubeGeometry(q,n.length*2,m,6,!1);F(v,0,0,0,1,1,1,j,a)}const{width:Z,length:$}=stationRoofs[s],E=13;l(E,4.87,0,Z,.19,$,h,c),l(E,5.04,0,Z+.07,.11,$+.07,o,a),l(E,5.55,0,Z,.96,$,s===1?o:x,a),l(E,6.06,0,Z+.06,.07,$+.06,x,a),l(E,6.14,0,Z,.11,$,"#98a8b8",f);function ee(n,m,j,q,v){const N=new T.PlaneGeometry(1,1,1,10),O=N.attributes.position;if(s===2)for(let B=0;B<O.count;B++)O.setZ(B,.19*(1-4*O.getY(B)**2));N.computeVertexNormals(),F(N,n,5.55,m,j,1.01,1,h,P,v,q)}for(const n of[-1,1])ee(E,n*($/2+.011),Z,n===1?0:Math.PI,"front"),ee(E+n*(Z/2+.011),0,$,n*Math.PI/2,"side");for(const n of[-7.3,-2.5,2.5,7.3])for(const m of[6.9,13,19.1])l(m,4.77,n,.59,.056,.61,o),l(m,4.731,n,.43,.042,.46,"#effaff",t);const{x:U,z:_}=priceTower;l(U,.26,_,priceTower.w,.6,priceTower.d,x),l(U,.59,_,2.3,.09,1.19,h,f),l(U,4.02,_,1.92,7.06,.53,s===1?o:C,a);for(const n of[-1,1])R(U,4.04,_+n*.27,1.84,6.94,"totem",n===1?0:Math.PI),l(U+n*.954,4.04,_,.026,6.96,.07,s===1?"#48f580":A,t);l(U,7.59,_,1.98,.11,.63,h,f);function te({x:n,z:m,w:j,d:q,pumpZ:v,number:N}){const O=N-1;l(n,.09,m,j,.24,q,x,a),l(n,.222,m,1.57,.035,4.91,"#575b60");for(const k of[-1,1]){const M=m+k*2.39;X([[n-.7,.22,M-k*.35],[n-.7,.52,M-k*.35],[n-.55,.56,M],[n+.55,.56,M],[n+.7,.52,M-k*.35],[n+.7,.22,M-k*.35]],.044,s===1?A:C)}const B=m-1.08;l(n,2.48,B,.78,4.7,.78,h,a);for(const k of[-1,1])l(n+k*.38,2.5,B,.058,4.49,.81,C,a);l(n,.5,B,.85,.58,.86,o,a),l(n,4.65,B,.93,.27,.92,x,a),s===1&&(l(n,3.55,v-.73,.87,2.43,3.02,h),R(n-.44,3.55,v-.73,3.02,2.43,"panel",J,S),l(n,1.26,v+.66,.86,2.17,.25,A),R(n,2.5,v+.79,.85,4.48,"panel",0,S)),l(n,3.28,B+.44,1.12,.65,.13,o),R(n,3.28,B+.51,1.08,.61,"number"+O),R(n-.456,3.19,B,.97,.55,"number"+O,J),l(n,1.11,v,.85,1.78,1.22,h,a),l(n,.41,v,.9,.35,1.29,o,a),l(n,2.16,v,.94,.33,1.58,C,a),l(n,2.34,v,.96,.042,1.61,x,a),R(n,1.2,v+.613,.826,1.39,"panel",0,S);for(const k of[-1,1])R(n+k*.43,1.38,v,1.03,1.15,"pump",k*Math.PI/2,S),l(n+k*.44,1.975,v,.058,.035,1.12,o,a);for(let k=0;k<4;k++){const M=n-.309+k*.203,G=v+.66+k*.027;l(M,1.53,G,.17,.74,.13,z),l(M,1.54,G+.074,.087,.33,.083,[A,"#268759","#2454ab","#262527"][k],a),X([[M,2.08,G],[M+.045,1.86,G+.094],[M+.055,.52,G+.25],[M,.335,G+.29],[M-.073,.49,G+.32],[M-.069,1.19,G+.26],[M,1.45,G+.14]],.021,z)}F(r,n-.44,.61,m+1.79,.139,.77,.139,"#b31a10",a),F(r,n-.44,.99,m+1.79,.073,.1,.073,x,a),l(n-.44,1.04,m+1.79,.19,.085,.067,z),l(n-.44,.72,m+1.925,.146,.204,.014,h)}pumpIslands.forEach(te);const L=shopFront;l(L+2.42,1.93,0,4.7,4.05,16,x),l(L+2.31,4.08,0,5.31,.28,16.42,o,a),l(L+2.31,4.28,0,5.35,.17,16.47,h,f),l(L-.18,3.54,0,.47,.86,16.26,s===1?o:C),R(L-.421,3.53,0,7.12,.84,"shop",J),R(L+2.23,3.53,8.018,4.48,.67,"shop");for(let n=-5;n<=5;n++){const m=n*1.35;l(L-.22,1.7,m,.044,2.65,1.33,"#87a0b0",i),l(L-.26,.38,m,.18,.16,1.34,x,a),(n===-3||n===4)&&R(L-.29,1.49,m,.75,.93,"panel",J,S),l(L-.26,1.71,m-.66,.11,2.74,.073,o,a),l(L-.26,2.47,m,.11,.053,1.33,o,a),l(L-.32,3.04,m,.2,.04,.84,"#ffe9bd",t)}for(const n of[-.35,.35])l(L-.32,1.52,n,.052,.7,.038,x,a);const W=new T.BufferGeometry;for(const[n,m,j]of[["position",D,3],["normal",b,3],["paint",d,4],["uv",y,2]])W.setAttribute(n,new T.Float32BufferAttribute(m,j));return W.setIndex(Q),W.computeBoundingSphere(),W}const serviceArea=(()=>{const s=[],e=new T.Mesh,D=new T.Vector4,b=new T.Vector3,d=new T.Vector2;uniforms.stationOrigin={value:D},uniforms.stationAxes={value:d},uniforms.stationTint={value:b};const y=surface(256,128),Q=tex(y),u=new T.Vector2;Q.generateMipmaps=!1,Q.minFilter=T.LinearFilter;let H,r;function g(C){const A=fuel.meter;if(!A||A.station!==C){u.set(0,0);return}const x=pumpIslands[A.number-1];u.set(x.x+.43*A.side,x.pumpZ);const h=fuel.amount,z=A.litres.toFixed(2);H===h&&r===z||(H=h,r=z,y.fillStyle="#a5baa2",y.fillRect(0,0,256,128),y.font="bold 43px monospace",y.textAlign="right",y.textBaseline="middle",y.fillStyle="#151921",y.fillText("$"+h,240,32),y.fillText(z,240,96),Q.needsUpdate=!0)}const p={...beamUniforms,pumpFace:{value:u},pumpLCD:{value:Q},atlas:{value:null},grain:{value:noise},stationOrigin:uniforms.stationOrigin,stationTint:uniforms.stationTint},w=new T.ShaderMaterial({...horizonBlend,uniforms:p,vertexShader:`
   attribute vec4 paint;
   varying vec3 local,world,nor,eye,roadNormal;
   varying vec2 tile;
   varying vec4 pigment;
   void main(){
    local=position;world=(modelMatrix*vec4(position,1.)).xyz;
    nor=normal;eye=(cameraPosition-world)*mat3(modelMatrix);
    roadNormal=mat3(modelMatrix)*normal;
    pigment=paint;tile=uv;
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
   }`,fragmentShader:headlightsGLSL+`
   uniform sampler2D atlas,grain,pumpLCD;
   uniform vec2 pumpFace;
   uniform vec4 stationOrigin;
   uniform vec3 stationTint;
   varying vec3 local,world,nor,eye,roadNormal;
   varying vec2 tile;
   varying vec4 pigment;
   float randomAt(vec2 st){return texture2D(grain,st/512.).r;}
   float sq(float t){return t*t;}
   void main(){
    vec3 n=normalize(nor),v=normalize(eye);
    vec2 st=abs(n.y)>.6?local.xz:abs(n.x)>.6?local.zy:local.xy;
    float grit=randomAt(st*162.),streak=randomAt(st*vec2(34.,1.4));
    float grime=.82+.17*streak+.1*grit;
    float kind=pigment.w;
    vec3 base=pigment.rgb;
    vec3 led=vec3(0.),spec=vec3(0.);
    float gloss=.025;
    if(kind>5.5){
     vec3 ink=texture2D(atlas,tile).rgb;
     if(pumpFace.x>0.&&abs(local.x-pumpFace.x)<.01&&abs(local.z-pumpFace.y)<.52){
      vec2 px=vec2(tile.x,1.-tile.y)*2048.-vec2(464.,328.);
      float y=px.y-45.;
      if(px.x>=207.&&px.x<565.&&y>=0.&&y<199.&&mod(y,110.)<89.){
       float row=floor(y/110.)+mod(y,110.)/89.;
       ink=texture2D(pumpLCD,vec2((px.x-207.)/358.,1.-row*.5)).rgb;
      }
     }
     base=ink;
     if(kind<6.5){
      float bright=max(ink.r,max(ink.g,ink.b));
      float sat=bright-min(ink.r,min(ink.g,ink.b));
      float source=smoothstep(.78,.97,bright);
      if(local.y>5.&&local.z<12.)source*=.85+.15*smoothstep(.16,.41,sat);
      led=ink*(.19+.83*source);
      gloss=.11;
     }else if(tile.x<.54&&tile.y>.61&&local.y>1.38){
      led=ink*.51;
     }
    }else if(kind>4.5){
     base*=.59+.36*grit;
     led=vec3(.09,.11,.14);
    }else if(kind>3.5){
     // Parallax through the glass. Recessed rows of packages, cool
     // refrigerators, the dark door opening and reflections of the forecourt.
     vec2 room=local.zy-v.zy*(1.15/max(.21,-v.x));
     vec2 shopUV=clamp(vec2(.5+room.x/21.,room.y/3.35),.003,.997);
     vec3 store=texture2D(atlas,(vec2(464.,16.)+shopUV*vec2(1568.,488.))/2048.).rgb;
     float door=step(abs(local.z),.66);
     vec3 back=store*mix(1.,.61,door);
     vec3 ray=reflect(-v,n);
     float bars=pow(max(0.,cos(ray.z*23.)),24.);
     led=back*.72+vec3(.16,.18,.22)*bars+stationTint*.19*sq(max(0.,ray.y));
     base=vec3(.07,.1,.13);gloss=.67;
    }else if(kind>2.5){
     float seam=abs(fract(local.x*4.)-.5);
     base*=.72+.28*smoothstep(.0,.075,seam+fwidth(local.x));
    }else if(kind>1.5){
     led=base*1.35;
    }else if(kind>.5)gloss=.32;
    float occlusion=.48+.52*smoothstep(.13,.74,local.y);
    float belowRoof=1.-smoothstep(4.79,4.96,local.y);
    float under=belowRoof*(1.-smoothstep(9.,13.,abs(local.z)));
    vec3 energy=vec3(.007,.009,.016)+under*vec3(.019,.024,.033);
    vec3 beam=headlampLight(world)*crestShadow(world);
    vec3 surfaceNormal=normalize(roadNormal);
    vec3 towardLamps=normalize(vec3(0.,.648,-1.91)*signalFrame-world);
    vec3 sky=solFill*(.79+.13*surfaceNormal.y)+solKey*max(0.,dot(surfaceNormal,solDir));
    energy+=sky*sky*solData.x*(1.-.65*under);
    energy+=beam*beam*(.12+.88*max(dot(towardLamps,surfaceNormal),0.));
    energy+=signals(world,surfaceNormal,vec3(0.),0.,1.);
    // Three rows of four fixtures. Keep highlights local to brushed
    // metal, wet paint and the shop windows, not the entire structure.
    if(under>0.){
     for(int i=0;i<3;i++)for(int j=0;j<4;j++){
      vec3 l=vec3(6.9+6.1*float(i),4.7,(float(j)-1.5)*4.88)-local;
      float fall=1./(1.+dot(l,l)*.24);
      vec3 light=normalize(l),halfway=normalize(light+v);
      float diffuse=max(0.,dot(n,light));
      energy+=vec3(.42,.459,.51)*diffuse*fall*under;
      spec+=vec3(.8,.87,1.)*pow(max(0.,dot(n,halfway)),40.)*fall*gloss*under*6.;
     }
     if(kind>2.5&&kind<3.5){
      vec2 d=vec2(mod(local.x-3.85,6.1)-3.05,mod(local.z,4.88)-2.44);
      energy+=vec3(.023,.026,.031)+.35*exp(-dot(d,d)*1.95);
     }
    }
    energy+=stationTint*stationTint*.092*exp(-2.*abs(local.y-5.22));
    if(kind<1.5){
     // Cladding joints, road grime and a narrow grazing reflection.
     float joint=1.-smoothstep(.0,.018+fwidth(local.y),abs(fract(local.y*.78)-.5));
     base*=1.-.24*joint;
     spec+=vec3(.21,.26,.33)*gloss*pow(1.-abs(dot(n,v)),3.);
    }
    float salt=(1.-smoothstep(.15,1.15,local.y))*(.12+.25*streak)*grit;
    base=mix(base,vec3(.5,.46,.39),salt);
    vec3 result=sqrt(base*base*energy*grime*occlusion+led*led+spec);
    float d=length(eye);
    float fog=exp(-(.0026+.008*snowDensity)*d);
    result=mix(mix(vec3(.038,.052,.084),solMist,solData.x),result,fog);
    gl_FragColor=vec4(result,stationOrigin.w);
   }`});e.material=w,e.visible=!1,e.renderOrder=1,scene.add(e);let V=-1;return{model:e,place(C,A,x){const h=winterBlock(distance),z=h.station,o=z-distance,a=lampVisibility(o);if(D.w=a,e.visible=a>0,!a)return 0;g(z);const t=h.chain;if(V!==t){if(!s[t]){const{map:P,areas:S}=stationAtlas(t);s[t]={map:P,geo:stationMesh(t,S)}}e.geometry=s[t].geo,p.atlas.value=s[t].map,e.name=stationBrands[t].name,b.fromArray([[1,.07,.045],[.07,1,.34],[.035,.39,1]][t]),V=t}const c=roadPoint(z,vergeShift),i=c.x-C.x,f=c.z-C.z;e.position.set(i*A-f*x,roadHeight(z)-chassisHeave,-f*A-i*x),e.rotation.y=yaw-heading(z),e.updateMatrix(),D.set(e.position.x,e.position.y,e.position.z,a),d.set(cos(e.rotation.y),sin(e.rotation.y));for(let P=0;P<2;P++){const S=lamps[P].set(6.9,4.71,P?7.3:-7.3).applyMatrix4(e.matrix);lampPower[P]=.21*a*(.35+.65*solar.lamps),solar.lamps>0&&aura(solar.lamps*a*.15,S.x,S.y,S.z,5,5)}return 2}}})();
