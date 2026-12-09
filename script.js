// Sample van and mountain data
const VAN_CAPACITY = 14;

// Sample Philippine tourist vans with departure schedules and LTO plate numbers
const vanSchedules = [
  { time: "04:00 AM", vanName: "Van 1", model: "Toyota Hiace Commuter Deluxe", plate: "NGA 4821" },
  { time: "06:00 AM", vanName: "Van 2", model: "Nissan NV350 Urvan Premium", plate: "NDQ 7315" },
  { time: "09:00 PM (Night Trip)", vanName: "Van 3", model: "Toyota Hiace GL Grandia", plate: "NCL 9064" }
];
const departureTimes = vanSchedules.map(function (v) { return v.time; });

const mountains = [
  {
    id: "mt-pinatubo", name: "Mt. Pinatubo", image: "images/mt-pinatubo.jpg", location: "Botolan, Zambales / Capas, Tarlac",
    shortDesc: "An iconic volcanic caldera famous for its surreal turquoise crater lake and lahar canyon trek.",
    history: [
      "Mt. Pinatubo is an active stratovolcano located in the Cabusilan Mountains on the tripoint boundary of Zambales, Tarlac, and Pampanga. Before 1991, it was a heavily forested peak home to thousands of indigenous Aeta communities who hunted, farmed, and revered its slopes as the dwelling place of their deity, Apo Namalyari.",
      "In June 1991, Mt. Pinatubo erupted in the second-largest terrestrial volcanic eruption of the 20th century, reshaping Central Luzon's landscape with massive lahar canyons and lowering global temperatures for nearly two years. In the aftermath, rainwater gradually filled the collapsed summit caldera, creating the breathtaking emerald-turquoise Lake Pinatubo.",
      "Today, the trek to Mt. Pinatubo combines a thrilling 4x4 ride across sculpted lahar valleys with a beginner-friendly hike along rocky streams, managed in partnership with local Aeta guides who share stories of resilience, nature's recovery, and ancestral heritage."
    ],
    trail: "Sta. Juliana Capas Trail (approx. 14 km round-trip after 4x4 lahar ride) through flat sandy canyons and shallow streams.",
    duration: "4–5 hours", elevation: "1,486 MASL", difficulty: 2, price: 1150,
    safety: ["Bring sun protection, cap, and scarf for volcanic dust.", "Wear water-friendly trekking sandals or shoes.", "Follow Aeta guide instructions during river crossings."]
  },
  {
    id: "mt-ulap", name: "Mt. Ulap", image: "images/mt-ulap.jpg", location: "Itogon, Benguet",
    shortDesc: "Pine-covered mountain ridges with cool breezes and scenic grassland views.",
    history: [
      "Mt. Ulap is located in Barangay Ampucao in the municipality of Itogon, Benguet, within the Cordillera Central mountain range. Its name comes from the Tagalog word 'ulap,' meaning clouds, inspired by the thick highland mist that frequently drifts across its pine-covered ridges and open grassland slopes.",
      "Long before it became a popular hiking destination, the ridges of Mt. Ulap served as ancestral pathways, hunting grounds, and grazing pastures for the indigenous Ibaloi people. Along the trail, hikers still pass ancient Ibaloi burial caves where elders were traditionally laid to rest in carved wooden coffins, as well as small hillside communities that continue to preserve Cordillera heritage.",
      "In 2015, the local government and residents of Barangay Ampucao officially opened the Mt. Ulap Eco-Trail to promote sustainable community-based tourism. Today, local guides from the barangay protect the mountain's Benguet pine forests, wildlife, and cultural sites while sharing their history with visitors from across the country."
    ],
    trail: "Ampucao to Sta. Fe Traverse (9 km) with gentle ridge climbs and Gungal Rock.",
    duration: "4–6 hours", elevation: "1,846 MASL", difficulty: 3, price: 950,
    safety: ["Bring a jacket for cold wind.", "Wear shoes with good grip.", "Carry at least 2L of water."]
  },
  {
    id: "mt-batulao", name: "Mt. Batulao", image: "images/mt-batulao.jpg", location: "Nasugbu, Batangas",
    shortDesc: "Rolling open grassland ridges and twelve scenic sub-peaks overlooking Batangas and Tagaytay.",
    history: [
      "Rising 811 meters above sea level in Nasugbu, Batangas, Mt. Batulao is an inactive stratovolcano famous for its sweeping knife-edge grassy ridges and panoramic 360-degree views of Balayan Bay, Taal Lake, and Tagaytay Ridge. Its proximity to Metro Manila has made it one of the most cherished training mountains for generations of Filipino hikers.",
      "The name 'Batulao' is believed by locals to come from 'bato sa ilaw' (rock of light), referring to a natural phenomenon during late December when the setting sun shines directly between two prominent peaks, illuminating the rock slopes in a warm golden glow. Local farming families have tended its lower slopes and guided visitors along its trails for decades.",
      "Hikers can choose between the gentler New Trail and the steeper Old Trail featuring short rope-assisted rock scrambles across its iconic series of peaks. Community-run rest huts along the ridge offer fresh buko juice and halo-halo, making Mt. Batulao a warm introduction to Philippine mountaineering."
    ],
    trail: "New Trail to Old Trail Traverse (approx. 8 km) over rolling open ridges and 12 numbered peaks.",
    duration: "4–5 hours", elevation: "811 MASL", difficulty: 4, price: 850,
    safety: ["Bring sunblock, hat, and umbrella - the trail is mostly open.", "Watch your footing on loose soil along steep ridges.", "Carry at least 2L of drinking water."]
  },
  {
    id: "mt-pulag", name: "Mt. Pulag", image: "images/mt-pulag.jpg", location: "Kabayan, Benguet",
    shortDesc: "Luzon's highest peak, famous for its sunrise above a sea of clouds.",
    history: [
      "Standing at 2,922 meters above sea level, Mt. Pulag is the highest peak in Luzon and the third-highest mountain in the Philippines. It spans the borders of Benguet, Ifugao, and Nueva Vizcaya, and is world-famous for its breathtaking sunrise view above a vast 'sea of clouds' and its rare high-altitude dwarf bamboo grasslands.",
      "For centuries, Mt. Pulag has been revered as sacred ground by the indigenous Ibaloi, Kalanguya, and Kankana-ey peoples of the Cordilleras. According to local belief, the summit is the 'playground of the gods' and the spiritual resting place of ancestral souls. Traditional rituals are still respected by local elders before major activities on the mountain, and nearby Kabayan is known for its centuries-old fire mummies.",
      "Because of its fragile montane ecosystem and endangered wildlife - including the Philippine deer, cloud rat, and whiskered pitta - Mt. Pulag was officially proclaimed a National Park on February 20, 1987 under Presidential Proclamation No. 75. Strict park orientations and trail rules are enforced by the DENR to protect its natural and cultural legacy."
    ],
    trail: "Ambangeg Trail (16 km backtrail) passing mossy forest and golden bamboo grasslands.",
    duration: "8–10 hours", elevation: "2,922 MASL", difficulty: 5, price: 1350,
    safety: ["Pack thermal layers and gloves (near 0°C).", "Bring a medical certificate.", "Bring a headlamp with extra batteries."]
  },
  {
    id: "mt-apo", name: "Mt. Apo", image: "images/mt-apo.jpg", location: "Davao del Sur",
    shortDesc: "The highest mountain in the Philippines with volcanic boulders and mossy forests.",
    history: [
      "Mt. Apo is the highest mountain in the Philippines at 2,954 meters above sea level and is affectionately called the 'Grandfather of Philippine Mountains.' Located between Davao City, Davao del Sur, and North Cotabato in Mindanao, it is a large dormant stratovolcano topped by a dramatic crater lake, jagged volcanic boulders, and active sulfuric steam vents.",
      "The mountain holds deep cultural and spiritual significance for six indigenous Lumad tribes, including the Bagobo, Manobo, Ubo, Ata, Kagan, and Tagakaolo peoples. In their traditions, 'Apo' is a title of great respect meaning ancestor or elder, and the mountain is considered the sacred home of Mandarangan, the great spirit of the peak, as well as the historic homeland of their forebears.",
      "The first recorded expedition to reach the summit of Mt. Apo took place on October 10, 1880, led by Spanish governor Don Joaquin Rajal with the help of local Bagobo guides led by Datu Manig. Recognizing its extraordinary biodiversity - especially as a vital sanctuary for the critically endangered Philippine Eagle - President Manuel L. Quezon declared Mt. Apo a National Park on May 9, 1936."
    ],
    trail: "Sta. Cruz Trail (34 km) featuring rainforests, sulfur vents, and boulder slopes.",
    duration: "2–3 days", elevation: "2,954 MASL", difficulty: 7, price: 1850,
    safety: ["Train endurance weeks before climbing.", "Bring a mask for sulfur fumes.", "Hire an accredited local guide."]
  },
  {
    id: "mt-guiting", name: "Mt. Guiting-Guiting", image: "images/mt-guiting-guiting.jpg", location: "Sibuyan Island, Romblon",
    shortDesc: "A technical climb famous for jagged saw-tooth ridges and knife-edge trails.",
    history: [
      "Rising dramatically from the center of Sibuyan Island in Romblon, Mt. Guiting-Guiting gets its name from the local Romblomanon word meaning 'saw-toothed,' describing its razor-sharp, jagged rocky ridges that cut across the skyline. Because Sibuyan Island has remained isolated from the rest of the archipelago since its formation, scientists often refer to it as the 'Galapagos of Asia.'",
      "The mountain's steep ultramafic slopes remained largely unexplored by outsiders for generations, protected by dense tropical rainforests and respected by the indigenous Sibuyan Mangyan Tagabukid community who have long lived in harmony with its rivers and forests. Its extreme knife-edge ridges - such as Mayo's Peak, Knife Edge, and Kiss the Wall - made early climbing attempts extraordinarily challenging.",
      "The first recorded successful ascent to the summit was achieved in May 1982 by a pioneering team of Filipino mountaineers from the UP Mountaineers and local guides, establishing Mt. Guiting-Guiting's legendary status as one of the toughest climbs in the Philippines. In 1996, it was proclaimed the Mt. Guiting-Guiting Natural Park to safeguard its endemic plants, pitcher plants, and rare island wildlife."
    ],
    trail: "Tampayan to Olango Traverse with steep rock scrambles and exposed knife-edge ridges.",
    duration: "2–3 days", elevation: "2,058 MASL", difficulty: 9, price: 2200,
    safety: ["For experienced hikers only.", "Wear climbing gloves for sharp rocks.", "Never climb during storms."]
  }
];

