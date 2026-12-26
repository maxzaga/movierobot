/* Ciak 3D dell'intro di MovieroboT.
   Tutto è funzione del tempo t (secondi dall'inizio dell'intro), così ogni fotogramma è ripetibile. */
(function(){
"use strict";

var T={in:4.0,set:4.8,snap:5.08,hit:5.22,go:6.05,end:6.9};
var BW=3.6,BH=2.5,FOV=28,DIST=12;
var R=null,S=null;

function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function clamp(x,a,b){return x<a?a:x>b?b:x}
function lerp(a,b,k){return a+(b-a)*k}
function prog(t,a,b){return clamp((t-a)/(b-a),0,1)}
function outC(k){return 1-Math.pow(1-k,3)}
function outBack(k){var c=1.15;k-=1;return 1+(c+1)*k*k*k+c*k*k}
function inOut(k){return k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2}
function cv(w,h){var c=document.createElement("canvas");c.width=w;c.height=h;return c}

/* ---------- texture disegnate al volo ---------- */
function paintFace(c){
  var g=c.getContext("2d"),W=c.width,H=c.height,r=rng(7),i;
  var bg=g.createRadialGradient(W*.4,H*.25,40,W*.5,H*.5,W*.75);
  bg.addColorStop(0,"#262833");bg.addColorStop(1,"#0e0f15");
  g.fillStyle=bg;g.fillRect(0,0,W,H);
  for(i=0;i<16000;i++){g.fillStyle="rgba(255,255,255,"+(r()*.05)+")";g.fillRect(r()*W,r()*H,2,2)}
  for(i=0;i<22;i++){var x=r()*W,y=r()*H,rad=50+r()*190,a=g.createRadialGradient(x,y,0,x,y,rad);
    a.addColorStop(0,"rgba(225,225,215,"+(.02+r()*.045)+")");a.addColorStop(1,"rgba(225,225,215,0)");g.fillStyle=a;g.fillRect(x-rad,y-rad,rad*2,rad*2)}
  g.lineWidth=1;
  for(i=0;i<80;i++){var sx=r()*W,sy=r()*H;g.strokeStyle="rgba(255,255,255,"+(r()*.09)+")";g.beginPath();g.moveTo(sx,sy);g.lineTo(sx+(r()-.5)*160,sy+(r()-.5)*40);g.stroke()}

  var k=cv(W,H),q=k.getContext("2d");
  var chalk="#f1eddf";
  q.strokeStyle=chalk;q.lineCap="round";q.lineJoin="round";
  function line(x1,y1,x2,y2,w){q.lineWidth=w||7;q.beginPath();for(var j=0;j<=16;j++){var px=x1+(x2-x1)*j/16+(r()-.5)*3,py=y1+(y2-y1)*j/16+(r()-.5)*3;j?q.lineTo(px,py):q.moveTo(px,py)}q.stroke()}
  line(30,30,W-30,30);line(W-30,30,W-30,H-30);line(W-30,H-30,30,H-30);line(30,H-30,30,30);
  line(30,392,W-30,392,5);line(30,576,W-30,576,5);
  line(486,392,486,576,5);line(954,392,954,576,5);line(720,576,720,H-30,5);

  function label(s,x,y){q.font='400 46px "Bebas Neue","Arial Narrow",Impact,sans-serif';q.fillStyle="rgba(241,237,223,.66)";q.textAlign="left";q.fillText(s,x,y)}
  function hand(s,x,y,size,col){q.font='400 '+size+'px "Permanent Marker","Marker Felt","Comic Sans MS",cursive';q.fillStyle=col||chalk;q.textAlign="center";q.fillText(s,x,y)}
  label("PRODUZIONE",64,92);
  /* titolo, con "BO" in rosso come nel marchio */
  var parts=[["MOVIERO",chalk],["BO","#ff5a58"],["T",chalk]],size=340,tw;
  do{size-=4;q.font='400 '+size+'px "Bebas Neue","Arial Narrow",Impact,sans-serif';tw=q.measureText("MOVIEROBOT").width}while(tw>W-130&&size>80);
  var cx=(W-tw)/2;q.textAlign="left";
  parts.forEach(function(p){q.fillStyle=p[1];q.fillText(p[0],cx,352);cx+=q.measureText(p[0]).width});
  label("ROLL",64,444);label("SCENA",516,444);label("CIAK",984,444);
  function one(x,y){q.strokeStyle=chalk;q.lineWidth=15;q.beginPath();q.moveTo(x-26,y-52);q.lineTo(x+7,y-80);q.lineTo(x-1,y);q.stroke()}
  hand("A",228,546,108);one(304,546);one(722,546);one(1184,546);
  label("REGIA",64,628);hand("Tu",356,698,100,"#8fe6ff");
  var d=new Date(),p2=function(n){return(n<10?"0":"")+n};
  label("DATA",754,628);hand(p2(d.getDate())+"."+p2(d.getMonth()+1)+"."+String(d.getFullYear()).slice(2),1090,698,84);
  /* grana del gesso */
  q.globalCompositeOperation="destination-out";
  for(i=0;i<52000;i++){q.fillStyle="rgba(0,0,0,"+(r()*.6)+")";q.fillRect(r()*W,r()*H,2.2,2.2)}
  g.shadowColor="rgba(241,237,223,.35)";g.shadowBlur=7;g.drawImage(k,0,0);g.shadowBlur=0;
}
function paintStripes(c,mirror,seed){
  var g=c.getContext("2d"),W=c.width,H=c.height,r=rng(seed),i;
  g.save();if(mirror){g.translate(W,0);g.scale(-1,1)}
  g.fillStyle="#f2eede";g.fillRect(0,0,W,H);
  g.fillStyle="#13141a";
  for(var x=-240;x<W+240;x+=240){g.beginPath();g.moveTo(x,H);g.lineTo(x+H*.75,0);g.lineTo(x+H*.75+120,0);g.lineTo(x+120,H);g.closePath();g.fill()}
  g.restore();
  for(i=0;i<3200;i++){g.fillStyle=r()<.5?"rgba(0,0,0,"+(r()*.22)+")":"rgba(255,250,235,"+(r()*.2)+")";g.fillRect(r()*W,r()*H,1+r()*3,1+r()*2)}
  for(i=0;i<150;i++){g.fillStyle="rgba(150,122,92,"+(.2+r()*.45)+")";g.fillRect(r()*W,r()<.5?r()*5:H-r()*5-2,3+r()*18,2+r()*3)}
  var s=g.createLinearGradient(0,0,0,H);s.addColorStop(0,"rgba(255,255,255,.14)");s.addColorStop(.45,"rgba(255,255,255,0)");s.addColorStop(1,"rgba(0,0,0,.22)");
  g.fillStyle=s;g.fillRect(0,0,W,H);
}
function paintNoise(c){var g=c.getContext("2d"),r=rng(3),d=g.createImageData(c.width,c.height),i;
  for(i=0;i<d.data.length;i+=4){var v=150+r()*75|0;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}g.putImageData(d,0,0)}
function paintDot(c){var g=c.getContext("2d"),a=g.createRadialGradient(32,32,0,32,32,32);
  a.addColorStop(0,"rgba(255,255,255,1)");a.addColorStop(.35,"rgba(255,255,255,.6)");a.addColorStop(1,"rgba(255,255,255,0)");g.fillStyle=a;g.fillRect(0,0,64,64)}

/* ---------- scena 3D (creata una sola volta) ---------- */
function build(){
  var THREE=window.THREE;
  var ren=new THREE.WebGLRenderer({alpha:true,antialias:true});
  ren.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
  ren.outputColorSpace=THREE.SRGBColorSpace;
  ren.toneMapping=THREE.ACESFilmicToneMapping;
  ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;
  var scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(FOV,1,.1,100);

  /* ambiente per i riflessi su metallo e vernice */
  var es=new THREE.Scene();es.background=new THREE.Color(0x0b0d18);
  function panel(col,k,w,h,x,y,z){var m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(col).multiplyScalar(k),side:THREE.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);es.add(m)}
  panel(0xfff1dc,3.5,6,3,-5,5,4);panel(0x5fd4ff,3,2,7,7,0,-2);panel(0xff5040,2,5,2,-3,-5,-3);panel(0xffffff,1.1,10,1,0,2,8);
  var pm=new THREE.PMREMGenerator(ren);scene.environment=pm.fromScene(es,.05).texture;pm.dispose();

  function tex(c,color){var t=new THREE.CanvasTexture(c);if(color)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(8,ren.capabilities.getMaxAnisotropy());return t}
  var cFace=cv(1440,760),cTop=cv(1440,120),cLow=cv(1440,120),cN=cv(256,256),cDot=cv(64,64);
  paintFace(cFace);paintStripes(cTop,false,11);paintStripes(cLow,true,23);paintNoise(cN);paintDot(cDot);
  var tFace=tex(cFace,true),tTop=tex(cTop,true),tLow=tex(cLow,true),tN=tex(cN),tDot=tex(cDot,true);

  var mFace=new THREE.MeshStandardMaterial({map:tFace,roughnessMap:tN,roughness:.85,metalness:.04,envMapIntensity:.3,emissive:0xffffff,emissiveMap:tFace,emissiveIntensity:.16});
  var mBody=new THREE.MeshStandardMaterial({color:0x14151c,roughness:.38,metalness:.35});
  function mStripe(t){return new THREE.MeshPhysicalMaterial({map:t,roughness:.42,clearcoat:.7,clearcoatRoughness:.22,envMapIntensity:.55})}
  var mTop=mStripe(tTop),mLow=mStripe(tLow);
  var mMetal=new THREE.MeshStandardMaterial({color:0xd5d9e4,metalness:1,roughness:.24,envMapIntensity:1.2});
  var mSlot=new THREE.MeshStandardMaterial({color:0x2a2c34,metalness:.8,roughness:.5});

  function rbox(w,h,d,rad,b){
    var s=new THREE.Shape(),x=-w/2,y=-h/2;
    s.moveTo(x+rad,y);s.lineTo(x+w-rad,y);s.quadraticCurveTo(x+w,y,x+w,y+rad);s.lineTo(x+w,y+h-rad);s.quadraticCurveTo(x+w,y+h,x+w-rad,y+h);
    s.lineTo(x+rad,y+h);s.quadraticCurveTo(x,y+h,x,y+h-rad);s.lineTo(x,y+rad);s.quadraticCurveTo(x,y,x+rad,y);
    var g=new THREE.ExtrudeGeometry(s,{depth:d-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:3,curveSegments:8});
    g.translate(0,0,-(d-2*b)/2);return g}
  function mesh(g,m,x,y,z,parent){var o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;if(parent)parent.add(o);return o}
  function stick(m,x,y,z,parent){var g=new THREE.Group();g.position.set(x,y,z);parent.add(g);
    mesh(rbox(BW,.3,.2,.035,.018),mBody,0,0,0,g);mesh(new THREE.PlaneGeometry(BW-.05,.262),m,0,0,.1015,g);return g}
  function screw(x,y,z,a,parent){var c=mesh(new THREE.CylinderGeometry(.04,.046,.035,24),mMetal,x,y,z,parent);c.rotation.x=Math.PI/2;
    var s=mesh(new THREE.BoxGeometry(.056,.011,.006),mSlot,x,y,z+.02,parent);s.rotation.z=a}

  var board=new THREE.Group();scene.add(board);
  mesh(rbox(BW,1.9,.16,.08,.028),mBody,0,-.3,0,board);
  var face=mesh(new THREE.PlaneGeometry(BW-.07,1.83),mFace,0,-.3,.0815,board);face.castShadow=false;
  stick(mLow,0,.8,.02,board);
  var hinge=new THREE.Group();hinge.position.set(-BW/2,.95,.02);board.add(hinge);
  var top=stick(mTop,BW/2,.15,0,hinge);
  mesh(rbox(.3,.34,.045,.06,.012),mMetal,-1.63,.77,.14,board);screw(-1.63,.69,.175,.5,board);screw(-1.63,.84,.175,-.7,board);
  mesh(rbox(.3,.22,.045,.06,.012),mMetal,.17,.14,.12,hinge);screw(.2,.14,.155,.2,hinge);
  var pin=mesh(new THREE.CylinderGeometry(.078,.078,.09,28),mMetal,-1.73,.955,.16,board);pin.rotation.x=Math.PI/2;

  /* scie dello scatto (motion blur) */
  var ghosts=[1,2,3,4,5,6,7].map(function(i){var h=new THREE.Group();h.position.copy(hinge.position);board.add(h);
    var m=new THREE.MeshBasicMaterial({map:tTop,transparent:true,opacity:.2-i*.024,depthWrite:false});
    var p=new THREE.Mesh(new THREE.PlaneGeometry(BW,.3),m);p.position.set(BW/2,.15,.1-i*.004);h.add(p);h.visible=false;return h});

  /* polvere di gesso allo scatto */
  function cloud(n,parent){var g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.BufferAttribute(new Float32Array(n*3),3));g.setAttribute("color",new THREE.BufferAttribute(new Float32Array(n*4),4));
    var m=new THREE.PointsMaterial({map:tDot,size:.1,vertexColors:true,transparent:true,depthWrite:false,toneMapped:false});
    var p=new THREE.Points(g,m);p.frustumCulled=false;parent.add(p);return p}
  function burstData(n,seed,speed){var r=rng(seed),a=[];for(var i=0;i<n;i++){var x=-1.65+r()*3.45,up=r()<.62;
      a.push({x:x,y:.95+(r()-.5)*.06,z:.12,vx:(r()-.5)*2.6+x*.55,vy:(up?1:-1)*(.3+r()*r()*3.4),vz:r()*2.4,life:.55+r()*1.25,w:.35+r()*.65,d:r()*.035})}return a}
  var dust=cloud(520,board),puff=cloud(70,board),dustD=burstData(520,5,1),puffD=burstData(70,9,1);
  var motes=cloud(130,scene),mr=rng(17),moteD=[];
  for(var i=0;i<130;i++)moteD.push({x:(mr()-.5)*4.2,y:mr()*7,z:(mr()-.5)*2.6,s:.03+mr()*.09,p:mr()*6.28,w:.25+mr()*.75});

  /* luci */
  scene.add(new THREE.HemisphereLight(0xbfd0ff,0x1c0e12,.55));
  var key=new THREE.DirectionalLight(0xffefdc,2.3);key.position.set(-2.6,3.6,5);key.castShadow=true;
  key.shadow.mapSize.set(1024,1024);var sc=key.shadow.camera;sc.left=-3.2;sc.right=3.2;sc.top=3.2;sc.bottom=-3.2;sc.near=1;sc.far=16;key.shadow.bias=-.0006;key.shadow.normalBias=.015;key.shadow.radius=5;scene.add(key);
  var rim=new THREE.DirectionalLight(0x52ccff,2.4);rim.position.set(5,1.5,-1.5);scene.add(rim);
  var red=new THREE.PointLight(0xff4034,9,14);red.position.set(-2.8,-1.8,1.4);scene.add(red);
  var sweep=new THREE.PointLight(0xfff6e8,0,7);scene.add(sweep);
  var back=new THREE.Mesh(new THREE.PlaneGeometry(16,16),new THREE.ShadowMaterial({opacity:.42}));back.receiveShadow=true;scene.add(back);

  var api={THREE:THREE,ren:ren,scene:scene,cam:cam,board:board,hinge:hinge,ghosts:ghosts,dust:dust,puff:puff,dustD:dustD,puffD:puffD,motes:motes,moteD:moteD,key:key,sweep:sweep,back:back,w:0,h:0};
  ren.domElement.className="cine-gl";
  ren.compile(scene,cam);[tFace,tTop,tLow,tN,tDot].forEach(function(t){ren.initTexture(t)});

  /* ridisegna le scritte quando arrivano i font veri */
  if(document.fonts&&document.fonts.load){Promise.all([document.fonts.load('400 100px "Bebas Neue"',"MOVIEROBOT"),document.fonts.load('400 100px "Permanent Marker"',"Tu A1")]).then(function(){paintFace(cFace);tFace.needsUpdate=true;if(S)frame(S.t)}).catch(function(){})}
  return api;
}

