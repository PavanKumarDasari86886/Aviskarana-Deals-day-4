// Mobile Menu Toggle
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    if (navLinks.style.display === "flex") {
        navLinks.style.display = "none";
    } else {
        navLinks.style.display = "flex";
        navLinks.style.flexDirection = "column";
        navLinks.style.position = "absolute";
        navLinks.style.top = "75px";
        navLinks.style.right = "20px";
        navLinks.style.background = "#2874f0";
        navLinks.style.padding = "20px";
        navLinks.style.borderRadius = "10px";
        navLinks.style.boxShadow = "0 4px 15px rgba(0,0,0,0.2)";
        navLinks.style.zIndex = "1000";
    }
});

// Search Function
function searchDeals() {
    const input = document.getElementById("searchInput").value.toLowerCase();
    const offerCards = document.querySelectorAll(".offer-card");
    let found = false;

    offerCards.forEach(card => {
        const dealName = card.getAttribute("data-name").toLowerCase();

        if (dealName.includes(input)) {
            card.style.display = "block";
            found = true;
        } else {
            card.style.display = "none";
        }
    });

    if (!found && input !== "") {
        alert("No deals found for: " + input);
    }

    if (input === "") {
        offerCards.forEach(card => {
            card.style.display = "block";
        });
    }
}

// Enter Key Search
const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        searchDeals();
    }
});

// Copy Coupon
function copyCoupon(code) {
    navigator.clipboard.writeText(code)
        .then(() => {
            alert("Coupon copied successfully: " + code);
        })
        .catch(() => {
            alert("Copy failed!");
        });
}

// Visit Deal
function visitDeal(url) {
    window.open(url, "_blank");
}

// Countdown Timer
let timer1 = 2 * 60 * 60 + 45 * 60 + 20;
let timer2 = 1 * 60 * 60 + 15 * 60 + 42;

function formatTime(seconds) {
    let hrs = Math.floor(seconds / 3600);
    let mins = Math.floor((seconds % 3600) / 60);
    let secs = seconds % 60;

    return (
        String(hrs).padStart(2, "0") + ":" +
        String(mins).padStart(2, "0") + ":" +
        String(secs).padStart(2, "0")
    );
}

function updateCountdown() {
    const timerDisplay1 = document.getElementById("timer1");
    const timerDisplay2 = document.getElementById("timer2");

    if (timer1 > 0) {
        timer1--;
        timerDisplay1.textContent = "Ends in " + formatTime(timer1);
    }

    if (timer2 > 0) {
        timer2--;
        timerDisplay2.textContent = "Ends in " + formatTime(timer2);
    }
}

setInterval(updateCountdown, 1000);

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// Welcome Message
window.addEventListener("load", () => {
    setTimeout(() => {
        console.log("Welcome to Aviskarana Deals!");
    }, 1000);
});