// Browser localStorage functions
// Note: localStorage only saves bookings in this browser and does not sync between different users.
const STORAGE_KEY = "quadtrek_bookings";
let selectedMountainId = mountains[0].id;
let selectedDate = "";
let selectedTime = "";
let calYear = new Date().getFullYear();
let calMonth = new Date().getMonth();
let lastBooking = null;
let cancelTargetRef = "";

function getBookings() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
}

function saveBookings(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function getAvailableSeats(mountainId, date, time) {
  const bookings = getBookings();
  let booked = 0;
  for (let i = 0; i < bookings.length; i++) {
    // Only count active (Confirmed) bookings; cancelled bookings return their seats
    if (
      bookings[i].status !== "Cancelled" &&
      bookings[i].mountainId === mountainId &&
      bookings[i].date === date &&
      bookings[i].time === time
    ) {
      booked += bookings[i].seats;
    }
  }
  return Math.max(0, VAN_CAPACITY - booked);
}

// Helper functions
function getDifficulty(rating) {
  if (rating <= 3) return { label: "Easy", cls: "easy" };
  if (rating <= 6) return { label: "Moderate", cls: "moderate" };
  if (rating <= 8) return { label: "Difficult", cls: "difficult" };
  return { label: "Extreme", cls: "extreme" };
}

function findMountain(id) {
  return mountains.find(function (m) { return m.id === id; }) || mountains[0];
}

function calculateTotal(seats, price) {
  return seats * price;
}

function formatPeso(num) {
  return "₱" + Number(num).toLocaleString("en-PH");
}

// Mountain cards, filters, and page navigation
let activeFilter = "all";

function filterMountains(level) {
  activeFilter = level;
  // Highlight the active filter pill across both Home and Mountains slides
  const pills = document.querySelectorAll(".filter-pill");
  for (let i = 0; i < pills.length; i++) {
    const label = pills[i].textContent.trim();
    const isMatch = (level === "all" && label === "All") || label === level;
    pills[i].classList.toggle("active", isMatch);
  }
  displayMountains();
}

function buildMountainCardsHtml() {
  const today = new Date().toISOString().split("T")[0];
  let html = "";
  for (let i = 0; i < mountains.length; i++) {
    const m = mountains[i];
    const d = getDifficulty(m.difficulty);
    if (activeFilter !== "all" && d.label !== activeFilter) continue;

    const seatsToday = getAvailableSeats(m.id, today, departureTimes[0]);
    const availClass = seatsToday === 0 ? "m-card-avail is-full" : "m-card-avail";
    const availText = seatsToday === 0
      ? "FULL for 04:00 AM today"
      : "Next available: Today (" + seatsToday + " seats left)";

    html +=
      '<div class="m-card">' +
        '<div class="m-thumb" onclick="openMountainDetail(\'' + m.id + '\', \'booking\')">' +
          '<img src="' + m.image + '" alt="' + m.name + '">' +
          '<div class="m-thumb-overlay">' +
            '<div class="m-thumb-top">' +
              '<span class="diff-pill"><span class="diff-dot ' + d.cls + '"></span>' + d.label + '</span>' +
              '<span class="price-pill">' + formatPeso(m.price) + ' / pax</span>' +
            '</div>' +
            '<div class="m-thumb-bottom">' +
              '<h3>' + m.name + '</h3>' +
              '<p>&#128205; ' + m.location + '</p>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="m-card-content">' +
          '<div class="m-stat-bar">' +
            '<div class="m-stat-item"><strong>' + m.elevation.replace(" MASL", "") + '</strong><span>MASL</span></div>' +
            '<div class="m-stat-item"><strong>' + m.duration + '</strong><span>Duration</span></div>' +
            '<div class="m-stat-item"><strong>' + departureTimes.length + ' vans</strong><span>Per day</span></div>' +
          '</div>' +
          '<div class="' + availClass + '"><span class="avail-dot"></span>' + availText + '</div>' +
          '<div class="m-card-actions">' +
            '<button type="button" class="btn-check" onclick="openMountainDetail(\'' + m.id + '\', \'booking\')">Check availability</button>' +
            '<button type="button" class="btn-history" onclick="openMountainDetail(\'' + m.id + '\', \'history\')">&#128220; History</button>' +
          '</div>' +
        '</div>' +
      '</div>';
  }
  return html;
}

function displayMountains() {
  const cardsHtml = buildMountainCardsHtml();
  document.getElementById("homeMountainList").innerHTML = cardsHtml;
  document.getElementById("mountainList").innerHTML = cardsHtml;
}

// Switch between the slides: "home", "mountains", "bookings", "about", and "detail"
function showPage(pageName) {
  const pages = ["home", "mountains", "bookings", "about", "detail"];
  for (let i = 0; i < pages.length; i++) {
    const p = pages[i];
    document.getElementById("page-" + p).classList.toggle("hidden", p !== pageName);
  }
  document.getElementById("nav-home").classList.toggle("active", pageName === "home");
  document.getElementById("nav-mountains").classList.toggle("active", pageName === "mountains" || pageName === "detail");
  document.getElementById("nav-bookings").classList.toggle("active", pageName === "bookings");
  document.getElementById("nav-about").classList.toggle("active", pageName === "about");
  document.querySelector(".navbar").classList.toggle("solid", pageName !== "home");
  if (pageName === "home" || pageName === "mountains") displayMountains();
  if (pageName === "bookings") displayBookingHistory();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Switch between the two tabs inside a mountain: "booking" or "history"
function switchDetailTab(tab) {
  document.getElementById("tab-booking").classList.toggle("active", tab === "booking");
  document.getElementById("tab-history").classList.toggle("active", tab === "history");
  document.getElementById("panel-booking").classList.toggle("hidden", tab !== "booking");
  document.getElementById("panel-history").classList.toggle("hidden", tab !== "history");
}

// Highlight current booking step (1: Pick a day, 2: Choose a van, 3: Your details)
function updateSteps(activeStep) {
  document.getElementById("step-1").classList.toggle("active", activeStep >= 1);
  document.getElementById("step-2").classList.toggle("active", activeStep >= 2);
  document.getElementById("step-3").classList.toggle("active", activeStep >= 3);
}

// Open the selected mountain's full profile, calendar, and inside booking view
function openMountainDetail(id, startTab) {
  selectedMountainId = id;
  selectedDate = "";
  selectedTime = "";
  const now = new Date();
  calYear = now.getFullYear();
  calMonth = now.getMonth();

  const m = findMountain(id);
  const d = getDifficulty(m.difficulty);

  // Fill hero banner
  document.getElementById("detailHeroBanner").style.backgroundImage = "url('" + m.image + "')";
  document.getElementById("detailName").textContent = m.name;
  document.getElementById("detailLocation").innerHTML = "&#128205; " + m.location;
  document.getElementById("detailElevation").textContent = m.elevation;
  document.getElementById("detailDuration").textContent = m.duration;
  document.getElementById("detailPrice").textContent = formatPeso(m.price);
  document.getElementById("detailDifficulty").textContent = m.difficulty + "/9 • " + d.label;

  // Fill History & Quick Facts tab
  document.getElementById("detailDesc").textContent = m.shortDesc;
  document.getElementById("detailTrail").textContent = m.trail;
  document.getElementById("quickFactsImg").src = m.image;
  document.getElementById("quickFactsImg").alt = m.name;
  document.getElementById("qfElevation").textContent = m.elevation;
  document.getElementById("qfLocation").textContent = m.location;
  document.getElementById("qfDifficulty").textContent = m.difficulty + "/9 (" + d.label + ")";
  document.getElementById("qfDuration").textContent = m.duration;
  document.getElementById("qfPrice").textContent = formatPeso(m.price) + " / pax";

  let historyHtml = "";
  for (let i = 0; i < m.history.length; i++) historyHtml += "<p>" + m.history[i] + "</p>";
  document.getElementById("detailHistory").innerHTML = historyHtml;

  let safetyHtml = "";
  for (let i = 0; i < m.safety.length; i++) safetyHtml += "<li>" + m.safety[i] + "</li>";
  document.getElementById("detailSafety").innerHTML = safetyHtml;

  // Reset booking panels & render calendar
  document.getElementById("bookingForm").classList.add("hidden");
  document.getElementById("receiptSection").classList.add("hidden");
  document.getElementById("formError").classList.add("hidden");
  document.getElementById("vanSlotsList").innerHTML = "";
  document.getElementById("selectedDateLabel").textContent = "Pick a green or yellow date on the calendar to see available vans.";

  updateSteps(1);
  renderCalendar();
  switchDetailTab(startTab === "history" ? "history" : "booking");
  showPage("detail");
}

// Calendar, van slots, and booking form
function changeMonth(offset) {
  calMonth += offset;
  if (calMonth < 0) { calMonth = 11; calYear--; }
  if (calMonth > 11) { calMonth = 0; calYear++; }
  renderCalendar();
}

function getTotalSeatsForDate(mountainId, dateStr) {
  let total = 0;
  for (let i = 0; i < departureTimes.length; i++) {
    total += getAvailableSeats(mountainId, dateStr, departureTimes[i]);
  }
  return total;
}

function renderCalendar() {
  const monthNames = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  document.getElementById("calendarMonthLabel").textContent = monthNames[calMonth] + " " + calYear;

  const grid = document.getElementById("calendarGrid");
  grid.innerHTML = "";

  const firstDay = new Date(calYear, calMonth, 1).getDay();
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
  const todayStr = new Date().toISOString().split("T")[0];

  // Empty spacer cells before the 1st of the month
  for (let i = 0; i < firstDay; i++) {
    grid.innerHTML += '<div class="cal-day empty"></div>';
  }

  // Render each day of the month
  for (let day = 1; day <= daysInMonth; day++) {
    const mm = String(calMonth + 1).padStart(2, "0");
    const dd = String(day).padStart(2, "0");
    const dateStr = calYear + "-" + mm + "-" + dd;

    if (dateStr < todayStr) {
      grid.innerHTML += '<button type="button" class="cal-day past" disabled><strong>' + day + '</strong></button>';
    } else {
      const seatsLeft = getTotalSeatsForDate(selectedMountainId, dateStr);
      let cls = "avail";
      let sub = seatsLeft + " seats";
      if (seatsLeft === 0) { cls = "full"; sub = "Full"; }
      else if (seatsLeft <= 10) { cls = "low"; }
      if (dateStr === selectedDate) cls += " selected";

      const dis = seatsLeft === 0 ? " disabled" : "";
      grid.innerHTML +=
        '<button type="button" class="cal-day ' + cls + '"' + dis + ' onclick="selectCalendarDate(\'' + dateStr + '\')">' +
          '<strong>' + day + '</strong><small>' + sub + '</small>' +
        '</button>';
    }
  }
}

function selectCalendarDate(dateStr) {
  selectedDate = dateStr;
  selectedTime = "";
  document.getElementById("bookingForm").classList.add("hidden");
  document.getElementById("receiptSection").classList.add("hidden");
  document.getElementById("formError").classList.add("hidden");
  updateSteps(2);
  renderCalendar();
  renderVanSlots();
}

function findVanByTime(time) {
  return vanSchedules.find(function (v) { return v.time === time; }) || vanSchedules[0];
}

function renderVanSlots() {
  const list = document.getElementById("vanSlotsList");
  list.innerHTML = "";
  document.getElementById("selectedDateLabel").textContent = "Available vans on " + selectedDate + ":";

  for (let i = 0; i < vanSchedules.length; i++) {
    const v = vanSchedules[i];
    const avail = getAvailableSeats(selectedMountainId, selectedDate, v.time);
    const isFull = avail === 0;
    const selCls = v.time === selectedTime ? " selected" : "";
    const statusBadge = isFull
      ? '<span class="status full-status">FULL</span>'
      : '<span class="status available">' + avail + ' seats left</span>';

    list.innerHTML +=
      '<button type="button" class="van-slot' + selCls + '"' + (isFull ? " disabled" : "") + ' onclick="selectVanSlot(\'' + v.time + '\')">' +
        '<div><strong>' + v.vanName + '  -  ' + v.time + '</strong><span>' + v.model + ' • Plate: <b>' + v.plate + '</b></span></div>' +
        statusBadge +
      '</button>';
  }
}

function selectVanSlot(time) {
  selectedTime = time;
  updateSteps(3);
  renderVanSlots();
  document.getElementById("bookingForm").classList.remove("hidden");
  document.getElementById("receiptSection").classList.add("hidden");
  updateAvailability();
}

function updateAvailability() {
  if (!selectedDate || !selectedTime) return;
  const m = findMountain(selectedMountainId);
  const v = findVanByTime(selectedTime);
  const avail = getAvailableSeats(m.id, selectedDate, selectedTime);
  const seatInput = document.getElementById("seatCount");
  const badge = document.getElementById("vanStatusBadge");
  const btn = document.getElementById("confirmBtn");

  document.getElementById("selectedTripSummary").textContent = selectedDate + " • " + selectedTime;
  document.getElementById("assignedVanText").textContent = v.model + " (" + v.plate + ")";
  document.getElementById("pricePerSeatText").textContent = formatPeso(m.price);
  document.getElementById("availableSeatsText").textContent = avail + " / " + VAN_CAPACITY + " seats";

  if (avail === 0) {
    badge.textContent = "FULL"; badge.className = "status full-status";
    seatInput.value = 0; seatInput.disabled = true; btn.disabled = true;
    document.getElementById("totalPriceText").textContent = "₱0";
  } else {
    badge.textContent = "AVAILABLE"; badge.className = "status available";
    seatInput.disabled = false; seatInput.max = avail; btn.disabled = false;
    let seats = parseInt(seatInput.value, 10) || 1;
    if (seats < 1) seats = 1;
    if (seats > avail) seats = avail;
    seatInput.value = seats;
    document.getElementById("totalPriceText").textContent = formatPeso(calculateTotal(seats, m.price));
  }
}

function handleBooking(event) {
  event.preventDefault();
  const err = document.getElementById("formError");
  const m = findMountain(selectedMountainId);
  const pickup = document.getElementById("pickupLocation").value;
  const seats = parseInt(document.getElementById("seatCount").value, 10);
  const name = document.getElementById("customerName").value.trim();
  const email = document.getElementById("customerEmail").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const avail = getAvailableSeats(m.id, selectedDate, selectedTime);

  let msg = "";
  if (!selectedDate || !selectedTime) msg = "Please pick a date and van slot first.";
  else if (avail === 0) msg = "This van is already FULL.";
  else if (seats < 1 || seats > avail) msg = "Select between 1 and " + avail + " seat(s).";
  else if (name.length < 2) msg = "Please enter your full name.";
  else if (!email.includes("@") || !email.includes(".")) msg = "Please enter a valid email address.";
  else if (phone.length < 10) msg = "Please enter a valid phone number.";

  if (msg) { err.textContent = msg; err.classList.remove("hidden"); return; }
  err.classList.add("hidden");

  const v = findVanByTime(selectedTime);
  const booking = {
    ref: "QT-" + new Date().getFullYear() + "-" + Math.floor(1000 + Math.random() * 9000),
    name: name, email: email, phone: phone, mountainId: m.id, mountain: m.name,
    date: selectedDate, time: selectedTime, vanModel: v.model, vanPlate: v.plate,
    pickup: pickup, seats: seats, price: m.price,
    total: calculateTotal(seats, m.price), status: "Confirmed"
  };
  const bookings = getBookings();
  bookings.push(booking);
  saveBookings(bookings);
  lastBooking = booking;

  document.getElementById("customerName").value = "";
  document.getElementById("customerEmail").value = "";
  document.getElementById("customerPhone").value = "";

  renderCalendar();
  renderVanSlots();
  updateAvailability();
  displayMountains();
  showReceipt(booking);
}

function showReceipt(b) {
  document.getElementById("receiptDetails").innerHTML =
    '<div class="receipt-row"><span>Reference Number</span><strong>' + b.ref + '</strong></div>' +
    '<div class="receipt-row"><span>Customer Name</span><strong>' + b.name + '</strong></div>' +
    '<div class="receipt-row"><span>Email Address</span><strong>' + b.email + '</strong></div>' +
    '<div class="receipt-row"><span>Phone Number</span><strong>' + b.phone + '</strong></div>' +
    '<div class="receipt-row"><span>Mountain</span><strong>' + b.mountain + '</strong></div>' +
    '<div class="receipt-row"><span>Hiking Date</span><strong>' + b.date + '</strong></div>' +
    '<div class="receipt-row"><span>Departure Time</span><strong>' + b.time + '</strong></div>' +
    '<div class="receipt-row"><span>Van Unit</span><strong>' + b.vanModel + '</strong></div>' +
    '<div class="receipt-row"><span>Plate Number</span><strong>' + b.vanPlate + '</strong></div>' +
    '<div class="receipt-row"><span>Pick-up Location</span><strong>' + b.pickup + '</strong></div>' +
    '<div class="receipt-row"><span>Seats</span><strong>' + b.seats + '</strong></div>' +
    '<div class="receipt-row"><span>Price per Seat</span><strong>' + formatPeso(b.price) + '</strong></div>' +
    '<div class="receipt-row"><span>Status</span><strong class="status available">' + b.status + '</strong></div>' +
    '<div class="receipt-row receipt-total"><span>Total Amount</span><strong>' + formatPeso(b.total) + '</strong></div>';
  document.getElementById("receiptSection").classList.remove("hidden");
}

function closeReceipt() {
  document.getElementById("receiptSection").classList.add("hidden");
}

function printReceipt() { window.print(); }

function downloadReceipt() {
  if (!lastBooking) return;
  const b = lastBooking;
  const text = "QUADTREK BOOKING RECEIPT\nRef: " + b.ref + "\nName: " + b.name + "\nEmail: " + b.email +
    "\nPhone: " + b.phone + "\nMountain: " + b.mountain + "\nDate: " + b.date + "\nTime: " + b.time +
    "\nVan Unit: " + b.vanModel + "\nPlate Number: " + b.vanPlate +
    "\nPick-up: " + b.pickup + "\nSeats: " + b.seats + "\nPrice/Seat: " + formatPeso(b.price) +
    "\nTotal: " + formatPeso(b.total) + "\nStatus: " + b.status;
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
  link.download = "Receipt-" + b.ref + ".txt";
  link.click();
}

function backToHome() {
  document.getElementById("receiptSection").classList.add("hidden");
  showPage("home");
}

// Smooth cross-fade slideshow for the Home hero background photos
function startHeroSlideshow() {
  const slides = document.querySelectorAll(".hero-bg");
  let index = 0;
  setInterval(function () {
    slides[index].classList.remove("active");
    index = (index + 1) % slides.length;
    slides[index].classList.add("active");
  }, 4500);
}

// Booking history and cancellation
function displayBookingHistory() {
  const container = document.getElementById("bookingHistoryList");
  const bookings = getBookings();

  if (bookings.length === 0) {
    container.innerHTML =
      '<div class="card empty-history" style="grid-column: 1 / -1;">' +
        '<h3>No bookings yet</h3>' +
        '<p>Once you reserve a hiking van seat, your confirmation history will appear here.</p>' +
        '<button type="button" class="btn btn-green" style="margin-top:14px;" onclick="showPage(\'mountains\')">Browse Mountains</button>' +
      '</div>';
    return;
  }

  let html = "";
  // Show newest bookings first
  for (let i = bookings.length - 1; i >= 0; i--) {
    const b = bookings[i];
    const isCancelled = b.status === "Cancelled";
    const statusCls = isCancelled ? "status full-status" : "status available";
    const cardCls = isCancelled ? "card history-card is-cancelled" : "card history-card";

    html +=
      '<div class="' + cardCls + '">' +
        '<div class="history-top">' +
          '<span class="history-ref">' + b.ref + '</span>' +
          '<span class="' + statusCls + '">' + b.status + '</span>' +
        '</div>' +
        '<div class="history-meta">' +
          '<strong>' + b.mountain + '</strong><br>' +
          'Date &amp; Time: ' + b.date + ' • ' + b.time + '<br>' +
          'Van: ' + (b.vanModel || "Tourist Van") + ' (' + (b.vanPlate || "N/A") + ')<br>' +
          'Pick-up: ' + (b.pickup || "Cubao Terminal") + '<br>' +
          'Passenger: ' + b.name + ' (' + b.seats + ' seat' + (b.seats > 1 ? "s" : "") + ')<br>' +
          'Total Paid: <strong>' + formatPeso(b.total) + '</strong>' +
        '</div>' +
        (isCancelled
          ? '<div class="cancel-reason-box"><strong>Cancellation Reason:</strong> ' + (b.cancelReason || "No reason provided") + '</div>'
          : '<div class="history-actions">' +
              '<button type="button" class="btn btn-green" onclick="reopenReceipt(\'' + b.ref + '\')">View Receipt</button>' +
              '<button type="button" class="btn btn-danger" onclick="openCancelModal(\'' + b.ref + '\')">Cancel Booking</button>' +
            '</div>') +
      '</div>';
  }
  container.innerHTML = html;
}

function reopenReceipt(ref) {
  const bookings = getBookings();
  for (let i = 0; i < bookings.length; i++) {
    if (bookings[i].ref === ref) {
      lastBooking = bookings[i];
      showReceipt(bookings[i]);
      return;
    }
  }
}

function openCancelModal(ref) {
  cancelTargetRef = ref;
  const bookings = getBookings();
  for (let i = 0; i < bookings.length; i++) {
    if (bookings[i].ref === ref) {
      document.getElementById("cancelBookingSummary").textContent =
        ref + "  -  " + bookings[i].mountain + " (" + bookings[i].date + ", " + bookings[i].time + ")";
      break;
    }
  }
  document.getElementById("cancelReasonSelect").value = "Change of schedule";
  document.getElementById("cancelReasonNote").value = "";
  document.getElementById("cancelError").classList.add("hidden");
  document.getElementById("cancelModal").classList.remove("hidden");
}

function closeCancelModal() {
  document.getElementById("cancelModal").classList.add("hidden");
  cancelTargetRef = "";
}

function handleCancelSubmit(event) {
  event.preventDefault();
  const reasonSelect = document.getElementById("cancelReasonSelect").value;
  const reasonNote = document.getElementById("cancelReasonNote").value.trim();
  const err = document.getElementById("cancelError");

  if (reasonSelect === "Other" && reasonNote.length < 3) {
    err.textContent = "Please type your reason for cancelling.";
    err.classList.remove("hidden");
    return;
  }
  err.classList.add("hidden");

  const finalReason = reasonNote ? reasonSelect + "  -  " + reasonNote : reasonSelect;
  const bookings = getBookings();
  for (let i = 0; i < bookings.length; i++) {
    if (bookings[i].ref === cancelTargetRef) {
      bookings[i].status = "Cancelled";
      bookings[i].cancelReason = finalReason;
      break;
    }
  }
  saveBookings(bookings);
  closeCancelModal();
  displayBookingHistory();
  displayMountains();
}

function clearAllBookings() {
  if (confirm("Clear all booking history in this browser? All van seats will return to full capacity.")) {
    localStorage.removeItem(STORAGE_KEY);
    displayBookingHistory();
    displayMountains();
  }
}

// Start app when page loads
window.addEventListener("DOMContentLoaded", function () {
  displayMountains();
  startHeroSlideshow();

  document.getElementById("seatCount").addEventListener("input", updateAvailability);
  document.getElementById("bookingForm").addEventListener("submit", handleBooking);
  document.getElementById("cancelForm").addEventListener("submit", handleCancelSubmit);
  document.getElementById("resetBtn").addEventListener("click", function () {
    if (confirm("Reset all demo bookings in this browser?")) {
      localStorage.removeItem(STORAGE_KEY);
      document.getElementById("receiptSection").classList.add("hidden");
      renderCalendar();
      if (selectedDate) renderVanSlots();
      updateAvailability();
      displayMountains();
    }
  });
});
