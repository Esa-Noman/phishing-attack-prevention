console.log(" Background script loaded...");


chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
console.log(" onUpdated fired:", changeInfo.status, tab.url);
    if (changeInfo.status === "complete") {
        if (!tab.url || tab.url.startsWith("chrome://") || tab.url.startsWith("about:")) {
            console.warn(" Skipping internal Chrome page.");
            return;
        }

        const url = new URL(tab.url);
        const domain = url.host;  // Extract domain like localhost:3000

console.log(" Tab updated, checking domain:", domain);

        // Fetch expected security code from backend for this domain
        fetch(`http://localhost:5000/api/domain/get-security-code?domain=${domain}`)
            .then(res => res.json())
            .then(data => {
                if (data.securityCode) {
                    chrome.scripting.executeScript({
                        target: { tabId: tabId },
                        func: (expectedCode) => {
                            fetch(window.location.href)
                                .then(response => response.headers.get("X-SECURITY-CODE"))
                                .then(headerValue => {
                                    if (headerValue === expectedCode) {
                                        console.log("✅ Verified: Security code matches.");
                                    } else {
                                       console.log("Security code mismatch.", headerValue, "Value of expected code: ", expectedCode);
                                        alert("⚠️ Warning: Possible phishing attempt!");
                                    }
                                })
                                .catch(err => console.error("❌ Error reading header:", err));
                        },
                        args: [data.securityCode]
                    });
                } else {
                    console.log("🔍 Domain not registered in backend.");
                }
            })
            .catch(err => console.error("❌ Error fetching security code:", err));
    }
});
