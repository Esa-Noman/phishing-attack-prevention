chrome.runtime.sendMessage({ action: "checkVerificationCode" });

function verifySite() {
    let metaTag = document.querySelector("meta[name='phishing-protection']");
    let scriptCode = window.phishingProtectionCode;

    let expectedCode = "XYZ123SECURECODE"; // The expected code for the company

    if (metaTag && metaTag.content === expectedCode) {
        console.log("✅ Verified: Website is authentic.");
    } else if (scriptCode === expectedCode) {
        console.log("✅ Verified: Website is authentic.");
    } else {
        alert("⚠️ WARNING: This site may be a phishing attempt!");
    }
}

verifySite();
