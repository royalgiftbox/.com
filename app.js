"use strict";
/* ROYAL GIFT BOX SA — Phase 1 public frontend.
   Data localStorage-e save hoy (ei browser-e). Real multi-user backend pore lagbe. */
const WA = "966593481426";
const KEY = "rgb_public_app_v1";
const CATS = ["Flower","Chocolate","Birthday","Watch","Gift Combo","Shirt"];
const CAT_ICON = {Flower:"🌸",Chocolate:"🍫",Birthday:"🎂",Watch:"⌚","Gift Combo":"🎁",Shirt:"👕"};
const STATUSES = ["Confirmed","Packing","Rider Niyeche","On Delivery","Delivered"];
const todayISO = () => new Date().toISOString().slice(0,10);
const uid = p => p + "-" + Math.random().toString(36).slice(2,7).toUpperCase();
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const money = n => "৳" + Number(n||0).toLocaleString("en-US");

function seedProducts(){
  const rows = [
    ["Rose Flower Bouquet","Flower",1450,59,1850,"12 ta premium red rose, fresh baby's breath shoho sundor wrap. Priyo manusher jonno perfect surprise.",["Fresh Rose Bouquet (12 Pcs)","Premium Wrap","Greeting Card"],["Birthday","Anniversary","Love"],320],
    ["Chocolate Box Premium","Chocolate",1250,49,1600,"Imported chocolate-er premium box, misti muhurter jonno.",["Premium Chocolate (16 Pcs)","Royal Gift Box Packing","Greeting Card"],["Birthday","Love","Eid"],300],
    ["Birthday Surprise Combo","Birthday",2450,99,3200,"Cake, flower ar gift box ek sathe — birthday surprise-er jonno best combo.",["Birthday Cake","Fresh Flower","Gift Box","Greeting Card"],["Birthday"],350],
    ["Luxury Watch Gift","Watch",3850,139,4600,"Elegant watch premium gift box packing-e. Baba/bhai/husband-er jonno.",["Luxury Watch","Premium Gift Box","Greeting Card"],["Birthday","Anniversary","Eid"],330],
    ["Royal Surprise Gift Combo","Gift Combo",2450,99,3200,"Priyo manusher jonno premium surprise gift. Sundor packing, fresh flower ar misti chocolate diye sajano.",["Fresh Rose Bouquet","Premium Chocolate Box","Greeting Card","Royal Gift Box Packing"],["Birthday","Anniversary","Love","Sorry","Eid"],340],
    ["Premium Shirt Gift","Shirt",1650,65,2100,"Smart premium shirt sundor gift packing-e.",["Premium Shirt","Gift Packing","Greeting Card"],["Birthday","Eid"],310],
    ["Pink Rose Special","Flower",1750,69,2200,"Pink rose-er soft romantic bouquet.",["Pink Rose (12 Pcs)","Premium Wrap","Greeting Card"],["Anniversary","Love","Sorry"],325],
    ["Choco Flower Combo","Gift Combo",1950,79,2500,"Chocolate ar flower ek sathe, choto surprise-er jonno perfect.",["Chocolate Box","Fresh Flower","Greeting Card"],["Birthday","Love"],315],
    ["Eid Special Gift Box","Gift Combo",2850,115,3500,"Eid-e priyo manusher jonno special gift box.",["Gift Box","Chocolate","Greeting Card","Premium Packing"],["Eid"],345],
    ["Anniversary Love Box","Gift Combo",2650,105,3300,"Anniversary-te bhalobashar surprise box.",["Rose Bouquet","Chocolate","Love Card","Gift Box"],["Anniversary","Love"],335],
    ["Classic Watch + Wallet","Watch",4250,159,5100,"Watch ar wallet combo, premium look.",["Classic Watch","Wallet","Gift Box"],["Birthday","Eid"],350],
    ["Birthday Cake + Balloon","Birthday",1850,75,2350,"Cake ar balloon diye birthday celebration sajan.",["Birthday Cake","Balloon Set","Greeting Card"],["Birthday"],305]
  ];
  return rows.map((r,i)=>({id:"p"+(i+1),name:r[0],cat:r[1],price:r[2],sar:r[3],old:r[4],desc:r[5],includes:r[6],occasion:r[7],hue:r[8],img:"",stock:20,hidden:false,best:i<4,rating:(4.7+(i%3)*0.1).toFixed(1),orders:80+i*13}));
}
function seedState(){
  const t = todayISO();
  return {
    products: seedProducts(),
    offers: [
      {id:"o1",title:"20% OFF",sub:"Sob Gift Combo-te",code:"ROYAL20",pct:20,expiry:"Limited time"},
      {id:"o2",title:"Free Delivery",sub:"Riyadh-e ৳2,000+ order-e (admin settings-e charge change kora jay)",code:"FREEDEL",pct:0,expiry:"Limited time"},
      {id:"o3",title:"Birthday Special 15% OFF",sub:"Cake + Flower Combo-te",code:"BIRTHDAY15",pct:15,expiry:"Limited time"},
      {id:"o4",title:"Probashi Offer 10% OFF",sub:"Bangladesh theke Saudi-te gift pathale",code:"PROBASHI10",pct:10,expiry:"Limited time"}
    ],
    orders: [
      {id:"RGB-1001",demo:true,product:"Rose Flower Bouquet",qty:1,total:1750,paid:875,payStatus:"Advance Paid",status:"Packing",sender:"Demo Customer",senderPhone:"+8801XXXXXXXXX",receiver:"Demo Receiver",receiverPhone:"+9665XXXXXXXX",city:"Riyadh",address:"Al Olaya, Riyadh",date:t,time:"4:00 - 6:00 PM",card:"Happy Birthday!",method:"Islami Bank Transfer",rider:"",photo:""},
      {id:"RGB-1002",demo:true,product:"Chocolate Box Premium",qty:1,total:1550,paid:775,payStatus:"Advance Paid",status:"On Delivery",sender:"Demo Customer",senderPhone:"+8801XXXXXXXXX",receiver:"Demo Receiver 2",receiverPhone:"+9665XXXXXXXX",city:"Riyadh",address:"Al Malaz, Riyadh",date:t,time:"5:00 - 7:00 PM",card:"",method:"bKash",rider:"Demo Rider",photo:""},
      {id:"RGB-1003",demo:true,product:"Birthday Surprise Combo",qty:1,total:2800,paid:1400,payStatus:"Advance Paid",status:"Delivered",sender:"Demo Customer",senderPhone:"+8801XXXXXXXXX",receiver:"Demo Receiver 3",receiverPhone:"+9665XXXXXXXX",city:"Jeddah",address:"Jeddah",date:t,time:"2:00 - 4:00 PM",card:"",method:"Islami Bank Transfer",rider:"Demo Rider",photo:""}
    ],
    moderators: [],
    settings: {
      deliverySAR:{Riyadh:15,Jeddah:25,Dammam:25,Khobar:25,Makkah:25,Madinah:25,Onno:35},
      sarRate:24.5,
      islami:{name:"ROYAL GIFT BOX SA",number:"",branch:""},
      bkash:"", nagad:"", saudiBank:""
    },
    user:null, savedReceiver:null, role:"Customer",
    chat:[{from:"mod",text:"Assalamu alaikum! ROYAL GIFT BOX SA theke bolchi. Kivabe help korte pari?",at:Date.now()}]
  };
}
let S;
try{ S = JSON.parse(localStorage.getItem(KEY)) || seedState(); }catch(e){ S = seedState(); }
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){ toast("Storage full — boro photo komiye try korun"); } }
save();