/* angolo dell'asta superiore */
function angle(t){
  if(t<T.set)return lerp(.12,.55,outC(prog(t,T.in+.25,T.set)));
  if(t<T.snap)return .55+.24*inOut(prog(t,T.set,T.snap));
  if(t<T.hit)return .79*(1-Math.pow(prog(t,T.snap,T.hit),2.6));
  var d=t-T.hit;return .085*Math.exp(-d*13)*Math.abs(Math.sin(d*33));
}

function burst(cloudObj,data,d,bright){
  var p=cloudObj.geometry.attributes.position,c=cloudObj.geometry.attributes.color;
  for(var i=0;i<data.length;i++){var q=data[i],a=d-q.d,al=0,x=q.x,y=q.y,z=q.z;
    if(a>0&&a<q.life){var k=3.1,m=(1-Math.exp(-k*a))/k;x+=q.vx*m;y+=q.vy*m-.34*a*a;z+=q.vz*m;al=Math.pow(1-a/q.life,1.5)*q.w*bright}
    p.setXYZ(i,x,y,z);c.setXYZW(i,1,.97,.9,al)}
  p.needsUpdate=true;c.needsUpdate=true;
}

/* ---------- un fotogramma ---------- */
function frame(t){
  if(!S||!R)return;S.t=t;
  var el=S.el,intro=S.intro,W=intro.clientWidth,H=intro.clientHeight;if(!W||!H)return;
  if(W!==R.w||H!==R.h||R.ren.domElement.parentNode!==intro){R.w=W;R.h=H;R.ren.setSize(W,H,false);R.cam.aspect=W/H;R.cam.updateProjectionMatrix()}
  var u=2*DIST*Math.tan(FOV*Math.PI/360)/H;
  function wx(px){return(px-W/2)*u}function wy(py){return-(py-H/2)*u}

  var ir=intro.getBoundingClientRect(),sr=S.slot.getBoundingClientRect();
  var fw=Math.min(280,W*.72,sr.height*BW/BH*.99),fs=fw*u/BW;
  var fx=wx(sr.left-ir.left+sr.width/2),fy=wy(sr.top-ir.top+sr.height/2);
  var hw=Math.min(W*.9,400),hs=hw*u/BW,hx=0,hy=wy(H*.55);

  var b=R.board,d=t-T.hit;
  b.visible=t>=T.in;
  var x=hx,y=hy,z=0,s=hs,rx=.05,ry=-.2,rz=-.02;
  if(t<T.set){var k=prog(t,T.in,T.set),e=outBack(k),o=outC(k);
    x=lerp(hx+1.3,hx,o);y=lerp(hy-4.6,hy,e);z=lerp(3.2,0,o);rx=lerp(-1.05,.05,e);ry=lerp(1.35,-.2,e);rz=lerp(.55,-.02,e)}
  else if(t<T.go){var h=prog(t,T.set,T.go);s=hs*(1+.045*outC(h));ry=-.2+.07*h}
  else if(t<T.end){var m=inOut(prog(t,T.go,T.end)),arc=Math.sin(Math.PI*m);
    x=lerp(hx,fx,m);y=lerp(hy,fy,m);s=lerp(hs*1.045,fs,m);z=arc*.7;ry=lerp(-.13,-.17,m)+arc*.42;rx=lerp(.05,.08,m);rz=lerp(-.02,-.015,m)-arc*.05}
  else{var a=t-T.end;x=fx;y=fy+Math.sin(a*1.4)*.014;s=fs;ry=-.17+Math.sin(a*.95)*.085;rx=.08+Math.sin(a*.7)*.022;rz=-.015}
  var kick=d>0?Math.exp(-d*9)*Math.sin(d*27):0;
  b.position.set(x,y-.11*kick,z);b.rotation.set(rx+.05*kick,ry,rz-.035*kick);b.scale.setScalar(s);
  R.back.position.set(0,0,z-.75);R.back.visible=b.visible;

  var an=angle(t);R.hinge.rotation.z=an;
  R.ghosts.forEach(function(g,i){var on=t>T.snap&&t<T.hit+.03,p=angle(t-.008*(i+1));g.visible=on&&p>an+.02;g.rotation.z=p});

  burst(R.dust,R.dustD,d,.95);burst(R.puff,R.puffD,d,.2);
  R.dust.material.size=4.2*2*DIST/H;R.puff.material.size=34*2*DIST/H;

  var mp=R.motes.geometry.attributes.position,mc=R.motes.geometry.attributes.color,on=prog(t,T.in,T.set);
  R.moteD.forEach(function(q,i){var yy=((q.y+t*q.s)%7)-3.5;mp.setXYZ(i,q.x+Math.sin(t*.5+q.p)*.14,yy,q.z);
    var al=on*q.w*(.28+.22*Math.sin(t*2.1+q.p*3));mc.setXYZW(i,1,.9,.75,al)});
  mp.needsUpdate=true;mc.needsUpdate=true;R.motes.material.size=3.4*2*DIST/H;

  /* riflesso di luce che attraversa il ciak quando si è posato */
  var sw=prog(t,T.end+.15,T.end+1.75);
  R.sweep.position.set(x+lerp(-2.6,2.6,sw),y+.5,1.15);R.sweep.intensity=Math.sin(Math.PI*sw)*9;

  /* contraccolpo della camera */
  var amp=d>0?Math.exp(-d*8.5):0,sx=Math.sin(d*71)*amp,sy=Math.cos(d*53)*amp;
  R.cam.position.set(sx*.055,sy*.075,DIST);
  R.ren.toneMappingExposure=1.02+(d>0?.32*Math.exp(-d*9):0);
  R.ren.render(R.scene,R.cam);

  /* ---- strati "da pellicola" sopra e sotto il ciak ---- */
  var focus=prog(t,T.in,T.set-.15)*(1-inOut(prog(t,T.go,T.end)));
  S.stage.style.filter=focus>.002?"blur("+(3.2*focus).toFixed(2)+"px) brightness("+(1-.28*focus).toFixed(3)+")":"";
  S.stage.style.translate=amp>.01?(-sx*7).toFixed(1)+"px "+(sy*9).toFixed(1)+"px":"";
  el.dim.style.opacity=(.62*focus).toFixed(3);
  el.beam.style.opacity=(t<T.in?0:prog(t,T.in,T.set)*(.45+.4*focus)).toFixed(3);
  var bar=(H*.062*focus).toFixed(1)+"px";el.top.style.height=bar;el.bot.style.height=bar;
  el.flash.style.opacity=(d>0?.48*Math.exp(-d*13):0).toFixed(3);
  var fo=d>0?Math.exp(-d*2.4)*prog(d,0,.04):0;
  el.flare.style.opacity=fo.toFixed(3);
  if(fo>.004){var v=new R.THREE.Vector3(.55,.95,.14);b.updateMatrixWorld();b.localToWorld(v);v.project(R.cam);
    el.flare.style.transform="translate("+((v.x+1)/2*W).toFixed(1)+"px,"+((1-v.y)/2*H).toFixed(1)+"px) scaleX("+(.25+outC(prog(d,0,.3))*.85+d*.08).toFixed(3)+")"}
  el.grain.style.opacity=(.05+.06*focus).toFixed(3);
}

