function stationX(r){return route(r)+vergeShift}const pumpIslands=Array.from({length:4},(r,e)=>{const k=e%2?16.65:9.35,b=e<2?4.7:-4.7;return{x:k,z:b,w:1.65,d:4.98,pumpZ:b+.68,number:e+1,reason:"\u0421\u0442\u043E\u043B\u043A\u043D\u043E\u0432\u0435\u043D\u0438\u0435 \u0441 \u043E\u0441\u0442\u0440\u043E\u0432\u043A\u043E\u043C \u0410\u0417\u0421"}}),priceTower={x:16.65,z:14.9,w:2.28,d:1.18,reason:"\u0421\u0442\u043E\u043B\u043A\u043D\u043E\u0432\u0435\u043D\u0438\u0435 \u0441\u043E \u0441\u0442\u0435\u043B\u043E\u0439 \u0410\u0417\u0421"},shopFront=22.3,stationRoofs=[{width:16.2,length:21},{width:17,length:20},{width:16.7,length:19}];function canopyExposure(){const r=stationPose();if(!r)return 1;const{width:e,length:k}=stationRoofs[winterBlock(distance).chain],b=max(abs(r.x-13)-e*.5,abs(r.z)-k*.5);return smoothSnow((b+2.5)/3)}const stationSolids=[...pumpIslands,priceTower,{x:shopFront+2.25,z:0,w:5.2,d:16,reason:"\u0421\u0442\u043E\u043B\u043A\u043D\u043E\u0432\u0435\u043D\u0438\u0435 \u0441 \u043C\u0430\u0433\u0430\u0437\u0438\u043D\u043E\u043C \u0410\u0417\u0421"}];function stationPose(){const r=winterBlock(distance).station,e=distance-r;if(abs(e)>36)return null;const k=heading(r),b=cos(k),m=sin(k),z=route(distance)+offset-stationX(r);return{x:z*b-e*m,z:-z*m-e*b,c:b,s:m,angle:yaw-k}}const stationBrands=[{name:"\u041B\u0423\u041A\u041E\u0419\u041B",color:"#cb1025",stripe:"#ff2635",ink:"#ff382f",shop:"\u041C\u0418\u041D\u0418\u041C\u0410\u0420\u041A\u0415\u0422"},{name:"\u0411\u0410\u0428\u041D\u0415\u0424\u0422\u042C",color:"#00874b",stripe:"#c50264",ink:"#6dff9d",shop:"\u043C\u0430\u0440\u043A\u0435\u0442"},{name:"\u0413\u0410\u0417\u041F\u0420\u041E\u041C\u041D\u0415\u0424\u0422\u042C",color:"#0054b5",stripe:"#0083e0",ink:"#eafaff",shop:"Drive Caf\xE9"}];function stationAtlas(r){const e=surface(2048,2048),k={},b=stationBrands[r],{color:m,stripe:z,ink:Z}=b,u="#f6f7fa",U="#151921";function s(t,a,o,c,l){e.fillStyle=l,e.fillRect(t,a,o,c)}function g(t,...a){e.fillStyle=t,e.beginPath();for(let o=0;o<a.length;o+=2)e.lineTo(a[o],a[o+1]);e.fill()}function p(t,a,o,c,l,d,I="bold Arial"){const j=I.indexOf(" ");e.font=I.slice(0,j)+" "+c+"px "+I.slice(j+1),e.textAlign="center",e.textBaseline="middle",e.fillStyle=l,e.save(),e.translate(a,o),e.scale(min(1.3,d/e.measureText(t).width),1),e.fillText(t,0,0),e.restore()}function h(t,a,o,c,l,d){e.save(),e.translate(a,o),e.beginPath(),e.rect(0,0,c,l),e.clip(),d(c,l),e.restore(),k[t]=[(a+1)/2048,1-(o+l-1)/2048,(c-2)/2048,(l-2)/2048]}function V(t,a,o){e.save(),e.translate(t,a),e.scale(o/100,o/100),r===0?(s(-50,-50,100,100,m),e.lineWidth=10,e.lineCap="round",e.lineJoin="round",e.strokeStyle=u,e.stroke(new Path2D("M-37 -34V24Q-37 37 -24 37H38L18 -2L36 -35 M-17 -34V6C-17 21 5 21 5 6V-35"))):r===1?(disk(e,0,0,49,"#00bf61"),e.beginPath(),e.arc(0,0,49,0,tau),e.clip(),g("#ec0082",-50,-50,50,-50,50,-25,0,9,-50,-25),g("#c0e79d",-50,-28,0,2,0,27,-50,-3),g(u,0,2,50,-29,50,-4,0,27)):(e.fillStyle=m,e.fill(new Path2D("M0 -50Q22 -19 0 7Q10 -15 0 -29Q-10 -15 0 7Q-22 -19 0 -50 M-4 9Q-25 43 7 28L-4 16L8 4H36V42H4Q-38 42 -35 10V-3H-4Z"))),e.restore()}function A(t,a,o,c,l){r===0?(p("\u041B\u0423\u041A",t-o*.25,a,c,l,o*.49,"900 Arial"),p("\u0419\u041B",t+o*.335,a,c,l,o*.32,"900 Arial"),e.save(),e.translate(t+o*.08,a),e.scale(o*.00144,c*.009),e.fillStyle=l,e.fill(new Path2D("M0 -49C-13 -21 -50 -7 -50 12C-50 52 50 52 50 12C50 -7 13 -21 0 -49M-7 30Q-45 18 -15 -10Q-27 12 -7 30Z"),"evenodd"),e.restore()):(V(t-o*.43,a,c*1.08),p(b.name,t+o*.07,a,c*.84,l,o*.84,"900 Arial"))}function M(t){if(r===0){if(s(0,0,2048,144,t?m:"#d2d6d9"),t)s(72,77,1170,5,u);else for(const o of[-1,1])for(let c=0;c<3;c++){const l=1024+o*(958-c*49);g(m,l,24,l-21*o,24,l-52*o,72,l-21*o,120,l,120,l-30*o,72)}A(t?1640:1040,75,t?535:632,113,t?u:"#eb0c1a")}else if(r===1)s(0,0,2048,144,"#30363a"),g(m,816,0,2048,0,2048,144,743,144),g(z,1520,0,2048,0,2048,144,1447,144),g("#54ffa0",744,140,810,1,1522,1,1514,12,818,12,754,140),s(1520,0,528,9,"#ff62b3"),A(378,75,647,102,u);else{s(0,0,2048,144,m),s(0,0,859,144,u);for(let o=0;o<4;o++)for(let c=0;c<5;c++){const l=780+c*58+o*16,d=o*36;g((c+o)%3?"#0071cd":u,l,d,l+44,d,l+66,d+31,l+22,d+31)}A(392,71,694,105,m)}for(let o=0;o<2048;o+=144)s(o,0,1.8,144,"#10172851");s(0,134,2048,10,"#00000042")}h("front",0,0,2048,144,()=>M(!1)),h("side",0,160,2048,144,()=>M(!0));const P=["100","95","92","\u0414\u0422"],v=["79.90","65.40","60.80","73.50"];h("totem",0,328,448,1680,()=>{s(0,0,448,1680,r===1?"#242c30":u),r===0&&s(0,0,448,422,m),V(224,207,r===0?398:298),p(b.name,224,484,76,r===1?u:m,406,"900 Arial"),r===1&&g("#00bf63",0,755,448,553,448,1388,0,1388),s(22,570,404,103,r===1?"#1f252b":"#dce4ec"),p(["\u042D\u041A\u0422\u041E","ATUM","G-Drive"][r],222,626,78,r===1?u:"#1284c9",372,"italic Arial"),P.forEach((t,a)=>{const o=712+147*a;e.fillStyle="#0c131b",e.beginPath(),e.roundRect(15,o,418,126,r===0?42:9),e.fill(),p(t,84,o+65,62,"#dbe1ec",110),e.shadowColor=Z,e.shadowBlur=9,p(v[a],281,o+66,89,Z,271,"bold monospace"),e.shadowBlur=0}),s(0,1340,448,146,r===1?z:m),p("24 \u0447   \u2022   \u041A\u0410\u0424\u0415",224,1415,54,u,401),s(0,1494,448,186,"#32383f"),p("\u2192",224,1570,154,u,304)}),h("pump",464,328,640,768,()=>{s(0,0,640,768,"#c7cace"),s(14,14,612,380,U);for(let t=0;t<3;t++)s(207,45+t*110,358,89,"#a5baa2"),p(["\u0421\u0423\u041C\u041C\u0410","\u041B\u0418\u0422\u0420\u042B","\u0426\u0415\u041D\u0410"][t],106,87+t*110,30,u,152),p(t===2?"65.40":"0.00",389,92+t*110,67,U,310,"bold monospace");s(15,419,610,101,m),P.forEach((t,a)=>{const o=48+147*a;s(o,555,105,159,"#353844"),s(o+12,570,81,75,[z,"#269448","#2b75b6","#15171b"][a]),p(t,o+52,608,40,u,75),s(o+27,668,52,19,"#9b9e8e")}),p(b.name,320,473,53,u,567)});for(let t=0;t<4;t++)h("number"+t,464+386*t,1112,370,208,()=>{s(0,0,370,208,m),s(0,159,370,49,"#151921"),p(String(t+1),95,80,144,u,138),p("\u0415\u0412\u0420\u041E 5",251,79,40,u,176),p("100    95    92    \u0414\u0422",185,183,31,u,339)});h("shop",464,1340,1536,185,()=>{s(0,0,1536,185,r===1?z:m),p(b.shop,464,95,120,u,821),p("24   |   \u041A\u0410\u0424\u0415",1214,95,68,u,530)}),h("panel",1120,328,896,768,()=>{if(s(0,0,896,768,"#ccd5de"),r===1)g(m,0,574,896,8,896,768,0,768),g(z,361,768,896,442,896,768);else if(r===2)for(let t=0;t<3;t++)g(m,130+t*196,734,289+t*196,734,450+t*196,573,298+t*196,573);V(452,361,263)}),h("shelves",464,1544,1568,488,()=>{const t=rng(6432+r);s(0,0,1568,488,gradient(e,0,488,"#f3d9a8","#967a51","#3a2a27"));for(let a=0;a<11;a++){const o=a*144,c=a<3||a===8;if(s(o+12,24,121,7,"#fffada"),a===5||a===6){s(o,107,142,87,"#412c20"),p(a===5?"\u041A\u041E\u0424\u0415":"\u0412\u042B\u041F\u0415\u0427\u041A\u0410",o+71,133,18,"#ffecb3",130);for(let d=0;d<3;d++)s(o+15,153+12*d,55+t()*65,3,"#c09876");s(o,282,144,177,"#643c24"),s(o,276,144,12,"#ba9b79"),s(o+18,238,56,38,"#261e20");continue}const l=c?66:175+Math.floor(t()*42);s(o,l,137,455-l,"#292929"),s(o+5,l+5,126,37,c?"#d8fbff":m);for(let d=438;d>l+80;d-=55){const I=~~(t()*360);s(o+4,d,130,6,"#a69b90");for(let j=0;j<8;j++){const D=21+t()*24,i=o+7+15.7*j;s(i,d-D,13,D,"hsl("+(I+t()*32)+",49%,"+(23+t()*39)+"%)"),s(i,d-D*.78,12,6,"#fff7e29a"),s(i+1,d+1,8,4,"#ffe6ae"),c&&s(i+3,d-D-5,6,6,"#aeb4b6")}}c&&s(o+4,l+46,3,382-l,"#efffff")}});const C=tex(e);return C.anisotropy=8,{map:C,areas:k}}function stationMesh(r,e){const k=[],b=[],m=[],z=[],Z=[],u=new T.BoxGeometry,U=new T.PlaneGeometry,s=new T.CylinderGeometry(1,1,1,12),g=new T.Object3D,p=new T.Matrix3,h=new T.Vector3,V=new T.Color,{color:A,stripe:M}=stationBrands[r],P="#8a9197",v="#e1e4e6",C="#11151c",t="#383e48",a=1,o=2,c=3,l=4,d=5,I=6,j=7;function D(n,f,G,R,w,L,O,S,y=0,x=null,N=0){const oe=k.length/3,Y=n.attributes;g.position.set(f,G,R),g.scale.set(w,L,O),g.rotation.set(0,N,0),g.updateMatrix(),p.getNormalMatrix(g.matrix),V.set(S).convertLinearToSRGB();const J=x&&e[x];for(let H=0;H<Y.position.count;H++)h.fromBufferAttribute(Y.position,H).applyMatrix4(g.matrix),k.push(h.x,h.y,h.z),h.fromBufferAttribute(Y.normal,H).applyMatrix3(p).normalize(),b.push(h.x,h.y,h.z),m.push(V.r,V.g,V.b,y),J?z.push(J[0]+Y.uv.getX(H)*J[2],J[1]+Y.uv.getY(H)*J[3]):z.push(0,0);for(const H of n.index.array)Z.push(oe+H)}const i=(...n)=>D(u,...n),Q=(n,f,G,R,w,L,O=0,S=I)=>D(U,n,f,G,R,w,1,v,S,L,O),K=-Math.PI/2;function $(n,f,G){const R=new T.CatmullRomCurve3(n.map(L=>new T.Vector3(...L))),w=new T.TubeGeometry(R,n.length*2,f,6,!1);D(w,0,0,0,1,1,1,G,a)}const{width:q,length:E}=stationRoofs[r],F=13;i(F,4.87,0,q,.19,E,v,c),i(F,5.04,0,q+.07,.11,E+.07,t,a),i(F,5.55,0,q,.96,E,r===1?t:P,a),i(F,6.06,0,q+.06,.07,E+.06,P,a),i(F,6.14,0,q,.11,E,"#98a8b8",d);function ee(n,f,G,R,w){const L=new T.PlaneGeometry(1,1,1,10),O=L.attributes.position;if(r===2)for(let S=0;S<O.count;S++)O.setZ(S,.19*(1-4*O.getY(S)**2));L.computeVertexNormals(),D(L,n,5.55,f,G,1.01,1,v,I,w,R)}for(const n of[-1,1])ee(F,n*(E/2+.011),q,n===1?0:Math.PI,"front"),ee(F+n*(q/2+.011),0,E,n*Math.PI/2,"side");for(const n of[-7.3,-2.5,2.5,7.3])for(const f of[6.9,13,19.1])i(f,4.77,n,.59,.056,.61,t),i(f,4.731,n,.43,.042,.46,"#effaff",o);const{x:_,z:X}=priceTower;i(_,.26,X,priceTower.w,.6,priceTower.d,P),i(_,.59,X,2.3,.09,1.19,v,d),i(_,4.02,X,1.92,7.06,.53,r===1?t:A,a);for(const n of[-1,1])Q(_,4.04,X+n*.27,1.84,6.94,"totem",n===1?0:Math.PI),i(_+n*.954,4.04,X,.026,6.96,.07,r===1?"#48f580":M,o);i(_,7.59,X,1.98,.11,.63,v,d);function te({x:n,z:f,w:G,d:R,pumpZ:w,number:L}){const O=L-1;i(n,.09,f,G,.24,R,P,a),i(n,.222,f,1.57,.035,4.91,"#575b60");for(const y of[-1,1]){const x=f+y*2.39;$([[n-.7,.22,x-y*.35],[n-.7,.52,x-y*.35],[n-.55,.56,x],[n+.55,.56,x],[n+.7,.52,x-y*.35],[n+.7,.22,x-y*.35]],.044,r===1?M:A)}const S=f-1.08;i(n,2.48,S,.78,4.7,.78,v,a);for(const y of[-1,1])i(n+y*.38,2.5,S,.058,4.49,.81,A,a);i(n,.5,S,.85,.58,.86,t,a),i(n,4.65,S,.93,.27,.92,P,a),r===1&&(i(n,3.55,w-.73,.87,2.43,3.02,v),Q(n-.44,3.55,w-.73,3.02,2.43,"panel",K,j),i(n,1.26,w+.66,.86,2.17,.25,M),Q(n,2.5,w+.79,.85,4.48,"panel",0,j)),i(n,3.28,S+.44,1.12,.65,.13,t),Q(n,3.28,S+.51,1.08,.61,"number"+O),Q(n-.456,3.19,S,.97,.55,"number"+O,K),i(n,1.11,w,.85,1.78,1.22,v,a),i(n,.41,w,.9,.35,1.29,t,a),i(n,2.16,w,.94,.33,1.58,A,a),i(n,2.34,w,.96,.042,1.61,P,a),Q(n,1.2,w+.613,.826,1.39,"panel",0,j);for(const y of[-1,1])Q(n+y*.43,1.38,w,1.03,1.15,"pump",y*Math.PI/2,j),i(n+y*.44,1.975,w,.058,.035,1.12,t,a);for(let y=0;y<4;y++){const x=n-.309+y*.203,N=w+.66+y*.027;i(x,1.53,N,.17,.74,.13,C),i(x,1.54,N+.074,.087,.33,.083,[M,"#268759","#2454ab","#262527"][y],a),$([[x,2.08,N],[x+.045,1.86,N+.094],[x+.055,.52,N+.25],[x,.335,N+.29],[x-.073,.49,N+.32],[x-.069,1.19,N+.26],[x,1.45,N+.14]],.021,C)}D(s,n-.44,.61,f+1.79,.139,.77,.139,"#b31a10",a),D(s,n-.44,.99,f+1.79,.073,.1,.073,P,a),i(n-.44,1.04,f+1.79,.19,.085,.067,C),i(n-.44,.72,f+1.925,.146,.204,.014,v)}pumpIslands.forEach(te);const B=shopFront;i(B+2.42,1.93,0,4.7,4.05,16,P),i(B+2.31,4.08,0,5.31,.28,16.42,t,a),i(B+2.31,4.28,0,5.35,.17,16.47,v,d),i(B-.18,3.54,0,.47,.86,16.26,r===1?t:A),Q(B-.421,3.53,0,7.12,.84,"shop",K),Q(B+2.23,3.53,8.018,4.48,.67,"shop");for(let n=-5;n<=5;n++){const f=n*1.35;i(B-.22,1.7,f,.044,2.65,1.33,"#87a0b0",l),i(B-.26,.38,f,.18,.16,1.34,P,a),(n===-3||n===4)&&Q(B-.29,1.49,f,.75,.93,"panel",K,j),i(B-.26,1.71,f-.66,.11,2.74,.073,t,a),i(B-.26,2.47,f,.11,.053,1.33,t,a),i(B-.32,3.04,f,.2,.04,.84,"#ffe9bd",o)}for(const n of[-.35,.35])i(B-.32,1.52,n,.052,.7,.038,P,a);const W=new T.BufferGeometry;for(const[n,f,G]of[["position",k,3],["normal",b,3],["paint",m,4],["uv",z,2]])W.setAttribute(n,new T.Float32BufferAttribute(f,G));return W.setIndex(Z),W.computeBoundingSphere(),W}const serviceArea=(()=>{const r=[],e=new T.Mesh,k=new T.Vector4,b=new T.Vector3,m=new T.Vector2;uniforms.stationOrigin={value:k},uniforms.stationAxes={value:m},uniforms.stationTint={value:b};const z={...beamUniforms,atlas:{value:null},grain:{value:noise},stationOrigin:uniforms.stationOrigin,stationTint:uniforms.stationTint},Z=new T.ShaderMaterial({...horizonBlend,uniforms:z,vertexShader:`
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
   uniform sampler2D atlas,grain;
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
   }`});e.material=Z,e.visible=!1,e.renderOrder=1,scene.add(e);let u=-1;return{model:e,place(U,s,g){const p=winterBlock(distance),h=p.station,V=h-distance,A=lampVisibility(V);if(k.w=A,e.visible=A>0,!A)return 0;const M=p.chain;if(u!==M){if(!r[M]){const{map:v,areas:C}=stationAtlas(M);r[M]={map:v,geo:stationMesh(M,C)}}e.geometry=r[M].geo,z.atlas.value=r[M].map,e.name=stationBrands[M].name,b.fromArray([[1,.07,.045],[.07,1,.34],[.035,.39,1]][M]),u=M}const P=stationX(h)-U-offset;e.position.set(P*s-V*g,roadHeight(h)-chassisHeave,-V*s-P*g),e.rotation.y=yaw-heading(h),e.updateMatrix(),k.set(e.position.x,e.position.y,e.position.z,A),m.set(cos(e.rotation.y),sin(e.rotation.y));for(let v=0;v<2;v++){const C=lamps[v].set(6.9,4.71,v?7.3:-7.3).applyMatrix4(e.matrix);lampPower[v]=.21*A,aura(A*.15,C.x,C.y,C.z,5,5)}return 2}}})();
