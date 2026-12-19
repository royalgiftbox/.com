"use strict";
/* ROYAL GIFT BOX SA — public app. Data localStorage-e save hoy. */
const WA = "966593481426";
const KEY = "rgb_public_app_v1";
const CATS = ["Flower","Chocolate","Birthday","Watch","Gift Combo","Shirt"];
const CAT_ICON = {Flower:"💐",Chocolate:"🍫",Birthday:"🎂",Watch:"⌚","Gift Combo":"🎁",Shirt:"👕"};
const CAT_BG = {Flower:"#ffe4ef",Chocolate:"#f3e2d3",Birthday:"#ffe9d6",Watch:"#e3e9f7","Gift Combo":"#ffe0ee",Shirt:"#e0eefb"};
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
      {id:"o2",title:"Free Delivery",sub:"Riyadh-e ৳2,000+ Order-e",code:"FREEDEL",pct:0,expiry:"Limited time"},
      {id:"o3",title:"Birthday Special",sub:"Cake + Flower Combo-te 15% OFF",code:"BIRTHDAY15",pct:15,expiry:"Limited time"},
      {id:"o5",title:"Eid Offer",sub:"Priyo Manusher Jonno Special Gift",code:"EID10",pct:10,expiry:"Eid porjonto"},
      {id:"o4",title:"Probashi Offer",sub:"Bangladesh Theke Saudi-te Gift Pathale Extra Discount",code:"PROBASHI10",pct:10,expiry:"Limited time"}
    ],
    orders: [
      {id:"RGB-1001",demo:true,product:"Rose Flower Bouquet",qty:1,total:1750,paid:875,payStatus:"Advance Paid",status:"Packing",sender:"Probashi Customer",senderPhone:"+8801XXXXXXXXX",receiver:"Fatema Akter",receiverPhone:"+9665XXXXXXXX",city:"Riyadh",address:"Al Olaya, Riyadh",date:t,time:"4:00 - 6:00 PM",card:"Happy Birthday!",method:"Islami Bank Transfer",rider:"",photo:""},
      {id:"RGB-1002",demo:true,product:"Chocolate Box Premium",qty:1,total:1550,paid:775,payStatus:"Advance Paid",status:"On Delivery",sender:"Probashi Customer",senderPhone:"+8801XXXXXXXXX",receiver:"Md. Kamrul Hasan",receiverPhone:"+9665XXXXXXXX",city:"Riyadh",address:"Al Malaz, Riyadh",date:t,time:"5:00 - 7:00 PM",card:"",method:"bKash",rider:"Rider Assign Hoyeche",photo:""},
      {id:"RGB-1003",demo:true,product:"Birthday Surprise Combo",qty:1,total:2800,paid:1400,payStatus:"Advance Paid",status:"Delivered",sender:"Probashi Customer",senderPhone:"+8801XXXXXXXXX",receiver:"Shamima Begum",receiverPhone:"+9665XXXXXXXX",city:"Jeddah",address:"Jeddah",date:t,time:"2:00 - 4:00 PM",card:"",method:"Islami Bank Transfer",rider:"Rider Assign Hoyeche",photo:""}
    ],
    moderators: [],
    settings: {
      deliverySAR:{Riyadh:15,Jeddah:25,Dammam:25,Khobar:25,Makkah:25,Madinah:25,Onno:35},
      sarRate:24.5,
      islami:{name:"ROYAL GIFT BOX SA",number:"",branch:""},
      bkash:"", nagad:"", saudiBank:""
    },
    user:null, savedReceiver:null, role:"Customer",
    favs:[],
    chat:[{from:"mod",text:"Assalamu alaikum! Ami ROYAL GIFT BOX SA theke bolchi. Kivabe help korte pari? 😊",at:Date.now()}]
  };
}
let S;
try{ S = JSON.parse(localStorage.getItem(KEY)) || seedState(); }catch(e){ S = seedState(); }
if(!Array.isArray(S.favs)) S.favs=[];
if(Array.isArray(S.offers) && !S.offers.some(o=>o.code==="EID10")) S.offers.splice(3,0,{id:"o5",title:"Eid Offer",sub:"Priyo Manusher Jonno Special Gift",code:"EID10",pct:10,expiry:"Eid porjonto"});
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){ toast("Storage full — boro photo komiye try korun"); } }
save();

let view = {name:"home"}, catalogCat = "All", catalogQ = "", catalogSort = "popular", adminTab = "dashboard";
let pendingOrder = null, payMode = "advance", demoOTP = "", loginPhone = "", recorder = null, recChunks = [], deliveryFilter = "Sob", payMethodSel = "Islami Bank Transfer";
const app = document.getElementById("app");

