"use strict";
/* ROYAL GIFT BOX SA — public app. Data localStorage-e save hoy. */
const WA = "966593481426";
const KEY = "rgb_public_app_v1";
const CATS = ["Flower","Chocolate","Birthday","Watch","Gift Combo","Shirt","T-Shirt","Hoodie","Punjabi"];
const CAT_ICON = {Flower:"💐",Chocolate:"🍫",Birthday:"🎂",Watch:"⌚","Gift Combo":"🎁",Shirt:"👔","T-Shirt":"👕",Hoodie:"🧥",Punjabi:"🕌"};
const CAT_IMG = {Flower:"cat-flower.jpg",Chocolate:"cat-chocolate.jpg",Birthday:"cat-birthday.jpg",Watch:"cat-watch.jpg","Gift Combo":"cat-combo.jpg",Shirt:"cat-shirt.jpg","T-Shirt":"cat-tshirt.jpg",Hoodie:"cat-hoodie.jpg",Punjabi:"cat-punjabi.jpg"};
const CAT_BG = {Flower:"#ffe4ef",Chocolate:"#f3e2d3",Birthday:"#ffe9d6",Watch:"#e3e9f7","Gift Combo":"#ffe0ee",Shirt:"#e0eefb","T-Shirt":"#e6f7ee",Hoodie:"#efe6fb",Punjabi:"#e8f6ec"};
const STATUSES = ["Confirmed","Packing","Rider Niyeche","On Delivery","Delivered"];
/* Bangladesh-er 64 jela (customer district selector) */
const BD_DISTRICTS = [["Bagerhat","বাগেরহাট"],["Bandarban","বান্দরবান"],["Barguna","বরগুনা"],["Barishal","বরিশাল"],["Bhola","ভোলা"],["Bogura","বগুড়া"],["Brahmanbaria","ব্রাহ্মণবাড়িয়া"],["Chandpur","চাঁদপুর"],["Chapai Nawabganj","চাঁপাইনবাবগঞ্জ"],["Chattogram","চট্টগ্রাম"],["Chuadanga","চুয়াডাঙ্গা"],["Cox's Bazar","কক্সবাজার"],["Cumilla","কুমিল্লা"],["Dhaka","ঢাকা"],["Dinajpur","দিনাজপুর"],["Faridpur","ফরিদপুর"],["Feni","ফেনী"],["Gaibandha","গাইবান্ধা"],["Gazipur","গাজীপুর"],["Gopalganj","গোপালগঞ্জ"],["Habiganj","হবিগঞ্জ"],["Jamalpur","জামালপুর"],["Jashore","যশোর"],["Jhalokati","ঝালকাঠি"],["Jhenaidah","ঝিনাইদহ"],["Joypurhat","জয়পুরহাট"],["Khagrachhari","খাগড়াছড়ি"],["Khulna","খুলনা"],["Kishoreganj","কিশোরগঞ্জ"],["Kurigram","কুড়িগ্রাম"],["Kushtia","কুষ্টিয়া"],["Lakshmipur","লক্ষ্মীপুর"],["Lalmonirhat","লালমনিরহাট"],["Madaripur","মাদারীপুর"],["Magura","মাগুরা"],["Manikganj","মানিকগঞ্জ"],["Meherpur","মেহেরপুর"],["Moulvibazar","মৌলভীবাজার"],["Munshiganj","মুন্সীগঞ্জ"],["Mymensingh","ময়মনসিংহ"],["Naogaon","নওগাঁ"],["Narail","নড়াইল"],["Narayanganj","নারায়ণগঞ্জ"],["Narsingdi","নরসিংদী"],["Natore","নাটোর"],["Netrokona","নেত্রকোণা"],["Nilphamari","নীলফামারী"],["Noakhali","নোয়াখালী"],["Pabna","পাবনা"],["Panchagarh","পঞ্চগড়"],["Patuakhali","পটুয়াখালী"],["Pirojpur","পিরোজপুর"],["Rajbari","রাজবাড়ী"],["Rajshahi","রাজশাহী"],["Rangamati","রাঙ্গামাটি"],["Rangpur","রংপুর"],["Satkhira","সাতক্ষীরা"],["Shariatpur","শরীয়তপুর"],["Sherpur","শেরপুর"],["Sirajganj","সিরাজগঞ্জ"],["Sunamganj","সুনামগঞ্জ"],["Sylhet","সিলেট"],["Tangail","টাঙ্গাইল"],["Thakurgaon","ঠাকুরগাঁও"]];
/* Saudi city list (receiver city; Riyadh chara sob Out of Riyadh filter-e jabe) */
const SAUDI_CITIES = ["Riyadh","Jeddah","Makkah","Madinah","Dammam","Khobar","Dhahran","Jubail","Al Kharj","Taif","Tabuk","Abha","Khamis Mushait","Hail","Buraidah (Qassim)","Unaizah","Yanbu","Al Hofuf (Al-Ahsa)","Najran","Jizan","Arar","Sakaka","Al Bahah","Al Qurayyat","Hafr Al Batin"];
/* Order payment-e shudhu ei 3 app (Mahmud-er spec) */
const PAY_METHODS_3 = ["bKash","Nagad","Rocket"];
const todayISO = () => new Date().toISOString().slice(0,10);
const uid = p => p + "-" + Math.random().toString(36).slice(2,7).toUpperCase();
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const money = n => "৳" + Number(n||0).toLocaleString("en-US");

function seedProducts(){
  const rows = [
    ["Rose Flower Bouquet","Flower",1450,59,1850,"12 ta premium red rose, fresh baby's breath shoho sundor wrap. Priyo manusher jonno perfect surprise.",["Fresh Rose Bouquet (12 Pcs)","Premium Wrap","Greeting Card"],["Birthday","Anniversary","Love"],320],
    ["Chocolate Box","Chocolate",1250,49,1600,"Imported chocolate-er premium box, misti muhurter jonno.",["Premium Chocolate (16 Pcs)","Royal Gift Box Packing","Greeting Card"],["Birthday","Love","Eid"],300],
    ["Birthday Combo","Birthday",2450,89,3200,"Cake, flower ar gift box ek sathe — birthday surprise-er jonno best combo.",["Birthday Cake","Fresh Flower","Gift Box","Greeting Card"],["Birthday"],350],
    ["Luxury Watch","Watch",3850,139,4600,"Elegant watch premium gift box packing-e. Baba/bhai/husband-er jonno.",["Luxury Watch","Premium Gift Box","Greeting Card"],["Birthday","Anniversary","Eid"],330],
    ["Royal Surprise Gift Combo","Gift Combo",2450,99,3200,"Priyo manusher jonno premium surprise gift. Sundor packing, fresh flower ar misti chocolate diye sajano.",["Fresh Rose Bouquet","Premium Chocolate Box","Greeting Card","Royal Gift Box Packing"],["Birthday","Anniversary","Love","Sorry","Eid"],340],
    ["Premium Shirt Gift","Shirt",1650,65,2100,"Smart premium shirt sundor gift packing-e.",["Premium Shirt","Gift Packing","Greeting Card"],["Birthday","Eid"],310],
    ["Pink Rose Special","Flower",1750,69,2200,"Pink rose-er soft romantic bouquet.",["Pink Rose (12 Pcs)","Premium Wrap","Greeting Card"],["Anniversary","Love","Sorry"],325],
    ["Choco Flower Combo","Gift Combo",1950,79,2500,"Chocolate ar flower ek sathe, choto surprise-er jonno perfect.",["Chocolate Box","Fresh Flower","Greeting Card"],["Birthday","Love"],315],
    ["Eid Special Gift Box","Gift Combo",2850,115,3500,"Eid-e priyo manusher jonno special gift box.",["Gift Box","Chocolate","Greeting Card","Premium Packing"],["Eid"],345],
    ["Anniversary Love Box","Gift Combo",2650,105,3300,"Anniversary-te bhalobashar surprise box.",["Rose Bouquet","Chocolate","Love Card","Gift Box"],["Anniversary","Love"],335],
    ["Classic Watch + Wallet","Watch",4250,159,5100,"Watch ar wallet combo, premium look.",["Classic Watch","Wallet","Gift Box"],["Birthday","Eid"],350],
    ["Birthday Cake + Balloon","Birthday",1850,75,2350,"Cake ar balloon diye birthday celebration sajan.",["Birthday Cake","Balloon Set","Greeting Card"],["Birthday"],305]
  ];
  const SUBS=["12 Red Roses • Premium Wrap","16 Pcs • Imported Choco","Cake + Gift + Card","Elegant • Gift Box Packing"];
  const IMGS=["prod-rose.jpg","prod-chocolate.jpg","prod-birthday.jpg","prod-watch.jpg"];
  return rows.map((r,i)=>({id:"p"+(i+1),name:r[0],sub:SUBS[i]||"",cat:r[1],price:r[2],sar:r[3],old:r[4],desc:r[5],includes:r[6],occasion:r[7],hue:r[8],img:IMGS[i]||"",stock:20,hidden:false,best:i<4,rating:(4.7+(i%3)*0.1).toFixed(1),orders:80+i*13}));
}
function seedState(){
  const t = todayISO();
  return {
    products: seedProducts(),
    offers: [
      {id:"o1",title:"20% OFF",sub:"Sob Gift Combo-te",code:"ROYAL20",pct:20,expiry:"Limited time"},
      {id:"o2",title:"Free Delivery",sub:"Riyadh-e ৳2,000+ Order-e",code:"FREEDEL",pct:0,expiry:"Limited time"},
      {id:"o3",title:"Birthday Special",sub:"Cake + Flower Combo-te 15% OFF",code:"BIRTHDAY15",pct:15,expiry:"Limited time"},
      {id:"o5",title:"Eid Offer",sub:"Priyo Manusher Jonno Special Gift",code:"EID10",pct:10,expiry:"Eid porjonto"},
      {id:"o4",title:"Probashi Offer",sub:"Bangladesh Theke Saudi-te Gift Pathale Extra Discount",code:"PROBASHI10",pct:10,expiry:"Limited time"}
    ],
    orders: [], /* demo order customer/admin karo screen-ei dekhabe na */
    moderators: [],
    settings: {
      deliverySAR:{Riyadh:15,Jeddah:25,Dammam:25,Khobar:25,Makkah:25,Madinah:25,Onno:35,OutOfRiyadh:35},
      sarRate:24.5,
      islami:{name:"ROYAL GIFT BOX SA",number:"",branch:""},
      bkash:"", nagad:"", rocket:"", saudiBank:"",
      supabase:{url:"",anonKey:""}, deliveryConfirmed:false
    },
    user:null, savedReceiver:null, role:"Customer",
    favs:[], cart:[],
    chat:[{from:"bot",text:"Assalamu alaikum! Ami ROYAL Assistant 🎁 Gift, dam, delivery ba payment niye jekono proshno korun — ami ekhoni answer dicchi. Moderator-o achen, dorkar hole WhatsApp-e kotha bolte parben.",at:Date.now()}]
  };
}
let S;
try{ S = JSON.parse(localStorage.getItem(KEY)) || seedState(); }catch(e){ S = seedState(); }
if(!Array.isArray(S.favs)) S.favs=[];
if(!Array.isArray(S.cart)) S.cart=[];
S.cart=S.cart.filter(c=>c&&c.id&&+c.qty>0).map(c=>({id:String(c.id),qty:Math.max(1,parseInt(c.qty,10)||1),name:c.name||"",price:+c.price||0,sar:+c.sar||0,img:c.img||"",cat:c.cat||""}));
if(!Array.isArray(S.moderators)) S.moderators=[];
S.settings = S.settings || {};
if(!S.settings.supabase) S.settings.supabase = {url:"",anonKey:""};
if(S.settings.rocket===undefined) S.settings.rocket="";
if(!S.settings.deliverySAR) S.settings.deliverySAR={Riyadh:15,OutOfRiyadh:35,Onno:35};
/* Seed delivery charge example chilo — Owner Settings save / backend delivery_confirmed na ashle charge pending dekhabe */
if(!S.settings.chargeConfirmV2){ S.settings.deliveryConfirmed=false; S.settings.chargeConfirmV2=true; }
if(!S.backend) S.backend = {lastSync:"",lastResult:"",counts:{}};
S.moderators.forEach(m=>{ if(!m.email) m.email=""; if(!m.status) m.status="active"; if(!m.perms) m.perms={}; if(!m.login) m.login="Email Login"; });
S.orders = (Array.isArray(S.orders)?S.orders:[]).filter(o=>o && !o.demo); /* purono demo order muche fela */
if(!Array.isArray(S.chat)) S.chat=[];
S.chat = S.chat.filter(m=>!(m && m.text==="Dhonnobad! Apnar message peyechi. Moderator khub shighroi reply dibe In Sha Allah."));
S.chat.forEach(m=>{ if(m && m.from==="mod" && /ROYAL GIFT BOX SA theke bolchi/.test(m.text||"")) m.from="bot"; });
S.orders.forEach(o=>{ if(!o.readyPhoto) o.readyPhoto=""; if(!o.deliveryPhoto) o.deliveryPhoto=o.photo||""; o.photo=o.deliveryPhoto; });
/* Login-based role: UI theke Admin neya jabe na. Supabase session na thakle staff role thakbe na. */
try{ if(!sessionStorage.getItem("rgb_sb_token")){ S.role="Customer"; S.isOwner=false; } }catch(e){ S.role="Customer"; S.isOwner=false; }
if(!["Customer","Admin","Moderator","Staff","Rider","Support"].includes(S.role)) S.role="Customer";
/* First-screen mockup migration: real cropped photos + exact names/prices */
(function(){const M={p1:["Rose Flower Bouquet",1450,59,"12 Red Roses • Premium Wrap","prod-rose.jpg"],p2:["Chocolate Box",1250,49,"16 Pcs • Imported Choco","prod-chocolate.jpg"],p3:["Birthday Combo",2450,89,"Cake + Gift + Card","prod-birthday.jpg"],p4:["Luxury Watch",3850,139,"Elegant • Gift Box Packing","prod-watch.jpg"]};
const OLD=["Rose Flower Bouquet","Chocolate Box Premium","Birthday Surprise Combo","Luxury Watch Gift","Chocolate Box","Birthday Combo","Luxury Watch"];
(S.products||[]).forEach(pr=>{const m=M[pr.id];if(m&&OLD.includes(pr.name)){pr.name=m[0];pr.price=m[1];pr.sar=m[2];pr.sub=m[3];if(!pr.img)pr.img=m[4];}});})();
(S.offers||[]).forEach(o=>{ if(o.active===undefined) o.active=true; if(!o.theme) o.theme={ROYAL20:"hero",FREEDEL:"light",BIRTHDAY15:"pink",EID10:"navy",PROBASHI10:"world"}[String(o.code||"").toUpperCase()]||"light"; });
if(Array.isArray(S.offers) && !S.offers.some(o=>o.code==="EID10")) S.offers.splice(3,0,{id:"o5",title:"Eid Offer",sub:"Priyo Manusher Jonno Special Gift",code:"EID10",pct:10,expiry:"Eid porjonto"});
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){ toast("Storage full — boro photo komiye try korun"); } }
save();

let view = {name:"home"}, catalogCat = "All", catalogQ = "", catalogSort = "popular", adminTab = "dashboard";
let filters = {occasion:"All", price:"all", inStock:false, best:false};
let draftFilters = null, filterOpen = false;
let pendingOrder = null, payMode = "advance", authMode = "login", myBackendOrders = [], myOrdersLoadedFor = "", myOrdersLoading = false, recorder = null, recChunks = [], deliveryFilter = "Sob", adminCityFilter = "All", adminDateFilter = "", adminStatusFilter = "All", adminOrdersLoadedFor = "", adminOrdersLoading = false, appUsersState = {loadedFor:"",loading:false,data:null,error:"",visitsMissing:false}, editingOfferId = "", payMethodSel = "bKash", adminChatState = {loadedFor:"",loading:false,rows:null,error:""}, adminChatThread = "", myChatLoadedFor = "";
const app = document.getElementById("app");

/* ---------- Bangla / English language ---------- */
let LANG = "en"; /* Mahmud: customer link open korle English first */
try{ LANG = localStorage.getItem("rgb_lang") || "en"; }catch(e){}
if(!["bn","en"].includes(LANG)){ LANG="en"; try{localStorage.setItem("rgb_lang","en");}catch(e){} }
const T = {
bn:{home:"হোম",navOrder:"অর্ডার",catalog:"ক্যাটালগ",offer:"অফার",profile:"প্রোফাইল",search:"গিফট খুঁজুন...",filter:"ফিল্টার",
heroKicker:"— রিয়াদে বাংলাদেশিদের জন্য —",hero1:"সৌদিতে",hero2:"সারপ্রাইজ গিফট",hero3:"পাঠান",
heroSub:"রিয়াদ থেকে প্রিয় মানুষের কাছে,<br>একই দিনে ডেলিভারি",orderNow:"এখানে অর্ডার করুন",fast:"দ্রুত ডেলিভারি",cod:"ক্যাশ অন ডেলিভারি",waOrder:"WhatsApp অর্ডার",viewProduct:"প্রোডাক্ট দেখুন",
popular:"জনপ্রিয় গিফট",seeAll:"সব দেখুন",offerCard:"অফার কার্ড",allOffers:"সব অফার",coupon:"কুপন কোড",copy:"কপি",valid:"মেয়াদ",
orderToday:"আজই অর্ডার করুন",offerOrder:"অফার নিতে অর্ডার করুন",limited:"— সীমিত সময় —",
catFlower:"ফুল",catChocolate:"চকলেট",catBirthday:"জন্মদিন",catWatch:"ঘড়ি",catGiftCombo:"গিফট কম্বো",catShirt:"শার্ট",catTShirt:"টি-শার্ট",catHoodie:"হুডি",catPunjabi:"পাঞ্জাবি",catAll:"সব",
productCatalog:"প্রোডাক্ট ক্যাটালগ",sortPopular:"জনপ্রিয়",sortLow:"দাম কম → বেশি",sortHigh:"দাম বেশি → কম",noProduct:"কোনো প্রোডাক্ট পাওয়া যায়নি",
productDetails:"প্রোডাক্টের বিবরণ",bestSeller:"বেস্ট সেলার",inStock:"স্টকে আছে",outStock:"স্টক শেষ",premium:"প্রিমিয়াম",desc:"প্রোডাক্টের বিবরণ",
includes:"কী কী থাকবে",occasion:"উপলক্ষ",deliveryInfo:"ডেলিভারি তথ্য",deliveryCity:"ডেলিভারি শহর",deliveryTime:"ডেলিভারি সময়",sameDay:"একই দিনে (রাত ৮টার আগে অর্ডার)",deliveryCharge:"ডেলিভারি চার্জ",
qty:"পরিমাণ",onlyLeft:"মাত্র",left:"টি বাকি",addons:"অ্যাড-অন অপশন",addonSearch:"অ্যাড-অন প্রোডাক্ট খুঁজুন...",addonAllCats:"সব ক্যাটাগরির প্রোডাক্ট থেকে বেছে নিন",addonNone:"অন্য প্রোডাক্ট নেই",orderForm:"অর্ডার ফর্ম",subtotal:"সাবটোটাল",delNote:"ডেলিভারি চার্জ শহর অনুযায়ী পেমেন্ট পেজে যোগ হবে।",
senderInfo:"কাস্টমারের তথ্য",senderName:"কাস্টমারের নাম",senderPhone:"কাস্টমারের ফোন / WhatsApp",receiverInfo:"প্রাপকের তথ্য",receiverName:"প্রাপকের নাম",receiverPhone:"প্রাপকের ফোন / WhatsApp",
city:"সৌদির শহর (রিসিভার যেখানে থাকেন)",address:"ঠিকানা (বাসা / বিল্ডিং / রাস্তা / এলাকা)",date:"ডেলিভারির তারিখ",time:"ডেলিভারির সময়",cardMsg:"কার্ড মেসেজ",cardPh:"প্রিয় মানুষের জন্য মেসেজ লিখুন...",
couponLabel:"কুপন কোড (থাকলে)",saveAddr:"প্রাপকের ঠিকানা সেভ করে রাখুন",confirmPay:"অর্ডার ও পেমেন্ট কনফার্ম করুন",
payment:"পেমেন্ট করুন",orderSummary:"অর্ডার সামারি",item:"আইটেম",productPrice:"প্রোডাক্টের দাম",total:"মোট",advancePaid:"অগ্রিম পরিশোধিত",baki:"বাকি আছে",
advanceAmt:"অগ্রিমের পরিমাণ",halfAdvance:"৫০% অগ্রিম",fullPay:"সম্পূর্ণ পেমেন্ট",payMethod:"পেমেন্ট মাধ্যম",selected:"নির্বাচিত",
uploadShot:"পেমেন্ট স্ক্রিনশট / TrxID দিন",upload:"আপলোড",trx:"TrxID / লেনদেন আইডি",trxPh:"TrxID লিখুন",confirmPayment:"পেমেন্ট কনফার্ম করুন",
bakiConfirm:"বাকি পেমেন্ট কনফার্ম করুন",verifyNote:"পেমেন্ট যাচাই হলে অর্ডার কনফার্ম হবে",verifyBaki:"পেমেন্ট যাচাই হলে <b>সম্পূর্ণ পরিশোধ</b> রসিদ পাবেন",
waSend:"WhatsApp-এ অর্ডার + পেমেন্ট তথ্য পাঠান",fullPaid:"সম্পূর্ণ পরিশোধিত",fullPaidNote:"পেমেন্ট সম্পূর্ণ। ধন্যবাদ!",waSendOrder:"WhatsApp-এ অর্ডার পাঠান",
deliveredTitle:"ডেলিভারি হয়েছে",photoProof:"ডেলিভারি ফটো প্রুফ",bakiNote:"বাকি টাকা এখন <b>পেমেন্ট করুন</b>",receiver:"প্রাপক",
bankPay:"ব্যাংক পেমেন্ট",bdPay:"বাংলাদেশ থেকে পেমেন্ট",sarPay:"SAR পেমেন্ট",codSub:"ডেলিভারির সময় পেমেন্ট",payShotNote:"পেমেন্ট করে স্ক্রিনশট / TrxID দিন",
account:"কাস্টমার অ্যাকাউন্ট",accountType:"অ্যাকাউন্ট টাইপ",loginSignup:"লগইন / সাইন আপ",phoneLogin:"ফোন নম্বর দিয়ে লগইন করুন",yourName:"আপনার নাম",namePh:"নাম লিখুন",
mobile:"মোবাইল / WhatsApp নম্বর",otpVerify:"লগইন / OTP যাচাই",or:"বা",google:"Google দিয়ে চালিয়ে যান",myOrders:"আমার অর্ডার",help:"সাহায্য",helpChat:"হেল্প চ্যাট",
savedAddr:"সেভ করা প্রাপকের ঠিকানা",logout:"লগআউট",greeting:"আসসালামু আলাইকুম",roleNote:"Customer, Admin বা Moderator হিসেবে অ্যাপ ব্যবহার করুন।",
noOrder:"এখনো কোনো অর্ডার নেই",loginNote:"লগইন করলে আপনার অর্ডার প্যানেল আলাদা দেখাবে।",tracking:"ডেলিভারি ট্র্যাকিং",paid:"পরিশোধিত",bakiShort:"বাকি",payNow:"পেমেন্ট করুন",bakiPayNow:"বাকি পেমেন্ট করুন",
dashboard:"ড্যাশবোর্ড",orders:"অর্ডারসমূহ",delivery:"ডেলিভারি",products:"প্রোডাক্টসমূহ",offers:"অফারসমূহ",moderator:"মডারেটর",settings:"সেটিংস",chat:"চ্যাট",
todayDelivery:"আজকের ডেলিভারি",pending:"বাকি আছে",delivered:"ডেলিভারি হয়েছে",deliverySystem:"ডেলিভারি সিস্টেম",deliveryMgmt:"ডেলিভারি ম্যানেজমেন্ট",
stConfirmed:"নিশ্চিত",stPacking:"প্যাকিং",stRider:"রাইডার নিয়েছে",stOnDelivery:"ডেলিভারিতে আছে",stDelivered:"ডেলিভারি হয়েছে",
psUnpaid:"অপরিশোধিত",psAdvance:"অগ্রিম পরিশোধিত",psFull:"সম্পূর্ণ পরিশোধিত",
trustFast:"দ্রুত ডেলিভারি",trustFastSub:"রিয়াদে একই দিনে",trustCod:"bKash • Nagad • Rocket",trustCodSub:"নিরাপদ পেমেন্ট",trustWa:"WhatsApp অর্ডার",trustWaSub:"সহজ অর্ডার",
selectProduct:"আগে প্রোডাক্ট সিলেক্ট করুন",viewCatalog:"ক্যাটালগ দেখুন",copied:"কপি হয়েছে",langName:"বাংলা"},
en:{home:"Home",navOrder:"Order",catalog:"Catalog",offer:"Offer",profile:"Profile",search:"Search gifts...",filter:"Filter",
heroKicker:"— FOR BANGLADESHI IN RIYADH —",hero1:"Saudi-te",hero2:"Surprise Gift",hero3:"Pathan",
heroSub:"From Riyadh to your loved one,<br>same day delivery",orderNow:"Order Here",fast:"Fast Delivery",cod:"Cash on Delivery",waOrder:"WhatsApp Order",viewProduct:"View Product",
popular:"Popular Gift",seeAll:"See All",offerCard:"Offer Card",allOffers:"All Offers",coupon:"Coupon Code",copy:"Copy",valid:"Valid",
orderToday:"Order Today",offerOrder:"Order to Get Offer",limited:"— LIMITED TIME —",
catFlower:"Flower",catChocolate:"Chocolate",catBirthday:"Birthday",catWatch:"Watch",catGiftCombo:"Gift Combo",catShirt:"Shirt",catTShirt:"T-Shirt",catHoodie:"Hoodie",catPunjabi:"Punjabi",catAll:"All",
productCatalog:"Product Catalog",sortPopular:"Popular",sortLow:"Price Low → High",sortHigh:"Price High → Low",noProduct:"No product found",
productDetails:"Product Details",bestSeller:"BEST SELLER",inStock:"In Stock",outStock:"Out of Stock",premium:"Premium",desc:"Description",
includes:"What's Included",occasion:"Occasion",deliveryInfo:"Delivery Info",deliveryCity:"Delivery City",deliveryTime:"Delivery Time",sameDay:"Same Day (Order by 8 PM)",deliveryCharge:"Delivery Charge",
qty:"Quantity",onlyLeft:"Only",left:"left",addons:"Add-On Options",addonSearch:"Search add-on product...",addonAllCats:"Choose from all category products",addonNone:"No other product",orderForm:"Order Form",subtotal:"Subtotal",delNote:"Delivery charge will be added on the payment page by city.",
senderInfo:"Customer Information",senderName:"Customer Name",senderPhone:"Customer Phone / WhatsApp",receiverInfo:"Receiver Information",receiverName:"Receiver Name",receiverPhone:"Receiver Phone / WhatsApp",
city:"Saudi City (where receiver lives)",address:"Address (House / Building / Street / Area)",date:"Delivery Date",time:"Delivery Time",cardMsg:"Card Message",cardPh:"Write a message for your loved one...",
couponLabel:"Coupon Code (if any)",saveAddr:"Save receiver address",confirmPay:"Confirm Order & Payment",
payment:"Make Payment",orderSummary:"Order Summary",item:"Item",productPrice:"Product Price",total:"Total",advancePaid:"Advance Paid",baki:"Remaining",
advanceAmt:"Advance Amount",halfAdvance:"50% Advance",fullPay:"Full Payment",payMethod:"Payment Method",selected:"Selected",
uploadShot:"Give Payment Screenshot / TrxID",upload:"Upload",trx:"TrxID / Transaction ID",trxPh:"Write TrxID",confirmPayment:"Confirm Payment",
bakiConfirm:"Confirm Remaining Payment",verifyNote:"Order will be confirmed after payment verification",verifyBaki:"You will get a <b>Full Paid</b> receipt after verification",
waSend:"Send Order + Payment Info on WhatsApp",fullPaid:"Full Paid",fullPaidNote:"Payment complete. Thank you!",waSendOrder:"Send Order on WhatsApp",
deliveredTitle:"Delivery Done",photoProof:"Delivery Photo Proof",bakiNote:"Please <b>pay the remaining amount</b> now",receiver:"Receiver",
bankPay:"Bank payment",bdPay:"Payment from Bangladesh",sarPay:"SAR payment",codSub:"Pay at delivery time",payShotNote:"Pay and give screenshot / TrxID",
account:"Customer Account",accountType:"Account Type",loginSignup:"Login / Sign Up",phoneLogin:"Login with phone number",yourName:"Your Name",namePh:"Write your name",
mobile:"Mobile / WhatsApp Number",otpVerify:"Login / OTP Verify",or:"or",google:"Continue with Google",myOrders:"My Orders",help:"Help",helpChat:"Help Chat",
savedAddr:"Saved Receiver Address",logout:"Logout",greeting:"Assalamu alaikum",roleNote:"Use the app as Customer, Admin or Moderator.",
noOrder:"No orders yet",loginNote:"Login to see your own order panel.",tracking:"Delivery Tracking",paid:"Paid",bakiShort:"Remaining",payNow:"Pay Now",bakiPayNow:"Pay Remaining",
dashboard:"Dashboard",orders:"Orders",delivery:"Delivery",products:"Products",offers:"Offers",moderator:"Moderator",settings:"Settings",chat:"Chat",
todayDelivery:"Today's Delivery",pending:"Pending",delivered:"Delivered",deliverySystem:"Delivery System",deliveryMgmt:"Delivery Management",
stConfirmed:"Confirmed",stPacking:"Packing",stRider:"Rider Picked Up",stOnDelivery:"On Delivery",stDelivered:"Delivered",
psUnpaid:"Unpaid",psAdvance:"Advance Paid",psFull:"Full Paid",
trustFast:"Fast Delivery",trustFastSub:"Same day in Riyadh",trustCod:"bKash • Nagad • Rocket",trustCodSub:"Safe payment",trustWa:"WhatsApp Order",trustWaSub:"Easy ordering",
selectProduct:"Please select a product first",viewCatalog:"View Catalog",copied:"Copied",langName:"English"}
};

