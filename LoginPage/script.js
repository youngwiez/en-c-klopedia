const loginForm = document.getElementById("login-form");
const resetForm = document.getElementById("reset-form");
const registerForm = document.getElementById("register-form");

const showReset = document.getElementById("show-reset");
const backToLoginReset = document.getElementById("back-to-login");  
const googleSignIn = document.getElementById("google-signin");
const registerLink = document.getElementById("register");
const backToLoginReg = document.getElementById("back-to-login-reg");

function hideAllForms() {
    loginForm.classList.add("hidden");
    resetForm.classList.add("hidden");
    registerForm.classList.add("hidden");
}

showReset.addEventListener("click", () => {
    hideAllForms();
    resetForm.classList.remove("hidden");
});

backToLoginReset.addEventListener("click", () => {
    hideAllForms();
    loginForm.classList.remove("hidden");
});

registerLink.addEventListener("click", () => {
    hideAllForms();
    registerForm.classList.remove("hidden");
});

backToLoginReg.addEventListener("click", () => {
    hideAllForms();
    loginForm.classList.remove("hidden");
});


registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    
    const username = document.getElementById("reg-username").value.trim();
    const fullname = document.getElementById("reg-fullname").value.trim();
    const email = document.getElementById("reg-email").value.trim();
    const password = document.getElementById("reg-password").value.trim();

    if (!username || !fullname || !email || !password) {
        alert("Harap isi semua data pendaftaran!");
        return;
    }

    try {
        const response = await fetch("register.php", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "ngrok-skip-browser-warning": "69420"
            },
            body: JSON.stringify({
                username: username,
                fullname: fullname,
                email: email,
                password: password
            })
        });

        const data = await response.json();
        if (data.status === "success") {
            alert(data.message);
            registerForm.reset();
            backToLoginReg.click(); 
        } else {
            alert("Pendaftaran Gagal: " + data.message);
        }
    } catch (error) {
        console.error("Error:", error);
        alert("Terjadi kesalahan pada server. Pastikan Laragon sudah menyala.");
    }
});

loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    
    const email = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!email || !password) {
        alert("Harap masukkan email dan password.");
        return;
    }

    try {
        const response = await fetch("login.php", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "ngrok-skip-browser-warning": "69420"
            },
            body: JSON.stringify({
                email: email,
                password: password
            })
        });

        const data = await response.json();

        if (data.status === "success") {
            alert("Login Berhasil! Selamat datang, " + data.fullname);
            loginForm.reset();
            // Nanti kamu bisa mengarahkan user ke halaman lain di sini, misal:
            // window.location.href = "dashboard.html";
        } else {
            alert("Login Gagal: " + data.message);
        }
    } catch (error) {
        console.error("Error:", error);
        alert("Terjadi kesalahan pada server. Pastikan Laragon sudah menyala.");
    }
});

googleSignIn.addEventListener("click", () => {
    alert("Google sign-in is not connected in this demo.");
});

resetForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = document.getElementById("reset-email").value.trim();

    if (!email) {
        alert("Please enter your email address.");
        return;
    }

    alert(`If ${email} is registered, a password reset link has been sent.`);
    resetForm.reset();
    backToLoginReset.click();
});
