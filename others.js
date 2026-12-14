(()=>{
const $=s=>document.querySelector(s),bn=s=>String(s).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]),v=i=>$('#'+i).value;
let on=true,AC;try{on=localStorage.getItem('snd')!=='0'}catch(e){}
function snd(t){if(!on)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();({tap:[520],open:[400,600],close:[600,400],ok:[523,659,784]}[t]||[520]).forEach((hz,i)=>{const o=AC.createOscillator(),g=AC.createGain(),s=AC.currentTime+i*.09;o.frequency.value=hz;g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(.1,s+.02);g.gain.exponentialRampToValueAtTime(.0001,s+.14);o.connect(g);g.connect(AC.destination);o.start(s);o.stop(s+.16)})}catch(e){}}
const dim=(y,m)=>new Date(y,m+1,0).getDate();
function addM(d,mo,dy){const r=new Date(d.getFullYear(),d.getMonth()+mo,1);r.setDate(Math.min(d.getDate(),dim(r.getFullYear(),r.getMonth())));r.setDate(r.getDate()+dy);return r}
const fd=d=>bn(String(d.getDate()).padStart(2,'0')+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+d.getFullYear());
function age(b,n){let y=n.getFullYear()-b.getFullYear(),m=n.getMonth()-b.getMonth(),d=n.getDate()-b.getDate();if(d<0){m--;d+=new Date(n.getFullYear(),n.getMonth(),0).getDate()}if(m<0){y--;m+=12}return[y,m,d]}
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};
const jb=(c,q)=>new Promise(r=>c.toBlob(r,'image/jpeg',q));
async function pdf(cs,q=.92,sz){const en=new TextEncoder(),ps=[],of=[];let len=0;const put=b=>{const u=typeof b==='string'?en.encode(b):b;ps.push(u);len+=u.length};
 const ob=(n,t)=>{of[n]=len;put(n+' 0 obj\n'+t+'\nendobj\n')},n=cs.length,jp=[],dm=[];
 for(const c0 of cs){const c=typeof c0==='function'?c0():c0;jp.push(new Uint8Array(await(await jb(c,q)).arrayBuffer()));dm.push([c.width,c.height])}
 put('%PDF-1.4\n');ob(1,'<</Type/Catalog/Pages 2 0 R>>');ob(2,`<</Type/Pages/Kids[${cs.map((_,i)=>(3+i*3)+' 0 R').join(' ')}]/Count ${n}>>`);
 cs.forEach((_,i)=>{const p=3+i*3,[cw,ch]=dm[i],w=sz?sz[0]:595,h=sz?sz[1]:Math.round(595*ch/cw),t=`q ${w} 0 0 ${h} 0 0 cm /I Do Q`;
  ob(p,`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${w} ${h}]/Contents ${p+1} 0 R/Resources<</XObject<</I ${p+2} 0 R>>>>>>`);
  ob(p+1,`<</Length ${t.length}>>\nstream\n${t}\nendstream`);
  of[p+2]=len;put(`${p+2} 0 obj\n<</Type/XObject/Subtype/Image/Width ${cw}/Height ${ch}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${jp[i].length}>>\nstream\n`);put(jp[i]);put('\nendstream\nendobj\n')});
 const tot=3+n*3,xr=len;put(`xref\n0 ${tot}\n0000000000 65535 f \n`);for(let i=1;i<tot;i++)put(String(of[i]).padStart(10,'0')+' 00000 n \n');
 put(`trailer\n<</Size ${tot}/Root 1 0 R>>\nstartxref\n${xr}\n%%EOF`);return new Blob(ps,{type:'application/pdf'})}
if(typeof document==='undefined'){module.exports={addM,age,pdf,dim};return}
/* ছবি প্রসেসিং */
function proc(it,S){const im=it.img,o=it.rot%2,w=o?im.height:im.width,h=o?im.width:im.height,c=cv(w,h),x=c.getContext('2d');
 x.translate(w/2,h/2);x.rotate(it.rot*Math.PI/2);x.drawImage(im,-im.width/2,-im.height/2);
 const t=S.trim/100,sx=w*t,sy=h*t,cw=w-2*sx,ch=h-2*sy,d=cv(cw,ch),y=d.getContext('2d');
 y.fillStyle='#fff';y.fillRect(0,0,d.width,d.height);y.filter=`brightness(${S.br}%) contrast(${S.ct}%)${S.mode!=='color'?' grayscale(1)':''}`;y.drawImage(c,sx,sy,cw,ch,0,0,d.width,d.height);y.filter='none';
 if(S.mode==='bw'){const g=y.getImageData(0,0,d.width,d.height),p=g.data;for(let i=0;i<p.length;i+=4)p[i]=p[i+1]=p[i+2]=p[i]>128?255:0;y.putImageData(g,0,0)}return d}
function a4(cs,lay,mg,gap,sz){if(lay==='joined'){const w=Math.max(...cs.map(q=>q.width)),hs=cs.map(q=>q.height*w/q.width),c=cv(w,hs.reduce((a,b)=>a+b,0)+gap*(cs.length-1)),x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);let y=0;cs.forEach((q,i)=>{x.drawImage(q,0,y,w,hs[i]);y+=hs[i]+gap});return c}
 const W=1654,H=2339,c=cv(W,H),x=c.getContext('2d'),sd=lay==='side';x.fillStyle='#fff';x.fillRect(0,0,W,H);
 const cw=sd?(W-2*mg-gap)/2:W-2*mg,w0=cw*sz/100;let y=mg;cs.forEach((q,i)=>{const h=q.height*w0/q.width;x.drawImage(q,sd?mg+i*(cw+gap)+(cw-w0)/2:(W-w0)/2,sd?mg:y,w0,h);y+=h+gap});return c}
