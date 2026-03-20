function checkNumber() {
    let num = document.getElementById("numberInput").value;
    let result = document.getElementById("result");

    if (num === "") {
        result.innerText = "⚠️ Please enter a number!";
        return;
    }

    if (num % 2 === 0) {
        result.innerText = "✅ Even Number";
    } else {
        result.innerText = "🔹 Odd Number";
    }
}