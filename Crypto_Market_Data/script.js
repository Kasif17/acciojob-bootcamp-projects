const API_URL =
  "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false";

let cryptoData = [];

const tableBody = document.getElementById("cryptoTable");
const searchInput = document.getElementById("search");

// ✅ Fetch using async/await
async function fetchData() {
  try {
    const res = await fetch(API_URL);
    cryptoData = await res.json();
    renderTable(cryptoData);
  } catch (err) {
    console.error("Error fetching data:", err);
  }
} 

// ✅ Render Table
function renderTable(data) {
  tableBody.innerHTML = "";
  data.forEach((coin) => {
    const row = `
      <tr>
        <td><img src="${coin.image}" alt="${coin.name}"></td>
        <td>${coin.name}</td>
        <td>${coin.symbol.toUpperCase()}</td>
        <td>$${coin.current_price.toLocaleString()}</td>
        <td>$${coin.total_volume.toLocaleString()}</td>
        <td style="color:${coin.price_change_percentage_24h >= 0 ? "lime" : "red"}">
          ${coin.price_change_percentage_24h.toFixed(2)}%
        </td>
        <td>$${coin.market_cap.toLocaleString()}</td>
      </tr>
    `;
    tableBody.innerHTML += row;
  });
}

// ✅ Search Functionality
document.getElementById("searchBtn").addEventListener("click", () => {
  const query = searchInput.value.toLowerCase();
  const filtered = cryptoData.filter(
    (coin) =>
      coin.name.toLowerCase().includes(query) ||
      coin.symbol.toLowerCase().includes(query)
  );
  renderTable(filtered);
});

// ✅ Sorting by Market Cap (using .then())
document.getElementById("sortMktCap").addEventListener("click", () => {
  fetch(API_URL)
    .then((res) => res.json())
    .then((data) => {
      const sorted = data.sort((a, b) => b.market_cap - a.market_cap);
      renderTable(sorted);
    })
    .catch((err) => console.error("Error sorting data:", err));
});

// ✅ Sorting by 24h Price Change
document.getElementById("sortChange").addEventListener("click", () => {
  const sorted = [...cryptoData].sort(
    (a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h
  );
  renderTable(sorted);
});

// Fetch data on page load
fetchData();
