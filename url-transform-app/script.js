function transformURL(inputUrl, type) {
    try {
        const url = new URL(inputUrl);
        let path = url.pathname;

        if (path.endsWith("/")) {
            path = path.slice(0, -1);
        }

        if (!path || path === "") {
            path = "/home";
        }

        let section = "";

        if (type === "sdpondemand") {
            section = "plus-cloud";
        } else if (type === "userguide") {
            section = "user-guide";
        } else {
            throw new Error("Invalid type");
        }

        const finalPath = `/service-desk/help/${section}${path}.html`;
        const fullUrl = `https://mcms.csez.zohocorpin.com${finalPath}`;

        return { relative: finalPath, full: fullUrl };

    } catch (e) {
        return { error: "Invalid URL" };
    }
}

function convert() {
    const input = document.getElementById("url").value;
    const type = document.getElementById("type").value;

    const result = transformURL(input, type);

    if (result.error) {
        alert(result.error);
        return;
    }

    document.getElementById("relative").innerText = result.relative;
    document.getElementById("full").innerText = result.full;
}