let view = {name:"home"}, catalogCat = "All", catalogQ = "", catalogSort = "popular", adminTab = "dashboard";
let pendingOrder = null, payMode = "advance", demoOTP = "", loginPhone = "", recorder = null, recChunks = [];
const app = document.getElementById("app");

function toast(msg){ const t=document.getElementById("toast"); t.textContent=msg; t.classList.add("show"); setTimeout(()=>t.classList.remove("show"),2600); }
function go(name, param){ view={name,param}; render(); window.scrollTo({top:0}); }
function setRole(r){ S.role=r; save(); toast(r+" view (Phase-1 demo switcher)"); go(r==="Customer"?"profile":"admin"); }
function deliveryBDT(city){ return Math.round((S.settings.deliverySAR[city] ?? S.settings.deliverySAR.Onno ?? 15) * S.settings.sarRate); }
function productById(id){ return S.products.find(p=>p.id===id); }
function thumb(p, cls){
  if(p.img) return `<div class="thumb ${cls||""}"><img src="${p.img}" alt="${esc(p.name)}">${p.best?'<span class="badge">BEST SELLER</span>':""}</div>`;
  const initials = p.name.split(" ").slice(0,2).map(w=>w[0]).join("");
  return `<div class="thumb ${cls||""}" style="background:linear-gradient(135deg,hsl(${p.hue||330} 75% 45%),#12265e)">${esc(initials)}${p.best?'<span class="badge">BEST SELLER</span>':""}</div>`;
}
function productCard(p){
  return `<article class="card">${thumb(p)}<div class="card-body">
    <h3>${esc(p.name)}</h3><div class="muted">⭐ ${p.rating||"4.9"} • ${p.orders||0}+ Order • ${esc(p.cat)}</div>
    <div class="price">${money(p.price)} <small>| SAR ${p.sar}</small> ${p.old?`<span class="old">${money(p.old)}</span>`:""}</div>
    <div class="card-actions"><button class="btn btn-ghost" onclick="go('product','${p.id}')">Biboron</button>
    <button class="btn btn-pink" onclick="startOrder('${p.id}')">Order Korun</button></div></div></article>`;
}
function offerCard(o){
  return `<div class="offer"><small>🏷️ OFFER CARD • ${esc(o.expiry||"")}</small><h3>${esc(o.title)}</h3><p>${esc(o.sub)}</p>
  <span class="coupon">Coupon: ${esc(o.code)} <button class="btn btn-sm" onclick="copyText('${esc(o.code)}')">Copy</button></span>
  <p><button class="btn" onclick="go('catalog')">Offer Nite Order Korun →</button></p></div>`;
}
function copyText(t){ if(navigator.clipboard) navigator.clipboard.writeText(t); toast("Coupon copy hoyeche: "+t); }
function waLink(text){ return "https://wa.me/"+WA+"?text="+encodeURIComponent(text); }

