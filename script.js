/* =====================================================
   ELEMENTS
===================================================== */

const introScreen =
    document.getElementById("introScreen");

const surpriseScreen =
    document.getElementById("surpriseScreen");

const website =
    document.getElementById("website");

const lights =
    document.getElementById("lights");

const lightButton =
    document.getElementById("lightButton");

const openButton =
    document.getElementById("openButton");

const balloonContainer =
    document.getElementById("balloons");

const lastButton =
    document.getElementById("lastButton");

const finalSection =
    document.getElementById("finalSection");

const lightbox =
    document.getElementById("lightbox");

const lightboxImage =
    document.getElementById("lightboxImage");

const closeLightbox =
    document.getElementById("closeLightbox");


/* =====================================================
   CREATE STARS
===================================================== */

function createStars() {

    const starContainer =
        document.getElementById("stars");


    for (let i = 0; i < 100; i++) {

        const star =
            document.createElement("span");

        star.classList.add("star");


        star.style.left =
            Math.random() * 100 + "%";

        star.style.top =
            Math.random() * 100 + "%";


        const size =
            Math.random() * 2 + 1;

        star.style.width =
            size + "px";

        star.style.height =
            size + "px";


        star.style.animationDelay =
            Math.random() * 3 + "s";


        starContainer.appendChild(star);

    }

}

createStars();


/* =====================================================
   TURN ON LIGHTS
===================================================== */

lightButton.addEventListener(
    "click",
    function () {

        lights.classList.add("active");

        lightButton.innerText =
            "Lights On ✓";


        /*
         * Wait for the bulbs to glow before
         * moving to the next screen.
         */

        setTimeout(
            function () {

                introScreen.classList.add("hidden");

                surpriseScreen.classList.remove("hidden");

                createBalloons();

            },
            1500
        );

    }
);


/* =====================================================
   BALLOONS
===================================================== */

function createBalloons() {

    for (let i = 0; i < 18; i++) {

        setTimeout(
            function () {

                createBalloon();

            },
            i * 220
        );

    }

}


function createBalloon() {

    const balloon =
        document.createElement("div");

    balloon.classList.add("balloon");


    balloon.style.left =
        Math.random() * 95 + "%";


    const size =
        35 +
        Math.random() * 40;

    balloon.style.width =
        size + "px";

    balloon.style.height =
        size * 1.25 + "px";


    const duration =
        5 +
        Math.random() * 5;

    balloon.style.animationDuration =
        duration + "s";


    /*
     * Slight variation in the balloons.
     */

    const hue =
        210 +
        Math.random() * 60;

    balloon.style.background =
        `hsla(${hue}, 80%, 70%, 0.75)`;


    balloonContainer.appendChild(
        balloon
    );


    setTimeout(
        function () {

            balloon.remove();

        },
        duration * 1000
    );

}


/* =====================================================
   OPEN MAIN WEBSITE
===================================================== */

openButton.addEventListener(
    "click",
    function () {

        surpriseScreen.classList.add(
            "hidden"
        );

        website.classList.remove(
            "hidden"
        );


        /*
         * Start from the beginning of the
         * actual story.
         */

        window.scrollTo(
            0,
            0
        );


        /*
         * Trigger visible elements.
         */

        setTimeout(
            checkRevealElements,
            100
        );

    }
);


/* =====================================================
   SCROLL REVEAL
===================================================== */

function checkRevealElements() {

    const elements =
        document.querySelectorAll(
            ".reveal"
        );


    const windowHeight =
        window.innerHeight;


    elements.forEach(
        function (element) {

            const top =
                element
                    .getBoundingClientRect()
                    .top;


            if (
                top <
                windowHeight - 80
            ) {

                element.classList.add(
                    "visible"
                );

            }

        }
    );

}


window.addEventListener(
    "scroll",
    checkRevealElements
);


window.addEventListener(
    "resize",
    checkRevealElements
);


/* =====================================================
   PHOTO LIGHTBOX
===================================================== */

const memoryCards =
    document.querySelectorAll(
        ".memory-card"
    );


memoryCards.forEach(
    function (card) {

        card.addEventListener(
            "click",
            function () {

                const image =
                    card.querySelector(
                        "img"
                    );


                lightboxImage.src =
                    image.src;


                lightbox.classList.remove(
                    "hidden"
                );


                document.body.style.overflow =
                    "hidden";

            }
        );

    }
);


/* =====================================================
   CLOSE LIGHTBOX
===================================================== */

closeLightbox.addEventListener(
    "click",
    closePhoto
);


lightbox.addEventListener(
    "click",
    function (event) {

        /*
         * Close only if user clicks
         * outside the image.
         */

        if (
            event.target === lightbox
        ) {

            closePhoto();

        }

    }
);


function closePhoto() {

    lightbox.classList.add(
        "hidden"
    );

    document.body.style.overflow =
        "";

}


/* =====================================================
   ESC KEY CLOSES PHOTO
===================================================== */

document.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key === "Escape"
        ) {

            closePhoto();

        }

    }
);


/* =====================================================
   FINAL BUTTON
===================================================== */

lastButton.addEventListener(
    "click",
    function () {

        finalSection.scrollIntoView(
            {
                behavior: "smooth"
            }
        );


        setTimeout(
            createConfetti,
            400
        );

    }
);


/* =====================================================
   CONFETTI
===================================================== */

function createConfetti() {

    const symbols = [

        "✨",

        "💙",

        "⭐",

        "🎉",

        "🎈",

        "★"

    ];


    for (
        let i = 0;
        i < 70;
        i++
    ) {

        setTimeout(
            function () {

                const confetti =
                    document.createElement(
                        "div"
                    );


                confetti.classList.add(
                    "confetti"
                );


                confetti.innerText =
                    symbols[
                        Math.floor(
                            Math.random() *
                            symbols.length
                        )
                    ];


                confetti.style.left =
                    Math.random() *
                    100 +
                    "vw";


                confetti.style.fontSize =
                    (
                        15 +
                        Math.random() *
                        22
                    ) +
                    "px";


                const duration =
                    3 +
                    Math.random() *
                    3;


                confetti.style.animationDuration =
                    duration +
                    "s";


                document.body.appendChild(
                    confetti
                );


                setTimeout(
                    function () {

                        confetti.remove();

                    },
                    duration *
                    1000
                );

            },

            i * 35
        );

    }

}


/* =====================================================
   IMAGE ERROR HANDLING

   This makes it obvious if one of the
   filenames is wrong.
===================================================== */

const allImages =
    document.querySelectorAll("img");


allImages.forEach(
    function (image) {

        image.addEventListener(
            "error",
            function () {

                console.warn(
                    "Could not load image:",
                    image.src
                );

            }
        );

    }
);


/* =====================================================
   INITIAL REVEAL CHECK
===================================================== */

checkRevealElements();