Object.assign(T.bn,{filterTitle:"ফিল্টার",category:"ক্যাটাগরি",occasionF:"উপলক্ষ",priceRange:"দামের রেঞ্জ",priceAll:"সব দাম",
priceUnder:"৳1,500 এর নিচে",priceMid:"৳1,500 – 2,500",priceOver:"৳2,500 এর বেশি",sortBy:"সাজান",inStockOnly:"শুধু স্টকে আছে",
bestOnly:"শুধু বেস্ট সেলার",reset:"রিসেট",showResults:"ফলাফল দেখুন",results:"টি প্রোডাক্ট",clearAll:"সব মুছুন",
occBirthday:"জন্মদিন",occAnniversary:"বিবাহবার্ষিকী",occLove:"ভালোবাসা",occEid:"ঈদ",occSorry:"সরি",
team:"টিম / স্টাফ",teamAdd:"টিম মেম্বার যোগ করুন",staffName:"নাম",staffEmail:"ইমেইল (Supabase লগইনের জন্য)",
staffRole:"রোল",staffStatus:"স্ট্যাটাস",active:"সক্রিয়",inactive:"নিষ্ক্রিয়",remove:"সরান",teamMembers:"টিম মেম্বার",
supabaseTitle:"Supabase কানেকশন",supabaseNote:"আপনার existing Supabase project connect করা আছে — real product live load হবে। Order/Staff/Payment backend-এর জন্য ছোট add-on SQL একবার run করতে হবে।",
sbUrl:"Supabase Project URL",sbAnon:"Supabase anon / public key",sbSave:"Supabase সেভ করুন",sbSync:"Supabase থেকে Sync করুন",
sbConnected:"Supabase সেভ করা আছে",sbNotConnected:"Supabase এখনো connect করা হয়নি",sbOwnerLogin:"Owner Supabase লগইন (sync-এর জন্য)",
sbSignIn:"Supabase-এ লগইন করুন",sbSignedIn:"Supabase লগইন করা আছে",sbWarn:"service_role key কখনো অ্যাপে দেবেন না — শুধু anon/public key দিন।",
backendSync:"ব্যাকএন্ড Sync (Supabase)",backendPull:"Supabase থেকে Pull করুন",backendPush:"Local Offer Push করুন",backendConnected:"Backend connect করা আছে",backendNotConnected:"Backend connect করা হয়নি — Admin → Team থেকে URL + anon key বসান",backendSignedIn:"Supabase লগইন করা আছে",backendNotSignedIn:"Supabase লগইন করা নেই (sync-এর জন্য লগইন করুন)",backendLast:"শেষ sync",backendNever:"এখনো sync হয়নি",
backendAddonNote:"✅ Existing products live-connect হয়েছে। Order/Staff/Payment backend-এর জন্য supabase-setup.sql (safe add-on) একবার run করে Owner Auth login করুন — existing products/orders/staff/settings table-এ হাত পড়বে না।",payOwnerOnly:"পেমেন্ট অ্যাকাউন্ট (bKash, Nagad, Rocket, Islami Bank, STC Pay) শুধু Owner Admin-ই handle করবে — Admin/Moderator/Staff কেউ Settings দেখতে বা পেমেন্ট স্ট্যাটাস বদলাতে পারবে না।"});
Object.assign(T.en,{filterTitle:"Filters",category:"Category",occasionF:"Occasion",priceRange:"Price Range",priceAll:"All Prices",
priceUnder:"Under ৳1,500",priceMid:"৳1,500 – 2,500",priceOver:"Over ৳2,500",sortBy:"Sort By",inStockOnly:"In stock only",
bestOnly:"Best seller only",reset:"Reset",showResults:"Show Results",results:"products",clearAll:"Clear all",
occBirthday:"Birthday",occAnniversary:"Anniversary",occLove:"Love",occEid:"Eid",occSorry:"Sorry",
team:"Team / Staff",teamAdd:"Add Team Member",staffName:"Name",staffEmail:"Email (for Supabase login)",
staffRole:"Role",staffStatus:"Status",active:"Active",inactive:"Inactive",remove:"Remove",teamMembers:"Team Members",
supabaseTitle:"Supabase Connection",supabaseNote:"Your existing Supabase project is connected — real products load live. Order/Staff/Payment backend needs the small add-on SQL run once.",
sbUrl:"Supabase Project URL",sbAnon:"Supabase anon / public key",sbSave:"Save Supabase",sbSync:"Sync from Supabase",
sbConnected:"Supabase saved",sbNotConnected:"Supabase not connected yet",sbOwnerLogin:"Owner Supabase login (for sync)",
sbSignIn:"Sign in to Supabase",sbSignedIn:"Signed in to Supabase",sbWarn:"Never put the service_role key in the app — anon/public key only.",
backendSync:"Backend Sync (Supabase)",backendPull:"Pull from Supabase",backendPush:"Push Local Offers",backendConnected:"Backend connected",backendNotConnected:"Backend not connected — add URL + anon key in Admin → Team",backendSignedIn:"Signed in to Supabase",backendNotSignedIn:"Not signed in to Supabase (sign in to sync)",backendLast:"Last sync",backendNever:"No sync yet",
backendAddonNote:"✅ Existing products are live-connected. For Order/Staff/Payment backend, run supabase-setup.sql (safe add-on) once and sign in as Owner — existing products/orders/staff/settings tables are untouched.",payOwnerOnly:"Payment accounts (bKash, Nagad, Rocket, Islami Bank, STC Pay) are handled by the Owner Admin only — Admin/Moderator/Staff cannot see Settings or change payment status."});
Object.assign(T.bn,{loginIdPh:"ইউজারনেম, ইমেইল বা মোবাইল নম্বর",password:"পাসওয়ার্ড",logIn:"লগ ইন",forgotPass:"পাসওয়ার্ড ভুলে গেছেন?",
createAccount:"নতুন অ্যাকাউন্ট তৈরি করুন",signUp:"সাইন আপ",fullName:"পুরো নাম",emailAddr:"ইমেইল ঠিকানা",
alreadyAccount:"ইতিমধ্যে অ্যাকাউন্ট আছে?",guestBrowse:"অতিথি হিসেবে কেনাকাটা করুন",resetPass:"পাসওয়ার্ড রিসেট লিংক পাঠান",
backToLogin:"লগ ইনে ফিরুন",adminPanel:"অ্যাডমিন প্যানেল",myAccount:"আমার অ্যাকাউন্ট"});
Object.assign(T.bn,{deliveryDetails:"ডেলিভারি বিস্তারিত",comboReady:"কম্বো রেডি",comboReadyPhoto:"কম্বো রেডি ফটো",deliveryPhoto:"ডেলিভারি ফটো",
photoNotAdded:"ফটো এখনো যোগ করা হয়নি",paymentSummary:"পেমেন্ট সামারি",bakiPayTitle:"বাকি টাকা এখন <b>পেমেন্ট করুন</b>",
sendMoney:"Send Money",bankAccount:"ব্যাংক অ্যাকাউন্ট",accountName:"অ্যাকাউন্টের নাম",accountNo:"অ্যাকাউন্ট নম্বর",branchName:"শাখা",
numberLabel:"নম্বর",notAddedYet:"অ্যাডমিন এখনো যোগ করেননি",loginToSeeOrders:"আপনার অর্ডার দেখতে লগ ইন করুন",
waHelp:"WhatsApp-এ সাহায্য নিন",orderNotFound:"অর্ডার পাওয়া যায়নি",loadingOrders:"আপনার অর্ডার লোড হচ্ছে..."});
Object.assign(T.en,{deliveryDetails:"Delivery Details",comboReady:"Combo Ready",comboReadyPhoto:"Combo Ready Photo",deliveryPhoto:"Delivery Photo",
photoNotAdded:"Photo ekhono add kora hoy nai",paymentSummary:"Payment Summary",bakiPayTitle:"Baki taka ekhon <b>payment korun</b>",
sendMoney:"Send Money",bankAccount:"Bank Account",accountName:"Account Name",accountNo:"Account No",branchName:"Branch",
numberLabel:"Number",notAddedYet:"Admin has not added this yet",loginToSeeOrders:"Log in to see your orders",
waHelp:"WhatsApp-e Help Chan",orderNotFound:"Order not found",loadingOrders:"Loading your orders..."});
Object.assign(T.en,{loginIdPh:"Username, email or mobile number",password:"Password",logIn:"Log in",forgotPass:"Forgot password?",
createAccount:"Create new account",signUp:"Sign up",fullName:"Full name",emailAddr:"Email address",
alreadyAccount:"Already have an account?",guestBrowse:"Continue as guest",resetPass:"Send password reset link",
backToLogin:"Back to log in",adminPanel:"Admin Panel",myAccount:"My Account"});
Object.assign(T.bn,{riyadh:"রিয়াদ",outOfRiyadh:"রিয়াদের বাইরে",allOrders:"সব অর্ডার",searchByDate:"তারিখ দিয়ে খুঁজুন",clearDate:"তারিখ মুছুন",
orderResults:"টি অর্ডার",noOrderFilter:"এই ফিল্টারে কোনো অর্ডার নেই",numberCopied:"নম্বর কপি হয়েছে",copyNumber:"নম্বর কপি করুন",
customerNumber:"কাস্টমারের নম্বর",receiverNumber:"প্রাপকের নম্বর",productPhoto:"প্রোডাক্ট / কম্বো ফটো",tapBigPhoto:"বড় করে দেখতে ছবিতে চাপ দিন",
firstPaymentProof:"প্রথম পেমেন্ট প্রুফ",secondPaymentProof:"দ্বিতীয় / বাকি পেমেন্ট প্রুফ",proofNotAdded:"পেমেন্ট প্রুফ এখনো যোগ করা হয়নি",
refreshOrders:"অর্ডার Refresh করুন",loadingAdminOrders:"Backend থেকে অর্ডার লোড হচ্ছে...",statusAll:"সব স্ট্যাটাস",amountLabel:"পরিমাণ"});
Object.assign(T.en,{riyadh:"Riyadh",outOfRiyadh:"Out of Riyadh",allOrders:"All Orders",searchByDate:"Search by date",clearDate:"Clear date",
orderResults:"orders",noOrderFilter:"No orders in this filter",numberCopied:"Number copied",copyNumber:"Copy number",
customerNumber:"Customer number",receiverNumber:"Receiver number",productPhoto:"Product / Combo Photo",tapBigPhoto:"Tap photo to view big screen",
firstPaymentProof:"First Payment Proof",secondPaymentProof:"Second / Remaining Payment Proof",proofNotAdded:"Payment proof ekhono add kora hoy nai",
refreshOrders:"Refresh Orders",loadingAdminOrders:"Loading orders from backend...",statusAll:"All Statuses",amountLabel:"Amount"});
Object.assign(T.bn,{appUsers:"অ্যাপ ইউজার",totalVisits:"মোট ভিজিট",todayVisits:"আজকের ভিজিট",registeredCustomers:"রেজিস্টার্ড কাস্টমার",orderCustomers:"অর্ডার করা কাস্টমার",staffModeratorCount:"স্টাফ / মডারেটর",userList:"ইউজার তালিকা",ordersCount:"অর্ডার",lastOrder:"শেষ অর্ডার",refreshUsers:"ইউজার Refresh করুন",loadingUsers:"ইউজার লোড হচ্ছে...",noUsers:"এখনো কোনো ইউজার পাওয়া যায়নি",usersPrivacy:"বিস্তারিত ইউজার তালিকা শুধু Owner/Admin দেখতে পারবে — আপনি শুধু সংখ্যা দেখতে পারবেন।",visitsSqlNote:"SQL run korle visitor count chalu hobe — updated supabase-setup.sql ekbar run korun।",usersLoadFail:"ইউজার লোড করা যায়নি",offerStyle:"কার্ড স্টাইল",offerActive:"অফার চালু / দেখাও",editOffer:"অফার Edit করুন",saveOffer:"অফার Save করুন",hideOffer:"Hide করুন",showOffer:"Show করুন",deleteOffer:"Delete করুন",newOffer:"নতুন অফার কার্ড যোগ করুন",offerTitle:"অফার টাইটেল",offerSub:"অফার বিবরণ",couponCode:"কুপন কোড",discountPct:"Discount %",validExpiry:"মেয়াদ / Valid till",noOffers:"এখনো কোনো অফার নেই"});
Object.assign(T.en,{appUsers:"App Users",totalVisits:"Total Visits",todayVisits:"Today Visits",registeredCustomers:"Registered Customers",orderCustomers:"Order Customers",staffModeratorCount:"Staff / Moderator",userList:"User List",ordersCount:"orders",lastOrder:"Last order",refreshUsers:"Refresh Users",loadingUsers:"Loading users...",noUsers:"No users found yet",usersPrivacy:"Full user list is Owner/Admin only — you can see counts only.",visitsSqlNote:"SQL run korle visitor count chalu hobe — please re-run the updated supabase-setup.sql once.",usersLoadFail:"Could not load users",offerStyle:"Card Style",offerActive:"Offer active / show",editOffer:"Edit Offer",saveOffer:"Save Offer",hideOffer:"Hide",showOffer:"Show",deleteOffer:"Delete",newOffer:"Add New Offer Card",offerTitle:"Offer Title",offerSub:"Offer Details",couponCode:"Coupon Code",discountPct:"Discount %",validExpiry:"Valid / Expiry",noOffers:"No offers yet"});
Object.assign(T.bn,{assistant:"রয়্যাল অ্যাসিস্ট্যান্ট",assistantOnline:"রয়্যাল অ্যাসিস্ট্যান্ট • অনলাইন — মডারেটরও আছেন",chatPh:"মেসেজ লিখুন...",you:"আপনি",moderator:"মডারেটর",adminInbox:"কাস্টমার চ্যাট ইনবক্স",needsHuman:"মডারেটর দরকার",refreshChat:"চ্যাট Refresh করুন",loadingChat:"চ্যাট লোড হচ্ছে...",noThreads:"এখনো কোনো কাস্টমার চ্যাট নেই",chatSqlNote:"Backend chat load hoy nai — updated supabase-setup.sql ekbar run kore Admin login-e refresh korun। Totokkhon chat ei phone-ei local thakbe, WhatsApp backup ache।",replyPh:"কাস্টমারকে reply লিখুন...",sendReply:"Reply পাঠান",selectThread:"বামে/উপরে একটা কাস্টমার thread select করুন",lastMessage:"শেষ মেসেজ"});
Object.assign(T.en,{assistant:"ROYAL Assistant",assistantOnline:"ROYAL Assistant • Online — moderator is also available",chatPh:"Write a message...",you:"You",moderator:"Moderator",adminInbox:"Customer Chat Inbox",needsHuman:"Needs moderator",refreshChat:"Refresh Chat",loadingChat:"Loading chat...",noThreads:"No customer chats yet",chatSqlNote:"Backend chat could not load — re-run the updated supabase-setup.sql once and refresh while logged in as Admin. Until then chat stays local on this phone; WhatsApp is the backup.",replyPh:"Write a reply to the customer...",sendReply:"Send Reply",selectThread:"Select a customer thread above",lastMessage:"Last message"});
Object.assign(T.bn,{district:"বাংলাদেশের জেলা",selectDistrict:"জেলা সিলেক্ট করুন",selectCity:"শহর সিলেক্ট করুন",otherCity:"অন্য শহর",otherCityPh:"শহরের নাম লিখুন",noteLabel:"নোট",notePh:"বিশেষ কোনো নোট থাকলে লিখুন...",selectedProduct:"সিলেক্ট করা প্রোডাক্ট / কম্বো",unitPrice:"দাম",deliveryServiceCharge:"ডেলিভারি সার্ভিস চার্জ",chargePending:"Admin কনফার্ম করবেন",chargePendingNote:"ডেলিভারি চার্জ Admin অর্ডারে কনফার্ম করে জানাবেন — মোটের সাথে যোগ হবে।",payRequest:"অনুগ্রহ করে মোট {amt} পেমেন্ট করুন",orderPayment:"অর্ডার পেমেন্ট (bKash / Nagad / Rocket)",payNowAmount:"এখন কত টাকা পেমেন্ট করবেন?",amountPh:"টাকার পরিমাণ লিখুন",amountInvalid:"সঠিক পরিমাণ লিখুন — ০-এর বেশি ও মোটের বেশি নয়",bakiAfter:"পেমেন্টের পর বাকি থাকবে",adminNoNumber:"Admin এখনো নম্বর add করেননি",sendMoneyTo:"এই নম্বরে Send Money করুন",datePast:"ডেলিভারির তারিখ আজ বা পরের দিন হতে হবে",districtCityRequired:"জেলা ও শহর সিলেক্ট করুন",secondPayTitle:"ডেলিভারি হয়ে গেছে ✅ বাকি টাকা পেমেন্ট করুন",secondPayBody:"আপনার গিফট ডেলিভারি হয়েছে (উপরে ডেলিভারি ফটো প্রুফ দেখুন)। বাকি {amt} এখন bKash / Nagad / Rocket-এ পেমেন্ট করে স্ক্রিনশট / TrxID দিন — Admin যাচাই করে Full Paid কনফার্ম করবেন।",waBakiBtn:"WhatsApp-এ বাকি পেমেন্টের মেসেজ পাঠান",paymentRecorded:"পেমেন্ট রেকর্ড হয়েছে — Admin যাচাই করবেন",customerDistrict:"কাস্টমারের জেলা",orderNote:"নোট"});
Object.assign(T.en,{district:"Bangladesh District (Jela)",selectDistrict:"Select district",selectCity:"Select city",otherCity:"Other City",otherCityPh:"Write city name",noteLabel:"Note",notePh:"Write any special note...",selectedProduct:"Selected Product / Combo",unitPrice:"Price",deliveryServiceCharge:"Delivery Service Charge",chargePending:"Admin will confirm",chargePendingNote:"Admin will confirm the delivery charge with your order — it will be added to the total.",payRequest:"Please pay total {amt}",orderPayment:"Order Payment (bKash / Nagad / Rocket)",payNowAmount:"How much will you pay now?",amountPh:"Type the amount",amountInvalid:"Type a valid amount — more than 0 and not more than the total",bakiAfter:"Remaining after this payment",adminNoNumber:"Admin ekhono number add kore nai",sendMoneyTo:"Send Money to this number",datePast:"Delivery date must be today or later",districtCityRequired:"Please select district and city",secondPayTitle:"Delivery Done ✅ Please pay the remaining amount",secondPayBody:"Your gift has been delivered (see delivery photo proof above). Please pay the remaining {amt} now by bKash / Nagad / Rocket and give screenshot / TrxID — Admin will verify and confirm Full Paid.",waBakiBtn:"Send baki payment message on WhatsApp",paymentRecorded:"Payment recorded — Admin will verify",customerDistrict:"Customer District",orderNote:"Note"});
Object.assign(T.bn,{cart:"কার্ট",addToCart:"কার্টে যোগ করুন",addedToCart:"কার্টে যোগ হয়েছে",inCart:"কার্টে আছে",myCart:"আমার কার্ট",cartEmpty:"আপনার কার্ট খালি",cartEmptySub:"পছন্দের গিফট কার্টে যোগ করুন, তারপর একসাথে অর্ডার করুন।",browseGifts:"গিফট দেখুন",removeItem:"সরান",clearCart:"কার্ট খালি করুন",cartCleared:"কার্ট খালি করা হয়েছে",checkout:"চেকআউট — অর্ডার করুন",continueShopping:"আরো কেনাকাটা করুন",waCartOrder:"WhatsApp-এ কার্ট অর্ডার করুন",cartItems:"টি আইটেম",eachPrice:"প্রতিটি",lineTotal:"মোট"});
Object.assign(T.en,{cart:"Cart",addToCart:"Add to Cart",addedToCart:"Added to cart",inCart:"In cart",myCart:"My Cart",cartEmpty:"Your cart is empty",cartEmptySub:"Add your favourite gifts to the cart, then order together.",browseGifts:"Browse Gifts",removeItem:"Remove",clearCart:"Clear Cart",cartCleared:"Cart cleared",checkout:"Checkout — Order Now",continueShopping:"Continue Shopping",waCartOrder:"Order Cart on WhatsApp",cartItems:"items",eachPrice:"each",lineTotal:"Total"});
function t(k){ return (T[LANG]&&T[LANG][k]) || T.en[k] || T.bn[k] || k; }
function catLabel(c){ return t("cat"+String(c).replace(/[^A-Za-z0-9]/g,"")) || c; }
function catCircleHTML(c){ return CAT_IMG[c] ? `<img src="${CAT_IMG[c]}" alt="${c}">` : (CAT_ICON[c]||"🎁"); }
function statusLabel(s){ return {"Confirmed":t("stConfirmed"),"Packing":t("stPacking"),"Rider Niyeche":t("stRider"),"On Delivery":t("stOnDelivery"),"Delivered":t("stDelivered")}[s]||s; }
function payLabel(s){ return {"Unpaid":t("psUnpaid"),"Advance Paid":t("psAdvance"),"Full Paid":t("psFull")}[s]||s; }
function setLang(l){ LANG=["bn","en"].includes(l)?l:"en"; try{localStorage.setItem("rgb_lang",LANG);}catch(e){} render(); }
function applyChrome(){
  document.documentElement.lang=LANG;
  document.documentElement.dir="ltr";
  if(app) app.dir="ltr";
  document.querySelectorAll("[data-i18n]").forEach(el=>{ el.textContent=t(el.dataset.i18n); });
  [["langBn","bn"],["langEn","en"]].forEach(([id,l])=>{ const el=document.getElementById(id); if(el) el.classList.toggle("active",LANG===l); });
}

/* ---------- Official-style brand logos (inline SVG, no hotlinks) ---------- */
const WA_PATH = '<path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22c5.46 0 9.9-4.45 9.9-9.93C21.94 6.45 17.5 2 12.04 2zm0 18.13a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.55-3.7 8.24-8.24 8.24zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.13-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.6.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.28z"/>';
const WA_ICON = '<span class="wa-badge"><svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true">'+WA_PATH+'</svg></span>';
/* Original WhatsApp logo: official white telephone-in-speech-bubble glyph
   (bubble outline + tail + handset, WA_PATH) on official green #25D366 circle.
   Not a generic phone/chat icon. */
const WA_ROUND_ICON = '<span class="wa-round-logo" role="img" aria-label="WhatsApp"><svg viewBox="0 0 24 24" fill="#ffffff" fill-rule="evenodd" clip-rule="evenodd" aria-hidden="true" focusable="false">'+WA_PATH+'</svg></span>';
function iconSvg(name, cls){
  const P = {
    sliders:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.2"/><circle cx="9" cy="17" r="2.2"/>',
    bell:'<path d="M18 8a6 6 0 1 0-12 0c0 7-3 8-3 8h18s-3-1-3-8"/><path d="M13.7 20a2 2 0 0 1-3.4 0"/>',
    shield:'<path d="M12 3l7 3v5c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V6z"/><path d="m9 11.5 2.2 2.2L15.5 9.4"/>',
    truck:'<path d="M2.5 6h12v10h-12z"/><path d="M14.5 10h4l3 3.5V16h-7"/><circle cx="6.5" cy="18" r="1.9"/><circle cx="17.5" cy="18" r="1.9"/>',
    user:'<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c1.2-3.6 4-5.5 7.5-5.5s6.3 1.9 7.5 5.5"/>',
    cart:'<circle cx="9" cy="20" r="1.6"/><circle cx="17" cy="20" r="1.6"/><path d="M3 3h2l2.4 12.2a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20 7H6"/>',
    crown:'<path d="M3 18h18M4 17l-1.2-9L8 12l4-6.5L16 12l5.2-4L20 17z"/>'
  }[name]||"";
  return '<svg class="'+(cls||"ui-svg")+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+P+'</svg>';
}
function brandBadge(method){
  const m = String(method||"");
  if(/bkash/i.test(m)) return '<span class="brand-badge bkash" title="bKash"><img class="pay-logo-img" src="pay-bkash.jpg" alt="bKash"><b>bKash</b></span>';
  if(/nagad/i.test(m)) return '<span class="brand-badge nagad" title="Nagad নগদ"><img class="pay-logo-img" src="pay-nagad.jpg" alt="Nagad"><b>Nagad</b></span>';
  if(/rocket/i.test(m)) return '<span class="brand-badge rocket" title="Rocket"><img class="pay-logo-img pay-logo-wide" src="pay-rocket.jpg" alt="Rocket"><b>Rocket</b></span>';
  if(/islami/i.test(m)) return '<span class="brand-badge islami" title="Islami Bank"><svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#fff" d="M24 6c1 4.8 4.2 7 8.5 8.4L40 17H8l7.5-2.6C19.8 13 23 10.8 24 6zm-13 14h4v13h-4zm8.5 0h4v13h-4zm8.5 0h4v13h-4zM8 36h32v4H8z"/></svg><b>Islami Bank</b></span>';
  if(/stc|saudi/i.test(m)) return '<span class="brand-badge stcpay" title="stc pay"><b>stc<em>pay</em></b></span>';
  if(/cash/i.test(m)) return '<span class="brand-badge cod" title="Cash on Delivery"><svg viewBox="0 0 48 48" aria-hidden="true"><rect x="5" y="14" width="38" height="21" rx="3" fill="#fff"/><circle cx="24" cy="24.5" r="6.5" fill="#1e9e57"/><text x="24" y="28.5" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">৳</text><circle cx="11" cy="20" r="2.2" fill="#1e9e57"/><circle cx="37" cy="29" r="2.2" fill="#1e9e57"/></svg><b>COD</b></span>';
  if(/whatsapp/i.test(m)) return WA_ICON;
  return '<span class="brand-badge generic">🎁</span>';
}

function logoChip(){ return `<span class="logo-chip"><img src="logo-icon.png" alt="ROYAL GIFT BOX SA"><span class="brand-text"><span class="brand-crown" aria-hidden="true">♛</span><span class="brand-royal">ROYAL</span><span class="brand-giftbox">GIFT BOX</span><span class="brand-sa"><i></i>SA<i></i></span></span></span>`; }


function toast(msg){ const t=document.getElementById("toast"); t.textContent=msg; t.classList.add("show"); setTimeout(()=>t.classList.remove("show"),2600); }
function go(name, param){ view={name,param}; render(); window.scrollTo({top:0,behavior:'instant'}); }
function isStaffRole(){ return !!S.user && ["Admin","Moderator","Staff","Rider","Support"].includes(S.role); }
function goOrders(){ if(isStaffRole()){ adminTab="offers"; go("admin"); } else go("myorders"); } /* staff: middle nav = Offer management; admin orders Admin Panel theke */
function goAdminTab(tab){ adminTab=tab; go("admin"); }
function toggleFav(id){ S.favs=S.favs||[]; const i=S.favs.indexOf(id); if(i>=0)S.favs.splice(i,1); else S.favs.push(id); save(); render(); }

/* ---------- Add to Cart (Mahmud, 2026-12-21) ---------- */
function cartResolved(){
  return (S.cart||[]).map(c=>{
    const isAddon=String(c.id||"").startsWith("addon:");
    const pr = productById(isAddon?String(c.id).slice(6):c.id);
    return {id:c.id, qty:c.qty,
      name: (pr?productName(pr):(c.name||"Gift"))+(isAddon?" (Add-On)":""),
      price: isAddon?(+c.price|| (pr?addonPriceOf(pr):0)):(pr?+pr.price||0:+c.price||0),
      sar: isAddon?(+c.sar|| (pr?addonSarOf(pr):0)):(pr?+pr.sar||0:+c.sar||0),
      img: pr?(pr.img||c.img||""):(c.img||""), cat: pr?(pr.cat||c.cat||""):(c.cat||"")};
  }).filter(x=>x.qty>0);
}
function cartCount(){ return (S.cart||[]).reduce((a,c)=>a+(+c.qty||0),0); }
function cartSubtotal(){ return cartResolved().reduce((a,x)=>a+x.price*x.qty,0); }
function cartSarTotal(){ const items=cartResolved(); const sar=items.reduce((a,x)=>a+x.sar*x.qty,0); return sar||Math.round(cartSubtotal()/(S.settings.sarRate||24.5)); }
function cartQtyOf(id){ const c=(S.cart||[]).find(x=>x.id===id); return c?c.qty:0; }
function updateCartBadge(){
  const badge=document.querySelector(".top-actions .icon-btn .count");
  if(!badge) return;
  const btn=badge.closest("button");
  if(btn){ btn.setAttribute("onclick","go('cart')"); btn.setAttribute("aria-label",t("cart")); btn.title=t("cart"); }
  const n=cartCount();
  badge.textContent=n; badge.style.display=n>0?"flex":"none";
}

/* Add-On: sob category-r active product + custom add-on price (Mahmud, 2026-12-22) */
function addonPriceOf(pr){ const c=+((pr&&pr.addonPrice)||0); return c>0?c:(+((pr&&pr.price)||0)); }
function addonSarOf(pr){ return Math.max(1,Math.round(addonPriceOf(pr)/(S.settings.sarRate||24.5))); }
function addonProducts(currentId){
  return (S.products||[]).filter(x=>!x.hidden && x.id!==currentId)
    .sort((a,b)=>(CATS.indexOf(a.cat)-CATS.indexOf(b.cat)) || productName(a).localeCompare(productName(b)));
}
function collectAddons(){
  return [...document.querySelectorAll(".addon:checked")].map(c=>{
    const pr=productById(c.value);
    return pr?{id:pr.id,name:productName(pr),price:addonPriceOf(pr),sar:addonSarOf(pr),img:pr.img||"",cat:pr.cat||"",qty:1,customAddonPrice:+pr.addonPrice>0}:null;
  }).filter(Boolean);
}
function filterAddons(q){
  q=String(q||"").trim().toLowerCase();
  document.querySelectorAll(".addon-row").forEach(r=>{ r.style.display=(!q||r.dataset.search.includes(q))?"flex":"none"; });
}
function addonTotalUpdate(currentId){
  const p=productById(currentId); if(!p) return;
  const qty=Math.max(1,parseInt(document.getElementById("qty")?.value||"1",10)||1);
  const adds=collectAddons(), addTotal=adds.reduce((a,x)=>a+x.price,0);
  const el=document.getElementById("addonTotal");
  if(el) el.innerHTML=adds.length?`Add-On: <b>+ ${money(addTotal)}</b> &nbsp;•&nbsp; Total: <b>${money(p.price*qty+addTotal)}</b>`:"";
  const wa=document.getElementById("detailWaBtn");
  if(wa){
    const lines=adds.map(x=>"+ Add-On: "+x.name+" ("+x.cat+") — "+money(x.price)).join("\n");
    wa.href=waLink(`Assalamu alaikum, ami "${productName(p)}" x${qty} order korte chai. Price: ${money(p.price*qty)} / SAR ${p.sar*qty}.${lines?"\n"+lines+"\nTotal: "+money(p.price*qty+addTotal):""}`);
  }
}
function addToCart(id, fromDetail){
  const pr=productById(id); if(!pr) return;
  let qty=1;
  if(fromDetail) qty=Math.max(1,parseInt(document.getElementById("qty")?.value||"1",10)||1);
  const adds=fromDetail?collectAddons():[];
  S.cart=S.cart||[];
  const pushCart=(item,q,price,sar,cartId)=>{ const cid=cartId||item.id; const ex=S.cart.find(c=>c.id===cid);
    if(ex){ ex.qty+=q; ex.name=productName(item); ex.price=price; ex.sar=sar; ex.img=item.img||""; ex.cat=item.cat||""; }
    else S.cart.push({id:cid, qty:q, name:productName(item), price:price, sar:sar, img:item.img||"", cat:item.cat||""}); };
  pushCart(pr,qty,+pr.price||0,+pr.sar||0);
  adds.forEach(a=>{ const ap=productById(a.id); if(ap) pushCart(ap,1,addonPriceOf(ap),addonSarOf(ap),"addon:"+ap.id); });
  save(); render();
  toast("🛒 "+t("addedToCart")+": "+productName(pr)+" × "+cartQtyOf(id)+(adds.length?" + "+adds.length+" Add-On":""));
}
function setCartQty(id,d){
  const c=(S.cart||[]).find(x=>x.id===id); if(!c) return;
  c.qty+=d;
  if(c.qty<=0) S.cart=S.cart.filter(x=>x.id!==id);
  save(); render();
}
function removeCartItem(id){ S.cart=(S.cart||[]).filter(x=>x.id!==id); save(); render(); }
function clearCart(){ S.cart=[]; save(); render(); toast(t("cartCleared")); }
function cartWaText(){
  const items=cartResolved();
  return "Assalamu alaikum, ami ROYAL GIFT BOX SA theke cart order korte chai:\n"+
    items.map((x,i)=>(i+1)+". "+x.name+" x"+x.qty+" — "+money(x.price*x.qty)).join("\n")+
    "\nSubtotal: "+money(cartSubtotal())+" | SAR "+cartSarTotal()+"\nDelivery charge Admin confirm korben.";
}
function checkoutCart(){
  const items=cartResolved(); if(!items.length){ toast(t("cartEmpty")); return; }
  pendingOrder={cart:true, items,
    product: items.map(x=>x.name+" x"+x.qty).join(", "),
    productId:items[0].id, productImage:items[0].img||"",
    qty:items.reduce((a,x)=>a+x.qty,0), addons:[], unit:cartSubtotal(), sar:cartSarTotal(), qtyIsItems:true};
  go("order");
}
function vCart(){
  const items=cartResolved();
  if(!items.length) return `${pageHead(t("myCart"),"catalog")}
  <div class="empty cart-empty"><div class="cart-empty-icon">🛒</div><h3>${t("cartEmpty")}</h3>
  <p class="muted">${t("cartEmptySub")}</p>
  <button class="btn btn-pink" onclick="go('catalog')">${t("browseGifts")} →</button></div>`;
  const sub=cartSubtotal(), sar=cartSarTotal();
  return `${pageHead(t("myCart")+" ("+cartCount()+" "+t("cartItems")+")","catalog")}
  <div class="panel cart-panel">
  ${items.map(x=>`<div class="cart-row">
    ${x.img?`<img class="cart-img" src="${esc(x.img)}" alt="${esc(x.name)}" onclick="go('product','${x.id}')">`:`<span class="cart-img cart-img-emoji">${CAT_ICON[x.cat]||"🎁"}</span>`}
    <div class="cart-info"><b onclick="go('product','${x.id}')">${esc(x.name)}</b>
    <div class="muted">${money(x.price)} ${t("eachPrice")}${x.sar?` | SAR ${x.sar}`:""}</div>
    <div class="cart-row-actions"><span class="qty-stepper cart-stepper"><button type="button" onclick="setCartQty('${x.id}',-1)" aria-label="-">−</button><input type="number" min="1" value="${x.qty}" readonly><button type="button" class="plus" onclick="setCartQty('${x.id}',1)" aria-label="+">+</button></span>
    <button type="button" class="cart-remove" onclick="removeCartItem('${x.id}')">🗑️ ${t("removeItem")}</button></div></div>
    <div class="cart-line-total">${money(x.price*x.qty)}</div></div>`).join("")}
  <div class="summary-line total"><span>${t("subtotal")}</span><span>${money(sub)} <small>| SAR ${sar}</small></span></div>
  <div class="summary-line"><span>🚚 ${t("deliveryServiceCharge")}</span><span>${S.settings.deliveryConfirmed?t("deliveryCharge")+" checkout-e jog hobe":t("chargePending")}</span></div>
  ${S.settings.deliveryConfirmed?"":`<div class="notice">ℹ️ ${t("chargePendingNote")}</div>`}
  <button class="btn btn-pink btn-block big-btn" style="margin-top:14px" onclick="checkoutCart()">🛒 ${t("checkout")} →</button>
  <a class="btn btn-wa btn-block" style="margin-top:10px" target="_blank" rel="noopener" href="${waLink(cartWaText())}">${WA_ICON} ${t("waCartOrder")}</a>
  <div class="cart-foot"><button type="button" class="btn btn-ghost btn-sm" onclick="go('catalog')">${t("continueShopping")}</button>
  <button type="button" class="cart-remove" onclick="clearCart()">${t("clearCart")}</button></div></div>`;
}
function pageHead(title, back, right){ return `<div class="page-head"><button class="round-btn" onclick="go('${back||"home"}')" aria-label="Back">‹</button><h2>${title}</h2><span class="page-head-right">${right||'<span class="gift-badge">🎁</span>'}</span></div>`; }
function deliverySARFor(city){
  const d = S.settings.deliverySAR || {};
  if(String(city||"").trim().toLowerCase()==="riyadh") return +d.Riyadh || 0;
  if(d.OutOfRiyadh!=null && d.OutOfRiyadh!=="") return +d.OutOfRiyadh || 0;
  return +(d[city] ?? d.Onno ?? 35) || 0;
}
function deliveryBDT(city){ return Math.round(deliverySARFor(city) * (S.settings.sarRate||24.5)); }
function payNumber(method){
  if(method==="bKash") return S.settings.bkash||"";
  if(method==="Nagad") return S.settings.nagad||"";
  if(method==="Rocket") return S.settings.rocket||"";
  return "";
}
/* Order/baki payment-e shudhu bKash, Nagad, Rocket — logo + Admin-er number (na thakle honest placeholder) */
function payMethodRowsHTML(){
  if(!PAY_METHODS_3.includes(payMethodSel)) payMethodSel = "bKash";
  return PAY_METHODS_3.map(m=>{
    const num = payNumber(m), sel = payMethodSel===m;
    return `<label class="method detail-method ${sel?"sel":""}" data-method="${m}">
    <input type="radio" name="method" value="${m}" ${sel?"checked":""} onchange="paySelect(this.value)">
    <span class="method-icon">${brandBadge(m)}</span>
    <span class="method-text"><strong>${m}</strong><small>${t("sendMoney")} • ${t("bdPay")}</small>
    <span class="bank-details pay-num-details" style="display:${sel?"block":"none"}"><div><span>${t("numberLabel")}:</span><b>${num?esc(num):t("adminNoNumber")}</b>${num?`<button type="button" class="copy-btn" onclick="event.preventDefault();event.stopPropagation();copyText('${esc(num)}')">${t("copy")} ⧉</button>`:""}</div><small>${t("sendMoneyTo")} • ${t("payShotNote")}</small></span></span>
    <span class="radio-dot"></span></label>`;
  }).join("");
}
function paySelect(m){
  payMethodSel = m;
  document.querySelectorAll(".method[data-method]").forEach(el=>{
    const sel = el.dataset.method===m;
    el.classList.toggle("sel", sel);
    const d = el.querySelector(".pay-num-details"); if(d) d.style.display = sel?"block":"none";
    const inp = el.querySelector('input[type="radio"]'); if(inp) inp.checked = sel;
  });
}
function productById(id){ return S.products.find(p=>p.id===id); }
function productName(p){ if(!p) return ""; return LANG==="bn" ? (p.nameBn||p.name||p.nameEn||"") : (p.nameEn||p.name||p.nameBn||""); }
function thumb(p, cls){
  const heart = `<button class="heart ${(S.favs||[]).includes(p.id)?"on":""}" onclick="event.stopPropagation();toggleFav('${p.id}')" aria-label="Favourite">${(S.favs||[]).includes(p.id)?"❤️":"🤍"}</button>`;
  if(p.img) return `<div class="thumb ${cls||""}"><img src="${p.img}" alt="${esc(productName(p))}">${(p.best&&cls)?'<span class="badge">BEST SELLER</span>':""}${heart}</div>`;
  return `<div class="thumb ${cls||""}" style="background:radial-gradient(circle at 78% 18%,rgba(255,255,255,.75),transparent 42%),linear-gradient(135deg,hsl(${p.hue||330} 85% 82%),hsl(${p.hue||330} 80% 62%) 55%,#27377d)"><span class="thumb-emoji">${CAT_ICON[p.cat]||"🎁"}</span><span class="thumb-spark">✨ 🌸</span>${(p.best&&cls)?'<span class="badge">BEST SELLER</span>':""}${heart}</div>`;
}
function productCard(p){
  const sub = p.sub||(p.includes&&p.includes[0])||p.cat;
  return `<article class="card"><div onclick="go('product','${p.id}')" style="cursor:pointer">${thumb(p)}</div><div class="card-body">
    <h3 onclick="go('product','${p.id}')">${esc(productName(p))}</h3><div class="card-sub">${esc(sub)}</div>
    <div class="price">${money(p.price)} <small>| SAR ${p.sar}</small></div>
    <button class="btn btn-cart btn-block btn-sm" onclick="addToCart('${p.id}')">${iconSvg("cart","btn-svg")} ${t("addToCart")}${cartQtyOf(p.id)?` • ${t("inCart")} (${cartQtyOf(p.id)})`:""}</button>
    <div class="card-actions"><button class="btn btn-pink btn-sm order-now-btn" onclick="startOrder('${p.id}',true)"><svg class="btn-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h15l-1.5 13.5a1 1 0 0 1-1 .5h-11a1 1 0 0 1-1-.5L5 7z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/></svg> ${t("orderNow")}</button><a class="btn btn-wa btn-sm wa-mini wa-round" target="_blank" rel="noopener" aria-label="${t("waOrder")}" title="${t("waOrder")}" href="${waLink("Assalamu alaikum, ami \""+productName(p)+"\" order korte chai. Price: "+money(p.price)+" / SAR "+p.sar)}">${WA_ROUND_ICON}</a></div></div></article>`;
}
function activeOffers(){ return (S.offers||[]).filter(o=>o.active!==false); }
function offerCard(o){
  const code=String(o.code||"").toUpperCase();
  const theme=o.theme||{ROYAL20:"hero",FREEDEL:"light",BIRTHDAY15:"pink",EID10:"navy",PROBASHI10:"world"}[code]||"light";
  const coupon = `<span class="coupon"><span><small>${t("coupon")}</small><strong>${esc(o.code)}</strong></span><button class="copy-btn" onclick="copyText('${esc(o.code)}')">${t("copy")} ⧉</button></span>`;
  if(theme==="hero") return `<div class="offer offer-hero"><span class="offer-tag">${t("limited")}</span>
    <div class="offer-hero-text"><h3>${esc(o.title.replace("OFF",""))}<em>OFF</em></h3><p class="script">${esc(o.sub)}</p>${coupon}
    <p><button class="btn btn-pink" onclick="go('catalog')">${t("orderToday")} →</button></p><small class="offer-valid">🕐 ${t("valid")}: ${esc(o.expiry||"Limited time")}</small></div>
    <div class="offer-visual">👑<span>🎁</span>🌹</div></div>`;
  const meta = {
    light:{cls:"offer-light",tag:"🚚 FREE DELIVERY",emoji:"🛵📍",btn:"btn-ghost"},
    pink:{cls:"offer-pink",tag:"🎂 BIRTHDAY SPECIAL",emoji:"🎂💐",btn:"btn-pink"},
    navy:{cls:"offer-navy",tag:"🌙 EID OFFER",emoji:"🎁🕌",btn:"btn-light"},
    world:{cls:"offer-world",tag:"👥 PROBASHI OFFER",emoji:"🌍✈️",btn:"btn-ghost"}
  }[theme] || {cls:"offer-light",tag:"🏷️ OFFER",emoji:"🎁",btn:"btn-pink"};
  return `<div class="offer ${meta.cls}"><div class="offer-row"><div class="offer-text"><span class="offer-tag2">${meta.tag}</span>
    <h3>${esc(o.title)}</h3><p>${esc(o.sub)}</p><small class="offer-valid">📅 ${t("valid")}: ${esc(o.expiry||"Limited time")}</small>
    <div style="margin-top:8px">${coupon}</div></div>
    <div class="offer-emoji">${meta.emoji}</div></div>
    <button class="btn ${meta.btn} btn-block" onclick="go('catalog')">${t("offerOrder")} →</button></div>`;
}
function copyText(txt){ if(navigator.clipboard) navigator.clipboard.writeText(txt); toast(t("copied")+": "+txt); }
function waLink(text){ return "https://wa.me/"+WA+"?text="+encodeURIComponent(text); }