/* ---------- Customer views ---------- */
function vHome(){
  const pop = S.products.filter(p=>!p.hidden).slice(0,4);
  return `<div class="searchbar"><input type="search" placeholder="🔍 Gift khujun..." value="${esc(catalogQ)}" oninput="catalogQ=this.value" onkeydown="if(event.key==='Enter')go('catalog')">
  <button class="btn btn-pink" onclick="go('catalog')">Khujun</button></div>
  <section class="hero"><small>For Bangladeshi in Saudi Arabia</small><h1>Saudi-te<br>Surprise Gift <span>Pathan</span></h1>
  <p>Riyadh theke priyo manusher kache, bhalobasha pouchhe jak. Bangladesh theke order, Saudi-te delivery.</p>
  <button class="btn btn-pink" onclick="go('catalog')">Order Korun →</button>
  <a class="btn btn-wa" target="_blank" rel="noopener" href="${waLink("Assalamu alaikum, ami gift order korte chai")}">WhatsApp Order</a>
  <div class="gift">🎁</div></section>
  <div class="section-head"><h2>Category</h2></div>
  <div class="cats">${CATS.map(c=>`<button class="cat" onclick="catalogCat='${c}';go('catalog')"><span>${CAT_ICON[c]}</span>${c}</button>`).join("")}</div>
  <div class="section-head"><h2>Popular Gift 👑</h2><button class="btn btn-ghost btn-sm" onclick="go('catalog')">See All ›</button></div>
  <div class="grid">${pop.map(productCard).join("")}</div>
  <div class="section-head"><h2>Offer Card 🏷️</h2><button class="btn btn-ghost btn-sm" onclick="go('offers')">Sob Offer ›</button></div>
  ${S.offers.slice(0,2).map(offerCard).join("")}
  <div class="notice">ℹ️ Phase-1 frontend: order/payment/chat data ekhon ei browser-ei save hoy. Order confirm korte WhatsApp button use korun. Real backend (Firebase/Supabase) pore connect hobe.</div>`;
}
function vCatalog(){
  let list = S.products.filter(p=>!p.hidden && (catalogCat==="All"||p.cat===catalogCat) &&
    (p.name+" "+p.cat+" "+p.desc).toLowerCase().includes(catalogQ.toLowerCase()));
  if(catalogSort==="low") list.sort((a,b)=>a.price-b.price);
  if(catalogSort==="high") list.sort((a,b)=>b.price-a.price);
  if(catalogSort==="popular") list.sort((a,b)=>(b.orders||0)-(a.orders||0));
  return `<h2 style="color:var(--navy)">Product Catalog 🎁</h2>
  <div class="searchbar"><input type="search" placeholder="🔍 Gift khujun..." value="${esc(catalogQ)}" oninput="catalogQ=this.value;renderCatalogList()">
  <select style="width:auto" onchange="catalogSort=this.value;render()"><option value="popular" ${catalogSort==="popular"?"selected":""}>Popular</option>
  <option value="low" ${catalogSort==="low"?"selected":""}>Dam Kom → Beshi</option><option value="high" ${catalogSort==="high"?"selected":""}>Dam Beshi → Kom</option></select></div>
  <div class="filters">${["All",...CATS].map(c=>`<button class="chip ${catalogCat===c?"active":""}" onclick="catalogCat='${c}';render()">${c}</button>`).join("")}</div>
  <div id="catalogList"><div class="grid">${list.map(productCard).join("")||'<div class="empty">Kono product pawa jay nai</div>'}</div></div>`;
}
function renderCatalogList(){ const el=document.getElementById("catalogList"); if(el) render(); const inp=document.querySelector('input[type=search]'); if(inp){inp.focus();inp.setSelectionRange(inp.value.length,inp.value.length);} }
function vOffers(){ return `<h2 style="color:var(--navy)">Offer Card 🏷️</h2>${S.offers.map(offerCard).join("")||'<div class="empty">Ekhon kono offer nai</div>'}`; }
function vProduct(id){
  const p = productById(id); if(!p) return `<div class="empty">Product pawa jay nai</div>`;
  const waText = `Assalamu alaikum, ami "${p.name}" order korte chai. Price: ${money(p.price)} / SAR ${p.sar}. Delivery city: Riyadh.`;
  return `<button class="btn btn-ghost btn-sm" onclick="go('catalog')">← Catalog</button>
  <div style="height:12px"></div>${thumb(p,"detail-thumb")}
  <div class="panel" style="margin-top:14px"><span class="status">${p.stock>0?"In Stock":"Out of Stock"}</span>
  <h2>${esc(p.name)}</h2><div class="muted">⭐ ${p.rating||"4.9"} • ${p.orders||0}+ Order • ${esc(p.cat)}</div>
  <div class="price" style="font-size:26px">${money(p.price)} <small>| SAR ${p.sar}</small> ${p.old?`<span class="old">${money(p.old)}</span>`:""}</div>
  <h3>Product-er Biboron 👑</h3><p>${esc(p.desc)}</p>
  <h3>Ki Ki Thakbe</h3><ul class="checklist">${(p.includes||[]).map(i=>`<li>${esc(i)}</li>`).join("")}</ul>
  <h3>Occasion</h3><div class="row-wrap">${(p.occasion||[]).map(o=>`<span class="chip">${esc(o)}</span>`).join("")}</div>
  <h3>Delivery Info</h3><p class="muted">📍 Riyadh delivery charge: SAR ${S.settings.deliverySAR.Riyadh} (${money(deliveryBDT("Riyadh"))}) — admin settings theke change kora jay.<br>🕐 Delivery date/time order form-e select korte parben.</p>
  <h3>Add-On Options</h3>
  ${[["Extra Flower",450],["Cake (500g)",850],["Balloon",300]].map((a,i)=>`<label class="toggle"><span>${a[0]} <span class="muted">+${money(a[1])}</span></span><input type="checkbox" class="addon" value="${a[0]}|${a[1]}"></label>`).join("")}
  <label>Quantity</label><input id="qty" type="number" min="1" value="1" style="max-width:120px">
  <div class="row" style="margin-top:16px"><a class="btn btn-wa" target="_blank" rel="noopener" href="${waLink(waText)}">🟢 WhatsApp Order</a>
  <button class="btn btn-pink" onclick="startOrder('${p.id}',true)">Ekhoni Order Korun →</button></div></div>`;
}
function startOrder(id, withAddons){
  const p = productById(id); if(!p) return;
  let addons = [], qty = 1;
  if(withAddons){
    qty = Math.max(1, parseInt(document.getElementById("qty")?.value||"1",10)||1);
    addons = [...document.querySelectorAll(".addon:checked")].map(c=>{const [n,v]=c.value.split("|");return{name:n,price:+v};});
  }
  pendingOrder = {productId:id, product:p.name, qty, addons, unit:p.price, sar:p.sar};
  go("order");
}
function phoneField(prefix,label,val){
  return `<label>${label}</label><div class="row"><select name="${prefix}Code" style="flex:0 0 118px">
  <option value="+880">🇧🇩 +880</option><option value="+966">🇸🇦 +966</option></select>
  <input name="${prefix}" required placeholder="1XXXXXXXXX / 5XXXXXXXX" value="${esc(val||"")}"></div>`;
}
function vOrder(){
  if(!pendingOrder) return `<div class="empty">Age product select korun<br><br><button class="btn btn-pink" onclick="go('catalog')">Catalog Dekhun</button></div>`;
  const p = pendingOrder, sr = S.savedReceiver||{};
  const subtotal = p.unit*p.qty + p.addons.reduce((s,a)=>s+a.price,0);
  return `<h2 style="color:var(--navy)">Order Form 📝</h2>
  <div class="panel"><h3>${esc(p.product)} × ${p.qty}</h3>
  ${p.addons.map(a=>`<div class="summary-line"><span>${esc(a.name)}</span><span>${money(a.price)}</span></div>`).join("")}
  <div class="summary-line total"><span>Subtotal</span><span>${money(subtotal)}</span></div>
  <div class="muted">Delivery charge city onujayi payment page-e jog hobe.</div></div>
  <form class="panel" onsubmit="submitOrder(event)">
  <h3>Sender-er Tottho</h3>
  <label>Sender-er Naam</label><input name="sender" required value="${esc(S.user?.name||"")}">
  ${phoneField("senderPhone","Sender Phone / WhatsApp", S.user?.phone?.replace(/^\+(880|966)/,"")||"")}
  <h3>Receiver-er Tottho</h3>
  <label>Receiver-er Naam</label><input name="receiver" required value="${esc(sr.name||"")}">
  ${phoneField("receiverPhone","Receiver Phone / WhatsApp", sr.phone||"")}
  <label>Delivery City</label><select name="city">${Object.keys(S.settings.deliverySAR).map(c=>`<option ${sr.city===c?"selected":""}>${c}</option>`).join("")}</select>
  <label>Address (House / Building / Street / Area)</label><textarea name="address" required rows="2">${esc(sr.address||"")}</textarea>
  <div class="row"><div><label>Delivery Date</label><input type="date" name="date" required value="${todayISO()}"></div>
  <div><label>Delivery Time</label><select name="time"><option>10:00 AM - 12:00 PM</option><option>12:00 - 2:00 PM</option><option>2:00 - 4:00 PM</option><option selected>4:00 - 6:00 PM</option><option>6:00 - 8:00 PM</option><option>8:00 - 10:00 PM</option></select></div></div>
  <label>Card Message</label><textarea name="card" rows="2" placeholder="Priyo manusher jonno message likhun..."></textarea>
  <label>Coupon Code (thakle)</label><input name="coupon" placeholder="ROYAL20">
  <label class="toggle"><span>Receiver address save kore rakhun</span><input type="checkbox" name="saveAddr" checked></label>
  <button class="btn btn-pink btn-block" style="margin-top:14px">Order Confirm Kore Payment-e Jan →</button></form>`;
}
function submitOrder(e){
  e.preventDefault();
  const f = new FormData(e.target), p = pendingOrder;
  const subtotal = p.unit*p.qty + p.addons.reduce((s,a)=>s+a.price,0);
  const city = f.get("city"), del = deliveryBDT(city);
  const offer = S.offers.find(o=>o.code.toUpperCase()===String(f.get("coupon")||"").trim().toUpperCase());
  const discount = offer ? Math.round(subtotal*(offer.pct||0)/100) : 0;
  const order = {id:"RGB-"+(1000+S.orders.length+1), product:p.product, qty:p.qty, addons:p.addons,
    subtotal, delivery:del, discount, coupon:offer?offer.code:"", total:subtotal+del-discount,
    paid:0, payStatus:"Unpaid", status:"Confirmed",
    sender:f.get("sender"), senderPhone:f.get("senderCode")+f.get("senderPhone"),
    receiver:f.get("receiver"), receiverPhone:f.get("receiverCode")+f.get("receiverPhone"),
    city, address:f.get("address"), date:f.get("date"), time:f.get("time"), card:f.get("card"),
    method:"", rider:"", photo:"", trxid:""};
  S.orders.unshift(order);
  if(f.get("saveAddr")) S.savedReceiver={name:order.receiver,phone:String(f.get("receiverPhone")),city,address:order.address};
  save(); pendingOrder=null; payMode="advance";
  toast("Order toiri hoyeche: "+order.id);
  go("payment", order.id);
}
function orderSummaryText(o){
  return `Assalamu alaikum, amar order ${o.id}\nProduct: ${o.product} x${o.qty}\nReceiver: ${o.receiver} (${o.receiverPhone})\nCity: ${o.city}\nAddress: ${o.address}\nDelivery: ${o.date} ${o.time}\nTotal: ${money(o.total)}\nPaid: ${money(o.paid)} | Baki: ${money(o.total-o.paid)}\nPayment: ${o.method||"-"}\nCard: ${o.card||"-"}`;
}

