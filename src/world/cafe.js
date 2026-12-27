function cafeModel(P,t,R,A){const x=rng(seed^Math.imul(Math.round(P),437113)),V=Math.floor(x()*3),u=[2.5,2.1,2.84][V],y=[9986111,5858399,7947829][V],m=4335899,d=2566450,B=12884327,g=15134454,Y=12683858,j=1,U=3,h=4,k=5,f=6,W=7,C=8,l=15.7,L=-Math.PI/2,N=3.25+u,E=[];t(l,-.61,0,8.04,1.82,12.76,8681840,C),t(l,.31,0,7.86,.09,12.59,B,f),t(l,3.19,0,7.88,.14,12.6,12750940,f),t(19.51,1.79,0,.24,2.9,12.6,y,h),t(19.35,1.76,0,.11,2.85,12.51,13141844,f),t(l,1.77,-6.18,7.79,2.94,.26,y,h),t(l,1.76,-6,7.49,2.88,.14,15187590,f);for(const e of[-1,1]){const c=-e*Math.atan2(u,4.76),o=l+e*2.38,n=Math.hypot(4.76,u);t(o,3.25+u/2,0,n+.12,.24,14.4,m,0,c),t(o,3.45+u/2,0,n+.17,.21,14.48,g,k,c),t(l+e*4.74,3.19,0,.19,.19,14.48,d);for(const r of[-1,1]){const z=r*6.28;t(o,3.2+u/2,r*7.18,n+.14,.26,.13,y,h,c),t(l+e*3.82,1.79,z,.29,3.05,.29,m),t(l+e*4.01,1.54,r*5.87,.11,3.27,.13,d)}const s=new T.BufferGeometry;s.setAttribute("position",new T.Float32BufferAttribute([-4.76*e,0,0,4.76*e,0,0,0,u,0],3)),s.setIndex([0,1,2]),s.computeVertexNormals(),A(s,l,3.21,e*6.32,1,1,1,y,h),e<0&&t(l,3.21,-6.21,7.84,.19,.24,y,h),t(l+e*2.55,2.84,6.53,.39,.18,.4,d),t(l+e*2.55,2.735,6.53,.29,.07,.29,16763778,j)}const X=rng(seed^Math.round(P)^969),Z=new T.ConeGeometry(1,1,4);Z.rotateZ(Math.PI);for(let e=0;e<54;e++){const c=-7.06+e*.263+.14*X();if(X()<.32)continue;const o=.13+.33*X()**2;A(Z,l-4.81,3.18-o*.5,c,.063,o,.061,11984383,k)}Z.dispose();for(const e of[-1,1])for(let c=1;c<=12;c++){const o=3.12+u*(1-c/12),n=l+e*c*4.76/12;t(n,o,7.26,.037,.14,.044,d),t(n,o-.092,7.26,.1,.115,.096,[16753206,16735526,16767603,6667002][(c+V)%4],j)}function J(e,c,o,n,s=!1){const r=cos(n),z=sin(n),i=(a,G,M,p,D,I,S,H=0)=>t(e+r*a+z*M,G,c-z*a+r*M,p,D,I,S,H,0,n),w=s?.36:.9,v=2.61;s||i(0,.59,-.1,o,.62,.23,y,h),i(0,2.94,-.1,o,.66,.23,y,h);for(const a of[-1,1])i(a*(o/2-.117),1.76,-.07,.234,2.93,.27,y,h);for(const a of[-1,1])i(a*(o/2-.23),1.75,.039,.096,1.86,.095,m),i(0,a<0?w:v,.045,o-.26,.108,.13,m);if(i(0,2.24,.037,o-.41,.051,.094,m),(V!==1||s)&&i(0,(w+v)/2,.049,.063,v-w,.096,m),s){i(0,.63,.025,o-.4,.67,.112,m),i(0,.34,.06,o,.09,.26,d);for(const a of[-1,1])i(a*.14,1.36,.14,.037,.51,.07,Y)}else{i(0,.852,.073,o-.19,.11,.41,d),i(0,.922,.158,o-.16,.063,.27,g,k);for(let a=0;a<9;a++){const G=a/8,M=.02+.032*(1+sin(7*e+1.47*c+a*.92));i((G-.5)*(o-.41),.949+M*.35,.178,(o-.18)/8,M,.21+.045*cos(e+c+a),g,k)}}E.push([e,c,o-.41,n])}for(let e=-2;e<=2;e++)J(11.77,e*2.48,2.48,L,!e);for(let e=-1;e<=1;e++)J(l+2.55*e,6.31,2.55,0);function K(e,c,o,n,s,r){t(e,c,o,n+.14,s+.12,.17,d,0,0,r),R(e+.089*sin(r),c,o+.089*cos(r),n,s,r,U),t(e,c+s/2+.088,o,n+.2,.066,.24,g,k,0,r)}K(l,3.96,6.56,4.04,.84,0),K(10.49,3.09,0,3.7,.74,L),t(11.3,2.83,0,1.72,.17,3.79,m,0,.12),t(11.3,2.98,0,1.75,.13,3.83,g,k,.12);for(const e of[-1,1]){t(11.46,1.4,e*1.59,.18,2.77,.18,m),t(11.46,.36,e*1.59,.32,.74,.34,9010289,C),t(11.08,2.44,e*1.59,.14,.94,.13,m,0,.91),t(11.35,2.1,e*1.59,.23,.47,.23,d),t(11.26,2.1,e*1.59,.16,.32,.18,16761456,j);for(const c of[2.48,4.96])t(11.47,2.87,e*c,.43,.15,.46,d),t(11.45,2.78,e*c,.28,.05,.33,16766104,j)}for(let e=0;e<3;e++)t(10.86+e*.31,.06*e,0,.34,.22+e*.11,3.02,10195080,C);function O(e,c,o,n){const s=new T.PlaneGeometry(o,1,16,3),r=s.attributes.position,z=roadHeight(P),i=cos(n),w=sin(n);for(let v=0;v<17;v++){const a=Math.min(1,v*.48,(16-v)*.48),G=(.26+.19*x())*a,M=.38+.66*x();for(let p=0;p<4;p++){const D=v+17*p,I=r.getX(D),S=-.09+M*p/3,H=P-(c-w*I+i*S),$=e+i*I+w*S,b=roadHeight(H)-z+freshSnow(H,$);r.setXYZ(D,I,b+G*(1-p*p/9)-.16*(p===3),S)}}s.computeVertexNormals(),A(s,e,0,c,1,1,1,g,k,0,n)}O(l,6.38,8.52,0);for(const e of[-1,1])O(11.68,e*4.25,4.98,L);const q=l+(x()<.5?-1:1)*1.58;t(q,N,-3,.72,2.4,.74,8866100,C),t(q,N+1.15,-3,.9,.13,.92,d),t(q,N+1.25,-3,.92,.09,.95,g,k);const _=new T.CylinderGeometry(.065,.24,.21,10),Q=[7617582,3558216,7682089][V];function F(e,c){t(e,2.69,c,.018,.89,.018,d,f),A(_,e,2.24,c,1,1,1,Y,f),t(e,2.12,c,.31,.05,.31,16766606,j),t(e,2.09,c,.13,.105,.13,16768920,j)}for(const e of[-4.96,-2.48,2.48,4.96]){t(12.88,1.11,e,1.38,.078,.86,15381621,f),t(12.88,.74,e,.12,.76,.19,d,f);for(const o of[-1,1])t(12.88,.6,e+o*.73,1.4,.48,.51,Q,f),t(12.88,1,e+o*.96,1.41,.63,.123,Q,f);t(12.88,1.24,e,.19,.18,.12,g,f),F(12.88,e)}for(const e of[15.7,18.25])F(e,4.93);t(17.42,.9,-1.3,1,1.12,8.2,7685427,h),t(17.42,1.51,-1.3,1.17,.09,8.33,B,f);for(let e=0;e<3;e++){const c=-3.9+2.62*e;F(17.14,c),t(19.21,2.33,c,.1,1.19,2.38,d,f);for(let o=0;o<6;o++)t(19.15,2.73-o*.15,c,.022,.035,.68+x()*1.28,B,f);t(19.17,1.48,c,.43,.07,2.46,B,f);for(let o=0;o<8;o++)t(19.06,1.68,c-.98+o*.27,.15,.19+x()*.24,.15,x()<.5?4935984:13140284,f)}for(const[e,c,o,n]of E)R(e,1.75,c,o,1.72,n,W)}const cafeSurfaceGLSL=`
 vec4 cafeSurface(vec3 tint,float kind,vec3 beam,vec3 V,float grainy){
  vec3 warm=vec3(1.,.64,.32);
  float fixtureId=floor(local.z/2.48+.5)+3.*floor(local.x/2.55+.5);
  float amber=.5+.5*sin(fixtureId*17.27);
  warm*=mix(vec3(1.,.79,.65),vec3(.96,1.16,1.36),amber);
  float bay=local.z-2.48*clamp(round(local.z/2.48),-2.,2.);
  vec3 delta=vec3(11.45,2.78,local.z-bay)-local;
  float porch=1./(1.+dot(delta,delta)*1.46);
  vec2 end=vec2(local.x-15.7,local.y-3.95);
  float gable=exp(-.31*end.x*end.x-1.6*end.y*end.y)*smoothstep(5.8,6.32,local.z);
  vec3 fixture=vec3(abs(end.x)-2.55,local.y-2.735,local.z-6.53);
  porch+=.85/(1.+dot(fixture,fixture)*1.82);
  float ao=.4+.6*smoothstep(.04,.79,local.y);
  vec3 light=vec3(.147,.19,.276)*(.82+.53*n.y)+beam*(.17+.83*max(0.,dot(n,V)));
  light+=warm*(.93*porch+.39*gable+.15*exp(-abs(local.y-1.75)));
  if(kind==1.)return vec4(tint*1.84,1.);
  if(kind==3.){
   vec3 ink=texture2D(label,tile).rgb;
   return vec4(ink*(.65+1.08*smoothstep(.55,.95,ink.g)),1.);
  }
  if(kind==7.){
   vec2 rim=min(tile,1.-tile)*vec2(2.,1.72);
   float ice=1.-smoothstep(.0,.11,min(rim.x,rim.y)+grainy*.05);
   float grazing=pow(clamp(1.-dot(n,V),0.,1.),4.);
   vec3 sky=mix(vec3(.063,.089,.129),vec3(.32,.43,.54),smoothstep(-.04,.26,reflect(-V,n).y));
   return vec4(sky+beam*.21+warm*porch+.25*ice,.09+.49*grazing+.32*ice);
  }
  if(kind==4.){
   float level=local.y*5.35;
   float plank=fract(level),width=fwidth(level);
   float line=smoothstep(.0,.085+width,min(plank,1.-plank));
   float fibre=texture2D(grain,vec2((local.x+local.z)*.011,level*.078)).r;
   tint*=mix(1.,(.66+.39*line+.13*fibre)*(.9+.15*plank-.13*(1.-smoothstep(.13,.82,local.y))*grainy),1.-smoothstep(.15,.83,width));
  }else if(kind==5.){
   ao=mix(.92,ao,smoothstep(.04,.31,local.y));
   light+=vec3(.17,.225,.31)*(.64+.36*n.y);
  }else if(kind==8.){
   vec2 courses=vec2((local.x+local.z)*2.1,local.y*5.1);
   courses.x+=.5*mod(floor(courses.y),2.);
   vec2 seam=abs(fract(courses)-.5);
   tint*=.79+.31*grainy+.29*smoothstep(.425,.49,max(seam.x,seam.y));
  }
  if(kind==6.){
   vec3 d=vec3(min(abs(local.x-12.88),abs(local.x-17.14)),local.y-2.12,bay);
   float pool=1./(1.+dot(d,d)*.83);
   light=warm*(.42+1.78*pool+.27*n.y)*(.63+.55*amber)+vec3(.09,.105,.137);
  }
  return vec4(tint*light*(.88+.23*grainy)*ao,1.);
 }
`;
