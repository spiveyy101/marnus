
/* =================================
   MARNUS — MARS × VENUS
   INTERACTIVE EXPERIENCE
================================= */

// OPEN THE GIFT
function openGift() {

    const opening = document.querySelector(".opening");

    opening.innerHTML = `
        <p class="eyebrow">MARNUS — AN EDITION OF TWO</p>

        <h1>
            Two worlds.<br>
            One <span>universe.</span>
        </h1>

        <p class="intro">
            Somewhere between Mars and Venus,
            there is a little universe that belongs
            to nobody else.
        </p>

        <button onclick="showNotes()">
            ENTER OUR WORLD ↗
        </button>

        <p class="signature">
            Mars × Venus. Always in the making.
        </p>
    `;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// SHOW THE LOVE NOTES
function showNotes() {

    const opening = document.querySelector(".opening");

    opening.innerHTML = `
        <p class="eyebrow">A COLLECTION OF LITTLE THINGS</p>

        <h1>
            Open a<br>
            <span>memory.</span>
        </h1>

        <p class="intro">
            Some things deserve to be kept.
            Here are a few of mine.
        </p>

        <div class="note-list">

            <button onclick="showJar()">
                000 — THE LOVE ARCHIVE ↗
            </button>

            <button onclick="revealNote(0)">
                001 — SOMETHING I LOVE ABOUT YOU ↗
            </button>

            <button onclick="revealNote(1)">
                002 — A LITTLE MEMORY ↗
            </button>

            <button onclick="revealNote(2)">
                003 — SOMETHING I NEVER SAY ENOUGH ↗
            </button>

            <button onclick="revealFinale()">
                004 — THE FINAL PAGE ↗
            </button>

        </div>

        <div id="note-display"></div>

        <p class="signature">
            A little collection. Just for you.
        </p>
    `;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// YOUR PERSONAL MESSAGES
const notes = [

    "There are so many little things about you that I absoluuutely adore. Even the ones you probably don't notice.",

    "One of my favourite things is getting to share ordinary moments with you. Somehow, they become memories worth keeping and revisiting when things tighten up.",

    "I hope you never forget how much you mean to me. I don't always act the right way and misinterpret certain things, but the feeling is always there ahbeba.",

    "A new year, more memories, more laughter, more goals to achieve w bxwia 3lik a3omrii, and more moments that belong to us. Here's to everything still waiting for us, and for the one and only Scorpy."
];


// REVEAL A NOTE
function revealNote(index) {

    const display = document.getElementById("note-display");

    display.innerHTML = `
        <div class="revealed-note">
            <p class="eyebrow">A NOTE FROM VENUS TO MARS</p>

            <p>${notes[index]}</p>

            <p class="signature">With love, Venus.</p>
        </div>
    `;

    display.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
        
        

    });
}

// ===================================
// THE MARNUS LOVE ARCHIVE
// ===================================

const loveNotes = [
    "I hope you know how much happiness your existence brings into my life abubee.",
    "I love discovering new things about you, even the smallest details li. 3adi for u.",
    "You inspire me in ways 3mri twq3ihom ahbebaaa",
    "If I could keep one thing forever, it would be the feeling of being around you and 9leybek.",
    "I am so so so proud of the person you are and everything you create even during difficult times.",
    "You make ordinary moments feel worth remembering and worth looking forward to wlhh.",
    "I hope this year brings you beautiful things, because you deserve them, and blesses your heart with more opportunities and loooove",
    "Somewhere between Mars and Venus, you became my favourite universe li nbghi nmot fih wana mrta7a m3ak."
];


// OPEN THE LOVE ARCHIVE

function showJar() {
    const opening = document.querySelector(".opening");

    opening.innerHTML = `
        <p class="eyebrow">MARNUS — VOL. 02</p>

        <h1>
            Words I<br>
            <span>keep.</span>
        </h1>

        <p class="intro">
            A collection of little things,
            written for Mars by Venus.
            waaaa3 enjooooyx.
        </p>

        <div class="jar-section">
            <div class="jar-glow"></div>

            <div class="jar" onclick="drawNote()">
                <div class="jar-lid"></div>
                <div class="jar-neck"></div>

                <div class="jar-body">
                    <div class="floating-note note-one"></div>
                    <div class="floating-note note-two"></div>
                    <div class="floating-note note-three"></div>
                    <div class="floating-note note-four"></div>

                    <span class="jar-label">MARNUS</span>
                </div>
            </div>

            <p class="jar-instruction">
                CLICK THE JAR TO DRAW A NOTE HEHE ↗
            </p>
        </div>

        <div id="love-note-display"></div>

        <button onclick="showNotes()">
            ← BACK TO OUR WORLD WA333
        </button>

        <p class="signature">
            SCORPYY × SPIVEYY
        </p>
    `;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// DRAW A RANDOM NOTE

function drawNote() {
    const display = document.getElementById("love-note-display");

    const randomIndex = Math.floor(Math.random() * loveNotes.length);
    const message = loveNotes[randomIndex];

    display.innerHTML = `
        <div class="love-note-card">
            <p class="eyebrow">A NOTE FROM VENUS TO MARS</p>

            <p class="love-note-message">
                ${message}
            </p>

            <p class="signature">
                Keep this one. ♡
            </p>

            <button onclick="drawNote()">
                DRAW ANOTHER NOTE ↗
            </button>
        </div>
    `;

    display.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });
}


// THE FINAL PAGE

function revealFinale() {
    document.body.innerHTML = `
        <main class="finale">

            <p class="eyebrow">MARNUS — MARS × VENUS</p>

            <p class="final-small">AND ABOVE ALL...</p>

            <h1 class="final-message">
                I LOVE<br>
                <span>YOUUUU SCORPYYY.</span>
            </h1>

            <p class="final-signature">
                FROM VENUS TO MARS. ALWAYS.
            </p>

            <div class="final-symbols">
                SCORPION × SPIDER
            </div>

        </main>
    `;
}