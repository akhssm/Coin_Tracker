let cryptoData = [];

// Fetch from local JSON (use Live Server)
fetch("cryptoData.json")
  .then(res => res.json())
  .then(data => {
    cryptoData = data;
    renderData(cryptoData);
  })
  .catch(err => console.error("Error loading data:", err));

// Render function
function renderData(data) {
  const list = document.getElementById("cryptoList");
  list.innerHTML = "";

  data.forEach(coin => {
    const div = document.createElement("div");
    div.classList.add("crypto-item");

    div.innerHTML = `
      <div class="crypto-left">
        <img src="${coin.image}" alt="${coin.name}">
        <div class="crypto-info">
          <span class="crypto-name">${coin.name}</span>
          <span class="crypto-symbol">${coin.symbol.toUpperCase()}</span>
        </div>
      </div>
      <div class="crypto-right">
        <div class="crypto-price">$${coin.current_price.toLocaleString()}</div>
        <div class="crypto-change ${coin.price_change_percentage_24h >= 0 ? "green" : "red"}">
          ${coin.price_change_percentage_24h.toFixed(2)}%
        </div>
        <div class="crypto-market">Mkt Cap: $${coin.market_cap.toLocaleString()}</div>
      </div>
    `;

    list.appendChild(div);
  });
}

// Search functionality
document.getElementById("searchInput").addEventListener("input", e => {
  const value = e.target.value.toLowerCase();
  const filtered = cryptoData.filter(
    coin =>
      coin.name.toLowerCase().includes(value) ||
      coin.symbol.toLowerCase().includes(value)
  );
  renderData(filtered);
});

// Sort by Market Cap
document.getElementById("sortMktCap").addEventListener("click", () => {
  const sorted = [...cryptoData].sort((a, b) => b.market_cap - a.market_cap);
  renderData(sorted);
});

// Sort by Percentage
document.getElementById("sortPercent").addEventListener("click", () => {
  const sorted = [...cryptoData].sort(
    (a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h
  );
  renderData(sorted);
});
