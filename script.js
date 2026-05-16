const localDay = document.querySelector("#localDay");
const localDate = document.querySelector("#localDate");
const myanmarTime = document.querySelector("#myanmarTime");
const myanmarPeriod = document.querySelector("#myanmarPeriod");
const myanmarDate = document.querySelector("#myanmarDate");
const worldGrid = document.querySelector("#worldGrid");
const syncLabel = document.querySelector("#syncLabel");

const worldClocks = [
  {
    city: "Tokyo",
    zone: "Japan",
    timeZone: "Asia/Tokyo"
  },
  {
    city: "Dubai",
    zone: "UAE",
    timeZone: "Asia/Dubai"
  },
  {
    city: "London",
    zone: "United Kingdom",
    timeZone: "Europe/London"
  },
  {
    city: "New York",
    zone: "United States",
    timeZone: "America/New_York"
  },
  {
    city: "Bangkok",
    zone: "Thailand",
    timeZone: "Asia/Bangkok"
  },
  {
    city: "Singapore",
    zone: "Singapore",
    timeZone: "Asia/Singapore"
  },
  {
    city: "Sydney",
    zone: "Australia",
    timeZone: "Australia/Sydney"
  },
  {
    city: "Paris",
    zone: "France",
    timeZone: "Europe/Paris"
  }
];

function formatTime(date, timeZone) {
  return new Intl.DateTimeFormat("en", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  }).formatToParts(date);
}

function getTimeParts(date, timeZone) {
  const parts = formatTime(date, timeZone);
  const hour = parts.find((part) => part.type === "hour").value;
  const minute = parts.find((part) => part.type === "minute").value;
  const second = parts.find((part) => part.type === "second").value;
  const dayPeriod = parts.find((part) => part.type === "dayPeriod").value;

  return {
    time: `${hour}:${minute}:${second}`,
    period: dayPeriod
  };
}

function formatDate(date, timeZone, style = "long") {
  return new Intl.DateTimeFormat("en", {
    timeZone,
    weekday: style,
    month: "long",
    day: "numeric",
    year: "numeric"
  }).format(date);
}

function createWorldClockCards() {
  worldClocks.forEach((clock) => {
    const card = document.createElement("article");
    card.className = "world-card";
    card.dataset.timeZone = clock.timeZone;

    card.innerHTML = `
      <div class="city-row">
        <div>
          <p class="city-name">${clock.city}</p>
          <p class="world-date" data-role="date">Loading</p>
        </div>
        <span class="city-zone">${clock.zone}</span>
      </div>
      <div class="world-time" data-role="time">00:00:00</div>
    `;

    worldGrid.appendChild(card);
  });
}

function updateLocalDate(now) {
  localDay.textContent = new Intl.DateTimeFormat("en", {
    weekday: "long"
  }).format(now);

  localDate.textContent = new Intl.DateTimeFormat("en", {
    month: "long",
    day: "numeric",
    year: "numeric"
  }).format(now);
}

function updateMyanmarClock(now) {
  const { time, period } = getTimeParts(now, "Asia/Yangon");

  myanmarTime.textContent = time;
  myanmarPeriod.textContent = period;
  myanmarDate.textContent = formatDate(now, "Asia/Yangon");
}

function updateWorldClocks(now) {
  const cards = document.querySelectorAll(".world-card");

  cards.forEach((card) => {
    const { time, period } = getTimeParts(now, card.dataset.timeZone);
    const timeElement = card.querySelector('[data-role="time"]');
    const dateElement = card.querySelector('[data-role="date"]');

    timeElement.textContent = `${time} ${period}`;
    dateElement.textContent = formatDate(now, card.dataset.timeZone, "short");
  });
}

function tick() {
  const now = new Date();

  updateLocalDate(now);
  updateMyanmarClock(now);
  updateWorldClocks(now);
  syncLabel.textContent = `Live :${String(now.getSeconds()).padStart(2, "0")}`;
}

createWorldClockCards();
tick();
setInterval(tick, 1000);
