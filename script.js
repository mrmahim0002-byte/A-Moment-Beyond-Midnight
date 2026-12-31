
// ==========================================
// A MOMENT BEYOND MIDNIGHT | 2027
// Created by Mahim
// ==========================================

const screens = [...document.querySelectorAll(".screen")];

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let particles = [];
let animationFrame = null;


// ==========================================
// CANVAS SETUP
// ==========================================

function resizeCanvas() {
    canvas.width = innerWidth * devicePixelRatio;
    canvas.height = innerHeight * devicePixelRatio;

    ctx.setTransform(
        devicePixelRatio,
        0,
        0,
        devicePixelRatio,
        0,
        0
    );
}

addEventListener("resize", resizeCanvas);
resizeCanvas();


// ==========================================
// SCREEN NAVIGATION
// ==========================================

/**
 * @param {number} number
 */
function showScreen(number) {
    screens.forEach((screen, index) => {
        screen.classList.toggle(
            "active",
            index === number - 1
        );
    });

    if (number === 4) {
        launchFirework(
            innerWidth / 2,
            innerHeight * 0.32,
            95
        );
    }
}


// ==========================================
// FIREWORK PARTICLES
// ==========================================

/**
 * @param {number} x
 * @param {number} y
 * @param {number} count
 */
function launchFirework(x, y, count = 65) {

    for (let i = 0; i < count; i++) {

        const angle = Math.PI * 2 * i / count;
        const speed = 1.2 + Math.random() * 4;

        particles.push({
            x: x,
            y: y,

            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,

            life: 55 + Math.random() * 25,
            max: 80,

            size: 1 + Math.random() * 2.1
        });
    }

    if (!animationFrame) {
        animate();
    }
}


// ==========================================
// ANIMATION ENGINE
// ==========================================

function animate() {

    ctx.clearRect(
        0,
        0,
        innerWidth,
        innerHeight
    );

    particles = particles.filter(
        particle => particle.life > 0
    );

    for (const particle of particles) {

        particle.x += particle.vx;
        particle.y += particle.vy;

        particle.vy += 0.018;

        particle.vx *= 0.992;
        particle.vy *= 0.992;

        particle.life--;

        ctx.globalAlpha = Math.max(
            0,
            particle.life / particle.max
        );

        ctx.fillStyle =
            Math.random() > 0.25
                ? "#e8c982"
                : "#fff2d1";

        ctx.beginPath();

        ctx.arc(
            particle.x,
            particle.y,
            particle.size,
            0,
            Math.PI * 2
        );

        ctx.fill();
    }

    ctx.globalAlpha = 1;

    if (particles.length > 0) {

        animationFrame = requestAnimationFrame(animate);

    } else {

        cancelAnimationFrame(animationFrame);

        animationFrame = null;

        ctx.clearRect(
            0,
            0,
            innerWidth,
            innerHeight
        );
    }
}


// ==========================================
// FIREWORK AT ELEMENT POSITION
// ==========================================

/**
 * @param {HTMLElement} element
 * @param {number} count
 */
function burstAt(element, count = 75) {

    const rect = element.getBoundingClientRect();

    launchFirework(
        rect.left + rect.width / 2,
        rect.top + rect.height / 2,
        count
    );
}


// ==========================================
// SCREEN 1: NEW YEAR SPARK
// ==========================================

const spark = document.getElementById("spark");

spark.addEventListener("click", () => {

    if (spark.disabled) return;

    spark.disabled = true;

    burstAt(spark, 110);

    setTimeout(() => {

        document
            .getElementById("yearReveal")
            .classList.add("show");

    }, 550);

    setTimeout(() => {

        document
            .getElementById("toLetter")
            .classList.remove("hidden");

    }, 1350);

});


document
    .getElementById("toLetter")
    .addEventListener("click", () => {

        showScreen(2);

    });


// ==========================================
// SCREEN 2: OPEN LETTER
// ==========================================

const envelope = document.getElementById("envelope");

envelope.addEventListener("click", () => {

    if (envelope.classList.contains("open")) {
        return;
    }

    envelope.classList.add("open");

    document
        .getElementById("letterHint")
        .classList.add("hidden");

    setTimeout(() => {

        document
            .getElementById("letter")
            .classList.remove("hidden");

        document
            .getElementById("toBalloon")
            .classList.remove("hidden");

    }, 650);

});


document
    .getElementById("toBalloon")
    .addEventListener("click", () => {

        showScreen(3);

    });


// ==========================================
// SCREEN 3: GOLDEN BALLOON
// ==========================================

const balloon = document.getElementById("balloon");

balloon.addEventListener("click", () => {

    if (balloon.disabled) return;

    balloon.disabled = true;

    burstAt(balloon, 100);

    balloon.style.visibility = "hidden";

    document
        .getElementById("balloonHint")
        .classList.add("hidden");

    setTimeout(() => {

        document
            .getElementById("balloonMessage")
            .classList.remove("hidden");

        document
            .getElementById("toFinal")
            .classList.remove("hidden");

    }, 350);

});


document
    .getElementById("toFinal")
    .addEventListener("click", () => {

        showScreen(4);

    });


// ==========================================
// SCREEN 4: REPLAY
// ==========================================

document
    .getElementById("replay")
    .addEventListener("click", () => {

        // Reset first screen

        document
            .getElementById("yearReveal")
            .classList.remove("show");

        document
            .getElementById("toLetter")
            .classList.add("hidden");

        spark.disabled = false;


        // Reset envelope and letter

        envelope.classList.remove("open");

        document
            .getElementById("letter")
            .classList.add("hidden");

        document
            .getElementById("letterHint")
            .classList.remove("hidden");

        document
            .getElementById("toBalloon")
            .classList.add("hidden");


        // Reset balloon

        balloon.disabled = false;

        balloon.style.visibility = "visible";

        document
            .getElementById("balloonHint")
            .classList.remove("hidden");

        document
            .getElementById("balloonMessage")
            .classList.add("hidden");

        document
            .getElementById("toFinal")
            .classList.add("hidden");


        // Return to first screen

        showScreen(1);

    });


// ==========================================
// END OF PROJECT SCRIPT
// ==========================================
