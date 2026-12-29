// Shared by concepts A, B and C: products, language, the order and the WhatsApp message.
// Products live in products.csv, which opens in Excel.
const WHATSAPP='';   // full number with country code, digits only
const CATS={bakery:['From our bakery','من مخبزنا'],coffee:['Coffee','القهوة'],milk:['Milk','الحليب'],syrup:['Syrups','السيرب'],cups:['Cups and packaging','الأكواب والتغليف'],table:['Water, sugar and tissues','المياه والسكر والمناديل'],tea:['Tea and chocolate','الشاي والشوكولاتة'],clean:['Cleaning and tools','التنظيف والأدوات']};
const $=i=>document.getElementById(i),all=s=>document.querySelectorAll(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const mem=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch{return null}};
const digits=s=>s.replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632);
const norm=s=>digits(s.toLowerCase()).replace(/[\u064b-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');
let P=[],L=mem('almada-lang2')==='en'?'en':'ar';
const TEXT={en:{name:'Business name (optional)',area:'Your area (optional)',sample:'I’d like to try samples first',wa:'Get prices on WhatsApp',easy:'No account needed. Your message is already written, you just press send.',
hi:'Hello, I’d like a price for these:',hello:'Hello, I’d like to ask about your bulk prices.',who:'Business',where:'Area',look:'Also looking for',try:'I’d like to try samples first.',
inv:'Buying from someone else?',invsub:'Send us a photo of your last invoice and we’ll price the same items.',invbtn:'Send an invoice photo',invmsg:'Hello, this is my last invoice from another supplier. Can you price the same items for me?\n[attach the photo here]',
voicemsg:'Hello, I’m sending my order as a voice note.',again:'Repeat my last order',
seen:'This is the message Al Mada receives',nosend:'Preview only, nothing is sent. Once Al Mada’s number is added, this button opens WhatsApp with the message ready.',copy:'Copy the message',copied:'Copied',sel:'Selected, now copy it',close:'Close',
n:n=>`${n} item${n===1?'':'s'}`,cr:'Commercial registration, phone and address will go here.',less:'One less',plus:'One more',qty:'Quantity',fail:'The stock list didn’t load. Please refresh the page.'},
ar:{name:'اسم النشاط (اختياري)',area:'المنطقة (اختياري)',sample:'أريد تجربة عينات أولًا',wa:'اطلب السعر على واتساب',easy:'بدون حساب. رسالتك مكتوبة وجاهزة، وما عليك إلا الإرسال.',
hi:'السلام عليكم، أريد سعر هذه الطلبية:',hello:'السلام عليكم، أريد الاستفسار عن أسعار الجملة عندكم.',who:'النشاط',where:'المنطقة',look:'وأبحث أيضًا عن',try:'أريد تجربة عينات أولًا.',
inv:'تشتري من مورد آخر؟',invsub:'صوّر آخر فاتورة وأرسلها لنا، ونسعّر لك الأصناف نفسها.',invbtn:'أرسل صورة الفاتورة',invmsg:'السلام عليكم، هذه آخر فاتورة لي من مورد آخر. كم سعر الأصناف نفسها عندكم؟\n[أرفق الصورة هنا]',
voicemsg:'السلام عليكم، سأرسل لكم طلبي في رسالة صوتية.',again:'كرّر طلبي السابق',
seen:'هذه الرسالة التي تصل إلى المدى',nosend:'نسخة تجريبية، لا يُرسل شيء الآن. بعد إضافة رقم المدى، يفتح هذا الزر واتساب والرسالة جاهزة.',copy:'انسخ الرسالة',copied:'تم النسخ',sel:'تم التحديد، انسخها الآن',close:'إغلاق',
n:n=>n===1?'صنف واحد':n===2?'صنفان':n%100>=3&&n%100<=10?`${n} أصناف`:n%100>10?`${n} صنفًا`:`${n} صنف`,cr:'هنا يظهر رقم السجل التجاري والهاتف والعنوان.',less:'تقليل',plus:'زيادة',qty:'الكمية',fail:'تعذّر تحميل القائمة. حدّث الصفحة.'}};
const T=k=>TEXT[L][k]??TEXT.en[k]??'';
const nm=p=>p['name_'+L]||p.name_en,pk=p=>p['pack_'+L]||p.pack_en,cn=k=>CATS[k]?.[L==='ar'?1:0]||k;
const csv=t=>{const R=[[]];let f='',Q=false;t=t.replace(/^\ufeff/,'');for(let i=0;i<t.length;i++){const c=t[i];if(Q){if(c==='"'){if(t[i+1]==='"'){f+=c;i++}else Q=false}else f+=c}else if(c==='"')Q=true;else if(c===','){R.at(-1).push(f);f=''}else if(c==='\n'){R.at(-1).push(f);f='';R.push([])}else if(c!=='\r')f+=c}R.at(-1).push(f);const h=R.shift().map(x=>x.trim());return R.filter(r=>r.length>1).map(r=>Object.fromEntries(h.map((k,i)=>[k,(r[i]||'').trim()])))};
const setLang=draw=>{const h=document.documentElement;h.lang=L;h.dir=L==='ar'?'rtl':'ltr';all('[data-t]').forEach(e=>e.textContent=T(e.dataset.t));all('[data-p]').forEach(e=>{e.placeholder=T(e.dataset.p);e.setAttribute('aria-label',T(e.dataset.p))});$('lang').textContent=L==='ar'?'English':'العربية';$('lang').lang=L==='ar'?'en':'ar';draw()};
// one row's quantity control; set(i,n) is defined by each concept
const qty=(p,n)=>`<div class="qty"><button type="button" data-i="${p.i}" data-d="-1" aria-label="${esc(T('less')+': '+nm(p))}">−</button><input data-i="${p.i}" inputmode="numeric" autocomplete="off" maxlength="4" value="${n||''}" placeholder="0" aria-label="${esc(T('qty')+': '+nm(p))}"><button type="button" data-i="${p.i}" data-d="1" aria-label="${esc(T('plus')+': '+nm(p))}">+</button></div>`;
// ---- the WhatsApp message. Pages say what is in the order with useOrder(). ----
let order={lines:()=>[],notes:()=>'',fill:()=>{}};
const field=i=>$(i)?.value.trim()||'';
const orderText=()=>{const l=order.lines(),n=order.notes(),a=[];
 if(l.length)a.push(T('hi'),l.map(([q,p])=>`${q} × ${nm(p)} (${pk(p)})`).join('\n'));else if(!n)a.push(T('hello'));else a.push(T('hi'));
 if(n)a.push(`${T('look')}: ${n}`);if($('f-sample')?.checked)a.push(T('try'));
 const w=[field('f-name')&&`${T('who')}: ${field('f-name')}`,field('f-area')&&`${T('where')}: ${field('f-area')}`].filter(Boolean).join('\n');if(w)a.push(w);return a.join('\n\n')};
const last=()=>{try{return JSON.parse(mem('almada-last'))}catch{return null}};
const send=kind=>{const l=order.lines();if(kind==='order'&&l.length)mem('almada-last',JSON.stringify(Object.fromEntries(l.map(([q,p])=>[p.name_en,q]))));
 const m=kind==='order'?orderText():T(kind);if(WHATSAPP){open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(m)}`,'_blank','noopener');return}
 $('msg').textContent=m;$('copy').textContent=T('copy');$('prev').showModal();$('prev').scrollTop=0};
const FORM=`<label class="f"><span data-t="name"></span><input id="f-name" autocomplete="organization"></label><label class="f"><span data-t="area"></span><input id="f-area" autocomplete="address-level2"></label><label class="chk"><input type="checkbox" id="f-sample"><span data-t="sample"></span></label><button class="btn" data-t="wa"></button><p class="note" data-t="easy"></p>`;
document.body.insertAdjacentHTML('beforeend',`<div id="dock" hidden><span id="dock-n"></span><button type="button" data-send="order" data-t="wa"></button></div><dialog id="prev" aria-labelledby="prev-h"><h2 id="prev-h" data-t="seen"></h2><pre id="msg"></pre><p data-t="nosend"></p><div><button type="button" id="copy"></button><button type="button" id="shut" data-t="close"></button></div></dialog>`);
const dock=n=>{$('dock').hidden=!n;$('dock-n').textContent=T('n')(n);all('[data-again]').forEach(b=>b.hidden=n>0||!last())};
const useOrder=o=>{order=o;$('form').innerHTML=FORM;$('form').onsubmit=e=>{e.preventDefault();send('order')}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-send]');if(b)send(b.dataset.send);if(e.target.closest('[data-again]'))order.fill(last()||{})});
$('shut').onclick=()=>$('prev').close();$('prev').onclick=e=>{if(e.target===$('prev'))$('prev').close()};
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('msg').textContent);$('copy').textContent=T('copied')}catch{getSelection().selectAllChildren($('msg'));$('copy').textContent=T('sel')}};
const load=()=>fetch('products.csv').then(r=>{if(!r.ok)throw 0;return r.text()}).then(t=>{P=csv(t).map((p,i)=>({...p,i,dr:(p['for']||'').split(';').filter(Boolean),s:norm([p.name_en,p.name_ar,...(CATS[p.category]||[]).slice(0,2)].join(' '))}))});