/* ---------- Product filters (mockup-style bottom sheet) ---------- */
const OCCASIONS = ["Birthday","Anniversary","Love","Eid","Sorry"];
const OCC_ICON = {Birthday:"🎂",Anniversary:"💍",Love:"❤️",Eid:"🌙",Sorry:"😊"};
function occLabel(o){ return o==="All" ? t("catAll") : t("occ"+o); }
function priceLabel(v){ return {all:t("priceAll"),under:t("priceUnder"),mid:t("priceMid"),over:t("priceOver")}[v]||v; }
function sortLabel(v){ return {popular:t("sortPopular"),low:t("sortLow"),high:t("sortHigh")}[v]||v; }
/* Category naam jekhan thekei ashuk (DB code / full naam / case alada) ek canonical naam-e ano,
   jate category click-e sudhu oi category-r product-i show hoy */
const CAT_ALIAS = {flower:"Flower",choco:"Chocolate",chocolate:"Chocolate",bday:"Birthday",birthday:"Birthday",
  watch:"Watch",combo:"Gift Combo","gift combo":"Gift Combo",giftcombo:"Gift Combo",shirt:"Shirt",
  tshirt:"T-Shirt","t-shirt":"T-Shirt","t shirt":"T-Shirt",tee:"T-Shirt",hoodie:"Hoodie",hudi:"Hoodie",
  punjabi:"Punjabi",panjabi:"Punjabi"};
function normalizeCat(c){
  const k = String(c||"").trim().toLowerCase();
  if(CAT_ALIAS[k]) return CAT_ALIAS[k];
  return CATS.find(x=>x.toLowerCase()===k) || String(c||"").trim();
}
/* Home category logo/circle ba catalog chip-e click: sudhu oi category-r product show hobe.
   Ager search/price/occasion filter lege thakle product lukiye jete pare bole segulo reset hoy.
   "All" click-e sob product show hoy. */
function openCategory(c){
  catalogCat = (c==="All" || CATS.includes(c)) ? c : "All";
  catalogQ = ""; catalogSort = "popular";
  filters = {occasion:"All", price:"all", inStock:false, best:false};
  go("catalog");
}
function filteredProducts(f){
  f = f || {cat:catalogCat, occasion:filters.occasion, price:filters.price,
            inStock:filters.inStock, best:filters.best, sort:catalogSort, q:catalogQ};
  const q = String(f.q||"").toLowerCase();
  let list = S.products.filter(p=>!p.hidden
    && (f.cat==="All" || normalizeCat(p.cat)===normalizeCat(f.cat))
    && (f.occasion==="All" || !(p.occasion||[]).length || (p.occasion||[]).includes(f.occasion)) /* backend product-e occasion data na thakle sob occasion-e match */
    && (f.price==="all" || (f.price==="under"&&p.price<1500) || (f.price==="mid"&&p.price>=1500&&p.price<=2500) || (f.price==="over"&&p.price>2500))
    && (!f.inStock || (p.stock||0)>0)
    && (!f.best || p.best)
    && ((p.name||"")+" "+(p.nameBn||"")+" "+(p.nameEn||"")+" "+p.cat+" "+(p.desc||"")+" "+(p.occasion||[]).join(" ")).toLowerCase().includes(q));
  if(f.sort==="low") list.sort((a,b)=>a.price-b.price);
  else if(f.sort==="high") list.sort((a,b)=>b.price-a.price);
  else list.sort((a,b)=>(b.orders||0)-(a.orders||0));
  return list;
}
function activeFilterCount(){
  return (catalogCat!=="All") + (filters.occasion!=="All") + (filters.price!=="all")
       + (filters.inStock?1:0) + (filters.best?1:0) + (catalogSort!=="popular");
}
function filterBtnHTML(){
  const n = activeFilterCount();
  return `<button class="filter-btn" onclick="openFilters()" aria-label="${t("filter")}">${iconSvg("sliders","filter-svg")}${n?`<i class="filter-badge">${n}</i>`:""}</button>`;
}
function openFilters(){
  draftFilters = {cat:catalogCat, occasion:filters.occasion, price:filters.price,
                  inStock:filters.inStock, best:filters.best, sort:catalogSort, q:catalogQ};
  filterOpen = true; renderFilterSheet();
}
function closeFilters(){ filterOpen=false; draftFilters=null; renderFilterSheet(); }
function draftSet(k,v){ if(draftFilters){ draftFilters[k]=v; renderFilterSheet(); } }
function draftToggle(k){ if(draftFilters){ draftFilters[k]=!draftFilters[k]; renderFilterSheet(); } }
function resetDraft(){
  draftFilters = {cat:"All", occasion:"All", price:"all", inStock:false, best:false, sort:"popular", q:catalogQ};
  renderFilterSheet();
  if(view.name==="myorders" || view.name==="orderdetail") loadMyOrders();
}
function applyFilters(){
  if(!draftFilters) return;
  catalogCat = draftFilters.cat; catalogSort = draftFilters.sort;
  filters = {occasion:draftFilters.occasion, price:draftFilters.price,
             inStock:draftFilters.inStock, best:draftFilters.best};
  filterOpen=false; draftFilters=null; renderFilterSheet();
  go("catalog");
}
function clearFilter(k){
  if(k==="cat") catalogCat="All";
  else if(k==="occasion") filters.occasion="All";
  else if(k==="price") filters.price="all";
  else if(k==="inStock") filters.inStock=false;
  else if(k==="best") filters.best=false;
  else if(k==="sort") catalogSort="popular";
  render();
}
function clearAllFilters(){
  catalogCat="All"; catalogSort="popular";
  filters={occasion:"All",price:"all",inStock:false,best:false};
  render();
}
function activeChipsHTML(){
  const chips=[];
  if(catalogCat!=="All") chips.push([catLabel(catalogCat),"cat"]);
  if(filters.occasion!=="All") chips.push([occLabel(filters.occasion),"occasion"]);
  if(filters.price!=="all") chips.push([priceLabel(filters.price),"price"]);
  if(filters.inStock) chips.push([t("inStockOnly"),"inStock"]);
  if(filters.best) chips.push([t("bestOnly"),"best"]);
  if(catalogSort!=="popular") chips.push([sortLabel(catalogSort),"sort"]);
  if(!chips.length) return "";
  return `<div class="active-filters">${chips.map(c=>`<button class="active-chip" onclick="clearFilter('${c[1]}')">${esc(c[0])} <b>✕</b></button>`).join("")}
  <button class="clear-all" onclick="clearAllFilters()">${t("clearAll")}</button></div>`;
}
function renderFilterSheet(){
  const host = document.getElementById("filterSheet"); if(!host) return;
  if(!filterOpen || !draftFilters){ host.innerHTML=""; document.body.style.overflow=""; return; }
  const d = draftFilters, count = filteredProducts(d).length;
  const chip = (group,val,label,icon)=>`<button type="button" class="f-chip ${d[group]===val?"active":""}" onclick="draftSet('${group}','${val}')">${icon||""}${label}</button>`;
  host.innerHTML = `<div class="sheet-overlay" onclick="closeFilters()">
  <div class="sheet" role="dialog" aria-label="${t("filterTitle")}" onclick="event.stopPropagation()">
    <div class="sheet-handle"></div>
    <div class="sheet-head"><h3>${iconSvg("sliders","head-svg")} ${t("filterTitle")}</h3>
    <button class="round-btn" onclick="closeFilters()" aria-label="Close">✕</button></div>
    <h4 class="f-head">${t("category")}</h4>
    <div class="f-cats">
      <button type="button" class="f-cat ${d.cat==="All"?"active":""}" onclick="draftSet('cat','All')"><span class="f-cat-circle">🎁</span>${t("catAll")}</button>
      ${CATS.map(c=>`<button type="button" class="f-cat ${d.cat===c?"active":""}" onclick="draftSet('cat','${c}')"><span class="f-cat-circle">${catCircleHTML(c)}</span>${catLabel(c)}</button>`).join("")}
    </div>
    <h4 class="f-head">${t("occasionF")}</h4>
    <div class="f-chips">${chip("occasion","All",t("catAll"))}${OCCASIONS.map(o=>chip("occasion",o,occLabel(o),OCC_ICON[o]+" ")).join("")}</div>
    <h4 class="f-head">${t("priceRange")}</h4>
    <div class="f-chips">${["all","under","mid","over"].map(v=>chip("price",v,priceLabel(v))).join("")}</div>
    <h4 class="f-head">${t("sortBy")}</h4>
    <div class="f-chips">${["popular","low","high"].map(v=>chip("sort",v,sortLabel(v))).join("")}</div>
    <label class="toggle f-toggle"><span>✅ ${t("inStockOnly")}</span><input type="checkbox" ${d.inStock?"checked":""} onchange="draftToggle('inStock')"></label>
    <label class="toggle f-toggle"><span>👑 ${t("bestOnly")}</span><input type="checkbox" ${d.best?"checked":""} onchange="draftToggle('best')"></label>
    <div class="sheet-foot">
      <button type="button" class="btn btn-ghost" onclick="resetDraft()">${t("reset")}</button>
      <button type="button" class="btn btn-pink" onclick="applyFilters()">${t("showResults")} (${count} ${t("results")})</button>
    </div>
  </div></div>`;
  document.body.style.overflow="hidden";
}

/* ---------- Customer views ---------- */
function vHome(){
  const pop = S.products.filter(p=>!p.hidden).slice(0,4);
  return `<div class="searchbar"><div class="search-box"><span>🔍</span><input type="search" placeholder="${t("search")}" value="${esc(catalogQ)}" oninput="catalogQ=this.value" onkeydown="if(event.key==='Enter')go('catalog')"></div>
  ${filterBtnHTML()}</div>
  <section class="hero-img" onclick="go('catalog')" role="button" aria-label="${t("orderNow")}"><img src="hero.jpg" alt="Saudi-te Surprise Gift Pathan — ROYAL GIFT BOX SA"></section>
  <div class="cats">${CATS.map(c=>`<button type="button" class="cat" aria-label="${catLabel(c)}" onclick="openCategory('${c}')"><span class="cat-circle">${catCircleHTML(c)}</span>${catLabel(c)}</button>`).join("")}</div>
  <div class="section-head"><h2>${t("popular")} <span class="crown">👑</span></h2><button class="see-all" onclick="go('catalog')">${t("seeAll")} ›</button></div>
  <div class="grid">${pop.map(productCard).join("")}</div>
  <div class="section-head"><h2>${t("offerCard")} 🏷️</h2><button class="see-all" onclick="go('offers')">${t("allOffers")} ›</button></div>
  ${activeOffers().slice(0,2).map(offerCard).join("")}
  <div class="trust-badges"><span>${iconSvg("truck","trust-svg")}<b>${t("trustFast")}</b><small>${t("trustFastSub")}</small></span><span>${iconSvg("shield","trust-svg")}<b>${t("trustCod")}</b><small>${t("trustCodSub")}</small></span><span>${WA_ICON}<b>${t("trustWa")}</b><small>${t("trustWaSub")}</small></span></div>`;
}
function vCatalog(){
  const list = filteredProducts();
  return `${pageHead(t("productCatalog"),"home")}
  <div class="searchbar"><div class="search-box"><span>🔍</span><input type="search" placeholder="${t("search")}" value="${esc(catalogQ)}" oninput="catalogQ=this.value;renderCatalogList()"></div>
  ${filterBtnHTML()}</div>
  <div class="filters">${["All",...CATS].map(c=>`<button type="button" class="chip ${catalogCat===c?"active":""}" aria-pressed="${catalogCat===c}" onclick="openCategory('${c}')">${c==="All"?t("catAll"):catLabel(c)}</button>`).join("")}</div>
  ${activeChipsHTML()}
  <p class="muted result-count">${list.length} ${t("results")}</p>
  <div id="catalogList"><div class="grid">${list.map(productCard).join("")||'<div class="empty">'+t("noProduct")+(catalogCat!=="All"?' — '+esc(catLabel(catalogCat)):'')+'<br><br><button type="button" class="btn btn-pink" onclick="openCategory(\'All\')">'+t("catAll")+' →</button></div>'}</div></div>`;
}
function renderCatalogList(){ const el=document.getElementById("catalogList"); if(el) render(); const inp=document.querySelector('input[type=search]'); if(inp){inp.focus();inp.setSelectionRange(inp.value.length,inp.value.length);} }
function vOffers(){ return `${pageHead(t("offerCard"),"home")}${activeOffers().map(offerCard).join("")||'<div class="empty">'+t("noOffers")+'</div>'}`; }
function vProduct(id){
  const p = productById(id); if(!p) return `<div class="empty">Product pawa jay nai</div>`;
  const waText = `Assalamu alaikum, ami "${productName(p)}" order korte chai. Price: ${money(p.price)} / SAR ${p.sar}. Delivery city: Riyadh.`;
  const savePct = p.old>p.price ? Math.round((1-p.price/p.old)*100) : 0;
  const occIcon = {Birthday:"🎂",Anniversary:"💍",Love:"❤️",Sorry:"😊",Eid:"🌙"};
  return `<div class="detail-page">${pageHead(t("productDetails"),"catalog",`<button class="round-btn" onclick="toggleFav('${p.id}')">${(S.favs||[]).includes(p.id)?"❤️":"🤍"}</button>`)}
  ${thumb(p,"detail-thumb")}
  <div class="gallery-thumbs">${[CAT_ICON[p.cat]||"🎁","💐","🍫","🎁"].map((e,i)=>`<div class="g-thumb ${i===0?"sel":""}" style="background:linear-gradient(135deg,hsl(${(p.hue||330)+i*18} 85% 84%),hsl(${(p.hue||330)+i*18} 75% 62%))">${e}</div>`).join("")}</div>
  <div class="detail-body">
  <div class="row-wrap" style="align-items:center"><span class="badge-inline">${t("bestSeller")}</span><span class="in-stock">● ${p.stock>0?t("inStock"):t("outStock")}</span></div>
  <h2 class="detail-title">${esc(productName(p))}</h2>
  <div class="rating-row"><span class="stars">★★★★★</span> <b>${p.rating||"4.9"}</b> <span class="muted">(${p.orders||0}+ Order) • 🛍️ ${p.orders||0}+ Order</span><span class="premium-badge">👑 ${t("premium")}</span></div>
  <div class="price-row"><span class="price big">${money(p.price)}</span><span class="sar">| SAR ${p.sar}</span>${p.old?`<span class="old">${money(p.old)}</span>`:""}${savePct?`<span class="save-badge">SAVE ${savePct}%</span>`:""}</div>
  <div class="info-card"><h3>${t("desc")} <span class="crown">👑</span></h3><p>${esc(p.desc)}</p></div>
  ${(p.includes||[]).length?`<div class="info-card"><h3>${t("includes")} <span style="float:right">🎁</span></h3>
  <ul class="checklist two-col">${(p.includes||[]).map(i=>`<li>${esc(i)}</li>`).join("")}</ul></div>`:""}
  ${(p.occasion||[]).length?`<h3 class="mini-head">${t("occasion")}</h3><div class="row-wrap">${(p.occasion||[]).map((o,i)=>`<span class="occ-chip ${i===0?"sel":""}">${occIcon[o]||"🎁"} ${esc(o)}</span>`).join("")}</div>`:""}
  <div class="info-card delivery-info"><h3>${t("deliveryInfo")} <span style="float:right">🚚</span></h3>
  <div class="d-row"><span>📍 ${t("deliveryCity")}</span><b>Riyadh / Jeddah / Dammam</b></div>
  <div class="d-row"><span>🕐 ${t("deliveryTime")}</span><b>${t("sameDay")}</b></div>
  <div class="d-row"><span>🚚 ${t("deliveryCharge")}</span><b>${S.settings.deliveryConfirmed?("SAR "+deliverySARFor("Riyadh")+" ("+money(deliveryBDT("Riyadh"))+")"):t("chargePending")}</b></div></div>
  <div class="qty-row"><b>${t("qty")}</b><span class="qty-stepper"><button type="button" onclick="stepQty(-1);addonTotalUpdate('${p.id}')">−</button><input id="qty" type="number" min="1" value="1" onchange="addonTotalUpdate('${p.id}')"><button type="button" class="plus" onclick="stepQty(1);addonTotalUpdate('${p.id}')">+</button></span><span class="only-left">${t("onlyLeft")} ${p.stock||8} ${t("left")}! 🔥</span></div>
  <h3 class="mini-head">${t("addons")}</h3>
  <p class="muted addon-note">${t("addonAllCats")} (${addonProducts(p.id).length})</p>
  <input type="search" class="addon-search" placeholder="${t("addonSearch")}" oninput="filterAddons(this.value)">
  <div class="addon-list">
  ${addonProducts(p.id).map(a=>`<label class="addon-row" data-search="${esc((productName(a)+" "+a.cat+" "+catLabel(a.cat)).toLowerCase())}">${a.img?`<img class="addon-img" src="${esc(a.img)}" alt="${esc(productName(a))}">`:`<span class="addon-emoji">${CAT_ICON[a.cat]||"🎁"}</span>`}<span class="addon-text"><b>${esc(productName(a))}</b><small>${esc(catLabel(a.cat))}</small></span><span class="addon-price">+ ${money(addonPriceOf(a))} | SAR ${addonSarOf(a)}${+a.addonPrice>0?` <small class="addon-custom-tag">Custom</small>`:""}</span><input type="checkbox" class="addon" value="${a.id}" onchange="addonTotalUpdate('${p.id}')"></label>`).join("")||`<div class="empty">${t("addonNone")}</div>`}
  </div>
  <div id="addonTotal" class="addon-total"></div>
  </div>
  <div class="sticky-actions sticky-cart"><a id="detailWaBtn" class="btn btn-wa wa-sticky-mini wa-round" target="_blank" rel="noopener" aria-label="${t("waOrder")}" title="${t("waOrder")}" href="${waLink(waText)}">${WA_ROUND_ICON}</a>
  <button class="btn btn-cart" onclick="addToCart('${p.id}',true)">${iconSvg("cart","btn-svg")} ${t("addToCart")}${cartQtyOf(p.id)?` (${cartQtyOf(p.id)})`:""}</button>
  <button class="btn btn-pink" onclick="startOrder('${p.id}',true)">${t("orderNow")} →</button></div></div>`;
}
function stepQty(d){ const el=document.getElementById("qty"); if(el) el.value=Math.max(1,(parseInt(el.value||"1",10)||1)+d); }
function startOrder(id, withAddons){
  const p = productById(id); if(!p) return;
  let addons = [], qty = 1;
  if(withAddons){
    qty = Math.max(1, parseInt(document.getElementById("qty")?.value||"1",10)||1);
    addons = collectAddons();
  }
  pendingOrder = {productId:id, product:productName(p), productImage:p.img||"", qty, addons, unit:p.price, sar:p.sar};
  go("order");
}
function phoneField(prefix,label,val){
  return `${label?`<label>${label}</label>`:""}<div class="row"><select name="${prefix}Code" style="flex:0 0 118px">
  <option value="+880">🇧🇩 +880</option><option value="+966">🇸🇦 +966</option></select>
  <input name="${prefix}" required placeholder="1XXXXXXXXX / 5XXXXXXXX" value="${esc(val||"")}"></div>`;
}
function orderTotals(city, couponCode){
  const p = pendingOrder || {unit:0,qty:1,addons:[]};
  const subtotal = (p.cart ? p.unit : p.unit*p.qty) + (p.addons||[]).reduce((a,x)=>a+x.price,0);
  const offer = activeOffers().find(o=>String(o.code||"").toUpperCase()===String(couponCode||"").trim().toUpperCase());
  const discount = offer ? Math.round(subtotal*(offer.pct||0)/100) : 0;
  const pending = !S.settings.deliveryConfirmed;
  const delivery = pending ? 0 : deliveryBDT(city||"Riyadh");
  return {subtotal, discount, coupon:offer?offer.code:"", delivery, deliveryPending:pending,
          deliverySAR:deliverySARFor(city||"Riyadh"), total:subtotal+delivery-discount};
}
function orderFormCity(){
  const sel=document.getElementById("ordCity"), other=document.getElementById("ordCityOther");
  if(!sel) return "Riyadh";
  return sel.value==="__other" ? String((other&&other.value)||"").trim() : sel.value;
}
function updateOrderTotals(){
  const couponEl=document.getElementById("ordCoupon"), amtEl=document.getElementById("payAmount");
  const tt=orderTotals(orderFormCity(), couponEl?couponEl.value:"");
  const set=(id,txt)=>{ const el=document.getElementById(id); if(el) el.textContent=txt; };
  set("ordSubtotal", money(tt.subtotal));
  const dRow=document.getElementById("ordDiscountRow"); if(dRow) dRow.style.display=tt.discount?"flex":"none";
  set("ordDiscount","-"+money(tt.discount));
  set("ordDelivery", tt.deliveryPending ? t("chargePending") : money(tt.delivery)+" (SAR "+tt.deliverySAR+")");
  set("ordTotal", money(tt.total)+(tt.deliveryPending?" + "+t("deliveryServiceCharge"):""));
  set("ordPayRequest", t("payRequest").replace("{amt}",money(tt.total))+(tt.deliveryPending?" + "+t("deliveryServiceCharge")+" ("+t("chargePending")+")":""));
  const amt=amtEl?+amtEl.value||0:0;
  set("ordBakiAfter", money(Math.max(tt.total-amt,0)));
  return tt;
}
function setOrderPayAmount(mode){
  const tt=updateOrderTotals(), amtEl=document.getElementById("payAmount");
  if(amtEl) amtEl.value = mode==="full" ? tt.total : Math.ceil(tt.total/2);
  document.querySelectorAll(".amt-chip").forEach(b=>b.classList.toggle("sel",b.dataset.mode===mode));
  updateOrderTotals();
}
function orderCityChange(){
  const sel=document.getElementById("ordCity"), wrap=document.getElementById("ordCityOtherWrap");
  if(wrap) wrap.style.display = (sel&&sel.value==="__other") ? "block" : "none";
  updateOrderTotals();
}
function vOrder(){
  if(!pendingOrder) return `<div class="empty">${t("selectProduct")}<br><br><button class="btn btn-pink" onclick="go('catalog')">${t("viewCatalog")}</button></div>`;
  const p = pendingOrder, sr = S.savedReceiver||{};
  const prod = productById(p.productId);
  const img = p.productImage || (prod&&prod.img) || "";
  const savedCity = sr.city||"Riyadh";
  const cityKnown = SAUDI_CITIES.includes(savedCity);
  const tt = orderTotals(cityKnown?savedCity:"Riyadh", "");
  const districtOpts = `<option value="">${t("selectDistrict")}</option>`+BD_DISTRICTS.map(d=>
    `<option value="${esc(d[0])}" ${sr.district===d[0]?"selected":""}>${LANG==="bn"?esc(d[1])+" — "+esc(d[0]):esc(d[0])+" — "+esc(d[1])}</option>`).join("");
  const cityOpts = `<option value="">${t("selectCity")}</option>`+SAUDI_CITIES.map(c=>
    `<option value="${esc(c)}" ${savedCity===c?"selected":""}>${esc(c)}</option>`).join("")+
    `<option value="__other" ${!cityKnown&&savedCity?"selected":""}>${t("otherCity")}</option>`;
  return `${pageHead(t("orderForm"),"catalog")}
  <div class="panel order-product-panel"><h3>🎁 ${t("selectedProduct")}</h3>
  ${(p.items&&p.items.length)?p.items.map(x=>`<div class="cart-row order-cart-row">
    ${x.img?`<img class="cart-img" src="${esc(x.img)}" alt="${esc(x.name)}">`:`<span class="cart-img cart-img-emoji">${CAT_ICON[x.cat]||"🎁"}</span>`}
    <div class="cart-info"><b>${esc(x.name)} × ${x.qty}</b><div class="muted">${money(x.price)} ${t("eachPrice")}${x.sar?` | SAR ${x.sar}`:""}</div></div>
    <div class="cart-line-total">${money(x.price*x.qty)}</div></div>`).join(""):`<div class="order-product-head">
    ${img?`<img src="${esc(img)}" alt="${esc(p.product)}">`:`<span class="summary-emoji">🎁</span>`}
    <div><h3 style="margin:0">${esc(p.product)} × ${p.qty}</h3>
    <div class="muted">${t("unitPrice")}: <b style="color:var(--pink)">${money(p.unit)}</b>${p.sar?` <small>| SAR ${p.sar}</small>`:""} × ${p.qty}</div></div>
  </div>`}
  ${p.addons.map(a=>`<div class="summary-line"><span>+ ${esc(a.name)}${a.cat?` <small>(${esc(catLabel(a.cat))})</small>`:""}</span><span>${money(a.price)}</span></div>`).join("")}
  <div class="summary-line total"><span>${t("subtotal")}</span><span id="ordSubtotal">${money(tt.subtotal)}</span></div></div>
  <form class="panel" onsubmit="submitOrder(event)">
  <h3>${t("senderInfo")}</h3>
  <label>${t("senderName")}</label><input name="sender" required value="${esc(S.user?.name||"")}">
  <label>${t("district")}</label><select name="district" required>${districtOpts}</select>
  ${phoneField("senderPhone",t("senderPhone"), S.user?.phone?.replace(/^\+(880|966)/,"")||"")}
  <h3>${t("receiverInfo")}</h3>
  <label>${t("receiverName")}</label><input name="receiver" required value="${esc(sr.name||"")}">
  ${phoneField("receiverPhone",t("receiverPhone"), sr.phone||"")}
  <label>${t("city")}</label><select name="city" id="ordCity" required onchange="orderCityChange()">${cityOpts}</select>
  <div id="ordCityOtherWrap" style="display:${!cityKnown&&savedCity?"block":"none"}"><label>${t("otherCity")}</label><input name="cityOther" id="ordCityOther" placeholder="${t("otherCityPh")}" value="${!cityKnown?esc(savedCity):""}" oninput="updateOrderTotals()"></div>
  <label>${t("address")}</label><textarea name="address" required rows="2">${esc(sr.address||"")}</textarea>
  <label>${t("noteLabel")}</label><textarea name="note" rows="2" placeholder="${t("notePh")}"></textarea>
  <div class="row"><div><label>${t("date")}</label><input type="date" name="date" required min="${todayISO()}" value="${todayISO()}"></div>
  <div><label>${t("time")}</label><select name="time"><option>10:00 AM - 12:00 PM</option><option>12:00 - 2:00 PM</option><option>2:00 - 4:00 PM</option><option selected>4:00 - 6:00 PM</option><option>6:00 - 8:00 PM</option><option>8:00 - 10:00 PM</option></select></div></div>
  <label>${t("cardMsg")}</label><textarea name="card" rows="2" placeholder="${t("cardPh")}"></textarea>
  <label>${t("couponLabel")}</label><input name="coupon" id="ordCoupon" placeholder="ROYAL20" oninput="updateOrderTotals()">
  <label class="toggle"><span>${t("saveAddr")}</span><input type="checkbox" name="saveAddr" checked></label>
  <h3 style="margin-top:20px">👛 ${t("orderPayment")}</h3>
  <div class="summary-line"><span>${t("productPrice")}</span><span>${money(tt.subtotal)}</span></div>
  <div class="summary-line" id="ordDiscountRow" style="display:none"><span>Discount</span><span id="ordDiscount">-${money(0)}</span></div>
  <div class="summary-line"><span>🚚 ${t("deliveryServiceCharge")}</span><span id="ordDelivery">${tt.deliveryPending?t("chargePending"):money(tt.delivery)+" (SAR "+tt.deliverySAR+")"}</span></div>
  ${tt.deliveryPending?`<div class="notice">ℹ️ ${t("chargePendingNote")}</div>`:""}
  <div class="summary-line total"><span>${t("total")}</span><span id="ordTotal">${money(tt.total)}${tt.deliveryPending?" + "+t("deliveryServiceCharge"):""}</span></div>
  <p class="pay-request" id="ordPayRequest">${t("payRequest").replace("{amt}",money(tt.total))}${tt.deliveryPending?" + "+t("deliveryServiceCharge")+" ("+t("chargePending")+")":""}</p>
  ${payMethodRowsHTML()}
  <label>${t("payNowAmount")}</label>
  <div class="advance-row" style="margin-bottom:10px">
    <button type="button" class="advance-card amt-chip sel" data-mode="advance" onclick="setOrderPayAmount('advance')"><span class="radio-dot"></span><span>${t("halfAdvance")}<br><b>${money(Math.ceil(tt.total/2))}</b></span></button>
    <button type="button" class="advance-card amt-chip" data-mode="full" onclick="setOrderPayAmount('full')"><span class="radio-dot"></span><span>${t("fullPay")}<br><b>${money(tt.total)}</b></span></button>
  </div>
  <input name="payAmount" id="payAmount" type="number" min="1" step="1" required value="${Math.ceil(tt.total/2)}" placeholder="${t("amountPh")}" oninput="updateOrderTotals()">
  <div class="summary-line"><span>${t("bakiAfter")}</span><span id="ordBakiAfter">${money(tt.total-Math.ceil(tt.total/2))}</span></div>
  <label class="upload-box">☁️<b>${t("uploadShot")}</b><small>JPG, PNG up to 5MB</small><span class="upload-btn">${t("upload")}</span>
  <input type="file" name="payProof" accept="image/*" hidden onchange="previewFile(this,'payPreview')"></label>
  <div id="payPreview"></div>
  <label>${t("trx")}</label><input name="trxid" placeholder="${t("trxPh")}">
  <button class="btn btn-pink btn-block big-btn" style="margin-top:14px">${t("confirmPay")} →</button>
  <p class="verify-note">🛡️ ${t("verifyNote")}</p></form>`;
}
function submitOrder(e){
  e.preventDefault();
  const f = new FormData(e.target), p = pendingOrder;
  if(!p) return;
  const district = String(f.get("district")||"").trim();
  const citySel = String(f.get("city")||"").trim();
  const city = citySel==="__other" ? String(f.get("cityOther")||"").trim() : citySel;
  if(!district || !city){ toast(t("districtCityRequired")); return; }
  const date = String(f.get("date")||"");
  if(!date || date < todayISO()){ toast(t("datePast")); return; }
  const tt = orderTotals(city, f.get("coupon"));
  const method = PAY_METHODS_3.includes(String(f.get("method")||"")) ? String(f.get("method")) : payMethodSel;
  const amount = Math.round(+f.get("payAmount")||0);
  if(!(amount>0) || amount>tt.total){ toast(t("amountInvalid")+" ("+money(tt.total)+")"); return; }
  const proofInput = e.target.querySelector('input[name="payProof"]');
  const proof = (proofInput && proofInput.dataset && proofInput.dataset.data) || "";
  const trxid = String(f.get("trxid")||"").trim();
  const senderPhone = f.get("senderCode")+f.get("senderPhone");
  let orderCode = "RGB-"+(1000+S.orders.length+1);
  while(S.orders.some(o=>o.id===orderCode)) orderCode = "RGB-"+Math.floor(1000+Math.random()*9000);
  const order = {id:orderCode, product:p.product, productId:p.productId||"", productImage:p.productImage||"", qty:p.qty, addons:p.addons, items:p.items||null,
    customerId:(S.user&&S.user.id)||"", customerEmail:(S.user&&S.user.email)||"",
    customerName:f.get("sender"), customerPhone:(S.user&&S.user.phone)||senderPhone,
    district, note:String(f.get("note")||"").trim(),
    subtotal:tt.subtotal, delivery:tt.delivery, deliveryPending:tt.deliveryPending, discount:tt.discount, coupon:tt.coupon, total:tt.total,
    paid:amount, payStatus:amount>=tt.total?"Full Paid":"Advance Paid", status:"Confirmed",
    sender:f.get("sender"), senderPhone,
    receiver:f.get("receiver"), receiverPhone:f.get("receiverCode")+f.get("receiverPhone"),
    city, address:f.get("address"), date, time:f.get("time"), card:f.get("card"),
    method, rider:"", photo:"", readyPhoto:"", deliveryPhoto:"", trxid,
    firstPaymentProof:proof, firstPaymentMethod:method, firstPaymentTrxid:trxid, firstPaymentAmount:amount,
    secondPaymentProof:"", secondPaymentMethod:"", secondPaymentTrxid:"", secondPaymentAmount:0};
  S.orders.unshift(order);
  if(f.get("saveAddr")) S.savedReceiver={name:order.receiver,phone:String(f.get("receiverPhone")),city,address:order.address,district};
  if(p.cart) S.cart=[];
  save(); pendingOrder=null; payMode="advance"; myOrdersLoadedFor="";
  toast("Order toiri hoyeche: "+order.id+" • "+t("paymentRecorded"));
  go("payment", order.id);
  sbInsertOrder(order).then(()=>sbSyncPaymentProof(order)); /* backend best-effort; fail hole WhatsApp flow cholbe */
}
function orderSummaryText(o){
  const itemLines = ((o.items&&o.items.length) ? o.items.map((x,i)=>(i+1)+". "+x.name+" x"+x.qty+" — "+money(x.price*x.qty)).join("\n") : o.product+" x"+o.qty)
    + ((o.addons&&o.addons.length)?"\nAdd-On:\n"+o.addons.map(a=>"+ "+a.name+(a.cat?" ("+a.cat+")":"")+" — "+money(a.price)).join("\n"):"");
  return `Assalamu alaikum, amar order ${o.id}\nProduct:\n${itemLines}\nCustomer: ${o.sender||o.customerName||""}${o.district?" ("+o.district+")":""}\nReceiver: ${o.receiver} (${o.receiverPhone})\nCity: ${o.city}\nAddress: ${o.address}\nDelivery: ${o.date} ${o.time}\nTotal: ${money(o.total)}${o.deliveryPending?" + delivery charge (Admin confirm korbe)":""}\nPaid: ${money(o.paid)} | Baki: ${money(Math.max(o.total-o.paid,0))}\nPayment: ${o.method||"-"}${o.trxid?" TrxID: "+o.trxid:""}\nNote: ${o.note||"-"}\nCard: ${o.card||"-"}`;
}