function layer(cls){var e=document.createElement("i");e.className=cls;return e}

var api={
  mount:function(o){
    api.unmount();
    try{if(!window.THREE)return false;if(!R)R=build()}catch(e){console.warn("ciak 3D non disponibile",e);return false}
    var intro=o.intro,el={dim:layer("cine cine-dim"),beam:layer("cine cine-beam"),flare:layer("cine-flare"),flash:layer("cine cine-flash"),vig:layer("cine cine-vig"),grain:layer("cine-grain"),top:layer("cine-bar t"),bot:layer("cine-bar b")};
    el.flare.innerHTML="<b></b><b></b><b></b><b></b>";
    intro.appendChild(el.dim);intro.appendChild(el.beam);intro.appendChild(R.ren.domElement);
    [el.flare,el.flash,el.vig,el.grain,el.top,el.bot].forEach(function(e){intro.appendChild(e)});
    R.w=0;
    S={intro:intro,slot:o.slot,stage:o.stage,el:el,start:o.start,raf:0,t:0,held:false};
    var still=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
    if(still){S.held=true;frame(20);return true}
    var me=S;
    (function loop(){if(S!==me||me.held)return;var t=(performance.now()-me.start)/1000;frame(t);if(t<16)me.raf=requestAnimationFrame(loop)})();
    return true;
  },
  unmount:function(){
    if(!S)return;cancelAnimationFrame(S.raf);
    Object.keys(S.el).forEach(function(k){S.el[k].remove()});
    if(R&&R.ren.domElement.parentNode)R.ren.domElement.remove();
    S=null;
  },
  /* usata solo per controllare i singoli fotogrammi */
  seek:function(t){if(!S)return;S.held=true;cancelAnimationFrame(S.raf);frame(t)}
};
window.Ciak=api;
})();