/* ---------- Payment ---------- */
function vPayment(id){
  const o = S.orders.find(x=>x.id===id); if(!o) return `<div class="empty">Order pawa jay nai</div>`;
  const baki = o.total - o.paid;
  const dueNow = payMode==="full" ? baki : Math.ceil(baki/2);
  const isl = S.settings.islami;
  const methods = [
    ["Islami Bank Transfer", `Account Name: ${esc(isl.name||"ROYAL GIFT BOX SA")}<br>Account No: ${esc(isl.number||"Admin settings-e bosate hobe")} ${isl.number?`<button type="button" class="btn btn-sm btn-ghost" onclick="copyText('${esc(isl.number)}')">Copy</button>`:""}<br>Branch: ${esc(isl.branch||"Admin settings-e bosate hobe")}`],
    ["bKash", S.settings.bkash?`Number: ${esc(S.settings.bkash)}`:"Number admin settings-e bosate hobe"],
    ["Nagad", S.settings.nagad?`Number: ${esc(S.settings.nagad)}`:"Number admin settings-e bosate hobe"],
    ["Saudi Bank / STC Pay", S.settings.saudiBank?esc(S.settings.saudiBank):"Details admin settings-e bosate hobe"]
  ];
  return `<h2 style="color:var(--navy)">${o.status==="Delivered"&&baki>0?"Delivery Hoyeche — Baki Payment":"Payment Korun"} 💳</h2>
  <div class="panel"><span class="status blue">Order ID: ${o.id}</span> <span class="status ${o.payStatus==="Full Paid"?"green":"amber"}">${esc(o.payStatus)}</span>
  <h3 style="margin-top:10px">${esc(o.product)} × ${o.qty}</h3>
  <div class="summary-line"><span>Subtotal</span><span>${money(o.subtotal ?? o.total)}</span></div>
  <div class="summary-line"><span>Delivery Charge (${esc(o.city)} • SAR ${S.settings.deliverySAR[o.city]??"-"})</span><span>${money(o.delivery||0)}</span></div>
  ${o.discount?`<div class="summary-line"><span>Discount (${esc(o.coupon)})</span><span>-${money(o.discount)}</span></div>`:""}
  <div class="summary-line"><span>Advance / Paid</span><span>${money(o.paid)}</span></div>
  <div class="summary-line total"><span>${baki>0?"Baki Ache":"Total"}</span><span>${money(baki>0?baki:o.total)}</span></div>
  ${o.photo?`<img class="preview-img" src="${o.photo}" alt="Delivery photo proof"><div class="muted">Delivery photo proof</div>`:""}
  </div>
  ${baki<=0?`<div class="panel"><h3>✅ Full Paid</h3><p class="muted">Payment complete. Dhonnobad!</p>
    <a class="btn btn-wa" target="_blank" rel="noopener" href="${waLink(orderSummaryText(o))}">WhatsApp-e Order Pathan</a></div>`
  :`<form class="panel" onsubmit="submitPayment(event,'${o.id}')">
  <h3>Payment Amount</h3>
  <div class="row"><button type="button" class="btn ${payMode==="advance"?"btn-pink":"btn-ghost"}" onclick="payMode='advance';render()">50% Advance<br>${money(Math.ceil(baki/2))}</button>
  <button type="button" class="btn ${payMode==="full"?"btn-pink":"btn-ghost"}" onclick="payMode='full';render()">Full / Baki Payment<br>${money(baki)}</button></div>
  <h3>Payment Method</h3>
  ${methods.map((m,i)=>`<label class="method ${i===0?"sel":""}"><input type="radio" name="method" value="${m[0]}" ${i===0?"checked":""} onchange="document.querySelectorAll('.method').forEach(x=>x.classList.remove('sel'));this.closest('.method').classList.add('sel')">
    <span><strong>${m[0]}</strong><br><span class="muted">${m[1]}</span></span></label>`).join("")}
  <label>Payment Screenshot</label><input type="file" accept="image/*" onchange="previewFile(this,'payPreview')">
  <div id="payPreview"></div>
  <label>TrxID / Transaction ID</label><input name="trxid" placeholder="TrxID likhun">
  <button class="btn btn-pink btn-block" style="margin-top:14px">${money(dueNow)} Payment Confirm Korun</button>
  <p class="muted">Payment verify hole order confirm hobe. Screenshot/TrxID WhatsApp-eo pathate paren.</p>
  <a class="btn btn-wa btn-block" target="_blank" rel="noopener" href="${waLink(orderSummaryText(o))}">🟢 WhatsApp-e Order + Payment Tottho Pathan</a>
  </form>`}`;
}
function previewFile(input, targetId){
  const file = input.files && input.files[0]; if(!file) return;
  const r = new FileReader();
  r.onload = () => { const el=document.getElementById(targetId); if(el) el.innerHTML=`<img class="preview-img" src="${r.result}" alt="Preview">`; input.dataset.data=r.result; };
  r.readAsDataURL(file);
}
function submitPayment(e,id){
  e.preventDefault();
  const o = S.orders.find(x=>x.id===id); if(!o) return;
  const f = new FormData(e.target), baki = o.total-o.paid;
  const amount = payMode==="full" ? baki : Math.ceil(baki/2);
  o.paid += amount; o.method = f.get("method"); o.trxid = f.get("trxid")||o.trxid;
  o.payStatus = o.paid>=o.total ? "Full Paid" : "Advance Paid";
  save(); toast("Payment record hoyeche: "+money(amount)+" ("+o.payStatus+")");
  go("myorders");
}