const PS={A4:[1654,2339],A5:[1169,1654],Letter:[1700,2200]};
function pagec(q,s,or,mg){if(s==='orig')return q;let[W,H]=PS[s];if(or==='l')[W,H]=[H,W];const c=cv(W,H),x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,W,H);const k=Math.min((W-2*mg)/q.width,(H-2*mg)/q.height),w=q.width*k,h=q.height*k;x.drawImage(q,(W-w)/2,(H-h)/2,w,h);return c}
function ld(f){return new Promise(r=>{const u=URL.createObjectURL(f),im=new Image();im.onload=()=>{const k=Math.min(1,2200/Math.max(im.width,im.height)),c=cv(im.width*k,im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);r({img:c,rot:0})};im.onerror=()=>r(null);im.src=u})}
function pick(cam,multi,cb){const i=document.createElement('input');i.type='file';i.accept='image/*';if(cam)i.capture='environment';i.multiple=!!multi;i.onchange=async()=>{const r=[];for(const f of i.files){const o=await ld(f);if(o)r.push(o)}if(r.length)cb(r)};i.click()}
function dl(b,n){const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);snd('ok')}
const flat=c=>{const d=cv(c.width,c.height),x=d.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,d.width,d.height);x.drawImage(c,0,0);return d};
const toast=t=>{let e=$('#ot2');if(!e){e=document.createElement('div');e.id='ot2';document.body.appendChild(e)}e.textContent=t;e.style.display='block';setTimeout(()=>e.style.display='none',2200)};
/* টুল */
const TT={doc:['Document Scan','pg'],nid:['NID Card','id'],idc:['ID Card','id'],pass:['Passport Photo','ps'],multi:['Multi-Page Scan','pg'],p2p:['Photo to PDF','pg'],sig:['Signature Scan','sg'],cust:['Custom Scan','pg']};
const ICON={doc:'📄',nid:'🪪',idc:'💳',pass:'🧑',multi:'📚',p2p:'🖼',sig:'✍️',cust:'⚙️'};
let L=[],F=[null,null],P=null,cur,vw='home',st=[],iv,txt='',tm;
const opt=(a,b)=>a.map((x,i)=>`<option value="${x}">${b[i]}</option>`).join('');
const CT=`<div class="cg"><label>ফিল্টার<select id="f_mode">${opt(['color','gray','bw'],['মূল রঙ','গ্রেস্কেল','সাদাকালো'])}</select></label><label>ব্রাইটনেস<input id="f_br" type="range" min="60" max="160" value="100"></label><label>কনট্রাস্ট<input id="f_ct" type="range" min="60" max="200" value="100"></label><label>ধার কাটুন (Crop)<input id="f_trim" type="range" min="0" max="25" value="0"></label></div>`;
const PK=`<div class="bt"><button data-p="1">📸 ক্যামেরা</button><button data-p="0">🖼 গ্যালারি</button></div>`;
function toolUI(t){const k=TT[t][1];let h='';
 if(k==='id')h=`<div class="sl">${['সামনের অংশ','পেছনের অংশ'].map((n,i)=>`<div class="s"><b>${n}</b><div class="th" id="t${i}">ছবি নেই</div><button data-c="${i},1">📸 ক্যামেরা</button><button data-c="${i},0">🖼 গ্যালারি</button></div>`).join('')}</div>${CT}<div class="cg"><label>লে-আউট<select id="lay">${opt(['stack','side','joined'],['A4 উপর-নিচে','A4 পাশাপাশি','দুই পাশ এক ছবিতে'])}</select></label><label>সাইজ %<input id="sz" type="range" min="20" max="100" value="46"></label><label>মার্জিন<input id="mg" type="range" min="0" max="250" value="120"></label><label>গ্যাপ<input id="gap" type="range" min="0" max="250" value="60"></label></div>`;
 if(k==='pg')h=`${PK}<div id="ls"></div>${CT}<div class="cg"><label>পেজ সাইজ<select id="ps">${opt(['A4','A5','Letter','orig'],['A4','A5','Letter','ছবির মূল সাইজ'])}</select></label><label>দিক<select id="or">${opt(['p','l'],['Portrait','Landscape'])}</select></label><label>মার্জিন<input id="mg" type="range" min="0" max="200" value="40"></label></div>`;
 if(k==='ps')h=`${PK}${CT}<div class="cg"><label>মাপ<select id="pz">${opt(['35x45','51x51'],['35×45 মিমি','2×2 ইঞ্চি'])}</select></label><label>কপি<input id="cp" type="number" min="1" max="40" value="8"></label></div><p class="mu">ব্যাকগ্রাউন্ড সাদা করা এই সংস্করণে নেই। সাদা দেয়ালের সামনে ছবি তুলুন।</p>`;
 if(k==='sg')h=`${PK}<div class="cg"><label>স্বচ্ছতা সীমা<input id="th" type="range" min="40" max="220" value="140"></label><label>কালি রঙ<input id="ink" type="color" value="#111111"></label></div><input id="f_mode" type="hidden" value="gray"><input id="f_br" type="hidden" value="100"><input id="f_ct" type="hidden" value="130"><input id="f_trim" type="hidden" value="0">`;
 return`${h}<div class="pv" id="pv"></div><div class="cg"><label>ফাইলের নাম<input id="fn" value="scan"></label><label>কোয়ালিটি<select id="q">${opt(['.95','.8'],['হাই','নরমাল'])}</select></label></div><div class="bt">${k==='sg'?'':'<button class="pb" data-o="pdf">PDF</button>'}<button class="pb" data-o="jpg">JPG</button><button class="pb" data-o="png">PNG</button><button class="pb" data-o="share">📤 শেয়ার</button>${k==='id'?'<button class="pb" data-o="sep">সামনে-পেছনে আলাদা</button>':''}</div>`}
function fin(raw){const S={mode:v('f_mode'),br:+v('f_br'),ct:+v('f_ct'),trim:+v('f_trim')},k=TT[cur][1];
 if(k==='id'){const cs=F.filter(Boolean).map(i=>proc(i,S));return!cs.length?[]:raw?cs:[a4(cs,v('lay'),+v('mg'),+v('gap'),+v('sz'))]}
 if(k==='pg')return L.map(i=>pagec(proc(i,S),v('ps'),v('or'),+v('mg')));
 if(!P)return[];const q=proc(P,S);
 if(k==='ps'){const[mw,mh]=v('pz')==='35x45'?[35,45]:[51,51],u=7.874,cw=Math.round(mw*u),ch=Math.round(mh*u),a=cw/ch,sw=q.width/q.height>a?q.height*a:q.width,sh=q.width/q.height>a?q.height:q.width/a,c=cv(1654,2339),x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);
  const g=20,m=60,cols=Math.max(1,Math.floor((1654-2*m+g)/(cw+g)));for(let i=0;i<+v('cp');i++){const px=m+(i%cols)*(cw+g),py=m+Math.floor(i/cols)*(ch+g);if(py+ch>2339-m)break;x.drawImage(q,(q.width-sw)/2,(q.height-sh)/2,sw,sh,px,py,cw,ch)}return[c]}
 const x=q.getContext('2d'),g=x.getImageData(0,0,q.width,q.height),p=g.data,th=+v('th'),h=v('ink'),r=parseInt(h.slice(1,3),16),gg=parseInt(h.slice(3,5),16),b=parseInt(h.slice(5,7),16);
 for(let i=0;i<p.length;i+=4){const l=p[i]*.3+p[i+1]*.59+p[i+2]*.11;p[i]=r;p[i+1]=gg;p[i+2]=b;p[i+3]=Math.max(0,Math.min(255,(th-l)*4))}x.putImageData(g,0,0);return[q]}
function upd(){clearTimeout(tm);tm=setTimeout(()=>{const pv=$('#pv');if(!pv)return;pv.innerHTML='';const cs=fin();if(!cs.length){pv.textContent='প্রিভিউ এখানে দেখাবে। আগে ছবি দিন।';return}cs.forEach(c=>{const d=cv(c.width,c.height);d.getContext('2d').drawImage(c,0,0);pv.appendChild(d)})},120)}
function lst(){const e=$('#ls');if(e)e.innerHTML=L.map((_,i)=>`<div class="li2">পেজ ${bn(i+1)}<span><button data-l="up,${i}">↑</button><button data-l="dn,${i}">↓</button><button data-l="rot,${i}">↻</button><button data-l="del,${i}">✕</button></span></div>`).join('')}
async function out(kind){const k=TT[cur][1],q=+v('q'),n=(v('fn')||'scan').trim();let cs=fin(kind==='sep');if(!cs.length)return toast('আগে ছবি দিন');
 if(kind==='sep'||kind==='jpg'||kind==='png'){const png=kind==='png';cs.forEach(async(c,i)=>dl(await new Promise(r=>(png?c:flat(c)).toBlob(r,png?'image/png':'image/jpeg',q)),n+(cs.length>1?'-'+(i+1):'')+(png?'.png':'.jpg')));return}
 const b=await pdf(cs.map(flat),q);if(kind==='pdf')return dl(b,n+'.pdf');
 const f=new File([b],n+'.pdf',{type:'application/pdf'});if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f]}).catch(()=>{});else{dl(b,n+'.pdf');toast('শেয়ার সমর্থিত নয়, ফাইল ডাউনলোড হয়েছে')}}