/* ---------- Bangla / English language ---------- */
let LANG = "bn";
try{ LANG = localStorage.getItem("rgb_lang") || "bn"; }catch(e){}
if(!["bn","en","ar","hi"].includes(LANG)) LANG="bn";
const T = {
bn:{home:"হোম",catalog:"ক্যাটালগ",offer:"অফার",profile:"প্রোফাইল",search:"গিফট খুঁজুন...",filter:"ফিল্টার",
heroKicker:"— রিয়াদে বাংলাদেশিদের জন্য —",hero1:"সৌদিতে",hero2:"সারপ্রাইজ গিফট",hero3:"পাঠান",
heroSub:"রিয়াদ থেকে প্রিয় মানুষের কাছে,<br>একই দিনে ডেলিভারি",orderNow:"অর্ডার করুন",fast:"দ্রুত ডেলিভারি",cod:"ক্যাশ অন ডেলিভারি",waOrder:"WhatsApp অর্ডার",
popular:"জনপ্রিয় গিফট",seeAll:"সব দেখুন",offerCard:"অফার কার্ড",allOffers:"সব অফার",coupon:"কুপন কোড",copy:"কপি",valid:"মেয়াদ",
orderToday:"আজই অর্ডার করুন",offerOrder:"অফার নিতে অর্ডার করুন",limited:"— সীমিত সময় —",
catFlower:"ফুল",catChocolate:"চকলেট",catBirthday:"জন্মদিন",catWatch:"ঘড়ি",catGiftCombo:"গিফট কম্বো",catShirt:"শার্ট",catAll:"সব",
productCatalog:"প্রোডাক্ট ক্যাটালগ",sortPopular:"জনপ্রিয়",sortLow:"দাম কম → বেশি",sortHigh:"দাম বেশি → কম",noProduct:"কোনো প্রোডাক্ট পাওয়া যায়নি",
productDetails:"প্রোডাক্টের বিবরণ",bestSeller:"বেস্ট সেলার",inStock:"স্টকে আছে",outStock:"স্টক শেষ",premium:"প্রিমিয়াম",desc:"প্রোডাক্টের বিবরণ",
includes:"কী কী থাকবে",occasion:"উপলক্ষ",deliveryInfo:"ডেলিভারি তথ্য",deliveryCity:"ডেলিভারি শহর",deliveryTime:"ডেলিভারি সময়",sameDay:"একই দিনে (রাত ৮টার আগে অর্ডার)",deliveryCharge:"ডেলিভারি চার্জ",
qty:"পরিমাণ",onlyLeft:"মাত্র",left:"টি বাকি",addons:"অ্যাড-অন অপশন",orderForm:"অর্ডার ফর্ম",subtotal:"সাবটোটাল",delNote:"ডেলিভারি চার্জ শহর অনুযায়ী পেমেন্ট পেজে যোগ হবে।",
senderInfo:"প্রেরকের তথ্য",senderName:"প্রেরকের নাম",senderPhone:"প্রেরকের ফোন / WhatsApp",receiverInfo:"প্রাপকের তথ্য",receiverName:"প্রাপকের নাম",receiverPhone:"প্রাপকের ফোন / WhatsApp",
city:"ডেলিভারি শহর",address:"ঠিকানা (বাসা / বিল্ডিং / রাস্তা / এলাকা)",date:"ডেলিভারির তারিখ",time:"ডেলিভারির সময়",cardMsg:"কার্ড মেসেজ",cardPh:"প্রিয় মানুষের জন্য মেসেজ লিখুন...",
couponLabel:"কুপন কোড (থাকলে)",saveAddr:"প্রাপকের ঠিকানা সেভ করে রাখুন",confirmPay:"অর্ডার কনফার্ম করে পেমেন্টে যান",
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
trustFast:"দ্রুত ডেলিভারি",trustFastSub:"রিয়াদে একই দিনে",trustCod:"ক্যাশ অন ডেলিভারি",trustCodSub:"নিরাপদ পেমেন্ট",trustWa:"WhatsApp অর্ডার",trustWaSub:"সহজ অর্ডার",
selectProduct:"আগে প্রোডাক্ট সিলেক্ট করুন",viewCatalog:"ক্যাটালগ দেখুন",copied:"কপি হয়েছে",langName:"বাংলা"},
en:{home:"Home",catalog:"Catalog",offer:"Offer",profile:"Profile",search:"Search gifts...",filter:"Filter",
heroKicker:"— FOR BANGLADESHI IN RIYADH —",hero1:"Saudi-te",hero2:"Surprise Gift",hero3:"Pathan",
heroSub:"From Riyadh to your loved one,<br>same day delivery",orderNow:"Order Now",fast:"Fast Delivery",cod:"Cash on Delivery",waOrder:"WhatsApp Order",
popular:"Popular Gift",seeAll:"See All",offerCard:"Offer Card",allOffers:"All Offers",coupon:"Coupon Code",copy:"Copy",valid:"Valid",
orderToday:"Order Today",offerOrder:"Order to Get Offer",limited:"— LIMITED TIME —",
catFlower:"Flower",catChocolate:"Chocolate",catBirthday:"Birthday",catWatch:"Watch",catGiftCombo:"Gift Combo",catShirt:"Shirt",catAll:"All",
productCatalog:"Product Catalog",sortPopular:"Popular",sortLow:"Price Low → High",sortHigh:"Price High → Low",noProduct:"No product found",
productDetails:"Product Details",bestSeller:"BEST SELLER",inStock:"In Stock",outStock:"Out of Stock",premium:"Premium",desc:"Description",
includes:"What's Included",occasion:"Occasion",deliveryInfo:"Delivery Info",deliveryCity:"Delivery City",deliveryTime:"Delivery Time",sameDay:"Same Day (Order by 8 PM)",deliveryCharge:"Delivery Charge",
qty:"Quantity",onlyLeft:"Only",left:"left",addons:"Add-On Options",orderForm:"Order Form",subtotal:"Subtotal",delNote:"Delivery charge will be added on the payment page by city.",
senderInfo:"Sender Information",senderName:"Sender Name",senderPhone:"Sender Phone / WhatsApp",receiverInfo:"Receiver Information",receiverName:"Receiver Name",receiverPhone:"Receiver Phone / WhatsApp",
city:"Delivery City",address:"Address (House / Building / Street / Area)",date:"Delivery Date",time:"Delivery Time",cardMsg:"Card Message",cardPh:"Write a message for your loved one...",
couponLabel:"Coupon Code (if any)",saveAddr:"Save receiver address",confirmPay:"Confirm Order & Go to Payment",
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
trustFast:"Fast Delivery",trustFastSub:"Same day in Riyadh",trustCod:"Cash on Delivery",trustCodSub:"Safe payment",trustWa:"WhatsApp Order",trustWaSub:"Easy ordering",
selectProduct:"Please select a product first",viewCatalog:"View Catalog",copied:"Copied",langName:"English"},
ar:{home:"الرئيسية",catalog:"الكتالوج",offer:"العروض",profile:"حسابي",search:"ابحث عن هدية...",filter:"تصفية",
heroKicker:"— للبنغلاديشيين في الرياض —",hero1:"أرسل إلى السعودية",hero2:"هدية مفاجأة",hero3:"الآن",
heroSub:"من الرياض إلى أحبائك،<br>توصيل في نفس اليوم",orderNow:"اطلب الآن",fast:"توصيل سريع",cod:"الدفع عند الاستلام",waOrder:"طلب واتساب",
popular:"الهدايا الشائعة",seeAll:"عرض الكل",offerCard:"بطاقة العروض",allOffers:"كل العروض",coupon:"كود الخصم",copy:"نسخ",valid:"صالح حتى",
orderToday:"اطلب اليوم",offerOrder:"اطلب للحصول على العرض",limited:"— لفترة محدودة —",
catFlower:"زهور",catChocolate:"شوكولاتة",catBirthday:"عيد ميلاد",catWatch:"ساعات",catGiftCombo:"كومبو هدايا",catShirt:"قمصان",catAll:"الكل",
productCatalog:"كتالوج المنتجات",sortPopular:"الأكثر شعبية",sortLow:"السعر: من الأقل",sortHigh:"السعر: من الأعلى",noProduct:"لا توجد منتجات",
productDetails:"تفاصيل المنتج",bestSeller:"الأكثر مبيعًا",inStock:"متوفر",outStock:"نفد المخزون",premium:"بريميوم",desc:"وصف المنتج",
includes:"ماذا يشمل",occasion:"المناسبة",deliveryInfo:"معلومات التوصيل",deliveryCity:"مدينة التوصيل",deliveryTime:"وقت التوصيل",sameDay:"نفس اليوم (اطلب قبل 8 مساءً)",deliveryCharge:"رسوم التوصيل",
qty:"الكمية",onlyLeft:"تبقى",left:"فقط",addons:"إضافات اختيارية",orderForm:"نموذج الطلب",subtotal:"المجموع الفرعي",delNote:"ستضاف رسوم التوصيل حسب المدينة في صفحة الدفع.",
senderInfo:"معلومات المرسل",senderName:"اسم المرسل",senderPhone:"هاتف / واتساب المرسل",receiverInfo:"معلومات المستلم",receiverName:"اسم المستلم",receiverPhone:"هاتف / واتساب المستلم",
city:"مدينة التوصيل",address:"العنوان (منزل / مبنى / شارع / حي)",date:"تاريخ التوصيل",time:"وقت التوصيل",cardMsg:"رسالة البطاقة",cardPh:"اكتب رسالة لأحبائك...",
couponLabel:"كود الخصم (إن وجد)",saveAddr:"حفظ عنوان المستلم",confirmPay:"تأكيد الطلب والذهاب للدفع",
payment:"الدفع",orderSummary:"ملخص الطلب",item:"منتج",productPrice:"سعر المنتج",total:"الإجمالي",advancePaid:"المدفوع مقدمًا",baki:"المتبقي",
advanceAmt:"مبلغ الدفعة المقدمة",halfAdvance:"50% مقدمًا",fullPay:"الدفع الكامل",payMethod:"طريقة الدفع",selected:"محدد",
uploadShot:"أرسل لقطة الدفع / رقم العملية",upload:"رفع",trx:"رقم العملية",trxPh:"اكتب رقم العملية",confirmPayment:"تأكيد الدفع",
bakiConfirm:"تأكيد دفع المتبقي",verifyNote:"سيتم تأكيد الطلب بعد التحقق من الدفع",verifyBaki:"ستحصل على إيصال <b>الدفع الكامل</b> بعد التحقق",
waSend:"إرسال الطلب + الدفع عبر واتساب",fullPaid:"مدفوع بالكامل",fullPaidNote:"اكتمل الدفع. شكرًا لك!",waSendOrder:"إرسال الطلب عبر واتساب",
deliveredTitle:"تم التوصيل",photoProof:"صورة إثبات التوصيل",bakiNote:"يرجى <b>دفع المبلغ المتبقي</b> الآن",receiver:"المستلم",
bankPay:"دفع بنكي",bdPay:"الدفع من بنغلاديش",sarPay:"الدفع بالريال",codSub:"ادفع عند التوصيل",payShotNote:"ادفع وأرسل اللقطة / رقم العملية",
account:"حساب العميل",accountType:"نوع الحساب",loginSignup:"تسجيل الدخول / إنشاء حساب",phoneLogin:"سجل برقم الهاتف",yourName:"اسمك",namePh:"اكتب اسمك",
mobile:"رقم الجوال / واتساب",otpVerify:"دخول / تحقق OTP",or:"أو",google:"المتابعة مع Google",myOrders:"طلباتي",help:"مساعدة",helpChat:"محادثة المساعدة",
savedAddr:"عنوان المستلم المحفوظ",logout:"تسجيل الخروج",greeting:"السلام عليكم",roleNote:"استخدم التطبيق كعميل أو مدير أو مشرف.",
noOrder:"لا توجد طلبات بعد",loginNote:"سجل الدخول لرؤية لوحة طلباتك.",tracking:"تتبع التوصيل",paid:"مدفوع",bakiShort:"المتبقي",payNow:"ادفع الآن",bakiPayNow:"ادفع المتبقي",
dashboard:"لوحة التحكم",orders:"الطلبات",delivery:"التوصيل",products:"المنتجات",offers:"العروض",moderator:"المشرفون",settings:"الإعدادات",chat:"المحادثة",
todayDelivery:"توصيل اليوم",pending:"قيد الانتظار",delivered:"تم التوصيل",deliverySystem:"نظام التوصيل",deliveryMgmt:"إدارة التوصيل",
stConfirmed:"تم التأكيد",stPacking:"التغليف",stRider:"استلم المندوب",stOnDelivery:"في الطريق",stDelivered:"تم التوصيل",
psUnpaid:"غير مدفوع",psAdvance:"مدفوع مقدمًا",psFull:"مدفوع بالكامل",
trustFast:"توصيل سريع",trustFastSub:"نفس اليوم في الرياض",trustCod:"الدفع عند الاستلام",trustCodSub:"دفع آمن",trustWa:"طلب واتساب",trustWaSub:"طلب سهل",
selectProduct:"اختر منتجًا أولًا",viewCatalog:"عرض الكتالوج",copied:"تم النسخ",langName:"العربية"},
hi:{home:"होम",catalog:"कैटलॉग",offer:"ऑफ़र",profile:"प्रोफ़ाइल",search:"गिफ़्ट खोजें...",filter:"फ़िल्टर",
heroKicker:"— रियाद में बांग्लादेशियों के लिए —",hero1:"सऊदी में",hero2:"सरप्राइज़ गिफ़्ट",hero3:"भेजें",
heroSub:"रियाद से आपके प्रियजन तक,<br>उसी दिन डिलीवरी",orderNow:"ऑर्डर करें",fast:"तेज़ डिलीवरी",cod:"कैश ऑन डिलीवरी",waOrder:"WhatsApp ऑर्डर",
popular:"लोकप्रिय गिफ़्ट",seeAll:"सभी देखें",offerCard:"ऑफ़र कार्ड",allOffers:"सभी ऑफ़र",coupon:"कूपन कोड",copy:"कॉपी",valid:"वैध",
orderToday:"आज ही ऑर्डर करें",offerOrder:"ऑफ़र के लिए ऑर्डर करें",limited:"— सीमित समय —",
catFlower:"फूल",catChocolate:"चॉकलेट",catBirthday:"जन्मदिन",catWatch:"घड़ी",catGiftCombo:"गिफ़्ट कॉम्बो",catShirt:"शर्ट",catAll:"सभी",
productCatalog:"प्रोडक्ट कैटलॉग",sortPopular:"लोकप्रिय",sortLow:"कीमत कम → ज़्यादा",sortHigh:"कीमत ज़्यादा → कम",noProduct:"कोई प्रोडक्ट नहीं मिला",
productDetails:"प्रोडक्ट विवरण",bestSeller:"बेस्ट सेलर",inStock:"स्टॉक में है",outStock:"स्टॉक खत्म",premium:"प्रीमियम",desc:"प्रोडक्ट विवरण",
includes:"क्या-क्या मिलेगा",occasion:"अवसर",deliveryInfo:"डिलीवरी जानकारी",deliveryCity:"डिलीवरी शहर",deliveryTime:"डिलीवरी समय",sameDay:"उसी दिन (रात 8 बजे से पहले ऑर्डर)",deliveryCharge:"डिलीवरी चार्ज",
qty:"मात्रा",onlyLeft:"सिर्फ़",left:"बचे हैं",addons:"ऐड-ऑन विकल्प",orderForm:"ऑर्डर फ़ॉर्म",subtotal:"उप-योग",delNote:"डिलीवरी चार्ज शहर के अनुसार पेमेंट पेज पर जुड़ेगा।",
senderInfo:"भेजने वाले की जानकारी",senderName:"भेजने वाले का नाम",senderPhone:"भेजने वाले का फ़ोन / WhatsApp",receiverInfo:"पाने वाले की जानकारी",receiverName:"पाने वाले का नाम",receiverPhone:"पाने वाले का फ़ोन / WhatsApp",
city:"डिलीवरी शहर",address:"पता (घर / बिल्डिंग / सड़क / इलाक़ा)",date:"डिलीवरी तारीख़",time:"डिलीवरी समय",cardMsg:"कार्ड संदेश",cardPh:"प्रियजन के लिए संदेश लिखें...",
couponLabel:"कूपन कोड (यदि हो)",saveAddr:"पाने वाले का पता सेव करें",confirmPay:"ऑर्डर कन्फ़र्म करके पेमेंट पर जाएँ",
payment:"पेमेंट करें",orderSummary:"ऑर्डर सारांश",item:"आइटम",productPrice:"प्रोडक्ट कीमत",total:"कुल",advancePaid:"एडवांस भुगतान",baki:"बाकी है",
advanceAmt:"एडवांस राशि",halfAdvance:"50% एडवांस",fullPay:"पूरा पेमेंट",payMethod:"पेमेंट माध्यम",selected:"चुना गया",
uploadShot:"पेमेंट स्क्रीनशॉट / TrxID दें",upload:"अपलोड",trx:"TrxID / लेनदेन आईडी",trxPh:"TrxID लिखें",confirmPayment:"पेमेंट कन्फ़र्म करें",
bakiConfirm:"बाकी पेमेंट कन्फ़र्म करें",verifyNote:"पेमेंट सत्यापन के बाद ऑर्डर कन्फ़र्म होगा",verifyBaki:"सत्यापन के बाद <b>पूरा भुगतान</b> रसीद मिलेगी",
waSend:"WhatsApp पर ऑर्डर + पेमेंट भेजें",fullPaid:"पूरा भुगतान हो गया",fullPaidNote:"पेमेंट पूरा। धन्यवाद!",waSendOrder:"WhatsApp पर ऑर्डर भेजें",
deliveredTitle:"डिलीवरी हो गई",photoProof:"डिलीवरी फ़ोटो प्रमाण",bakiNote:"बाकी राशि अभी <b>पेमेंट करें</b>",receiver:"पाने वाला",
bankPay:"बैंक पेमेंट",bdPay:"बांग्लादेश से पेमेंट",sarPay:"SAR पेमेंट",codSub:"डिलीवरी के समय पेमेंट",payShotNote:"पेमेंट करके स्क्रीनशॉट / TrxID दें",
account:"ग्राहक खाता",accountType:"खाता प्रकार",loginSignup:"लॉगिन / साइन अप",phoneLogin:"फ़ोन नंबर से लॉगिन करें",yourName:"आपका नाम",namePh:"नाम लिखें",
mobile:"मोबाइल / WhatsApp नंबर",otpVerify:"लॉगिन / OTP सत्यापन",or:"या",google:"Google से जारी रखें",myOrders:"मेरे ऑर्डर",help:"सहायता",helpChat:"हेल्प चैट",
savedAddr:"सेव किया पता",logout:"लॉगआउट",greeting:"अस्सलामु अलैकुम",roleNote:"ग्राहक, एडमिन या मॉडरेटर के रूप में ऐप उपयोग करें।",
noOrder:"अभी कोई ऑर्डर नहीं",loginNote:"अपना ऑर्डर पैनल देखने के लिए लॉगिन करें।",tracking:"डिलीवरी ट्रैकिंग",paid:"भुगतान किया",bakiShort:"बाकी",payNow:"पेमेंट करें",bakiPayNow:"बाकी पेमेंट करें",
dashboard:"डैशबोर्ड",orders:"ऑर्डर",delivery:"डिलीवरी",products:"प्रोडक्ट",offers:"ऑफ़र",moderator:"मॉडरेटर",settings:"सेटिंग्स",chat:"चैट",
todayDelivery:"आज की डिलीवरी",pending:"बाकी है",delivered:"डिलीवर हो गया",deliverySystem:"डिलीवरी सिस्टम",deliveryMgmt:"डिलीवरी प्रबंधन",
stConfirmed:"कन्फ़र्म",stPacking:"पैकिंग",stRider:"राइडर ने लिया",stOnDelivery:"डिलीवरी पर है",stDelivered:"डिलीवर हो गया",
psUnpaid:"भुगतान बाकी",psAdvance:"एडवांस भुगतान",psFull:"पूरा भुगतान",
trustFast:"तेज़ डिलीवरी",trustFastSub:"रियाद में उसी दिन",trustCod:"कैश ऑन डिलीवरी",trustCodSub:"सुरक्षित पेमेंट",trustWa:"WhatsApp ऑर्डर",trustWaSub:"आसान ऑर्डर",
selectProduct:"पहले प्रोडक्ट चुनें",viewCatalog:"कैटलॉग देखें",copied:"कॉपी हो गया",langName:"हिन्दी"}
};
function t(k){ return (T[LANG]&&T[LANG][k]) || T.bn[k] || k; }
function catLabel(c){ return t("cat"+String(c).replace(/\s+/g,"")) || c; }
function statusLabel(s){ return {"Confirmed":t("stConfirmed"),"Packing":t("stPacking"),"Rider Niyeche":t("stRider"),"On Delivery":t("stOnDelivery"),"Delivered":t("stDelivered")}[s]||s; }
function payLabel(s){ return {"Unpaid":t("psUnpaid"),"Advance Paid":t("psAdvance"),"Full Paid":t("psFull")}[s]||s; }
function setLang(l){ LANG=["bn","en","ar","hi"].includes(l)?l:"bn"; try{localStorage.setItem("rgb_lang",LANG);}catch(e){} render(); }
function applyChrome(){
  document.documentElement.lang=LANG;
  document.documentElement.dir=(LANG==="ar")?"rtl":"ltr";
  if(app) app.dir=(LANG==="ar")?"rtl":"ltr";
  document.querySelectorAll("[data-i18n]").forEach(el=>{ el.textContent=t(el.dataset.i18n); });
  [["langBn","bn"],["langEn","en"],["langAr","ar"],["langHi","hi"]].forEach(([id,l])=>{ const el=document.getElementById(id); if(el) el.classList.toggle("active",LANG===l); });
}