/* ---------- Customer account ---------- */
function vProfile(){
  const u = S.user;
  return `<h2 style="color:var(--navy)">Profile 👤</h2>
  <div class="panel"><h3>View Switcher (Phase-1 Demo)</h3>
  <div class="row-wrap">${["Customer","Admin","Moderator"].map(r=>`<button class="btn ${S.role===r?"btn-pink":"btn-ghost"}" onclick="setRole('${r}')">${r}</button>`).join("")}</div>
  <p class="muted">Real app-e role login diye alada hobe. Ekhon test korar jonno switcher.</p></div>
  ${u?`<div class="panel"><h3>Assalamu alaikum, ${esc(u.name)}</h3><p class="muted">${esc(u.phone)}</p>
    <div class="row-wrap"><button class="btn btn-pink" onclick="go('myorders')">📦 Amar Order</button>
    <button class="btn btn-ghost" onclick="go('chat')">💬 Help Chat</button>
    <button class="btn btn-danger" onclick="S.user=null;save();render()">Logout</button></div></div>`
  :`<form class="panel" onsubmit="sendOTP(event)"><h3>Customer Login / Sign Up</h3>
    <label>Apnar Naam</label><input name="name" required placeholder="Naam likhun">
    ${phoneField("phone","Mobile / WhatsApp Number")}
    <button class="btn btn-pink btn-block" style="margin-top:14px">OTP Pathan</button>
    <p class="muted">Demo mode: OTP code screen-ei dekhano hobe. Real OTP-r jonno backend/SMS service lagbe.</p></form>
    ${demoOTP?`<form class="panel" onsubmit="verifyOTP(event)"><h3>OTP Verify</h3>
    <div class="notice">Demo OTP code: <strong>${demoOTP}</strong> (real app-e WhatsApp/SMS-e jabe)</div>
    <label>OTP Code</label><input name="otp" required inputmode="numeric" placeholder="4 digit code">
    <button class="btn btn-pink btn-block" style="margin-top:12px">Login / OTP Verify</button></form>`:""}`}
  ${S.savedReceiver?`<div class="panel"><h3>Saved Receiver Address</h3><p><strong>${esc(S.savedReceiver.name)}</strong><br><span class="muted">${esc(S.savedReceiver.address)}, ${esc(S.savedReceiver.city)}</span></p></div>`:""}
  <div class="panel"><h3>Help</h3><div class="row-wrap">
  <button class="btn btn-ghost" onclick="go('chat')">💬 App-e Chat / Voice</button>
  <a class="btn btn-wa" target="_blank" rel="noopener" href="${waLink("Assalamu alaikum, amar help lagbe")}">🟢 WhatsApp Help</a></div></div>`;
}
function sendOTP(e){
  e.preventDefault(); const f=new FormData(e.target);
  loginPhone = f.get("phoneCode")+f.get("phone");
  S._loginName = f.get("name");
  demoOTP = String(Math.floor(1000+Math.random()*9000)); save(); render();
  toast("Demo OTP toiri hoyeche");
}
function verifyOTP(e){
  e.preventDefault(); const f=new FormData(e.target);
  if(String(f.get("otp")).trim()!==demoOTP){ toast("OTP bhul hoyeche"); return; }
  S.user={name:S._loginName||"Customer",phone:loginPhone}; demoOTP=""; save();
  toast("Login hoyeche"); go("myorders");
}
function stepsHTML(status){
  const idx = STATUSES.indexOf(status);
  return `<div class="steps">${STATUSES.map((s,i)=>`<div class="step ${i<=idx?"done":""}"><i>${i<=idx?"✓":i+1}</i>${s}</div>`).join("")}</div>`;
}
function orderCard(o, admin){
  const baki=o.total-o.paid;
  return `<div class="panel"><div class="row-wrap" style="justify-content:space-between">
  <strong style="color:var(--navy)">${o.id}${o.demo?' <span class="status grey">DEMO</span>':""}</strong>
  <span><span class="status blue">${esc(o.status)}</span> <span class="status ${o.payStatus==="Full Paid"?"green":"amber"}">${esc(o.payStatus)}</span></span></div>
  <h3 style="margin:8px 0 2px">${esc(o.product)} × ${o.qty}</h3>
  <div class="muted">Receiver: ${esc(o.receiver)} • ${esc(o.city)} • ${esc(o.date)} ${esc(o.time)}<br>
  Total ${money(o.total)} • Paid ${money(o.paid)} • Baki ${money(baki)} ${o.method?"• "+esc(o.method):""}</div>
  ${stepsHTML(o.status)}
  ${o.photo?`<img class="preview-img" src="${o.photo}" alt="Delivery photo">`:""}
  <div class="row-wrap">
  ${baki>0?`<button class="btn btn-pink btn-sm" onclick="payMode='${o.status==="Delivered"?"full":"advance"}';go('payment','${o.id}')">${o.status==="Delivered"?"Baki Payment Korun":"Payment Korun"}</button>`:""}
  <a class="btn btn-wa btn-sm" target="_blank" rel="noopener" href="${waLink(orderSummaryText(o))}">WhatsApp</a>
  <button class="btn btn-ghost btn-sm" onclick="go('chat')">Help Chat</button></div></div>`;
}
function vMyOrders(){
  const mine = S.user ? S.orders.filter(o=>o.senderPhone===S.user.phone || o.demo) : S.orders;
  return `<h2 style="color:var(--navy)">Amar Order 📦</h2>
  ${S.user?"":'<div class="notice">Login korle apnar order panel alada dekhabe. Ekhon ei browser-er order gula dekhano hocche.</div>'}
  ${mine.map(o=>orderCard(o)).join("")||'<div class="empty">Ekhono kono order nai</div>'}`;
}

