// STEP 1 → Get user IP on page load
let userIP = "";

fetch("https://api.ipify.org?format=json")
  .then(res => res.json())
  .then(data => {
    userIP = data.ip;
    document.getElementById("showIP").textContent = userIP;
  });

// Button handler
document.getElementById("startBtn").addEventListener("click", fetchUserDetails);

// STEP 2 → Fetch user info using IP
function fetchUserDetails() {
  document.getElementById("beforeClick").classList.add("hidden");
  document.getElementById("afterClick").classList.remove("hidden");

  fetch(`https://ipapi.co/${userIP}/json/`)
    .then(res => res.json())
    .then(data => {
      fillUserInfo(data);
      loadMap(data.latitude, data.longitude);
      displayTime(data.timezone);
      fetchPostOffices(data.postal);
    })
    .catch(() => alert("Failed to fetch user details!"));
}

// STEP 3 → Show Google Map
function loadMap(lat, long) {
  document.getElementById("map").src =
    `https://maps.google.com/maps?q=${lat},${long}&z=15&output=embed`;
}

// STEP 4 → Show time in user's timezone
function displayTime(timezone) {
  const date = new Date().toLocaleString("en-US", { timeZone: timezone });
  document.getElementById("dateTime").textContent = date;
  document.getElementById("timezone").textContent = timezone;
}

// Fill user information
function fillUserInfo(data) {
  document.getElementById("ip").textContent = data.ip;
  document.getElementById("lat").textContent = data.latitude;
  document.getElementById("long").textContent = data.longitude;
  document.getElementById("city").textContent = data.city;
  document.getElementById("region").textContent = data.region;
  document.getElementById("org").textContent = data.org;
  document.getElementById("hostname").textContent = data.hostname || "N/A";
  document.getElementById("pincode").textContent = data.postal;
}


// STEP 5 → Fetch post offices
function fetchPostOffices(pincode) {
  fetch(`https://api.postalpincode.in/pincode/${pincode}`)
    .then(res => res.json())
    .then(result => {
      const offices = result[0].PostOffice;
      document.getElementById("message").textContent = result[0].Message;
      displayPostOffices(offices);

      // Step 6 → Search
      document.getElementById("searchBox").addEventListener("input", e => {
        const filtered = offices.filter(o =>
          o.Name.toLowerCase().includes(e.target.value.toLowerCase())
        );
        displayPostOffices(filtered);
      });
    });
}

// Display post office cards
function displayPostOffices(offices) {
  const container = document.getElementById("postOfficeContainer");
  container.innerHTML = "";

  offices.forEach(o => {
    const card = `
      <div class="card">
        <p><strong>Name:</strong> ${o.Name}</p>
        <p><strong>Branch Type:</strong> ${o.BranchType}</p>
        <p><strong>Delivery Status:</strong> ${o.DeliveryStatus}</p>
        <p><strong>District:</strong> ${o.District}</p>
        <p><strong>Division:</strong> ${o.Division}</p>
      </div>
    `;
    container.innerHTML += card;
  });
}
