const OPS_CONFIG = {
  storageKey: "tt_ops_submissions_v3",
  taskBarTitle: "Daily"
};

const USERS = [
  { "Id": "9471", "User Name": "Belal Ahmed", "Store Name": "All Stores", "title": "Area Sales Manager", "Passcode": "191198", "role": "admin" },
  { "Id": "14965", "User Name": "Abdelrhman Ahmed", "Store Name": "Abo Kbir 2 Town", "title": "Assistant Manager", "Passcode": "14965", "role": "manager" },
  { "Id": "16350", "User Name": "Mohamed Ismaeil", "Store Name": "Abo Kbir 2 Town", "title": "senior", "Passcode": "16350", "role": "staff" },
  { "Id": "12185", "User Name": "Mohamed Ebrahem", "Store Name": "Abo Kbir 2 Town", "title": "Store Manager", "Passcode": "12185", "role": "manager" },
  { "Id": "11468", "User Name": "Fathy Abdelmowla", "Store Name": "Abo Kbir Town", "title": "Store Manager", "Passcode": "11468", "role": "manager" },
  { "Id": "14924", "User Name": "Ahmed Abdelmnam", "Store Name": "Abo Kbir Town", "title": "Assistant Manager", "Passcode": "14924", "role": "manager" },
  { "Id": "15665", "User Name": "Khaled Mohamed", "Store Name": "Abo Kbir Town", "title": "senior", "Passcode": "15665", "role": "staff" },
  { "Id": "17705", "User Name": "Hossam Tarek", "Store Name": "Dyarb Town", "title": "Store Manager", "Passcode": "17705", "role": "manager" },
  { "Id": "15164", "User Name": "Sayed Yasser", "Store Name": "Dyarb Town", "title": "Assistant Manager", "Passcode": "15164", "role": "manager" },
  { "Id": "17485", "User Name": "Abdallah Agned", "Store Name": "Dyarb Town", "title": "senior", "Passcode": "17485", "role": "staff" },
  { "Id": "10138", "User Name": "Mohab Soliman", "Store Name": "Faqous 2 Town", "title": "Store Manager", "Passcode": "10138", "role": "manager" },
  { "Id": "12617", "User Name": "Mohamed Abdelslam", "Store Name": "Faqous 2 Town", "title": "Assistant Manager", "Passcode": "12617", "role": "manager" },
  { "Id": "14872", "User Name": "Ismail Aziz", "Store Name": "Faqous 2 Town", "title": "Assistant Manager", "Passcode": "14872", "role": "manager" },
  { "Id": "17752", "User Name": "Mohamed Nader", "Store Name": "Faqous 2 Town", "title": "senior", "Passcode": "17752", "role": "staff" },
  { "Id": "12931", "User Name": "Abdallah Abdelal", "Store Name": "Kafr Sakr Town", "title": "Assistant Manager", "Passcode": "12931", "role": "manager" },
  { "Id": "11316", "User Name": "Ashraf Salah", "Store Name": "Kafr Sakr Town", "title": "Assistant Manager", "Passcode": "11316", "role": "manager" },
  { "Id": "13233", "User Name": "Mohamed Abdelbadiea", "Store Name": "Minya Al Qamh Town", "title": "Assistant Manager", "Passcode": "13233", "role": "manager" },
  { "Id": "1948", "User Name": "Emad Kamal", "Store Name": "Minya Al Qamh Town", "title": "Store Manager", "Passcode": "1948", "role": "manager" },
  { "Id": "16809", "User Name": "Abdelrhman Saeid", "Store Name": "Minya Al Qamh Town", "title": "senior", "Passcode": "16809", "role": "staff" },
  { "Id": "12699", "User Name": "Mahmoud Abdeltwab", "Store Name": "Town Minya Al Qamh 2", "title": "Assistant Manager", "Passcode": "12699", "role": "manager" },
  { "Id": "14682", "User Name": "Mahmoud Tohamy", "Store Name": "Town Minya Al Qamh 2", "title": "senior", "Passcode": "14682", "role": "staff" },
  { "Id": "12623", "User Name": "Ahmed Mahmoud", "Store Name": "Town Minya Al Qamh 2", "title": "Assistant Manager", "Passcode": "12623", "role": "manager" },
  { "Id": "18918", "User Name": "Hatem Hegazy", "Store Name": "Zagazig 1 Town", "title": "Assistant Manager", "Passcode": "18918", "role": "manager" },
  { "Id": "10620", "User Name": "Mohamed Nagdy", "Store Name": "Zagazig 1 Town", "title": "Store Manager", "Passcode": "10620", "role": "manager" },
  { "Id": "14964", "User Name": "Abdelnasser Shawky", "Store Name": "Zagazig 1 Town", "title": "Assistant Manager", "Passcode": "14964", "role": "manager" },
  { "Id": "8880", "User Name": "Aly Amin", "Store Name": "Zagazig 3 Town", "title": "Assistant Manager", "Passcode": "8880", "role": "manager" },
  { "Id": "10188", "User Name": "Mohamed Metwaly", "Store Name": "Zagazig 3 Town", "title": "Store Manager", "Passcode": "10188", "role": "manager" },
  { "Id": "18284", "User Name": "Ahmed Abdelftah", "Store Name": "Zagazig 3 Town", "title": "senior", "Passcode": "18284", "role": "staff" },
  { "Id": "7967", "User Name": "Eslam Alaa", "Store Name": "Zagazig 5 Outlet", "title": "senior", "Passcode": "7967", "role": "staff" },
  { "Id": "3302", "User Name": "Abdelrhman Reda", "Store Name": "Zagazig 5 Outlet", "title": "Assistant Manager", "Passcode": "3302", "role": "manager" },
  { "Id": "11341", "User Name": "Kamel Sayed Kamel", "Store Name": "Zagazig 5 Outlet", "title": "Store Manager", "Passcode": "11341", "role": "manager" }
];

