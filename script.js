const btn = document.getElementById("calcBtn");
const resultDiv = document.getElementById("result");
const fillBar = document.getElementById("fill");

btn.addEventListener("click", calculateLove);

function calculateLove() {
    const name1 = document.getElementById("name1").value.trim();
    const name2 = document.getElementById("name2").value.trim();

    if (name1 === "" || name2 === "") {
        showResult("Please enter both names ❤️", 0);
        return;
    }

    // Simple fun logic: generate pseudo-random but stable number based on names
    let combined = name1.toLowerCase() + name2.toLowerCase();
    let sum = 0;
    for (let i = 0; i < combined.length; i++) {
        sum += combined.charCodeAt(i);
    }

    const lovePercent = (sum % 101); // 0 to 100

    showResult(`${name1} ❤️ ${name2} = ${lovePercent}% Love`, lovePercent);
}

function showResult(text, percent) {
    resultDiv.classList.remove("show");
    fillBar.style.width = "0%";

    setTimeout(() => {
        resultDiv.innerText = text;
        resultDiv.classList.add("show");
        fillBar.style.width = percent + "%";
    }, 100);
}