/* ---------- Official-style brand logos (inline SVG, no hotlinks) ---------- */
const WA_PATH = '<path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22c5.46 0 9.9-4.45 9.9-9.93C21.94 6.45 17.5 2 12.04 2zm0 18.13a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.55-3.7 8.24-8.24 8.24zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.13-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.6.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.28z"/>';
const WA_ICON = '<span class="wa-badge"><svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true">'+WA_PATH+'</svg></span>';
function iconSvg(name, cls){
  const P = {
    sliders:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.2"/><circle cx="9" cy="17" r="2.2"/>',
    bell:'<path d="M18 8a6 6 0 1 0-12 0c0 7-3 8-3 8h18s-3-1-3-8"/><path d="M13.7 20a2 2 0 0 1-3.4 0"/>',
    shield:'<path d="M12 3l7 3v5c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V6z"/><path d="m9 11.5 2.2 2.2L15.5 9.4"/>',
    truck:'<path d="M2.5 6h12v10h-12z"/><path d="M14.5 10h4l3 3.5V16h-7"/><circle cx="6.5" cy="18" r="1.9"/><circle cx="17.5" cy="18" r="1.9"/>',
    user:'<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c1.2-3.6 4-5.5 7.5-5.5s6.3 1.9 7.5 5.5"/>',
    crown:'<path d="M3 18h18M4 17l-1.2-9L8 12l4-6.5L16 12l5.2-4L20 17z"/>'
  }[name]||"";
  return '<svg class="'+(cls||"ui-svg")+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+P+'</svg>';
}
function brandBadge(method){
  const m = String(method||"");
  if(/bkash/i.test(m)) return '<span class="brand-badge bkash" title="bKash"><svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#fff" d="M34.5 7.5c-6.8 1.2-12.4 5.2-15.7 11.2L9 35.4c-.6 1.1.5 2.3 1.6 1.8l7.6-3.4c1-.5 1.5-1.6 1.2-2.7l-.7-2.4 5.7 3.6c1 .6 2.3.1 2.6-1l3-10.2c.3-1-.4-2-1.4-2.2l-4.2-.8 12.4-7.6c1.2-.7.8-2.5-.6-2.6l-1.7-.4zM16.8 28.6l-2.5 1.1 4.2-7.2 1 3.2-2.7 2.9z"/></svg><b>bKash</b></span>';
  if(/nagad/i.test(m)) return '<span class="brand-badge nagad" title="Nagad নগদ"><svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#fff" d="M14 38V12.5c0-1.4 1.7-2.1 2.7-1.1L31 25.6V12.5c0-1.2 1-2.2 2.2-2.2h.6c1.2 0 2.2 1 2.2 2.2V38c0 1.4-1.7 2.1-2.7 1.1L19 24.9V38c0 1.2-1 2.2-2.2 2.2h-.6C15 40.2 14 39.2 14 38z"/><path fill="#fff" opacity=".85" d="M35.5 6.5c2.8 3.4 2.4 7.6-.8 10.6.4-3.6-.6-6.8-2.9-9.4 1.5.2 2.7-.2 3.7-1.2z"/></svg><b>Nagad</b></span>';
  if(/islami/i.test(m)) return '<span class="brand-badge islami" title="Islami Bank"><svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#fff" d="M24 6c1 4.8 4.2 7 8.5 8.4L40 17H8l7.5-2.6C19.8 13 23 10.8 24 6zm-13 14h4v13h-4zm8.5 0h4v13h-4zm8.5 0h4v13h-4zM8 36h32v4H8z"/></svg><b>Islami Bank</b></span>';
  if(/stc|saudi/i.test(m)) return '<span class="brand-badge stcpay" title="stc pay"><b>stc<em>pay</em></b></span>';
  if(/cash/i.test(m)) return '<span class="brand-badge cod" title="Cash on Delivery"><svg viewBox="0 0 48 48" aria-hidden="true"><rect x="5" y="14" width="38" height="21" rx="3" fill="#fff"/><circle cx="24" cy="24.5" r="6.5" fill="#1e9e57"/><text x="24" y="28.5" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">৳</text><circle cx="11" cy="20" r="2.2" fill="#1e9e57"/><circle cx="37" cy="29" r="2.2" fill="#1e9e57"/></svg><b>COD</b></span>';
  if(/whatsapp/i.test(m)) return WA_ICON;
  return '<span class="brand-badge generic">🎁</span>';
}

