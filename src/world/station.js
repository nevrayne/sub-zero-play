const pumpIslands=Array.from({length:4},(l,e)=>{const V=e%2?16.65:9.35,h=e<2?4.7:-4.7;return{x:V,z:h,w:1.65,d:4.98,pumpZ:h+.68,number:e+1,reason:"\u0421\u0442\u043E\u043B\u043A\u043D\u043E\u0432\u0435\u043D\u0438\u0435 \u0441 \u043E\u0441\u0442\u0440\u043E\u0432\u043A\u043E\u043C \u0410\u0417\u0421"}}),priceTower={x:16.65,z:14.9,w:2.28,d:1.18,reason:"\u0421\u0442\u043E\u043B\u043A\u043D\u043E\u0432\u0435\u043D\u0438\u0435 \u0441\u043E \u0441\u0442\u0435\u043B\u043E\u0439 \u0410\u0417\u0421"},shopFront=22.3,stationRoofs=[{width:16.2,length:21},{width:17,length:20},{width:16.7,length:19}];function canopyExposure(){const l=stationPose();if(!l)return 1;const{width:e,length:V}=stationRoofs[winterBlock(distance).chain],h=max(abs(l.x-13)-e*.5,abs(l.z)-V*.5);return smoothSnow((h+2.5)/3)}const stationSolids=[...pumpIslands,priceTower,{x:shopFront+2.25,z:0,w:5.2,d:16,reason:"\u0421\u0442\u043E\u043B\u043A\u043D\u043E\u0432\u0435\u043D\u0438\u0435 \u0441 \u043C\u0430\u0433\u0430\u0437\u0438\u043D\u043E\u043C \u0410\u0417\u0421"}];function stationPose(){const l=winterBlock(distance).station,e=distance-l;return abs(e)>36?null:{x:offset-vergeShift,z:-e,angle:yaw-heading(l)}}const stationBrands=[{network:"lukoil",name:"\u041B\u0423\u041A\u041E\u0419\u041B",grade:100,quality:100,price:1.8,color:"#cb1025",stripe:"#ff2635",ink:"#ff382f",shop:"\u041C\u0418\u041D\u0418\u041C\u0410\u0420\u041A\u0415\u0422"},{network:"bashneft",name:"\u0411\u0410\u0428\u041D\u0415\u0424\u0422\u042C",grade:95,quality:85,price:1.2,color:"#00874b",stripe:"#c50264",ink:"#6dff9d",shop:"\u043C\u0430\u0440\u043A\u0435\u0442"},{network:"gazprom",name:"\u0413\u0410\u0417\u041F\u0420\u041E\u041C\u041D\u0415\u0424\u0422\u042C",grade:98,quality:95,price:1.5,color:"#0054b5",stripe:"#0083e0",ink:"#eafaff",shop:"\u041A\u0410\u0424\u0415"}];function stationAtlas(l){const e=surface(2048,2048),V={},h=stationBrands[l],{color:g,stripe:w,ink:Q}=h,p="#f6f7fa",H="#151921";function r(o,a,t,c,s){e.fillStyle=s,e.fillRect(o,a,t,c)}function b(o,...a){e.fillStyle=o,e.beginPath();for(let t=0;t<a.length;t+=2)e.lineTo(a[t],a[t+1]);e.fill()}function u(o,a,t,c,s,f,P="bold Arial"){const S=P.indexOf(" ");e.font=P.slice(0,S)+" "+c+"px "+P.slice(S+1),e.textAlign="center",e.textBaseline="middle",e.fillStyle=s,e.save(),e.translate(a,t),e.scale(min(1.3,f/e.measureText(o).width),1),e.fillText(o,0,0),e.restore()}function y(o,a,t,c,s,f){e.save(),e.translate(a,t),e.beginPath(),e.rect(0,0,c,s),e.clip(),f(c,s),e.restore(),V[o]=[(a+1)/2048,1-(t+s-1)/2048,(c-2)/2048,(s-2)/2048]}function D(o,a,t){e.save(),e.translate(o,a),e.scale(t/100,t/100),l===0?(r(-50,-50,100,100,g),e.lineWidth=10,e.lineCap="round",e.lineJoin="round",e.strokeStyle=p,e.stroke(new Path2D("M-37 -34V24Q-37 37 -24 37H38L18 -2L36 -35 M-17 -34V6C-17 21 5 21 5 6V-35"))):l===1?(disk(e,0,0,49,"#00bf61"),e.beginPath(),e.arc(0,0,49,0,tau),e.clip(),b("#ec0082",-50,-50,50,-50,50,-25,0,9,-50,-25),b("#c0e79d",-50,-28,0,2,0,27,-50,-3),b(p,0,2,50,-29,50,-4,0,27)):(e.fillStyle=g,e.fill(new Path2D("M0 -50Q22 -19 0 7Q10 -15 0 -29Q-10 -15 0 7Q-22 -19 0 -50 M-4 9Q-25 43 7 28L-4 16L8 4H36V42H4Q-38 42 -35 10V-3H-4Z"))),e.restore()}function C(o,a,t,c,s){l===0?(u("\u041B\u0423\u041A",o-t*.25,a,c,s,t*.49,"900 Arial"),u("\u0419\u041B",o+t*.335,a,c,s,t*.32,"900 Arial"),e.save(),e.translate(o+t*.08,a),e.scale(t*.00144,c*.009),e.fillStyle=s,e.fill(new Path2D("M0 -49C-13 -21 -50 -7 -50 12C-50 52 50 52 50 12C50 -7 13 -21 0 -49M-7 30Q-45 18 -15 -10Q-27 12 -7 30Z"),"evenodd"),e.restore()):(D(o-t*.43,a,c*1.08),u(h.name,o+t*.07,a,c*.84,s,t*.84,"900 Arial"))}function A(o){if(l===0){if(r(0,0,2048,144,o?g:"#d2d6d9"),o)r(72,77,1170,5,p);else for(const t of[-1,1])for(let c=0;c<3;c++){const s=1024+t*(958-c*49);b(g,s,24,s-21*t,24,s-52*t,72,s-21*t,120,s,120,s-30*t,72)}C(o?1640:1040,75,o?535:632,113,o?p:"#eb0c1a")}else if(l===1)r(0,0,2048,144,"#30363a"),b(g,816,0,2048,0,2048,144,743,144),b(w,1520,0,2048,0,2048,144,1447,144),b("#54ffa0",744,140,810,1,1522,1,1514,12,818,12,754,140),r(1520,0,528,9,"#ff62b3"),C(378,75,647,102,p);else{r(0,0,2048,144,g),r(0,0,859,144,p);for(let t=0;t<4;t++)for(let c=0;c<5;c++){const s=780+c*58+t*16,f=t*36;b((c+t)%3?"#0071cd":p,s,f,s+44,f,s+66,f+31,s+22,f+31)}C(392,71,694,105,g)}for(let t=0;t<2048;t+=144)r(t,0,1.8,144,"#10172851");r(0,134,2048,10,"#00000042")}y("front",0,0,2048,144,()=>A(!1)),y("side",0,160,2048,144,()=>A(!0));const x=[String(h.grade),"92","\u0414\u0422","\u0413\u0410\u0417"],d=["$"+h.price.toFixed(2),"$1.10","$1.30","$0.80"];y("totem",0,328,448,1680,()=>{r(0,0,448,1680,l===1?"#242c30":p),l===0&&r(0,0,448,422,g),D(224,207,l===0?398:298),u(h.name,224,484,76,l===1?p:g,406,"900 Arial"),l===1&&b("#00bf63",0,755,448,553,448,1388,0,1388),r(22,570,404,103,l===1?"#1f252b":"#dce4ec"),u("\u0410\u0418-"+h.grade,222,626,78,l===1?p:"#1284c9",372,"italic Arial"),x.forEach((o,a)=>{const t=712+147*a;e.fillStyle="#0c131b",e.beginPath(),e.roundRect(15,t,418,126,l===0?42:9),e.fill(),u(o,84,t+65,62,"#dbe1ec",110),e.shadowColor=Q,e.shadowBlur=9,u(d[a],281,t+66,89,Q,271,"bold monospace"),e.shadowBlur=0}),r(0,1340,448,146,l===1?w:g),u("24 \u0447   \u2022   \u041A\u0410\u0424\u0415",224,1415,54,p,401),r(0,1494,448,186,"#32383f"),u("\u2192",224,1570,154,p,304)}),y("pump",464,328,640,768,()=>{r(0,0,640,768,"#c7cace"),r(14,14,612,380,H);for(let o=0;o<3;o++)r(207,45+o*110,358,89,"#a5baa2"),u(["\u0421\u0423\u041C\u041C\u0410","\u041B\u0418\u0422\u0420\u042B","\u0426\u0415\u041D\u0410"][o],106,87+o*110,30,p,152),u(o===2?d[0]:o?"0.00":"$0.00",389,92+o*110,67,H,310,"bold monospace");r(15,419,610,101,g),x.forEach((o,a)=>{const t=48+147*a;r(t,555,105,159,"#353844"),r(t+12,570,81,75,[w,"#269448","#2b75b6","#15171b"][a]),u(o,t+52,608,40,p,75),r(t+27,668,52,19,"#9b9e8e")}),u(h.name,320,473,53,p,567)});for(let o=0;o<4;o++)y("number"+o,464+386*o,1112,370,208,()=>{r(0,0,370,208,g),r(0,159,370,49,"#151921"),u(String(o+1),95,80,144,p,138),u("\u0415\u0412\u0420\u041E 5",251,79,40,p,176),u("\u0410\u0418-"+h.grade+"    92    \u0414\u0422    \u0413\u0410\u0417",185,183,31,p,339)});y("shop",464,1340,1536,185,()=>{r(0,0,1536,185,l===1?w:g),u(h.shop,464,95,120,p,821),u("24   |   \u041A\u0410\u0424\u0415",1214,95,68,p,530)}),y("panel",1120,328,896,768,()=>{if(r(0,0,896,768,"#ccd5de"),l===1)b(g,0,574,896,8,896,768,0,768),b(w,361,768,896,442,896,768);else if(l===2)for(let o=0;o<3;o++)b(g,130+o*196,734,289+o*196,734,450+o*196,573,298+o*196,573);D(452,361,263)}),y("shelves",464,1544,1568,488,()=>{const o=rng(6432+l);r(0,0,1568,488,gradient(e,0,488,"#f3d9a8","#967a51","#3a2a27"));for(let a=0;a<11;a++){const t=a*144,c=a<3||a===8;if(r(t+12,24,121,7,"#fffada"),a===5||a===6){r(t,107,142,87,"#412c20"),u(a===5?"\u041A\u041E\u0424\u0415":"\u0412\u042B\u041F\u0415\u0427\u041A\u0410",t+71,133,18,"#ffecb3",130);for(let f=0;f<3;f++)r(t+15,153+12*f,55+o()*65,3,"#c09876");r(t,282,144,177,"#643c24"),r(t,276,144,12,"#ba9b79"),r(t+18,238,56,38,"#261e20");continue}const s=c?66:175+Math.floor(o()*42);r(t,s,137,455-s,"#292929"),r(t+5,s+5,126,37,c?"#d8fbff":g);for(let f=438;f>s+80;f-=55){const P=~~(o()*360);r(t+4,f,130,6,"#a69b90");for(let S=0;S<8;S++){const F=21+o()*24,i=t+7+15.7*S;r(i,f-F,13,F,"hsl("+(P+o()*32)+",49%,"+(23+o()*39)+"%)"),r(i,f-F*.78,12,6,"#fff7e29a"),r(i+1,f+1,8,4,"#ffe6ae"),c&&r(i+3,f-F-5,6,6,"#aeb4b6")}}c&&r(t+4,s+46,3,382-s,"#efffff")}});const z=tex(e);return z.anisotropy=8,{map:z,areas:V}}function stationMesh(l,e){const V=[],h=[],g=[],w=[],Q=[],p=new T.BoxGeometry,H=new T.PlaneGeometry,r=new T.CylinderGeometry(1,1,1,12),b=new T.Object3D,u=new T.Matrix3,y=new T.Vector3,D=new T.Color,{color:C,stripe:A}=stationBrands[l],x="#8a9197",d="#e1e4e6",z="#11151c",o="#383e48",a=1,t=2,c=3,s=4,f=5,P=6,S=7;function F(n,m,j,q,v,G,O,B,k=0,M=null,N=0){const oe=V.length/3,Y=n.attributes;b.position.set(m,j,q),b.scale.set(v,G,O),b.rotation.set(0,N,0),b.updateMatrix(),u.getNormalMatrix(b.matrix),D.set(B).convertLinearToSRGB();const J=M&&e[M];for(let I=0;I<Y.position.count;I++)y.fromBufferAttribute(Y.position,I).applyMatrix4(b.matrix),V.push(y.x,y.y,y.z),y.fromBufferAttribute(Y.normal,I).applyMatrix3(u).normalize(),h.push(y.x,y.y,y.z),g.push(D.r,D.g,D.b,k),J?w.push(J[0]+Y.uv.getX(I)*J[2],J[1]+Y.uv.getY(I)*J[3]):w.push(0,0);for(const I of n.index.array)Q.push(oe+I)}const i=(...n)=>F(p,...n),R=(n,m,j,q,v,G,O=0,B=P)=>F(H,n,m,j,q,v,1,d,B,G,O),K=-Math.PI/2;function X(n,m,j){const q=new T.CatmullRomCurve3(n.map(G=>new T.Vector3(...G))),v=new T.TubeGeometry(q,n.length*2,m,6,!1);F(v,0,0,0,1,1,1,j,a)}const{width:Z,length:$}=stationRoofs[l],E=13;i(E,4.87,0,Z,.19,$,d,c),i(E,5.04,0,Z+.07,.11,$+.07,o,a),i(E,5.55,0,Z,.96,$,l===1?o:x,a),i(E,6.06,0,Z+.06,.07,$+.06,x,a),i(E,6.14,0,Z,.11,$,"#98a8b8",f);function ee(n,m,j,q,v){const G=new T.PlaneGeometry(1,1,1,10),O=G.attributes.position;if(l===2)for(let B=0;B<O.count;B++)O.setZ(B,.19*(1-4*O.getY(B)**2));G.computeVertexNormals(),F(G,n,5.55,m,j,1.01,1,d,P,v,q)}for(const n of[-1,1])ee(E,n*($/2+.011),Z,n===1?0:Math.PI,"front"),ee(E+n*(Z/2+.011),0,$,n*Math.PI/2,"side");for(const n of[-7.3,-2.5,2.5,7.3])for(const m of[6.9,13,19.1])i(m,4.77,n,.59,.056,.61,o),i(m,4.731,n,.43,.042,.46,"#effaff",t);const{x:U,z:_}=priceTower;i(U,.26,_,priceTower.w,.6,priceTower.d,x),i(U,.59,_,2.3,.09,1.19,d,f),i(U,4.02,_,1.92,7.06,.53,l===1?o:C,a);for(const n of[-1,1])R(U,4.04,_+n*.27,1.84,6.94,"totem",n===1?0:Math.PI),i(U+n*.954,4.04,_,.026,6.96,.07,l===1?"#48f580":A,t);i(U,7.59,_,1.98,.11,.63,d,f);function te({x:n,z:m,w:j,d:q,pumpZ:v,number:G}){const O=G-1;i(n,.09,m,j,.24,q,x,a),i(n,.222,m,1.57,.035,4.91,"#575b60");for(const k of[-1,1]){const M=m+k*2.39;X([[n-.7,.22,M-k*.35],[n-.7,.52,M-k*.35],[n-.55,.56,M],[n+.55,.56,M],[n+.7,.52,M-k*.35],[n+.7,.22,M-k*.35]],.044,l===1?A:C)}const B=m-1.08;i(n,2.48,B,.78,4.7,.78,d,a);for(const k of[-1,1])i(n+k*.38,2.5,B,.058,4.49,.81,C,a);i(n,.5,B,.85,.58,.86,o,a),i(n,4.65,B,.93,.27,.92,x,a),l===1&&(i(n,3.55,v-.73,.87,2.43,3.02,d),R(n-.44,3.55,v-.73,3.02,2.43,"panel",K,S),i(n,1.26,v+.66,.86,2.17,.25,A),R(n,2.5,v+.79,.85,4.48,"panel",0,S)),i(n,3.28,B+.44,1.12,.65,.13,o),R(n,3.28,B+.51,1.08,.61,"number"+O),R(n-.456,3.19,B,.97,.55,"number"+O,K),i(n,1.11,v,.85,1.78,1.22,d,a),i(n,.41,v,.9,.35,1.29,o,a),i(n,2.16,v,.94,.33,1.58,C,a),i(n,2.34,v,.96,.042,1.61,x,a),R(n,1.2,v+.613,.826,1.39,"panel",0,S);for(const k of[-1,1])R(n+k*.43,1.38,v,1.03,1.15,"pump",k*Math.PI/2,S),i(n+k*.44,1.975,v,.058,.035,1.12,o,a);for(let k=0;k<4;k++){const M=n-.309+k*.203,N=v+.66+k*.027;i(M,1.53,N,.17,.74,.13,z),i(M,1.54,N+.074,.087,.33,.083,[A,"#268759","#2454ab","#262527"][k],a),X([[M,2.08,N],[M+.045,1.86,N+.094],[M+.055,.52,N+.25],[M,.335,N+.29],[M-.073,.49,N+.32],[M-.069,1.19,N+.26],[M,1.45,N+.14]],.021,z)}F(r,n-.44,.61,m+1.79,.139,.77,.139,"#b31a10",a),F(r,n-.44,.99,m+1.79,.073,.1,.073,x,a),i(n-.44,1.04,m+1.79,.19,.085,.067,z),i(n-.44,.72,m+1.925,.146,.204,.014,d)}pumpIslands.forEach(te);const L=shopFront;i(L+2.42,1.93,0,4.7,4.05,16,x),i(L+2.31,4.08,0,5.31,.28,16.42,o,a),i(L+2.31,4.28,0,5.35,.17,16.47,d,f),i(L-.18,3.54,0,.47,.86,16.26,l===1?o:C),R(L-.421,3.53,0,7.12,.84,"shop",K),R(L+2.23,3.53,8.018,4.48,.67,"shop");for(let n=-5;n<=5;n++){const m=n*1.35;i(L-.22,1.7,m,.044,2.65,1.33,"#87a0b0",s),i(L-.26,.38,m,.18,.16,1.34,x,a),(n===-3||n===4)&&R(L-.29,1.49,m,.75,.93,"panel",K,S),i(L-.26,1.71,m-.66,.11,2.74,.073,o,a),i(L-.26,2.47,m,.11,.053,1.33,o,a),i(L-.32,3.04,m,.2,.04,.84,"#ffe9bd",t)}for(const n of[-.35,.35])i(L-.32,1.52,n,.052,.7,.038,x,a);const W=new T.BufferGeometry;for(const[n,m,j]of[["position",V,3],["normal",h,3],["paint",g,4],["uv",w,2]])W.setAttribute(n,new T.Float32BufferAttribute(m,j));return W.setIndex(Q),W.computeBoundingSphere(),W}const serviceArea=(()=>{const l=[],e=new T.Mesh,V=new T.Vector4,h=new T.Vector3,g=new T.Vector2;uniforms.stationOrigin={value:V},uniforms.stationAxes={value:g},uniforms.stationTint={value:h};const w=surface(256,128),Q=tex(w),p=new T.Vector2;Q.generateMipmaps=!1,Q.minFilter=T.LinearFilter;let H,r;function b(C){const A=fuel.meter;if(!A||A.station!==C){p.set(0,0);return}const x=pumpIslands[A.number-1];p.set(x.x+.43*A.side,x.pumpZ);const d=fuel.amount,z=A.litres.toFixed(2);H===d&&r===z||(H=d,r=z,w.fillStyle="#a5baa2",w.fillRect(0,0,256,128),w.font="bold 43px monospace",w.textAlign="right",w.textBaseline="middle",w.fillStyle="#151921",w.fillText("$"+d,240,32),w.fillText(z,240,96),Q.needsUpdate=!0)}const u={...beamUniforms,pumpFace:{value:p},pumpLCD:{value:Q},atlas:{value:null},grain:{value:noise},stationOrigin:uniforms.stationOrigin,stationTint:uniforms.stationTint},y=new T.ShaderMaterial({...horizonBlend,uniforms:u,vertexShader:`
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
    result=mix(vec3(.038,.052,.084),result,fog);
    gl_FragColor=vec4(result,stationOrigin.w);
   }`});e.material=y,e.visible=!1,e.renderOrder=1,scene.add(e);let D=-1;return{model:e,place(C,A,x){let d=winterBlock(distance);lampVisibility(d.end-distance)>0&&(d=winterBlock(d.end));const z=d.station,o=z-distance,a=lampVisibility(o);if(V.w=a,e.visible=a>0,!a)return 0;b(z);const t=d.chain;if(D!==t){if(!l[t]){const{map:P,areas:S}=stationAtlas(t);l[t]={map:P,geo:stationMesh(t,S)}}e.geometry=l[t].geo,u.atlas.value=l[t].map,e.name=stationBrands[t].name,h.fromArray([[1,.07,.045],[.07,1,.34],[.035,.39,1]][t]),D=t}const c=roadPoint(z,vergeShift),s=c.x-C.x,f=c.z-C.z;e.position.set(s*A-f*x,roadHeight(z)-chassisHeave,-f*A-s*x),e.rotation.y=yaw-heading(z),e.updateMatrix(),V.set(e.position.x,e.position.y,e.position.z,a),g.set(cos(e.rotation.y),sin(e.rotation.y));for(let P=0;P<2;P++){const S=lamps[P].set(6.9,4.71,P?7.3:-7.3).applyMatrix4(e.matrix);lampPower[P]=.21*a,aura(a*.15,S.x,S.y,S.z,5,5)}return 2}}})();
