// 1. Welcome Message

window.onload = function() {
    alert("Welcome to FilmVault! Enjoy exploring movies.");
};


// 2. Change Heading and Paragraph

let changeButton = document.getElementById("changeBtn");

changeButton.onclick = function() {

    document.getElementById("mainHeading").innerHTML =
        "Explore the World of Cinema";

    document.getElementById("mainText").innerHTML =
        "Find interesting movies and enjoy different stories with FilmVault.";
};


// 3. Add Movies to Watchlist

let watchButtons = document.querySelectorAll(".watch-btn");

watchButtons.forEach(function(button) {

    button.onclick = function() {

        if (button.classList.contains("saved")) {

            button.classList.remove("saved");
            button.innerHTML = "Add to Watchlist";

        } else {

            button.classList.add("saved");
            button.innerHTML = "Added to Watchlist";

        }

    };

});


// 4. Contact Form Submission

let contactForm = document.getElementById("contactForm");

contactForm.onsubmit = function(event) {

    event.preventDefault();

    let userName = document.getElementById("name").value;

    document.getElementById("result").innerHTML =
        "Thank you " + userName + "! Your message was submitted successfully.";

    contactForm.reset();

};