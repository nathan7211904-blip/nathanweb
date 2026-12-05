
// MOBILE MENU

const menuToggle = document.getElementById("menuToggle");

const mainMenu = document.getElementById("mainMenu");

menuToggle.addEventListener("click", function () {

    mainMenu.classList.toggle("open");

    if (mainMenu.classList.contains("open")) {
        menuToggle.textContent = "✕";
    } else {
        menuToggle.textContent = "☰";
    }

});


// CLOSE MENU AFTER CLICKING LINK

document.querySelectorAll("#mainMenu a").forEach(function (link) {

    link.addEventListener("click", function () {

        mainMenu.classList.remove("open");

        menuToggle.textContent = "☰";

    });

});


// CATEGORY FILTER

const filterButtons = document.querySelectorAll(".filter-btn");

const productCards = document.querySelectorAll(".product-card");


function applyFilter(category) {

    productCards.forEach(function (card) {

        if (category === "all" ||
            card.dataset.category === category) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });


    filterButtons.forEach(function (button) {

        button.classList.remove("selected");

        if (button.dataset.filter === category) {

            button.classList.add("selected");

        }

    });

}


// FILTER BUTTON CLICK

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const category = button.dataset.filter;

        applyFilter(category);

    });

});


// CATEGORY CARD CLICK

document.querySelectorAll(".category-card").forEach(function (card) {

    card.addEventListener("click", function () {

        const category = card.dataset.filter;

        applyFilter(category);

    });

});


// ADD TO CART DEMO

let cartCount = 0;

const cartMessage = document.getElementById("cartMessage");

const addButtons = document.querySelectorAll(".quick-add");


addButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        cartCount++;

        const productName = button
            .closest(".product-card")
            .querySelector("h3").textContent;

        cartMessage.textContent =
            productName + " added to cart! Total items: " + cartCount;

        button.textContent = "✓";

        setTimeout(function () {

            button.textContent = "+";

        }, 900);

    });

});
