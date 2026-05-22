const passbox = document.getElementById("Password");
const lengthSlider = document.getElementById("lengthSlider");
const lengthDisplay = document.getElementById("lengthDisplay");
const strengthBar = document.getElementById("strengthBar");
const strengthLabel = document.getElementById("strengthLabel");
const copyMsg = document.getElementById("copyMsg");

const upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowercase = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const symbols = "!@#$%^&*(){}[]|=></'";

lengthSlider.addEventListener("input", function() {
    lengthDisplay.textContent = lengthSlider.value;
});

function createPassword() {
    let charPool = "";

    if (document.getElementById("includeUpper").checked)   charPool += upperCase;
    if (document.getElementById("includeLower").checked)   charPool += lowercase;
    if (document.getElementById("includeNumbers").checked) charPool += numbers;
    if (document.getElementById("includeSymbols").checked) charPool += symbols;

    if (charPool === "") {
        alert("Select at least one character type!");
        return;
    }

    const length = parseInt(lengthSlider.value);
    let password = "";

    if (document.getElementById("includeUpper").checked)   password += upperCase[Math.floor(Math.random() * upperCase.length)];
    if (document.getElementById("includeLower").checked)   password += lowercase[Math.floor(Math.random() * lowercase.length)];
    if (document.getElementById("includeNumbers").checked) password += numbers[Math.floor(Math.random() * numbers.length)];
    if (document.getElementById("includeSymbols").checked) password += symbols[Math.floor(Math.random() * symbols.length)];

    while (password.length < length) {
        password += charPool[Math.floor(Math.random() * charPool.length)];
    }

    password = password.split("").sort(() => Math.random() - 0.5).join("");

    passbox.value = password;
    checkStrength(password);
    localStorage.setItem("lastPassword", password);
    copyMsg.textContent = "";
}

function checkStrength(password) {
    let score = 0;
    if (password.length >= 10) score++;
    if (password.length >= 16) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score <= 2) {
        strengthBar.style.width = "30%";
        strengthBar.style.background = "#e74c3c";
        strengthLabel.textContent = "Weak";
        strengthLabel.style.color = "#e74c3c";
    } else if (score <= 4) {
        strengthBar.style.width = "65%";
        strengthBar.style.background = "#f39c12";
        strengthLabel.textContent = "Medium";
        strengthLabel.style.color = "#f39c12";
    } else {
        strengthBar.style.width = "100%";
        strengthBar.style.background = "#019f55";
        strengthLabel.textContent = "Strong";
        strengthLabel.style.color = "#019f55";
    }
}

function copyPassword() {
    if (!passbox.value) {
        alert("Generate a password first!");
        return;
    }
    navigator.clipboard.writeText(passbox.value).then(function() {
        copyMsg.textContent = "Copied to clipboard!";
        setTimeout(function() { copyMsg.textContent = ""; }, 2000);
    });
}

window.addEventListener("load", function() {
    const saved = localStorage.getItem("lastPassword");
    if (saved) {
        passbox.value = saved;
        checkStrength(saved);
    }
});