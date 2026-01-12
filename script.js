const heroes = [
  {name:"Iron Man",
   color:"#b91c1c",
   btc:532.45,
   img:"images/Iron Man.png",
   desc:"Tony Stark, geniu miliardar.",
   movies:["Iron Man","Avengers"],
   series:[],
   relations:["Captain America (prieten)","Thanos (dușman)"]
  },

  {name:"Captain America",
   color:"#1f6feb",
   btc:15.32,
   img:"images/Captain America.png",
   desc:"Simbolul libertății.",
   movies:["The First Avenger","Avengers"],
   series:["Falcon & Winter Soldier"],
   relations:["Iron Man (prieten)","Bucky (frate)"]
  },

  {name:"Thor",
    color:"#facc15",
    btc:123.67,
    img:"images/Thor.jpg",
   desc:"Zeul tunetului.",
   movies:["Thor","Ragnarok"],
   series:[],
   relations:["Loki (frate)","Hulk (prieten)"]
  },

  {name:"Hulk",
    color:"#22c55e",
    btc:78.11,
    img:"images/Hulk.png",
   desc:"Forță pură.",
   movies:["Avengers"],
   series:[],
   relations:["Thor (prieten)"]
  },

  {name:"Black Widow",
    color:"#991b1b",
    btc:8.93,
    img:"images/Black Widow.png",
   desc:"Spioană de elită.",
   movies:["Black Widow"],
   series:[],
   relations:["Hawkeye (prieten)"]
  },

  {name:"Doctor Strange",
    color:"#a855f7",
    btc:42.18,
    img:"images/Dr. Strange.png",
   desc:"Maestru al artelor mistice.",
   movies:["Doctor Strange"],
   series:["What If..."],
   relations:["Wong (aliat)"]
  },

  {name:"Black Panther",
    color:"#111827",
    btc:287.91,
    img:"images/Black Panther.png",
   desc:"Regele Wakandei.",
   movies:["Black Panther"],
   series:[],
   relations:["Shuri (soră)"]
  },

  {name:"Scarlet Witch",
    color:"#be123c",
    btc:6.54,
    img:"images/Wanda.png",
   desc:"Puteri haotice.",
   movies:["Avengers"],
   series:["WandaVision"],
   relations:["Vision (soț)"]
  },

  {name:"Spider-Man",
    color:"#dc2626",
    btc:2.87,
    img:"images/Spiderman.png",
   desc:"Erou adolescent.",
   movies:["Spider-Man"],
   series:[],
   relations:["Iron Man (mentor)"]
  },

  {name:"Loki",
    color:"#22c55e",
    btc:51.44,
    img:"images/Loki.png",
   desc:"Zeul înșelătoriei.",
   movies:["Thor"],
   series:["Loki"],
   relations:["Thor (frate)"]
  }
];

let index = 0;
let btcPrice = 0;

const heroName = document.getElementById("heroName");
const heroImage = document.getElementById("heroImage");
const heroDesc = document.getElementById("heroDesc");
const movies = document.getElementById("movies");
const series = document.getElementById("series");
const relations = document.getElementById("relations");
const btcAmount = document.getElementById("btcAmount");
const btcValue = document.getElementById("btcValue");

function loadHero() 
{
  const h = heroes[index];
  document.body.style.background = `radial-gradient(circle at top, ${h.color}, #0b0d1c)`;

  heroName.textContent = h.name;
  heroImage.src = h.img;
  heroDesc.textContent = h.desc;

  movies.innerHTML = h.movies.map(m => `<li>${m}</li>`).join("");
  series.innerHTML = h.series.map(s => `<li>${s}</li>`).join("");
  relations.innerHTML = h.relations.map(r => `<li>${r}</li>`).join("");
  const currentSymbol = cryptoSelect.value.replace("USDT", ""); 
  document.querySelector("#btcAmount").previousElementSibling.innerHTML = `<strong>${currentSymbol}:</strong>`;

  btcAmount.textContent = h.btc;
  btcValue.textContent = "$" + (h.btc * btcPrice).toFixed(2);
}