/* ---------- Payment ---------- */
function vPayment(id){
  const o = findOrder(id); if(!o) return `<div class="empty">Order pawa jay nai</div>`;
  const baki = Math.max(o.total - o.paid, 0);
  const delivered = o.status==="Delivered" || !!o.deliveryPhoto;
  const head = delivered&&baki>0
    ? `<div class="delivered-logo">${logoChip()}</div><div class="delivered-head"><div class="check-circle">✓</div><h2>${t("deliveredTitle")}</h2><span class="order-id-chip">🧾 Order ID&nbsp; ${o.id}</span></div>`
    : `${pageHead(t("payment"),"myorders",logoChip())}<div class="order-id-line">Order ID: <b>${o.id}</b></div>`;
  return `${head}
  ${o.firstPaymentAmount>0?`<div class="notice">✅ ${t("paymentRecorded")}: ${brandBadge(o.firstPaymentMethod||o.method)} <b>${esc(o.firstPaymentMethod||o.method||"")}</b> ${money(o.firstPaymentAmount)}${o.firstPaymentTrxid?" • TrxID: "+esc(o.firstPaymentTrxid):""}</div>`:""}
  <div class="panel summary-card"><div class="summary-head"><h3>🎁 ${t("orderSummary")}</h3><span class="item-chip">1 ${t("item")}</span></div>
  <div class="summary-product">${o.productImage?`<img class="summary-img" src="${esc(o.productImage)}" alt="${esc(o.product)}">`:'<span class="summary-emoji">💐</span>'}<div><b>${esc(o.product)} × ${o.qty}</b><br><span class="muted">📍 ${esc(o.city)}, Saudi Arabia${o.district?" • "+esc(o.district):""}</span></div></div>
  ${delivered&&(o.deliveryPhoto||o.photo)?`<h3 style="margin-top:14px">🖼️ ${t("photoProof")} <span class="status green" style="float:right">✓ ${t("delivered")}</span></h3><img class="preview-img" src="${o.deliveryPhoto||o.photo}" alt="Delivery photo proof"><div class="muted">${t("receiver")}: ${esc(o.receiver)} • ${esc(o.city)}</div>`:""}
  <div class="summary-line"><span>${t("productPrice")}</span><span>${money(o.subtotal ?? o.total)}</span></div>
  <div class="summary-line"><span>🚚 ${t("deliveryServiceCharge")}</span><span>${o.deliveryPending?t("chargePending"):money(o.delivery||0)}</span></div>
  ${o.discount?`<div class="summary-line"><span>Discount (${esc(o.coupon)})</span><span>-${money(o.discount)}</span></div>`:""}
  <div class="summary-line"><span>${t("advancePaid")}</span><span class="paid-green">${money(o.paid)} ✓</span></div>
  <div class="summary-line total"><span>${baki>0?t("baki"):t("total")}</span><span>${money(baki>0?baki:o.total)} <small>| SAR ${Math.round((baki>0?baki:o.total)/(S.settings.sarRate||24.5))}</small></span></div>
  ${o.deliveryPending?`<div class="notice">ℹ️ ${t("chargePendingNote")}</div>`:""}
  </div>
  ${baki<=0?`<div class="panel"><h3>✅ ${t("fullPaid")}</h3><p class="muted">${t("fullPaidNote")} ${t("verifyNote")}</p>
    <a class="btn btn-wa" target="_blank" rel="noopener" href="${waLink(orderSummaryText(o))}">${WA_ICON} ${t("waSendOrder")}</a>
    <button class="btn btn-pink btn-block" style="margin-top:10px" onclick="go('myorders')">${t("myOrders")}</button></div>`
  :`<form onsubmit="submitPayment(event,'${o.id}')">
  ${delivered?`<div class="baki-banner"><h3>✅ ${t("secondPayTitle")}</h3><p>${t("secondPayBody").replace("{amt}","<b>"+money(baki)+"</b>")}</p></div>`
            :`<p class="pay-request">${t("payRequest").replace("{amt}",money(baki))}</p>`}
  <h3 class="mini-head">👛 ${t("orderPayment")}</h3>
  ${payMethodRowsHTML()}
  <label>${t("payNowAmount")}</label>
  <input name="payAmount" type="number" min="1" step="1" required value="${baki}" placeholder="${t("amountPh")}">
  <label class="upload-box">☁️<b>${t("uploadShot")}</b><small>JPG, PNG up to 5MB</small><span class="upload-btn">${t("upload")}</span>
  <input type="file" name="payProof" accept="image/*" hidden onchange="previewFile(this,'payPreview')"></label>
  <div id="payPreview"></div>
  <label>${t("trx")}</label><input name="trxid" placeholder="${t("trxPh")}">
  <button class="btn btn-pink btn-block big-btn" style="margin-top:16px">${delivered?t("bakiConfirm"):t("confirmPayment")} →</button>
  <p class="verify-note">🛡️ ${delivered?t("verifyBaki"):t("verifyNote")}</p>
  <a class="btn btn-wa btn-block" target="_blank" rel="noopener" href="${waLink(orderSummaryText(o))}">${WA_ICON} ${t("waSend")}</a>
  <button type="button" class="btn btn-ghost btn-block" style="margin-top:10px" onclick="go('myorders')">${t("myOrders")}</button>
  </form>`}`;
}
function compressImageFile(file, cb){
  const r = new FileReader();
  r.onload = () => {
    const img = new Image();
    img.onload = () => {
      let data = r.result;
      try{
        const max=1000, scale=Math.min(1,max/Math.max(img.width,img.height));
        const c=document.createElement("canvas");
        c.width=Math.round(img.width*scale); c.height=Math.round(img.height*scale);
        c.getContext("2d").drawImage(img,0,0,c.width,c.height);
        data=c.toDataURL("image/jpeg",0.82);
      }catch(e){}
      cb(data);
    };
    img.onerror = () => cb(r.result);
    img.src = r.result;
  };
  r.readAsDataURL(file);
}
function previewFile(input, targetId){
  const file = input.files && input.files[0]; if(!file) return;
  compressImageFile(file, data => {
    const el=document.getElementById(targetId);
    if(el) el.innerHTML=`<img class="preview-img" src="${data}" alt="Preview">`;
    input.dataset.data=data;
  });
}
function submitPayment(e,id,stayDetail){
  e.preventDefault();
  const o = findOrder(id); if(!o) return;
  if(!S.orders.some(x=>x.id===o.id)) S.orders.unshift(o);
  const f = new FormData(e.target), baki = Math.max(o.total-o.paid,0), paidBefore = o.paid||0;
  const typed = Math.round(+f.get("payAmount")||0);
  const amount = typed>0 ? typed : (payMode==="full" ? baki : Math.ceil(baki/2));
  if(!(amount>0) || amount>baki){ toast(t("amountInvalid")+" ("+money(baki)+")"); return; }
  const method = PAY_METHODS_3.includes(String(f.get("method")||"")) ? String(f.get("method")) : payMethodSel;
  const proofInput = e.target.querySelector('input[name="payProof"]');
  const proof = (proofInput && proofInput.dataset && proofInput.dataset.data) || "";
  const trxid = String(f.get("trxid")||"").trim();
  o.paid += amount; o.method = method; if(trxid) o.trxid = trxid;
  /* First payment proof alada save; pore baki payment hole second proof */
  if(!o.firstPaymentAmount && paidBefore<=0){
    o.firstPaymentProof = proof; o.firstPaymentMethod = method;
    o.firstPaymentTrxid = trxid; o.firstPaymentAmount = amount;
  } else {
    o.secondPaymentProof = proof || o.secondPaymentProof || "";
    o.secondPaymentMethod = method;
    o.secondPaymentTrxid = trxid || o.secondPaymentTrxid || "";
    o.secondPaymentAmount = (o.secondPaymentAmount||0) + amount;
  }
  o.payStatus = o.paid>=o.total ? "Full Paid" : "Advance Paid";
  save(); toast("Payment record hoyeche: "+money(amount)+" ("+o.payStatus+") — Admin verify korbe");
  /* Second/baki payment hole Admin-ke chat-e flag/message (needs-human) */
  if(paidBefore>0){
    const msgText = "🧾 Second/baki payment proof pathano hoyeche — Order "+o.id+", "+method+" "+money(amount)+(trxid?", TrxID: "+trxid:"")+". Admin verify kore Full Paid confirm korun.";
    S.chat.push({from:"me", text:msgText, at:Date.now()}); save();
    sbInsertChat(msgText, {needsHuman:true, orderCode:o.id,
      customerPhone:o.senderPhone||o.customerPhone||"", customerEmail:o.customerEmail||"", customerName:o.sender||o.customerName||""});
  }
  go(stayDetail ? "orderdetail" : "myorders", stayDetail ? o.id : undefined);
  sbSyncPaymentProof(o); /* proof sync sobar; paid/pay_status shudhu Owner (sbSyncOrderPayment-e) */
}

/* ---------- Customer account: Instagram-style login / sign up ---------- */
function authBrand(){
  return `<div class="auth-brand">
    <img class="auth-logo" src="logo-icon.png" alt="ROYAL GIFT BOX SA logo">
    <div class="auth-name"><span class="brand-crown" aria-hidden="true">♛</span><span class="brand-royal">ROYAL</span><span class="brand-giftbox">GIFT BOX</span><span class="brand-sa"><i></i>SA<i></i></span></div>
  </div>`;
}
function showAuth(mode){ authMode = mode; view = {name:"profile"}; render(); window.scrollTo({top:0,behavior:'instant'}); }
function vAuth(){
  const langBtns = `<div class="auth-lang lang-toggle" role="group" aria-label="Language / ভাষা">
    <button class="${LANG==="bn"?"active":""}" onclick="setLang('bn')">বাংলা</button><button class="${LANG==="en"?"active":""}" onclick="setLang('en')">EN</button></div>`;
  let body = "";
  if(authMode==="signup"){
    body = `<form class="auth-form" onsubmit="doSignup(event)">
      <input name="name" required autocomplete="name" placeholder="${t("fullName")}">
      ${phoneField("phone","")}
      <input name="email" type="email" required autocomplete="email" placeholder="${t("emailAddr")}">
      <input name="password" type="password" required minlength="6" autocomplete="new-password" placeholder="${t("password")}">
      <button class="auth-pill auth-pill-main">${t("signUp")}</button>
    </form>
    <p class="auth-switch">${t("alreadyAccount")} <button type="button" class="auth-link" onclick="showAuth('login')">${t("logIn")}</button></p>`;
  } else if(authMode==="forgot"){
    body = `<form class="auth-form" onsubmit="doForgot(event)">
      <input name="identifier" required autocomplete="username" placeholder="${t("loginIdPh")}">
      <button class="auth-pill auth-pill-main">${t("resetPass")}</button>
    </form>
    <p class="auth-switch"><button type="button" class="auth-link" onclick="showAuth('login')">${t("backToLogin")}</button></p>`;
  } else {
    body = `<form class="auth-form" onsubmit="doLogin(event)">
      <input name="identifier" required autocomplete="username" placeholder="${t("loginIdPh")}">
      <input name="password" type="password" required autocomplete="current-password" placeholder="${t("password")}">
      <button class="auth-pill auth-pill-main">${t("logIn")}</button>
    </form>
    <p class="auth-forgot"><button type="button" class="auth-link" onclick="showAuth('forgot')">${t("forgotPass")}</button></p>
    <div class="auth-spacer"></div>
    <button type="button" class="auth-pill auth-pill-outline" onclick="showAuth('signup')">${t("createAccount")}</button>`;
  }
  return `<section class="auth-wrap">
    <button class="auth-back" onclick="go('home')" aria-label="Back">‹</button>${langBtns}
    ${authBrand()}${body}
    <p class="auth-guest"><button type="button" class="auth-link muted-link" onclick="go('home')">${t("guestBrowse")}</button></p>
  </section>`;
}
function vProfile(){
  const u = S.user;
  if(!u) return vAuth();
  const isStaff = S.role!=="Customer";
  return `${pageHead(t("myAccount"),"home",'<button class="round-btn" onclick="go(\'chat\')">🔔</button>')}
  <div class="panel"><h3>${t("greeting")}, ${esc(u.name||"Customer")}</h3>
    <p class="muted">${esc(u.email||"")}${u.phone?"<br>"+esc(u.phone):""}</p>
    <p><span class="status ${isStaff?"blue":"green"}">${esc(S.role)}${S.isOwner?" (Owner)":""}</span></p>
    <div class="row-wrap">
    ${isStaff?`<button class="btn btn-pink" onclick="go('admin')">👑 ${t("adminPanel")}</button>`:""}
    ${isStaff?"":`<button class="btn btn-pink" onclick="goOrders()">📦 ${t("myOrders")}</button>`}
    ${isStaff?`<button class="btn btn-ghost" onclick="goAdminTab('users')">👥 ${t("appUsers")}</button>`:""}
    <button class="btn btn-ghost" onclick="go('chat')">${WA_ICON} ${t("helpChat")}</button>
    <button class="btn btn-danger" onclick="doLogout()">${t("logout")}</button></div></div>
  ${S.savedReceiver?`<div class="panel"><h3>${t("savedAddr")}</h3><p><strong>${esc(S.savedReceiver.name)}</strong><br><span class="muted">${esc(S.savedReceiver.address)}, ${esc(S.savedReceiver.city)}</span></p></div>`:""}
  <div class="panel"><h3>${t("help")}</h3><div class="row-wrap">
  <button class="btn btn-ghost" onclick="go('chat')">${WA_ICON} App-e Chat / Voice</button>
  <a class="btn btn-wa" target="_blank" rel="noopener" href="${waLink("Assalamu alaikum, amar help lagbe")}">${WA_ICON} WhatsApp Help</a></div></div>`;
}
function phoneEmailMap(){
  try{ return JSON.parse(localStorage.getItem("rgb_phone_email")||"{}"); }catch(e){ return {}; }
}
function rememberPhoneEmail(phone,email){
  if(!phone||!email) return;
  const m = phoneEmailMap(); m[String(phone).replace(/\D/g,"")] = String(email).toLowerCase();
  try{ localStorage.setItem("rgb_phone_email", JSON.stringify(m)); }catch(e){}
}
function identifierToEmail(id){
  const v = String(id||"").trim();
  if(v.includes("@")) return v.toLowerCase();
  const digits = v.replace(/\D/g,"");
  if(digits.length>=7){
    const m = phoneEmailMap();
    return m[digits] || m["880"+digits.replace(/^0/,"")] || m["966"+digits.replace(/^0/,"")] || "";
  }
  return "";
}
async function resolveRole(email){
  /* Role backend thekei asbe: owner RPC, tarpor staff_members. Fail hole Customer. */
  let role = "Customer", owner = false, staffName = "", staffPhone = "";
  try{
    const isOwn = await sbFetch("/rest/v1/rpc/is_owner", {method:"POST", body:"{}"});
    if(isOwn===true){ owner = true; role = "Admin"; }
  }catch(e){}
  if(!owner){
    try{
      const r = await sbFetch("/rest/v1/rpc/current_staff_role", {method:"POST", body:"{}"});
      const map = {admin:"Admin",moderator:"Moderator",staff:"Staff",rider:"Rider",support:"Support"};
      if(r && map[String(r).toLowerCase()]) role = map[String(r).toLowerCase()];
    }catch(e){}
  }
  if(role==="Customer"){
    try{
      const rows = await sbFetch("/rest/v1/staff_members?select=role,status,name,phone&email=eq."+encodeURIComponent(email), {method:"GET"});
      const row = (rows||[]).find(x=>String(x.status||"active")==="active");
      if(row){
        const map = {admin:"Admin",moderator:"Moderator",staff:"Staff",rider:"Rider",support:"Support"};
        role = map[String(row.role||"").toLowerCase()] || "Staff";
        staffName = row.name||""; staffPhone = row.phone||"";
      }
    }catch(e){
      toast(LANG==="bn" ? "Staff check kora jay nai — Customer hisebe login hoyeche. Add-on SQL run kora ache kina check korun."
                        : "Could not check staff role — signed in as Customer. Please check the add-on SQL is run.");
    }
  }
  return {role, owner, staffName, staffPhone};
}
async function finishAuth(data, fallback){
  fallback = fallback || {};
  if(!data || !data.access_token) throw new Error("Login hoy nai");
  const user = data.user || {};
  const meta = user.user_metadata || {};
  const email = String(user.email || fallback.email || "").toLowerCase();
  try{ sessionStorage.setItem("rgb_sb_token", data.access_token);
       sessionStorage.setItem("rgb_sb_email", email); }catch(e){}
  const r = await resolveRole(email);
  S.role = r.role; S.isOwner = !!r.owner;
  S.user = {id: user.id || fallback.id || "", name: meta.name || fallback.name || r.staffName || email.split("@")[0] || "Customer",
            email: email, phone: meta.phone || fallback.phone || r.staffPhone || ""};
  rememberPhoneEmail(S.user.phone, email);
  myOrdersLoadedFor = ""; myBackendOrders = [];
  save();
  toast("✅ " + (LANG==="bn" ? "Login hoyeche" : "Logged in") + " — " + S.role);
  go(S.role==="Customer" ? "myorders" : "admin");
}
async function doLogin(e){
  e.preventDefault(); const f = new FormData(e.target);
  const email = identifierToEmail(f.get("identifier"));
  if(!email){ toast(LANG==="bn" ? "Email diye login korun — phone/username diye login ekhono chalu hoy nai. Notun hole Create new account korun."
                                : "Please log in with your email — phone/username login is not active yet. New here? Create new account."); return; }
  if(!supabaseReady()){ toast("Supabase connect kora nai"); return; }
  try{
    const data = await sbFetch("/auth/v1/token?grant_type=password", {method:"POST", anon:true,
      body:JSON.stringify({email:email, password:String(f.get("password")||"")})});
    await finishAuth(data, {email:email});
  }catch(err){ toast((LANG==="bn"?"Login fail: ":"Login failed: ") + err.message); }
}
async function doSignup(e){
  e.preventDefault(); const f = new FormData(e.target);
  const email = String(f.get("email")||"").trim().toLowerCase();
  const phone = String(f.get("phoneCode")||"") + String(f.get("phone")||"").trim();
  const name = String(f.get("name")||"").trim();
  if(!supabaseReady()){ toast("Supabase connect kora nai"); return; }
  try{
    const data = await sbFetch("/auth/v1/signup", {method:"POST", anon:true,
      body:JSON.stringify({email:email, password:String(f.get("password")||""),
        data:{name:name, phone:phone}})});
    rememberPhoneEmail(phone, email);
    if(data && data.access_token){ await finishAuth(data, {email:email, name:name, phone:phone}); }
    else{
      toast(LANG==="bn" ? "Account toiri hoyeche — email verify kore tarpor Log in korun."
                        : "Account created — please verify your email, then log in.");
      showAuth("login");
    }
  }catch(err){ toast((LANG==="bn"?"Sign up fail: ":"Sign up failed: ") + err.message); }
}
async function doForgot(e){
  e.preventDefault(); const f = new FormData(e.target);
  const email = identifierToEmail(f.get("identifier"));
  if(!email){ toast(LANG==="bn" ? "Password reset-er jonno email din." : "Enter your email for password reset."); return; }
  try{
    await sbFetch("/auth/v1/recover", {method:"POST", anon:true, body:JSON.stringify({email:email})});
    toast(LANG==="bn" ? "Password reset link email-e pathano hoyeche." : "Password reset link sent to your email.");
    showAuth("login");
  }catch(err){ toast((LANG==="bn"?"Reset fail: ":"Reset failed: ") + err.message); }
}
function doLogout(){
  try{ sessionStorage.removeItem("rgb_sb_token"); sessionStorage.removeItem("rgb_sb_email"); }catch(e){}
  S.user = null; S.role = "Customer"; S.isOwner = false; authMode = "login"; myBackendOrders=[]; myOrdersLoadedFor=""; appUsersState={loadedFor:"",loading:false,data:null,error:"",visitsMissing:false}; adminOrdersLoadedFor=""; save();
  toast(LANG==="bn" ? "Logout hoyeche" : "Logged out");
  go("profile");
}
function stepsHTML(status){
  const idx = STATUSES.indexOf(status);
  return `<div class="steps">${STATUSES.map((s,i)=>`<div class="step ${i<=idx?"done":""}"><i>${i<=idx?"✓":i+1}</i>${statusLabel(s)}</div>`).join("")}</div>`;
}
function digitsOnly(v){ return String(v||"").replace(/\D/g,""); }
function phoneMatch(a,b){
  const x=digitsOnly(a), y=digitsOnly(b);
  if(!x||!y) return false;
  return x===y || x.slice(-10)===y.slice(-10);
}
function isOwnOrder(o){
  if(!o || o.demo || !S.user) return false;
  if(S.user.id && o.customerId && String(o.customerId)===String(S.user.id)) return true;
  if(S.user.email && o.customerEmail && String(o.customerEmail).toLowerCase()===String(S.user.email).toLowerCase()) return true;
  if(S.user.phone && (phoneMatch(o.customerPhone,S.user.phone) || phoneMatch(o.senderPhone,S.user.phone))) return true;
  return false;
}
function myOrdersList(){
  if(!S.user) return [];
  const byId = {};
  (myBackendOrders||[]).forEach(o=>{ if(o && !o.demo) byId[o.id]=o; });
  (S.orders||[]).forEach(o=>{ if(isOwnOrder(o)) byId[o.id]=Object.assign({}, byId[o.id]||{}, o,
    {readyPhoto:o.readyPhoto||(byId[o.id]&&byId[o.id].readyPhoto)||"",
     deliveryPhoto:o.deliveryPhoto||o.photo||(byId[o.id]&&byId[o.id].deliveryPhoto)||""}); });
  return Object.values(byId).filter(o=>isOwnOrder(o) || (myBackendOrders||[]).some(b=>b.id===o.id));
}
function findOrder(id){
  return (S.orders||[]).find(o=>o.id===id) || (myBackendOrders||[]).find(o=>o.id===id) || null;
}
async function loadMyOrders(){
  if(!S.user || !supabaseReady() || !sbToken() || myOrdersLoading) return;
  const key = String(S.user.id||S.user.email||S.user.phone||"");
  if(!key || myOrdersLoadedFor===key) return;
  myOrdersLoading = true;
  try{
    const parts = [];
    if(S.user.id) parts.push("customer_id.eq."+encodeURIComponent(S.user.id));
    if(S.user.email) parts.push("customer_email.eq."+encodeURIComponent(S.user.email));
    if(S.user.phone) parts.push("customer_phone.eq."+encodeURIComponent(S.user.phone));
    const q = parts.length ? "&or=("+parts.join(",")+")" : "";
    const rows = await sbFetch("/rest/v1/app_orders?select=*&order=created_at.desc&limit=100"+q, {method:"GET"});
    myBackendOrders = (rows||[]).map(rowToOrder);
    myOrdersLoadedFor = key;
    if(view.name==="myorders" || view.name==="orderdetail") render();
  }catch(err){
    /* backend pull fail hole local own order-i dekhabe, demo na */
    myOrdersLoadedFor = key;
  }finally{ myOrdersLoading = false; }
}
function methodLine(o){
  if(!o.method) return "";
  return `<div class="method-line">${brandBadge(o.method)}<span>${esc(o.method)}</span>${o.trxid?`<span class="muted">• TrxID: ${esc(o.trxid)}</span>`:""}</div>`;
}
function orderCard(o, admin){
  const baki=o.total-o.paid;
  const ready = o.readyPhoto||"";
  return `<div class="panel"><div class="row-wrap" style="justify-content:space-between">
  <strong style="color:var(--navy)">${o.id}</strong>
  <span><span class="status blue">${statusLabel(o.status)}</span> <span class="status ${o.payStatus==="Full Paid"?"green":"amber"}">${payLabel(o.payStatus)}</span></span></div>
  <h3 style="margin:8px 0 2px">${esc(o.product)} × ${o.qty}</h3>
  <div class="muted">${t("receiver")}: ${esc(o.receiver)} • ${esc(o.city)} • ${esc(o.date)} ${esc(o.time)}<br>
  ${t("total")} ${money(o.total)} • ${t("paid")} ${money(o.paid)} • ${t("bakiShort")} ${money(baki)}</div>
  ${methodLine(o)}
  ${(o.status==="Delivered"||o.deliveryPhoto)&&baki>0?`<div class="baki-banner" onclick="go('orderdetail','${o.id}')"><h3>✅ ${t("secondPayTitle")}</h3><p>${t("secondPayBody").replace("{amt}","<b>"+money(baki)+"</b>")}</p></div>`:""}
  ${ready?`<div class="combo-thumb" onclick="go('orderdetail','${o.id}')"><img src="${ready}" alt="${t("comboReadyPhoto")}"><span>🎁 ${t("comboReady")}</span></div>`:""}
  ${stepsHTML(o.status)}<div class="tracking-bar"><span style="width:${(STATUSES.indexOf(o.status)+1)/STATUSES.length*100}%"></span></div><div class="tracking-label">📍 ${t("tracking")} — ${statusLabel(o.status)}</div>
  <div class="row-wrap">
  <button class="btn btn-pink btn-sm" onclick="go('orderdetail','${o.id}')">🧾 ${t("deliveryDetails")}</button>
  ${baki>0?`<button class="btn btn-ghost btn-sm" onclick="go('orderdetail','${o.id}')">${o.status==="Delivered"?t("bakiPayNow"):t("payNow")}</button>`:""}
  <a class="btn btn-wa btn-sm" target="_blank" rel="noopener" href="${waLink(orderSummaryText(o))}">WhatsApp</a>
  <button class="btn btn-ghost btn-sm" onclick="go('chat')">${t("helpChat")}</button></div></div>`;
}
function vMyOrders(){
  if(!S.user){
    return `${pageHead(t("myOrders"),"home")}
    <div class="panel" style="text-align:center;padding:34px 22px">
      <div style="font-size:52px">📦</div>
      <h3>${t("loginToSeeOrders")}</h3>
      <p class="muted">${t("loginNote")}</p>
      <button class="btn btn-pink big-btn" style="margin-top:12px" onclick="go('profile')">${t("logIn")} / ${t("createAccount")}</button>
    </div>`;
  }
  const mine = myOrdersList();
  return `${pageHead(t("myOrders"),"profile")}
  ${myOrdersLoading?'<div class="notice">'+t("loadingOrders")+'</div>':""}
  ${mine.map(o=>orderCard(o)).join("")||'<div class="empty">'+t("noOrder")+'</div>'}`;
}
function detailPayMethods(o){ return payMethodRowsHTML(); }
function vOrderDetail(id){
  if(!S.user) return vAuth();
  const o = findOrder(id);
  if(!o || o.demo) return `<div class="empty">${t("orderNotFound")}<br><br><button class="btn btn-pink" onclick="go('myorders')">${t("myOrders")}</button></div>`;
  if(S.role==="Customer" && !isOwnOrder(o) && !(myBackendOrders||[]).some(b=>b.id===o.id))
    return `<div class="empty">${t("orderNotFound")}</div>`;
  const baki = o.total - o.paid;
  const delivered = o.status==="Delivered";
  const ready = o.readyPhoto||"", delivery = o.deliveryPhoto||o.photo||"";
  const icon = delivered ? "✓" : o.status==="On Delivery" ? "🛵" : o.status==="Rider Niyeche" ? "🚚" : o.status==="Packing" ? "🎁" : "🧾";
  const title = delivered ? t("deliveredTitle") : statusLabel(o.status);
  const photoBlock = (src,label)=>`<div class="proof-photo"><img src="${src}" alt="${label}"><span class="proof-label">${label}</span></div>`;
  return `<div class="detail-top">
    <button class="round-btn" onclick="go('myorders')" aria-label="Back">‹</button>
    ${logoChip()}
    <a class="round-btn" target="_blank" rel="noopener" href="${waLink(orderSummaryText(o))}" aria-label="WhatsApp help">🎧</a>
  </div>
  <div class="delivered-head">
    <div class="check-circle ${delivered?"":"status-circle"}">${icon}</div>
    <h2>${title}</h2>
    <span class="order-id-chip">🧾 Order ID&nbsp; ${o.id}</span>
    <div class="muted" style="margin-top:10px"><b>${esc(o.product)} × ${o.qty}</b></div>
  </div>
  <div class="panel proof-card">
    <div class="row-wrap" style="justify-content:space-between;align-items:center">
      <h3 style="margin:0">📷 ${delivery?t("photoProof"):t("comboReadyPhoto")}</h3>
      <span class="status ${delivered?"green":"blue"}">${delivered?"✓ ":""}${statusLabel(o.status)}</span>
    </div>
    ${(ready||delivery)
      ? `<div class="proof-grid ${ready&&delivery?"two":""}">
           ${ready?photoBlock(ready,"🎁 "+t("comboReadyPhoto")):""}
           ${delivery?photoBlock(delivery,"✅ "+t("deliveryPhoto")):""}
         </div>`
      : `<div class="photo-placeholder">🎁<span>${t("photoNotAdded")}</span></div>`}
    <div class="receiver-row">
      <span>👤<small>${t("receiver")}</small><b>${esc(o.receiver)}</b></span>
      <span>📍<small>${t("city")}</small><b>${esc(o.city)}, Saudi Arabia</b></span>
      <span>🕐<small>${t("date")}</small><b>${esc(o.date)} ${esc(o.time)}</b></span>
    </div>
    ${(o.district||o.note)?`<div class="muted" style="margin-top:10px">${o.district?"🇧🇩 "+t("customerDistrict")+": <b>"+esc(o.district)+"</b>":""}${o.note?"<br>📝 "+t("orderNote")+": "+esc(o.note):""}</div>`:""}
    ${stepsHTML(o.status)}
  </div>
  <div class="panel summary-card">
    <h3>🧾 ${t("paymentSummary")}</h3>
    <div class="summary-line"><span>${t("productPrice")}</span><span>${money(o.subtotal ?? o.total)}</span></div>
    <div class="summary-line"><span>🚚 ${t("deliveryServiceCharge")}</span><span>${o.deliveryPending?t("chargePending"):money(o.delivery||0)}</span></div>
    <div class="summary-line"><span>${t("total")}</span><span>${money(o.total)}${o.deliveryPending?" + "+t("deliveryServiceCharge"):""}</span></div>
    <div class="summary-line"><span>${t("advancePaid")}</span><span class="paid-green">${money(o.paid)} ✓</span></div>
    <div class="summary-line total"><span>${t("baki")}</span><span>${money(Math.max(baki,0))}</span></div>
    ${methodLine(o)}
  </div>
  ${baki<=0
    ? `<div class="panel" style="text-align:center"><h3>✅ ${t("fullPaid")}</h3><p class="muted">${t("fullPaidNote")}</p></div>`
    : `<form onsubmit="payMode='full';submitPayment(event,'${o.id}',true)">
        ${(delivered||delivery)?`<div class="baki-banner"><h3>✅ ${t("secondPayTitle")}</h3><p>${t("secondPayBody").replace("{amt}","<b>"+money(baki)+"</b>")}</p></div>`
                               :`<p class="baki-note">${t("bakiPayTitle")}: <b>${money(baki)}</b></p>`}
        ${detailPayMethods(o)}
        <label>${t("payNowAmount")}</label>
        <input name="payAmount" type="number" min="1" step="1" required value="${baki}" placeholder="${t("amountPh")}">
        <label class="upload-box">☁️<b>${t("uploadShot")}</b><small>JPG, PNG up to 5MB</small><span class="upload-btn">${t("upload")}</span>
        <input type="file" name="payProof" accept="image/*" hidden onchange="previewFile(this,'payPreview')"></label>
        <div id="payPreview"></div>
        <label>${t("trx")}</label><input name="trxid" placeholder="${t("trxPh")}">
        <button class="btn btn-pink btn-block big-btn" style="margin-top:16px">${t("bakiConfirm")} →</button>
        <p class="verify-note">🛡️ ${t("verifyBaki")}</p>
      </form>`}
  <a class="wa-help-row" target="_blank" rel="noopener" href="${waLink(orderSummaryText(o))}">${WA_ICON}<span>${t("waHelp")}</span><b>›</b></a>`;
}