/* ---------- Admin / Moderator ---------- */
function isOwner(){ return S.role==="Admin"; }
function vAdmin(){
  const allTabs=[["dashboard","Dashboard"],["orders","Orders"],["delivery","Delivery"],["products","Products"],["offers","Offers"],["moderators","Moderator"],["settings","Settings"]];
  const tabs=allTabs.filter(t=>isOwner()||!["moderators","settings"].includes(t[0]));
  if(!isOwner()&&["moderators","settings"].includes(adminTab)) adminTab="dashboard";
  let body="";
  if(adminTab==="dashboard") body=adminDashboard();
  if(adminTab==="orders") body=`<h3>Orders (${S.orders.length})</h3>`+S.orders.map(o=>adminOrder(o)).join("");
  if(adminTab==="delivery") body=adminDelivery();
  if(adminTab==="products") body=adminProducts();
  if(adminTab==="offers") body=adminOffers();
  if(adminTab==="moderators") body=adminModerators();
  if(adminTab==="settings") body=adminSettings();
  return `<h2 style="color:var(--navy)">${S.role} Panel 👑</h2>
  <div class="notice">Phase-1 demo: data ei browser-e save hoy. Real customer/moderator sync-er jonno backend lagbe.</div>
  <div class="tabs">${tabs.map(t=>`<button class="chip ${adminTab===t[0]?"active":""}" onclick="adminTab='${t[0]}';render()">${t[1]}</button>`).join("")}
  <button class="chip" onclick="go('chat')">💬 Chat</button></div>${body}`;
}
function adminDashboard(){
  const t=todayISO(), today=S.orders.filter(o=>o.date===t);
  const sales=S.orders.reduce((s,o)=>s+o.paid,0);
  return `<div class="stats">
  <div class="stat"><b>${today.length}</b><span>Ajker Delivery</span></div>
  <div class="stat"><b>${today.filter(o=>o.status!=="Delivered").length}</b><span>Baki Ache</span></div>
  <div class="stat"><b>${today.filter(o=>o.status==="Delivered").length}</b><span>Delivered</span></div>
  <div class="stat"><b>${today.filter(o=>o.city==="Riyadh").length}</b><span>Riyadh</span></div></div>
  <div class="panel" style="margin-top:14px"><h3>Mot Paid (ei browser-e)</h3><div class="price" style="font-size:28px">${money(sales)}</div>
  <p class="muted">Product: ${S.products.filter(p=>!p.hidden).length} • Moderator: ${S.moderators.length} • Baki payment order: ${S.orders.filter(o=>o.total>o.paid).length}</p>
  <div class="row-wrap"><button class="btn btn-pink btn-sm" onclick="adminTab='delivery';render()">Delivery Manage</button>
  <button class="btn btn-ghost btn-sm" onclick="adminTab='products';render()">Product Add</button>
  ${isOwner()?`<button class="btn btn-ghost btn-sm" onclick="adminTab='moderators';render()">Moderator Add</button>`:""}</div></div>
  <h3>Ajker Delivery List</h3>${today.map(o=>adminOrder(o)).join("")||'<div class="empty">Ajke delivery nai</div>'}`;
}
function adminOrder(o){
  const baki=o.total-o.paid;
  return `<div class="panel"><div class="row-wrap" style="justify-content:space-between">
  <strong style="color:var(--navy)">${o.id}${o.demo?' <span class="status grey">DEMO</span>':""}</strong>
  <span><span class="status blue">${esc(o.status)}</span> <span class="status ${o.payStatus==="Full Paid"?"green":"amber"}">${esc(o.payStatus)}</span></span></div>
  <h3 style="margin:8px 0 2px">${esc(o.product)} × ${o.qty}</h3>
  <div class="muted">Sender: ${esc(o.sender)} (${esc(o.senderPhone)})<br>Receiver: ${esc(o.receiver)} (${esc(o.receiverPhone)})<br>
  📍 ${esc(o.address)}, ${esc(o.city)} • ${esc(o.date)} ${esc(o.time)}<br>
  Total ${money(o.total)} • Paid ${money(o.paid)} • Baki ${money(baki)} ${o.trxid?"• TrxID: "+esc(o.trxid):""}</div>
  ${stepsHTML(o.status)}${o.photo?`<img class="preview-img" src="${o.photo}" alt="Delivery photo">`:""}
  <label>Delivery Status</label><select onchange="updateOrder('${o.id}','status',this.value)">
  ${STATUSES.map(s=>`<option ${o.status===s?"selected":""}>${s}</option>`).join("")}</select>
  <div class="row"><div><label>Rider-er Naam</label><input value="${esc(o.rider||"")}" onchange="updateOrder('${o.id}','rider',this.value)" placeholder="Rider assign korun"></div>
  <div><label>Payment Status ${isOwner()?"":"(Shudhu Admin change korte parbe)"}</label>${isOwner()?`<select onchange="updatePayStatus('${o.id}',this.value)">
  ${["Unpaid","Advance Paid","Full Paid"].map(s=>`<option ${o.payStatus===s?"selected":""}>${s}</option>`).join("")}</select>`:`<div class="panel" style="margin:0">${esc(o.payStatus)}</div>`}</div></div>
  <label>Delivery Photo Upload (proof)</label><input type="file" accept="image/*" onchange="uploadOrderPhoto(this,'${o.id}')">
  <div class="row-wrap" style="margin-top:12px">
  <a class="btn btn-ghost btn-sm" href="tel:${esc(o.receiverPhone)}">📞 Call Receiver</a>
  <a class="btn btn-wa btn-sm" target="_blank" rel="noopener" href="https://wa.me/${String(o.senderPhone).replace(/\D/g,"")}?text=${encodeURIComponent("Assalamu alaikum, apnar order "+o.id+" ekhon: "+o.status+". Baki: "+money(baki))}">Customer-ke Update Pathan</a>
  <a class="btn btn-ghost btn-sm" target="_blank" rel="noopener" href="https://www.google.com/maps/search/${encodeURIComponent(o.address+" "+o.city)}">📍 Map</a>
  ${isOwner()?`<button class="btn btn-danger btn-sm" onclick="deleteOrder('${o.id}')">Delete</button>`:""}</div></div>`;
}
function updateOrder(id,key,val){ const o=S.orders.find(x=>x.id===id); if(o){o[key]=val;save();toast("Update hoyeche");render();} }
function updatePayStatus(id,val){
  if(!isOwner()){ toast("Payment shudhu Admin handle korbe"); render(); return; }
  const o=S.orders.find(x=>x.id===id); if(!o) return;
  o.payStatus=val;
  if(val==="Full Paid") o.paid=o.total;
  if(val==="Unpaid") o.paid=0;
  if(val==="Advance Paid" && (o.paid<=0||o.paid>=o.total)) o.paid=Math.ceil(o.total/2);
  save(); toast("Payment status: "+val); render();
}
function deleteOrder(id){ if(!isOwner()){ toast("Shudhu Admin delete korte parbe"); return; } if(confirm("Order delete korben?")){S.orders=S.orders.filter(o=>o.id!==id);save();render();} }
function uploadOrderPhoto(input,id){
  const file=input.files&&input.files[0]; if(!file)return;
  const r=new FileReader(); r.onload=()=>{const o=S.orders.find(x=>x.id===id); if(o){o.photo=r.result;save();toast("Delivery photo upload hoyeche");render();}};
  r.readAsDataURL(file);
}
function adminDelivery(){
  const t=todayISO();
  return `<h3>Delivery Management 🚚</h3>
  <div class="stats"><div class="stat"><b>${S.orders.filter(o=>o.date===t).length}</b><span>Ajker Delivery</span></div>
  <div class="stat"><b>${S.orders.filter(o=>o.date===t&&o.status!=="Delivered").length}</b><span>Baki Ache</span></div>
  <div class="stat"><b>${S.orders.filter(o=>o.status==="Delivered").length}</b><span>Delivered</span></div>
  <div class="stat"><b>${S.orders.filter(o=>o.date===t&&o.city==="Riyadh").length}</b><span>Ajke Riyadh</span></div></div>
  <div style="height:14px"></div>${S.orders.map(o=>adminOrder(o)).join("")}`;
}
function adminProducts(){
  return `<form class="panel" onsubmit="addProduct(event)"><h3>Notun Product Add Korun ➕</h3>
  <label>Product-er Photo</label><input type="file" id="newProdPhoto" accept="image/*" onchange="previewFile(this,'prodPreview')"><div id="prodPreview"></div>
  <label>Product-er Naam</label><input name="name" required placeholder="Rose Flower Bouquet">
  <label>Category</label><select name="cat">${CATS.map(c=>`<option>${c}</option>`).join("")}</select>
  <div class="row"><div><label>Price ৳</label><input name="price" type="number" min="1" required></div>
  <div><label>Price SAR</label><input name="sar" type="number" min="1" required></div>
  <div><label>Old Price ৳</label><input name="old" type="number" min="0"></div>
  <div><label>Stock</label><input name="stock" type="number" min="0" value="20"></div></div>
  <label>Product-er Biboron</label><textarea name="desc" rows="3" required placeholder="Product somporke sundor kore likhun..."></textarea>
  <label>Ki Ki Thakbe (proti line-e ekta)</label><textarea name="includes" rows="3" placeholder="Fresh Flower&#10;Chocolate&#10;Greeting Card"></textarea>
  <label>Occasion (comma diye)</label><input name="occasion" placeholder="Birthday, Anniversary, Love">
  <label class="toggle"><span>Home Page-e Dekhao (Best Seller)</span><input type="checkbox" name="best"></label>
  <button class="btn btn-pink btn-block" style="margin-top:12px">Product Publish Korun</button></form>
  <h3>Sob Product (${S.products.length})</h3>
  ${S.products.map(p=>`<div class="panel"><div class="row-wrap" style="justify-content:space-between">
    <strong style="color:var(--navy)">${esc(p.name)}</strong><span class="status ${p.hidden?"grey":"green"}">${p.hidden?"Hidden":"Live"}</span></div>
    <div class="muted">${esc(p.cat)} • ${money(p.price)} / SAR ${p.sar} • Stock ${p.stock}</div>
    <div class="row"><div><label>Price ৳</label><input type="number" value="${p.price}" onchange="editProduct('${p.id}','price',+this.value)"></div>
    <div><label>Price SAR</label><input type="number" value="${p.sar}" onchange="editProduct('${p.id}','sar',+this.value)"></div>
    <div><label>Stock</label><input type="number" value="${p.stock}" onchange="editProduct('${p.id}','stock',+this.value)"></div></div>
    <div class="row-wrap" style="margin-top:10px"><button class="btn btn-ghost btn-sm" onclick="go('product','${p.id}')">Dekhun</button>
    <button class="btn btn-ghost btn-sm" onclick="editProduct('${p.id}','hidden',${!p.hidden})">${p.hidden?"Show Korun":"Hide Korun"}</button>
    <button class="btn btn-danger btn-sm" onclick="deleteProduct('${p.id}')">Delete</button></div></div>`).join("")}`;
}
function addProduct(e){
  e.preventDefault(); const f=new FormData(e.target);
  const photo=document.getElementById("newProdPhoto");
  S.products.unshift({id:uid("p"),name:f.get("name"),cat:f.get("cat"),price:+f.get("price"),sar:+f.get("sar"),
    old:+f.get("old")||0,stock:+f.get("stock")||0,desc:f.get("desc"),
    includes:String(f.get("includes")||"").split("\n").map(s=>s.trim()).filter(Boolean),
    occasion:String(f.get("occasion")||"").split(",").map(s=>s.trim()).filter(Boolean),
    img:photo?.dataset?.data||"",hue:330,best:!!f.get("best"),hidden:false,rating:"5.0",orders:0});
  save(); toast("Product publish hoyeche"); render();
}
function editProduct(id,key,val){ const p=productById(id); if(p){p[key]=val;save();toast("Product update hoyeche");render();} }
function deleteProduct(id){ if(confirm("Product delete korben?")){S.products=S.products.filter(p=>p.id!==id);save();render();} }
function adminOffers(){
  return `<form class="panel" onsubmit="addOffer(event)"><h3>Notun Offer Card Add Korun 🏷️</h3>
  <label>Offer Title</label><input name="title" required placeholder="20% OFF">
  <label>Offer Biboron</label><input name="sub" required placeholder="Sob Gift Combo-te">
  <div class="row"><div><label>Coupon Code</label><input name="code" required placeholder="ROYAL20"></div>
  <div><label>Discount %</label><input name="pct" type="number" min="0" max="90" value="10"></div>
  <div><label>Expiry</label><input name="expiry" placeholder="30 June porjonto"></div></div>
  <button class="btn btn-pink btn-block" style="margin-top:12px">Offer Publish Korun</button></form>
  ${S.offers.map(o=>`<div class="panel"><strong style="color:var(--navy)">${esc(o.title)}</strong>
  <div class="muted">${esc(o.sub)} • Code: ${esc(o.code)} • ${o.pct}% • ${esc(o.expiry||"")}</div>
  <button class="btn btn-danger btn-sm" style="margin-top:8px" onclick="S.offers=S.offers.filter(x=>x.id!=='${o.id}');save();render()">Delete Offer</button></div>`).join("")}`;
}
function addOffer(e){ e.preventDefault(); const f=new FormData(e.target);
  S.offers.unshift({id:uid("o"),title:f.get("title"),sub:f.get("sub"),code:String(f.get("code")).toUpperCase(),pct:+f.get("pct")||0,expiry:f.get("expiry")});
  save(); toast("Offer publish hoyeche"); render(); }
