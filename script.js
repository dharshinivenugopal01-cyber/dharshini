function showPage(pageNumber) {

    document.getElementById("page1").style.display = "none";
    document.getElementById("page2").style.display = "none";
    document.getElementById("page3").style.display = "none";
    document.getElementById("loveLetter").style.display = "none";

    document.getElementById("page" + pageNumber).style.display = "block";
}

function sayYes() {

    document.getElementById("page3").style.display = "none";

    document.getElementById("loveLetter").style.display = "block";
}

function sayNo() {

    document.getElementById("answer").innerHTML =
    "Hehe! Think again Akaash! 😜❤️";
}

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");
    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";

    document.body.appendChild(heart);

    setTimeout(function() {
        heart.remove();
    }, 5000);
}

setInterval(createHeart, 500);
.hidden {
    display: none !important;
}