/* ---------- Admin / Moderator ---------- */
function isOwner(){ return S.role==="Admin" && !!S.isOwner; } /* payment/settings/team shudhu Owner */
function isRiyadhOrder(o){ return String((o&&o.city)||"").trim().toLowerCase()==="riyadh"; }
function filteredAdminOrders(){
  return (S.orders||[]).filter(o=>!o.demo)
    .filter(o=> adminCityFilter==="Riyadh" ? isRiyadhOrder(o)
               : adminCityFilter==="Out" ? !isRiyadhOrder(o) : true)
    .filter(o=> !adminDateFilter || String(o.date||"")===adminDateFilter)
    .filter(o=> adminStatusFilter==="All" ? true
               : adminStatusFilter==="Pending" ? (o.status!=="Delivered" && o.status!=="On Delivery")
               : o.status===adminStatusFilter);
}
function setAdminCityFilter(v){ adminCityFilter=v; render(); }
function adminOrderFilterBar(){
  const base=(S.orders||[]).filter(o=>!o.demo)
    .filter(o=>!adminDateFilter || String(o.date||"")===adminDateFilter)
    .filter(o=> adminStatusFilter==="All" ? true
               : adminStatusFilter==="Pending" ? (o.status!=="Delivered" && o.status!=="On Delivery")
               : o.status===adminStatusFilter);
  const rCount=base.filter(isRiyadhOrder).length, outCount=base.length-rCount;
  const shown=filteredAdminOrders().length;
  const tab=(v,label,count)=>`<button type="button" class="city-tab ${adminCityFilter===v?"active":""}" onclick="setAdminCityFilter('${v}')"><b>${label}</b><span>${count}</span></button>`;
  return `<div class="admin-filter-panel">
    <div class="city-tabs">${tab("All",t("allOrders"),base.length)}${tab("Riyadh","📍 "+t("riyadh"),rCount)}${tab("Out","🚚 "+t("outOfRiyadh"),outCount)}</div>
    <div class="admin-filter-row">
      <label class="date-search"><span>📅 ${t("searchByDate")}</span>
      <input type="date" value="${esc(adminDateFilter)}" onchange="adminDateFilter=this.value;render()"></label>
      ${adminDateFilter?`<button type="button" class="btn btn-ghost btn-sm" onclick="adminDateFilter='';render()">✕ ${t("clearDate")}</button>`:""}
      <select aria-label="${t("statusAll")}" onchange="adminStatusFilter=this.value;render()">
        <option value="All" ${adminStatusFilter==="All"?"selected":""}>${t("statusAll")}</option>
        <option value="Pending" ${adminStatusFilter==="Pending"?"selected":""}>${t("pending")}</option>
        ${STATUSES.map(st=>`<option value="${st}" ${adminStatusFilter===st?"selected":""}>${statusLabel(st)}</option>`).join("")}
      </select>
      <button type="button" class="btn btn-ghost btn-sm" onclick="loadAdminOrders(true)">🔄 ${t("refreshOrders")}</button>
    </div>
    <p class="muted result-count">${adminOrdersLoading?t("loadingAdminOrders"):shown+" "+t("orderResults")}</p>
  </div>`;
}
async function loadAdminOrders(force){
  if(!S.user || S.role==="Customer" || !supabaseReady() || !sbToken() || adminOrdersLoading) return;
  const key=String(S.user.id||S.user.email||"staff");
  if(!force && adminOrdersLoadedFor===key) return;
  adminOrdersLoading=true;
  try{
    const rows=await sbFetch("/rest/v1/app_orders?select=*&order=created_at.desc&limit=300",{method:"GET"});
    const backend=(rows||[]).map(rowToOrder);
    const localOnly=(S.orders||[]).filter(o=>!o.demo && !backend.some(b=>b.id===o.id));
    S.orders=backend.concat(localOnly);
    adminOrdersLoadedFor=key; save();
    backendNote("Admin orders pull ok: "+backend.length,{orders:backend.length});
    if(force) toast("✅ Backend theke "+backend.length+" order load hoyeche");
  }catch(err){
    adminOrdersLoadedFor=key;
    backendNote("Admin orders pull fail: "+err.message);
    toast("⚠️ Backend order load fail: "+err.message+" — local order dekhacche");
  }finally{
    adminOrdersLoading=false;
    if(view.name==="admin" && ["orders","delivery","dashboard"].includes(adminTab)) render();
  }
}
function copyNumber(num){
  const text=String(num||"").trim(); if(!text) return;
  const done=()=>toast("✅ "+t("numberCopied")+": "+text);
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(done).catch(()=>fallbackCopyNumber(text,done));
  } else fallbackCopyNumber(text,done);
}
function fallbackCopyNumber(text,done){
  try{
    const ta=document.createElement("textarea"); ta.value=text; ta.style.position="fixed"; ta.style.opacity="0";
    document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); done();
  }catch(e){ toast(text); }
}
function copyNumBtn(num,label){
  if(!num) return "";
  return `<button type="button" class="copy-num" title="${t("copyNumber")}" aria-label="${label}: ${esc(num)}" onclick="copyNumber('${esc(num)}')">📋 ${esc(num)}</button>`;
}
function orderProductImage(o){
  if(o.productImage) return o.productImage;
  const p=(S.products||[]).find(x=>String(x.id)===String(o.productId||""))
       || (S.products||[]).find(x=>productName(x)===o.product || x.nameEn===o.product || x.nameBn===o.product || x.name===o.product);
  return (p&&p.img)||"";
}
function openOrderLightbox(orderId,kind){
  const o=findOrder(orderId); if(!o) return;
  const map={product:[orderProductImage(o),t("productPhoto")],ready:[o.readyPhoto,t("comboReadyPhoto")],
    delivery:[o.deliveryPhoto||o.photo,t("deliveryPhoto")],first:[o.firstPaymentProof,t("firstPaymentProof")],
    second:[o.secondPaymentProof,t("secondPaymentProof")]};
  const pair=map[kind]||["",""]; if(!pair[0]) return;
  closeLightbox();
  const box=document.createElement("div"); box.className="lightbox"; box.id="imgLightbox";
  box.onclick=closeLightbox;
  box.innerHTML=`<button type="button" class="lightbox-close" aria-label="Close">✕</button><img src="${pair[0]}" alt="${esc(pair[1])}"><div class="lightbox-label">${esc(pair[1])} • ${esc(o.id)}</div>`;
  document.body.appendChild(box); document.body.style.overflow="hidden";
}
function closeLightbox(){
  const el=document.getElementById("imgLightbox"); if(el) el.remove();
  if(!filterOpen) document.body.style.overflow="";
}
function paymentProofHTML(o){
  const block=(kind,title,proof,method,trxid,amount)=>{
    if(!proof && !trxid && !amount) return "";
    return `<div class="pay-proof">
      <h4>🧾 ${title}</h4>
      <div class="muted">${method?brandBadge(method)+" "+esc(method):""}${trxid?" • TrxID: "+esc(trxid):""}${amount?" • "+t("amountLabel")+": "+money(amount):""}</div>
      ${proof?`<img class="big-photo" src="${proof}" alt="${title}" onclick="openOrderLightbox('${o.id}','${kind}')"><div class="muted">${t("tapBigPhoto")}</div>`
             :`<div class="photo-placeholder small">🧾<span>${t("proofNotAdded")}</span></div>`}
    </div>`;
  };
  const first=block("first",t("firstPaymentProof"),o.firstPaymentProof,o.firstPaymentMethod||o.method,o.firstPaymentTrxid||o.trxid,o.firstPaymentAmount);
  const second=block("second",t("secondPaymentProof"),o.secondPaymentProof,o.secondPaymentMethod,o.secondPaymentTrxid,o.secondPaymentAmount);
  if(first||second) return first+second;
  return `<div class="pay-proof"><h4>🧾 ${t("firstPaymentProof")}</h4><div class="photo-placeholder small">🧾<span>${t("proofNotAdded")}</span></div></div>`;
}

/* ---------- App Users analytics ---------- */
function userKey(u){ return String(u.email||"").toLowerCase() || digitsOnly(u.phone) || String(u.id||""); }
function mergeAppUsers(profiles, orders){
  const map={};
  (profiles||[]).forEach(p=>{ const u={id:p.id||"",name:p.name||"",phone:p.phone||"",email:String(p.email||"").toLowerCase(),registered:true,orders:0,lastOrder:""};
    const k=userKey(u); if(k) map[k]=u; });
  (orders||[]).forEach(o=>{
    const u={id:o.customer_id||o.customerId||"",name:o.customer_name||o.customerName||o.sender||"",
      phone:o.customer_phone||o.customerPhone||o.senderPhone||"",email:String(o.customer_email||o.customerEmail||"").toLowerCase(),
      registered:false,orders:0,lastOrder:""};
    let k=userKey(u); if(!k) return;
    if(!map[k]){ /* phone diye registered profile match */
      const byPhone=Object.values(map).find(x=>x.phone&&u.phone&&phoneMatch(x.phone,u.phone));
      if(byPhone) k=userKey(byPhone); else map[k]=u;
    }
    const m=map[k]; m.orders++; if(!m.name&&u.name)m.name=u.name; if(!m.phone&&u.phone)m.phone=u.phone; if(!m.email&&u.email)m.email=u.email;
    const d=String(o.delivery_date||o.date||o.created_at||"").slice(0,10);
    if(d && d>m.lastOrder) m.lastOrder=d;
  });
  return Object.values(map).sort((a,b)=>b.orders-a.orders || String(b.lastOrder).localeCompare(String(a.lastOrder)));
}
async function loadAppUsers(force){
  if(!isStaffRole() || !supabaseReady() || !sbToken() || appUsersState.loading) return;
  const key=String((S.user&&S.user.email)||S.role);
  if(!force && appUsersState.loadedFor===key && appUsersState.data) return;
  appUsersState.loading=true; appUsersState.error="";
  let stats=null, visitsMissing=false, profiles=[], orders=[], staff=[];
  try{ stats=await sbFetch("/rest/v1/rpc/app_user_stats",{method:"POST",body:"{}"}); }
  catch(e){ if(/app_visits|app_user_stats|function|schema cache/i.test(e.message)) visitsMissing=true; }
  const grab=async(path)=>{ try{ return await sbFetch(path,{method:"GET"})||[]; }catch(e){ return null; } };
  const [pr,or,st]=await Promise.all([
    grab("/rest/v1/profiles?select=id,name,phone,email,role,created_at&order=created_at.desc&limit=500"),
    grab("/rest/v1/app_orders?select=customer_id,customer_email,customer_name,customer_phone,delivery_date,created_at&order=created_at.desc&limit=1000"),
    grab("/rest/v1/staff_members?select=role,status,email&limit=200")]);
  profiles=pr||[]; orders=or||[]; staff=st||[];
  const users=mergeAppUsers(profiles,orders);
  const localOrderUsers=mergeAppUsers([],(S.orders||[]).filter(o=>!o.demo));
  const allUsers=mergeAppUsers(users.map(u=>({id:u.id,name:u.name,phone:u.phone,email:u.email})),[]);
  /* local order customer merge (backend-e na thakle) */
  localOrderUsers.forEach(lu=>{ if(!allUsers.some(u=>userKey(u)===userKey(lu)||(u.phone&&lu.phone&&phoneMatch(u.phone,lu.phone)))) allUsers.push(lu); });
  const data={
    totalVisits: stats&&stats.total_visits!=null?+stats.total_visits:null,
    todayVisits: stats&&stats.today_visits!=null?+stats.today_visits:null,
    registered: stats&&stats.registered_customers!=null?+stats.registered_customers:profiles.filter(p=>!p.role||p.role==="customer").length,
    orderCustomers: stats&&stats.order_customers!=null?+stats.order_customers:users.filter(u=>u.orders>0).length,
    staffCount: stats&&stats.staff_count!=null?+stats.staff_count:(staff.length||S.moderators.length||0),
    users:allUsers};
  if(stats&&stats.visits_missing) visitsMissing=true;
  appUsersState={loadedFor:key,loading:false,data:data,error:(pr===null&&or===null&&!stats)?t("usersLoadFail"):"",visitsMissing:visitsMissing||data.totalVisits===null};
  if(view.name==="admin" && ["users","dashboard"].includes(adminTab)) render();
}
function appUsersStatsHTML(){
  const d=appUsersState.data;
  const card=(icon,val,label)=>`<div class="stat pastel-pink"><i>${icon}</i><b>${val==null?"—":val}</b><span>${label}</span></div>`;
  if(!d) return `<div class="panel"><h3>👥 ${t("appUsers")}</h3><p class="muted">${appUsersState.loading?t("loadingUsers"):t("noUsers")}</p></div>`;
  return `<div class="stats users-stats">
    ${card("👀",d.totalVisits,t("totalVisits"))}${card("📅",d.todayVisits,t("todayVisits"))}
    ${card("🧑",d.registered,t("registeredCustomers"))}${card("🛍️",d.orderCustomers,t("orderCustomers"))}
    ${card("👑",d.staffCount,t("staffModeratorCount"))}</div>
    ${appUsersState.visitsMissing?`<div class="notice" style="margin-top:12px">⚠️ ${t("visitsSqlNote")}</div>`:""}
    ${appUsersState.error?`<div class="notice" style="margin-top:12px">⚠️ ${esc(appUsersState.error)}</div>`:""}`;
}
function adminAppUsers(){
  loadAppUsers(false);
  const canList=isOwner()||S.role==="Admin";
  const d=appUsersState.data;
  let list="";
  if(!canList) list=`<div class="panel"><p class="muted">🔒 ${t("usersPrivacy")}</p></div>`;
  else if(d && d.users.length) list=`<h3>${t("userList")} (${d.users.length})</h3>`+d.users.map(u=>`<div class="panel user-row">
    <div><strong style="color:var(--navy)">${esc(u.name||u.email||"Customer")}</strong>
    <div class="muted">${u.email?esc(u.email)+"<br>":""}${u.phone?copyNumBtn(u.phone,t("customerNumber")):""}</div></div>
    <div class="user-meta"><span class="status blue">🛍️ ${u.orders} ${t("ordersCount")}</span>
    ${u.lastOrder?`<small>${t("lastOrder")}: ${esc(u.lastOrder)}</small>`:""}</div></div>`).join("");
  else if(d) list=`<div class="empty">${t("noUsers")}</div>`;
  return `<div class="row-wrap" style="justify-content:space-between;align-items:center"><h3>👥 ${t("appUsers")}</h3>
    <button type="button" class="btn btn-ghost btn-sm" onclick="loadAppUsers(true)">🔄 ${t("refreshUsers")}</button></div>
    ${appUsersStatsHTML()}${list}`;
}
async function recordVisit(){
  try{
    if(!supabaseReady()) return;
    const day=todayISO(), guard="rgb_visit_"+day;
    if(localStorage.getItem(guard)) return;
    let sid=localStorage.getItem("rgb_session_id");
    if(!sid){ sid=uid("s")+"-"+Date.now(); localStorage.setItem("rgb_session_id",sid); }
    localStorage.setItem(guard,"1");
    await sbFetch("/rest/v1/app_visits",{method:"POST",anon:!sbToken(),
      headers:{"Prefer":"return=minimal"},
      body:JSON.stringify({session_id:sid,user_email:(S.user&&S.user.email)||null,path:location.pathname})});
  }catch(e){ try{localStorage.removeItem("rgb_visit_"+todayISO());}catch(_){} /* SQL run hole porer load-e count hobe */ }
}
function vAdmin(){
  if(!S.user || S.role==="Customer") return vAuth();
  if(["orders","delivery","dashboard"].includes(adminTab)) loadAdminOrders(false);
  if(["users","dashboard"].includes(adminTab)) loadAppUsers(false);
  if(adminTab==="chat") loadAdminChat(false);
  const allTabs=[["dashboard",t("dashboard")],["users","👥 "+t("appUsers")],["orders",t("orders")],["delivery",t("delivery")],["products",t("products")],["offers",t("offers")],["chat","💬 "+t("chat")],["moderators",t("team")],["settings",t("settings")]];
  const tabs=allTabs.filter(t=>isOwner()||!["moderators","settings"].includes(t[0]));
  if(!isOwner()&&["moderators","settings"].includes(adminTab)) adminTab="dashboard";
  let body="";
  if(adminTab==="dashboard") body=adminDashboard();
  if(adminTab==="users") body=adminAppUsers();
  if(adminTab==="orders"){ const list=filteredAdminOrders(); body=`<h3>${t("orders")} (${list.length})</h3>`+adminOrderFilterBar()+(list.map(o=>adminOrder(o)).join("")||'<div class="empty">'+t("noOrderFilter")+"</div>"); }
  if(adminTab==="delivery") body=adminDelivery();
  if(adminTab==="products") body=adminProducts();
  if(adminTab==="offers") body=adminOffers();
  if(adminTab==="chat") body=adminChat();
  if(adminTab==="moderators") body=adminModerators();
  if(adminTab==="settings") body=adminSettings();
  return `${pageHead(adminTab==="delivery"?t("deliverySystem"):S.role+" Panel","profile",'<span class="admin-badge">${iconSvg("crown","badge-svg")} Admin</span>')}${adminTab==="delivery"?'<div class="muted" style="margin:-8px 0 10px">'+t("deliveryMgmt")+'</div>':""}
  <div class="tabs">${tabs.map(t=>`<button class="chip ${adminTab===t[0]?"active":""}" onclick="adminTab='${t[0]}';render()">${t[1]}</button>`).join("")}
  </div>${body}`;
}
function adminDashboard(){
  const td=todayISO(), today=S.orders.filter(o=>o.date===td);
  const sales=S.orders.reduce((s,o)=>s+o.paid,0);
  return `<div class="stats">
  <div class="stat pastel-pink"><i>${iconSvg("truck","stat-svg")}</i><b>${today.length}</b><span>${t("todayDelivery")}</span></div>
  <div class="stat pastel-peach"><i>🕐</i><b>${today.filter(o=>o.status!=="Delivered").length}</b><span>${t("pending")}</span></div>
  <div class="stat pastel-green"><i>✅</i><b>${today.filter(o=>o.status==="Delivered").length}</b><span>${t("delivered")}</span></div>
  <div class="stat pastel-blue"><i>📍</i><b>${today.filter(o=>o.city==="Riyadh").length}</b><span>Riyadh</span></div></div>
  <div class="panel" style="margin-top:14px"><h3>Mot Paid</h3><div class="price" style="font-size:28px">${money(sales)}</div>
  <p class="muted">Product: ${S.products.filter(p=>!p.hidden).length} • ${t("teamMembers")}: ${S.moderators.length} • Baki payment order: ${S.orders.filter(o=>o.total>o.paid).length}</p>
  <div class="row-wrap"><button class="btn btn-pink btn-sm" onclick="adminTab='delivery';render()">Delivery Manage</button>
  <button class="btn btn-ghost btn-sm" onclick="adminTab='products';render()">Product Add</button>
  ${isOwner()?`<button class="btn btn-ghost btn-sm" onclick="adminTab='moderators';render()">${t("teamAdd")}</button>`:""}</div></div>
  <div class="panel"><div class="row-wrap" style="justify-content:space-between;align-items:center"><h3>👥 ${t("appUsers")}</h3>
  <button class="btn btn-pink btn-sm" onclick="adminTab='users';render()">${t("appUsers")} →</button></div>${appUsersStatsHTML()}</div>
  ${backendPanelHTML()}
  <h3>Ajker Delivery List</h3>${today.map(o=>adminOrder(o)).join("")||'<div class="empty">Ajke delivery nai</div>'}`;
}
function adminOrder(o){
  const baki=o.total-o.paid;
  return `<div class="panel"><div class="row-wrap" style="justify-content:space-between">
  <strong style="color:var(--navy)">${o.id}</strong>
  <span><span class="status blue">${statusLabel(o.status)}</span> <span class="status ${o.payStatus==="Full Paid"?"green":"amber"}">${payLabel(o.payStatus)}</span></span></div>
  <h3 style="margin:8px 0 2px">${esc(o.product)} × ${o.qty}</h3>
  ${orderProductImage(o)?`<div class="big-photo-wrap"><img class="big-photo" src="${orderProductImage(o)}" alt="${t("productPhoto")}" onclick="openOrderLightbox('${o.id}','product')"><span class="proof-label">🎁 ${t("productPhoto")}</span></div><div class="muted">${t("tapBigPhoto")}</div>`:""}
  <div class="muted">Customer: ${esc(o.sender)}${o.district?" 🇧🇩 "+esc(o.district):""} ${copyNumBtn(o.senderPhone,t("customerNumber"))}<br>${t("receiver")}: ${esc(o.receiver)} ${copyNumBtn(o.receiverPhone,t("receiverNumber"))}<br>
  📍 ${esc(o.address)}, ${esc(o.city)} • 🗓️ ${esc(o.date)} ${esc(o.time)}${o.note?"<br>📝 "+t("orderNote")+": "+esc(o.note):""}${o.card?"<br>💌 Card: "+esc(o.card):""}<br>
  ${t("productPrice")} ${money(o.subtotal ?? o.total)} + 🚚 ${o.deliveryPending?t("chargePending"):money(o.delivery||0)} = ${t("total")} ${money(o.total)} • ${t("paid")} ${money(o.paid)} • ${t("bakiShort")} ${money(baki)}</div>
  ${methodLine(o)}
  ${paymentProofHTML(o)}
  ${stepsHTML(o.status)}
  ${(o.readyPhoto||o.deliveryPhoto||o.photo)?`<div class="proof-grid ${(o.readyPhoto&&(o.deliveryPhoto||o.photo))?"two":""}">
    ${o.readyPhoto?`<div class="proof-photo"><img src="${o.readyPhoto}" alt="Combo Ready Photo" onclick="openOrderLightbox('${o.id}','ready')"><span class="proof-label">🎁 Combo Ready Photo</span></div>`:""}
    ${(o.deliveryPhoto||o.photo)?`<div class="proof-photo"><img src="${o.deliveryPhoto||o.photo}" alt="Delivery Photo" onclick="openOrderLightbox('${o.id}','delivery')"><span class="proof-label">✅ Delivery Photo</span></div>`:""}
  </div>`:""}
  <label>Delivery Status</label><select onchange="updateOrder('${o.id}','status',this.value)">
  ${STATUSES.map(s=>`<option value="${s}" ${o.status===s?"selected":""}>${statusLabel(s)}</option>`).join("")}</select>
  <div class="row"><div><label>Rider-er Naam</label><input value="${esc(o.rider||"")}" onchange="updateOrder('${o.id}','rider',this.value)" placeholder="Rider assign korun"></div>
  <div><label>Payment Status ${isOwner()?"":"(Shudhu Admin change korte parbe)"}</label>${isOwner()?`<select onchange="updatePayStatus('${o.id}',this.value)">
  ${["Unpaid","Advance Paid","Full Paid"].map(s=>`<option value="${s}" ${o.payStatus===s?"selected":""}>${payLabel(s)}</option>`).join("")}</select>`:`<div class="panel" style="margin:0">${payLabel(o.payStatus)}</div>`}</div></div>
  <div class="row" style="margin-top:12px">
  <label class="upload-mini">🎁<span><b>Combo Ready Photo</b><small>Combo ready hole upload korun — customer My Orders-e dekhbe</small></span><input type="file" accept="image/*" hidden onchange="uploadOrderPhoto(this,'${o.id}','ready')"></label>
  <label class="upload-mini">📷<span><b>Delivery Photo</b><small>Delivery proof upload korun</small></span><input type="file" accept="image/*" hidden onchange="uploadOrderPhoto(this,'${o.id}','delivery')"></label></div>
  ${(o.status==="Delivered"||o.deliveryPhoto||o.photo)&&baki>0?`<a class="btn btn-wa btn-block" style="margin-top:10px" target="_blank" rel="noopener" href="https://wa.me/${String(o.senderPhone).replace(/\D/g,"")}?text=${encodeURIComponent("Assalamu alaikum, apnar gift delivery hoye geche ✅ Order "+o.id+" ("+o.product+"). Baki "+money(baki)+" taka ekhon bKash / Nagad / Rocket-e payment kore screenshot/TrxID pathan, ba app-er My Orders theke baki payment korun. Dhonnobad — ROYAL GIFT BOX SA")}">${WA_ICON} ${t("waBakiBtn")} (${money(baki)})</a>`:""}
  <a class="btn btn-wa btn-block" style="margin-top:10px" target="_blank" rel="noopener" href="https://wa.me/${String(o.senderPhone).replace(/\D/g,"")}?text=${encodeURIComponent("Assalamu alaikum, apnar order "+o.id+" ekhon: "+o.status+". Baki: "+money(baki))}">${WA_ICON} Customer-ke Update Pathan</a>
  <div class="action-grid">
  <a class="action-btn blue" href="tel:${esc(o.receiverPhone)}">📞<span>Call</span></a>
  <a class="action-btn green" target="_blank" rel="noopener" href="https://wa.me/${String(o.receiverPhone).replace(/\D/g,"")}">${WA_ICON}<span>WhatsApp</span></a>
  <a class="action-btn pink" target="_blank" rel="noopener" href="https://www.google.com/maps/search/${encodeURIComponent(o.address+" "+o.city)}">📍<span>Map</span></a>
  <button class="action-btn purple" onclick="toast('Rider-er naam upore likhe assign korun')">${iconSvg("truck","action-svg")}<span>Rider Assign</span></button></div>
  <div class="row-wrap" style="margin-top:10px">
  ${isOwner()?`<button class="btn btn-danger btn-sm" onclick="deleteOrder('${o.id}')">Delete</button>`:""}</div></div>`;
}
function updateOrder(id,key,val){ const o=S.orders.find(x=>x.id===id); if(o){o[key]=val;save();
  toast(key==="status"&&val==="Delivered"&&(o.total-o.paid)>0 ? "Delivered ✅ Customer My Orders-e baki "+money(o.total-o.paid)+" payment-er message dekhbe" : "Update hoyeche");
  render(); sbSyncOrderFields(o,{[key==="status"?"status":"rider"]:val});} }
