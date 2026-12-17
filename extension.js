const input_link = document.getElementById("input-link");
const result = document.getElementById("result");
const form = document.getElementById("form");

function requestBody(link) {
    return {
        client: { clientId: "phishing-detector-extension", clientVersion: "0.1" },
        threatInfo: {
            threatTypes: ["SOCIAL_ENGINEERING", "MALWARE", "UNWANTED_SOFTWARE", "POTENTIALLY_HARMFUL_APPLICATION"],
            platformTypes: ["ANY_PLATFORM"],
            threatEntryTypes: ["URL"],
            threatEntries: [{ url: link }]
        }
    };
}

async function currentTab() {
    const tabs = await browser.tabs.query({ active: true, currentWindow: true });

    const tab = tabs[0];
    if (tab == null) { return; }

    const pageUrl = tab.url;
    if (pageUrl == null) { return; }

    if (pageUrl.startsWith("http:") || pageUrl.startsWith("https:")) {
        input_link.value = pageUrl;
        await checkLink(pageUrl);
    }
}

async function checkLink(link) {

    try {
        new URL(link);
    }
    catch {
        result.textContent = "Enter a full link, like https://example.com";
        result.style.backgroundColor = "white";
        return;
    }

    result.textContent = "Checking...";
    result.style.backgroundColor = "purple";

    try {
        const response = await fetch(`https://safebrowsing.googleapis.com/v4/threatMatches:find?key=${api}`, { headers: { 'Content-Type': 'application/json' }, method: 'POST', body: JSON.stringify(requestBody(link)) });

        if (!response.ok) throw new Error("HTTP " + response.status);
        const data = await response.json();

        if (data.matches) {
            result.textContent = "Unsafe link, flagged as " + data.matches[0].threatType;
            result.style.backgroundColor = "lightcoral";
        }

        else {
            result.textContent = "Not found in Google's lists (no guarantee of safety)";
            result.style.backgroundColor = "lightgreen";
        }
    }

    catch (error) {
        console.error(error);
        result.textContent = "Wasn't able to check this link. Try again.";
        result.style.backgroundColor = "lightgrey";
    }
}

form.addEventListener("submit", async function (event) {
    event.preventDefault();
    const link = input_link.value.trim();
    await checkLink(link);
});

currentTab();