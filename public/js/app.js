const submit = document.querySelector("#btnSubmit");
const target = document.querySelector("form>input");
const form = document.querySelector("main form");

form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const res = await fetch("/scan", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ target: target.value }),
    });
    const scanResult = await res.json();
    console.log(scanResult);
});