function updatePayStatus(id,val){
  if(!isOwner()){ toast("Payment shudhu Admin handle korbe"); render(); return; }
  const o=S.orders.find(x=>x.id===id); if(!o) return;
  o.payStatus=val;
  if(val==="Full Paid") o.paid=o.total;
  if(val==="Unpaid") o.paid=0;
  if(val==="Advance Paid" && (o.paid<=0||o.paid>=o.total)) o.paid=Math.ceil(o.total/2);
  save(); toast("Payment status: "+val); render(); sbSyncOrderPayment(o);
}
function deleteOrder(id){ if(!isOwner()){ toast("Shudhu Admin delete korte parbe"); return; } if(confirm("Order delete korben?")){const o=S.orders.find(x=>x.id===id);S.orders=S.orders.filter(o=>o.id!==id);save();render(); if(o) sbDeleteOrder(o);} }
function uploadOrderPhoto(input,id,kind){
  const file=input.files&&input.files[0]; if(!file)return;
  const r=new FileReader();
  r.onload=()=>{
    const img=new Image();
    img.onload=()=>{
      let data=r.result;
      try{
        const max=1000, scale=Math.min(1,max/Math.max(img.width,img.height));
        const c=document.createElement("canvas");
        c.width=Math.round(img.width*scale); c.height=Math.round(img.height*scale);
        c.getContext("2d").drawImage(img,0,0,c.width,c.height);
        data=c.toDataURL("image/jpeg",0.82);
      }catch(e){}
      const o=S.orders.find(x=>x.id===id); if(!o) return;
      if(kind==="ready"){ o.readyPhoto=data; }
      else { o.deliveryPhoto=data; o.photo=data; }
      save(); render();
      toast(kind==="delivery"&&(o.total-o.paid)>0 ? "Delivery photo upload hoyeche ✅ Customer baki "+money(o.total-o.paid)+" payment-er message dekhbe" : (kind==="ready"?"Combo Ready":"Delivery")+" photo upload hoyeche — customer My Orders-e dekhbe");
      sbSyncOrderFields(o, kind==="ready" ? {ready_photo_url:data} : {delivery_photo_url:data});
    };
    img.onerror=()=>toast("Photo pora jay nai — onno photo try korun");
    img.src=r.result;
  };
  r.readAsDataURL(file);
}
function adminDelivery(){
  const td=todayISO();
  const list=filteredAdminOrders();
  return `<div class="stats">
  <div class="stat pastel-pink"><i>${iconSvg("truck","stat-svg")}</i><b>${S.orders.filter(o=>o.date===td).length}</b><span>${t("todayDelivery")}</span></div>
  <div class="stat pastel-peach"><i>🕐</i><b>${S.orders.filter(o=>o.date===td&&o.status!=="Delivered").length}</b><span>${t("pending")}</span></div>
  <div class="stat pastel-green"><i>✅</i><b>${S.orders.filter(o=>o.status==="Delivered").length}</b><span>${t("delivered")}</span></div>
  <div class="stat pastel-blue"><i>📍</i><b>${S.orders.filter(o=>o.date===td&&isRiyadhOrder(o)).length}</b><span>Riyadh</span></div></div>
  ${adminOrderFilterBar()}
  ${list.map(o=>adminOrder(o)).join("")||'<div class="empty">'+t("noOrderFilter")+"</div>"}`;
}
function adminProducts(){
  return `<form class="panel" onsubmit="addProduct(event)"><h3>Product Add Korun <span class="admin-badge">${iconSvg("crown","badge-svg")} Admin</span></h3>
  <label>📷 Product-er Photo Din</label><input type="file" id="newProdPhoto" accept="image/*" onchange="previewFile(this,'prodPreview')"><div id="prodPreview"></div>
  <label>Product-er Naam</label><input name="name" required placeholder="Rose Flower Bouquet">
  <label>Category</label><select name="cat">${CATS.map(c=>`<option>${c}</option>`).join("")}</select>
  <div class="row"><div><label>Price ৳</label><input name="price" type="number" min="1" required></div>
  <div><label>Price SAR</label><input name="sar" type="number" min="1" required></div>
  <div><label>Old Price ৳</label><input name="old" type="number" min="0"></div>
  <div><label>Stock</label><input name="stock" type="number" min="0" value="20"></div></div>
  <label>➕ Add-On Price ৳ (custom, optional)</label><input name="addonPrice" type="number" min="0" placeholder="Khali rakhle normal price-i Add-On-e dekhabe">
  <p class="muted" style="margin:4px 0 8px">Onno product-er Add-On Options-e ei product select korle ekhane deya custom price jog hobe. Khali = normal Price ৳.</p>
  <label>Product-er Biboron</label><textarea name="desc" rows="3" required placeholder="Product somporke sundor kore likhun..."></textarea>
  <label>Ki Ki Thakbe (proti line-e ekta)</label><textarea name="includes" rows="3" placeholder="Fresh Flower&#10;Chocolate&#10;Greeting Card"></textarea>
  <label>Occasion (comma diye)</label><input name="occasion" placeholder="Birthday, Anniversary, Love">
  <label class="toggle"><span>Home Page-e Dekhao (Best Seller)</span><input type="checkbox" name="best"></label>
  <button class="btn btn-pink btn-block big-btn" style="margin-top:12px">☁️ Product Publish Korun →</button><p class="muted" style="text-align:center">ⓘ Publish korlei <b>customer app-e product dekhbe</b></p></form>
  <h3>Sob Product (${S.products.length})</h3>
  ${S.products.map(p=>`<div class="panel"><div class="row-wrap" style="justify-content:space-between">
    <strong style="color:var(--navy)">${esc(productName(p))}</strong><span class="status ${p.hidden?"grey":"green"}">${p.hidden?"Hidden":"Live"}</span></div>
    <div class="muted">${esc(catLabel(p.cat))} • ${money(p.price)} / SAR ${p.sar} • Stock ${p.stock}${+p.addonPrice>0?` • <b style="color:var(--pink)">Add-On custom: + ${money(p.addonPrice)}</b>`:""}</div>
    <label>Category</label><select onchange="editProduct('${p.id}','cat',this.value)">${CATS.map(c=>`<option value="${c}" ${p.cat===c?"selected":""}>${catLabel(c)}</option>`).join("")}</select>
    <div class="row"><div><label>Price ৳</label><input type="number" value="${p.price}" onchange="editProduct('${p.id}','price',+this.value)"></div>
    <div><label>Price SAR</label><input type="number" value="${p.sar}" onchange="editProduct('${p.id}','sar',+this.value)"></div>
    <div><label>Stock</label><input type="number" value="${p.stock}" onchange="editProduct('${p.id}','stock',+this.value)"></div>
    <div><label>➕ Add-On Price ৳ (custom)</label><input type="number" min="0" value="${+p.addonPrice||""}" placeholder="Khali = normal price" onchange="editProduct('${p.id}','addonPrice',+this.value)"></div></div>
    <div class="row-wrap" style="margin-top:10px"><button class="btn btn-ghost btn-sm" onclick="go('product','${p.id}')">Dekhun</button>
    <button class="btn btn-ghost btn-sm" onclick="editProduct('${p.id}','hidden',${!p.hidden})">${p.hidden?"Show Korun":"Hide Korun"}</button>
    <button class="btn btn-danger btn-sm" onclick="deleteProduct('${p.id}')">Delete</button></div></div>`).join("")}`;
}
function addProduct(e){
  e.preventDefault(); const f=new FormData(e.target);
  const photo=document.getElementById("newProdPhoto");
  S.products.unshift({id:uid("p"),name:f.get("name"),nameBn:f.get("name"),nameEn:f.get("name"),cat:f.get("cat"),price:+f.get("price"),sar:+f.get("sar"),
    old:+f.get("old")||0,addonPrice:+f.get("addonPrice")||0,stock:+f.get("stock")||0,desc:f.get("desc"),
    includes:String(f.get("includes")||"").split("\n").map(s=>s.trim()).filter(Boolean),
    occasion:String(f.get("occasion")||"").split(",").map(s=>s.trim()).filter(Boolean),
    img:photo?.dataset?.data||"",hue:330,best:!!f.get("best"),hidden:false,rating:"5.0",orders:0});
  save(); toast("Product publish hoyeche"); render(); sbSyncProduct(S.products[0]);
}
function editProduct(id,key,val){ const p=productById(id); if(p){p[key]=val; if(key==="price") p.sar=Math.max(1,Math.round(val/(S.settings.sarRate||24.5))); save();toast("Product update hoyeche");render(); sbSyncProduct(p);} }
function deleteProduct(id){ if(!isOwner()){ toast("Shudhu Owner Admin product delete korte parbe"); return; } const p=productById(id); if(!p) return; const nm=productName(p); if(!confirm("⚠️ Product DELETE korben?\n\n"+nm+"\n\nDelete korle Supabase backend thekeo muche jabe, ferot asbe na. Sudhu lukate chaile Cancel diye Hide Korun chap din.")) return; if(prompt("Sure hole product-er naam likhun: "+nm)!==nm){ toast("Naam mile nai — delete cancel hoyeche"); return; } S.products=S.products.filter(x=>x.id!==id);save();render(); sbDeleteProduct(p); }
function offerThemeOptions(sel){
  return [["hero","Hero — Navy/Pink 20% OFF"],["light","Light — Free Delivery"],["pink","Pink — Birthday"],["navy","Navy — Eid"],["world","World — Probashi"]]
    .map(x=>`<option value="${x[0]}" ${sel===x[0]?"selected":""}>${x[1]}</option>`).join("");
}
function offerFormHTML(o){
  const ed=!!o; o=o||{title:"",sub:"",code:"",pct:10,expiry:"",theme:"light",active:true};
  return `<form class="panel" onsubmit="${ed?`saveOfferEdit(event,'${o.id}')`:"addOffer(event)"}"><h3>${ed?t("editOffer"):t("newOffer")} 🏷️</h3>
  <label>${t("offerTitle")}</label><input name="title" required value="${esc(o.title)}" placeholder="20% OFF">
  <label>${t("offerSub")}</label><input name="sub" required value="${esc(o.sub)}" placeholder="Sob Gift Combo-te">
  <div class="row"><div><label>${t("couponCode")}</label><input name="code" required value="${esc(o.code)}" placeholder="ROYAL20"></div>
  <div><label>${t("discountPct")}</label><input name="pct" type="number" min="0" max="90" value="${+o.pct||0}"></div>
  <div><label>${t("validExpiry")}</label><input name="expiry" value="${esc(o.expiry||"")}" placeholder="30 June porjonto"></div></div>
  <label>${t("offerStyle")}</label><select name="theme">${offerThemeOptions(o.theme||"light")}</select>
  <label class="toggle"><span>${t("offerActive")}</span><input type="checkbox" name="active" ${o.active!==false?"checked":""}></label>
  <button class="btn btn-pink btn-block" style="margin-top:12px">${ed?t("saveOffer"):t("signUp")==="Sign up"?"Publish Offer":"Offer Publish Korun"}</button>
  ${ed?`<button type="button" class="btn btn-ghost btn-block" style="margin-top:8px" onclick="editingOfferId='';render()">${t("clearAll")}</button>`:""}</form>`;
}
function adminOffers(){
  if(!isStaffRole()) return `<div class="empty">${t("usersPrivacy")}</div>`;
  return offerFormHTML(null)
  + (S.offers||[]).map(o=> editingOfferId===o.id ? offerFormHTML(o) : `<div class="panel">${offerCard(o)}
    <div class="muted">${esc(o.sub)} • Code: ${esc(o.code)} • ${+o.pct||0}% • ${esc(o.expiry||"")} • ${o.active===false?t("hideOffer"):t("active")}</div>
    <div class="row-wrap" style="margin-top:10px">
    <button class="btn btn-ghost btn-sm" onclick="editingOfferId='${o.id}';render()">✏️ ${t("editOffer")}</button>
    <button class="btn btn-ghost btn-sm" onclick="toggleOfferActive('${o.id}')">${o.active===false?"👁️ "+t("showOffer"):"🙈 "+t("hideOffer")}</button>
    <button class="btn btn-danger btn-sm" onclick="deleteOffer('${o.id}')">${t("deleteOffer")}</button></div></div>`).join("");
}
function offerFromForm(f,base){
  return Object.assign({},base||{},{title:String(f.get("title")||"").trim(),sub:String(f.get("sub")||"").trim(),
    code:String(f.get("code")||"").trim().toUpperCase(),pct:+f.get("pct")||0,expiry:String(f.get("expiry")||"").trim(),
    theme:String(f.get("theme")||"light"),active:!!f.get("active")});
}
function addOffer(e){ e.preventDefault(); if(!isStaffRole()){toast(t("usersPrivacy"));return;} const f=new FormData(e.target);
  const o=offerFromForm(f,{id:uid("o")}); S.offers.unshift(o);
  save(); toast("Offer publish hoyeche"); render(); sbSyncOffer(o); }
function saveOfferEdit(e,id){ e.preventDefault(); if(!isStaffRole()){toast(t("usersPrivacy"));return;}
  const i=S.offers.findIndex(x=>x.id===id); if(i<0) return;
  S.offers[i]=offerFromForm(new FormData(e.target),S.offers[i]); editingOfferId="";
  save(); toast("Offer update hoyeche"); render(); sbSyncOffer(S.offers[i]); }
function toggleOfferActive(id){ if(!isStaffRole()){toast(t("usersPrivacy"));return;}
  const o=S.offers.find(x=>x.id===id); if(!o) return; o.active=o.active===false;
  save(); toast(o.active?"Offer show hobe":"Offer hide kora hoyeche"); render(); sbSyncOffer(o); }
function deleteOffer(id){ if(!isStaffRole()){toast(t("usersPrivacy"));return;}
  if(!confirm("Offer delete korben?")) return;
  const o=S.offers.find(x=>x.id===id); S.offers=S.offers.filter(x=>x.id!==id); save(); render(); if(o) sbDeleteOffer(o); }