async function loadBTC() {
  const res = await fetch("https://api.binance.com/api/v3/ticker/price?symbol=BTCUSDT");
  const data = await res.json();
  btcPrice = parseFloat(data.price);
  document.getElementById("btcPrice").textContent = "$" + btcPrice.toFixed(2);
  loadHero();
}
// TOGGLE CONTROLS
const toggleBtn = document.querySelector(".toggle-controls");
const controls = document.getElementById("controls");

toggleBtn.addEventListener("click", e => {
  e.stopPropagation(); // NU declanșează click-ul global
  controls.classList.toggle("hidden");
});

// BUTON NEXT
document.getElementById("nextBtn").onclick = () => {
  index = (index + 1) % heroes.length;
  loadHero();
};

// TASTE
document.addEventListener("keydown", e => {
  const key = e.key.toLowerCase();

  if (key === "n") {
    index = (index + 1) % heroes.length;
    loadHero();
  }

  if (key === "p") {
    index = (index - 1 + heroes.length) % heroes.length;
    loadHero();
  }
  if (key === "b") {
    loadBTC();
  }

  if (key === "c") {
    changeThemeColor();
  }
});
function changeThemeColor() {
  const colors = ["#1f6feb", "#b91c1c", "#22c55e", "#a855f7", 
    "#facc15"];
  const random = colors[Math.floor(Math.random() * colors.length)];

  document.body.style.background =
    `radial-gradient(circle at top, ${random}, #0b0d1c)`;
}
// CLICK – FIGURINĂ
document.addEventListener("click", e => {
  // NU declanșa când dai click pe butoane sau meniu
  if (e.target.closest("button") || e.target.closest(".controls-panel")) 
    return;

  const img = document.createElement("img");
  img.src = heroes[index].img;
  img.className = "click-hero";

  img.style.left = e.clientX + "px";
  img.style.top = e.clientY + "px";

  document.body.appendChild(img);

  setTimeout(() => img.remove(), 1200);
});
loadBTC();
const BINANCE_API = "https://api.binance.com/api/v3/ticker/price";

const cryptoSelect = document.getElementById("cryptoSelect");
const cryptoPriceEl = document.getElementById("cryptoPrice");
const refreshBtn = document.getElementById("refreshPrice");
setInterval(() => {
  fetchCryptoPrice(cryptoSelect.value);
}, 10000);
/* ======================
   LOGGING HELPER
====================== */
function logStage(stage, message, type = "info") {
  const prefix = `[BINANCE][${stage}]`;
  if (type === "error") {
    console.error(prefix, message);
  } else {
    console.log(prefix, message);
  }
}

/* ======================
   FETCH PRICE
====================== */
async function fetchCryptoPrice(symbol) {
  logStage("INIT", `Fetching price for ${symbol}`);

  try {
    logStage("REQUEST", "Sending request to Binance API");

    const response = await fetch(`${BINANCE_API}?symbol=${symbol}`);

    if (!response.ok) {
      throw new Error(`HTTP status ${response.status}`);
    }

    logStage("RESPONSE", "Response received");

    const data = await response.json();

    if (!data.price) {
      throw new Error("Invalid API response format");
    }

    const price = parseFloat(data.price);
    cryptoPriceEl.textContent = price.toFixed(2);
    if (symbol === "BTCUSDT") {
      document.getElementById("btcPrice").textContent = "$" + price.toFixed(2);
    }
    btcPrice = price;
    loadHero();
    logStage("SUCCESS", `${symbol} price updated: ${price} USD`);

  } catch (error) {
    cryptoPriceEl.textContent = "--";
    logStage("ERROR", error.message, "error");
  }
}

/* ======================
   EVENTS
====================== */
refreshBtn.addEventListener("click", () => {
  logStage("UI", "Refresh button clicked");
  fetchCryptoPrice(cryptoSelect.value);
});

cryptoSelect.addEventListener("change", () => {
  logStage("UI", `Symbol changed to ${cryptoSelect.value}`);
  fetchCryptoPrice(cryptoSelect.value);
});

/* ======================
   INIT
====================== */
logStage("APP", "Binance module initialized");
fetchCryptoPrice(cryptoSelect.value);