function logoChip(){ return `<span class="logo-chip"><img src="logo-icon.png" alt="ROYAL GIFT BOX SA"><span class="brand-text"><span class="brand-royal">ROYAL</span><span class="brand-giftbox">GIFT BOX</span><span class="brand-sa"><i></i>SA<i></i></span></span></span>`; }


function toast(msg){ const t=document.getElementById("toast"); t.textContent=msg; t.classList.add("show"); setTimeout(()=>t.classList.remove("show"),2600); }
function go(name, param){ view={name,param}; render(); window.scrollTo({top:0}); }
function setRole(r){ S.role=r; save(); toast(r+" view"); go(r==="Customer"?"profile":"admin"); }
function toggleFav(id){ S.favs=S.favs||[]; const i=S.favs.indexOf(id); if(i>=0)S.favs.splice(i,1); else S.favs.push(id); save(); render(); }
function pageHead(title, back, right){ return `<div class="page-head"><button class="round-btn" onclick="go('${back||"home"}')" aria-label="Back">‹</button><h2>${title}</h2><span class="page-head-right">${right||'<span class="gift-badge">🎁</span>'}</span></div>`; }
function deliveryBDT(city){ return Math.round((S.settings.deliverySAR[city] ?? S.settings.deliverySAR.Onno ?? 15) * S.settings.sarRate); }
function productById(id){ return S.products.find(p=>p.id===id); }
function thumb(p, cls){
  const heart = `<button class="heart ${(S.favs||[]).includes(p.id)?"on":""}" onclick="event.stopPropagation();toggleFav('${p.id}')" aria-label="Favourite">${(S.favs||[]).includes(p.id)?"❤️":"🤍"}</button>`;
  if(p.img) return `<div class="thumb ${cls||""}"><img src="${p.img}" alt="${esc(p.name)}">${p.best?'<span class="badge">BEST SELLER</span>':""}${heart}</div>`;
  return `<div class="thumb ${cls||""}" style="background:radial-gradient(circle at 78% 18%,rgba(255,255,255,.75),transparent 42%),linear-gradient(135deg,hsl(${p.hue||330} 85% 82%),hsl(${p.hue||330} 80% 62%) 55%,#27377d)"><span class="thumb-emoji">${CAT_ICON[p.cat]||"🎁"}</span><span class="thumb-spark">✨ 🌸</span>${p.best?'<span class="badge">BEST SELLER</span>':""}${heart}</div>`;
}
function productCard(p){
  const sub = (p.includes&&p.includes[0])||p.cat;
  return `<article class="card"><div onclick="go('product','${p.id}')" style="cursor:pointer">${thumb(p)}</div><div class="card-body">
    <h3 onclick="go('product','${p.id}')">${esc(p.name)}</h3><div class="card-sub">${esc(sub)}</div>
    <div class="price">${money(p.price)} <small>| SAR ${p.sar}</small></div>
    <a class="btn btn-wa btn-block btn-sm" target="_blank" rel="noopener" href="${waLink("Assalamu alaikum, ami \""+p.name+"\" order korte chai. Price: "+money(p.price)+" / SAR "+p.sar)}">${WA_ICON} ${t("waOrder")}</a>
    <button class="btn btn-ghost btn-block btn-sm" onclick="startOrder('${p.id}')">${t("orderNow")}</button></div></article>`;
}
function offerCard(o){
  const code=String(o.code||"").toUpperCase();
  const coupon = `<span class="coupon"><span><small>${t("coupon")}</small><strong>${esc(o.code)}</strong></span><button class="copy-btn" onclick="copyText('${esc(o.code)}')">${t("copy")} ⧉</button></span>`;
  if(code==="ROYAL20"||o.pct>=20) return `<div class="offer offer-hero"><span class="offer-tag">${t("limited")}</span>
    <div class="offer-hero-text"><h3>${esc(o.title.replace("OFF",""))}<em>OFF</em></h3><p class="script">${esc(o.sub)}</p>${coupon}
    <p><button class="btn btn-pink" onclick="go('catalog')">${t("orderToday")} →</button></p><small class="offer-valid">🕐 ${t("valid")}: ${esc(o.expiry||"Limited time")}</small></div>
    <div class="offer-visual">👑<span>🎁</span>🌹</div></div>`;
  const meta = {
    FREEDEL:{cls:"offer-light",tag:"🚚 FREE DELIVERY",emoji:"🛵📍",btn:"btn-ghost"},
    BIRTHDAY15:{cls:"offer-pink",tag:"🎂 BIRTHDAY SPECIAL",emoji:"🎂💐",btn:"btn-pink"},
    EID10:{cls:"offer-navy",tag:"🌙 EID OFFER",emoji:"🎁🕌",btn:"btn-light"},
    PROBASHI10:{cls:"offer-world",tag:"👥 PROBASHI OFFER",emoji:"🌍✈️",btn:"btn-ghost"}
  }[code] || {cls:"offer-light",tag:"🏷️ OFFER",emoji:"🎁",btn:"btn-pink"};
  return `<div class="offer ${meta.cls}"><div class="offer-row"><div class="offer-text"><span class="offer-tag2">${meta.tag}</span>
    <h3>${esc(o.title)}</h3><p>${esc(o.sub)}</p><small class="offer-valid">📅 ${t("valid")}: ${esc(o.expiry||"Limited time")}</small>
    ${(code==="PROBASHI10")?`<div style="margin-top:8px">${coupon}</div>`:""}</div>
    <div class="offer-emoji">${meta.emoji}</div></div>
    <button class="btn ${meta.btn} btn-block" onclick="go('catalog')">${t("offerOrder")} →</button></div>`;
}
function copyText(txt){ if(navigator.clipboard) navigator.clipboard.writeText(txt); toast(t("copied")+": "+txt); }
function waLink(text){ return "https://wa.me/"+WA+"?text="+encodeURIComponent(text); }

