// ── Data ──

const BANKS = [
  { name: "HDFC Bank",       type: "Private", color: "#004C8F" },
  { name: "ICICI Bank",      type: "Private", color: "#F37100" },
  { name: "Axis Bank",       type: "Private", color: "#800000" },
  { name: "SBI",             type: "Public",  color: "#1A4B8E" },
  { name: "Kotak Mahindra",  type: "Private", color: "#ED1C24" },
  { name: "IndusInd Bank",   type: "Private", color: "#4C2F7A" },
  { name: "Yes Bank",        type: "Private", color: "#0057A8" },
  { name: "Canara Bank",     type: "Public",  color: "#007A3D" },
  { name: "PNB",             type: "Public",  color: "#CC0000" },
  { name: "Bank of Baroda",  type: "Public",  color: "#F26522" },
];

const BRANCHES = [
  { name: "Koramangala",  address: "80 Feet Rd, 4th Block, Koramangala",   dist: "0.8 km" },
  { name: "Indiranagar",  address: "100 Feet Rd, HAL 2nd Stage, Indiranagar", dist: "1.4 km" },
  { name: "Whitefield",   address: "Whitefield Main Rd, Brookefield",      dist: "2.1 km" },
  { name: "JP Nagar",     address: "24th Main Rd, JP Nagar 6th Phase",     dist: "2.7 km" },
  { name: "MG Road",      address: "Brigade Rd, MG Road",                  dist: "3.3 km" },
];

const SERVICES = [
  { name: "Account opening",    icon: "ti-building-bank" },
  { name: "Loan consultation",  icon: "ti-receipt"       },
  { name: "KYC / documents",    icon: "ti-id"            },
  { name: "Locker access",      icon: "ti-lock"          },
  { name: "Credit card query",  icon: "ti-credit-card"   },
  { name: "General banking",    icon: "ti-help-circle"   },
];

const TIME_SLOTS = [
  "9:00 AM","9:30 AM","10:00 AM","10:30 AM",
  "11:00 AM","11:30 AM","12:00 PM","12:30 PM",
  "2:00 PM","2:30 PM","3:00 PM","3:30 PM","4:00 PM",
];

// ── State ──

let state = { bank: null, branch: null, service: null, date: null, slot: null };
let bookedMap = {};

// ── Helpers ──

function getInitials(name) {
  return name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
}

function el(id) { return document.getElementById(id); }

function goTo(n) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  el("s" + n).classList.add("active");
  updateProgress(n);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateProgress(current) {
  for (let i = 1; i <= 5; i++) {
    const step = el("ps" + i);
    const dot  = step.querySelector(".step-dot");
    if (i < current) {
      step.className = "step done";
      dot.innerHTML = '<i class="ti ti-check" style="font-size:11px;" aria-hidden="true"></i>';
    } else if (i === current && current <= 5) {
      step.className = "step active";
      dot.textContent = i;
    } else {
      step.className = "step";
      dot.textContent = i;
    }
  }
}

// ── Render: Banks ──

function renderBanks(filter = "") {
  const grid = el("bankGrid");
  grid.innerHTML = "";
  const filtered = BANKS.filter(b =>
    b.name.toLowerCase().includes(filter.toLowerCase())
  );
  if (filtered.length === 0) {
    grid.innerHTML = '<p style="color:var(--text-3);font-size:14px;grid-column:1/-1;">No banks found.</p>';
    return;
  }
  filtered.forEach(b => {
    const card = document.createElement("div");
    card.className = "bank-card";
    card.innerHTML = `
      <div class="bank-logo" style="background:${b.color};">${getInitials(b.name)}</div>
      <div>
        <div class="bank-name">${b.name}</div>
        <div class="bank-type">${b.type} sector</div>
      </div>
    `;
    card.addEventListener("click", () => {
      state.bank = b;
      state.branch = null;
      state.service = null;
      state.date = null;
      state.slot = null;
      renderBranches();
      goTo(2);
    });
    grid.appendChild(card);
  });
}

// ── Render: Branches ──

function renderBranches() {
  el("branchTitle").textContent = `${state.bank.name} — Select branch`;
  const list = el("branchList");
  list.innerHTML = "";
  BRANCHES.forEach(br => {
    const card = document.createElement("div");
    card.className = "branch-card";
    card.innerHTML = `
      <div>
        <div class="branch-name">${state.bank.name}, ${br.name}</div>
        <div class="branch-addr">${br.address}</div>
      </div>
      <span class="branch-dist">
        <i class="ti ti-map-pin" style="font-size:12px;vertical-align:-1px;" aria-hidden="true"></i>
        ${br.dist}
      </span>
    `;
    card.addEventListener("click", () => {
      document.querySelectorAll(".branch-card").forEach(c => c.classList.remove("selected"));
      card.classList.add("selected");
      state.branch = br.name;
      setTimeout(() => { renderServices(); goTo(3); }, 200);
    });
    list.appendChild(card);
  });
}