/* রিকভারি */
const RK='rec1',es=x=>String(x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),nfm=new Intl.NumberFormat('bn-BD'),fm=n=>nfm.format(Math.round(n));
let R=null,rq='',rt='all',rdel=false;try{R=JSON.parse(localStorage.getItem(RK))}catch(e){}
const rsave=()=>{try{localStorage.setItem(RK,JSON.stringify(R))}catch(e){toast('সেভ করা যায়নি, জায়গা কম')}};
const pend=l=>!l.cut&&!l.fd;
function dtf(v){if(v==null||v==='')return'';const f=d=>String(d.getUTCDate()).padStart(2,'0')+'-'+String(d.getUTCMonth()+1).padStart(2,'0')+'-'+d.getUTCFullYear();
 if(typeof v==='number'&&v>20000)return f(new Date(Date.UTC(1899,11,30)+Math.round(v)*864e5));
 if(v instanceof Date)return f(new Date(Date.UTC(v.getFullYear(),v.getMonth(),v.getDate())));
 const t=String(v).trim(),m=t.match(/^(\d{4})-(\d{2})-(\d{2})/);return m?m[3]+'-'+m[2]+'-'+m[1]:t}
function phn(v){let p=String(v==null?'':v).replace(/\D/g,'');if(p.startsWith('880'))p='0'+p.slice(3);if(p.length===10&&p[0]==='1')p='0'+p;return/^01\d{9}$/.test(p)?p:''}
function parseRec(rows){const m={},l=[],head=String(rows[0]&&rows[0][0]||'');let ct='',of='',exp=false,x=head.match(/Date:\s*(\d{1,2}\/\d{1,2}\/\d{4})\s*to\s*(\d{1,2}\/\d{1,2}\/\d{4})/i);
 if(x){m.from=x[1];m.to=x[2]}x=head.match(/Branch:\s*(.+?)\s{2,}/);if(x)m.br=x[1].trim();m.org=(head.split('\n')[0]||'').trim();
 rows.forEach(r=>{const b=r[1];
  if(typeof b==='number'&&typeof r[2]==='string'){const t=String(r[7]||'').trim(),od=Number(r[19])||0;l.push({a:r[2],n:String(r[3]||'').trim(),c:ct,o:of,t,k:(t[0]||'?').toUpperCase(),dp:Number(r[6])||0,rc:Number(r[10])||0,pd:Number(r[16])||0,od,ph:phn(r[4]),dd:dtf(r[5]),fd:od<=0,cut:false});return}
  if(typeof b!=='string')return;
  if(/Total/i.test(b)){if(/^\s*\d+\s*-/.test(b))exp=true;return}
  if(/^\s*\d+\s*-/.test(b)){const nm=b.replace(/^\s*\d+\s*-\s*/,'').trim();if(exp){of=nm;ct='';exp=false}else ct=nm;return}
  if(r[2]==null&&r[3]==null&&b.trim())exp=true});
 return{m,l}}
function rst(){const L=R.l,P=L.filter(pend),c=k=>P.filter(l=>l.k===k).length,t=k=>L.filter(l=>l.k===k).length;return{tot:L.length,pend:P.length,mP:c('M'),wP:c('W'),mT:t('M'),wT:t('W'),oP:P.length-c('M')-c('W'),amt:P.reduce((s,l)=>s+l.od,0),done:L.length-P.length,cut:L.filter(l=>l.cut).length}}
const KC=(g,i,t,v,s)=>`<div class="k" style="background:linear-gradient(135deg,${g})"><div class="ki">${i}</div><small>${t}</small><b>${v}</b><em>${s}</em></div>`;
function recUI(){if(!R)return`<div class="rk0"><div class="rki">📥</div><b>কিস্তির Excel ফাইল দিন</b><p class="mu">Loan Recoverable and Recovery Register ফাইল (মাসিক M/12, M/18 বা সাপ্তাহিক W/46)। ফাইল শুধু আপনার ফোনে থাকে। নিজে না মুছলে মুছবে না।</p><button class="pb" data-rf="1">📁 ফাইল বেছে নিন</button></div>`;
 return`<div id="rsum"></div><div class="bt"><button class="rd" data-rd="1">🗑 ফাইল মুছুন</button><button data-rs="1">📤 সারাংশ শেয়ার</button></div><input id="rq" class="rqi" placeholder="🔍 নাম, অ্যাকাউন্ট বা কেন্দ্র খুঁজুন" value="${es(rq)}"><div id="rtb" class="rtb"></div><div id="rl"></div>`}
const IT=(t,v)=>`<div><small>${t}</small><b>${v}</b></div>`;
function rowH(l,i){const ph=l.ph?`<a class="phl" href="tel:${l.ph}">📱 ${bn(l.ph)}</a>`:'',bt=l.fd?'<span class="ch M">✅ শোধ</span>':`${l.ph?`<a class="call" href="tel:${l.ph}">📞 কল</a>`:''}<button data-rc="${i}">${l.cut?'↩ ফেরান':'✂️ কাটুন'}</button>`;
 return`<div class="rr ${l.k}${l.cut?' cut':''}"><div class="r1"><div class="av2 c${(l.n.codePointAt(0)||0)%6}">${es(l.n.charAt(0).toUpperCase())}</div><div class="hn"><b>${es(l.n)}</b><div class="hs"><span class="ctn">🏘 ${es(l.c||'—')}</span><span class="ch ${l.k}">${es(l.t)}</span></div></div><div class="ra"><i>বাকি</i>${fm(l.od)}</div></div>
<div class="ig3">${IT('📅 বিতরণ',l.dd?bn(l.dd):'—')}${IT('💰 ঋণ',fm(l.dp))}${IT('🧾 আদায়যোগ্য',fm(l.rc))}${IT('✅ আংশিক',l.pd>0?fm(l.pd):'—')}</div>
<div class="rf"><div class="fi"><span>🔖 ${es(l.a)}</span>${ph}</div><div class="bs">${bt}</div></div></div>`}
function recRender(){if(!R||!$('#rsum'))return;const s=rst(),m=R.m,pc=s.tot?Math.round(s.done*100/s.tot):0;
 $('#rsum').innerHTML=`<div class="rkh"><b>আপনার ${bn(m.from||'?')} থেকে ${bn(m.to||'?')} পর্যন্ত রিকভারি</b><span>${m.org?'🏢 '+es(m.org)+'<br>':''}${m.br?'শাখা: '+es(m.br)+' · ':''}ফাইল: ${es(m.name||'')}</span><div class="rkb"><i style="width:${pc}%"></i></div><small>${bn(pc)}% কিস্তি কাটা বা শোধ হয়েছে</small></div><div class="kp">${KC('#1d4ed8,#0ea5e9','📆','মাসিক কিস্তি বাকি',bn(s.mP)+'টি','মোট '+bn(s.mT)+'টির মধ্যে')}${KC('#7c3aed,#c026d3','🗓','সাপ্তাহিক কিস্তি বাকি',bn(s.wP)+'টি','মোট '+bn(s.wT)+'টির মধ্যে')}${KC('#be123c,#f43f5e','💸','বাকি টাকা',fm(s.amt),'টাকা')}${KC('#047857,#10b981','✂️','কাটা/শোধ',bn(s.done)+'টি','কাটা '+bn(s.cut)+'টি')}${s.oP?KC('#475569,#94a3b8','📋','অন্য ধরন',bn(s.oP)+'টি','বাকি'):''}</div>`;
 const tb=[['all','সব বাকি'],['M','মাসিক'],['W','সাপ্তাহিক'],['cut','কাটা/শোধ']];
 $('#rtb').innerHTML=tb.map(t=>`<button data-rt="${t[0]}" class="${rt===t[0]?'on':''}">${t[1]}</button>`).join('');
 const q=rq.trim().toLowerCase(),ok=l=>rt==='cut'?!pend(l):pend(l)&&(rt==='all'||l.k===rt),G={},ks=[];
 R.l.forEach((l,i)=>{if(!ok(l)||q&&!(l.n+' '+l.a+' '+l.c+' '+(l.ph||'')+' '+(l.dd||'')).toLowerCase().includes(q))return;const k=l.o+'|'+l.c;if(!G[k]){G[k]=[];ks.push(k)}G[k].push([l,i])});
 const old=R.l.length&&R.l.every(l=>l.dd===undefined),multi=new Set(R.l.map(l=>l.o)).size>1;
 $('#rl').innerHTML=(old?'<div class="note2">📞 বিতরণের তারিখ, মোবাইল নম্বর ও কল বাটন দেখাতে ফাইলটা মুছে আবার আপলোড করুন (কাটা তালিকা ফিরে আসবে)।</div>':'')+ks.map(k=>{const a=G[k],f=a[0][0],mc=a.filter(x=>x[0].k==='M').length,wc=a.filter(x=>x[0].k==='W').length;
  return`<div class="rg"><b>🏘 ${es(f.c||'কেন্দ্র নেই')}${multi?' <small>('+es(f.o)+')</small>':''}</b><span>${bn(a.length)}টি · ম ${bn(mc)} · সা ${bn(wc)} · <b class="gs">বাকি ${fm(a.reduce((q,x)=>q+x[0].od,0))}</b></span></div>`+a.map(([l,i])=>rowH(l,i)).join('')}).join('')||'<p class="mu" style="text-align:center">কিছু পাওয়া যায়নি</p>'}