const TASKS = [
  { id: "T01", taskBar: "Daily", category: "Attendance", task: "Attendance & Open the Store", photo: true, text: true, startTime: "09:00", deadlineTime: "09:14", responsibleTo: "All", explainEng: "Attached Updated Store Fingerprint Picture & Update Staff Shift Name", explainAr: "ارفاق صورة البصمة وتحديث مسؤلي وأفراد الشيفت الصباحي" },
  { id: "T02", taskBar: "Daily", category: "Operation", task: "Stock Matching", photo: true, text: true, startTime: "09:14", deadlineTime: "09:20", responsibleTo: "All", explainEng: "Attached Updated OH Tracker Picture VS Actual OH Picture", explainAr: "ارفاق صورة توضح الرصيد الفعلي وقيمة مسار متابعة الرصيد" },
  { id: "T03", taskBar: "Daily", category: "Performance", task: "Board Updated", photo: true, text: false, startTime: "09:20", deadlineTime: "09:25", responsibleTo: "All", explainEng: "Attached Updated Boards Picture \"MTD\"", explainAr: "ارفاق صورة للبورد بعد تحديث المبيعات إلى آخر أداء اليوم السابق" },
  { id: "T04", taskBar: "Daily", category: "Operation", task: "Save Fingerprints & Submit Shifts", photo: true, text: false, startTime: "09:25", deadlineTime: "09:30", responsibleTo: "All", explainEng: "Attached Screen Of Receive FINGERPRINTS & Screen Of Shifts Saving", explainAr: "ارفاق صورة للتأكيد على سحب البصمات واسكرين للورديات المسجلة" },
  { id: "T05", taskBar: "Daily", category: "Finnance", task: "Cash Deposite & Submit Tickets", photo: true, text: true, startTime: "09:30", deadlineTime: "10:25", responsibleTo: "All", explainEng: "Attached Cash Deposite Documents And Submit Tickets Number Or Reasons For Non-Deposit", explainAr: "ارفاق صورة من الإيداع اليومي ورقم الإيداع أو سبب عدم التنفيذ مع الرد على الميل" },
  { id: "T06", taskBar: "Daily", category: "Operation", task: "Music Turn On", photo: false, text: true, startTime: "10:25", deadlineTime: "10:30", responsibleTo: "All", explainEng: "Confirmed That Company Music Was Turned On", explainAr: "التأكيد على تشغيل الميوزك وأنها من القائمة المنصوص عليها للعمل" },
  { id: "T07", taskBar: "Daily", category: "Vm", task: "Store Photos", photo: true, text: false, startTime: "10:30", deadlineTime: "13:00", responsibleTo: "All", explainEng: "Attached Last Updated Store Photos After Preparation And Steaming", explainAr: "ارفاق صور الفرع بعد تعويض النواقص والهندلة وتنظيم الفولد والشماعات والكي" },
  { id: "T08", taskBar: "Daily", category: "Operation", task: "Shrinkage", photo: false, text: true, startTime: "13:00", deadlineTime: "13:30", responsibleTo: "All", explainEng: "Attached Screen Of Daily Shrinkage Item Mail With Status", explainAr: "ارفاق اسكرين بنتيجة الصنف المجرود مع توضيح الرصيد السيستم والفعلي" },
  { id: "T09", taskBar: "Daily", category: "Performance", task: "Team Talk Updated", photo: true, text: false, startTime: "13:30", deadlineTime: "14:00", responsibleTo: "All", explainEng: "Attached Screen Of Daily TeamTalk Updated", explainAr: "ارفاق اسكرين من التيم توك بعد تحديثه وفق أرقام تحديث DSR" },
  { id: "T10", taskBar: "Daily", category: "Attendance", task: "Night Shift Attendance", photo: false, text: true, startTime: "14:00", deadlineTime: "16:00", responsibleTo: "All", explainEng: "Submit Staff Shift Name", explainAr: "تحديث مسؤلي وأفراد الشيفت المسائي" },
  { id: "T11", taskBar: "Daily", category: "Operation", task: "Section Checklist", photo: true, text: true, startTime: "16:00", deadlineTime: "18:00", responsibleTo: "All", explainEng: "Attached Staff Section Checklist", explainAr: "ارفاق اسكرين من تشيك ليست السكاشن لكل موظف بعد المراجعة" },
  { id: "T12", taskBar: "Daily", category: "Operation", task: "Customer Date", photo: false, text: true, startTime: "22:30", deadlineTime: "01:00", responsibleTo: "All", explainEng: "Confirmed that No Customers with Fake Name", explainAr: "التأكيد على مراجعة مبيعات اليوم من الريتيل وعدم مخالفة تسجيل العملاء" },
  { id: "T13", taskBar: "Daily", category: "Finnance", task: "Visa & Cash settlement", photo: true, text: false, startTime: "22:40", deadlineTime: "01:00", responsibleTo: "All", explainEng: "Attached Daily Z reports VS All Visa Close Batch", explainAr: "ارفاق اسكرين من برنت التقفيل وباتشات الفيزا والتأكد من عدم وجود فروقات" },
  { id: "T14", taskBar: "Daily", category: "Operation", task: "Reason Code Revision", photo: false, text: true, startTime: "10:50", deadlineTime: "01:00", responsibleTo: "All", explainEng: "Confirmed That No Transaction With Wrong Reason Code", explainAr: "التأكيد على مراجعة الريزون كود وتعديل أي خطأ وإرسال ميل بالإجراء" },
  { id: "T15", taskBar: "Daily", category: "Attendance", task: "Attendance & Close the Store", photo: true, text: false, startTime: "23:00", deadlineTime: "01:00", responsibleTo: "All", explainEng: "Attached Updated Store Fingerprint Picture", explainAr: "ارفاق صورة البصمة عند إغلاق الفرع" }
];

