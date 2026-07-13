// =========================
// SEARCH + FILTERS
// =========================

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const filterBtn = document.getElementById("filterBtn");

function filterProperties() {

    const search = searchInput.value.toLowerCase().trim();
    const city = document.getElementById("cityFilter").value.toLowerCase();
    const type = document.getElementById("propertyTypeFilter").value.toLowerCase();
    const budget = document.getElementById("budgetFilter").value.toLowerCase();

    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {

        const cardCity = card.dataset.city.toLowerCase();
        const cardType = card.dataset.type.toLowerCase();
        const cardBudget = card.dataset.budget.toLowerCase();

        let show = true;

        // Search
        if (search !== "" && !cardCity.includes(search)) {
            show = false;
        }

        // City
        if (city !== "select city" && city !== cardCity) {
            show = false;
        }

        // Property Type
        if (type !== "property type" && type !== cardType) {
            show = false;
        }

        // Budget
        if (budget !== "budget" && budget !== cardBudget) {
            show = false;
        }

        card.style.display = show ? "block" : "none";

    });

}

searchBtn.addEventListener("click", filterProperties);
filterBtn.addEventListener("click", filterProperties);

 
 
// =========================
// FAVORITES WITH LOCAL STORAGE
// =========================

const favoriteButtons = document.querySelectorAll(".favorite-btn");

favoriteButtons.forEach((button, index) => {

    // Check saved status
    if (localStorage.getItem("favorite" + index) === "true") {
        button.textContent = "❤️ Favorited";
    }

    button.addEventListener("click", function () {

        if (button.textContent === "🤍 Favorite") {

            button.textContent = "❤️ Favorited";
            localStorage.setItem("favorite" + index, "true");

        } else {

            button.textContent = "🤍 Favorite";
            localStorage.removeItem("favorite" + index);

        }

    });

});
// ===========================
// LOGIN VALIDATION
// ===========================

const loginForm = document.getElementById("loginForm");

if(loginForm){

    loginForm.addEventListener("submit", function(e){

        e.preventDefault();

        const email =
            document.getElementById("loginEmail").value.trim();

        const password =
            document.getElementById("loginPassword").value.trim();

        const message =
            document.getElementById("loginMessage");

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if(email === ""){

            message.style.color = "red";
            message.textContent =
            "Please enter your email.";

            return;

        }

        if(!emailPattern.test(email)){

            message.style.color = "red";
            message.textContent =
            "Invalid email address.";

            return;

        }

        if(password === ""){

            message.style.color = "red";
            message.textContent =
            "Please enter your password.";

            return;

        }

        if(password.length < 6){

            message.style.color = "red";
            message.textContent =
            "Password must be at least 6 characters.";

            return;

        }

        message.style.color = "green";
        message.textContent =
        "Login Successful!";

    });

}
const signupForm = document.getElementById("signupForm");

if (signupForm) {

signupForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const fullName = document.getElementById("fullName").value;
    const email = document.getElementById("signupEmail").value;
    const phone = document.getElementById("phone").value;
    const password = document.getElementById("signupPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    const signupMessage = document.getElementById("signupMessage");

    if (password !== confirmPassword) {
        signupMessage.innerText = "Passwords do not match!";
        signupMessage.style.color = "red";
        return;
    }

    try {
        const response = await fetch("http://localhost:3000/signup", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                fullName,
                email,
                phone,
                password
            })
        });

        const data = await response.json();

        signupMessage.innerText = data.message;
        signupMessage.style.color = "green";

        if (response.ok) {
            signupForm.reset();

            setTimeout(() => {
                window.location.href = "login.html";
            }, 1500);
        }

    } catch (err) {
        signupMessage.innerText = "Server not running!";
        signupMessage.style.color = "red";
    }
});
}