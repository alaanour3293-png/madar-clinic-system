/* Madar clinic demo — patients, day schedule, visits with prescriptions, money, printable documents. */
(function () {
  "use strict";
  var KEY = "madar_clinic2_v1", LANG_KEY = "madar_lang";
  var lang = localStorage.getItem(LANG_KEY) || "ar";

  var T = {
    ar: {
      demoBar: "نسخة تجريبية — المرضى والزيارات والمدفوعات بيانات تجريبية ومحفوظة في متصفحك فقط",
      brandSub: "نظام إدارة عيادة",
      nav_today: "النهاردة", nav_patients: "المرضى", nav_money: "الحسابات",
      s_today: "النهاردة", s_patients: "مرضى", s_money: "حسابات",
      todayTitle: "جدول اليوم", todaySub: "المواعيد بالترتيب وحالة كل مريض",
      patientsTitle: "المرضى", patientsSub: "ملف كل مريض وتاريخه وزياراته",
      moneyTitle: "الحسابات", moneySub: "إيراد اليوم والشهر والمتبقي على المرضى",
      todayRevenue: "إيراد اليوم", monthRevenue: "إيراد الشهر", outstanding: "متبقي على المرضى",
      visitsToday: "زيارات اليوم", appointments: "مواعيد", noAppointments: "مفيش مواعيد في اليوم ده.",
      st_waiting: "في الانتظار", st_in_room: "في الكشف", st_done: "خلص", st_no_show: "مجاش",
      startVisit: "ابدأ الكشف", finish: "إنهاء الكشف", noShow: "سجّل غياب", undo: "رجّع للانتظار",
      walkin: "مريض حالًا", newAppointment: "ميعاد جديد", newPatient: "مريض جديد",
      patient: "المريض", age: "السن", phone: "التليفون", allergies: "حساسية", notes: "ملاحظات",
      doctor: "الدكتور", date: "التاريخ", time: "الوقت", status: "الحالة",
      file: "ملف المريض", history: "الزيارات", balance: "المتبقي", visits: "زيارة",
      visitTitle: "كشف", complaint: "الشكوى", diagnosis: "التشخيص",
      rx: "الروشتة", drug: "الدواء", dose: "الجرعة", days: "المدة (أيام)", addLine: "+ دواء",
      fee: "قيمة الكشف", paid: "المدفوع", remaining: "المتبقي", method: "طريقة الدفع",
      cash: "كاش", card: "فيزا", saveVisit: "احفظ الكشف", prescription: "طباعة الروشتة",
      receipt: "طباعة الإيصال", printNow: "اطبع", back: "رجوع", close: "تمام",
      total: "الإجمالي", month: "الشهر", pay: "تحصيل", noRx: "مفيش أدوية في الروشتة.",
      saved: "اتحفظ", required: "اكتب الشكوى والتشخيص", reset: "رجّع البيانات التجريبية",
      confirmReset: "هترجع كل البيانات التجريبية من الأول؟", foot: "نسخة تجريبية من مَدار. البيانات في المتصفح ده بس، مفيش سيرفر.",
      rxTitle: "روشتة طبية", rcTitle: "إيصال كشف", forPatient: "للمريض", clinicStamp: "نسخة تجريبية",
      signature: "توقيع الطبيب", demoStamp: "نسخة تجريبية", thanks: "شفاك الله وعافاك.",
      visitsCount: "عدد الزيارات", lastVisit: "آخر زيارة", never: "أول زيارة", years: "سنة",
      unpaidOnly: "زيارات فيها مبلغ متبقي", allPaid: "مفيش مبالغ متبقية.", amount: "المبلغ"
    },
    en: {
      demoBar: "Demo — patients, visits and payments are sample data, stored in your browser only",
      brandSub: "Clinic management",
      nav_today: "Today", nav_patients: "Patients", nav_money: "Money",
      s_today: "Today", s_patients: "Patients", s_money: "Money",
      todayTitle: "Today's schedule", todaySub: "Appointments in order with each patient's state",
      patientsTitle: "Patients", patientsSub: "Every patient file with their history and visits",
      moneyTitle: "Money", moneySub: "Today and month revenue, and what patients still owe",
      todayRevenue: "Today", monthRevenue: "This month", outstanding: "Owed by patients",
      visitsToday: "Visits today", appointments: "appointments", noAppointments: "No appointments that day.",
      st_waiting: "Waiting", st_in_room: "In room", st_done: "Done", st_no_show: "No show",
      startVisit: "Start visit", finish: "Finish visit", noShow: "Mark no show", undo: "Back to waiting",
      walkin: "Walk-in", newAppointment: "New appointment", newPatient: "New patient",
      patient: "Patient", age: "Age", phone: "Phone", allergies: "Allergies", notes: "Notes",
      doctor: "Doctor", date: "Date", time: "Time", status: "Status",
      file: "Patient file", history: "Visits", balance: "Outstanding", visits: "visits",
      visitTitle: "Visit", complaint: "Complaint", diagnosis: "Diagnosis",
      rx: "Prescription", drug: "Drug", dose: "Dose", days: "Days", addLine: "+ drug",
      fee: "Fee", paid: "Paid", remaining: "Remaining", method: "Method",
      cash: "Cash", card: "Card", saveVisit: "Save visit", prescription: "Print prescription",
      receipt: "Print receipt", printNow: "Print", back: "Back", close: "Done",
      total: "Total", month: "Month", pay: "Collect", noRx: "No drugs on this prescription.",
      saved: "Saved", required: "Complaint and diagnosis are required", reset: "Reset demo data",
      confirmReset: "Reset all demo data back to the start?", foot: "A Madar demo. Data stays in this browser; there is no server.",
      rxTitle: "Prescription", rcTitle: "Visit receipt", forPatient: "Patient", clinicStamp: "Demo copy",
      signature: "Doctor's signature", demoStamp: "Demo copy", thanks: "Get well soon.",
      visitsCount: "Visits", lastVisit: "Last visit", never: "First visit", years: "yrs",
      unpaidOnly: "Visits with a balance", allPaid: "Nothing outstanding.", amount: "Amount"
    }
  };
  function t(k, vars) {
    var s = (T[lang] && T[lang][k]) || T.ar[k] || k;
    if (vars) Object.keys(vars).forEach(function (v) { s = s.replace("{" + v + "}", vars[v]); });
    return s;
  }
  function pick(o, f) { return !o ? "" : (lang === "en" ? (o[f + "_en"] || o[f + "_ar"] || "") : (o[f + "_ar"] || o[f + "_en"] || "")); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function uid(p) { return p + Math.random().toString(36).slice(2, 8); }
  function money(n) {
    var s = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(Math.round(n || 0));
    return lang === "en" ? "EGP " + s : s + " ج.م";
  }
  function todayISO() { return new Date().toISOString().slice(0, 10); }
  function shiftISO(n) { var d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); }
  var MON_AR = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
  var MON_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var DAY_AR = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
  var DAY_EN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  function fmtDate(iso) {
    var p = String(iso).split("-"), y = +p[0], m = +p[1], d = +p[2];
    var dt = new Date(y, m - 1, d);
    return (lang === "en" ? DAY_EN[dt.getDay()] : DAY_AR[dt.getDay()]) + " " + d + " " + (lang === "en" ? MON_EN[m - 1] : MON_AR[m - 1]);
  }
  function monthKey(iso) { return String(iso).slice(0, 7); }

  var state;
  function load() {
    try { var raw = localStorage.getItem(KEY); if (raw) return JSON.parse(raw); } catch (e) {}
    return JSON.parse(JSON.stringify(window.SEED));
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  state = load();
  function patient(id) { return state.patients.filter(function (p) { return p.id === id; })[0]; }
  function doctor(id) { return state.doctors.filter(function (d) { return d.id === id; })[0]; }
  function visitOf(aptId) { return state.visits.filter(function (v) { return v.appointmentId === aptId; })[0]; }
  function patientVisits(id) { return state.visits.filter(function (v) { return v.patientId === id; }).sort(function (a, b) { return (a.date + a.time) < (b.date + b.time) ? 1 : -1; }); }
  function balanceOf(id) { return patientVisits(id).reduce(function (a, v) { return a + Math.max(0, v.fee - v.paid); }, 0); }

  var PILL = { waiting: "p-blue", in_room: "p-amber", done: "p-green", no_show: "p-red" };
  function pill(st) { return '<span class="pill ' + (PILL[st] || "p-gray") + '">' + t("st_" + st) + "</span>"; }

  var IC = {
    today: '<svg viewBox="0 0 24 24"><rect x="3" y="4.5" width="18" height="16.5" rx="3"/><path d="M8 2.5v4M16 2.5v4M3 9.5h18M7.5 13.5h3M13.5 13.5h3M7.5 17.5h3"/></svg>',
    patients: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.2"/><path d="M3.5 20c.6-3.4 2.8-5 5.5-5s4.9 1.6 5.5 5"/><path d="M16 5.5a3 3 0 0 1 0 5.6M17.5 20c-.2-2-.7-3.6-1.6-4.8 2.6-.3 4.3 1.4 4.6 4.8"/></svg>',
    money: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5v9M9.6 10c0-1.2 1.1-1.9 2.4-1.9s2.4.7 2.4 1.9c0 2.6-4.8 1.4-4.8 4 0 1.2 1.1 1.9 2.4 1.9s2.4-.7 2.4-1.9"/></svg>'
  };
  var NAV = ["today", "patients", "money"];

  function paintChrome(route) {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "en" ? "ltr" : "rtl";
    document.getElementById("demoBar").textContent = t("demoBar");
    document.getElementById("brandName").textContent = lang === "en" ? "Madar" : "مَدار";
    document.getElementById("brandSub").textContent = t("brandSub");
    document.getElementById("langBtn").textContent = lang === "en" ? "عربي" : "EN";
    document.getElementById("coName").textContent = lang === "en" ? state.clinic_en : state.clinic_ar;
    document.getElementById("side").innerHTML = NAV.map(function (k) {
      return '<a href="#/' + k + '"' + (k === route ? ' aria-current="page"' : "") + ">" + IC[k] + "<span>" + t("nav_" + k) + "</span></a>";
    }).join("");
    document.getElementById("tabbar").innerHTML = NAV.map(function (k) {
      return '<a href="#/' + k + '"' + (k === route ? ' aria-current="page"' : "") + ">" + IC[k] + "<span>" + t("s_" + k) + "</span></a>";
    }).join("");
  }
  function head(title, sub, actions) {
    return '<div class="phead"><div><h1>' + title + '</h1><p class="sub">' + sub + "</p></div>" + (actions ? '<div class="btn-row">' + actions + "</div>" : "") + "</div>";
  }

  /* ---------------- today ---------------- */
  var viewDate = todayISO(), viewDoctor = "dc1";
  function viewToday() {
    var apts = state.appointments.filter(function (a) { return a.date === viewDate && a.doctorId === viewDoctor; })
      .sort(function (a, b) { return a.time < b.time ? -1 : 1; });
    var done = apts.filter(function (a) { return a.status === "done"; }).length;
    var dc = doctor(viewDoctor);
    var html = head(t("todayTitle"), t("todaySub"),
      '<button class="btn btn-primary btn-sm" data-action="walkin">' + t("walkin") + '</button><button class="btn btn-ghost btn-sm" data-action="new-appointment">' + t("newAppointment") + "</button>");
    html += '<div class="card" style="margin-bottom:12px"><div class="f2">' +
      '<label class="field" style="margin:0"><span>' + t("doctor") + '</span><select id="pickDoctor">' + state.doctors.map(function (d) {
        return '<option value="' + d.id + '"' + (d.id === viewDoctor ? " selected" : "") + ">" + esc(pick(d, "name")) + "</option>";
      }).join("") + "</select></label>" +
      '<label class="field" style="margin:0"><span>' + t("date") + '</span><input id="pickDate" type="date" value="' + viewDate + '"></label></div></div>';

    html += '<div class="grid g4" style="margin-bottom:14px">' +
      '<div class="kpi ink"><div class="lab">' + t("appointments") + '</div><div class="val mono">' + apts.length + '</div><div class="note">' + fmtDate(viewDate) + "</div></div>" +
      '<div class="kpi good"><div class="lab">' + t("visitsToday") + '</div><div class="val mono">' + done + "</div></div>" +
      '<div class="kpi"><div class="lab">' + t("todayRevenue") + '</div><div class="val mono">' + money(state.visits.filter(function (v) { return v.date === viewDate; }).reduce(function (a, v) { return a + v.paid; }, 0)) + "</div></div>" +
      '<div class="kpi"><div class="lab">' + t("outstanding") + '</div><div class="val mono">' + money(state.visits.reduce(function (a, v) { return a + Math.max(0, v.fee - v.paid); }, 0)) + "</div></div></div>";

    if (!apts.length) html += '<div class="empty">' + t("noAppointments") + "</div>";
    else html += '<div class="rows">' + apts.map(function (a) {
      var p = patient(a.patientId), v = visitOf(a.id);
      var acts = "";
      if (a.status === "waiting") acts = '<button class="btn btn-sm btn-primary" data-action="start" data-id="' + a.id + '">' + t("startVisit") + "</button>" +
        '<button class="btn btn-sm btn-ghost" data-action="status" data-id="' + a.id + '" data-st="no_show">' + t("noShow") + "</button>";
      if (a.status === "in_room") acts = '<a class="btn btn-sm btn-primary" href="#/visit/' + a.id + '">' + t("finish") + "</a>";
      if (a.status === "done") acts = (v ? '<a class="btn btn-sm btn-ghost" href="#/rx/' + v.id + '">' + t("prescription") + "</a>" : "") +
        '<button class="btn btn-sm btn-ghost" data-action="status" data-id="' + a.id + '" data-st="waiting">' + t("undo") + "</button>";
      if (a.status === "no_show") acts = '<button class="btn btn-sm btn-ghost" data-action="status" data-id="' + a.id + '" data-st="waiting">' + t("undo") + "</button>";
      return '<div class="row-card"><div class="who"><b>' + a.time + " · " + esc(pick(p, "name")) + (a.walkin ? ' <span class="pill p-violet">' + t("walkin") + "</span>" : "") + "</b>" +
        '<span>' + esc(p.age) + " " + t("years") + " · " + esc(p.phone) + (pick(p, "allergies") && pick(p, "allergies") !== "لا يوجد" && pick(p, "allergies") !== "None" ? " · " + t("allergies") + ": " + esc(pick(p, "allergies")) : "") + "</span></div>" +
        "<div>" + pill(a.status) + '</div><div class="acts">' + acts + "</div></div>";
    }).join("") + "</div>";
    html += '<p class="foot-note">' + t("foot") + ' · <button type="button" data-action="reset">' + t("reset") + "</button></p>";
    return html;
  }

  /* ---------------- patients ---------------- */
  function viewPatients() {
    var html = head(t("patientsTitle"), t("patientsSub"), '<button class="btn btn-primary btn-sm" data-action="new-patient">' + t("newPatient") + "</button>");
    html += '<div class="rows">' + state.patients.map(function (p) {
      var vs = patientVisits(p.id), bal = balanceOf(p.id);
      return '<div class="row-card" data-action="open-patient" data-id="' + p.id + '" style="cursor:pointer"><div class="who"><b>' + esc(pick(p, "name")) + "</b><span>" + esc(p.age) + " " + t("years") + " · " + esc(p.phone) + (pick(p, "allergies") ? " · " + t("allergies") + ": " + esc(pick(p, "allergies")) : "") + "</span></div>" +
        '<div class="end"><span class="small muted">' + vs.length + " " + t("visits") + "</span>" + (bal > 0 ? '<b class="amt mono" style="color:#b42318">' + money(bal) + "</b>" : "") + "</div></div>";
    }).join("") + "</div>";
    return html;
  }

  function patientModal(id) {
    var p = patient(id), vs = patientVisits(id);
    var body = '<div class="stat"><span>' + t("phone") + "</span><b>" + esc(p.phone) + "</b></div>" +
      '<div class="stat"><span>' + t("age") + "</span><b>" + esc(p.age) + " " + t("years") + "</b></div>" +
      '<div class="stat"><span>' + t("allergies") + "</span><b>" + esc(pick(p, "allergies") || "—") + "</b></div>" +
      (pick(p, "notes") ? '<div class="stat"><span>' + t("notes") + "</span><b>" + esc(pick(p, "notes")) + "</b></div>" : "") +
      '<div class="stat"><span>' + t("balance") + "</span><b>" + money(balanceOf(id)) + "</b></div>" +
      '<h3 style="margin-top:14px">' + t("history") + "</h3>" +
      (vs.length ? '<div class="rows">' + vs.map(function (v) {
        return '<div class="row-card"><div class="who"><b>' + fmtDate(v.date) + " · " + esc(v.time) + "</b><span>" + esc(pick(v, "diagnosis")) + "</span></div>" +
          '<div class="end"><b class="mono">' + money(v.fee) + '</b><a class="btn btn-sm btn-ghost" href="#/rx/' + v.id + '">' + t("prescription") + "</a></div></div>";
      }).join("") + "</div>" : '<p class="small muted">' + t("never") + "</p>");
    openModal(t("file") + " · " + pick(p, "name"), body, '<div class="modal-foot"><button class="btn btn-primary" data-action="close">' + t("close") + "</button></div>");
  }

  /* ---------------- visit form ---------------- */
  function viewVisit(aptId) {
    var a = state.appointments.filter(function (x) { return x.id === aptId; })[0];
    if (!a) return '<div class="empty">' + t("noAppointments") + '</div><p class="foot-note"><a href="#/today">' + t("back") + "</a></p>";
    var p = patient(a.patientId), dc = doctor(a.doctorId);
    var html = head(t("visitTitle") + " · " + esc(pick(p, "name")), fmtDate(a.date) + " · " + a.time + " · " + esc(pick(dc, "name")),
      '<a class="btn btn-sm btn-ghost" href="#/today">‹ ' + t("back") + "</a>");
    html += '<div class="card" style="margin-bottom:12px"><div class="small muted">' + t("age") + " " + esc(p.age) + " · " + t("phone") + " " + esc(p.phone) +
      (pick(p, "allergies") ? " · " + t("allergies") + ": <b style=\"color:#b42318\">" + esc(pick(p, "allergies")) + "</b>" : "") + "</div></div>";
    html += '<form id="fv"><div class="card">' +
      '<label class="field"><span>' + t("complaint") + '</span><textarea name="complaint" required></textarea></label>' +
      '<label class="field"><span>' + t("diagnosis") + '</span><textarea name="diagnosis" required></textarea></label>' +
      '<h3 style="margin:10px 0 6px">' + t("rx") + '</h3>' +
      '<div class="lines" id="rxLines"><div class="lines-head"><span>' + t("drug") + "</span><span>" + t("dose") + "</span><span>" + t("days") + '</span><span></span></div>' +
      rxRow() + '<button type="button" class="lines-add" data-action="add-rx">' + t("addLine") + "</button></div>" +
      '<div class="f2" style="margin-top:10px"><label class="field"><span>' + t("fee") + '</span><input name="fee" type="number" min="0" step="1" value="200"></label>' +
      '<label class="field"><span>' + t("paid") + '</span><input name="paid" type="number" min="0" step="1" value="200"></label></div>' +
      '<label class="field"><span>' + t("method") + '</span><select name="payMethod"><option value="cash">' + t("cash") + '</option><option value="card">' + t("card") + "</option></select></label>" +
      '<button class="btn btn-primary btn-block" type="submit">' + t("saveVisit") + "</button></div></form>";
    return html;
  }
  function rxRow() {
    return '<div class="line" style="grid-template-columns:1fr 1fr 60px 30px">' +
      '<input name="drug" placeholder="' + t("drug") + '">' +
      '<input name="dose" placeholder="' + t("dose") + '">' +
      '<input name="days" type="number" min="1" step="1" value="5" aria-label="' + t("days") + '">' +
      '<button type="button" class="rm" data-action="rm-rx">✕</button></div>';
  }

  /* ---------------- money ---------------- */
  function viewMoney() {
    var today = state.visits.filter(function (v) { return v.date === todayISO(); });
    var month = state.visits.filter(function (v) { return monthKey(v.date) === monthKey(todayISO()); });
    var unpaid = state.visits.filter(function (v) { return v.fee - v.paid > 0; });
    var html = head(t("moneyTitle"), t("moneySub"));
    html += '<div class="grid g4">' +
      '<div class="kpi ink"><div class="lab">' + t("todayRevenue") + '</div><div class="val mono">' + money(today.reduce(function (a, v) { return a + v.paid; }, 0)) + '</div><div class="note">' + today.length + " " + t("visits") + "</div></div>" +
      '<div class="kpi good"><div class="lab">' + t("monthRevenue") + '</div><div class="val mono">' + money(month.reduce(function (a, v) { return a + v.paid; }, 0)) + "</div></div>" +
      '<div class="kpi bad"><div class="lab">' + t("outstanding") + '</div><div class="val mono">' + money(unpaid.reduce(function (a, v) { return a + (v.fee - v.paid); }, 0)) + "</div></div>" +
      '<div class="kpi"><div class="lab">' + t("visits") + '</div><div class="val mono">' + state.visits.length + "</div></div></div>";
    html += '<div class="section"><h2>' + t("unpaidOnly") + "</h2>";
    html += unpaid.length ? '<div class="rows">' + unpaid.map(function (v) {
      var p = patient(v.patientId);
      return '<div class="row-card"><div class="who"><b>' + esc(pick(p, "name")) + "</b><span>" + fmtDate(v.date) + " · " + esc(pick(v, "diagnosis")) + "</span></div>" +
        '<div class="end"><span class="small muted">' + money(v.fee) + " · " + t("paid") + " " + money(v.paid) + '</span><b class="amt mono" style="color:#b42318">' + money(v.fee - v.paid) + "</b>" +
        '<button class="btn btn-sm btn-primary" data-action="collect" data-id="' + v.id + '">' + t("pay") + "</button></div></div>";
    }).join("") + "</div>" : '<div class="empty">' + t("allPaid") + "</div>";
    html += "</div>";
    return html;
  }

  /* ---------------- print documents ---------------- */
  function printHead(docTitle, docNo) {
    return '<div class="pd-head"><div><div class="pd-co">' + esc(lang === "en" ? state.clinic_en : state.clinic_ar) + '</div>' +
      '<div class="pd-meta">' + esc(lang === "en" ? state.doctor_en : state.doctor_ar) + " · " + esc(lang === "en" ? state.specialty_en : state.specialty_ar) + "</div></div>" +
      '<div class="pd-title"><b>' + docTitle + "</b><span>" + esc(docNo) + "</span></div></div>";
  }
  function viewRx(id) {
    var v = state.visits.filter(function (x) { return x.id === id; })[0];
    if (!v) return '<div class="empty">' + t("noRx") + '</div><p class="foot-note"><a href="#/today">' + t("back") + "</a></p>";
    var p = patient(v.patientId), dc = doctor(v.doctorId);
    var html = '<div class="no-print" style="display:flex;gap:8px;justify-content:space-between;align-items:center;margin-bottom:12px">' +
      '<a class="btn btn-sm btn-ghost" href="#/today">‹ ' + t("back") + '</a><div class="btn-row"><a class="btn btn-sm btn-ghost" href="#/receipt/' + v.id + '">' + t("receipt") + '</a><button class="btn btn-sm btn-primary" data-action="do-print">' + t("printNow") + "</button></div></div>";
    html += '<div class="print-doc">' + printHead(t("rxTitle"), "RX-" + v.id.replace("vi", "")) +
      '<div class="pd-grid"><div><div class="pd-lab">' + t("forPatient") + "</div><b>" + esc(pick(p, "name")) + '</b><div class="pd-meta">' + esc(p.age) + " " + t("years") + " · " + esc(p.phone) + "</div></div>" +
      '<div><div class="pd-lab">' + t("date") + "</div><b>" + fmtDate(v.date) + " · " + esc(v.time) + '</b><div class="pd-lab" style="margin-top:6px">' + t("doctor") + "</div><b>" + esc(pick(dc, "name")) + "</b></div></div>" +
      '<div class="pd-grid"><div><div class="pd-lab">' + t("complaint") + "</div><b>" + esc(pick(v, "complaint")) + '</b></div><div><div class="pd-lab">' + t("diagnosis") + "</div><b>" + esc(pick(v, "diagnosis")) + "</b></div></div>" +
      '<table class="pd-table"><thead><tr><th>' + t("drug") + '</th><th>' + t("dose") + '</th><th class="num">' + t("days") + "</th></tr></thead><tbody>" +
      (v.rx.length ? v.rx.map(function (r) { return "<tr><td><b>" + esc(pick(r, "drug")) + "</b></td><td>" + esc(pick(r, "dose")) + '</td><td class="num">' + r.days + "</td></tr>"; }).join("") : '<tr><td colspan="3">' + t("noRx") + "</td></tr>") +
      "</tbody></table>" +
      '<div class="pd-foot"><span>' + t("signature") + " ______________________</span><span class=\"pd-stamp\">" + t("demoStamp") + "</span></div></div>";
    return html;
  }
  function viewReceipt(id) {
    var v = state.visits.filter(function (x) { return x.id === id; })[0];
    if (!v) return '<div class="empty">' + t("allPaid") + '</div><p class="foot-note"><a href="#/money">' + t("back") + "</a></p>";
    var p = patient(v.patientId);
    var html = '<div class="no-print" style="display:flex;gap:8px;justify-content:space-between;align-items:center;margin-bottom:12px">' +
      '<a class="btn btn-sm btn-ghost" href="#/money">‹ ' + t("back") + '</a><div class="btn-row"><a class="btn btn-sm btn-ghost" href="#/rx/' + v.id + '">' + t("prescription") + '</a><button class="btn btn-sm btn-primary" data-action="do-print">' + t("printNow") + "</button></div></div>";
    html += '<div class="print-doc">' + printHead(t("rcTitle"), "RC-" + v.id.replace("vi", "")) +
      '<div class="pd-grid"><div><div class="pd-lab">' + t("forPatient") + "</div><b>" + esc(pick(p, "name")) + '</b><div class="pd-meta">' + esc(p.phone) + "</div></div>" +
      '<div><div class="pd-lab">' + t("date") + "</div><b>" + fmtDate(v.date) + '</b><div class="pd-lab" style="margin-top:6px">' + t("method") + "</div><b>" + t(v.payMethod || "cash") + "</b></div></div>" +
      '<table class="pd-table"><thead><tr><th>' + t("visitTitle") + '</th><th class="num">' + t("fee") + '</th><th class="num">' + t("paid") + '</th><th class="num">' + t("remaining") + "</th></tr></thead><tbody><tr><td>" + esc(pick(v, "diagnosis")) +
      '</td><td class="num">' + money(v.fee) + '</td><td class="num">' + money(v.paid) + '</td><td class="num">' + money(Math.max(0, v.fee - v.paid)) + "</td></tr></tbody></table>" +
      '<div class="pd-foot"><span>' + t("thanks") + '</span><span class="pd-stamp">' + t("demoStamp") + "</span></div></div>";
    return html;
  }

  /* ---------------- modals ---------------- */
  function openModal(title, body, foot) {
    document.getElementById("modalCard").innerHTML = '<div class="modal-head"><h2>' + title + '</h2><button class="x" type="button" data-action="close">✕</button></div>' + body + (foot || "");
    document.getElementById("modal").hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeModal() {
    document.getElementById("modal").hidden = true;
    document.getElementById("modalCard").innerHTML = "";
    document.body.style.overflow = "";
  }
  function toast(m) {
    var el = document.getElementById("toast");
    el.textContent = m; el.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.hidden = true; }, 2200);
  }
  function patientForm() {
    return '<form id="fpat"><label class="field"><span>' + t("patient") + '</span><input name="name" required></label>' +
      '<div class="f2"><label class="field"><span>' + t("age") + '</span><input name="age" type="number" min="0" step="1"></label>' +
      '<label class="field"><span>' + t("phone") + '</span><input name="phone" inputmode="tel"></label></div>' +
      '<label class="field"><span>' + t("allergies") + '</span><input name="allergies"></label>' +
      '<label class="field"><span>' + t("notes") + '</span><input name="notes"></label>' +
      '<div class="modal-foot"><button type="button" class="btn btn-ghost" data-action="close">' + t("cancel") + '</button><button class="btn btn-primary" type="submit">' + t("saveVisit") + "</button></div></form>";
  }
  function appointmentForm(walkin) {
    var opts = state.patients.map(function (p) { return '<option value="' + p.id + '">' + esc(pick(p, "name")) + "</option>"; }).join("");
    return '<form id="fap" data-walkin="' + (walkin ? "1" : "") + '"><label class="field"><span>' + t("patient") + '</span><select name="patientId">' + opts + "</select></label>" +
      '<div class="f2"><label class="field"><span>' + t("doctor") + '</span><select name="doctorId">' + state.doctors.map(function (d) { return '<option value="' + d.id + '"' + (d.id === viewDoctor ? " selected" : "") + ">" + esc(pick(d, "name")) + "</option>"; }).join("") + "</select></label>" +
      '<label class="field"><span>' + t("date") + '</span><input name="date" type="date" value="' + viewDate + '"></label></div>' +
      '<label class="field"><span>' + t("time") + '</span><input name="time" type="time" value="' + (walkin ? new Date().toTimeString().slice(0, 5) : "16:00") + '"></label>' +
      '<div class="modal-foot"><button type="button" class="btn btn-ghost" data-action="close">' + t("cancel") + '</button><button class="btn btn-primary" type="submit">' + t("saveVisit") + "</button></div></form>";
  }

  /* ---------------- routing ---------------- */
  var routes = { today: viewToday, patients: viewPatients, money: viewMoney, visit: viewVisit, rx: viewRx, receipt: viewReceipt };
  function currentRoute() {
    var parts = (location.hash || "#/today").replace(/^#\/?/, "").split("/");
    return { name: routes[parts[0]] ? parts[0] : "today", id: parts[1] || "" };
  }
  function render() {
    var r = currentRoute();
    paintChrome(r.name);
    document.getElementById("app").innerHTML = routes[r.name](r.id);
  }

  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-action]");
    if (!el) return;
    var a = el.getAttribute("data-action"), id = el.getAttribute("data-id");
    if (a === "close") { closeModal(); return; }
    if (a === "do-print") { window.print(); return; }
    if (a === "reset") {
      if (confirm(t("confirmReset"))) { state = JSON.parse(JSON.stringify(window.SEED)); save(); render(); toast(t("saved")); }
      return;
    }
    if (a === "open-patient") { patientModal(id); return; }
    if (a === "new-patient") { openModal(t("newPatient"), patientForm()); return; }
    if (a === "walkin") { openModal(t("walkin"), appointmentForm(true)); return; }
    if (a === "new-appointment") { openModal(t("newAppointment"), appointmentForm(false)); return; }
    if (a === "start") {
      var ap = state.appointments.filter(function (x) { return x.id === id; })[0];
      if (ap) { ap.status = "in_room"; save(); render(); location.hash = "#/visit/" + ap.id; }
      return;
    }
    if (a === "status") {
      var ap2 = state.appointments.filter(function (x) { return x.id === id; })[0];
      if (ap2) { ap2.status = el.getAttribute("data-st"); save(); render(); }
      return;
    }
    if (a === "add-rx") {
      var host = document.getElementById("rxLines");
      var div = document.createElement("div");
      div.innerHTML = rxRow();
      host.insertBefore(div.firstChild, host.querySelector(".lines-add"));
      return;
    }
    if (a === "rm-rx") {
      var row = el.closest(".line");
      var wrap = row.parentNode;
      row.remove();
      if (!wrap.querySelector(".line")) { var d2 = document.createElement("div"); d2.innerHTML = rxRow(); wrap.insertBefore(d2.firstChild, wrap.querySelector(".lines-add")); }
      return;
    }
    if (a === "collect") {
      var v = state.visits.filter(function (x) { return x.id === id; })[0];
      if (v) { v.paid = v.fee; save(); render(); toast(t("saved")); }
      return;
    }
  });

  document.addEventListener("change", function (e) {
    if (e.target.id === "pickDoctor") { viewDoctor = e.target.value; render(); }
    if (e.target.id === "pickDate") { viewDate = e.target.value; render(); }
  });

  document.addEventListener("submit", function (e) {
    if (e.target.id === "fv") {
      e.preventDefault();
      var fd = new FormData(e.target);
      var complaint = (fd.get("complaint") || "").toString().trim();
      var diagnosis = (fd.get("diagnosis") || "").toString().trim();
      if (!complaint || !diagnosis) { toast(t("required")); return; }
      var parts = location.hash.replace(/^#\/?/, "").split("/");
      var aptId = parts[1];
      var ap = state.appointments.filter(function (x) { return x.id === aptId; })[0];
      if (!ap) return;
      var drugs = Array.prototype.map.call(document.querySelectorAll("#rxLines .line"), function (r) {
        var d = r.querySelector('[name="drug"]').value.trim();
        var dose = r.querySelector('[name="dose"]').value.trim();
        var days = +r.querySelector('[name="days"]').value || 0;
        return d ? { drug_ar: d, drug_en: d, dose_ar: dose, dose_en: dose, days: days } : null;
      }).filter(Boolean);
      var fee = +fd.get("fee") || 0, paid = +fd.get("paid") || 0;
      var existing = visitOf(ap.id);
      var now = new Date();
      var vrec = {
        id: existing ? existing.id : uid("vi"), appointmentId: ap.id, patientId: ap.patientId, doctorId: ap.doctorId,
        date: ap.date, time: (now.getHours() < 10 ? "0" + now.getHours() : now.getHours()) + ":" + (now.getMinutes() < 10 ? "0" + now.getMinutes() : now.getMinutes()),
        complaint_ar: complaint, complaint_en: complaint, diagnosis_ar: diagnosis, diagnosis_en: diagnosis,
        rx: drugs, fee: fee, paid: paid, payMethod: fd.get("payMethod") || "cash"
      };
      if (existing) Object.assign(existing, vrec);
      else state.visits.push(vrec);
      ap.status = "done";
      save();
      location.hash = "#/rx/" + vrec.id;
      render(); toast(t("saved"));
      return;
    }
    if (e.target.id === "fpat") {
      e.preventDefault();
      var fd2 = new FormData(e.target);
      var nm = (fd2.get("name") || "").toString().trim();
      if (!nm) { toast(t("required")); return; }
      var al = (fd2.get("allergies") || "").toString(), nt = (fd2.get("notes") || "").toString();
      state.patients.push({ id: uid("pa"), name_ar: nm, name_en: nm, phone: (fd2.get("phone") || "").toString(), age: +fd2.get("age") || 0, allergies_ar: al, allergies_en: al, notes_ar: nt, notes_en: nt, since: todayISO() });
      save(); closeModal(); render(); toast(t("saved"));
      return;
    }
    if (e.target.id === "fap") {
      e.preventDefault();
      var fd3 = new FormData(e.target);
      state.appointments.push({
        id: uid("ap"), doctorId: fd3.get("doctorId"), patientId: fd3.get("patientId"),
        date: fd3.get("date") || viewDate, time: fd3.get("time") || "16:00", status: "waiting",
        walkin: e.target.getAttribute("data-walkin") === "1"
      });
      viewDate = fd3.get("date") || viewDate; viewDoctor = fd3.get("doctorId");
      save(); closeModal(); render(); toast(t("saved"));
      return;
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !document.getElementById("modal").hidden) closeModal();
  });
  document.getElementById("langBtn").addEventListener("click", function () {
    lang = lang === "ar" ? "en" : "ar";
    localStorage.setItem(LANG_KEY, lang);
    render();
  });
  window.addEventListener("hashchange", render);
  render();
})();