let currentUser = null;
let selectedCategory = "ALL";
let chartMetric = "total";
let activeTab = "dashboard";
let modalPhotos = [];
const $ = (id) => document.getElementById(id);
const normalizeText = (val) => String(val || "").trim().replace(/\s+/g, " ").toLowerCase();
const normalizeId = (val) => String(val || "").trim().replace(/\s+/g, "");

function setStatus(msg, color = "#9eb3b6") {
  const box = $("loginError");
  if (!box) return;
  box.style.color = color;
  box.textContent = msg;
}

function loadSubmissions() {
  try { return JSON.parse(localStorage.getItem(OPS_CONFIG.storageKey) || "[]"); }
  catch { return []; }
}

function saveSubmissions(list) {
  try { localStorage.setItem(OPS_CONFIG.storageKey, JSON.stringify(list)); }
  catch {}
}

function compressImageFile(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const maxW = 900;
        const scale = Math.min(1, maxW / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.72));
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}

async function compressImages(files) {
  return Promise.all(Array.from(files || []).map(compressImageFile));
}

function computeStatus(startTime, deadlineTime) {
  const now = new Date();
  const nowMins = now.getHours() * 60 + now.getMinutes();
  const toMins = (str, fallback) => {
    const [h, m] = String(str || fallback).split(":").map(Number);
    return (Number.isFinite(h) ? h : 23) * 60 + (Number.isFinite(m) ? m : 59);
  };
  const startM = toMins(startTime, "00:00");
  let endM = toMins(deadlineTime, "23:59");
  if (endM < startM) endM += 24 * 60;
  const curM = nowMins < startM && endM >= 24 * 60 ? nowMins + 24 * 60 : nowMins;
  return curM <= endM ? "On Time" : "Late";
}

function getCategories() {
  return [...new Set(TASKS.map((t) => t.category))];
}

function getStores() {
  return [...new Set(USERS.filter((u) => u.role !== "admin").map((u) => u["Store Name"]).filter(Boolean))];
}