/* ---------- Customer views ---------- */
function vHome(){
  const pop = S.products.filter(p=>!p.hidden).slice(0,4);
  return `<div class="searchbar"><div class="search-box"><span>🔍</span><input type="search" placeholder="${t("search")}" value="${esc(catalogQ)}" oninput="catalogQ=this.value" onkeydown="if(event.key==='Enter')go('catalog')"></div>
  <button class="filter-btn" onclick="go('catalog')" aria-label="${t("filter")}">${iconSvg("sliders","filter-svg")}</button></div>
  <section class="hero"><div class="hero-text"><small>👑 ${t("heroKicker")}</small>
  <h1>${t("hero1")}<br>${t("hero2")}<br><span>${t("hero3")}</span></h1>
  <p>${t("heroSub")}</p>
  <button class="btn btn-pink" onclick="go('catalog')">${t("orderNow")} →</button>
  <div class="trust-row"><span>✓ ${t("fast")}</span><span>• ${t("cod")}</span><span>✓ ${t("waOrder")}</span></div></div>
  <div class="hero-visual"><span class="hero-crown">👑</span><span class="hero-gift">🎁</span><span class="hero-rose">🌹</span></div></section>
  <div class="cats">${CATS.map(c=>`<button class="cat" onclick="catalogCat='${c}';go('catalog')"><span class="cat-circle" style="background:${CAT_BG[c]}">${CAT_ICON[c]}</span>${catLabel(c)}</button>`).join("")}</div>
  <div class="section-head"><h2>${t("popular")} <span class="crown">👑</span></h2><button class="see-all" onclick="go('catalog')">${t("seeAll")} ›</button></div>
  <div class="grid">${pop.map(productCard).join("")}</div>
  <div class="section-head"><h2>${t("offerCard")} 🏷️</h2><button class="see-all" onclick="go('offers')">${t("allOffers")} ›</button></div>
  ${S.offers.slice(0,2).map(offerCard).join("")}
  <div class="trust-badges"><span>${iconSvg("truck","trust-svg")}<b>${t("trustFast")}</b><small>${t("trustFastSub")}</small></span><span>${iconSvg("shield","trust-svg")}<b>${t("trustCod")}</b><small>${t("trustCodSub")}</small></span><span>${WA_ICON}<b>${t("trustWa")}</b><small>${t("trustWaSub")}</small></span></div>`;
}
function vCatalog(){
  let list = S.products.filter(p=>!p.hidden && (catalogCat==="All"||p.cat===catalogCat) &&
    (p.name+" "+p.cat+" "+p.desc).toLowerCase().includes(catalogQ.toLowerCase()));
  if(catalogSort==="low") list.sort((a,b)=>a.price-b.price);
  if(catalogSort==="high") list.sort((a,b)=>b.price-a.price);
  if(catalogSort==="popular") list.sort((a,b)=>(b.orders||0)-(a.orders||0));
  return `${pageHead(t("productCatalog"),"home")}
  <div class="searchbar"><div class="search-box"><span>🔍</span><input type="search" placeholder="${t("search")}" value="${esc(catalogQ)}" oninput="catalogQ=this.value;renderCatalogList()"></div>
  <select style="width:auto" onchange="catalogSort=this.value;render()"><option value="popular" ${catalogSort==="popular"?"selected":""}>${t("sortPopular")}</option>
  <option value="low" ${catalogSort==="low"?"selected":""}>${t("sortLow")}</option><option value="high" ${catalogSort==="high"?"selected":""}>${t("sortHigh")}</option></select></div>
  <div class="filters">${["All",...CATS].map(c=>`<button class="chip ${catalogCat===c?"active":""}" onclick="catalogCat='${c}';render()">${c==="All"?t("catAll"):catLabel(c)}</button>`).join("")}</div>
  <div id="catalogList"><div class="grid">${list.map(productCard).join("")||'<div class="empty">'+t("noProduct")+'</div>'}</div></div>`;
}
function renderCatalogList(){ const el=document.getElementById("catalogList"); if(el) render(); const inp=document.querySelector('input[type=search]'); if(inp){inp.focus();inp.setSelectionRange(inp.value.length,inp.value.length);} }
function vOffers(){ return `${pageHead(t("offerCard"),"home")}${S.offers.map(offerCard).join("")||'<div class="empty">Ekhon kono offer nai</div>'}`; }
function vProduct(id){
  const p = productById(id); if(!p) return `<div class="empty">Product pawa jay nai</div>`;
  const waText = `Assalamu alaikum, ami "${p.name}" order korte chai. Price: ${money(p.price)} / SAR ${p.sar}. Delivery city: Riyadh.`;
  const savePct = p.old>p.price ? Math.round((1-p.price/p.old)*100) : 0;
  const occIcon = {Birthday:"🎂",Anniversary:"💍",Love:"❤️",Sorry:"😊",Eid:"🌙"};
  return `${pageHead(t("productDetails"),"catalog",`<button class="round-btn" onclick="toggleFav('${p.id}')">${(S.favs||[]).includes(p.id)?"❤️":"🤍"}</button>`)}
  ${thumb(p,"detail-thumb")}
  <div class="gallery-thumbs">${[CAT_ICON[p.cat]||"🎁","💐","🍫","🎁"].map((e,i)=>`<div class="g-thumb ${i===0?"sel":""}" style="background:linear-gradient(135deg,hsl(${(p.hue||330)+i*18} 85% 84%),hsl(${(p.hue||330)+i*18} 75% 62%))">${e}</div>`).join("")}</div>
  <div class="detail-body">
  <div class="row-wrap" style="align-items:center"><span class="badge-inline">${t("bestSeller")}</span><span class="in-stock">● ${p.stock>0?t("inStock"):t("outStock")}</span></div>
  <h2 class="detail-title">${esc(p.name)}</h2>
  <div class="rating-row"><span class="stars">★★★★★</span> <b>${p.rating||"4.9"}</b> <span class="muted">(${p.orders||0}+ Order) • 🛍️ ${p.orders||0}+ Order</span><span class="premium-badge">👑 ${t("premium")}</span></div>
  <div class="price-row"><span class="price big">${money(p.price)}</span><span class="sar">| SAR ${p.sar}</span>${p.old?`<span class="old">${money(p.old)}</span>`:""}${savePct?`<span class="save-badge">SAVE ${savePct}%</span>`:""}</div>
  <div class="info-card"><h3>${t("desc")} <span class="crown">👑</span></h3><p>${esc(p.desc)}</p></div>
  <div class="info-card"><h3>${t("includes")} <span style="float:right">🎁</span></h3>
  <ul class="checklist two-col">${(p.includes||[]).map(i=>`<li>${esc(i)}</li>`).join("")}</ul></div>
  <h3 class="mini-head">${t("occasion")}</h3><div class="row-wrap">${(p.occasion||[]).map((o,i)=>`<span class="occ-chip ${i===0?"sel":""}">${occIcon[o]||"🎁"} ${esc(o)}</span>`).join("")}</div>
  <div class="info-card delivery-info"><h3>${t("deliveryInfo")} <span style="float:right">🚚</span></h3>
  <div class="d-row"><span>📍 ${t("deliveryCity")}</span><b>Riyadh / Jeddah / Dammam</b></div>
  <div class="d-row"><span>🕐 ${t("deliveryTime")}</span><b>${t("sameDay")}</b></div>
  <div class="d-row"><span>🚚 ${t("deliveryCharge")}</span><b>SAR ${S.settings.deliverySAR.Riyadh} (${money(deliveryBDT("Riyadh"))})</b></div></div>
  <div class="qty-row"><b>${t("qty")}</b><span class="qty-stepper"><button type="button" onclick="stepQty(-1)">−</button><input id="qty" type="number" min="1" value="1"><button type="button" class="plus" onclick="stepQty(1)">+</button></span><span class="only-left">${t("onlyLeft")} ${p.stock||8} ${t("left")}! 🔥</span></div>
  <h3 class="mini-head">${t("addons")}</h3>
  ${[["Extra Flower","Add more beauty",450,19,"💐"],["Cake","500g • Any Flavor",850,29,"🎂"],["Balloon","Helium Balloon (2 Pcs)",300,12,"🎈"]].map(a=>`<label class="addon-row"><span class="addon-emoji">${a[4]}</span><span class="addon-text"><b>${a[0]}</b><small>${a[1]}</small></span><span class="addon-price">+ ${money(a[2])} | SAR ${a[3]}</span><input type="checkbox" class="addon" value="${a[0]}|${a[2]}"></label>`).join("")}
  </div>
  <div class="sticky-actions"><a class="btn btn-wa" target="_blank" rel="noopener" href="${waLink(waText)}">${WA_ICON} ${t("waOrder")}</a>
  <button class="btn btn-pink" onclick="startOrder('${p.id}',true)">${t("orderNow")} →</button></div>`;
}
function stepQty(d){ const el=document.getElementById("qty"); if(el) el.value=Math.max(1,(parseInt(el.value||"1",10)||1)+d); }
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
  if(!pendingOrder) return `<div class="empty">${t("selectProduct")}<br><br><button class="btn btn-pink" onclick="go('catalog')">${t("viewCatalog")}</button></div>`;
  const p = pendingOrder, sr = S.savedReceiver||{};
  const subtotal = p.unit*p.qty + p.addons.reduce((s,a)=>s+a.price,0);
  return `${pageHead(t("orderForm"),"catalog")}
  <div class="panel"><h3>${esc(p.product)} × ${p.qty}</h3>
  ${p.addons.map(a=>`<div class="summary-line"><span>${esc(a.name)}</span><span>${money(a.price)}</span></div>`).join("")}
  <div class="summary-line total"><span>${t("subtotal")}</span><span>${money(subtotal)}</span></div>
  <div class="muted">${t("delNote")}</div></div>
  <form class="panel" onsubmit="submitOrder(event)">
  <h3>${t("senderInfo")}</h3>
  <label>${t("senderName")}</label><input name="sender" required value="${esc(S.user?.name||"")}">
  ${phoneField("senderPhone",t("senderPhone"), S.user?.phone?.replace(/^\+(880|966)/,"")||"")}
  <h3>${t("receiverInfo")}</h3>
  <label>${t("receiverName")}</label><input name="receiver" required value="${esc(sr.name||"")}">
  ${phoneField("receiverPhone",t("receiverPhone"), sr.phone||"")}
  <label>${t("city")}</label><select name="city">${Object.keys(S.settings.deliverySAR).map(c=>`<option ${sr.city===c?"selected":""}>${c}</option>`).join("")}</select>
  <label>${t("address")}</label><textarea name="address" required rows="2">${esc(sr.address||"")}</textarea>
  <div class="row"><div><label>${t("date")}</label><input type="date" name="date" required value="${todayISO()}"></div>
  <div><label>${t("time")}</label><select name="time"><option>10:00 AM - 12:00 PM</option><option>12:00 - 2:00 PM</option><option>2:00 - 4:00 PM</option><option selected>4:00 - 6:00 PM</option><option>6:00 - 8:00 PM</option><option>8:00 - 10:00 PM</option></select></div></div>
  <label>${t("cardMsg")}</label><textarea name="card" rows="2" placeholder="${t("cardPh")}"></textarea>
  <label>${t("couponLabel")}</label><input name="coupon" placeholder="ROYAL20">
  <label class="toggle"><span>${t("saveAddr")}</span><input type="checkbox" name="saveAddr" checked></label>
  <button class="btn btn-pink btn-block" style="margin-top:14px">${t("confirmPay")} →</button></form>`;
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
  const delivered = o.status==="Delivered";
  const methods = [
    ["Islami Bank Transfer",brandBadge("Islami Bank"),t("bankPay"), `<div class="bank-details">
      <div><span>👤 Account Name:</span><b>${esc(isl.name||"ROYAL GIFT BOX SA")}</b></div>
      <div><span>💳 Account No:</span><b>${esc(isl.number||"2050 XXXX XXXX XXXX")}</b>${isl.number?`<button type="button" class="copy-btn" onclick="copyText('${esc(isl.number)}')">${t("copy")} ⧉</button>`:""}</div>
      <div><span>🏢 Branch:</span><b>${esc(isl.branch||"Your Branch Name")}</b></div>
      <small>ⓘ ${t("payShotNote")}</small></div>`],
    ["bKash",brandBadge("bKash"),t("bdPay"), S.settings.bkash?`<div class="bank-details"><div><span>Number:</span><b>${esc(S.settings.bkash)}</b><button type="button" class="copy-btn" onclick="copyText('${esc(S.settings.bkash)}')">${t("copy")} ⧉</button></div></div>`:""],
    ["Nagad",brandBadge("Nagad"),t("bdPay"), S.settings.nagad?`<div class="bank-details"><div><span>Number:</span><b>${esc(S.settings.nagad)}</b><button type="button" class="copy-btn" onclick="copyText('${esc(S.settings.nagad)}')">${t("copy")} ⧉</button></div></div>`:""],
    ["Saudi Bank / STC Pay",brandBadge("STC Pay"),t("sarPay"), S.settings.saudiBank?`<div class="bank-details"><div><b>${esc(S.settings.saudiBank)}</b></div></div>`:""],
    ["Cash on Delivery",brandBadge("Cash on Delivery"),t("codSub"),""]
  ];
  if(!methods.some(m=>m[0]===payMethodSel)) payMethodSel="Islami Bank Transfer";
  const head = delivered&&baki>0
    ? `<div class="delivered-logo">${logoChip()}</div><div class="delivered-head"><div class="check-circle">✓</div><h2>${t("deliveredTitle")}</h2><span class="order-id-chip">🧾 Order ID&nbsp; ${o.id}</span></div>`
    : `${pageHead(t("payment"),"myorders",logoChip())}<div class="order-id-line">Order ID: <b>${o.id}</b></div>`;
  return `${head}
  <div class="panel summary-card"><div class="summary-head"><h3>🎁 ${t("orderSummary")}</h3><span class="item-chip">1 ${t("item")}</span></div>
  <div class="summary-product"><span class="summary-emoji">💐</span><div><b>${esc(o.product)} × ${o.qty}</b><br><span class="muted">📍 ${esc(o.city)}, Saudi Arabia</span></div></div>
  ${delivered&&o.photo?`<h3 style="margin-top:14px">🖼️ ${t("photoProof")} <span class="status green" style="float:right">✓ ${t("delivered")}</span></h3><img class="preview-img" src="${o.photo}" alt="Delivery photo proof"><div class="muted">${t("receiver")}: ${esc(o.receiver)} • ${esc(o.city)}</div>`:""}
  <div class="summary-line"><span>${t("productPrice")}</span><span>${money(o.subtotal ?? o.total)}</span></div>
  <div class="summary-line"><span>${t("deliveryCharge")}</span><span>${money(o.delivery||0)}</span></div>
  ${o.discount?`<div class="summary-line"><span>Discount (${esc(o.coupon)})</span><span>-${money(o.discount)}</span></div>`:""}
  <div class="summary-line"><span>${t("advancePaid")}</span><span class="paid-green">${money(o.paid)} ✓</span></div>
  <div class="summary-line total"><span>${baki>0&&delivered?t("baki"):t("total")}</span><span>${money(baki>0&&delivered?baki:o.total)} <small>| SAR ${Math.round((baki>0&&delivered?baki:o.total)/S.settings.sarRate)}</small></span></div>
  </div>
  ${baki<=0?`<div class="panel"><h3>✅ ${t("fullPaid")}</h3><p class="muted">${t("fullPaidNote")}</p>
    <a class="btn btn-wa" target="_blank" rel="noopener" href="${waLink(orderSummaryText(o))}">${WA_ICON} ${t("waSendOrder")}</a></div>`
  :`<form onsubmit="submitPayment(event,'${o.id}')">
  ${delivered?`<p class="baki-note">${t("bakiNote")}</p>`:`<h3 class="mini-head">% ${t("advanceAmt")}</h3>
  <div class="advance-row"><button type="button" class="advance-card ${payMode==="advance"?"sel":""}" onclick="payMode='advance';render()"><span class="radio-dot"></span><span>${t("halfAdvance")}<br><b>${money(Math.ceil(baki/2))}</b></span></button>
  <button type="button" class="advance-card ${payMode==="full"?"sel":""}" onclick="payMode='full';render()"><span class="radio-dot"></span><span>${t("fullPay")}<br><b>${money(baki)}</b></span></button></div>`}
  <h3 class="mini-head">👛 ${t("payMethod")}</h3>
  ${methods.map(m=>`<label class="method ${payMethodSel===m[0]?"sel":""}"><input type="radio" name="method" value="${m[0]}" ${payMethodSel===m[0]?"checked":""} onchange="payMethodSel=this.value;render()">
    <span class="method-icon">${m[1]}</span><span class="method-text"><strong>${m[0]}</strong><small>${m[2]}</small>${payMethodSel===m[0]?m[3]:""}</span>
    ${payMethodSel===m[0]?'<span class="selected-chip">'+t("selected")+'</span>':""}<span class="radio-dot"></span></label>`).join("")}
  <label class="upload-box">☁️<b>${t("uploadShot")}</b><small>JPG, PNG up to 5MB</small><span class="upload-btn">${t("upload")}</span>
  <input type="file" accept="image/*" hidden onchange="previewFile(this,'payPreview')"></label>
  <div id="payPreview"></div>
  <label>${t("trx")}</label><input name="trxid" placeholder="${t("trxPh")}">
  <button class="btn btn-pink btn-block big-btn" style="margin-top:16px">${delivered?t("bakiConfirm"):money(dueNow)+" "+t("confirmPayment")} →</button>
  <p class="verify-note">🛡️ ${delivered?t("verifyBaki"):t("verifyNote")}</p>
  <a class="btn btn-wa btn-block" target="_blank" rel="noopener" href="${waLink(orderSummaryText(o))}">${WA_ICON} ${t("waSend")}</a>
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
  return `${pageHead(t("account"),"home",'<button class="round-btn" onclick="go(\'chat\')">🔔</button>')}
  <div class="panel"><h3>${t("accountType")}</h3>
  <div class="row-wrap">${["Customer","Admin","Moderator"].map(r=>`<button class="btn ${S.role===r?"btn-pink":"btn-ghost"}" onclick="setRole('${r}')">${r}</button>`).join("")}</div>
  <p class="muted">${t("roleNote")}</p></div>
  ${u?`<div class="panel"><h3>${t("greeting")}, ${esc(u.name)}</h3><p class="muted">${esc(u.phone)}</p>
    <div class="row-wrap"><button class="btn btn-pink" onclick="go('myorders')">📦 ${t("myOrders")}</button>
    <button class="btn btn-ghost" onclick="go('chat')">${WA_ICON} ${t("helpChat")}</button>
    <button class="btn btn-danger" onclick="S.user=null;save();render()">${t("logout")}</button></div></div>`
  :`<form class="panel" onsubmit="sendOTP(event)"><h3>${t("loginSignup")}</h3><p class="muted">${t("phoneLogin")}</p>
    <label>${t("yourName")}</label><input name="name" required placeholder="${t("namePh")}">
    ${phoneField("phone",t("mobile"))}
    <button class="btn btn-pink btn-block big-btn" style="margin-top:14px">${t("otpVerify")} →</button>
    <p class="muted" style="text-align:center">— ${t("or")} —</p><button type="button" class="btn btn-ghost btn-block" onclick="toast('Google login shighroi ashche')"><b style="color:#ea4335">G</b> ${t("google")}</button>
    <p class="muted small-note">Demo OTP code screen-e dekhano hobe.</p></form>
    ${demoOTP?`<form class="panel" onsubmit="verifyOTP(event)"><h3>OTP Verify</h3>
    <div class="notice">Demo OTP code: <strong>${demoOTP}</strong></div>
    <label>OTP Code</label><input name="otp" required inputmode="numeric" placeholder="4 digit code">
    <button class="btn btn-pink btn-block" style="margin-top:12px">${t("otpVerify")}</button></form>`:""}`}
  ${S.savedReceiver?`<div class="panel"><h3>${t("savedAddr")}</h3><p><strong>${esc(S.savedReceiver.name)}</strong><br><span class="muted">${esc(S.savedReceiver.address)}, ${esc(S.savedReceiver.city)}</span></p></div>`:""}
  <div class="panel"><h3>${t("help")}</h3><div class="row-wrap">
  <button class="btn btn-ghost" onclick="go('chat')">${WA_ICON} App-e Chat / Voice</button>
  <a class="btn btn-wa" target="_blank" rel="noopener" href="${waLink("Assalamu alaikum, amar help lagbe")}">${WA_ICON} WhatsApp Help</a></div></div>`;
}
function sendOTP(e){
  e.preventDefault(); const f=new FormData(e.target);
  loginPhone = f.get("phoneCode")+f.get("phone");
  S._loginName = f.get("name");
  demoOTP = String(Math.floor(1000+Math.random()*9000)); save(); render();
  toast("OTP pathano hoyeche");
}
function verifyOTP(e){
  e.preventDefault(); const f=new FormData(e.target);
  if(String(f.get("otp")).trim()!==demoOTP){ toast("OTP bhul hoyeche"); return; }
  S.user={name:S._loginName||"Customer",phone:loginPhone}; demoOTP=""; save();
  toast("Login hoyeche"); go("myorders");
}
function stepsHTML(status){
  const idx = STATUSES.indexOf(status);
  return `<div class="steps">${STATUSES.map((s,i)=>`<div class="step ${i<=idx?"done":""}"><i>${i<=idx?"✓":i+1}</i>${statusLabel(s)}</div>`).join("")}</div>`;
}
function orderCard(o, admin){
  const baki=o.total-o.paid;
  return `<div class="panel"><div class="row-wrap" style="justify-content:space-between">
  <strong style="color:var(--navy)">${o.id}</strong>
  <span><span class="status blue">${statusLabel(o.status)}</span> <span class="status ${o.payStatus==="Full Paid"?"green":"amber"}">${payLabel(o.payStatus)}</span></span></div>
  <h3 style="margin:8px 0 2px">${esc(o.product)} × ${o.qty}</h3>
  <div class="muted">${t("receiver")}: ${esc(o.receiver)} • ${esc(o.city)} • ${esc(o.date)} ${esc(o.time)}<br>
  ${t("total")} ${money(o.total)} • ${t("paid")} ${money(o.paid)} • ${t("bakiShort")} ${money(baki)} ${o.method?brandBadge(o.method)+esc(o.method):""}</div>
  ${stepsHTML(o.status)}<div class="tracking-bar"><span style="width:${(STATUSES.indexOf(o.status)+1)/STATUSES.length*100}%"></span></div><div class="tracking-label">📍 ${t("tracking")} — ${statusLabel(o.status)}</div>
  ${o.photo?`<img class="preview-img" src="${o.photo}" alt="Delivery photo">`:""}
  <div class="row-wrap">
  ${baki>0?`<button class="btn btn-pink btn-sm" onclick="payMode='${o.status==="Delivered"?"full":"advance"}';go('payment','${o.id}')">${o.status==="Delivered"?t("bakiPayNow"):t("payNow")}</button>`:""}
  <a class="btn btn-wa btn-sm" target="_blank" rel="noopener" href="${waLink(orderSummaryText(o))}">WhatsApp</a>
  <button class="btn btn-ghost btn-sm" onclick="go('chat')">${t("helpChat")}</button></div></div>`;
}
function vMyOrders(){
  const mine = S.user ? S.orders.filter(o=>o.senderPhone===S.user.phone || o.demo) : S.orders;
  return `${pageHead(t("myOrders"),"profile")}
  ${S.user?"":'<div class="notice">'+t("loginNote")+'</div>'}
  ${mine.map(o=>orderCard(o)).join("")||'<div class="empty">'+t("noOrder")+'</div>'}`;
}

