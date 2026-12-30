(() => {
  "use strict";

  const OPS_CONFIG = {
    themeKey: "tt_ops_theme_v1",
    firestore: {
      enabled: true,
      collection: "ops_submissions",
      config: {
        apiKey: "AIzaSyB7d9b94vzngCvoiHuumE8GCdaLVu-EtXM",
        authDomain: "townteam-opsfollow.firebaseapp.com",
        projectId: "townteam-opsfollow",
        storageBucket: "townteam-opsfollow.firebasestorage.app",
        messagingSenderId: "540492546063",
        appId: "1:540492546063:web:e6a13bc53667d78534637a",
        measurementId: "G-Z20MF6F14J"
      }
    }
  };

  const BRANCHES = [
    "Town Zagazig 1",
    "Town Zagazig 2",
    "Town Zagazig 3",
    "Town Zagazig Mall",
    "Town Faqous",
    "Town Kafr Saqr",
    "Town Diarb Negm",
    "Town Abu Kabir",
    "Town Minya Al Qamh 1",
    "Town Minya Al Qamh 2"
  ];

  const USERS = [
    { id: "9471", pass: "9471", name: "Belal Ahmed (Admin)", role: "admin", storeName: "ALL" },
    { id: "12185", pass: "12185", name: "Zagazig 1 Manager", role: "manager", storeName: "Town Zagazig 1" },
    { id: "12186", pass: "12186", name: "Zagazig 2 Manager", role: "manager", storeName: "Town Zagazig 2" },
    { id: "12187", pass: "12187", name: "Zagazig 3 Manager", role: "manager", storeName: "Town Zagazig 3" },
    { id: "12188", pass: "12188", name: "Zagazig Mall Manager", role: "manager", storeName: "Town Zagazig Mall" },
    { id: "12189", pass: "12189", name: "Faqous Manager", role: "manager", storeName: "Town Faqous" },
    { id: "12190", pass: "12190", name: "Kafr Saqr Manager", role: "manager", storeName: "Town Kafr Saqr" },
    { id: "12191", pass: "12191", name: "Diarb Negm Manager", role: "manager", storeName: "Town Diarb Negm" },
    { id: "12192", pass: "12192", name: "Abu Kabir Manager", role: "manager", storeName: "Town Abu Kabir" },
    { id: "12193", pass: "12193", name: "Minya Al Qamh 1 Manager", role: "manager", storeName: "Town Minya Al Qamh 1" },
    { id: "12194", pass: "12194", name: "Minya Al Qamh 2 Manager", role: "manager", storeName: "Town Minya Al Qamh 2" }
  ];

  const TASKS = [
    // DAILY TASKS
    { id: "D01", bar: "Daily", category: "Daily", name: "Morning Opening & Store Ready", startTime: "09:00", deadlineTime: "10:00", type: "choice" },
    { id: "D02", bar: "Daily", category: "Daily", name: "Shrinkage", startTime: "09:00", deadlineTime: "12:00", type: "choice" },
    { id: "D03", bar: "Daily", category: "Daily", name: "Operation Checklist", startTime: "09:00", deadlineTime: "13:50", type: "choice" },
    { id: "D04", bar: "Daily", category: "Daily", name: "Team Talk Updated", startTime: "09:00", deadlineTime: "14:00", type: "choice" },
    { id: "D05", bar: "Daily", category: "Daily", name: "Audit Checklist", startTime: "09:00", deadlineTime: "15:50", type: "choice" },
    { id: "D06", bar: "Daily", category: "Daily", name: "Night Shift Attendance", startTime: "15:30", deadlineTime: "16:14", type: "choice" },
    { id: "D07", bar: "Daily", category: "Daily", name: "Attendance & Close the Store", startTime: "", deadlineTime: "", type: "choice" },

    // SECTION CHECKLIST
    { id: "S01", bar: "Checklists", category: "Sections", name: "Section Checklist", startTime: "16:00", deadlineTime: "18:00", type: "section" },

    // WEEKLY (MANAGERS)
    { id: "W01", bar: "Weekly", category: "Weekly", name: "Product Performance & Requirement Request", startTime: "09:00", deadlineTime: "18:00", type: "choice" },
    { id: "W02", bar: "Weekly", category: "Weekly", name: "Transfer Review", startTime: "09:00", deadlineTime: "18:00", type: "choice" },
    { id: "W03", bar: "Weekly", category: "Weekly", name: "Maintenance Updated", startTime: "09:00", deadlineTime: "18:00", type: "choice" },
    { id: "W04", bar: "Weekly", category: "Weekly", name: "Associate Reports + Exchange from Groups", startTime: "09:00", deadlineTime: "18:00", type: "choice" },
    { id: "W05", bar: "Weekly", category: "Weekly", name: "Stock Preparations", startTime: "09:00", deadlineTime: "18:00", type: "choice" },
    { id: "W07", bar: "Weekly", category: "Weekly", name: "Man-Power Updated (15 Rows)", startTime: "09:00", deadlineTime: "18:00", type: "manpower" }
  ];

  // STATE
  let currentUser = null;
  let activeTab = "tasks";
  let activeTaskBar = "Daily";
  let expandedGroups = { Daily: true, Weekly: true };
  let firestoreDb = null;
  let remoteSubmissions = [];
  let unsubscribeSnapshot = null;

  const $ = (id) => document.getElementById(id);

  function getTodayIsoDate() {
    const d = new Date();
    const off = d.getTimezoneOffset() * 60000;
    return new Date(d.getTime() - off).toISOString().slice(0, 10);
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function isAdminUser(user) {
    return user && user.role === "admin";
  }

  function setSyncBadge(text) {
    const el = $("syncBadge");
    if (el) el.textContent = text;
  }

  function initFirestore() {
    if (firestoreDb) return firestoreDb;
    const cfg = OPS_CONFIG.firestore;
    if (!cfg?.enabled || typeof window.firebase === "undefined") {
      setSyncBadge("Firestore: SDK Missing");
      return null;
    }
    try {
      if (!window.firebase.apps.length) {
        window.firebase.initializeApp(cfg.config);
      }
      firestoreDb = window.firebase.firestore();
      setSyncBadge("Firestore: Connected");
      return firestoreDb;
    } catch (err) {
      console.error("Firebase init error:", err);
      setSyncBadge("Firestore: Error");
      return null;
    }
  }

  function buildDocId(record) {
    const empPart =
      record.taskBar === "Checklists" && record.category === "Sections"
        ? record.reviewedEmpId || record.reviewedEmpName || "emp"
        : "main";
    return `${record.storeName || "store"}__${record.date || ""}__${record.taskBar || "Daily"}__${record.taskId || ""}__${empPart}`
      .replace(/[^a-zA-Z0-9_-]/g, "_")
      .slice(0, 140);
  }

  function computeStatus(task, submittedTimeStr) {
    if (!task.deadlineTime) return "On Time";
    return submittedTimeStr <= task.deadlineTime ? "On Time" : "Late";
  }

  function getCurrentTimeHHMM() {
    const now = new Date();
    return `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  }

  function startRealtimeListener() {
    const db = initFirestore();
    if (!db) return;
    if (unsubscribeSnapshot) {
      unsubscribeSnapshot();
      unsubscribeSnapshot = null;
    }

    const selectedDate = $("dateFilter")?.value || getTodayIsoDate();
    setSyncBadge("Firestore: Syncing...");

    unsubscribeSnapshot = db
      .collection(OPS_CONFIG.firestore.collection)
      .where("date", "==", selectedDate)
      .onSnapshot(
        (snapshot) => {
          remoteSubmissions = snapshot.docs
            .map((doc) => ({ docId: doc.id, ...doc.data() }))
            .sort((a, b) => (Number(b.id) || 0) - (Number(a.id) || 0));
          setSyncBadge(`Firestore: Live (${remoteSubmissions.length})`);
          renderAll();
        },
        (err) => {
          console.error("Firestore listener error:", err);
          setSyncBadge("Firestore: Read Error");
        }
      );
  }

  async function saveRecordToFirestore(record) {
    const db = initFirestore();
    if (!db) return false;
    const docId = buildDocId(record);
    const payload = {
      ...record,
      docId,
      updatedAt: new Date().toISOString()
    };
    setSyncBadge("Firestore: Saving...");
    try {
      await db
        .collection(OPS_CONFIG.firestore.collection)
        .doc(docId)
        .set(payload, { merge: true });
      setSyncBadge("Firestore: Saved");
      return true;
    } catch (err) {
      console.error("Firestore write error:", err);
      setSyncBadge("Firestore: Save Error");
      return false;
    }
  }

  function getFilteredSubmissions() {
    const selectedDate = $("dateFilter")?.value || getTodayIsoDate();
    const storeVal = isAdminUser(currentUser)
      ? $("storeFilter")?.value || "ALL"
      : currentUser?.storeName || "";

    return remoteSubmissions.filter((item) => {
      if (item.date !== selectedDate) return false;
      if (storeVal !== "ALL" && item.storeName !== storeVal) return false;
      return true;
    });
  }

  // THEME
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(OPS_CONFIG.themeKey, theme);
    } catch (_) {}
  }

  function initTheme() {
    let saved = "light";
    try {
      saved = localStorage.getItem(OPS_CONFIG.themeKey) || "light";
    } catch (_) {}
    applyTheme(saved);
  }

  // UI POPULATION
  function populateBranchSelects() {
    const storeSel = $("storeFilter");
    const adminSel = $("adminBranchSlicer");
    const options = [`<option value="ALL">All Branches (${BRANCHES.length})</option>`]
      .concat(BRANCHES.map((b) => `<option value="${escapeHtml(b)}">${escapeHtml(b)}</option>`))
      .join("");
    if (storeSel) storeSel.innerHTML = options;
    if (adminSel) adminSel.innerHTML = options;
  }

  function renderNavTabs() {
    const container = $("navTabsContainer");
    if (!container) return;
    const tabs = [];
    if (isAdminUser(currentUser)) {
      tabs.push({ id: "dashboard", label: "Dashboard" });
      tabs.push({ id: "associate", label: "Associate Review" });
      tabs.push({ id: "submissions", label: "Submissions" });
    } else {
      tabs.push({ id: "tasks", label: "Tasks" });
      tabs.push({ id: "submissions", label: "Submissions" });
    }

    if (!tabs.some((t) => t.id === activeTab)) {
      activeTab = tabs[0].id;
    }

    container.innerHTML = tabs
      .map(
        (t) =>
          `<button class="nav-btn ${activeTab === t.id ? "active" : ""}" data-tab="${t.id}" type="button">${t.label}</button>`
      )
      .join("");

    container.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTab = btn.dataset.tab;
        applyTabVisibility();
        renderAll();
      });
    });
  }

  function applyTabVisibility() {
    $("tabTasks").hidden = activeTab !== "tasks";
    $("tabSubmissions").hidden = activeTab !== "submissions";
    $("tabDashboard").hidden = activeTab !== "dashboard";
    $("tabAssociateReview").hidden = activeTab !== "associate";
    $("taskBarSidebarWrap").hidden = isAdminUser(currentUser);
    $("storeFilterWrap").hidden = !isAdminUser(currentUser);
  }

  function renderTaskBarsSidebar() {
    const tree = $("taskBarsTree");
    if (!tree || isAdminUser(currentUser)) return;

    const groups = [
      { key: "Daily", label: "Daily Tasks" },
      { key: "Weekly", label: "Weekly (Managers)" }
    ];

    tree.innerHTML = groups
      .map((g) => {
        const isOpen = !!expandedGroups[g.key];
        const items =
          g.key === "Daily"
            ? [
                { bar: "Daily", label: "Daily Operations" },
                { bar: "Checklists", label: "Section Checklist" }
              ]
            : [{ bar: "Weekly", label: "Weekly Planning" }];

        return `
          <div class="tree-group">
            <button type="button" class="tree-btn tree-toggle" data-toggle-group="${g.key}">
              <span>${g.label}</span>
              <span>${isOpen ? "−" : "+"}</span>
            </button>
            ${
              isOpen
                ? `<div class="tree-children">
                    ${items
                      .map(
                        (it) =>
                          `<button type="button" class="tree-btn ${activeTaskBar === it.bar ? "active" : ""}" data-bar="${it.bar}">${it.label}</button>`
                      )
                      .join("")}
                  </div>`
                : ""
            }
          </div>
        `;
      })
      .join("");

    tree.querySelectorAll("[data-toggle-group]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const k = btn.dataset.toggleGroup;
        expandedGroups[k] = !expandedGroups[k];
        renderTaskBarsSidebar();
      });
    });

    tree.querySelectorAll("[data-bar]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTaskBar = btn.dataset.bar;
        activeTab = "tasks";
        applyTabVisibility();
        renderTaskBarsSidebar();
        renderTaskItems();
      });
    });
  }

  function updateTopDonut() {
    const subs = getFilteredSubmissions();
    const totalExpected = isAdminUser(currentUser)
      ? BRANCHES.length * TASKS.length
      : TASKS.length;
    const pct = totalExpected > 0 ? Math.min(100, Math.round((subs.length / totalExpected) * 100)) : 0;
    const seg = $("topDonutSegment");
    const lbl = $("topDonutLabel");
    if (seg) seg.setAttribute("stroke-dasharray", `${pct} ${100 - pct}`);
    if (lbl) lbl.textContent = `${pct}%`;
  }

  function renderTaskItems() {
    const container = $("taskItemsContainer");
    if (!container || isAdminUser(currentUser)) return;

    const list = TASKS.filter((t) => t.bar === activeTaskBar);
    const barNames = {
      Daily: "Daily Operations",
      Checklists: "Section Checklist (16:00 – 18:00)",
      Weekly: "Weekly (Managers)"
    };
    $("activeTaskBarTitle").textContent = barNames[activeTaskBar] || activeTaskBar;
    $("activeTaskBarMeta").textContent = `${currentUser.storeName} · ${$("dateFilter").value}`;

    const subs = getFilteredSubmissions();

    container.innerHTML = list
      .map((task) => {
        const existing = subs.find((s) => s.taskId === task.id && s.storeName === currentUser.storeName);
        const deadlineText = task.deadlineTime ? `${task.startTime || "09:00"} – ${task.deadlineTime}` : "No deadline";

        if (task.type === "manpower") {
          const rows = Array.isArray(existing?.structuredMeta?.rows)
            ? existing.structuredMeta.rows
            : Array.from({ length: 15 }, (_, i) => ({ idx: i + 1, role: "", name: "", shift: "" }));
          return `
            <div class="task-card" style="grid-column: 1 / -1;">
              <div class="task-card-header">
                <div>
                  <div class="task-title">${escapeHtml(task.name)}</div>
                  <div class="task-meta">Deadline: ${deadlineText}</div>
                </div>
                <span class="status-pill ${existing ? "ok" : ""}">${existing ? "Submitted" : "Pending"}</span>
              </div>
              <div class="inline-grid">
                <table>
                  <thead><tr><th>#</th><th>Role</th><th>Employee Name</th><th>Shift</th></tr></thead>
                  <tbody>
                    ${rows
                      .map(
                        (r, i) => `
                        <tr>
                          <td>${i + 1}</td>
                          <td><input data-mp-row="${i}" data-mp-col="role" value="${escapeHtml(r.role || "")}" placeholder="Role" /></td>
                          <td><input data-mp-row="${i}" data-mp-col="name" value="${escapeHtml(r.name || "")}" placeholder="Name" /></td>
                          <td><input data-mp-row="${i}" data-mp-col="shift" value="${escapeHtml(r.shift || "")}" placeholder="AM/PM" /></td>
                        </tr>`
                      )
                      .join("")}
                  </tbody>
                </table>
              </div>
              <div class="card-actions">
                <button type="button" class="btn-submit" data-submit-manpower="${task.id}">Submit</button>
              </div>
            </div>
          `;
        }

        return `
          <form class="task-card" data-task-form="${task.id}">
            <div class="task-card-header">
              <div>
                <div class="task-title">${escapeHtml(task.name)}</div>
                <div class="task-meta">${escapeHtml(task.id)} · Deadline: ${deadlineText}</div>
              </div>
              <span class="status-pill ${existing ? (existing.status === "Late" ? "late" : "ok") : ""}">
                ${existing ? escapeHtml(existing.status) : "Pending"}
              </span>
            </div>

            ${
              task.type === "section"
                ? `
                  <input name="empId" placeholder="Employee ID" value="${escapeHtml(existing?.reviewedEmpId || "")}" required />
                  <input name="empName" placeholder="Employee Name" value="${escapeHtml(existing?.reviewedEmpName || "")}" required />
                `
                : ""
            }

            <select name="choice" required>
              <option value="Done" ${existing?.choice === "Done" ? "selected" : ""}>Done</option>
              <option value="In Progress" ${existing?.choice === "In Progress" ? "selected" : ""}>In Progress</option>
              <option value="Didn't" ${existing?.choice === "Didn't" ? "selected" : ""}>Didn't</option>
            </select>

            <textarea name="note" rows="2" placeholder="Notes (required if Didn't)">${escapeHtml(existing?.note || "")}</textarea>

            <div class="card-actions">
              <button type="submit" class="btn-submit">Submit</button>
            </div>
          </form>
        `;
      })
      .join("");

    // Bind standard task forms
    container.querySelectorAll("[data-task-form]").forEach((form) => {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const taskId = form.dataset.taskForm;
        const task = TASKS.find((t) => t.id === taskId);
        if (!task) return;

        const choice = form.choice.value;
        const note = form.note.value.trim();
        if (choice === "Didn't" && !note) {
          alert("Notes are required when selecting Didn't.");
          return;
        }

        const timeNow = getCurrentTimeHHMM();
        const record = {
          id: Date.now(),
          taskId: task.id,
          taskBar: task.bar,
          category: task.category,
          taskName: task.name,
          storeName: currentUser.storeName,
          userName: currentUser.name,
          reviewedEmpId: form.empId ? form.empId.value.trim() : "",
          reviewedEmpName: form.empName ? form.empName.value.trim() : "",
          date: $("dateFilter").value || getTodayIsoDate(),
          submittedAt: timeNow,
          status: computeStatus(task, timeNow),
          choice,
          scoreLabel: choice === "Done" ? "100%" : choice === "In Progress" ? "50%" : "0%",
          note,
          structuredMeta: null
        };

        await saveRecordToFirestore(record);
      });
    });

    // Bind Manpower 15-row submit
    container.querySelectorAll("[data-submit-manpower]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const task = TASKS.find((t) => t.id === btn.dataset.submitManpower);
        if (!task) return;
        const rows = [];
        for (let i = 0; i < 15; i++) {
          const role = container.querySelector(`[data-mp-row="${i}"][data-mp-col="role"]`)?.value.trim() || "";
          const name = container.querySelector(`[data-mp-row="${i}"][data-mp-col="name"]`)?.value.trim() || "";
          const shift = container.querySelector(`[data-mp-row="${i}"][data-mp-col="shift"]`)?.value.trim() || "";
          rows.push({ idx: i + 1, role, name, shift });
        }
        const timeNow = getCurrentTimeHHMM();
        const record = {
          id: Date.now(),
          taskId: task.id,
          taskBar: task.bar,
          category: task.category,
          taskName: task.name,
          storeName: currentUser.storeName,
          userName: currentUser.name,
          reviewedEmpId: "",
          reviewedEmpName: "",
          date: $("dateFilter").value || getTodayIsoDate(),
          submittedAt: timeNow,
          status: computeStatus(task, timeNow),
          choice: "Done",
          scoreLabel: `${rows.filter((r) => r.name).length}/15`,
          note: "Man-Power Updated",
          structuredMeta: { rows }
        };
        await saveRecordToFirestore(record);
      });
    });
  }

  function renderSubmissions() {
    const container = $("submissionsContainer");
    const countLbl = $("submissionCountLabel");
    if (!container) return;

    const list = getFilteredSubmissions();
    if (countLbl) countLbl.textContent = `${list.length} records`;

    if (!list.length) {
      container.innerHTML = `<p style="padding:16px;" class="muted">No submissions found for the selected date/branch.</p>`;
      return;
    }

    container.innerHTML = `
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Branch</th>
            <th>Task</th>
            <th>Choice</th>
            <th>Result</th>
            <th>Status</th>
            <th>Notes</th>
            <th>Time</th>
          </tr>
        </thead>
        <tbody>
          ${list
            .map(
              (r) => `
              <tr>
                <td>${escapeHtml(r.date)}</td>
                <td>${escapeHtml(r.storeName)}</td>
                <td>${escapeHtml(r.taskName)}</td>
                <td>${escapeHtml(r.choice)}</td>
                <td>${escapeHtml(r.scoreLabel || "—")}</td>
                <td><span class="status-pill ${r.status === "Late" ? "late" : "ok"}">${escapeHtml(r.status)}</span></td>
                <td>${escapeHtml(r.note || "")}</td>
                <td>${escapeHtml(r.submittedAt || "")}</td>
              </tr>`
            )
            .join("")}
        </tbody>
      </table>
    `;
  }

  function renderAdminDashboard() {
    const grid = $("adminMetricsGrid");
    if (!grid || !isAdminUser(currentUser)) return;

    const dVal = $("adminDateSlicer")?.value || $("dateFilter")?.value || getTodayIsoDate();
    const bVal = $("adminBranchSlicer")?.value || "ALL";
    const tVal = $("adminTaskSlicer")?.value || "ALL";

    const list = remoteSubmissions.filter((r) => {
      if (r.date !== dVal) return false;
      if (bVal !== "ALL" && r.storeName !== bVal) return false;
      if (tVal !== "ALL" && r.taskBar !== tVal) return false;
      return true;
    });

    const onTime = list.filter((r) => r.status === "On Time").length;
    const late = list.filter((r) => r.status === "Late").length;
    const activeBranches = new Set(list.map((r) => r.storeName)).size;

    grid.innerHTML = `
      <div class="metric-card">
        <div class="muted">Total Submissions</div>
        <div class="metric-val">${list.length}</div>
        <div class="muted">${escapeHtml(dVal)}</div>
      </div>
      <div class="metric-card">
        <div class="muted">Reporting Branches</div>
        <div class="metric-val">${activeBranches} / ${BRANCHES.length}</div>
        <div class="muted">Active today</div>
      </div>
      <div class="metric-card">
        <div class="muted">On Time</div>
        <div class="metric-val">${onTime}</div>
        <div class="muted">Within deadline</div>
      </div>
      <div class="metric-card">
        <div class="muted">Late</div>
        <div class="metric-val" style="color:var(--danger);">${late}</div>
        <div class="muted">After deadline</div>
      </div>
    `;
  }

  function renderAssociateReview() {
    const container = $("associateReviewContainer");
    if (!container || !isAdminUser(currentUser)) return;

    const list = getFilteredSubmissions().filter((r) => r.reviewedEmpId || r.reviewedEmpName);
    if (!list.length) {
      container.innerHTML = `<p style="padding:16px;" class="muted">No Section Checklist employee reviews for this date.</p>`;
      return;
    }

    container.innerHTML = `
      <table>
        <thead>
          <tr><th>Branch</th><th>Employee ID</th><th>Employee Name</th><th>Choice</th><th>Score</th><th>Notes</th></tr>
        </thead>
        <tbody>
          ${list
            .map(
              (r) => `
              <tr>
                <td>${escapeHtml(r.storeName)}</td>
                <td>${escapeHtml(r.reviewedEmpId)}</td>
                <td>${escapeHtml(r.reviewedEmpName)}</td>
                <td>${escapeHtml(r.choice)}</td>
                <td>${escapeHtml(r.scoreLabel)}</td>
                <td>${escapeHtml(r.note)}</td>
              </tr>`
            )
            .join("")}
        </tbody>
      </table>
    `;
  }

  function renderAll() {
    if (!currentUser) return;
    updateTopDonut();
    renderTaskBarsSidebar();
    if (!isAdminUser(currentUser)) renderTaskItems();
    renderSubmissions();
    if (isAdminUser(currentUser)) {
      renderAdminDashboard();
      renderAssociateReview();
    }
  }

  function exportCsv() {
    const list = getFilteredSubmissions();
    const header = ["Date", "Branch", "TaskBar", "TaskID", "TaskName", "Choice", "Score", "Status", "Note", "SubmittedAt"];
    const rows = list.map((r) =>
      [r.date, r.storeName, r.taskBar, r.taskId, r.taskName, r.choice, r.scoreLabel, r.status, r.note, r.submittedAt]
        .map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`)
        .join(",")
    );
    const csv = [header.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `TownTeam_Ops_${$("dateFilter").value || getTodayIsoDate()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function enterApp(user) {
    currentUser = user;
    $("loginView").hidden = true;
    $("appView").hidden = false;
    $("topbarRole").textContent = isAdminUser(user) ? "Admin Dashboard" : user.storeName;
    $("userBadge").textContent = user.name;

    const today = getTodayIsoDate();
    $("dateFilter").value = today;
    $("adminDateSlicer").value = today;

    populateBranchSelects();
    activeTab = isAdminUser(user) ? "dashboard" : "tasks";
    renderNavTabs();
    applyTabVisibility();
    startRealtimeListener();
    renderAll();
  }

  // BOOT
  function init() {
    initTheme();
    initFirestore();

    $("themeToggle").addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
    });

    $("loginForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const id = $("loginId").value.trim();
      const pass = $("loginPass").value.trim();
      const user = USERS.find((u) => u.id === id && u.pass === pass);
      if (!user) {
        $("loginError").textContent = "Invalid ID or Passcode.";
        $("loginError").hidden = false;
        return;
      }
      $("loginError").hidden = true;
      enterApp(user);
    });

    $("logoutBtn").addEventListener("click", () => {
      if (unsubscribeSnapshot) {
        unsubscribeSnapshot();
        unsubscribeSnapshot = null;
      }
      currentUser = null;
      remoteSubmissions = [];
      $("appView").hidden = true;
      $("loginView").hidden = false;
      $("loginForm").reset();
    });

    $("dateFilter").addEventListener("change", () => {
      $("adminDateSlicer").value = $("dateFilter").value;
      startRealtimeListener();
    });

    $("adminDateSlicer").addEventListener("change", () => {
      $("dateFilter").value = $("adminDateSlicer").value;
      startRealtimeListener();
    });

    $("storeFilter").addEventListener("change", renderAll);
    $("adminBranchSlicer").addEventListener("change", renderAdminDashboard);
    $("adminTaskSlicer").addEventListener("change", renderAdminDashboard);
    $("refreshCloudBtn").addEventListener("click", startRealtimeListener);
    $("exportCsvBtn").addEventListener("click", exportCsv);
  }

  document.addEventListener("DOMContentLoaded", init);
})();