function getVisibleSubmissions() {
  const storeSel = $("storeFilter");
  const statusSel = $("statusFilter");
  const q = normalizeText($("globalSearch")?.value);
  const stores = getStores();

  if (storeSel) {
    const prev = storeSel.value;
    storeSel.innerHTML = `<option value="ALL">كل الفروع (${stores.length})</option>` + stores.map((s) => `<option value="${s}">${s}</option>`).join("");
    storeSel.value = stores.includes(prev) ? prev : "ALL";
  }

  let subs = loadSubmissions();
  if (currentUser && currentUser.role !== "admin") {
    subs = subs.filter((s) => s.storeName === currentUser["Store Name"]);
  } else if (storeSel && storeSel.value !== "ALL") {
    subs = subs.filter((s) => s.storeName === storeSel.value);
  }
  if (statusSel && statusSel.value !== "ALL") subs = subs.filter((s) => s.status === statusSel.value);
  if (selectedCategory !== "ALL") subs = subs.filter((s) => s.category === selectedCategory);
  if (q) {
    subs = subs.filter((s) => [s.storeName, s.userName, s.taskName, s.category, s.note].some((v) => normalizeText(v).includes(q)));
  }
  return subs;
}

function renderTaskBars() {
  const cats = getCategories();
  const scopeSubs = currentUser && currentUser.role !== "admin"
    ? loadSubmissions().filter((s) => s.storeName === currentUser["Store Name"])
    : loadSubmissions();
  const doneIds = new Set(scopeSubs.map((s) => s.taskId));

  if ($("activeTaskBarTitle")) $("activeTaskBarTitle").textContent = OPS_CONFIG.taskBarTitle;
  if ($("sidebarTaskBarTitle")) $("sidebarTaskBarTitle").textContent = `TASK BAR · ${OPS_CONFIG.taskBarTitle.toUpperCase()}`;
  if ($("taskProgressBadge")) $("taskProgressBadge").textContent = `${doneIds.size} / ${TASKS.length} Done`;

  if ($("categoryTabs")) {
    $("categoryTabs").innerHTML = ["ALL", ...cats].map((c) => `
      <button type="button" class="cat-tab ${selectedCategory === c ? "active" : ""}" data-cat="${c}">
        ${c === "ALL" ? `All (${TASKS.length})` : `${c} (${TASKS.filter((t) => t.category === c).length})`}
      </button>
    `).join("");
  }

  if ($("sidebarCategoryList")) {
    $("sidebarCategoryList").innerHTML = cats.map((c) => `
      <button type="button" class="sidebar-cat-btn ${selectedCategory === c ? "active" : ""}" data-cat="${c}">
        <span>${c}</span>
        <span>${TASKS.filter((t) => t.category === c).length}</span>
      </button>
    `).join("");
  }

  document.querySelectorAll("[data-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedCategory = btn.dataset.cat;
      renderTaskBars();
      renderTaskItems();
      renderSubmissionsTable();
      if (currentUser?.role === "admin") renderAdminMetrics();
    });
  });
}

