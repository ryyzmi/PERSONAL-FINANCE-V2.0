const STORAGE_KEY = "personalFinanceClean_v1";
const DEFAULT_CATEGORIES = {
  income:[{name:"Gaji",emoji:"💼"},{name:"Bonus",emoji:"🎁"},{name:"Investasi",emoji:"📈"},{name:"Lainnya",emoji:"✨"}],
  expense:[{name:"Makanan",emoji:"🍜"},{name:"Transportasi",emoji:"🚗"},{name:"Belanja",emoji:"🛍️"},{name:"Tagihan",emoji:"🧾"},{name:"Hiburan",emoji:"🎮"},{name:"Kesehatan",emoji:"💊"},{name:"Pendidikan",emoji:"📚"},{name:"Lainnya",emoji:"✨"}]
};
function defaultData(){return {nickname:"Pengguna",transactions:[],wallets:[{id:"cash",name:"Tunai",balance:0,emoji:"💵"},{id:"bank",name:"Rekening bank",balance:0,emoji:"🏦"}],budgets:[],goals:[],customCategories:[],createdAt:new Date().toISOString()};}
function loadData(){try{const raw=localStorage.getItem(STORAGE_KEY);if(!raw)return defaultData();const d=JSON.parse(raw);return {...defaultData(),...d};}catch(e){return defaultData();}}
let appData=loadData();
function saveData(){localStorage.setItem(STORAGE_KEY,JSON.stringify(appData));}
function rupiah(value){return new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(Number(value)||0);}
function escapeHTML(value){return String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,7);}
function monthKey(date=new Date()){return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,"0")}`;}
function currentMonthTransactions(){return appData.transactions.filter(t=>String(t.date).slice(0,7)===monthKey());}
function categoryList(type){const defaults=DEFAULT_CATEGORIES[type]||[];const customs=appData.customCategories.filter(c=>c.type===type);return [...defaults,...customs];}
function categoryEmoji(name,type){return categoryList(type).find(c=>c.name===name)?.emoji||"✨";}
function showToast(message){const el=document.getElementById("toast");if(!el)return;el.textContent=message;el.classList.add("show");clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>el.classList.remove("show"),2300);}
  