function recPick(){const i=document.createElement('input');i.type='file';i.accept='.xlsx,.xls';i.onchange=async()=>{const f=i.files[0];if(!f)return;try{if(!window.XLSX)throw new Error('Excel লাইব্রেরি লোড হয়নি। একবার ইন্টারনেট চালু করে অ্যাপ খুলুন');
 const wb=XLSX.read(new Uint8Array(await f.arrayBuffer()),{type:'array'}),p=parseRec(XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{header:1,defval:null}));
 if(!p.l.length)throw new Error('এই ফাইলে কোনো ঋণ পাওয়া যায়নি। রিকভারি রেজিস্টার ফাইল দিন');p.m.name=f.name;let rc=0;try{const bk=JSON.parse(localStorage.getItem('rec1b')||'null');if(bk&&bk.k===(p.m.from||'')+'|'+(p.m.to||'')){const st=new Set(bk.a);p.l.forEach(l=>{if(st.has(l.a)&&!l.fd){l.cut=true;rc++}})}localStorage.removeItem('rec1b')}catch(x){}R={m:p.m,l:p.l};rsave();draw();snd('ok');if(rc)toast('আগের '+bn(rc)+'টি কাটা ফিরে এসেছে')}catch(e){toast(e.message)}};i.click()}
/* প্রস্তাব: ঋণ ও সঞ্চয় ফেরত */
let PR=[],pq2='',pt='all',pedit=null,pty='L',pdel='';try{PR=JSON.parse(localStorage.getItem('prop1'))||[]}catch(e){}
const psave=()=>{try{localStorage.setItem('prop1',JSON.stringify(PR))}catch(e){toast('সেভ করা যায়নি, জায়গা কম')}};
const isoT=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const bd=i=>bn(i.split('-').reverse().join('-')),pdone=p=>p.v&&p.x;
function propUI(){pedit=null;pq2='';pty='L';
 const nm=[...new Set([...(R?R.l.map(l=>l.n):[]),...PR.map(p=>p.n)])].filter(Boolean),sm=[...new Set([...(R?R.l.map(l=>l.c):[]),...PR.map(p=>p.s)])].filter(Boolean);
 return`<div id="psum"></div><div class="cd" id="pform"><b id="pft">➕ নতুন প্রস্তাব</b><div class="tgl"><button data-pty="L" class="on">💳 ঋণ প্রস্তাব</button><button data-pty="S">💰 সঞ্চয় ফেরত</button></div>
 <label>তারিখ<input type="date" id="pr_d" value="${isoT()}"></label><label>গ্রাহকের নাম<input id="pr_n" list="pnl" placeholder="নাম লিখুন"></label><label>সমিতির নাম<input id="pr_s" list="psl" placeholder="সমিতি / কেন্দ্র"></label>
 <label>চাহিদা (টাকা)<input id="pr_a" type="number" inputmode="decimal" placeholder="যেমন ৫০০০০"></label><label>নোট (ঐচ্ছিক)<input id="pr_t" placeholder="কারণ বা মন্তব্য"></label>
 <div class="bt"><button class="pb" data-pa="1" id="pr_b">সংরক্ষণ</button><button data-pcx="1" id="pr_c" style="display:none">বাতিল</button></div>
 <datalist id="pnl">${nm.map(x=>`<option value="${es(x)}">`).join('')}</datalist><datalist id="psl">${sm.map(x=>`<option value="${es(x)}">`).join('')}</datalist></div>
 <div class="bt"><button data-pps="1">📤 অপেক্ষমাণ তালিকা শেয়ার</button></div><input id="pr_q" class="rqi" placeholder="🔍 নাম বা সমিতি খুঁজুন"><div id="ptb" class="rtb"></div><div id="pl"></div>`}
function propRender(){if(!$('#psum'))return;const L=PR.filter(p=>p.t==='L'),S=PR.filter(p=>p.t==='S'),sm=a=>a.reduce((x,p)=>x+p.a,0);
 $('#psum').innerHTML=`<div class="kp">${KC('#7c3aed,#c026d3','📝','মোট প্রস্তাব',bn(PR.length)+'টি','ঋণ '+bn(L.length)+' · ফেরত '+bn(S.length))}${KC('#1d4ed8,#0ea5e9','💳','ঋণের চাহিদা',fm(sm(L)),'বিতরণ বাকি '+bn(L.filter(p=>!p.x).length)+'টি')}${KC('#047857,#10b981','💰','সঞ্চয় ফেরত',fm(sm(S)),'ফেরত বাকি '+bn(S.filter(p=>!p.x).length)+'টি')}${KC('#be123c,#f43f5e','👣','ভিজিট বাকি',bn(PR.filter(p=>!p.v).length)+'টি','সম্পন্ন '+bn(PR.filter(pdone).length)+'টি')}</div>`;
 $('#ptb').innerHTML=[['all','সব'],['L','ঋণ'],['S','সঞ্চয় ফেরত'],['w','অপেক্ষমাণ'],['d','সম্পন্ন']].map(t=>`<button data-pt="${t[0]}" class="${pt===t[0]?'on':''}">${t[1]}</button>`).join('');
 const q=pq2.trim().toLowerCase(),ok=p=>(pt==='all'||(pt==='L'||pt==='S'?p.t===pt:pt==='w'?!pdone(p):pdone(p)))&&(!q||(p.n+' '+p.s).toLowerCase().includes(q)),G={};
 PR.filter(ok).sort((a,b)=>b.d.localeCompare(a.d)||b.id.localeCompare(a.id)).forEach(p=>(G[p.d]=G[p.d]||[]).push(p));
 $('#pl').innerHTML=Object.keys(G).map(d=>`<div class="rg"><b>📅 ${bd(d)}</b><span>${bn(G[d].length)}টি · <b class="gs">${fm(G[d].reduce((x,p)=>x+p.a,0))} টাকা</b></span></div>`+G[d].map(p=>`<div class="pr ${p.t}${pdone(p)?' ok':''}"><div class="pr1"><div class="pn"><b>${es(p.n)}</b><div class="hs"><span class="ctn">🏘 ${es(p.s||'—')}</span><span class="ch ${p.t==='L'?'M':'G'}">${p.t==='L'?'ঋণ প্রস্তাব':'সঞ্চয় ফেরত'}</span></div></div><div class="pa">${fm(p.a)}</div></div>${p.note?`<div class="pnote">📝 ${es(p.note)}</div>`:''}
<div class="pr2"><label class="ck"><input type="checkbox" data-pk="${p.id}|v" ${p.v?'checked':''}> 👣 ভিজিট</label><label class="ck"><input type="checkbox" data-pk="${p.id}|x" ${p.x?'checked':''}> ${p.t==='L'?'💳 বিতরণ':'💰 ফেরত'}</label><span class="pb2"><button data-pe="${p.id}">✏️</button><button class="pd" data-pdel="${p.id}">🗑</button></span></div></div>`).join('')).join('')||'<p class="mu" style="text-align:center">কোনো প্রস্তাব নেই। ওপরে যোগ করুন।</p>'}
function propSave(){const n=$('#pr_n').value.trim(),a=parseFloat($('#pr_a').value),d=$('#pr_d').value;if(!d)return toast('তারিখ দিন');if(!n)return toast('গ্রাহকের নাম দিন');if(!(a>0))return toast('চাহিদার টাকা লিখুন');
 const o={d,n,s:$('#pr_s').value.trim(),t:pty,a,note:$('#pr_t').value.trim()};
 if(pedit){const p=PR.find(x=>x.id===pedit);if(p)Object.assign(p,o)}else PR.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,5),v:false,x:false,...o});
 const e=!!pedit;psave();propReset();propRender();snd('ok');toast(e?'আপডেট হয়েছে':'প্রস্তাব যোগ হয়েছে')}