/* ---------- Team / Staff (Admin, Moderator, Staff) + Supabase ---------- */
const STAFF_ROLES = ["Admin","Moderator","Staff","Rider","Support"];
function supabaseCfg(){
  const fileCfg = (typeof window!=="undefined" && window.RGB_SUPABASE) || {};
  const local = (S.settings && S.settings.supabase) || {};
  /* Deploy kora supabase-config.js-i asol config. Phone-er localStorage-e purono/bhul
     override thakle seta diye fetch fail kore catalog khali/1 product hoye jeto —
     tai file config thakle setai use hobe, local override sudhu file na thakle. */
  if(fileCfg.url && fileCfg.anonKey) return {url:fileCfg.url, anonKey:fileCfg.anonKey};
  return {url: local.url || "", anonKey: local.anonKey || ""};
}
function supabaseReady(){ const c=supabaseCfg(); return !!(c.url && c.anonKey); }
function sbToken(){ try{ return sessionStorage.getItem("rgb_sb_token")||""; }catch(e){ return ""; } }
function isServiceRoleKey(key){
  try{
    const part = String(key).split(".")[1]; if(!part) return /service_role/i.test(key) || /^sb_secret_/i.test(String(key));
    const payload = JSON.parse(atob(part.replace(/-/g,"+").replace(/_/g,"/")));
    return payload.role === "service_role";
  }catch(e){ return /service_role/i.test(String(key)) || /^sb_secret_/i.test(String(key)); }
}
async function sbFetch(path, opts){
  const c = supabaseCfg();
  const useAnon = opts && opts.anon;
  const res = await fetch(c.url.replace(/\/+$/,"") + path, Object.assign({}, opts, {
    headers: Object.assign({
      "apikey": c.anonKey,
      "Accept-Profile": "public",
      "Content-Profile": "public",
      "Content-Type": "application/json",
      "Prefer": "return=representation"
    }, (function(){ const tok = useAnon ? "" : sbToken();
      const bearer = tok || (/^eyJ/.test(c.anonKey) ? c.anonKey : "");
      return bearer ? {"Authorization": "Bearer " + bearer} : {}; })(),
    (opts && opts.headers) || {})
  }));
  const text = await res.text();
  let data = null; try{ data = text ? JSON.parse(text) : null; }catch(e){}
  if(!res.ok) throw new Error((data && (data.message||data.msg||data.error_description||data.hint)) || ("HTTP "+res.status));
  return data;
}
function staffPayload(m){
  return {name:m.name, email:(m.email||"").toLowerCase()||null, phone:m.phone,
          role:String(m.role||"moderator").toLowerCase(), permissions:m.perms||{},
          status:m.status||"active"};
}
async function sbInsertStaff(m){
  const rows = await sbFetch("/rest/v1/staff_members", {method:"POST", body:JSON.stringify(staffPayload(m))});
  if(rows && rows[0] && rows[0].id) m.supabaseId = rows[0].id;
}
async function sbUpdateStaff(m){
  if(!m.supabaseId) return;
  await sbFetch("/rest/v1/staff_members?id=eq."+encodeURIComponent(m.supabaseId),
                {method:"PATCH", body:JSON.stringify(staffPayload(m))});
}
async function sbDeleteStaff(m){
  if(m.supabaseId) await sbFetch("/rest/v1/staff_members?id=eq."+encodeURIComponent(m.supabaseId), {method:"DELETE"});
  else if(m.email) await sbFetch("/rest/v1/staff_members?email=eq."+encodeURIComponent(m.email.toLowerCase()), {method:"DELETE"});
}
function saveSupabase(e){
  e.preventDefault(); if(!isOwner()){ toast("Shudhu Owner Admin Supabase connect korte parbe"); return; }
  const f = new FormData(e.target);
  const url = String(f.get("sbUrl")||"").trim(), anonKey = String(f.get("sbAnon")||"").trim();
  if(url && !/^https:\/\//i.test(url)){ toast("Project URL https:// diye shuru hote hobe"); return; }
  if(anonKey && isServiceRoleKey(anonKey)){ toast("⚠️ Eta service_role key — app-e deya jabe na! anon/public key din"); return; }
  S.settings.supabase = {url:url, anonKey:anonKey}; save();
  toast(url&&anonKey ? "Supabase save hoyeche — ekhon Owner login kore Sync korun" : "Supabase clear hoyeche");
  render(); if(url&&anonKey) loadBackendCatalog(true);
}
async function supabaseSignIn(e){
  e.preventDefault();
  if(!supabaseReady()){ toast("Age Project URL + anon key save korun"); return; }
  const f = new FormData(e.target);
  try{
    const data = await sbFetch("/auth/v1/token?grant_type=password", {method:"POST",
      body:JSON.stringify({email:String(f.get("sbEmail")||"").trim(), password:String(f.get("sbPass")||"")})});
    if(!data || !data.access_token) throw new Error("Login hoy nai");
    await finishAuth(data, {email:String(f.get("sbEmail")||"").trim()});
  }catch(err){ toast("Supabase login fail: "+err.message); }
}
function supabaseSignOut(){ doLogout(); }
async function syncStaffFromSupabase(){
  if(!isOwner()) return;
  if(!supabaseReady()){ toast("Age Supabase Project URL + anon key save korun"); return; }
  try{
    const rows = await sbFetch("/rest/v1/staff_members?select=*&order=created_at.desc", {method:"GET"});
    (rows||[]).forEach(r=>{
      const role = STAFF_ROLES.find(x=>x.toLowerCase()===String(r.role||"").toLowerCase()) || "Staff";
      const local = S.moderators.find(m=>m.supabaseId===r.id || (r.email && (m.email||"").toLowerCase()===String(r.email).toLowerCase()));
      const rec = {name:r.name||"", email:r.email||"", phone:r.phone||"", role:role,
                   status:r.status||"active", perms:r.permissions||{}, supabaseId:r.id};
      if(local) Object.assign(local, rec);
      else S.moderators.push(Object.assign({id:uid("m"), login:"Email Login"}, rec));
    });
    save(); toast("✅ Supabase theke "+(rows||[]).length+" jon team member sync hoyeche"); render();
  }catch(err){
    toast("Supabase sync fail: "+err.message+" — Owner login + SQL/RLS check korun");
  }
}
/* ---------- Full Supabase backend sync (products/offers/orders/settings/chat) ----------
   Supabase connect na thakle sob local-ei cholbe. Connect thakle:
   product/offer/settings public read, customer order insert, staff sync,
   payment account + paid/pay_status shudhu Owner/Admin. Fail hole toast + local data thakbe. */
function backendNote(result, counts){
  S.backend = S.backend || {lastSync:"",lastResult:"",counts:{}};
  S.backend.lastSync = new Date().toISOString();
  S.backend.lastResult = result;
  if(counts) S.backend.counts = Object.assign({}, S.backend.counts, counts);
  save();
}
/* Existing Supabase products table (Mahmud-er real 30 product):
   cat codes flower/choco/bday/watch/combo/shirt/tshirt/hoodie/punjabi, name_bn/name_en,
   price + prices{SA,...}, image_url. cost column kokhono select/display na. */
const CAT_DB_TO_APP = {flower:"Flower",choco:"Chocolate",chocolate:"Chocolate",bday:"Birthday",birthday:"Birthday",watch:"Watch",combo:"Gift Combo","gift combo":"Gift Combo",giftcombo:"Gift Combo",shirt:"Shirt",tshirt:"T-Shirt","t-shirt":"T-Shirt","t shirt":"T-Shirt",tee:"T-Shirt",hoodie:"Hoodie",hudi:"Hoodie",punjabi:"Punjabi",panjabi:"Punjabi"};
const CAT_APP_TO_DB = {Flower:"flower",Chocolate:"choco",Birthday:"bday",Watch:"watch","Gift Combo":"combo",Shirt:"shirt","T-Shirt":"tshirt",Hoodie:"hoodie",Punjabi:"punjabi"};
const PRODUCT_COLS = "id,cat,icon,name_bn,name_en,price,active,created_at,image_url,images,sizes,colors,stock,description,old_price,prices,combo_items,category,image";
function productPayload(p){
  const price = +p.price||0;
  const payload = {name_bn:p.nameBn||p.name||"", name_en:p.nameEn||p.name||"",
    cat:CAT_APP_TO_DB[p.cat]||"combo", price:price, old_price:+p.old||0,
    description:p.desc||"",
    image_url:(p.img && !String(p.img).startsWith("data:")) ? p.img : "",
    stock:+p.stock||0, active:!p.hidden,
    prices:(()=>{ const pr=Object.assign({}, p.prices||{}, {SA:price}); if(+p.addonPrice>0) pr.ADDON=+p.addonPrice; else delete pr.ADDON; return pr; })()};
  if(!p.supabaseId) payload.combo_items = p.includes||[];
  return payload; /* cost kokhono pathano hoy na */
}
function rowToProduct(r, i){
  const cat = CAT_DB_TO_APP[String(r.cat||"").trim().toLowerCase()] || CAT_DB_TO_APP[String(r.category||"").trim().toLowerCase()] || (CATS.includes(String(r.category||"").trim())?String(r.category).trim():"Gift Combo");
  const price = +((r.prices && r.prices.SA) || r.price) || 0;
  const combo = Array.isArray(r.combo_items)
    ? r.combo_items.map(x=> typeof x==="string" ? x : (x && (x.name||x.title||x.label)) || "").filter(Boolean) : [];
  const img = r.image_url || r.image || (Array.isArray(r.images) && r.images[0]) || "";
  return {id:r.id, supabaseId:r.id, backend:true,
    name:r.name_bn||r.name_en||"", nameBn:r.name_bn||"", nameEn:r.name_en||"",
    sub:"", cat:cat, price:price,
    sar:Math.max(1, Math.round(price/(S.settings.sarRate||24.5))), /* approx */
    old:+r.old_price||0, desc:r.description||"", includes:combo,
    occasion: cat==="Birthday" ? ["Birthday"] : [], /* occasion data nai: filter-e sob match */
    prices:r.prices||{}, addonPrice:+((r.prices&&r.prices.ADDON)||0)||0, img:typeof img==="string"?img:"",
    hue:{Flower:330,Chocolate:25,Birthday:35,Watch:220,"Gift Combo":330,Shirt:205,"T-Shirt":150,Hoodie:265,Punjabi:140}[cat]||330,
    stock:r.stock==null?20:+r.stock, hidden:r.active===false,
    best:(i||0)<4, rating:"5.0", orders:0};
}
function offerPayload(o){
  return {title:o.title, sub:o.sub||"", code:String(o.code||"").toUpperCase(),
    pct:+o.pct||0, expiry:o.expiry||"", active:o.active!==false, theme:o.theme||"light"};
}
function rowToOffer(r){
  const local = S.offers.find(o=>String(o.code||"").toUpperCase()===String(r.code||"").toUpperCase());
  return {id:(local&&local.id)||("o-"+String(r.code||"").toLowerCase()), supabaseId:r.id,
    title:r.title, sub:r.sub||"", code:r.code, pct:+r.pct||0, expiry:r.expiry||"", active:r.active!==false, theme:r.theme||(local&&local.theme)||"light"};
}
function orderPayload(o){
  return {order_code:o.id, customer_id:o.customerId||null, customer_email:o.customerEmail||"",
    customer_name:o.customerName||o.sender||"", customer_phone:o.customerPhone||o.senderPhone||"",
    customer_district:o.district||"", order_note:o.note||"",
    receiver_name:o.receiver||"", receiver_phone:o.receiverPhone||"",
    receiver_city:o.city||"", receiver_address:o.address||"",
    delivery_date:/^\d{4}-\d{2}-\d{2}$/.test(o.date||"")?o.date:null,
    delivery_time:o.time||"", card_message:o.card||"",
    items:(o.items&&o.items.length)?o.items.map(x=>({product:x.name, productId:x.id||"", image:x.img||"", qty:x.qty||1, price:x.price||0, sar:x.sar||0, cat:x.cat||"", district:o.district||"", note:o.note||"", deliveryPending:!!o.deliveryPending})):[{product:o.product, productId:o.productId||"", image:o.productImage||"", qty:o.qty||1, addons:o.addons||[], district:o.district||"", note:o.note||"", deliveryPending:!!o.deliveryPending}],
    qty:o.qty||1, subtotal:o.subtotal==null?o.total:o.subtotal,
    delivery_charge:o.delivery||0, discount:o.discount||0, coupon:o.coupon||"",
    total:o.total||0, paid:o.paid||0, pay_status:o.payStatus||"Unpaid",
    status:o.status||"Confirmed", payment_method:o.method||"", trxid:o.trxid||"",
    rider:o.rider||"", ready_photo_url:o.readyPhoto||"", delivery_photo_url:o.deliveryPhoto||o.photo||"",
    first_payment_proof_url:o.firstPaymentProof||"", first_payment_method:o.firstPaymentMethod||"",
    first_payment_trxid:o.firstPaymentTrxid||"", first_payment_amount:o.firstPaymentAmount||0,
    second_payment_proof_url:o.secondPaymentProof||"", second_payment_method:o.secondPaymentMethod||"",
    second_payment_trxid:o.secondPaymentTrxid||"", second_payment_amount:o.secondPaymentAmount||0};
}
function rowToOrder(r){
  const local = S.orders.find(o=>o.id===r.order_code);
  const item = (Array.isArray(r.items)&&r.items[0])||{};
  return Object.assign({}, local||{}, {id:r.order_code, supabaseId:r.id, demo:false,
    product:(Array.isArray(r.items)&&r.items.length>1)?r.items.map(x=>(x.product||"Gift")+" x"+(x.qty||1)).join(", "):(item.product||(local&&local.product)||"Gift"), productId:item.productId||(local&&local.productId)||"", productImage:item.image||(local&&local.productImage)||"", qty:r.qty||item.qty||1,
    items:(Array.isArray(r.items)&&r.items.length>1)?r.items.map(x=>({id:x.productId||"",name:x.product||"Gift",qty:x.qty||1,price:+x.price||0,sar:+x.sar||0,img:x.image||"",cat:x.cat||""})):((local&&local.items)||null),
    addons:item.addons||(local&&local.addons)||[],
    subtotal:+r.subtotal||0, delivery:+r.delivery_charge||0, discount:+r.discount||0,
    coupon:r.coupon||"", total:+r.total||0, paid:+r.paid||0,
    payStatus:r.pay_status||"Unpaid", status:r.status||"Confirmed",
    customerId:r.customer_id||"", customerEmail:r.customer_email||"",
    customerName:r.customer_name||"", customerPhone:r.customer_phone||"",
    sender:r.customer_name||"", senderPhone:r.customer_phone||"",
    district:r.customer_district||item.district||(local&&local.district)||"",
    note:r.order_note||item.note||(local&&local.note)||"",
    deliveryPending: item.deliveryPending!=null?!!item.deliveryPending:!!(local&&local.deliveryPending),
    receiver:r.receiver_name||"", receiverPhone:r.receiver_phone||"",
    city:r.receiver_city||"", address:r.receiver_address||"",
    date:r.delivery_date||"", time:r.delivery_time||"", card:r.card_message||"",
    method:r.payment_method||"", trxid:r.trxid||"", rider:r.rider||"",
    firstPaymentProof:r.first_payment_proof_url||(local&&local.firstPaymentProof)||"",
    firstPaymentMethod:r.first_payment_method||(local&&local.firstPaymentMethod)||"",
    firstPaymentTrxid:r.first_payment_trxid||(local&&local.firstPaymentTrxid)||"",
    firstPaymentAmount:+r.first_payment_amount||(local&&local.firstPaymentAmount)||0,
    secondPaymentProof:r.second_payment_proof_url||(local&&local.secondPaymentProof)||"",
    secondPaymentMethod:r.second_payment_method||(local&&local.secondPaymentMethod)||"",
    secondPaymentTrxid:r.second_payment_trxid||(local&&local.secondPaymentTrxid)||"",
    secondPaymentAmount:+r.second_payment_amount||(local&&local.secondPaymentAmount)||0,
    readyPhoto:r.ready_photo_url||(local&&local.readyPhoto)||"",
    deliveryPhoto:r.delivery_photo_url||(local&&local.deliveryPhoto)||(local&&local.photo)||"",
    photo:r.delivery_photo_url||(local&&local.photo)||""});
}
async function fetchBackendProducts(){
  try{
    return await sbFetch("/rest/v1/products?select="+PRODUCT_COLS+"&active=eq.true&order=created_at.asc", {method:"GET", anon:true});
  }catch(e1){
    /* Kono column DB-te na thakle minimal column diye abar try — catalog khali thakbe na */
    return await sbFetch("/rest/v1/products?select=id,cat,name_bn,name_en,price,active,image_url,stock,description,old_price,prices&active=eq.true&order=created_at.asc", {method:"GET", anon:true});
  }
}
async function loadBackendCatalog(manual, attempt){
  if(!supabaseReady()) return false;
  attempt = attempt||0;
  try{
    const [products, offers, settings] = await Promise.all([
      fetchBackendProducts(),
      sbFetch("/rest/v1/offers?select=*&order=created_at.asc", {method:"GET", anon:true}).catch(()=>[]), /* add-on SQL na run hole offers table nai */
      sbFetch("/rest/v1/app_settings?select=*", {method:"GET", anon:true}).catch(()=>[])
    ]);
    let changed = false;
    if(Array.isArray(products) && products.length){
      const backendProducts = products.map(rowToProduct);
      /* Local-e add kora (backend-e ekhono sync hoy nai) product harabe na,
         abar backend-e thaka product duplicate-o hobe na (id ba naam+dam mile gele bad) */
      const backendIds = new Set(backendProducts.map(p=>String(p.id)));
      const backendKeys = new Set(backendProducts.map(p=>String(p.nameEn||p.name||"").trim().toLowerCase()+"|"+(+p.price||0)));
      const localOnly = (S.products||[]).filter(p=>p && !p.backend && !p.supabaseId
        && !backendIds.has(String(p.id))
        && !backendKeys.has(String(p.nameEn||p.name||"").trim().toLowerCase()+"|"+(+p.price||0))
        && !/^p\d+$/.test(String(p.id))); /* seed product backend ashle bad */
      S.products = localOnly.concat(backendProducts); changed = true;
    }
    if(Array.isArray(offers) && offers.length){
      const pulled=offers.map(rowToOffer);
      const localOnly=(S.offers||[]).filter(o=>!pulled.some(x=>String(x.code).toUpperCase()===String(o.code).toUpperCase()));
      S.offers=pulled.concat(localOnly); changed = true;
    }
    (settings||[]).forEach(r=>{
      if(r.key==="delivery" && r.value && typeof r.value==="object"){ S.settings.deliverySAR = Object.assign({}, S.settings.deliverySAR, r.value); changed = true; }
      if(r.key==="delivery_confirmed"){ S.settings.deliveryConfirmed = (r.value===true); changed = true; }
      if(r.key==="payment_display" && r.value && typeof r.value==="object"){
        /* Owner Admin-er deya bKash/Nagad/Rocket number — customer order form-e live dekhbe */
        S.settings.bkash = r.value.bkash||""; S.settings.nagad = r.value.nagad||""; S.settings.rocket = r.value.rocket||"";
        changed = true;
      }
      if(r.key==="sar_rate" && +r.value>0){ S.settings.sarRate = +r.value; changed = true; }
    });
    backendNote("Existing products live pull ok", {products:(products||[]).length, offers:(offers||[]).length}); save();
    if(changed) render();
    if(manual) toast("✅ Supabase theke "+(products||[]).length+" real product load hoyeche");
    return true;
  }catch(err){
    backendNote("Catalog pull fail: "+err.message);
    if(attempt<3){ setTimeout(()=>loadBackendCatalog(manual, attempt+1), 1500*(attempt+1)); return false; }
    if(manual) toast("Backend load fail: "+err.message+" — local product dekhacche");
    return false;
  }
}
async function sbInsertOrder(o){
  if(!supabaseReady()) return;
  try{
    let rows;
    try{
      rows = await sbFetch("/rest/v1/app_orders", {method:"POST", anon:!sbToken(),
        headers:{"Prefer":"return=representation,resolution=ignore-duplicates"},
        body:JSON.stringify(orderPayload(o))});
    }catch(e1){
      /* live DB-te customer_email/ready_photo_url column na thakle (SQL re-run baki) ogula chara abar try */
      const pl = orderPayload(o); ["customer_email","customer_district","order_note","ready_photo_url","first_payment_proof_url","first_payment_method","first_payment_trxid","first_payment_amount","second_payment_proof_url","second_payment_method","second_payment_trxid","second_payment_amount"].forEach(k=>delete pl[k]);
      rows = await sbFetch("/rest/v1/app_orders", {method:"POST", anon:!sbToken(),
        headers:{"Prefer":"return=representation,resolution=ignore-duplicates"},
        body:JSON.stringify(pl)});
    }
    if(rows && rows[0]) o.supabaseId = rows[0].id;
    save(); backendNote("Order "+o.id+" backend-e save hoyeche");
    toast("✅ Order Supabase backend-e save hoyeche: "+o.id);
  }catch(err){
    backendNote("Order insert fail: "+err.message);
    toast("⚠️ Backend-e order save hoy nai ("+err.message+") — add-on SQL run na hole WhatsApp-e order pathan");
  }
}
async function sbPatchOrder(o, fields, label){
  if(!supabaseReady() || !sbToken()) return;
  try{
    const rows = await sbFetch("/rest/v1/app_orders?order_code=eq."+encodeURIComponent(o.id),
      {method:"PATCH", body:JSON.stringify(fields)});
    if(!rows || !rows.length) throw new Error("backend-e order row pawa jay nai / permission nai");
    backendNote(label+" sync ok: "+o.id);
  }catch(err){
    backendNote(label+" sync fail: "+err.message);
    toast("⚠️ "+label+" backend sync fail: "+err.message+" (local-e save ache)");
  }
}
function sbSyncOrderFields(o, fields){ return sbPatchOrder(o, fields, "Order update"); }
function sbSyncOrderPayment(o){
  if(!isOwner()){ toast("Payment status shudhu Owner Admin backend-e change korte parbe"); return; }
  return sbPatchOrder(o, {paid:o.paid||0, pay_status:o.payStatus, payment_method:o.method||"", trxid:o.trxid||"",
    first_payment_proof_url:o.firstPaymentProof||"", first_payment_method:o.firstPaymentMethod||"",
    first_payment_trxid:o.firstPaymentTrxid||"", first_payment_amount:o.firstPaymentAmount||0,
    second_payment_proof_url:o.secondPaymentProof||"", second_payment_method:o.secondPaymentMethod||"",
    second_payment_trxid:o.secondPaymentTrxid||"", second_payment_amount:o.secondPaymentAmount||0}, "Payment");
}
async function sbSyncPaymentProof(o){
  if(!supabaseReady() || !sbToken()) return; /* guest proof local/WhatsApp-e thakbe */
  if(isOwner()) return sbSyncOrderPayment(o);
  /* Customer/staff: shudhu proof fields — paid/pay_status trigger-e block, tai pathano hoy na */
  try{
    const rows=await sbFetch("/rest/v1/app_orders?order_code=eq."+encodeURIComponent(o.id),
      {method:"PATCH", body:JSON.stringify({
        payment_method:o.method||"", trxid:o.trxid||"",
        first_payment_proof_url:o.firstPaymentProof||"", first_payment_method:o.firstPaymentMethod||"",
        first_payment_trxid:o.firstPaymentTrxid||"", first_payment_amount:o.firstPaymentAmount||0,
        second_payment_proof_url:o.secondPaymentProof||"", second_payment_method:o.secondPaymentMethod||"",
        second_payment_trxid:o.secondPaymentTrxid||"", second_payment_amount:o.secondPaymentAmount||0})});
    if(!rows || !rows.length) throw new Error("backend-e order row pawa jay nai / permission nai");
    backendNote("Payment proof sync ok: "+o.id);
    toast("✅ Payment proof backend-e save hoyeche — Admin verify korbe");
  }catch(err){
    backendNote("Payment proof sync fail: "+err.message);
    toast("⚠️ Payment proof backend sync fail: "+err.message+" (local-e save ache, WhatsApp-e pathan)");
  }
}
async function sbDeleteOrder(o){
  if(!supabaseReady() || !sbToken() || !isOwner()) return;
  try{ await sbFetch("/rest/v1/app_orders?order_code=eq."+encodeURIComponent(o.id), {method:"DELETE"});
    backendNote("Order delete sync ok: "+o.id);
  }catch(err){ toast("⚠️ Order backend delete fail: "+err.message); }
}
async function sbSyncProduct(p){
  if(!supabaseReady() || !sbToken()){ if(supabaseReady()) toast("Product local-e save ache — backend sync-er jonno Supabase login korun"); return; }
  try{
    let rows;
    if(p.supabaseId){
      rows = await sbFetch("/rest/v1/products?id=eq."+encodeURIComponent(p.supabaseId),
        {method:"PATCH", body:JSON.stringify(productPayload(p))});
      if(!rows || !rows.length) throw new Error("product row pawa jay nai / permission nai (RLS/Auth check korun)");
    }else{
      rows = await sbFetch("/rest/v1/products", {method:"POST", body:JSON.stringify(productPayload(p))});
      if(rows && rows[0] && rows[0].id){ p.supabaseId = rows[0].id; p.id = rows[0].id; p.backend = true; }
    }
    save(); backendNote("Product sync ok: "+productName(p));
  }catch(err){ backendNote("Product sync fail: "+err.message); toast("⚠️ Product backend sync fail: "+err.message+" (local-e save ache)"); }
}
async function sbDeleteProduct(p){
  /* SAFETY: backend product delete shudhu Owner-er explicit deleteProduct() thekei hobe.
     Sync/pull/push kokhono local list-e na thaka backend product delete korbe na. */
  if(!isOwner()) return;
  if(!supabaseReady() || !sbToken()) return;
  if(!p.supabaseId){ toast("Product local theke delete hoyeche (backend-e chilo na)"); return; }
  try{ await sbFetch("/rest/v1/products?id=eq."+encodeURIComponent(p.supabaseId), {method:"DELETE"});
    backendNote("Product delete sync ok: "+productName(p));
  }catch(err){ toast("⚠️ Product backend delete fail: "+err.message+" (local-e delete hoyeche)"); }
}
async function sbSyncOffer(o){
  if(!supabaseReady() || !sbToken()){ if(supabaseReady()) toast("Offer local-e save ache — backend sync-er jonno Supabase login korun"); return; }
  try{
    let rows;
    try{
      rows = await sbFetch("/rest/v1/offers?on_conflict=code", {method:"POST",
        headers:{"Prefer":"return=representation,resolution=merge-duplicates"},
        body:JSON.stringify(offerPayload(o))});
    }catch(e1){ /* theme column na thakle SQL re-run-er ageo sync hok */
      const pl=offerPayload(o); delete pl.theme;
      rows = await sbFetch("/rest/v1/offers?on_conflict=code", {method:"POST",
        headers:{"Prefer":"return=representation,resolution=merge-duplicates"},
        body:JSON.stringify(pl)});
    }
    if(rows && rows[0]) o.supabaseId = rows[0].id;
    save(); backendNote("Offer sync ok: "+o.code);
  }catch(err){ backendNote("Offer sync fail: "+err.message); toast("⚠️ Offer backend sync fail: "+err.message+" (local-e save ache)"); }
}
async function sbDeleteOffer(o){
  if(!supabaseReady() || !sbToken()) return;
  try{ await sbFetch("/rest/v1/offers?code=eq."+encodeURIComponent(String(o.code||"").toUpperCase()), {method:"DELETE"});
    backendNote("Offer delete sync ok: "+o.code);
  }catch(err){ toast("⚠️ Offer backend delete fail: "+err.message); }
}
async function sbSyncSettings(){
  if(!isOwner()) return; /* payment account shudhu Owner Admin */
  if(!supabaseReady() || !sbToken()){ if(supabaseReady()) toast("Settings local-e save ache — backend sync-er jonno Owner Supabase login korun"); return; }
  try{
    await sbFetch("/rest/v1/app_settings?on_conflict=key", {method:"POST",
      headers:{"Prefer":"return=representation,resolution=merge-duplicates"},
      body:JSON.stringify([
        {key:"delivery", value:S.settings.deliverySAR},
        {key:"delivery_confirmed", value:true},
        {key:"payment_display", value:{bkash:S.settings.bkash||"", nagad:S.settings.nagad||"", rocket:S.settings.rocket||""}},
        {key:"sar_rate", value:S.settings.sarRate}
      ])});
    const s = S.settings;
    await sbFetch("/rest/v1/payment_accounts?on_conflict=method", {method:"POST",
      headers:{"Prefer":"return=representation,resolution=merge-duplicates"},
      body:JSON.stringify([
        {method:"Islami Bank Transfer", account_name:s.islami.name||"", account_number:s.islami.number||"", branch:s.islami.branch||"", details:"", active:true},
        {method:"bKash", account_name:"", account_number:s.bkash||"", branch:"", details:"", active:true},
        {method:"Nagad", account_name:"", account_number:s.nagad||"", branch:"", details:"", active:true},
        {method:"Rocket", account_name:"", account_number:s.rocket||"", branch:"", details:"", active:true},
        {method:"Saudi Bank / STC Pay", account_name:"", account_number:"", branch:"", details:s.saudiBank||"", active:true}
      ])});
    backendNote("Settings + payment accounts sync ok (Owner only)");
    toast("✅ Settings + payment account Supabase backend-e save hoyeche");
  }catch(err){
    backendNote("Settings sync fail: "+err.message);
    toast("⚠️ Settings backend sync fail: "+err.message+" (local-e save ache)");
  }
}
function chatThreadId(){
  if(S.user && (S.user.email||S.user.id)) return "u:" + String(S.user.email||S.user.id).toLowerCase();
  if(S.user && S.user.phone) return "p:" + digitsOnly(S.user.phone);
  try{
    let id = localStorage.getItem("rgb_chat_thread");
    if(!id){ id = "g:" + uid("t").toLowerCase() + "-" + Date.now().toString(36); localStorage.setItem("rgb_chat_thread", id); }
    return id;
  }catch(e){ return "g:guest"; }
}
async function sbInsertChat(text, opts){
  opts = opts || {};
  if(!supabaseReady()) return null;
  const role = opts.role || (S.role==="Customer" ? "customer" : S.role.toLowerCase());
  const payload = {order_code: opts.orderCode || null,
    customer_phone: opts.customerPhone != null ? opts.customerPhone : ((S.user&&S.user.phone)||""),
    sender_role: role,
    sender_name: opts.senderName || (role==="bot" ? "ROYAL Assistant" : ((S.user&&S.user.name)||S.role)),
    text: text,
    thread_id: opts.threadId || chatThreadId(),
    customer_email: opts.customerEmail != null ? opts.customerEmail : ((S.user&&S.user.email)||""),
    customer_name: opts.customerName != null ? opts.customerName : ((S.user&&S.user.name)||""),
    needs_human: !!opts.needsHuman};
  try{
    const rows = await sbFetch("/rest/v1/chat_messages", {method:"POST", anon:!sbToken(),
      body:JSON.stringify(payload)});
    return (rows && rows[0]) || true;
  }catch(err){
    /* SQL re-run baki thakle notun column chara try (bot = support name-e jabe) */
    try{
      const pl = {order_code:payload.order_code, customer_phone:payload.customer_phone,
        sender_role: role==="bot" ? "support" : role, sender_name:payload.sender_name, text:text};
      const rows = await sbFetch("/rest/v1/chat_messages", {method:"POST", anon:!sbToken(),
        body:JSON.stringify(pl)});
      return (rows && rows[0]) || true;
    }catch(e2){ return null; /* chat local-e ache, WhatsApp backup ache */ }
  }
}
async function loadMyChat(){
  if(!S.user || isStaffRole() || !supabaseReady() || !sbToken()) return;
  const key = chatThreadId();
  if(myChatLoadedFor===key) return;
  myChatLoadedFor = key;
  try{
    const rows = await sbFetch("/rest/v1/chat_messages?select=*&thread_id=eq."+encodeURIComponent(key)+"&order=created_at.asc&limit=200", {method:"GET"});
    let changed = false;
    (rows||[]).forEach(r=>{
      if(S.chat.some(m=>m.sbId===r.id)) return;
      const at = r.created_at ? new Date(r.created_at).getTime() : Date.now();
      if(S.chat.some(m=>m.text===r.text && Math.abs((m.at||0)-at)<120000)) return;
      S.chat.push({from: r.sender_role==="customer" ? "me" : (r.sender_role==="bot"||r.sender_role==="support" ? "bot" : "mod"),
        text:r.text, at:at, sbId:r.id, needsHuman:!!r.needs_human});
      changed = true;
    });
    if(changed){ S.chat.sort((a,b)=>(a.at||0)-(b.at||0)); save(); if(view.name==="chat") render(); }
  }catch(e){ /* SQL re-run baki hole local chat-i dekhabe */ }
}
async function pullFromSupabase(){
  if(S.role==="Customer") return;
  if(!supabaseReady()){ toast("Age Admin → Team theke Supabase URL + anon key save korun"); return; }
  const counts = {}, errors = [];
  await loadBackendCatalog(false);
  counts.products = (S.backend.counts||{}).products||0;
  counts.offers = (S.backend.counts||{}).offers||0;
  if(sbToken()){
    try{
      const rows = await sbFetch("/rest/v1/app_orders?select=*&order=created_at.desc&limit=200", {method:"GET"});
      const backendOrders = (rows||[]).map(rowToOrder);
      const localOnly = S.orders.filter(o=>!o.demo && !backendOrders.some(b=>b.id===o.id));
      if(backendOrders.length) S.orders = backendOrders.concat(localOnly);
      counts.orders = backendOrders.length;
    }catch(err){ errors.push("orders: "+err.message); }
    if(isOwner()){
      try{
        const rows = await sbFetch("/rest/v1/staff_members?select=*&order=created_at.desc", {method:"GET"});
        (rows||[]).forEach(r=>{
          const role = STAFF_ROLES.find(x=>x.toLowerCase()===String(r.role||"").toLowerCase()) || "Staff";
          const local = S.moderators.find(m=>m.supabaseId===r.id || (r.email && (m.email||"").toLowerCase()===String(r.email).toLowerCase()));
          const rec = {name:r.name||"", email:r.email||"", phone:r.phone||"", role:role,
                       status:r.status||"active", perms:r.permissions||{}, supabaseId:r.id};
          if(local) Object.assign(local, rec);
          else S.moderators.push(Object.assign({id:uid("m"), login:"Email Login"}, rec));
        });
        counts.staff = (rows||[]).length;
      }catch(err){ errors.push("staff: "+err.message); }
      try{
        const rows = await sbFetch("/rest/v1/payment_accounts?select=*", {method:"GET"});
        (rows||[]).forEach(r=>{
          if(r.method==="Islami Bank Transfer") S.settings.islami = {name:r.account_name||"", number:r.account_number||"", branch:r.branch||""};
          if(r.method==="bKash") S.settings.bkash = r.account_number||"";
          if(r.method==="Nagad") S.settings.nagad = r.account_number||"";
          if(r.method==="Rocket") S.settings.rocket = r.account_number||"";
          if(r.method==="Saudi Bank / STC Pay") S.settings.saudiBank = r.details||r.account_number||"";
        });
        counts.paymentAccounts = (rows||[]).length;
      }catch(err){ errors.push("payment: "+err.message); }
    }
  }
  const summary = "Pull: "+(counts.products||0)+" product, "+(counts.offers||0)+" offer"+
    (counts.orders!=null?", "+counts.orders+" order":"")+
    (counts.staff!=null?", "+counts.staff+" staff":"")+
    (errors.length?" | Fail: "+errors.join("; "):"");
  backendNote(summary, counts); save(); render();
  toast((errors.length?"⚠️ ":"✅ ")+summary);
}
async function pushToSupabase(){
  if(S.role==="Customer") return;
  if(!supabaseReady()){ toast("Age Admin → Team theke Supabase URL + anon key save korun"); return; }
  if(!sbToken()){ toast("Push-er jonno age Supabase login korun (staff/owner email)"); return; }
  try{
    /* Existing real products-e local seed push kora hoy na — product Admin theke edit korlei sync hobe */
    const offers = await sbFetch("/rest/v1/offers?on_conflict=code", {method:"POST",
      headers:{"Prefer":"return=representation,resolution=merge-duplicates"},
      body:JSON.stringify(S.offers.map(offerPayload))});
    (offers||[]).forEach(r=>{ const o=S.offers.find(x=>String(x.code).toUpperCase()===String(r.code).toUpperCase()); if(o) o.supabaseId=r.id; });
    const summary = "Push: "+(offers||[]).length+" offer backend-e geche (real product Supabase-ei ache)";
    backendNote(summary, {offers:(offers||[]).length});
    save(); render(); toast("✅ "+summary);
  }catch(err){
    backendNote("Push fail: "+err.message);
    toast("⚠️ Push fail: "+err.message+" — add-on SQL run + staff login check korun");
    render();
  }
}
function backendPanelHTML(){
  const ready = supabaseReady(), signedIn = !!sbToken();
  const b = S.backend||{}, c = b.counts||{};
  let sbEmail=""; try{ sbEmail = sessionStorage.getItem("rgb_sb_email")||""; }catch(e){}
  return `<div class="panel sb-panel"><h3>🗄️ ${t("backendSync")}
  <span class="status ${ready?"green":"amber"}">${ready?t("backendConnected"):t("sbNotConnected")}</span>
  <span class="status ${signedIn?"green":"grey"}">${signedIn?t("backendSignedIn"):t("backendNotSignedIn")}</span></h3>
  <p class="muted">${ready?(signedIn?"✅ "+esc(sbEmail):t("backendNotSignedIn")):t("backendNotConnected")}<br>
  ${t("backendLast")}: ${b.lastSync?esc(new Date(b.lastSync).toLocaleString()):t("backendNever")}${b.lastResult?" — "+esc(b.lastResult):""}<br>
  Product: ${c.products||0} • Offer: ${c.offers||0} • Order: ${c.orders||0} • Staff: ${c.staff||0}</p>
  ${ready&&!signedIn?`<form onsubmit="supabaseSignIn(event)">
  <label>Staff/Owner Email (Supabase Auth)</label><input name="sbEmail" type="email" required placeholder="owner@example.com" autocomplete="username">
  <label>Password</label><input name="sbPass" type="password" required placeholder="••••••••" autocomplete="current-password">
  <button class="btn btn-pink btn-block" style="margin-top:12px">${t("sbSignIn")}</button></form>`:""}
  <div class="row-wrap" style="margin-top:10px">
  <button class="btn btn-pink btn-sm" onclick="pullFromSupabase()">⬇️ ${t("backendPull")}</button>
  <button class="btn btn-ghost btn-sm" onclick="pushToSupabase()">⬆️ ${t("backendPush")}</button>
  ${signedIn?`<button class="btn btn-ghost btn-sm" onclick="supabaseSignOut()">Supabase Logout</button>`:""}
  </div>
  <p class="muted">${t("backendAddonNote")}</p>
  <p class="muted">🔒 ${t("payOwnerOnly")}</p></div>`;
}

function adminModerators(){
  if(!isOwner()) return `<div class="empty">Team/Staff manage shudhu Owner Admin korte parbe. Moderator/Staff ei page dekhte parbe na.</div>`;
  const perms=[["order","Order Dekhte Parbe"],["product","Product Add Korte Parbe"],["payview","Payment Status Dekhte Parbe (verify na)"],["chat","Customer Chat + Voice"],["delivery","Delivery Update"]];
  const cfg = supabaseCfg(), ready = supabaseReady(), signedIn = !!sbToken();
  let sbEmail=""; try{ sbEmail = sessionStorage.getItem("rgb_sb_email")||""; }catch(e){}
  return `<div class="panel sb-panel"><h3>🗄️ ${t("supabaseTitle")} <span class="status ${ready?"green":"amber"}">${ready?t("sbConnected"):t("sbNotConnected")}</span></h3>
  <p class="muted">${t("supabaseNote")}<br><b>⚠️ ${t("sbWarn")}</b></p>
  <form onsubmit="saveSupabase(event)">
  <label>${t("sbUrl")}</label><input name="sbUrl" value="${esc(cfg.url||"")}" placeholder="https://xxxx.supabase.co" autocomplete="off">
  <label>${t("sbAnon")}</label><input name="sbAnon" value="${esc(cfg.anonKey||"")}" placeholder="eyJhbGciOi..." autocomplete="off">
  <button class="btn btn-pink btn-block" style="margin-top:12px">${t("sbSave")}</button></form>
  ${ready?`<h3 style="margin-top:18px">${t("sbOwnerLogin")}</h3>
  ${signedIn?`<p class="muted">✅ ${t("sbSignedIn")}${sbEmail?" — "+esc(sbEmail):""}</p>
  <div class="row-wrap"><button class="btn btn-pink btn-sm" onclick="syncStaffFromSupabase()">🔄 ${t("sbSync")}</button>
  <button class="btn btn-ghost btn-sm" onclick="supabaseSignOut()">Logout</button></div>`
  :`<form onsubmit="supabaseSignIn(event)">
  <label>Owner Email</label><input name="sbEmail" type="email" required placeholder="owner@example.com" autocomplete="username">
  <label>Owner Password (Supabase Auth)</label><input name="sbPass" type="password" required placeholder="••••••••" autocomplete="current-password">
  <button class="btn btn-pink btn-block" style="margin-top:12px">${t("sbSignIn")}</button></form>
  <div class="row-wrap" style="margin-top:10px"><button class="btn btn-ghost btn-sm" onclick="syncStaffFromSupabase()">🔄 ${t("sbSync")}</button></div>`}
  <p class="muted">Real login invite-er jonno Supabase Dashboard → Authentication → Users theke staff-er email-e invite pathan, ba staff oi email diye sign up korbe. Guide: SUPABASE-SETUP-BANGLA.md</p>`:""}
  </div>
  <form class="panel" onsubmit="addModerator(event)"><h3>${iconSvg("shield","head-svg")} ${t("teamAdd")} <span class="admin-badge">${iconSvg("crown","badge-svg")} Admin</span></h3><p class="muted">Owner Admin Panel — Admin, Moderator, Staff add korun</p>
  <label>${t("staffName")}</label><input name="name" required placeholder="Naam likhun">
  <label>${t("staffEmail")}</label><input name="email" type="email" placeholder="staff@example.com">
  <label>Country Select Korun</label>
  <div class="row"><label class="method sel" style="flex:1"><input type="radio" name="code" value="+880" checked><span>🇧🇩 <strong>+880</strong><br><span class="muted">Bangladesh</span></span></label>
  <label class="method" style="flex:1"><input type="radio" name="code" value="+966"><span>🇸🇦 <strong>+966</strong><br><span class="muted">Saudi Arabia</span></span></label></div>
  <label>Phone / WhatsApp Number</label><input name="phone" required placeholder="1XXXXXXXXX / 5XXXXXXXX">
  <label>Login Method</label><select name="login"><option>WhatsApp OTP</option><option>SMS OTP</option><option>Email Login</option></select>
  <label>${t("staffRole")}</label><select name="role">${STAFF_ROLES.map(r=>`<option ${r==="Moderator"?"selected":""}>${r}</option>`).join("")}</select>
  <label>${t("staffStatus")}</label><select name="status"><option value="active">${t("active")}</option><option value="inactive">${t("inactive")}</option></select>
  <h3>Permission</h3>
  ${perms.map(p=>`<label class="toggle"><span>${p[1]}</span><input type="checkbox" name="perm_${p[0]}" checked></label>`).join("")}
  <p class="muted">🔒 ${t("payOwnerOnly")}</p>
  <button class="btn btn-pink btn-block big-btn" style="margin-top:14px">✈️ ${t("teamAdd")}</button>
  <p class="muted">Bangladesh thekeo moderator/staff kaj korte parbe (+880 number diye). ${ready?"Supabase-eo save hobe.":"Supabase connect korle live sync hobe."}</p></form>
  <h3>${t("teamMembers")} (${S.moderators.length})</h3>
  ${S.moderators.map(m=>`<div class="panel"><div class="row-wrap" style="justify-content:space-between">
    <strong style="color:var(--navy)">${esc(m.name)}</strong>
    <span><span class="status blue">${esc(m.role)}</span> <span class="status ${m.status==="inactive"?"amber":"green"}">${m.status==="inactive"?t("inactive"):t("active")}</span>${m.supabaseId?' <span class="status green">Supabase ✓</span>':""}</span></div>
    <div class="muted">${m.email?"✉️ "+esc(m.email)+"<br>":""}${esc(m.phone)} • ${esc(m.login||"")}<br>Permission: ${Object.entries(m.perms||{}).filter(([,v])=>v).map(([k])=>k).join(", ")||"nai"}</div>
    <label>${t("staffRole")}</label><select onchange="changeStaffRole('${m.id}',this.value)">${STAFF_ROLES.map(r=>`<option ${m.role===r?"selected":""}>${r}</option>`).join("")}</select>
    <div class="row-wrap" style="margin-top:10px">
    <a class="btn btn-wa btn-sm" target="_blank" rel="noopener" href="https://wa.me/${String(m.phone||"").replace(/\D/g,"")}?text=${encodeURIComponent("Assalamu alaikum "+m.name+", apnake ROYAL GIFT BOX SA app-e "+m.role+" hisebe add kora hoyeche.")}">WhatsApp Invite</a>
    <button class="btn btn-ghost btn-sm" onclick="toggleStaffStatus('${m.id}')">${m.status==="inactive"?t("active"):t("inactive")} Korun</button>
    <button class="btn btn-danger btn-sm" onclick="removeModerator('${m.id}')">${t("remove")}</button></div></div>`).join("")||'<div class="empty">Ekhono team member add kora hoy nai</div>'}`;
}
async function addModerator(e){
  e.preventDefault(); if(!isOwner()){ toast("Shudhu Owner Admin team member add korte parbe"); return; }
  const f=new FormData(e.target);
  const email=String(f.get("email")||"").trim().toLowerCase();
  if(email && S.moderators.some(m=>(m.email||"").toLowerCase()===email)){ toast("Ei email diye already team member ache"); return; }
  const perms={}; ["order","product","payview","chat","delivery"].forEach(k=>perms[k]=!!f.get("perm_"+k));
  const member={id:uid("m"),name:f.get("name"),email:email,phone:f.get("code")+String(f.get("phone")||"").replace(/^0+/,""),
                login:f.get("login"),role:f.get("role"),status:f.get("status")||"active",perms:perms,supabaseId:""};
  S.moderators.unshift(member); save(); render();
  if(supabaseReady()){
    try{ await sbInsertStaff(member); save(); render();
      toast("✅ "+member.role+" add hoyeche + Supabase-e sync hoyeche");
    }catch(err){ toast(member.role+" local-e add hoyeche, kintu Supabase sync fail: "+err.message); }
  }else{
    toast("✅ "+member.role+" add hoyeche (local) — Supabase connect korle live sync hobe");
  }
}
async function removeModerator(id){
  if(!isOwner()){ toast("Shudhu Owner Admin team member remove korte parbe"); return; }
  const m=S.moderators.find(x=>x.id===id); if(!m) return;
  if(!confirm(m.name+" ("+m.role+") remove korben?")) return;
  S.moderators=S.moderators.filter(x=>x.id!==id); save(); render();
  if(supabaseReady() && (m.supabaseId||m.email)){
    try{ await sbDeleteStaff(m); toast("✅ Remove hoyeche + Supabase thekeo delete hoyeche"); }
    catch(err){ toast("Local-e remove hoyeche, Supabase delete fail: "+err.message); }
  }else toast("Remove hoyeche");
}
async function toggleStaffStatus(id){
  if(!isOwner()) return;
  const m=S.moderators.find(x=>x.id===id); if(!m) return;
  m.status = m.status==="inactive" ? "active" : "inactive"; save(); render();
  if(supabaseReady() && m.supabaseId){
    try{ await sbUpdateStaff(m); toast("✅ Status update + Supabase sync hoyeche"); }
    catch(err){ toast("Status local-e update hoyeche, Supabase sync fail: "+err.message); }
  }else toast("Status: "+m.status);
}
async function changeStaffRole(id, role){
  if(!isOwner()) return;
  const m=S.moderators.find(x=>x.id===id); if(!m) return;
  m.role=role; save(); render();
  if(supabaseReady() && m.supabaseId){
    try{ await sbUpdateStaff(m); toast("✅ Role update + Supabase sync hoyeche"); }
    catch(err){ toast("Role local-e update hoyeche, Supabase sync fail: "+err.message); }
  }else toast("Role: "+role);
}
function adminSettings(){
  if(!isOwner()) return `<div class="empty">bKash, Nagad, Rocket, Islami Bank shoho sob payment account shudhu Owner Admin handle korbe. Moderator/Staff settings dekhte/change korte parbe na.</div>`;
  const s=S.settings, d=s.deliverySAR||{};
  return `<form class="panel" onsubmit="saveSettings(event)"><h3>🚚 Delivery Service Charge (Admin Confirm)</h3>
  <p class="muted">Riyadh ar Out of Riyadh — ei 2 ta charge bosiye Save korlei customer order form-e product dam + delivery charge = total dekhbe. Save na kora porjonto customer "Admin confirm korben" dekhbe (example charge real hishebe dekhano hobe na).</p>
  <label>📍 Riyadh Delivery Charge (SAR)</label><input name="del_Riyadh" type="number" min="0" step="1" value="${d.Riyadh??15}">
  <label>🚚 Out of Riyadh Delivery Charge (SAR)</label><input name="del_OutOfRiyadh" type="number" min="0" step="1" value="${d.OutOfRiyadh??d.Onno??35}">
  <label>1 SAR = Koto Taka (approx)</label><input name="sarRate" type="number" step="0.1" min="1" value="${s.sarRate}">
  <h3 style="margin-top:20px">👛 Order Payment Number (bKash / Nagad / Rocket)</h3>
  <p class="muted">Ei 3 ta number customer order form-e logo shoho live dekhbe. Shudhu Owner Admin add/change korte parbe — Moderator/Staff parbe na. Number na dile customer "Admin ekhono number add kore nai" dekhbe.</p>
  <label>${brandBadge("bKash")} bKash Number</label><input name="bkash" value="${esc(s.bkash||"")}" placeholder="bKash number (01XXXXXXXXX)" inputmode="tel">
  <label>${brandBadge("Nagad")} Nagad Number</label><input name="nagad" value="${esc(s.nagad||"")}" placeholder="Nagad number (01XXXXXXXXX)" inputmode="tel">
  <label>${brandBadge("Rocket")} Rocket Number</label><input name="rocket" value="${esc(s.rocket||"")}" placeholder="Rocket number (01XXXXXXXXX)" inputmode="tel">
  <h3 style="margin-top:20px">${brandBadge("Islami Bank")} Islami Bank / STC Pay (Shudhu Admin record)</h3>
  <p class="muted">Order form-e ekhon shudhu bKash/Nagad/Rocket dekhabe. Islami Bank/STC details ekhane record thakbe, shudhu Owner Admin handle korbe.</p>
  <label>Account Name</label><input name="islName" value="${esc(s.islami.name||"")}">
  <label>Account Number</label><input name="islNumber" value="${esc(s.islami.number||"")}" placeholder="Asol account number bosan">
  <label>Branch</label><input name="islBranch" value="${esc(s.islami.branch||"")}" placeholder="Branch-er naam">
  <label>${brandBadge("STC Pay")} Saudi Bank / STC Pay Details</label><input name="saudiBank" value="${esc(s.saudiBank||"")}" placeholder="IBAN / STC Pay number">
  <button class="btn btn-pink btn-block big-btn" style="margin-top:16px">Settings Save Korun (Live Hobe)</button>
  <p class="muted">Bank password/PIN kokhono ekhane diben na — shudhu account name, number ar branch. Save korle number + delivery charge Supabase diye sob customer-er phone-e live jabe (updated SQL ekbar run kora thakle).</p></form>
  <div class="panel"><h3>Data Reset</h3><p class="muted">Sob local data muche notun kore shuru hobe.</p>
  <button class="btn btn-danger" onclick="if(confirm('Sob local data reset korben?')){localStorage.removeItem(KEY);location.reload();}">Reset App Data</button></div>`;
}
function saveSettings(e){
  e.preventDefault(); if(!isOwner()){ toast("Payment account shudhu Owner Admin handle korbe"); return; } const f=new FormData(e.target);
  S.settings.deliverySAR = Object.assign({}, S.settings.deliverySAR, {
    Riyadh:+f.get("del_Riyadh")||0, OutOfRiyadh:+f.get("del_OutOfRiyadh")||0, Onno:+f.get("del_OutOfRiyadh")||0});
  S.settings.sarRate=+f.get("sarRate")||24.5;
  S.settings.islami={name:f.get("islName"),number:f.get("islNumber"),branch:f.get("islBranch")};
  S.settings.deliveryConfirmed=true; S.settings.chargeConfirmV2=true;
  S.settings.bkash=String(f.get("bkash")||"").trim();
  S.settings.nagad=String(f.get("nagad")||"").trim();
  S.settings.rocket=String(f.get("rocket")||"").trim();
  S.settings.saudiBank=f.get("saudiBank");
  save(); toast("Settings save hoyeche — bKash/Nagad/Rocket number + delivery charge live hocche"); render(); sbSyncSettings();
}

/* ---------- Help chat: ROYAL Assistant (smart auto-reply, no API key) ----------
   Frontend-e kono AI API key nai (safety). Assistant app-er real data
   (product/offer/order/settings) theke answer dey. True LLM chaile pore
   Supabase Edge Function diye backend theke add korte hobe. */
function chatLangOf(text){
  const x = String(text||"");
  if(/[\u0980-\u09FF]/.test(x)) return "bn";
  if(/\b(koto|ache|achhe|kivabe|kibhabe|chai|dam|apu|vai|bhai|jamela|somossa|bolun|bolen|korbo|korun|pathan|pathabo|diben|dibo|hobe|lagbe|jana|janaben|ektu|amar|apnar|taka|kinbo|dekhte|chaichi|porjonto|theke|kobe|kothay|keno|na|nai|hoice|hoise|peyechi|dhonnobad|assalamu|salam|ki|ke|eita|eta|oi|sob|shob|valo|bhalo|kom|beshi|boro|choto|ajke|kalke|ekhon|pore|age|moto|jonno|diye|niye|kore|acheki)\b/i.test(x)) return "banglish";
  if(LANG==="bn" && x.trim().split(/\s+/).length<=2) return "bn";
  return "en";
}
function assistantReply(rawText){
  const text = String(rawText||"").trim();
  const x = text.toLowerCase();
  const lang = chatLangOf(text);
  const L = (bn, banglish, en) => lang==="bn" ? bn : (lang==="banglish" ? banglish : en);
  const has = (...words) => words.some(w=>/[\u0980-\u09FF]/.test(w) ? x.includes(w) : new RegExp("\\b"+w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"\\b","i").test(x));
  const sarOf = p => Math.max(1, Math.round((+p.price||0)/(S.settings.sarRate||24.5)));
  const prodLine = p => "🎁 " + (lang==="bn" ? (p.nameBn||p.name) : (p.nameEn||p.name)) + " — " + money(p.price) + " (approx SAR " + sarOf(p) + ")" + ((p.stock!=null && +p.stock<=0) ? L(" — স্টক শেষ"," — stock shesh"," — out of stock") : "");
  const visible = (S.products||[]).filter(p=>!p.hidden && +p.price>0);
  const waNote = L("নিচের সবুজ WhatsApp বাটনে চাপ দিলে সরাসরি কথা বলতে পারবেন।","Nicher sobuj WhatsApp button-e chap dile shorashori kotha bolte parben.","Tap the green WhatsApp button below to talk directly.");

  /* identity: kokhono manus bole dabi na */
  if(has("tumi ke","apni ke","who are you","tumi ki manus","apni ki manus","are you human","robot","tumi ki ai","apni ki ai","তুমি কে","আপনি কে","মানুষ নাকি","রোবট"))
    return {text:L("আমি ROYAL GIFT BOX SA-র অ্যাসিস্ট্যান্ট 🎁 আমি মানুষ না — গিফট, দাম, ডেলিভারি, পেমেন্টের তথ্য দিয়ে সাথে সাথে সাহায্য করি। আমাদের মডারেটরও আছেন, দরকার হলে তিনি reply দেবেন। "+waNote,
      "Ami ROYAL GIFT BOX SA-r assistant 🎁 Ami manus na — gift, dam, delivery, payment-er tottho diye shathe shathe help kori. Amader moderator-o achen, dorkar hole uni reply diben. "+waNote,
      "I am the ROYAL GIFT BOX SA assistant 🎁 I am not a human — I help instantly with gifts, prices, delivery and payment info. Our moderator is also here and will reply when needed. "+waNote)};

  /* human / moderator request */
  if(has("moderator","manush","মানুষের সাথে","human","agent","call korun","phone korun","kotha bolte chai","kotha bolbo","মডারেটর","কথা বলতে চাই","owner","malik"))
    return {needsHuman:true, text:L("ঠিক আছে, মডারেটরকে জানিয়ে দিচ্ছি — তিনি এই চ্যাটেই reply দেবেন ইন শা আল্লাহ। জরুরি হলে "+waNote,
      "Thik ache, moderator-ke janiye dicchi — uni ei chat-ei reply diben In Sha Allah. Joruri hole "+waNote,
      "Okay, I have flagged this for our moderator — they will reply in this chat, In Sha Allah. If it is urgent, "+waNote)};

  /* complaint / problem */
  if(has("jamela","jhamela","problem","somossa","সমস্যা","ঝামেলা","ovijog","complaint","অভিযোগ","refund","taka ferot","টাকা ফেরত","delivery hoy nai","delivery hoyni","ashe nai","asheni","pai nai","paini","ডেলিভারি হয়নি","আসেনি","পাইনি","late","deri","দেরি","kharap","খারাপ","nosto","নষ্ট","broken","vanga","ভাঙা","wrong","vul hoise","ভুল","missing","hariye","হারিয়ে","cancel","batil","বাতিল"))
    return {needsHuman:true, text:L("আসসালামু আলাইকুম, কষ্টের জন্য দুঃখিত 😔 আমি মডারেটরকে জানিয়ে দিচ্ছি। দ্রুত সমাধানের জন্য আপনার Order ID (যেমন RGB-1001) আর মোবাইল/WhatsApp নম্বরটা এখানে লিখুন। জরুরি হলে "+waNote,
      "Assalamu alaikum, koshtor jonno dukkhito 😔 Ami moderator-ke janiye dicchi. Druto somadhaner jonno apnar Order ID (jemon RGB-1001) ar mobile/WhatsApp number-ta ekhane likhun. Joruri hole "+waNote,
      "Assalamu alaikum, sorry for the trouble 😔 I have flagged this for our moderator. To solve it quickly, please write your Order ID (like RGB-1001) and mobile/WhatsApp number here. If urgent, "+waNote)};

  /* greeting / thanks / bye */
  if(/^(hi|hello|hey|salam|assalamu alaikum|assalamualaikum|আসসালামু আলাইকুম|হাই|হ্যালো)[\s!.]*$/i.test(text))
    return {text:L("ওয়ালাইকুম আসসালাম! 🎁 ROYAL GIFT BOX SA-তে স্বাগতম। কার জন্য গিফট খুঁজছেন — জন্মদিন, বিবাহবার্ষিকী, নাকি এমনি সারপ্রাইজ? ফুল, চকলেট, ঘড়ি, কম্বো — বললেই দামসহ দেখাচ্ছি।",
      "Walaikum assalam! 🎁 ROYAL GIFT BOX SA-te shagotom. Kar jonno gift khujchen — birthday, anniversary, naki emni surprise? Flower, chocolate, watch, combo — bollei dam shoho dekhacchi.",
      "Walaikum assalam! 🎁 Welcome to ROYAL GIFT BOX SA. Who is the gift for — birthday, anniversary, or a surprise? Tell me flower, chocolate, watch or combo and I will show prices.")};
  if(has("dhonnobad","thank","ধন্যবাদ","shukriya"))
    return {text:L("আপনাকেও ধন্যবাদ! 😊 আর কিছু জানতে চাইলে লিখুন — অর্ডার করতে Catalog থেকে গিফট বেছে নিন।","Apnakeo dhonnobad! 😊 Ar kichu jante chaile likhun — order korte Catalog theke gift beche nin.","You are welcome! 😊 Ask me anything else — to order, pick a gift from the Catalog.")};
  if(/^(bye|allah hafez|আল্লাহ হাফেজ|বিদায়)[\s!.]*$/i.test(text))
    return {text:L("আল্লাহ হাফেজ! 🎁 প্রিয় মানুষকে সারপ্রাইজ দিতে আবার আসবেন ইন শা আল্লাহ।","Allah hafez! 🎁 Priyo manush-ke surprise dite abar ashben In Sha Allah.","Allah hafez! 🎁 Come back anytime to surprise your loved one, In Sha Allah.")};

  /* order status */
  const idMatch = text.match(/RGB-\d+/i);
  if(idMatch || has("order status","amar order","আমার অর্ডার","track","tracking","order kothay","delivery kobe","kobe pabo","কবে পাবো","order update","অর্ডারের খবর")){
    let mine = [];
    try{ mine = myOrdersList(); }catch(e){}
    let found = idMatch ? mine.find(o=>String(o.id).toUpperCase()===idMatch[0].toUpperCase()) : mine[0];
    if(found){
      const baki = Math.max(0,(+found.total||0)-(+found.paid||0));
      return {text:L("আপনার অর্ডার "+found.id+" — এখন অবস্থা: "+statusLabel(found.status)+"। ডেলিভারি: "+(found.date||"")+" "+(found.time||"")+", "+(found.city||"")+"। মোট "+money(found.total)+", বাকি "+money(baki)+"। বিস্তারিত My Orders-এ দেখতে পারবেন।",
        "Apnar order "+found.id+" — ekhon obostha: "+found.status+". Delivery: "+(found.date||"")+" "+(found.time||"")+", "+(found.city||"")+". Mot "+money(found.total)+", baki "+money(baki)+". Details My Orders-e dekhte parben.",
        "Your order "+found.id+" is now: "+found.status+". Delivery: "+(found.date||"")+" "+(found.time||"")+", "+(found.city||"")+". Total "+money(found.total)+", remaining "+money(baki)+". See My Orders for details.")};
    }
    if(!S.user)
      return {text:L("অর্ডারের অবস্থা দেখতে আগে লগ ইন করুন — তারপর My Orders-এ সব দেখতে পারবেন। অথবা আপনার Order ID (RGB-...) এখানে লিখুন, মডারেটর দেখে জানাবেন।",
        "Order-er obostha dekhte age log in korun — tarpor My Orders-e sob dekhte parben. Othoba apnar Order ID (RGB-...) ekhane likhun, moderator dekhe janaben.",
        "Please log in first to see your order status in My Orders. Or write your Order ID (RGB-...) here and our moderator will check.")};
    return {needsHuman:!!idMatch, text:L("আপনার অ্যাকাউন্টে এই অর্ডারটা পেলাম না। Order ID আর অর্ডারের মোবাইল নম্বরটা লিখুন — মডারেটর দেখে জানিয়ে দেবেন।",
      "Apnar account-e ei order-ta pelam na. Order ID ar order-er mobile number-ta likhun — moderator dekhe janiye diben.",
      "I could not find that order on your account. Please write the Order ID and the mobile number used for the order — our moderator will check.")};
  }

  /* offers */
  if(has("offer","coupon","discount","অফার","কুপন","ছাড়","char ache","kom hobe")){
    const offs = (S.offers||[]).filter(o=>o.active!==false);
    if(offs.length)
      return {text:L("এখনকার অফারগুলো:\n","Ekhonkar offer-gulo:\n","Current offers:\n") +
        offs.map(o=>"🎟️ "+o.title+(o.code?" — Code: "+o.code:"")+(o.sub?" ("+o.sub+")":"")).join("\n") +
        L("\nঅর্ডারের সময় কুপন কোডটা বসালেই হবে।","\nOrder-er somoy coupon code-ta boshalei hobe.","\nJust enter the coupon code when ordering.")};
    return {text:L("এখন কোনো অফার চালু নেই। Catalog-এ জনপ্রিয় গিফটগুলো দেখুন 🎁","Ekhon kono offer chalu nai. Catalog-e popular gift-gulo dekhun 🎁","No offers are active right now. Please see the popular gifts in the Catalog 🎁")};
  }

  /* payment */
  if(has("payment","pay","bkash","বিকাশ","nagad","নগদ","rocket","রকেট","advance","অগ্রিম","baki","বাকি","taka dibo","taka pathabo","টাকা দিব","টাকা পাঠাবো","send money"))
    return {text:L("অর্ডার পেমেন্ট করতে পারবেন ৩টা অ্যাপে: bKash, Nagad, Rocket (Send Money)।\nঅর্ডার ফর্মেই Admin-এর নম্বর লোগোসহ দেখতে পারবেন — মোট টাকা (প্রোডাক্ট + ডেলিভারি চার্জ) থেকে এখন কত পেমেন্ট করবেন amount লিখে স্ক্রিনশট / TrxID দিন। Admin যাচাই করে কনফার্ম করবেন। বাকি থাকলে ডেলিভারির পর My Orders-এ বাকি পেমেন্টের মেসেজ পাবেন।",
      "Order payment korte parben 3 ta app-e: bKash, Nagad, Rocket (Send Money).\nOrder form-ei Admin-er number logo shoho dekhte parben — total taka (product + delivery charge) theke ekhon koto payment korben amount likhe screenshot / TrxID din. Admin verify kore confirm korben. Baki thakle delivery-r por My Orders-e baki payment-er message paben.",
      "You can pay for your order with 3 apps: bKash, Nagad, Rocket (Send Money).\nThe Admin's number is shown with the logo right in the order form — type how much of the total (product + delivery charge) you are paying now and give screenshot / TrxID. The Admin will verify and confirm. Any remaining amount will be asked in My Orders after delivery.")};

  /* delivery charge / areas / process */
  if(has("delivery charge","delivery cost","charge koto","ডেলিভারি চার্জ","চার্জ কত","delivery fee")){
    if(S.settings.deliveryConfirmed){
      const rows = "📍 Riyadh: SAR "+deliverySARFor("Riyadh")+" ("+money(deliveryBDT("Riyadh"))+")\n🚚 "+L("রিয়াদের বাইরে","Out of Riyadh","Out of Riyadh")+": SAR "+deliverySARFor("Jeddah")+" ("+money(deliveryBDT("Jeddah"))+")";
      return {text:L("ডেলিভারি চার্জ:\n","Delivery charge:\n","Delivery charges:\n")+rows};
    }
    return {text:L("ডেলিভারি চার্জ শহর অনুযায়ী আলাদা — অর্ডারের সময় Admin কনফার্ম করে জানাবেন, আমি ভুল সংখ্যা বলতে চাই না। কোন শহরে ডেলিভারি হবে বলুন, অথবা অর্ডার করে ফেলুন, Admin চার্জসহ মোট জানিয়ে দেবেন।",
      "Delivery charge city onujayi alada — order-er somoy Admin confirm kore janaben, ami vul number bolte chai na. Kon city-te delivery hobe bolun, othoba order kore felun, Admin charge shoho mot janiye diben.",
      "Delivery charge depends on the city — the Admin will confirm it with your order, I do not want to quote a wrong number. Tell me the delivery city, or place the order and the Admin will confirm the total including charge.")};
  }
  if(has("delivery","ডেলিভারি","kothay pathan","kon city","which city","riyadh","রিয়াদ","jeddah","dammam","khobar","makkah","madinah","saudi te","সৌদিতে","pathate parbo","পাঠাতে পারবো"))
    return {text:L("আমরা Riyadh সহ Saudi-র বিভিন্ন শহরে (Jeddah, Dammam, Khobar, Makkah, Madinah ইত্যাদি) গিফট ডেলিভারি করি 🚚\nঅর্ডার ফর্মে প্রাপকের নাম, মোবাইল, শহর, ঠিকানা আর ডেলিভারির তারিখ/সময় দিলেই হবে। Riyadh-এ একই দিনে ডেলিভারির চেষ্টা করি (রাত ৮টার আগে অর্ডার করুন)। ডেলিভারি চার্জ শহর অনুযায়ী Admin অর্ডারে কনফার্ম করবেন।",
      "Amra Riyadh shoho Saudi-r bivinno city-te (Jeddah, Dammam, Khobar, Makkah, Madinah ityadi) gift delivery kori 🚚\nOrder form-e receiver-er naam, mobile, city, address ar delivery date/time dilei hobe. Riyadh-e ek-i dine delivery-r chesta kori (rat 8-tar age order korun). Delivery charge city onujayi Admin order-e confirm korben.",
      "We deliver gifts in Riyadh and other Saudi cities (Jeddah, Dammam, Khobar, Makkah, Madinah and more) 🚚\nIn the order form, give the receiver name, mobile, city, address and delivery date/time. In Riyadh we try same-day delivery (order before 8 PM). The Admin confirms the delivery charge for your city with the order.")};

  /* how to order */
  if(has("order kivabe","kivabe order","কীভাবে অর্ডার","কিভাবে অর্ডার","how to order","kinbo","কিনবো","order korbo","অর্ডার করবো","buy"))
    return {text:L("অর্ডার করা খুব সহজ 🎁\n1️⃣ Catalog থেকে গিফট বেছে নিন\n2️⃣ অর্ডার ফর্মে আপনার নাম, বাংলাদেশের জেলা, প্রাপকের নাম/নম্বর, সৌদির শহর, নোট ও ডেলিভারির তারিখ দিন\n3️⃣ ফর্মেই bKash/Nagad/Rocket-এ মোট টাকা থেকে এখন কত পেমেন্ট করবেন amount লিখে স্ক্রিনশট/TrxID দিন\n4️⃣ Admin কনফার্ম করলেই প্যাকিং শুরু — My Orders-এ অবস্থা দেখতে পারবেন।\nচাইলে WhatsApp-এও অর্ডার করতে পারবেন।",
      "Order kora khub shohoj 🎁\n1️⃣ Catalog theke gift beche nin\n2️⃣ Order form-e apnar naam, Bangladesh-er jela, receiver-er naam/number, Saudi city, note ar delivery date din\n3️⃣ Form-ei bKash/Nagad/Rocket-e total theke ekhon koto payment korben amount likhe screenshot/TrxID din\n4️⃣ Admin confirm korlei packing shuru — My Orders-e obostha dekhte parben.\nChaile WhatsApp-eo order korte parben.",
      "Ordering is easy 🎁\n1️⃣ Pick a gift from the Catalog\n2️⃣ In the order form, add your name, Bangladesh district, receiver name/number, Saudi city, note and delivery date\n3️⃣ In the same form pay by bKash/Nagad/Rocket — type the amount and upload screenshot/TrxID\n4️⃣ Once the Admin confirms, packing starts — track it in My Orders.\nYou can also order on WhatsApp.")};

  /* budget / cheapest */
  const budgetMatch = x.replace(/,/g,"").match(/(\d{3,6})\s*(taka|টাকা|tk|৳|er moddhe|এর মধ্যে|under|budget)/) || x.match(/(?:under|budget|moddhe|মধ্যে)\s*৳?\s*(\d{3,6})/);
  if(budgetMatch || has("kom dam","sosta","সস্তা","কম দাম","cheap","budget","kom price","low price")){
    let list = visible.slice().sort((a,b)=>a.price-b.price);
    if(budgetMatch){
      const budget = +budgetMatch[1];
      const inBudget = list.filter(p=>p.price<=budget);
      if(inBudget.length) list = inBudget.slice(-4).reverse();
      else return {text:L("দুঃখিত, "+money(budget)+"-এর মধ্যে এখন গিফট নেই। সবচেয়ে কম দামেরটা হলো:\n","Dukkhito, "+money(budget)+"-er moddhe ekhon gift nai. Shobcheye kom damer-ta holo:\n","Sorry, no gift within "+money(budget)+" right now. The lowest priced one is:\n")+prodLine(list[0])+L("\nCatalog-এ সব গিফট দেখুন 🎁","\nCatalog-e sob gift dekhun 🎁","\nSee all gifts in the Catalog 🎁")};
    } else list = list.slice(0,4);
    return {text:L("কম দামে ভালো গিফটগুলো:\n","Kom dame valo gift-gulo:\n","Good gifts at lower prices:\n")+list.map(prodLine).join("\n")+L("\nপছন্দ হলে Catalog থেকে অর্ডার করুন 🎁","\nPochondo hole Catalog theke order korun 🎁","\nTap Catalog to order your favourite 🎁")};
  }

  /* product / category / occasion search */
  const CAT_WORDS = [
    ["Flower",["flower","ful","phul","ফুল","bouquet","বুকেট","rose","গোলাপ","golap"]],
    ["Chocolate",["chocolate","choco","চকলেট","coklet"]],
    ["Birthday",["birthday","jonmodin","জন্মদিন","cake","কেক"]],
    ["Watch",["watch","ghori","ঘড়ি","gori"]],
    ["Gift Combo",["combo","কম্বো","gift box","surprise","সারপ্রাইজ"]],
    ["T-Shirt",["t-shirt","tshirt","t shirt","টি-শার্ট","টিশার্ট"]],
    ["Hoodie",["hoodie","hudi","হুডি"]],
    ["Punjabi",["punjabi","panjabi","পাঞ্জাবি"]],
    ["Shirt",["shirt","শার্ট","sart"]]
  ];
  let catHit = null;
  for(const [cat,words] of CAT_WORDS){ if(words.some(w=>x.includes(w))){ catHit = cat; break; } }
  const occHit = has("anniversary","বিবাহবার্ষিকী") ? "Anniversary" : has("eid","ঈদ") ? "Eid" : has("sorry","সরি") ? "Sorry" : has("love","valobasha","ভালোবাসা") ? "Love" : null;
  const tokens = x.split(/[^a-z0-9\u0980-\u09FF]+/).filter(w=>w.length>2 && !["dam","koto","ache","chai","the","for","and","price","gift","please","ektu","dekhte","janaben","bolun","ki","ke","price"].includes(w));
  let matches = [];
  if(catHit) matches = visible.filter(p=>p.cat===catHit);
  if(occHit){ const om = visible.filter(p=>(p.occasion||[]).includes(occHit)); if(om.length) matches = om; }
  if(!matches.length && tokens.length){
    matches = visible.filter(p=>{
      const hay = ((p.name||"")+" "+(p.nameBn||"")+" "+(p.nameEn||"")+" "+(p.cat||"")).toLowerCase();
      return tokens.some(w=>hay.includes(w));
    });
  }
  if(matches.length){
    matches = matches.slice().sort((a,b)=>(b.best?1:0)-(a.best?1:0) || a.price-b.price).slice(0,4);
    return {text:L("এই গিফটগুলো আছে:\n","Ei gift-gulo ache:\n","These gifts are available:\n")+matches.map(prodLine).join("\n")+
      L("\nকোনটা পছন্দ? Catalog-এ গিয়ে ছবিতে চাপ দিলে বিবরণ দেখে অর্ডার করতে পারবেন 🎁","\nKonta pochondo? Catalog-e giye chobi-te chap dile biboron dekhe order korte parben 🎁","\nWhich one do you like? Tap it in the Catalog to see details and order 🎁")};
  }
  if(has("dam","price","দাম","koto","কত")){
    const cheap = visible.slice().sort((a,b)=>a.price-b.price)[0];
    const pop = visible.filter(p=>p.best).slice(0,3);
    return {text:L("কোন গিফটের দাম জানতে চান? ফুল, চকলেট, ঘড়ি, কম্বো — নামটা বললেই দাম বলছি। জনপ্রিয় কয়েকটা:\n","Kon gift-er dam jante chan? Flower, chocolate, watch, combo — naam-ta bollei dam bolchi. Popular koyekta:\n","Which gift's price? Say flower, chocolate, watch or combo and I will tell you. A few popular ones:\n")+
      (pop.length?pop:[cheap]).filter(Boolean).map(prodLine).join("\n")};
  }
  if(has("custom","special request","alada","আলাদা","design","nijer moto","নিজের মতো","photo diye","ছবি দিয়ে"))
    return {needsHuman:true, text:L("অবশ্যই, কাস্টম গিফটের ব্যাপারে মডারেটর ভালো বলতে পারবেন — আমি জানিয়ে দিচ্ছি। কী রকম গিফট চান, বাজেট কত — এখানে লিখুন। "+waNote,
      "Obosshoi, custom gift-er bepare moderator valo bolte parben — ami janiye dicchi. Ki rokom gift chan, budget koto — ekhane likhun. "+waNote,
      "Of course — our moderator can help best with a custom gift, I have flagged this. Please write what kind of gift you want and your budget. "+waNote)};

  /* fallback */
  return {text:L("বুঝতে পেরেছি 😊 আমি গিফটের দাম, ডেলিভারি, পেমেন্ট আর অর্ডারের ব্যাপারে সাথে সাথে সাহায্য করতে পারি। যেমন লিখুন: \"ফুলের বুকেট দাম কত?\" বা \"ডেলিভারি চার্জ?\"। অন্য কিছু হলে বিস্তারিত লিখুন, মডারেটরও দেখবেন।",
    "Bujhte perechi 😊 Ami gift-er dam, delivery, payment ar order-er bepare shathe shathe help korte pari. Jemon likhun: \"flower bouquet dam koto?\" ba \"delivery charge?\". Onno kichu hole details likhun, moderator-o dekhben.",
    "Got it 😊 I can help instantly with gift prices, delivery, payment and ordering. Try: \"flower bouquet price?\" or \"delivery charge?\". For anything else, write the details and our moderator will also see it.")};
}
function quickChipsHTML(){
  const chips = LANG==="bn"
    ? ["দাম কত?","ডেলিভারি চার্জ?","পেমেন্ট কীভাবে?","অর্ডার কীভাবে করবো?","অফার আছে?"]
    : ["Dam koto?","Delivery charge koto?","Payment kivabe?","Order kivabe korbo?","Offer ache?"];
  return `<div class="quick-chips">${chips.map(c=>`<button type="button" class="f-chip" onclick="quickChat('${c}')">${c}</button>`).join("")}</div>`;
}
function chatMsgHTML(m){
  const who = m.from==="me" ? t("you") : (m.from==="bot" ? t("assistant") : t("moderator"));
  const bubble = `<div class="msg ${m.from==="me"?"me":""} ${m.from==="bot"?"bot":""}">
    ${m.text?esc(m.text).replace(/\n/g,"<br>"):""}
    ${m.img?`<img src="${m.img}" alt="Chat photo">`:""}
    ${m.voice?`<audio controls src="${m.voice}"></audio>`:""}
    <div class="muted" style="font-size:11px;margin-top:4px">${who} • ${new Date(m.at||Date.now()).toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"})}</div></div>`;
  return m.from==="bot" ? `<div class="msg-row"><span class="robot-avatar" title="ROYAL Assistant"><img src="assistant-logo.jpg" alt="ROYAL Assistant"></span>${bubble}</div>` : bubble;
}
function vChat(){
  loadMyChat();
  const pinned = myOrdersList()[0];
  return `${pageHead(t("helpChat"),"profile",'<a class="round-btn" href="tel:+966593481426">📞</a>')}<div class="muted assistant-head" style="margin:-8px 0 10px"><span class="robot-avatar sm"><img src="assistant-logo.jpg" alt="ROYAL Assistant"></span> ● ${t("assistantOnline")}</div>
  ${pinned?`<div class="panel pinned-order"><span class="status">📌 Pinned Order</span> <strong style="color:var(--navy)">${pinned.id}</strong> <span class="status amber" style="float:right">${esc(pinned.status)}</span>
  <div class="muted">💐 ${esc(pinned.product)} • ${esc(pinned.city)}<br>🚚 Delivery: ${esc(pinned.date)} ${esc(pinned.time)} • Baki ${money(pinned.total-pinned.paid)}</div></div>`:""}
  <div class="panel"><div class="chat-box" id="chatBox">
  ${S.chat.map(chatMsgHTML).join("")}
  </div>
  ${quickChipsHTML()}
  <form class="chat-input" onsubmit="sendChat(event)">
    <label class="round" style="display:flex;align-items:center;justify-content:center;cursor:pointer" title="Photo pathan">📷
      <input type="file" accept="image/*" hidden onchange="sendChatPhoto(this)"></label>
    <input type="text" id="chatText" placeholder="${t("chatPh")}" autocomplete="off">
    <button type="button" class="round" id="voiceBtn" onclick="toggleVoice()" title="Voice message">🎤</button>
    <button class="round" style="background:var(--pink);color:#fff" title="Pathan">➤</button>
  </form>
  <a class="btn btn-wa btn-block big-btn" target="_blank" rel="noopener" href="${waLink("Assalamu alaikum, amar order niye help lagbe")}">${WA_ICON} WhatsApp-e Kotha Bolun</a></div>`;
}
function pushAssistantReply(userText){
  const reply = assistantReply(userText);
  setTimeout(()=>{
    const msg = {from:"bot", text:reply.text, at:Date.now(), needsHuman:!!reply.needsHuman};
    S.chat.push(msg); save();
    sbInsertChat(reply.text, {role:"bot", needsHuman:!!reply.needsHuman}).then(row=>{ if(row && row.id){ msg.sbId=row.id; save(); } });
    if(view.name==="chat") render();
  }, 700);
}
function sendChatText(text){
  text = String(text||"").trim(); if(!text) return;
  if(isStaffRole()){
    const msg = {from:"mod", text:text, at:Date.now()};
    S.chat.push(msg); save(); render();
    sbInsertChat(text).then(row=>{ if(row && row.id){ msg.sbId=row.id; save(); } });
    return;
  }
  const msg = {from:"me", text:text, at:Date.now()};
  S.chat.push(msg); save(); render();
  sbInsertChat(text).then(row=>{ if(row && row.id){ msg.sbId=row.id; save(); } });
  pushAssistantReply(text);
}
function sendChat(e){
  e.preventDefault();
  const inp=document.getElementById("chatText"), text=inp.value.trim(); if(!text)return;
  sendChatText(text);
}
function quickChat(text){ sendChatText(text); }
function sendChatPhoto(input){
  const file=input.files&&input.files[0]; if(!file)return;
  const r=new FileReader(); r.onload=()=>{
    S.chat.push({from:"me",img:r.result,at:Date.now()}); save(); render();
    sbInsertChat("[Photo pathano hoyeche]", {needsHuman:true});
    if(!isStaffRole()) setTimeout(()=>{
      const msg={from:"bot",text:LANG==="bn"?"ছবিটা পেয়েছি 📷 মডারেটর দেখে reply দেবেন। সাথে কিছু লিখতে চাইলে লিখুন।":"Photo-ta peyechi 📷 Moderator dekhe reply diben. Shathe kichu likhte chaile likhun.",at:Date.now(),needsHuman:true};
      S.chat.push(msg); save(); sbInsertChat(msg.text,{role:"bot",needsHuman:true});
      if(view.name==="chat") render();
    },700);
  };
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
      sbInsertChat("[Voice message pathano hoyeche]", {needsHuman:true});
      toast("Voice message pathano hoyeche");
      if(!isStaffRole()) setTimeout(()=>{
        const msg={from:"bot",text:LANG==="bn"?"ভয়েস মেসেজটা পেয়েছি 🎤 মডারেটর শুনে reply দেবেন।":"Voice message-ta peyechi 🎤 Moderator shune reply diben.",at:Date.now(),needsHuman:true};
        S.chat.push(msg); save(); sbInsertChat(msg.text,{role:"bot",needsHuman:true});
        if(view.name==="chat") render();
      },700);
    };
    recorder.start(); if(btn)btn.textContent="⏹️"; toast("Recording hocche... thamate abar tap korun");
  }catch(e){ toast("Microphone permission pawa jay nai"); }
}

