const $=i=>document.getElementById(i),c=$('c'),g=c.getContext('2d'),OR='#f2cd6b';
let photo=null,logo=null,dl=null;

function box(x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function rond(x,y,r,col){g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
function texte(t,y,font,col,max=900){g.font=font;g.fillStyle=col;g.textAlign='center';g.fillText(t,540,y,max)}
function cover(img,x,y,w,h,z,fx,fy){const s=Math.max(w/img.width,h/img.height)*z,W=img.width*s,H=img.height*s;g.drawImage(img,x-(W-w)*fx,y-(H-h)*fy,W,H)}
function lignes(t,max){const out=[];let l='';for(const m of t.split(/\s+/)){const e=l?l+' '+m:m;if(g.measureText(e).width>max&&l){out.push(l);l=m}else l=e}out.push(l);return out}
function T(t,x,y,px,col,max,al='left',w=700){g.font=`${w} ${px}px system-ui,sans-serif`;g.fillStyle=col;g.textAlign=al;g.fillText(t,x,y,max)}
function carte(x,y,w,H,fond='#fff',ombre,r=38){if(ombre){box(x+16,y+16,w,H,r);g.fillStyle=ombre;g.fill();g.strokeStyle='#1e1e1e';g.lineWidth=4;g.stroke()}box(x,y,w,H,r);g.fillStyle=fond;g.fill();g.strokeStyle='#1e1e1e';g.lineWidth=4;g.stroke()}
function poly(pts,col,trait){g.beginPath();pts.forEach((q,i)=>g[i?'lineTo':'moveTo'](q[0],q[1]));g.closePath();if(trait){g.strokeStyle=col;g.lineWidth=8;g.stroke()}else{g.fillStyle=col;g.fill()}}

function dessine(){
  const col=$('couleur').value,R='#d8323c',J='#f6bd16';
  g.setTransform(1,0,0,1,0,0);g.scale(.675,.675);g.textBaseline='alphabetic';
  g.fillStyle='#f3f8ef';g.fillRect(0,0,1600,1600);
  g.globalAlpha=.16;for(let y=90;y<1650;y+=178)for(let x=265;x<1700;x+=178){poly([[x,y-70],[x+70,y],[x,y+70],[x-70,y]],col,1);rond(x,y,8,col)}g.globalAlpha=1;
  g.fillStyle='#1e1e1e';g.fillRect(0,0,160,1600);
  for(let y=80,i=0;y<1600;y+=160,i++){
    if(i%2){poly([[135,y-65],[30,y],[135,y+65]],J,1);poly([[85,y-30],[115,y],[85,y+30],[55,y]],col,1);rond(85,y,9,J)}
    else{poly([[25,y-65],[135,y],[25,y+65]],J,1);poly([[45,y-28],[90,y],[45,y+28]],R);rond(124,y+58,8,'#fff')}}
  [R,col,J,'#1e1e1e'].forEach((k,i)=>{g.fillStyle=k;g.fillRect(i*400,0,400,16)});

  carte(220,78,500,170);T('Joyeux Noël',470,172,76,'#1e1e1e',440,'center',800);T('✦  2026  ✦',470,222,28,col,400,'center');
  carte(748,78,185,170,'#fff',0,36);
  if(logo){const s=Math.min(155/logo.width,145/logo.height);g.drawImage(logo,840-logo.width*s/2,163-logo.height*s/2,logo.width*s,logo.height*s)}else T('LOGO',840,176,38,col,150,'center');
  carte(1250,78,280,170,col);T('NOËL',1482,135,28,'#fff',220,'right');T('2026',1482,210,72,'#fff',230,'right',800);
  for(const [x,l,r,k] of [[1010,125,34,R],[1100,215,24,J],[1180,100,28,col]]){g.fillStyle='#1e1e1e';g.fillRect(x-2,16,4,l);rond(x,16+l+r,r,k);rond(x-r/3,16+l+r*.65,r/5,'#fff')}

  carte(795,305,730,945,'#dce9d6',col,45);
  g.save();box(795,305,730,945,45);g.clip();
  if(photo)cover(photo,795,305,730,945,+$('zoom').value,+$('px').value,+$('py').value);else T('Votre photo ici',1185,800,44,col,500,'center');
  g.restore();box(795,305,730,945,45);g.strokeStyle='#1e1e1e';g.lineWidth=4;g.stroke();
  box(1220,335,270,66,33);g.fillStyle='#1e1e1e';g.fill();T('✦ CHORISTE',1355,378,28,'#fff',230,'center');

  carte(220,335,640,470,'#fff',col);
  carte(262,380,520,62,col,0,18);T('LA CHORALE VOUS SOUHAITE',522,422,30,'#fff',480,'center');
  let px=50,l;const t='“'+($('adage').value.trim()||'Joyeux Noël !')+'”';
  do{g.font=`700 ${px}px system-ui,sans-serif`;l=lignes(t,550);px-=2}while(l.length*(px+14)>210&&px>22);
  l.forEach((s,i)=>T(s,262,520+i*(px+14),px,'#1e1e1e',555));
  g.fillStyle='#ddd';g.fillRect(262,730,555,3);T('JOYEUX NOËL À TOUS',817,778,24,col,400,'right');
  [R,J,col].forEach((k,i)=>rond(280+i*45,768,15,k));

  carte(220,975,640,270);T($('nom').value||'Votre nom',262,1068,58,'#1e1e1e',560,'left',800);T($('role').value||'Choriste',262,1125,34,'#444',560,'left',500);
  g.fillStyle='#ddd';g.fillRect(262,1155,555,3);T('#JoyeuxNoël  #AllianceDeVie',817,1205,28,col,555,'right');

  carte(220,1310,1310,205);
  carte(262,1377,72,72,col,0,18);T('25',298,1427,36,'#fff',60,'center');
  T('DATE',355,1385,24,col,300);T('25 Décembre 2026',355,1425,36,'#1e1e1e',360);T('Fête de la Nativité',355,1462,26,'#555',360,'left',500);
  carte(755,1377,72,72,J,0,18);T('♫',791,1428,44,'#1e1e1e',60,'center');
  T('CHORALE',848,1385,24,col,300);T('Alliance de Vie',848,1425,36,'#1e1e1e',360);T('vous souhaite un joyeux Noël',848,1462,26,'#555',420,'left',500);
  T('Paix',1485,1400,34,'#1e1e1e',180,'right');T('Joie',1485,1440,34,R,180,'right');T('Amour',1485,1480,34,col,180,'right');
}

function charge(input,cb){input.onchange=()=>{const f=input.files[0];if(!f)return;const i=new Image();i.onload=()=>{cb(i);dessine()};i.onerror=()=>$('msg').textContent='Image illisible : essayez une photo JPG ou PNG.';i.src=URL.createObjectURL(f)}}
charge($('photo'),i=>photo=i);

// Le logo vient de la balise <img id="logo"> du HTML
const img=$('logo');
function prendreLogo(){if(img.naturalWidth&&location.protocol!=='file:'){logo=img;dessine()}}
img.complete?prendreLogo():img.addEventListener('load',prendreLogo);
img.addEventListener('error',()=>img.style.display='none');
if(img.complete&&!img.naturalWidth)img.style.display='none';
['nom','role','adage','couleur','zoom','px','py'].forEach(i=>$(i).addEventListener('input',dessine));

const blob=()=>new Promise(r=>c.toBlob(r,'image/png'));
const nomFichier='joyeux-noel-alliance-de-vie.png';
function apercu(){$('out').src=c.toDataURL('image/png');$('msg').textContent='Pour enregistrer, vous pouvez aussi rester appuyé sur l’affiche.'}
$('voir').onclick=()=>{const manque=!photo?'Ajoutez votre photo.':!$('nom').value.trim()?'Écrivez votre nom.':'';if(manque){$('msg').textContent=manque;return}dessine();apercu();document.body.classList.add('fini');scrollTo(0,0);fete()};
$('mod').onclick=()=>{document.body.classList.remove('fini');$('msg').textContent=''};

function fete(){
  if($('fete'))return;
  const f=document.createElement('div');f.id='fete';f.setAttribute('role','status');
  f.style.cssText='position:fixed;inset:0;z-index:9;overflow:hidden;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.65);cursor:pointer';
  f.innerHTML='<p style="position:relative;z-index:1;margin:24px;padding:24px;border:3px solid #f2cd6b;border-radius:20px;background:#8c1420;color:#fff;text-align:center;font:700 1.6rem Playfair Display,serif">La chorale Alliance de Vie<br>vous souhaite<br><span style="font:3.2rem Great Vibes,cursive;color:#f2cd6b">Joyeux Noël</span></p>';
  document.body.appendChild(f);
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches)for(let i=0;i<60;i++){
    const b=document.createElement('i'),t=14+Math.random()*26;
    b.style.cssText=`position:absolute;top:-50px;left:${Math.random()*100}%;width:${t}px;height:${t}px;border-radius:50%;background:radial-gradient(circle at 30% 30%,#fff,${['#d62f36','#f2cd6b','#2e9d58','#3a7bd5'][i%4]} 45%)`;
    f.appendChild(b);b.animate([{transform:'translateY(0)'},{transform:'translateY(110vh)'}],{duration:2000+Math.random()*2000,delay:Math.random()*1500,fill:'forwards',easing:'ease-in'});
  }
  const fin=()=>f.remove();f.onclick=fin;setTimeout(fin,6000);
}

$('save').onclick=async()=>{
  dessine();
  try{
    if(dl){await dl.save({filename:nomFichier,data:await blob()});$('msg').textContent='Affiche enregistrée.'}
    else {const a=document.createElement('a');a.href=$('out').src;a.download=nomFichier;a.click()}
  }catch(e){apercu()}
};

$('share').onclick=async()=>{
  const aide='Le partage direct n’est pas possible ici : enregistrez l’affiche, puis ajoutez-la à votre statut WhatsApp.';
  try{
    const f=new File([await blob()],nomFichier,{type:'image/png'});
    if(!(navigator.canShare&&navigator.canShare({files:[f]}))){$('msg').textContent=aide;return}
    await navigator.share({files:[f],text:'Joyeux Noël de la chorale Alliance de Vie !'});
  }catch(e){if(e.name!=='AbortError')$('msg').textContent=aide}
};
dessine();fete();
document.fonts&&Promise.all(['110px "Great Vibes"','700 46px "Playfair Display"','italic 500 34px "Playfair Display"'].map(f=>document.fonts.load(f))).then(dessine,dessine);
$('share').onclick = async () => {
  const image = await blob();

  if (!image) {
    $('msg').textContent = 'Impossible de préparer l’affiche.';
    return;
  }

  const fichier = new File(
    [image],
    'joyeux-noel-alliance-de-vie.png',
    { type: 'image/png' }
  );

  try {
    if (navigator.share && navigator.canShare({ files: [fichier] })) {
      await navigator.share({
        files: [fichier],
        title: 'Joyeux Noël',
        text: 'Joyeux Noël de la chorale Alliance de Vie !'
      });
    } else {
      const lien = URL.createObjectURL(image);
      const telechargement = document.createElement('a');

      telechargement.href = lien;
      telechargement.download = fichier.name;
      telechargement.click();

      URL.revokeObjectURL(lien);
      $('msg').textContent =
        'Affiche téléchargée. Ouvrez WhatsApp et ajoutez-la à votre statut.';
    }
  } catch (erreur) {
    if (erreur.name !== 'AbortError') {
      $('msg').textContent =
        'Le partage a échoué. Enregistrez l’affiche puis partagez-la manuellement.';
    }
  }
};