function propReset(){pedit=null;['pr_n','pr_s','pr_a','pr_t'].forEach(i=>$('#'+i).value='');$('#pr_b').textContent='সংরক্ষণ';$('#pr_c').style.display='none';$('#pft').textContent='➕ নতুন প্রস্তাব'}
function propEdit(id){const p=PR.find(x=>x.id===id);if(!p)return;pedit=id;pty=p.t;document.querySelectorAll('.tgl button').forEach(b=>b.classList.toggle('on',b.dataset.pty===pty));
 $('#pr_d').value=p.d;$('#pr_n').value=p.n;$('#pr_s').value=p.s;$('#pr_a').value=p.a;$('#pr_t').value=p.note||'';$('#pr_b').textContent='আপডেট করুন';$('#pr_c').style.display='';$('#pft').textContent='✏️ প্রস্তাব সম্পাদনা';$('#pform').scrollIntoView({behavior:'smooth',block:'start'})}
/* দৈনিক আদায় শীট */
const MB=['জানুয়ারি','ফেব্রুয়ারি','মার্চ','এপ্রিল','মে','জুন','জুলাই','আগস্ট','সেপ্টেম্বর','অক্টোবর','নভেম্বর','ডিসেম্বর'],DB={Sun:'রবিবার',Mon:'সোমবার',Tue:'মঙ্গলবার',Wed:'বুধবার',Thu:'বৃহস্পতিবার',Fri:'শুক্রবার',Sat:'শনিবার'},DO=Object.keys(DB);
let SH={w:null,o:null,cfg:{names:{},off:{},logo:'',month:'',swap:false}},shLogo=null,shTm;
try{const q=JSON.parse(localStorage.getItem('sheet1'));if(q)SH=Object.assign(SH,q);SH.cfg=Object.assign({names:{},off:{},logo:'',month:'',swap:false},SH.cfg)}catch(e){}
const shSave=()=>{try{localStorage.setItem('sheet1',JSON.stringify(SH))}catch(e){toast('সেভ করা যায়নি, জায়গা কম')}};
function shLoadLogo(){shLogo=null;if(SH.cfg.logo){const i=new Image();i.onload=()=>{shLogo=i;shPv()};i.src=SH.cfg.logo}}
function shW(rows){const m={},off=[];let cur=null,day=null;
 rows.slice(0,12).forEach(r=>r.forEach(c=>{if(typeof c!=='string')return;let x=c.match(/(\d{1,2}\/\d{1,2}\/\d{4})\s*To\s*(\d{1,2}\/\d{1,2}\/\d{4})/i);if(x){m.from=x[1];m.to=x[2]}x=c.match(/Branch:\s*(.+)/i);if(x)m.br=x[1].trim()}));
 rows.forEach(r=>{if(typeof r[1]==='string'&&/^Credit Officer:/i.test(r[1])){const n=r[1].replace(/^Credit Officer:\s*/i,'');cur={code:(n.match(/\((\d+)\)/)||[])[1]||n,en:n.replace(/\s*\(\d+\)/,'').trim(),rows:[],days:{}};off.push(cur);day=null;return}
  if(r[0]==='Total'||r[0]==='Grand Total')return;
  if(cur&&typeof r[1]==='number'&&typeof r[2]==='number'){if(typeof r[0]==='string'&&r[0])day=r[0];cur.rows.push(r);(cur.days[day]=cur.days[day]||[]).push(String(r[1]))}});
 if(!off.some(o=>o.rows.length))throw new Error('সাপ্তাহিক রিপোর্টের ফরম্যাট পাওয়া যায়নি। সঠিক ফাইল দিন');
 return{m,off:off.map(o=>{const t=i=>o.rows.reduce((a,r)=>a+(Number(r[i])||0),0);return{code:o.code,en:o.en,n:o.rows.length,days:o.days,mem:t(6),bor:t(41),sav:t(11)+t(17)+t(20),loan:t(40),od:t(49),rg:t(45),ex:t(47),ot:t(50)}})}}
function shO(wb){const nm=wb.SheetNames.find(n=>/fcowise/i.test(n));if(!nm)throw new Error('এই ফাইলে FCOWise শিট নেই। OTR রিপোর্ট ফাইল দিন');
 const rows=XLSX.utils.sheet_to_json(wb.Sheets[nm],{header:1,defval:null}),m={},o={};let cur=null;
 rows.slice(0,6).forEach(r=>r.forEach(c=>{if(typeof c==='string'){const x=c.match(/Duration:\s*(\d{1,2}\/\d{1,2}\/\d{4})\s*To\s*(\d{1,2}\/\d{1,2}\/\d{4})/i);if(x){m.from=x[1];m.to=x[2]}}}));
 rows.forEach(r=>{if(typeof r[2]==='string'&&/Total/i.test(r[2])){cur=null;return}
  if(typeof r[3]==='string'){const x=r[3].match(/^\s*(\d+)\s*-/);if(x)cur=x[1]}
  if(cur&&typeof r[5]==='number'&&r[4]!=='M'&&r[4]!=='W'){o[cur]={otr:r[9],odr:r[17]};cur=null}});
 if(!Object.keys(o).length)throw new Error('OTR ফাইলে কর্মীর তথ্য পাওয়া যায়নি');return{m,o}}