/* ---------- Admin chat inbox (Admin/Moderator/Staff) ---------- */
async function loadAdminChat(force){
  if(!isStaffRole() || !supabaseReady() || !sbToken() || adminChatState.loading) return;
  const key = String((S.user&&S.user.email)||S.role);
  if(!force && adminChatState.loadedFor===key && adminChatState.rows) return;
  adminChatState.loading = true;
  try{
    const rows = await sbFetch("/rest/v1/chat_messages?select=*&order=created_at.desc&limit=300", {method:"GET"});
    adminChatState.rows = (rows||[]).slice().reverse();
    adminChatState.error = ""; adminChatState.loadedFor = key;
  }catch(err){
    adminChatState.rows = null; adminChatState.error = err.message; adminChatState.loadedFor = key;
  }finally{
    adminChatState.loading = false;
    if(view.name==="admin" && adminTab==="chat") render();
  }
}
function chatThreads(){
  const map = {};
  (adminChatState.rows||[]).forEach(r=>{
    const key = r.thread_id || r.customer_email || r.customer_phone || r.customer_name || "unknown";
    if(!map[key]) map[key] = {key:key, name:r.customer_name||"", email:r.customer_email||"", phone:r.customer_phone||"", msgs:[], needsHuman:false, lastAt:0};
    const th = map[key];
    if(r.customer_name) th.name = r.customer_name;
    if(r.customer_email) th.email = r.customer_email;
    if(r.customer_phone) th.phone = r.customer_phone;
    th.msgs.push(r);
    th.lastAt = Math.max(th.lastAt, r.created_at ? new Date(r.created_at).getTime() : 0);
    if(r.needs_human) th.needsHuman = true;
    if(["admin","moderator","staff","support"].includes(r.sender_role) && r.sender_name!=="ROYAL Assistant") th.needsHuman = false;
  });
  return Object.values(map).sort((a,b)=>b.lastAt-a.lastAt);
}
function adminChat(){
  if(!isStaffRole()) return `<div class="empty">🔒 ${t("usersPrivacy")}</div>`;
  const threads = chatThreads();
  const sel = threads.find(th=>th.key===adminChatThread) || threads[0];
  let body = "";
  if(adminChatState.loading && !adminChatState.rows) body = `<div class="notice">${t("loadingChat")}</div>`;
  else if(!adminChatState.rows) body = `<div class="notice">⚠️ ${t("chatSqlNote")}${adminChatState.error?"<br><small>"+esc(adminChatState.error)+"</small>":""}</div>
    <div class="panel"><div class="chat-box">${S.chat.map(chatMsgHTML).join("")}</div></div>`;
  else if(!threads.length) body = `<div class="empty">${t("noThreads")}</div>`;
  else body = threads.map(th=>`<div class="panel thread-row ${sel&&th.key===sel.key?"sel":""}" onclick="adminChatThread='${esc(th.key)}';render()">
      <div><strong style="color:var(--navy)">${esc(th.name||th.email||th.phone||"Customer")}</strong>
      ${th.needsHuman?`<span class="status amber">🙋 ${t("needsHuman")}</span>`:""}
      <div class="muted">${th.email?esc(th.email)+" ":""}${th.phone?esc(th.phone):""}<br>${t("lastMessage")}: ${esc(String((th.msgs[th.msgs.length-1]||{}).text||"").slice(0,90))}</div></div>
      <span class="status blue">💬 ${th.msgs.length}</span></div>`).join("") +
    (sel?`<div class="panel"><h3>${esc(sel.name||sel.email||sel.phone||"Customer")}</h3>
      <div class="chat-box">${sel.msgs.map(r=>chatMsgHTML({from:r.sender_role==="customer"?"me":(r.sender_role==="bot"||r.sender_name==="ROYAL Assistant"?"bot":"mod"),text:r.text,at:r.created_at?new Date(r.created_at).getTime():Date.now()})).join("")}</div>
      <form class="chat-input" onsubmit="sendAdminChatReply(event,'${esc(sel.key)}')">
        <input type="text" id="adminChatText" placeholder="${t("replyPh")}" autocomplete="off">
        <button class="btn btn-pink">${t("sendReply")}</button>
      </form>
      ${sel.phone?`<a class="btn btn-wa btn-block" target="_blank" rel="noopener" href="https://wa.me/${digitsOnly(sel.phone)}">${WA_ICON} WhatsApp</a>`:""}
    </div>`:`<div class="empty">${t("selectThread")}</div>`);
  return `<div class="row-wrap" style="justify-content:space-between;align-items:center"><h3>💬 ${t("adminInbox")}</h3>
    <button type="button" class="btn btn-ghost btn-sm" onclick="loadAdminChat(true)">🔄 ${t("refreshChat")}</button></div>${body}`;
}
async function sendAdminChatReply(e, threadKey){
  e.preventDefault();
  if(!isStaffRole()){ toast("Shudhu Admin/Moderator/Staff reply dite parbe"); return; }
  const inp = document.getElementById("adminChatText");
  const text = inp ? inp.value.trim() : ""; if(!text) return;
  const th = chatThreads().find(x=>x.key===threadKey) || {};
  const row = await sbInsertChat(text, {role:String(S.role).toLowerCase(), threadId:threadKey,
    customerEmail:th.email||"", customerPhone:th.phone||"", customerName:th.name||""});
  if(row){
    toast("✅ Reply pathano hoyeche");
    adminChatState.loadedFor = ""; loadAdminChat(true);
  }else toast("⚠️ Reply backend-e jay nai — SQL run + login check korun, WhatsApp-e reply din");
}

/* ---------- Router ---------- */
function render(){
  applyChrome();
  document.body.classList.toggle("auth-mode", view.name==="profile" && !S.user);
  document.getElementById("roleChip").textContent = S.user ? S.role : t("logIn");
  document.querySelectorAll("#bottomNav [data-nav]").forEach(b=>b.classList.toggle("active",b.dataset.nav===view.name || (view.name==="orderdetail"&&b.dataset.nav==="myorders") || (view.name==="admin"&&adminTab==="offers"&&b.dataset.nav==="myorders")));
  const midNav=document.querySelector('#bottomNav [data-nav="myorders"]');
  if(midNav){ const lbl=midNav.querySelector(".nav-label"); if(lbl){ lbl.removeAttribute("data-i18n"); lbl.textContent=isStaffRole()?t("offer"):t("navOrder"); }
    midNav.setAttribute("aria-label", isStaffRole()?t("offers"):t("navOrder"));
    const ico=midNav.querySelector("span");
    if(ico){ if(!midNav.dataset.orderIcon) midNav.dataset.orderIcon=ico.innerHTML;
      ico.innerHTML=isStaffRole()?'<svg class="nav-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12.6 3.6 21 12l-9 9-8.4-8.4V4.2a.6.6 0 0 1 .6-.6h8.4z"/><circle cx="8" cy="8" r="1.6"/></svg>':midNav.dataset.orderIcon; } }
  const v=view.name;
  app.innerHTML =
    v==="home"?vHome(): v==="catalog"?vCatalog(): v==="offers"?vOffers():
    v==="product"?vProduct(view.param): v==="order"?vOrder(): v==="payment"?vPayment(view.param):
    v==="profile"?vProfile(): v==="myorders"?vMyOrders(): v==="orderdetail"?vOrderDetail(view.param): v==="admin"?vAdmin():
    v==="chat"?vChat(): v==="cart"?vCart(): vHome();
  renderFilterSheet();
  updateCartBadge();
}
render();
loadBackendCatalog(false); /* Supabase connect thakle product/offer backend theke ashbe, na thakle local */
recordVisit(); /* dine ekbar visitor count, best-effort */