function renderTaskItems() {
  const wrap = $("taskItemsList");
  if (!wrap || !currentUser) return;
  const q = normalizeText($("globalSearch")?.value);
  const scopeSubs = currentUser.role !== "admin"
    ? loadSubmissions().filter((s) => s.storeName === currentUser["Store Name"])
    : loadSubmissions();

  let list = selectedCategory === "ALL" ? TASKS : TASKS.filter((t) => t.category === selectedCategory);
  if (q) list = list.filter((t) => [t.id, t.category, t.task, t.explainAr, t.explainEng].some((v) => normalizeText(v).includes(q)));

  const catIcons = { Attendance: "🕒", Operation: "⚙️", Performance: "📈", Finnance: "💳", Vm: "🛍️" };
  const cloudUploadSvg = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/><path d="M12 12v6"/><path d="m9.5 14.5 2.5-2.5 2.5 2.5"/></svg>`;
  const submitCheckSvg = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg>`;

  wrap.innerHTML = list.map((t) => {
    const lastSub = scopeSubs.find((s) => s.taskId === t.id);
    const previewSrc = lastSub?.photos?.[0] || "";
    const icon = catIcons[t.category] || "📋";

    return `
      <form class="task-item-card ${lastSub ? "done" : ""}" data-task-id="${t.id}">
        <label class="task-thumb-box" title="${t.photo ? "إرفاق صورة أو أكثر (إلزامي)" : "إرفاق صورة أو أكثر (اختياري)"}">
          ${previewSrc ? `<img src="${previewSrc}" alt="${t.task}" />` : `<span class="task-thumb-icon">${icon}</span><span>${t.category}</span>`}
          ${lastSub?.photos?.length ? `<span class="task-thumb-badge">${lastSub.photos.length} صور</span>` : ""}
          <input type="file" name="photos" accept="image/*" multiple hidden />
        </label>

        <div class="task-card-body">
          <div>
            <h3 class="task-item-title">${t.task}</h3>
            <div class="task-explains">
              <p class="explain-ar">${t.explainAr}</p>
              <p class="explain-eng">${t.explainEng}</p>
            </div>
          </div>

          <div class="task-inline-controls">
            <label class="split-action-btn" title="${t.photo ? "Add Photos (Required)" : "Add Photos (Optional)"}">
              <span class="split-btn-text file-count-label">Add Pic</span>
              <span class="split-btn-icon">${cloudUploadSvg}</span>
              <input type="file" name="photos_alt" accept="image/*" multiple />
            </label>
            <input type="text" name="note" placeholder="${t.text ? "اكتب التأكيد / النص (إلزامي)..." : "ملاحظات إضافية (اختياري)..."}" />
          </div>
          <span class="task-msg">${lastSub ? `✓ Done ${lastSub.submittedAt} (${lastSub.status})` : ""}</span>
        </div>

        <div class="task-card-side">
          <div class="task-side-meta">
            <div class="task-time-price">${t.startTime} - ${t.deadlineTime}</div>
            <span class="task-mini-pill ${t.photo ? "req" : ""}">${t.photo ? "Photo Req" : "Photo Opt"}</span>
            <span class="task-mini-pill ${t.text ? "req" : ""}">${t.text ? "Text Req" : "Text Opt"}</span>
          </div>
          <button type="submit" class="split-action-btn">
            <span class="split-btn-text">Submit</span>
            <span class="split-btn-icon">${submitCheckSvg}</span>
          </button>
        </div>
      </form>
    `;
  }).join("");

  wrap.querySelectorAll(".task-item-card").forEach((form) => {
    const thumbInput = form.querySelector('input[name="photos"]');
    const altInput = form.querySelector('input[name="photos_alt"]');
    const countLabel = form.querySelector(".file-count-label");
    const thumbBox = form.querySelector(".task-thumb-box");
    let selectedFiles = [];

    const updatePreview = (files) => {
      selectedFiles = Array.from(files || []);
      if (countLabel) countLabel.textContent = selectedFiles.length ? `Add Pic (${selectedFiles.length})` : "Add Pic";
      if (selectedFiles[0] && thumbBox) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const existingImg = thumbBox.querySelector("img");
          if (existingImg) existingImg.src = e.target.result;
          else thumbBox.insertAdjacentHTML("afterbegin", `<img src="${e.target.result}" alt="preview" />`);
        };
        reader.readAsDataURL(selectedFiles[0]);
      }
    };

    thumbInput?.addEventListener("change", () => updatePreview(thumbInput.files));
    altInput?.addEventListener("change", () => updatePreview(altInput.files));

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const task = TASKS.find((x) => x.id === form.dataset.taskId);
      if (!task) return;

      const note = form.querySelector('input[name="note"]').value.trim();
      const msgEl = form.querySelector(".task-msg");

      if (task.photo && selectedFiles.length === 0) {
        msgEl.style.color = "#fecaca";
        msgEl.textContent = "هذه المهمة تتطلب صورة واحدة على الأقل.";
        return;
      }
      if (task.text && !note) {
        msgEl.style.color = "#fecaca";
        msgEl.textContent = "هذه المهمة تتطلب إدخال نص.";
        return;
      }

      const photos = await compressImages(selectedFiles);
      const record = {
        id: Date.now(), taskId: task.id, taskBar: task.taskBar, category: task.category, taskName: task.task,
        startTime: task.startTime, deadlineTime: task.deadlineTime, storeName: currentUser["Store Name"],
        userName: currentUser["User Name"], submittedAt: new Date().toTimeString().slice(0, 5),
        status: computeStatus(task.startTime, task.deadlineTime), note, photos
      };

      const all = loadSubmissions();
      all.unshift(record);
      saveSubmissions(all);

      renderTaskBars();
      renderTaskItems();
      renderSubmissionsTable();
      if (currentUser.role === "admin") renderAdminMetrics();
    });
  });
}

function renderPhotoCell(photos, recordId) {
  if (!photos || !photos.length) return "—";
  return `<button type="button" class="view-photo-btn" data-sub-id="${recordId}">عرض (${photos.length})</button>`;
}