function shMonth(){if(SH.cfg.month)return SH.cfg.month;const d=(SH.o&&SH.o.m.to)||(SH.w&&SH.w.m.to);if(!d)return'';const[,mm,yy]=d.split('/');return MB[+mm-1]+'--'+bn(yy)}
function shPages(sel){const o=[];(SH.w?SH.w.off:[]).forEach(f=>{if(sel&&sel!=='all'&&f.code!==sel)return;DO.forEach(d=>{if(f.days[d]&&f.days[d].length)o.push({f,d})})});return o}
const fl2=v=>bn((Math.floor(v*100+1e-9)/100).toFixed(2)),nb=v=>bn(String(Math.round(v))),sbn=v=>String(v);
function shDraw(f,d){const c=cv(2520,1530),x=c.getContext('2d'),F='"Noto Sans Bengali","Kalpurush",sans-serif',cf=SH.cfg,of=cf.off[f.code]||{};x.scale(1.8,1.8);
 x.fillStyle='#fff';x.fillRect(0,0,1400,850);x.fillStyle='#111';x.fillRect(10,10,1380,830);x.fillStyle='#fff';x.fillRect(40,40,1320,770);
 const dm=(a,b)=>{x.beginPath();x.moveTo(a,b-6);x.lineTo(a+6,b);x.lineTo(a,b+6);x.lineTo(a-6,b);x.closePath();x.fill()};
 for(let t=26;t<1380;t+=17){dm(t,25);dm(t,825)}for(let t=26;t<840;t+=17){dm(25,t);dm(1375,t)}
 x.strokeStyle='#111';x.lineWidth=2;x.strokeRect(48,48,1304,754);x.fillStyle='#111';x.textAlign='left';
 if(shLogo){const k=Math.min(230/shLogo.width,90/shLogo.height);x.drawImage(shLogo,70,64,shLogo.width*k,shLogo.height*k)}else{x.font=`600 17px ${F}`;x.fillText('উদ্যোক্তা উন্নয়নে',70,84);x.font=`800 34px ${F}`;x.fillText('উদ্দীপন',70,120)}
 x.fillStyle='#f4f4f4';x.beginPath();x.roundRect(530,62,340,56,12);x.fill();x.lineWidth=3;x.stroke();x.fillStyle='#111';x.textAlign='center';x.font=`800 34px ${F}`;x.fillText('দৈনিক আদায় শীট',700,101);
 x.strokeStyle='#111';x.lineWidth=2;x.strokeRect(1010,62,330,38);x.strokeRect(1010,100,330,38);x.textAlign='left';x.font=`700 20px ${F}`;x.fillText('মোবাইল নং : '+(of.mob?bn(of.mob):''),1020,89);x.fillText('মাসের নাম: '+shMonth(),1020,127);
 x.textAlign='center';x.font=`800 48px ${F}`;x.fillText(DB[d]||'',700,205);
 const nm=f.days[d].map(k=>cf.names[k]||'কেন্দ্র '+bn(k)),it=nm.map((t,i)=>`(${bn(i+1)}) ${t}`);if(nm.length<5)it.push(`(${bn(nm.length+1)}) ----------------`);
 x.font=`700 28px ${F}`;const L=[];let cur='সংগঠনের নামঃ';it.forEach(t=>{if(x.measureText(cur+'  '+t).width>1180&&cur){L.push(cur);cur=t}else cur+='  '+t});L.push(cur);
 L.forEach((t,i)=>x.fillText(t,700,262+i*40));
 const ny=440,nmB=of.bn||f.en;let fs=Math.max(60,Math.min(160,Math.floor((ny-(262+L.length*40)-20)/0.8)));x.font=`800 ${fs}px ${F}`;while(x.measureText(nmB).width>1150&&fs>60){fs-=6;x.font=`800 ${fs}px ${F}`}x.fillText(nmB,700,ny);
 const o=SH.o&&SH.o.o[f.code],odr=o&&o.odr!=null?(o.odr<=1.5?o.odr*100:o.odr):(f.loan?f.od/f.loan*100:0),ex=cf.swap?f.rg:f.ex,rg=cf.swap?f.ex:f.rg;
 const ls=[`এফপিও পিন- ${bn(f.code)}`,`মোট সংগঠন- ${bn(f.n)} টি`,`মোট সদস্য- ${nb(f.mem)}, মোট ঋণী- ${nb(f.bor)} ঋণীর হার = ${fl2(f.mem?f.bor/f.mem*100:0)}%`,`মোট সঞ্চয় স্থিতি- ${nb(f.sav)} সঞ্চয়ের হার = ${fl2(f.loan?f.sav/f.loan*100:0)}% মোট ঋণ স্থিতি= ${nb(f.loan)}`,`মেয়াদ উত্তীর্ণ বকেয়াঃ ${nb(ex)} জন চলতি বকেয়াঃ ${nb(rg)} জন মোট ${nb(f.ot)} জন`,`মোট বকেয়া স্থিতি-${nb(f.od)}`];
 ls.forEach((t,i)=>{let z=34;x.font=`700 ${z}px ${F}`;while(x.measureText(t).width>1240&&z>18){z--;x.font=`700 ${z}px ${F}`}x.fillText(t,700,ny+72+i*44)});
 x.font=`800 44px ${F}`;x.fillText(`OTR- ${o?nb(o.otr<=1.5?o.otr*100:o.otr):'—'}% ODR- ${nb(odr)}%`,700,ny+72+6*44+6);return c}
function shUI(){return`<div class="up2"><div class="cd"><b>📁 ১. সাপ্তাহিক রিপোর্ট</b><div id="shw" class="mu"></div><div class="bt"><button class="pb" data-shf="w">ফাইল বেছে নিন</button><button class="rd" data-shx="w" id="shxw">🗑 মুছুন</button></div></div>
<div class="cd"><b>📁 ২. OTR রিপোর্ট</b><div id="sho" class="mu"></div><div class="bt"><button class="pb" data-shf="o">ফাইল বেছে নিন</button><button class="rd" data-shx="o" id="shxo">🗑 মুছুন</button></div></div></div><div id="shn"></div><div id="shset"></div><div id="shout"></div>`}
function shSetup(){const w=SH.w,cf=SH.cfg;if(!w)return'';
 return`<details class="shd" open><summary>⚙️ বাংলা তথ্য বসান (একবার দিলেই মনে থাকবে)</summary>
 <div class="cg"><label>মাসের নাম<input id="sh_mo" value="${es(cf.month||'')}" placeholder="${es(shMonth()||'যেমন নভেম্বর--২০২৬')}"></label><label class="ck2"><input type="checkbox" id="sh_sw" ${cf.swap?'checked':''}> মেয়াদ উত্তীর্ণ ও চলতি অদল-বদল করুন</label></div>
 <div class="cd"><b>🖼 লোগো</b> ${cf.logo?`<img src="${cf.logo}" class="shl">`:''}<div class="bt"><button data-sl="1">লোগো বেছে নিন</button>${cf.logo?'<button class="rd" data-slx="1">লোগো মুছুন</button>':''}</div></div>
 ${w.off.map(f=>{const of=cf.off[f.code]||{};return`<div class="cd"><b>👤 ${es(f.en)} (${bn(f.code)})</b><input data-so="${f.code}|bn" value="${es(of.bn||'')}" placeholder="বাংলা নাম (যেমন নুর আলম)"><input data-so="${f.code}|mob" inputmode="tel" value="${es(of.mob||'')}" placeholder="মোবাইল নম্বর">
 ${DO.filter(d=>f.days[d]).map(d=>`<div class="shd1">📅 ${DB[d]}</div>`+f.days[d].map(k=>`<input data-sn="${k}" value="${es(cf.names[k]||'')}" placeholder="কেন্দ্র ${bn(k)} এর বাংলা নাম">`).join('')).join('')}</div>`}).join('')}</details>`}
function shInit(){shLoadLogo();$('#shw').innerHTML=SH.w?`✅ ${bn(SH.w.m.from||'?')} থেকে ${bn(SH.w.m.to||'?')} · ${bn(SH.w.off.length)} জন কর্মী`:'ফাইল দেওয়া হয়নি';$('#sho').innerHTML=SH.o?`✅ ${bn(SH.o.m.from||'?')} থেকে ${bn(SH.o.m.to||'?')}`:'ফাইল দেওয়া হয়নি (OTR ছাড়াও চলবে)';
 $('#shxw').style.display=SH.w?'':'none';$('#shxo').style.display=SH.o?'':'none';
 let n='';if(SH.w&&SH.o&&SH.w.m.to&&SH.o.m.to&&SH.w.m.to.slice(3)!==SH.o.m.to.slice(3))n='<div class="note2">⚠️ দুই ফাইলের মাস আলাদা। সাপ্তাহিক রিপোর্ট ও OTR একই মাসের কিনা দেখে নিন।</div>';$('#shn').innerHTML=n;
 $('#shset').innerHTML=shSetup();
 $('#shout').innerHTML=SH.w?`<div class="cd"><b>📄 পিডিএফ বানান</b><div class="cg"><label>কর্মী<select id="sh_of"><option value="all">সব কর্মী</option>${SH.w.off.map(f=>`<option value="${f.code}">${es(f.en)}</option>`).join('')}</select></label><label>প্রিভিউ পাতা<select id="sh_pg"></select></label></div><div class="pv" id="shpv"></div><div class="bt"><button class="pb" data-shp="1">📄 লিগেল পিডিএফ</button><button data-shj="1">🖼 এই পাতা JPG</button></div><p class="mu" id="shc"></p></div>`:'';shPg()}