// ── Render: Services ──

function renderServices() {
  const grid = el("serviceGrid");
  grid.innerHTML = "";
  SERVICES.forEach(s => {
    const card = document.createElement("div");
    card.className = "service-card";
    card.innerHTML = `
      <i class="ti ${s.icon} service-icon" aria-hidden="true"></i>
      <div class="service-name">${s.name}</div>
    `;
    card.addEventListener("click", () => {
      document.querySelectorAll(".service-card").forEach(c => c.classList.remove("selected"));
      card.classList.add("selected");
      state.service = s.name;
      setTimeout(() => { renderSlots(); goTo(4); }, 200);
    });
    grid.appendChild(card);
  });
}

// ── Render: Date & Slot Picker ──

function renderSlots() {
  const dateRow = el("dateRow");
  dateRow.innerHTML = "";
  const days   = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const today  = new Date();
  let firstChip = null;

  for (let i = 0; i < 10; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    if (d.getDay() === 0) continue; // skip Sundays

    const chip = document.createElement("div");
    chip.className = "date-chip";
    chip.innerHTML = `
      <div class="dday">${days[d.getDay()]}</div>
      <div class="dnum">${d.getDate()}</div>
      <div class="dmon">${months[d.getMonth()]}</div>
    `;
    chip.dataset.date = d.toDateString();
    chip.addEventListener("click", () => {
      document.querySelectorAll(".date-chip").forEach(c => c.classList.remove("selected"));
      chip.classList.add("selected");
      state.date = chip.dataset.date;
      state.slot = null;
      el("slotNext").disabled = true;
      renderTimeSlots(state.date);
    });
    dateRow.appendChild(chip);
    if (!firstChip) firstChip = chip;
  }

  if (firstChip) firstChip.click();
}

function renderTimeSlots(dateKey) {
  const cacheKey = (state.bank?.name || "") + "|" + (state.branch || "") + "|" + dateKey;
  if (!bookedMap[cacheKey]) {
    const booked = new Set();
    TIME_SLOTS.forEach(t => { if (Math.random() < 0.3) booked.add(t); });
    bookedMap[cacheKey] = booked;
  }
  const booked = bookedMap[cacheKey];
  const grid = el("slotGrid");
  grid.innerHTML = "";

  TIME_SLOTS.forEach(t => {
    const isBooked = booked.has(t);
    const slot = document.createElement("div");
    slot.className = "slot" + (isBooked ? " booked" : "");
    slot.textContent = t;
    if (!isBooked) {
      slot.addEventListener("click", () => {
        document.querySelectorAll(".slot").forEach(s => s.classList.remove("selected"));
        slot.classList.add("selected");
        state.slot = t;
        el("slotNext").disabled = false;
      });
    }
    grid.appendChild(slot);
  });
}

// ── Confirm Booking ──

function confirmBooking() {
  const name  = el("fname").value.trim()  || "—";
  const phone = el("fphone").value.trim() || "—";
  const email = el("femail").value.trim() || "—";
  const note  = el("fnote").value.trim();
  const id    = "BKS-" + Math.random().toString(36).substr(2, 7).toUpperCase();

  const rows = [
    ["Bank",    state.bank?.name],
    ["Branch",  `${state.bank?.name}, ${state.branch}`],
    ["Service", state.service],
    ["Date",    state.date],
    ["Time",    state.slot],
    ["Name",    name],
    ["Phone",   phone],
    ["Email",   email],
  ];

  if (note) rows.push(["Note", note]);

  el("confirmRows").innerHTML = rows.map(([label, value]) => `
    <div class="confirm-row">
      <span class="confirm-label">${label}</span>
      <span class="confirm-value">${value}</span>
    </div>
  `).join("");

  el("bookingId").textContent = "Booking ID: " + id;
  goTo(6);
}

// ── Reset ──

function resetApp() {
  state = { bank: null, branch: null, service: null, date: null, slot: null };
  el("fname").value = "";
  el("fphone").value = "";
  el("femail").value = "";
  el("fnote").value = "";
  el("bankSearch").value = "";
  renderBanks();
  goTo(1);
}

// ── Init ──

el("bankSearch").addEventListener("input", e => renderBanks(e.target.value));
renderBanks();