function adminModerators(){
  if(!isOwner()) return `<div class="empty">Moderator manage shudhu Owner Admin korte parbe.</div>`;
  const perms=[["order","Order Dekhte Parbe"],["product","Product Add Korte Parbe"],["payview","Payment Status Dekhte Parbe (verify na)"],["chat","Customer Chat + Voice"],["delivery","Delivery Update"]];
  return `<form class="panel" onsubmit="addModerator(event)"><h3>Moderator Add Korun 🛡️</h3>
  <label>Moderator-er Naam</label><input name="name" required placeholder="Moderator-er naam">
  <label>Country Select Korun</label>
  <div class="row"><label class="method sel" style="flex:1"><input type="radio" name="code" value="+880" checked><span>🇧🇩 <strong>+880</strong><br><span class="muted">Bangladesh</span></span></label>
  <label class="method" style="flex:1"><input type="radio" name="code" value="+966"><span>🇸🇦 <strong>+966</strong><br><span class="muted">Saudi Arabia</span></span></label></div>
  <label>Phone / WhatsApp Number</label><input name="phone" required placeholder="1XXXXXXXXX / 5XXXXXXXX">
  <label>Login Method</label><select name="login"><option>WhatsApp OTP</option><option>SMS OTP</option><option>Email Login</option></select>
  <label>Role Select Korun</label><select name="role"><option>Moderator</option><option>Admin</option><option>Rider</option><option>Support</option></select>
  <h3>Permission</h3>
  ${perms.map(p=>`<label class="toggle"><span>${p[1]}</span><input type="checkbox" name="perm_${p[0]}" checked></label>`).join("")}
  <button class="btn btn-pink btn-block" style="margin-top:14px">Moderator Invite Pathan</button>
  <p class="muted">Bangladesh thekeo moderator kaj korte parbe (+880 number diye).</p></form>
  <h3>Team Members (${S.moderators.length})</h3>
  ${S.moderators.map(m=>`<div class="panel"><div class="row-wrap" style="justify-content:space-between">
    <strong style="color:var(--navy)">${esc(m.name)}</strong><span class="status blue">${esc(m.role)}</span></div>
    <div class="muted">${esc(m.phone)} • ${esc(m.login)}<br>Permission: ${Object.entries(m.perms).filter(([,v])=>v).map(([k])=>k).join(", ")||"nai"}</div>
    <div class="row-wrap" style="margin-top:10px">
    <a class="btn btn-wa btn-sm" target="_blank" rel="noopener" href="https://wa.me/${m.phone.replace(/\D/g,"")}?text=${encodeURIComponent("Assalamu alaikum "+m.name+", apnake ROYAL GIFT BOX SA app-e "+m.role+" hisebe invite kora hoyeche.")}">WhatsApp Invite</a>
    <button class="btn btn-danger btn-sm" onclick="removeModerator('${m.id}')">Remove</button></div></div>`).join("")||'<div class="empty">Ekhono moderator add kora hoy nai</div>'}`;
}
function addModerator(e){
  e.preventDefault(); if(!isOwner()){ toast("Shudhu Admin moderator add korte parbe"); return; } const f=new FormData(e.target);
  const perms={}; ["order","product","payview","chat","delivery"].forEach(k=>perms[k]=!!f.get("perm_"+k));
  S.moderators.unshift({id:uid("m"),name:f.get("name"),phone:f.get("code")+f.get("phone"),login:f.get("login"),role:f.get("role"),perms});
  save(); toast("Moderator add hoyeche"); render();
}
function removeModerator(id){ if(!isOwner()){ toast("Shudhu Admin moderator remove korte parbe"); return; } if(confirm("Moderator remove korben?")){S.moderators=S.moderators.filter(m=>m.id!==id);save();render();} }
function adminSettings(){
  if(!isOwner()) return `<div class="empty">Islami Bank, bKash, Nagad shoho sob payment account shudhu Owner Admin handle korbe. Moderator settings dekhte/change korte parbe na.</div>`;
  const s=S.settings;
  return `<form class="panel" onsubmit="saveSettings(event)"><h3>Delivery Charge Settings 🚚</h3>
  ${Object.keys(s.deliverySAR).map(c=>`<label>${c} Delivery Charge (SAR)</label><input name="del_${c}" type="number" min="0" value="${s.deliverySAR[c]}">`).join("")}
  <label>1 SAR = Koto Taka (approx)</label><input name="sarRate" type="number" step="0.1" min="1" value="${s.sarRate}">
  <h3>Islami Bank Account 🏦 (Shudhu Admin)</h3><p class="muted">Islami Bank, bKash, Nagad, Saudi Bank/STC Pay — sob payment account shudhu Owner Admin add/change korbe. Moderator egula dekhte/change korte parbe na; customer shudhu payment korar somoy details dekhbe.</p>
  <label>Account Name</label><input name="islName" value="${esc(s.islami.name)}">
  <label>Account Number</label><input name="islNumber" value="${esc(s.islami.number)}" placeholder="Asol account number bosan">
  <label>Branch</label><input name="islBranch" value="${esc(s.islami.branch)}" placeholder="Branch-er naam">
  <h3>Onno Payment</h3>
  <label>bKash Number</label><input name="bkash" value="${esc(s.bkash)}" placeholder="bKash number">
  <label>Nagad Number</label><input name="nagad" value="${esc(s.nagad)}" placeholder="Nagad number">
  <label>Saudi Bank / STC Pay Details</label><input name="saudiBank" value="${esc(s.saudiBank)}" placeholder="IBAN / STC Pay number">
  <button class="btn btn-pink btn-block" style="margin-top:16px">Settings Save Korun</button>
  <p class="muted">Bank password/PIN kokhono ekhane diben na — shudhu account name, number ar branch.</p></form>
  <div class="panel"><h3>Data Reset</h3><p class="muted">Demo data shoho sob local data muche notun kore shuru hobe.</p>
  <button class="btn btn-danger" onclick="if(confirm('Sob local data reset korben?')){localStorage.removeItem(KEY);location.reload();}">Reset Demo Data</button></div>`;
}
function saveSettings(e){
  e.preventDefault(); if(!isOwner()){ toast("Payment account shudhu Admin handle korbe"); return; } const f=new FormData(e.target);
  Object.keys(S.settings.deliverySAR).forEach(c=>S.settings.deliverySAR[c]=+f.get("del_"+c)||0);
  S.settings.sarRate=+f.get("sarRate")||24.5;
  S.settings.islami={name:f.get("islName"),number:f.get("islNumber"),branch:f.get("islBranch")};
  S.settings.bkash=f.get("bkash"); S.settings.nagad=f.get("nagad"); S.settings.saudiBank=f.get("saudiBank");
  save(); toast("Settings save hoyeche"); render();
}