/* ---------- Admin / Moderator ---------- */
function isOwner(){ return S.role==="Admin"; }
function vAdmin(){
  const allTabs=[["dashboard",t("dashboard")],["orders",t("orders")],["delivery",t("delivery")],["products",t("products")],["offers",t("offers")],["moderators",t("moderator")],["settings",t("settings")]];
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
  return `${pageHead(adminTab==="delivery"?t("deliverySystem"):S.role+" Panel","profile",'<span class="admin-badge">${iconSvg("crown","badge-svg")} Admin</span>')}${adminTab==="delivery"?'<div class="muted" style="margin:-8px 0 10px">'+t("deliveryMgmt")+'</div>':""}
  <div class="tabs">${tabs.map(t=>`<button class="chip ${adminTab===t[0]?"active":""}" onclick="adminTab='${t[0]}';render()">${t[1]}</button>`).join("")}
  <button class="chip" onclick="go('chat')">${WA_ICON} ${t("chat")}</button></div>${body}`;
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
  <p class="muted">Product: ${S.products.filter(p=>!p.hidden).length} • Moderator: ${S.moderators.length} • Baki payment order: ${S.orders.filter(o=>o.total>o.paid).length}</p>
  <div class="row-wrap"><button class="btn btn-pink btn-sm" onclick="adminTab='delivery';render()">Delivery Manage</button>
  <button class="btn btn-ghost btn-sm" onclick="adminTab='products';render()">Product Add</button>
  ${isOwner()?`<button class="btn btn-ghost btn-sm" onclick="adminTab='moderators';render()">Moderator Add</button>`:""}</div></div>
  <h3>Ajker Delivery List</h3>${today.map(o=>adminOrder(o)).join("")||'<div class="empty">Ajke delivery nai</div>'}`;
}
function adminOrder(o){
  const baki=o.total-o.paid;
  return `<div class="panel"><div class="row-wrap" style="justify-content:space-between">
  <strong style="color:var(--navy)">${o.id}</strong>
  <span><span class="status blue">${statusLabel(o.status)}</span> <span class="status ${o.payStatus==="Full Paid"?"green":"amber"}">${payLabel(o.payStatus)}</span></span></div>
  <h3 style="margin:8px 0 2px">${esc(o.product)} × ${o.qty}</h3>
  <div class="muted">Sender: ${esc(o.sender)} (${esc(o.senderPhone)})<br>${t("receiver")}: ${esc(o.receiver)} (${esc(o.receiverPhone)})<br>
  📍 ${esc(o.address)}, ${esc(o.city)} • ${esc(o.date)} ${esc(o.time)}<br>
  ${t("total")} ${money(o.total)} • ${t("paid")} ${money(o.paid)} • ${t("bakiShort")} ${money(baki)} ${o.method?brandBadge(o.method)+esc(o.method):""} ${o.trxid?"• TrxID: "+esc(o.trxid):""}</div>
  ${stepsHTML(o.status)}${o.photo?`<img class="preview-img" src="${o.photo}" alt="Delivery photo">`:""}
  <label>Delivery Status</label><select onchange="updateOrder('${o.id}','status',this.value)">
  ${STATUSES.map(s=>`<option value="${s}" ${o.status===s?"selected":""}>${statusLabel(s)}</option>`).join("")}</select>
  <div class="row"><div><label>Rider-er Naam</label><input value="${esc(o.rider||"")}" onchange="updateOrder('${o.id}','rider',this.value)" placeholder="Rider assign korun"></div>
  <div><label>Payment Status ${isOwner()?"":"(Shudhu Admin change korte parbe)"}</label>${isOwner()?`<select onchange="updatePayStatus('${o.id}',this.value)">
  ${["Unpaid","Advance Paid","Full Paid"].map(s=>`<option value="${s}" ${o.payStatus===s?"selected":""}>${payLabel(s)}</option>`).join("")}</select>`:`<div class="panel" style="margin:0">${payLabel(o.payStatus)}</div>`}</div></div>
  <div class="row" style="margin-top:12px">
  <label class="upload-mini">📷<span><b>Delivery Photo Upload</b><small>Proof shoho upload korun</small></span><input type="file" accept="image/*" hidden onchange="uploadOrderPhoto(this,'${o.id}')"></label>
  <a class="btn btn-wa" target="_blank" rel="noopener" href="https://wa.me/${String(o.senderPhone).replace(/\D/g,"")}?text=${encodeURIComponent("Assalamu alaikum, apnar order "+o.id+" ekhon: "+o.status+". Baki: "+money(baki))}">${WA_ICON} Customer-ke Update Pathan</a></div>
  <div class="action-grid">
  <a class="action-btn blue" href="tel:${esc(o.receiverPhone)}">📞<span>Call</span></a>
  <a class="action-btn green" target="_blank" rel="noopener" href="https://wa.me/${String(o.receiverPhone).replace(/\D/g,"")}">${WA_ICON}<span>WhatsApp</span></a>
  <a class="action-btn pink" target="_blank" rel="noopener" href="https://www.google.com/maps/search/${encodeURIComponent(o.address+" "+o.city)}">📍<span>Map</span></a>
  <button class="action-btn purple" onclick="toast('Rider-er naam upore likhe assign korun')">${iconSvg("truck","action-svg")}<span>Rider Assign</span></button></div>
  <div class="row-wrap" style="margin-top:10px">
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
  const td=todayISO();
  const filters=["Sob","Riyadh","Jeddah","Dammam","Pending","On Delivery","Delivered"];
  const list=S.orders.filter(o=> deliveryFilter==="Sob" ? true
    : deliveryFilter==="Pending" ? o.status!=="Delivered"&&o.status!=="On Delivery"
    : ["Riyadh","Jeddah","Dammam"].includes(deliveryFilter) ? o.city===deliveryFilter
    : o.status===deliveryFilter);
  return `<div class="stats">
  <div class="stat pastel-pink"><i>${iconSvg("truck","stat-svg")}</i><b>${S.orders.filter(o=>o.date===td).length}</b><span>${t("todayDelivery")}</span></div>
  <div class="stat pastel-peach"><i>🕐</i><b>${S.orders.filter(o=>o.date===td&&o.status!=="Delivered").length}</b><span>${t("pending")}</span></div>
  <div class="stat pastel-green"><i>✅</i><b>${S.orders.filter(o=>o.status==="Delivered").length}</b><span>${t("delivered")}</span></div>
  <div class="stat pastel-blue"><i>📍</i><b>${S.orders.filter(o=>o.date===td&&o.city==="Riyadh").length}</b><span>Riyadh</span></div></div>
  <div class="filters" style="margin-top:14px">${filters.map(f=>`<button class="chip ${deliveryFilter===f?"active":""}" onclick="deliveryFilter='${f}';render()">${f==="Sob"?"● "+t("catAll"):["Pending"].includes(f)?t("pending"):statusLabel(f)}</button>`).join("")}</div>
  ${list.map(o=>adminOrder(o)).join("")||'<div class="empty">Ei filter-e kono delivery nai</div>'}`;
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
  <label>Product-er Biboron</label><textarea name="desc" rows="3" required placeholder="Product somporke sundor kore likhun..."></textarea>
  <label>Ki Ki Thakbe (proti line-e ekta)</label><textarea name="includes" rows="3" placeholder="Fresh Flower&#10;Chocolate&#10;Greeting Card"></textarea>
  <label>Occasion (comma diye)</label><input name="occasion" placeholder="Birthday, Anniversary, Love">
  <label class="toggle"><span>Home Page-e Dekhao (Best Seller)</span><input type="checkbox" name="best"></label>
  <button class="btn btn-pink btn-block big-btn" style="margin-top:12px">☁️ Product Publish Korun →</button><p class="muted" style="text-align:center">ⓘ Publish korlei <b>customer app-e product dekhbe</b></p></form>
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
  return `<form class="panel" onsubmit="addModerator(event)"><h3>${iconSvg("shield","head-svg")} Moderator Add Korun <span class="admin-badge">${iconSvg("crown","badge-svg")} Admin</span></h3><p class="muted">Owner Admin Panel</p>
  <label>Moderator-er Naam</label><input name="name" required placeholder="Moderator-er naam">
  <label>Country Select Korun</label>
  <div class="row"><label class="method sel" style="flex:1"><input type="radio" name="code" value="+880" checked><span>🇧🇩 <strong>+880</strong><br><span class="muted">Bangladesh</span></span></label>
  <label class="method" style="flex:1"><input type="radio" name="code" value="+966"><span>🇸🇦 <strong>+966</strong><br><span class="muted">Saudi Arabia</span></span></label></div>
  <label>Phone / WhatsApp Number</label><input name="phone" required placeholder="1XXXXXXXXX / 5XXXXXXXX">
  <label>Login Method</label><select name="login"><option>WhatsApp OTP</option><option>SMS OTP</option><option>Email Login</option></select>
  <label>Role Select Korun</label><select name="role"><option>Moderator</option><option>Admin</option><option>Rider</option><option>Support</option></select>
  <h3>Permission</h3>
  ${perms.map(p=>`<label class="toggle"><span>${p[1]}</span><input type="checkbox" name="perm_${p[0]}" checked></label>`).join("")}
  <button class="btn btn-pink btn-block big-btn" style="margin-top:14px">✈️ Moderator Invite Pathan</button>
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
  return `<form class="panel" onsubmit="saveSettings(event)"><h3>Delivery Charge Settings ${iconSvg("truck","head-svg")}</h3>
  ${Object.keys(s.deliverySAR).map(c=>`<label>${c} Delivery Charge (SAR)</label><input name="del_${c}" type="number" min="0" value="${s.deliverySAR[c]}">`).join("")}
  <label>1 SAR = Koto Taka (approx)</label><input name="sarRate" type="number" step="0.1" min="1" value="${s.sarRate}">
  <h3>${brandBadge("Islami Bank")} Islami Bank Account (Shudhu Admin)</h3><p class="muted">Islami Bank, bKash, Nagad, Saudi Bank/STC Pay — sob payment account shudhu Owner Admin add/change korbe. Moderator egula dekhte/change korte parbe na; customer shudhu payment korar somoy details dekhbe.</p>
  <label>Account Name</label><input name="islName" value="${esc(s.islami.name)}">
  <label>Account Number</label><input name="islNumber" value="${esc(s.islami.number)}" placeholder="Asol account number bosan">
  <label>Branch</label><input name="islBranch" value="${esc(s.islami.branch)}" placeholder="Branch-er naam">
  <h3>Onno Payment</h3>
  <label>${brandBadge("bKash")} bKash Number</label><input name="bkash" value="${esc(s.bkash)}" placeholder="bKash number">
  <label>${brandBadge("Nagad")} Nagad Number</label><input name="nagad" value="${esc(s.nagad)}" placeholder="Nagad number">
  <label>${brandBadge("STC Pay")} Saudi Bank / STC Pay Details</label><input name="saudiBank" value="${esc(s.saudiBank)}" placeholder="IBAN / STC Pay number">
  <button class="btn btn-pink btn-block" style="margin-top:16px">Settings Save Korun</button>
  <p class="muted">Bank password/PIN kokhono ekhane diben na — shudhu account name, number ar branch.</p></form>
  <div class="panel"><h3>Data Reset</h3><p class="muted">Sob local data muche notun kore shuru hobe.</p>
  <button class="btn btn-danger" onclick="if(confirm('Sob local data reset korben?')){localStorage.removeItem(KEY);location.reload();}">Reset App Data</button></div>`;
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
  return `${pageHead("Customer Help Chat","profile",'<a class="round-btn" href="tel:+966593481426">📞</a>')}<div class="muted" style="margin:-8px 0 10px">● Moderator • Online</div>
  ${pinned?`<div class="panel pinned-order"><span class="status">📌 Pinned Order</span> <strong style="color:var(--navy)">${pinned.id}</strong> <span class="status amber" style="float:right">${esc(pinned.status)}</span>
  <div class="muted">💐 ${esc(pinned.product)} • ${esc(pinned.city)}<br>🚚 Delivery: ${esc(pinned.date)} ${esc(pinned.time)} • Baki ${money(pinned.total-pinned.paid)}</div></div>`:""}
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
  <a class="btn btn-wa btn-block big-btn" target="_blank" rel="noopener" href="${waLink("Assalamu alaikum, amar order niye help lagbe")}">${WA_ICON} WhatsApp-e Kotha Bolun</a></div>`;
}
function sendChat(e){
  e.preventDefault();
  const inp=document.getElementById("chatText"), text=inp.value.trim(); if(!text)return;
  S.chat.push({from:"me",text,at:Date.now()}); save(); render();
  setTimeout(()=>{ S.chat.push({from:"mod",text:"Dhonnobad! Apnar message peyechi. Moderator khub shighroi reply dibe In Sha Allah.",at:Date.now()}); save(); if(view.name==="chat")render(); },900);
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
      toast("Voice message pathano hoyeche");
    };
    recorder.start(); if(btn)btn.textContent="⏹️"; toast("Recording hocche... thamate abar tap korun");
  }catch(e){ toast("Microphone permission pawa jay nai"); }
}

/* ---------- Router ---------- */
function render(){
  applyChrome();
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
