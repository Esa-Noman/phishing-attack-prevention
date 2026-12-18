/**
 * Browser Extension: Dashboard UI
 * Allows companies to register their website and security code
 */


const dashboardHTML = `
  <div class="container">
    <h2>Website Security Code Manager</h2>
    <input type="text" id="website" placeholder="Enter your website (e.g., example.com)">
    <input type="text" id="securityCode" placeholder="Enter security code">
    <button id="saveBtn">Save</button>
    <h3>Registered Websites</h3>
    <ul id="websiteList"></ul>
  </div>
`;

document.body.innerHTML = dashboardHTML;

// Load saved websites from storage
chrome.storage.local.get("websites", (data) => {
  const websites = data.websites || [];
  updateWebsiteList(websites);
});

// Save website and security code
const saveBtn = document.getElementById("saveBtn");
saveBtn.addEventListener("click", () => {
  const website = document.getElementById("website").value.trim();
  const securityCode = document.getElementById("securityCode").value.trim();

  if (!website || !securityCode) {
    alert("Please enter both website and security code.");
    return;
  }

  chrome.storage.local.get("websites", (data) => {
    let websites = data.websites || [];
    const existingIndex = websites.findIndex((entry) => entry.website === website);

    if (existingIndex !== -1) {
      websites[existingIndex].securityCode = securityCode;
    } else {
      websites.push({ website, securityCode });
    }

    chrome.storage.local.set({ websites }, () => {
      updateWebsiteList(websites);
      alert(" Website and security code saved!");
    });
  });
});

// Update displayed website list
function updateWebsiteList(websites) {
  const websiteList = document.getElementById("websiteList");
  websiteList.innerHTML = "";
  websites.forEach(({ website, securityCode }) => {
    const li = document.createElement("li");
    li.textContent = `${website} - ${securityCode}`;
    websiteList.appendChild(li);
  });
}
