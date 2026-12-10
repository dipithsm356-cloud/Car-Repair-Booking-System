
import { supabase } from "./supabaseClient.js";

const signupForm = document.getElementById("signupForm");
const loginForm = document.getElementById("loginForm");
const message = document.getElementById("authMessage");

// After login, return to the page that asked for it, otherwise go home
const requestedPage = new URLSearchParams(window.location.search).get("next");
const nextPage = ["booking.html", "bookings.html"].includes(requestedPage)
    ? requestedPage
    : "index.html";

function showMessage(text) {
    message.textContent = text;
}

// Show only one form at a time: "login" or "signup"
const loginTab = document.getElementById("showLogin");
const signupTab = document.getElementById("showSignup");
const title = document.getElementById("authTitle");

function showForm(name) {
    const isLogin = name === "login";

    loginForm.hidden = !isLogin;
    signupForm.hidden = isLogin;
    loginTab.setAttribute("aria-pressed", String(isLogin));
    signupTab.setAttribute("aria-pressed", String(!isLogin));
    title.textContent = isLogin ? "Welcome Back" : "Create Your Account";
    showMessage("");
}

loginTab.addEventListener("click", () => showForm("login"));
signupTab.addEventListener("click", () => showForm("signup"));

// Customer registration
signupForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value;

    showMessage("Creating your account...");

    const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
            data: {
                full_name: name
            }
        }
    });

    if (error) {
        showMessage(error.message);
        return;
    }

    if (data.session) {
        window.location.href = nextPage;
    } else {
        // Email must be confirmed first, so switch to the login form
        showForm("login");
        document.getElementById("loginEmail").value = email;
        showMessage(
            "Account created! Please check your email to confirm your account, then log in."
        );
    }
});

// Customer login
loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    showMessage("Logging in...");

    const { error } = await supabase.auth.signInWithPassword({
        email,
        password
    });

    if (error) {
        showMessage(error.message);
        return;
    }

    window.location.href = nextPage;
});