/* ---------- Help chat ---------- */
function vChat(){
  const pinned = S.orders[0];
  return `<h2 style="color:var(--navy)">Customer Help Chat 💬</h2>
  ${pinned?`<div class="panel"><span class="status">Pinned Order</span> <strong style="color:var(--navy)">${pinned.id}</strong>
  <div class="muted">${esc(pinned.product)} • ${esc(pinned.status)} • Baki ${money(pinned.total-pinned.paid)}</div></div>`:""}
  <div class="panel"><div class="chat-box" id="chatBox">
  ${S.chat.map(m=>`<div class="msg ${m.from==="me"?"me":""}">
    ${m.text?esc(m.text):""}
    ${m.img?`<img src="${m.img}" alt="Chat photo">`:""}
    ${m.voice?`<audio controls src="${m.voice}"></audio>`:""}
    <div class="muted" style="font-size:11px;margin-top:4px">${m.from==="me"?"Apni":"Moderator"} • ${new Date(m.at).toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"})}</div></div>`).join("")}
  </div>
  <form class="chat-input" onsubmit="sendChat(event)">
    <label class="round" style="display:flex;align-items:center;justify-content:center;cursor:pointer" title="Photo pathan">📷
      <input type="file" accept="image/*" hidden onchange="sendChatPhoto(this)"></label>
    <input type="text" id="chatText" placeholder="Message likhun..." autocomplete="off">
    <button type="button" class="round" id="voiceBtn" onclick="toggleVoice()" title="Voice message">🎤</button>
    <button class="round" style="background:var(--pink);color:#fff" title="Pathan">➤</button>
  </form>
  <p class="muted">Phase-1: chat ei browser-e save hoy. Real customer-moderator chat sync-er jonno backend lagbe.</p>
  <a class="btn btn-wa btn-block" target="_blank" rel="noopener" href="${waLink("Assalamu alaikum, amar order niye help lagbe")}">🟢 WhatsApp-e Kotha Bolun</a></div>`;
}
function sendChat(e){
  e.preventDefault();
  const inp=document.getElementById("chatText"), text=inp.value.trim(); if(!text)return;
  S.chat.push({from:"me",text,at:Date.now()}); save(); render();
  setTimeout(()=>{ S.chat.push({from:"mod",text:"Dhonnobad! Apnar message peyechi. Moderator khub shighroi reply dibe In Sha Allah. (Demo auto-reply)",at:Date.now()}); save(); if(view.name==="chat")render(); },900);
}
function sendChatPhoto(input){
  const file=input.files&&input.files[0]; if(!file)return;
  const r=new FileReader(); r.onload=()=>{S.chat.push({from:"me",img:r.result,at:Date.now()});save();render();};
  r.readAsDataURL(file);
}
async function toggleVoice(){
  const btn=document.getElementById("voiceBtn");
  if(recorder && recorder.state==="recording"){ recorder.stop(); return; }
  if(!navigator.mediaDevices || !window.MediaRecorder){ toast("Ei browser-e voice recording support kore na"); return; }
  try{
    const stream=await navigator.mediaDevices.getUserMedia({audio:true});
    recChunks=[]; recorder=new MediaRecorder(stream);
    recorder.ondataavailable=e=>recChunks.push(e.data);
    recorder.onstop=()=>{
      stream.getTracks().forEach(t=>t.stop());
      const url=URL.createObjectURL(new Blob(recChunks,{type:recorder.mimeType||"audio/webm"}));
      S.chat.push({from:"me",voice:url,at:Date.now()}); save(); render();
      toast("Voice message pathano hoyeche (ei session-e shona jabe)");
    };
    recorder.start(); if(btn)btn.textContent="⏹️"; toast("Recording hocche... thamate abar tap korun");
  }catch(e){ toast("Microphone permission pawa jay nai"); }
}

/* ---------- Router ---------- */
function render(){
  document.getElementById("roleChip").textContent=S.role;
  document.querySelectorAll("#bottomNav [data-nav]").forEach(b=>b.classList.toggle("active",b.dataset.nav===view.name));
  const v=view.name;
  app.innerHTML =
    v==="home"?vHome(): v==="catalog"?vCatalog(): v==="offers"?vOffers():
    v==="product"?vProduct(view.param): v==="order"?vOrder(): v==="payment"?vPayment(view.param):
    v==="profile"?vProfile(): v==="myorders"?vMyOrders(): v==="admin"?vAdmin():
    v==="chat"?vChat(): vHome();
}
render();
