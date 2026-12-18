function createFindingsHtml(findings, parent) {
    if (findings.length === 0) {
        return;
    }
    const section = document.createElement("section");
    const h3 = document.createElement("h3");
    h3.textContent = findings[0].category;
    section.appendChild(h3);

    findings.forEach((f) => {
        const article = document.createElement("article");
        const h4 = document.createElement("h4");
        const span = document.createElement("span");

        const dl = document.createElement("dl");
        const dtRisk = document.createElement("dt");
        const ddRisk = document.createElement("dd");

        const dtCategory = document.createElement("dt");
        const ddCategory = document.createElement("dd");

        const dtRecommendation = document.createElement("dt");
        const ddRecommendation = document.createElement("dd");

        h4.textContent = f.title;
        span.classList.add(f.severity);
        span.textContent = f.severity;

        dtRisk.textContent = "Risk";
        ddRisk.textContent = f.risk;

        dtCategory.textContent = "Category";
        ddCategory.textContent = f.category;

        dtRecommendation.textContent = "Recommendation";
        ddRecommendation.textContent = f.recommendation;

        article.appendChild(h4);
        article.appendChild(span);

        dl.appendChild(dtRisk);
        dl.appendChild(ddRisk);

        dl.appendChild(dtCategory);
        dl.appendChild(ddCategory);

        dl.appendChild(dtRecommendation);
        dl.appendChild(ddRecommendation);

        article.appendChild(dl);

        section.appendChild(article);
    });
    parent.appendChild(section);
}

const submit = document.querySelector("#btnSubmit");
const target = document.querySelector("form>input");
const form = document.querySelector("main form");
const results = document.querySelector("#results");

const loader = document.querySelector("#loader");



form.addEventListener("submit", async (event) => {
    event.preventDefault();
    loader.hidden = false;
    try {
        const res = await fetch("/scan", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ target: target.value }),
        });
        const scanResult = await res.json();
        const header = document.createElement("header");
        const h2 = document.createElement("h2");
        h2.textContent = target.value;
        results.replaceChildren();
        header.appendChild(h2);
        results.appendChild(header);
        createFindingsHtml(scanResult.headers, results);
        createFindingsHtml(scanResult.content, results);
        createFindingsHtml(scanResult.ports, results);
        createFindingsHtml(scanResult.cve, results);
    } finally {
        loader.hidden = true;
    }

});