function shPg(){const s=$('#sh_pg');if(!s)return;const P=shPages($('#sh_of').value);s.innerHTML=P.map((p,i)=>`<option value="${i}">${es((SH.cfg.off[p.f.code]||{}).bn||p.f.en)} — ${DB[p.d]}</option>`).join('');$('#shc').textContent=P.length?`মোট ${bn(P.length)}টি পাতা`:'কোনো পাতা নেই';shPv()}
function shPv(){clearTimeout(shTm);shTm=setTimeout(()=>{const pv=$('#shpv');if(!pv)return;const P=shPages($('#sh_of').value),p=P[+$('#sh_pg').value||0];pv.innerHTML='';if(!p){pv.textContent='প্রিভিউ নেই';return}(async()=>{try{await document.fonts.load('800 40px "Noto Sans Bengali"')}catch(e){}const c=shDraw(p.f,p.d);pv.innerHTML='';pv.appendChild(c)})()},200)}
async function shPdf(){const P=shPages($('#sh_of').value);if(!P.length)return toast('আগে সাপ্তাহিক রিপোর্ট দিন');try{await document.fonts.load('800 40px "Noto Sans Bengali"')}catch(e){}toast('পিডিএফ তৈরি হচ্ছে...');dl(await pdf(P.map(p=>()=>shDraw(p.f,p.d)),.92,[1008,612]),'daily-collection-sheet.pdf')}
function shPick(k){const i=document.createElement('input');i.type='file';i.accept='.xlsx,.xls';i.onchange=async()=>{const f=i.files[0];if(!f)return;try{if(!window.XLSX)throw new Error('Excel লাইব্রেরি লোড হয়নি। একবার ইন্টারনেট চালু করে অ্যাপ খুলুন');
 const wb=XLSX.read(new Uint8Array(await f.arrayBuffer()),{type:'array'});if(k==='w')SH.w=shW(XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{header:1,defval:null}));else SH.o=shO(wb);shSave();draw();snd('ok')}catch(e){toast(e.message)}};i.click()}
/* ক্যালকুলেটর */
const cp=()=>`<div class="cd"><button class="pb" data-a="cp">📋 কপি</button><button class="pb" data-a="sh">📤 শেয়ার</button></div>`;
function showAge(){const d=$('#dob').value,r=$('#ar');if(!d){r.innerHTML='<p class="r">জন্মতারিখ দিন</p>';return}const b=new Date(d+'T00:00:00'),n=new Date();
 if(b>n){r.innerHTML='<p class="r">⚠️ জন্মতারিখ ভবিষ্যতের হতে পারে না</p>';return}
 const[y,m,dd]=age(b,n),ms=n-b,f=x=>bn(Math.floor(x).toLocaleString('en-US'));txt=`বয়স: ${bn(y)} বছর ${bn(m)} মাস ${bn(dd)} দিন\nমোট ${f(ms/864e5)} দিন, ${f(ms/36e5)} ঘণ্টা, ${f(ms/6e4)} মিনিট, ${f(ms/1e3)} সেকেন্ড`;
 r.innerHTML=`<div class="big">${bn(y)} বছর ${bn(m)} মাস ${bn(dd)} দিন</div><div class="og2"><div>${f(ms/864e5)}<small>দিন</small></div><div>${f(ms/36e5)}<small>ঘণ্টা</small></div><div>${f(ms/6e4)}<small>মিনিট</small></div><div>${f(ms/1e3)}<small>সেকেন্ড</small></div></div>${cp()}`}
function showDate(){const d=$('#sd2').value;if(!d){$('#dr').innerHTML='<p class="r">শুরুর তারিখ দিন</p>';return}const s=new Date(d+'T00:00:00'),mo=(+v('dy')||0)*12+(+v('dm')||0),r=addM(s,mo,+v('dd')||0);
 txt=`শুরু: ${fd(s)}\nফলাফল: ${fd(r)}`;$('#dr').innerHTML=`<div class="big">${fd(r)}</div><p class="mu">শুরু: ${fd(s)}</p>${cp()}`}
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const TOOLS=[['age','🎂','বয়স ক্যালকুলেটর','#f97316,#ec4899'],['date','📅','তারিখ ক্যালকুলেটর','#0ea5e9,#6366f1'],['scan','📷','Clear Scanner','#10b981,#0d9488'],['rec','💰','রিকভারি','#e11d48,#f97316'],['prop','📝','প্রস্তাব','#7c3aed,#ec4899'],['sheet','📄','কভার পেজ','#0f766e,#0ea5e9']];
function draw(){clearInterval(iv);const b=$('#ob'),T=$('#ot');let h='';
 if(vw==='home'){T.textContent='অন্যান্য';h=`<div class="og">${TOOLS.map(c=>`<button class="oc" data-v="${c[0]}" style="background:linear-gradient(135deg,${c[3]})"><i>${c[1]}</i>${c[2]}</button>`).join('')}</div><label class="sw"><input type="checkbox" id="snd" ${on?'checked':''}> 🔊 সাউন্ড ইফেক্ট চালু</label><p class="mu">নতুন টুল ভবিষ্যতে এখানে যোগ হবে।</p>`}
 else if(vw==='age'){T.textContent='বয়স ক্যালকুলেটর';h=`<div class="cd"><label>জন্মতারিখ<input type="date" id="dob" max="${today()}"></label><button class="pb" data-a="age">হিসাব করুন</button><div id="ar"></div></div>`}
 else if(vw==='date'){T.textContent='তারিখ ক্যালকুলেটর';h=`<div class="cd"><label>শুরুর তারিখ<input type="date" id="sd2" value="${today()}"></label><div class="bt">${[12,18,24,36].map(m=>`<button data-m="${m}">${bn(m)} মাস</button>`).join('')}</div><div class="cg"><label>বছর<input type="number" id="dy" min="0" value="0"></label><label>মাস<input type="number" id="dm" min="0" value="0"></label><label>দিন<input type="number" id="dd" min="0" value="0"></label></div><button class="pb" data-a="date">হিসাব করুন</button><div id="dr"></div></div>`}
 else if(vw==='scan'){T.textContent='Clear Scanner';h=`<div class="og">${Object.keys(TT).map(k=>`<button class="oc sm2" data-t="${k}"><i>${ICON[k]}</i>${TT[k][0]}</button>`).join('')}</div><p class="mu">🔒 সব ছবি আপনার ফোনেই প্রসেস হয়, কোথাও আপলোড হয় না।</p>`}
 else if(vw==='rec'){T.textContent='রিকভারি';h=recUI()}
 else if(vw==='prop'){T.textContent='ঋণ ও সঞ্চয় ফেরত প্রস্তাব';h=propUI()}
 else if(vw==='sheet'){T.textContent='কভার পেজ (দৈনিক আদায় শীট)';h=shUI()}
 else{cur=vw.slice(5);T.textContent=TT[cur][0];L=[];F=[null,null];P=null;h=toolUI(cur)}
 b.innerHTML=h;b.scrollTop=0;if(vw==='rec')recRender();if(vw==='prop')propRender();if(vw==='sheet')shInit();if(cur&&vw.startsWith('tool'))upd()}
