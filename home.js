import { supabase } from "./supabaseClient.js";

const loginLink = document.getElementById("loginLink");

// Show "Logout" in the menu when a customer is logged in
const { data: { user } } = await supabase.auth.getUser();

if (user) {
    loginLink.textContent = "Logout";

    loginLink.addEventListener("click", async function(event) {
        event.preventDefault();

        const { error } = await supabase.auth.signOut();

        if (error) {
            alert("Logout failed: " + error.message);
            return;
        }

        // Reload the home page so the menu shows "Login" again
        window.location.reload();
    });
}
