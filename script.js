document.getElementById('loginForm').addEventListener('submit', function (event) {
    // Prevent actual form submission to the server for this demo
    event.preventDefault();

    const email = document.getElementById('email').value;
    document.body.innerHTML = "<h1>Welcome, " + email + "</h1>";
    const password = document.getElementById('password').value;
    const errorDisplay = document.getElementById('errorMessage');

    // Reset error message
    errorDisplay.textContent = "";

    // 1. Check for empty fields (Client-side validation)
    if (!email || !password) {
        errorDisplay.textContent = "All fields are required.";
        return;
    }

    // 2. Validate email format
    if (!email.includes('@')) {
        errorDisplay.textContent = "Please enter a valid email address.";
        return;
    }

    // 3. Validate password length
    if (password.length < 8) {
        errorDisplay.textContent = "Password must be at least 8 characters long.";
        return;
    }

    // If validation passes
    alert("Validation Successful! Sending data to secure backend...");
    console.log("Form submitted securely.");
});