function go(x){st.push(vw);vw=x;draw()}
function back(){if(!st.length){$('.ov').style.display='none';snd('close');return}vw=st.pop();draw()}
window.oth=o=>{if(o){st=[];vw='home';$('.ov').style.display='block';draw();snd('open')}else{$('.ov').style.display='none';snd('close')}};
const ov=document.createElement('div');ov.className='ov';ov.innerHTML='<div class="oh"><button data-back>←</button><b id="ot"></b><button data-x>✕</button></div><div id="ob"></div>';document.body.appendChild(ov);
document.addEventListener('click',e=>{if(e.target.closest('button'))snd('tap')},true);
ov.addEventListener('click',async e=>{const t=e.target.closest('button');if(!t)return;const D=t.dataset;
 if('back'in D)return back();if('x'in D){st=[];return window.oth(0)}
 if(D.v)return go(D.v);if(D.t)return go('tool:'+D.t);
 if(D.shf){shPick(D.shf);return}
 if(D.shx){SH[D.shx]=null;shSave();draw();return}
 if(D.sl){pick(false,false,r=>{const im=r[0].img,k=Math.min(1,500/Math.max(im.width,im.height)),c=cv(im.width*k,im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);SH.cfg.logo=c.toDataURL('image/png');shSave();$('#shset').innerHTML=shSetup();shLoadLogo()});return}
 if(D.slx){SH.cfg.logo='';shSave();$('#shset').innerHTML=shSetup();shLoadLogo();return}
 if(D.shp){shPdf();return}
 if(D.shj){const P=shPages($('#sh_of').value),p=P[+$('#sh_pg').value||0];if(p){try{await document.fonts.load('800 40px "Noto Sans Bengali"')}catch(x){}dl(await jb(shDraw(p.f,p.d),.92),'sheet-'+p.f.code+'-'+p.d+'.jpg')}return}
 if(D.pty){pty=D.pty;document.querySelectorAll('.tgl button').forEach(b=>b.classList.toggle('on',b.dataset.pty===pty));return}
 if(D.pa){propSave();return}
 if(D.pcx){propReset();return}
 if(D.pe){propEdit(D.pe);return}
 if(D.pt){pt=D.pt;propRender();return}
 if(D.pdel){const id=D.pdel;if(pdel===id){PR=PR.filter(p=>p.id!==id);pdel='';psave();propRender();snd('ok')}else{pdel=id;t.textContent='নিশ্চিত?';setTimeout(()=>{if(pdel===id){pdel='';if(t.isConnected)t.textContent='🗑'}},3500)}return}
 if(D.pps){const w=PR.filter(p=>!pdone(p)).sort((a,b)=>a.d.localeCompare(b.d));txt=w.length?`অপেক্ষমাণ প্রস্তাব (${bn(w.length)}টি)\n`+w.map((p,i)=>`${bn(i+1)}. ${bd(p.d)} · ${p.n} (${p.s||'—'}) · ${p.t==='L'?'ঋণ':'সঞ্চয় ফেরত'} ${fm(p.a)} · ${p.v?'ভিজিট হয়েছে':'ভিজিট বাকি'}`).join('\n'):'কোনো অপেক্ষমাণ প্রস্তাব নেই';if(navigator.share)navigator.share({text:txt}).catch(()=>{});else{try{await navigator.clipboard.writeText(txt);toast('কপি হয়েছে')}catch(x){toast('কপি করা যায়নি')}}return}
 if(D.rf){recPick();return}
 if(D.rd){if(rdel){try{localStorage.setItem('rec1b',JSON.stringify({k:(R.m.from||'')+'|'+(R.m.to||''),a:R.l.filter(l=>l.cut).map(l=>l.a)}))}catch(x){}R=null;rdel=false;try{localStorage.removeItem(RK)}catch(x){}draw();snd('ok');toast('ফাইল মুছে গেছে')}else{rdel=true;t.textContent='নিশ্চিত? আবার চাপুন';setTimeout(()=>{rdel=false;if(t.isConnected)t.textContent='🗑 ফাইল মুছুন'},4000)}return}
 if(D.rc!==undefined){const l=R.l[+D.rc];l.cut=!l.cut;rsave();recRender();snd(l.cut?'ok':'tap');return}
 if(D.rt){rt=D.rt;recRender();return}
 if(D.rs){const s=rst(),m=R.m;txt=`রিকভারি ${bn(m.from||'')} – ${bn(m.to||'')}\nমাসিক কিস্তি বাকি: ${bn(s.mP)}/${bn(s.mT)}\nসাপ্তাহিক কিস্তি বাকি: ${bn(s.wP)}/${bn(s.wT)}\nবাকি টাকা: ${fm(s.amt)}`;if(navigator.share)navigator.share({text:txt}).catch(()=>{});else{try{await navigator.clipboard.writeText(txt);toast('কপি হয়েছে')}catch(x){toast('কপি করা যায়নি')}}return}
 if(D.a==='age'){showAge();iv=setInterval(showAge,1000);snd('ok')}
 if(D.a==='date'){showDate();snd('ok')}
 if(D.m){$('#dy').value=Math.floor(D.m/12);$('#dm').value=D.m%12;$('#dd').value=0;showDate()}
 if(D.a==='cp'){try{await navigator.clipboard.writeText(txt);toast('কপি হয়েছে')}catch(x){toast('কপি করা যায়নি')}}
 if(D.a==='sh'){if(navigator.share)navigator.share({text:txt}).catch(()=>{});else toast('শেয়ার সমর্থিত নয়, কপি করুন')}
 if(D.c){const[s,c]=D.c.split(',');pick(c==='1',false,r=>{F[+s]=r[0];$('#t'+s).innerHTML=`<img src="${r[0].img.toDataURL('image/jpeg',.5)}">`;upd()})}
 if(D.p!==undefined){const k=TT[cur][1];pick(D.p==='1',k==='pg',r=>{if(k==='pg'){L.push(...r);lst()}else P=r[0];upd()})}
 if(D.l){const[a,i]=D.l.split(','),n=+i;if(a==='del')L.splice(n,1);if(a==='rot')L[n].rot=(L[n].rot+1)%4;if(a==='up'&&n>0)[L[n-1],L[n]]=[L[n],L[n-1]];if(a==='dn'&&n<L.length-1)[L[n+1],L[n]]=[L[n],L[n+1]];lst();upd()}
 if(D.o)out(D.o)});
ov.addEventListener('input',e=>{const T2=e.target,ds=T2.dataset||{};if(ds.so){const[c,f]=ds.so.split('|');(SH.cfg.off[c]=SH.cfg.off[c]||{})[f]=T2.value;shSave();if(f==='bn')shPg();else shPv();return}if(ds.sn){SH.cfg.names[ds.sn]=T2.value;shSave();shPv();return}if(T2.id==='sh_mo'){SH.cfg.month=T2.value;shSave();shPv();return}if(T2.id==='sh_sw'){SH.cfg.swap=T2.checked;shSave();shPv();return}if(e.target.id==='pr_q'){pq2=e.target.value;propRender();return}if(e.target.id==='rq'){rq=e.target.value;recRender();return}if(e.target.id==='snd'){on=e.target.checked;try{localStorage.setItem('snd',on?'1':'0')}catch(x){}if(on)snd('ok');return}if(vw.startsWith('tool'))upd()});
ov.addEventListener('change',e=>{if(e.target.id==='sh_of'){shPg();return}if(e.target.id==='sh_pg'){shPv();return}const k=e.target.dataset&&e.target.dataset.pk;if(k){const[id,f]=k.split('|'),p=PR.find(q=>q.id===id);if(p){p[f]=e.target.checked;psave();propRender();snd(e.target.checked?'ok':'tap')}return}if(e.target.id==='snd')return;if(vw.startsWith('tool'))upd()});
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
