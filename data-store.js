// ملف مشترك بين الموقع الرئيسي وموقع الأدمن
// البيانات بتتخزن في localStorage بتاع نفس المتصفح

const STORAGE_KEY = "firstlab_reports";

const DEFAULT_REPORTS = [
  {id:"AL-1024", name:"أحمد محمد", type:"صورة دم كاملة", date:"2026-08-30", status:"مكتمل", results:""},
  {id:"AL-1023", name:"مريم علي", type:"سكر صائم", date:"2026-08-30", status:"مكتمل", results:""},
  {id:"AL-1022", name:"يوسف حسن", type:"وظائف كبد", date:"2026-08-29", status:"قيد المراجعة", results:""},
  {id:"AL-1021", name:"سارة محمود", type:"وظائف كلى", date:"2026-08-29", status:"مكتمل", results:""},
  {id:"AL-1020", name:"كريم سامح", type:"صورة دم كاملة", date:"2026-08-28", status:"مكتمل", results:""},
  {id:"AL-1019", name:"نور أحمد", type:"سكر صائم", date:"2026-08-28", status:"قيد المراجعة", results:""}
];

function getReports(){
  const raw = localStorage.getItem(STORAGE_KEY);
  if(!raw){
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_REPORTS));
    return [...DEFAULT_REPORTS];
  }
  try{
    return JSON.parse(raw);
  }catch(e){
    return [...DEFAULT_REPORTS];
  }
}

function saveReports(reports){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(reports));
  // بنبعت إشارة يدوية عشان الصفحة الحالية كمان تعرف إن فيه تغيير (event الـ storage بيشتغل بس على التابات التانية)
  window.dispatchEvent(new Event("firstlab-data-changed"));
}
