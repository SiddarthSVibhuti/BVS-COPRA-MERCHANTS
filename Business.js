function showMessage() {
    alert("Welcome to our business website!");
}

function submitForm() {
    document.getElementById("formMessage").innerText =
        "Thank you! We will contact you soon.";
    return false;
}
