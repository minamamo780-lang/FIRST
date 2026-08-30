let reports = [];

const table = document.getElementById("reportsTable");
const empty = document.getElementById("emptyState");
const resultText = document.getElementById("resultText");

function render(data = reports){
  table.innerHTML = "";
  empty.classList.toggle("hidden", data.length > 0);
  data.forEach(r=>{
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${r.id}</strong></td>
      <td>${r.name}</td>
      <td>${r.type}</td>
      <td>${r.date}</td>
      <td><span class="status ${r.status==="مكتمل"?"done":"pending"}">${r.status}</span></td>
      <td><button class="view" onclick="showReport('${r.id}')">عرض</button></td>`;
    table.appendChild(tr);
  });
  resultText.textContent = `تم العثور على ${data.length} تقرير`;
}

function updateStats(){
  const uniquePatients = new Set(reports.map(r=>r.name)).size;
  const today = new Date().toISOString().slice(0,10);
  const todayCount = reports.filter(r=>r.date===today).length;
  const doneCount = reports.filter(r=>r.status==="مكتمل").length;
  const rate = reports.length ? Math.round((doneCount/reports.length)*100) : 0;

  document.getElementById("patientsCount").textContent = uniquePatients;
  document.getElementById("reportsCount").textContent = reports.length;
  document.getElementById("todayCount").textContent = todayCount;
  document.getElementById("completeRate").textContent = rate + "%";
}

function loadData(){
  reports = getReports();
  render();
  updateStats();
}

function search(){
  const name = document.getElementById("nameInput").value.trim().toLowerCase();
  const id = document.getElementById("reportInput").value.trim().toLowerCase();
  const type = document.getElementById("typeInput").value;
  const filtered = reports.filter(r =>
    (!name || r.name.toLowerCase().includes(name)) &&
    (!id || r.id.toLowerCase().includes(id)) &&
    (!type || r.type===type)
  );
  render(filtered);
}

function clearSearch(){
  document.getElementById("nameInput").value = "";
  document.getElementById("reportInput").value = "";
  document.getElementById("typeInput").value = "";
  render();
}

function showReport(id){
  const r = reports.find(x=>x.id===id);
  if(!r) return;
  document.getElementById("mId").textContent = r.id;
  document.getElementById("mName").textContent = r.name;
  document.getElementById("mType").textContent = r.type;
  document.getElementById("mDate").textContent = r.date;
  document.getElementById("mStatus").textContent = r.status;
  document.getElementById("mResults").textContent = r.results || "لا توجد نتائج مفصلة مضافة بعد.";
  document.getElementById("reportModal").classList.remove("hidden");
}

document.getElementById("closeModalBtn").addEventListener("click", ()=>{
  document.getElementById("reportModal").classList.add("hidden");
});
document.getElementById("reportModal").addEventListener("click", (e)=>{
  if(e.target.id === "reportModal") e.currentTarget.classList.add("hidden");
});

document.getElementById("searchBtn").addEventListener("click", search);
document.getElementById("clearBtn").addEventListener("click", clearSearch);
document.getElementById("refreshBtn").addEventListener("click", loadData);
document.addEventListener("keydown", e=>{ if(e.key==="Enter") search(); });

// لو الأدمن عدّل من تاب تاني في نفس المتصفح، الصفحة دي هتتحدث لوحدها
window.addEventListener("storage", (e)=>{ if(e.key === "firstlab_reports") loadData(); });
window.addEventListener("firstlab-data-changed", loadData);

const darkModeBtn = document.getElementById("darkModeBtn");
darkModeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  darkModeBtn.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
  localStorage.setItem("firstlab-theme", document.body.classList.contains("dark") ? "dark" : "light");
});
if(localStorage.getItem("firstlab-theme") === "dark"){
  document.body.classList.add("dark");
  darkModeBtn.textContent = "☀️";
}

loadData();