function renderSubmissionsTable() {
  const subs = getVisibleSubmissions();
  if ($("rowsCountLabel")) $("rowsCountLabel").textContent = `${subs.length} rows`;
  if ($("submissionsBody")) {
    $("submissionsBody").innerHTML = subs.map((s) => `
      <tr>
        <td>${s.storeName}</td><td>${s.userName}</td><td>${s.taskName}</td><td>${s.category}</td>
        <td>${s.startTime} - ${s.deadlineTime}</td><td>${s.submittedAt}</td>
        <td class="${s.status === "On Time" ? "badge-ok" : "badge-late"}">${s.status}</td>
        <td>${renderPhotoCell(s.photos, s.id)}</td><td>${s.note || "—"}</td>
      </tr>
    `).join("") || `<tr><td colspan="9">لا توجد تسليمات بعد.</td></tr>`;
  }
}

function renderOverviewChart(subs) {
  const wrap = $("overviewChartWrap");
  if (!wrap) return;
  const slots = ["09:00", "11:00", "13:00", "15:00", "18:00", "21:00", "01:00"];
  const values = slots.map((slot) => {
    const h = Number(slot.split(":")[0]);
    const m = subs.filter((s) => Number(String(s.submittedAt || "0").split(":")[0]) === h);
    if (chartMetric === "ontime") return m.filter((s) => s.status === "On Time").length;
    if (chartMetric === "late") return m.filter((s) => s.status === "Late").length;
    return m.length;
  });

  const maxV = Math.max(5, ...values);
  const w = 720, h = 250, padL = 36, padR = 16, padT = 18, padB = 34;
  const plotW = w - padL - padR, plotH = h - padT - padB;
  const pts = values.map((v, i) => [padL + (i / (slots.length - 1)) * plotW, padT + plotH - (v / maxV) * plotH]);
  const linePath = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
  const areaPath = `${linePath} L${pts[pts.length - 1][0].toFixed(1)},${(padT + plotH).toFixed(1)} L${pts[0][0].toFixed(1)},${(padT + plotH).toFixed(1)} Z`;

  wrap.innerHTML = `
    <svg viewBox="0 0 ${w} ${h}">
      <defs><linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#16a34a" stop-opacity="0.24" /><stop offset="100%" stop-color="#16a34a" stop-opacity="0.01" /></linearGradient></defs>
      ${[0, 0.5, 1].map((t) => {
        const y = padT + plotH * (1 - t);
        return `<line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="#e2e8f0" stroke-dasharray="4 4" /><text x="${padL - 8}" y="${y + 4}" text-anchor="end" fill="#64748b" font-size="11">${Math.round(maxV * t)}</text>`;
      }).join("")}
      <path d="${areaPath}" fill="url(#areaGrad)" />
      <path d="${linePath}" fill="none" stroke="#16a34a" stroke-width="3" stroke-linecap="round" />
      ${pts.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#16a34a" /><text x="${p[0]}" y="${h - 10}" text-anchor="middle" fill="#64748b" font-size="11">${slots[i]}</text>`).join("")}
    </svg>
  `;
}

function renderDonutAndGoals(subs) {
  const stores = getStores();
  const palette = ["#16a34a", "#0d9488", "#2563eb", "#7c3aed"];
  const counts = stores.map((st) => ({
    store: st, staff: USERS.filter((u) => u["Store Name"] === st).length,
    done: new Set(subs.filter((s) => s.storeName === st).map((s) => s.taskId)).size
  }));
  const top4 = counts.slice(0, 4);
  const totalStaff = Math.max(1, USERS.filter((u) => u.role !== "admin").length);
  const r = 46, c = 2 * Math.PI * r;
  let offset = 0;

  const circles = top4.map((item, i) => {
    const dash = (item.staff / totalStaff) * c;
    const seg = `<circle cx="66" cy="66" r="${r}" fill="none" stroke="${palette[i]}" stroke-width="16" stroke-dasharray="${dash} ${c}" stroke-dashoffset="${-offset}" />`;
    offset += dash;
    return seg;
  }).join("");

  if ($("donutChartWrap")) {
    $("donutChartWrap").innerHTML = `<svg viewBox="0 0 132 132"><circle cx="66" cy="66" r="${r}" fill="none" stroke="#e2e8f0" stroke-width="16" />${circles}<text x="66" y="63" text-anchor="middle" font-size="18" font-weight="800" fill="#0f172a">${USERS.length - 1}</text><text x="66" y="79" text-anchor="middle" font-size="10" fill="#64748b">Staff</text></svg>`;
  }
  if ($("donutLegend")) $("donutLegend").innerHTML = top4.map((item, i) => `<li><span><i class="dot" style="background:${palette[i]}"></i>${item.store}</span><strong>${item.staff}</strong></li>`).join("");
  if ($("goalsList")) {
    $("goalsList").innerHTML = top4.map((item) => {
      const pct = Math.min(100, Math.round((item.done / TASKS.length) * 100));
      return `<div><div class="goal-row-head"><span>${item.store}</span><span>${pct}% (${item.done}/${TASKS.length})</span></div><div class="goal-bar"><div class="goal-fill" style="width:${pct}%"></div></div></div>`;
    }).join("");
  }
}

function renderAdminMetrics() {
  const subs = getVisibleSubmissions();
  if ($("kpiTotal")) $("kpiTotal").textContent = subs.length;
  if ($("kpiOnTime")) $("kpiOnTime").textContent = subs.filter((s) => s.status === "On Time").length;
  if ($("kpiLate")) $("kpiLate").textContent = subs.filter((s) => s.status === "Late").length;
  renderOverviewChart(subs);
  renderDonutAndGoals(subs);
}

function applyTabVisibility() {
  const isAdmin = currentUser?.role === "admin";
  $("adminDashboardSection")?.classList.toggle("hidden", !(isAdmin && activeTab === "dashboard"));
  $("tasksSection")?.classList.toggle("hidden", !(activeTab === "tasks" || (!isAdmin && activeTab === "dashboard")));
  $("submissionsPanel")?.classList.toggle("hidden", activeTab === "branches" || activeTab === "staff");

  const dirPanel = $("directoryPanel");
  if (!dirPanel) return;
  if (activeTab === "branches") {
    const stores = getStores();
    dirPanel.classList.remove("hidden");
    $("directoryTitle").textContent = "Sharqia Branches";
    $("directoryMeta").textContent = `${stores.length} stores`;
    $("directoryHead").innerHTML = `<tr><th>Store</th><th>Team Size</th></tr>`;
    $("directoryBody").innerHTML = stores.map((st) => `<tr><td>${st}</td><td>${USERS.filter((u) => u["Store Name"] === st).length}</td></tr>`).join("");
  } else if (activeTab === "staff") {
    dirPanel.classList.remove("hidden");
    $("directoryTitle").textContent = "Man Power Directory";
    $("directoryMeta").textContent = `${USERS.length} users`;
    $("directoryHead").innerHTML = `<tr><th>ID</th><th>Name</th><th>Store</th><th>Title</th><th>Role</th></tr>`;
    $("directoryBody").innerHTML = USERS.map((u) => `<tr><td>${u.Id}</td><td>${u["User Name"]}</td><td>${u["Store Name"]}</td><td>${u.title}</td><td>${u.role}</td></tr>`).join("");
  } else {
    dirPanel.classList.add("hidden");
  }
}

function exportCsv() {
  const subs = getVisibleSubmissions();
  const headers = ["Store", "User", "TaskBar", "Category", "Task", "StartTime", "DeadlineTime", "SubmittedAt", "Status", "PhotosCount", "Note"];
  const rows = subs.map((s) => [s.storeName, s.userName, s.taskBar, s.category, s.taskName, s.startTime, s.deadlineTime, s.submittedAt, s.status, (s.photos || []).length, s.note || ""]);
  const csv = "\uFEFF" + [headers, ...rows].map((r) => r.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `sharqia-daily-tasks-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function enterApp(user) {
  currentUser = user;
  activeTab = "dashboard";
  selectedCategory = "ALL";
  $("loginView")?.classList.add("hidden");
  $("appView")?.classList.remove("hidden");

  try {
    const initials = String(user["User Name"] || "TT").split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase();
    if ($("userInitials")) $("userInitials").textContent = initials;
    if ($("sessionMeta")) $("sessionMeta").textContent = user["User Name"];
    if ($("sessionSub")) $("sessionSub").textContent = `${user["Store Name"]} • ${user["title"]}`;
    if ($("navUsersCount")) $("navUsersCount").textContent = USERS.length;
    if ($("navStoresCount")) $("navStoresCount").textContent = getStores().length;
    if ($("navTasksCount")) $("navTasksCount").textContent = TASKS.length;
    if ($("pageTitle")) $("pageTitle").textContent = user.role === "admin" ? "Dashboard" : user["Store Name"];
    if ($("pageSubtitle")) $("pageSubtitle").textContent = `${user["User Name"]} • ${user["title"]}`;
    $("storeFilter")?.classList.toggle("hidden", user.role !== "admin");

    document.querySelectorAll(".nav-item").forEach((b) => b.classList.toggle("active", b.dataset.tab === "dashboard"));

    renderTaskBars();
    renderTaskItems();
    renderSubmissionsTable();
    if (user.role === "admin") renderAdminMetrics();
    applyTabVisibility();
  } catch (err) {
    console.error(err);
  }
}

function attemptLogin() {
  const idRaw = $("employeeId")?.value || "";
  const codeRaw = $("passcode")?.value || "";
  const idNorm = normalizeId(idRaw);
  const nameNorm = normalizeText(idRaw);
  const codeNorm = normalizeId(codeRaw);

  if (!idNorm || !codeNorm) {
    return setStatus("اكتب Employee ID وكلمة المرور.", "#fca5a5");
  }

  const user = USERS.find((u) => {
    const matchId = normalizeId(u.Id) === idNorm || normalizeText(u["User Name"]) === nameNorm;
    return matchId && normalizeId(u.Passcode) === codeNorm;
  });

  if (!user) {
    return setStatus("بيانات الدخول غير صحيحة. جرّب Admin (9471) أو Abo Kbir 2.", "#fca5a5");
  }

  setStatus("", "#9eb3b6");
  enterApp(user);
}

document.addEventListener("DOMContentLoaded", () => {
  setStatus(`${USERS.length} مستخدم • ${TASKS.length} مهمة يومية جاهزة`, "#9eb3b6");

  const updateClock = () => {
    if ($("liveClock")) $("liveClock").textContent = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  };
  updateClock();
  setInterval(updateClock, 30000);

  $("collapseSidebar")?.addEventListener("click", () => $("sidebar")?.classList.toggle("collapsed"));

  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeTab = btn.dataset.tab;
      document.querySelectorAll(".nav-item").forEach((b) => b.classList.toggle("active", b.dataset.tab === activeTab));
      applyTabVisibility();
      if (activeTab === "submissions") $("submissionsPanel")?.scrollIntoView({ behavior: "smooth" });
      if (currentUser?.role === "admin") renderAdminMetrics();
    });
  });

  document.querySelectorAll("#chartMetricTabs .seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#chartMetricTabs .seg-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      chartMetric = btn.dataset.metric;
      renderOverviewChart(getVisibleSubmissions());
    });
  });

  $("quickTaskBtn")?.addEventListener("click", () => {
    if (!currentUser) return;
    activeTab = "tasks";
    document.querySelectorAll(".nav-item").forEach((b) => b.classList.toggle("active", b.dataset.tab === "tasks"));
    applyTabVisibility();
    renderTaskItems();
  });

  $("topExportBtn")?.addEventListener("click", exportCsv);
  $("globalSearch")?.addEventListener("input", () => {
    renderTaskItems();
    renderSubmissionsTable();
    if (currentUser?.role === "admin") renderAdminMetrics();
  });
  $("storeFilter")?.addEventListener("change", () => {
    renderSubmissionsTable();
    if (currentUser?.role === "admin") renderAdminMetrics();
  });
  $("statusFilter")?.addEventListener("change", () => {
    renderSubmissionsTable();
    if (currentUser?.role === "admin") renderAdminMetrics();
  });

  $("togglePass")?.addEventListener("click", () => {
    const inp = $("passcode");
    if (inp) inp.type = inp.type === "password" ? "text" : "password";
  });

  document.querySelectorAll("[data-demo]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const [id, code] = btn.dataset.demo.split("|");
      if ($("employeeId")) $("employeeId").value = id;
      if ($("passcode")) $("passcode").value = code;
      attemptLogin();
    });
  });

  $("loginForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    attemptLogin();
  });

  $("loginSubmitBtn")?.addEventListener("click", () => {
    attemptLogin();
  });

  $("logoutBtn")?.addEventListener("click", () => {
    currentUser = null;
    $("appView")?.classList.add("hidden");
    $("loginView")?.classList.remove("hidden");
    $("loginForm")?.reset();
  });

  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".view-photo-btn");
    if (!btn) return;
    const rec = loadSubmissions().find((s) => String(s.id) === String(btn.dataset.subId));
    modalPhotos = rec?.photos || [];
    if (!modalPhotos.length) return;
    $("modalImg").src = modalPhotos[0];
    $("modalThumbs").innerHTML = modalPhotos.map((src, i) => `<button type="button" class="thumb-btn" data-idx="${i}">صورة ${i + 1}</button>`).join("");
    $("modalThumbs").querySelectorAll(".thumb-btn").forEach((tb) => {
      tb.addEventListener("click", () => { $("modalImg").src = modalPhotos[Number(tb.dataset.idx)]; });
    });
    $("photoModal")?.classList.remove("hidden");
  });

  $("closeModal")?.addEventListener("click", () => $("photoModal")?.classList.add("hidden"));
});