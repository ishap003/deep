/* =====================================
   ISHA & DEEP - OUR FOREVER STORY
   Challenge-based interactive book
===================================== */


/* CHANGE THESE TWO VALUES */

const BOOK_PASSWORD = "deesha";

const bookPages = [

    {
        icon: "💌",
        date: "16 DECEMBER 2025",
        title: "And Then, There Was You",

        story:
            "It all started with one little Snapchat request.\n\n" +
            "On 16 December 2025, I accepted your request. " +
            "A simple hi and hello slowly became something more. " +
            "You shared your Instagram ID with me, and I discovered " +
            "that we had a mutual connection, Riya.\n\n" +
            "Who knew that one small request would become the beginning " +
            "of our forever story?",

        note: "Sometimes the smallest beginnings create the biggest stories.",

        question: "Let's see if you remember! On which date did I accept your Snapchat request?",

        answers: ["16 december 2025", "16/12/2025", "16 december", "16 dec 2025"],

        type: "text"
    },

    {
        icon: "💬",
        date: "OUR FIRST CONVERSATIONS",
        title: "Best of Luck? NO!",

        story:
            "We started talking, and my exams had just begun.\n\n" +
            "You wished me best of luck. But wait... I had a correction! " +
            "I told you not to wish me best of luck. " +
            "You had to wish me ALL THE BEST instead.\n\n" +
            "And you did exactly that!",

        note: "Even back then, I had my own rules for you. 😂",

        question: "What did I ask you to say instead of 'Best of Luck'?",

        answers: ["all the best", "all the best!", "wish me all the best"],

        type: "text"
    },

    {
        icon: "☕",
        date: "31 JANUARY 2026",
        title: "Our First Meeting",

        story:
            "The day we finally met!\n\n" +
            "31 January 2026. Our first meeting at Times Cafe. " +
            "You brought chocolate for me, and then we went to Kamati Baug Zoo.\n\n" +
            "Before meeting, I had already told you that you couldn't even touch me. " +
            "And you respected that.\n\n" +
            "After our meeting, I went home and you went to your cricket match. " +
            "But the real conversation was waiting for us afterwards!",

        note: "A chocolate, a cafe, a zoo, and a memory that will always stay.",

        question: "Where did we meet for the very first time?",

        answers: ["times cafe", "times café", "times"],

        type: "text"
    },

    {
        icon: "🍫",
        date: "OUR FIRST LITTLE GIFT",
        title: "A Chocolate Memory",

        story:
            "You didn't come empty-handed for our first meeting. " +
            "You brought chocolate for me!\n\n" +
            "It might have been a small gesture, but it became a part " +
            "of one of my favourite memories.",

        note: "Small gifts. Big memories. ♥",

        question: "What did you bring for me when we first met?",

        answers: ["chocolate", "a chocolate", "chocolates"],

        type: "text"
    },

    {
        icon: "🦁",
        date: "31 JANUARY 2026",
        title: "Our Little Adventure",

        story:
            "After meeting at Times Cafe, we went to Kamati Baug Zoo.\n\n" +
            "A simple outing became another special part of our first meeting.\n\n" +
            "And yes, I still remember that day!",

        note: "One day, one outing, and one more memory added to our story.",

        question: "Which zoo did we visit together?",

        answers: ["kamati baug zoo", "kamati zoo", "kamati baug"],

        type: "text"
    },

    {
        icon: "😂",
        date: "A LITTLE CONFUSION",
        title: "Just Friends?!",

        story:
            "After our first meeting, I asked you something important.\n\n" +
            "Were you talking to me as a friend or something else?\n\n" +
            "And your answer? AS A FRIEND ONLY!\n\n" +
            "You even joked that you would come to my marriage, so I shouldn't worry.\n\n" +
            "Well, look where we are now!",

        note: "That marriage joke definitely didn't age the way you expected. 😂",

        question: "What did you say you would attend if we were only friends?",

        answers: ["my marriage", "my wedding", "marriage", "wedding"],

        type: "text"
    },

    {
        icon: "💙",
        date: "A LITTLE ABOUT ME",
        title: "Do You Know Your Isha?",

        story:
            "Okay Deep, enough about our memories.\n\n" +
            "Let's see how well you know the girl who loves annoying you!\n\n" +
            "There are some things about me that you should never forget.",

        note: "Hint: This answer is something you can see in this book's design.",

        question: "What is my favourite colour?",

        answers: ["navy blue", "navy", "dark blue"],

        type: "text"
    },

    {
        icon: "🙈",
        date: "MY FAVOURITE TIMEPASS",
        title: "My Favourite Hobby",

        story:
            "I could watch movies, scroll my phone, or do a hundred other things.\n\n" +
            "But my favourite timepass has a very special target.\n\n" +
            "And unfortunately for you, that target is YOU!",

        note: "You know you secretly enjoy it. Don't deny it!",

        question: "What is my favourite timepass?",

        answers: [
            "annoying you",
            "annoying deep",
            "irritating you",
            "teasing you",
            "troubling deep"
        ],

        type: "text"
    },

    {
        icon: "❤️",
        date: "14 FEBRUARY 2026",
        title: "A Special Decision",

        story:
            "14 February 2026.\n\n" +
            "On this day, you told your family about me.\n\n" +
            "A small but meaningful step towards making our story " +
            "something bigger than just the two of us.",

        note: "Some dates become special because of the decisions we make.",

        question: "On which date did you tell your family about me?",

        answers: ["14 february 2026", "14/02/2026", "14 feb", "14 february"],

        type: "text"
    },

    {
        icon: "🏡",
        date: "22 FEBRUARY 2026",
        title: "When Families Met",

        story:
            "On 22 February 2026, you came to my home and met my family.\n\n" +
            "You left a positive impression. After that, we went to Bounce Up.\n\n" +
            "Later, I got ready to meet your family for the first time.\n\n" +
            "Both families then had dinner together at Khodiyu.\n\n" +
            "It was a big step in our story, and a beautiful memory.",

        note: "Two families. One beautiful beginning.",

        question: "Where did both our families have dinner together?",

        answers: ["Gokudiyu", "Gokudiyu restaurant"],

        type: "text"
    },

    {
        icon: "💍",
        date: "07 MARCH 2026",
        title: "Our Families Said Yes",

        story:
            "After all the conversations, meetings, and little ups and downs, " +
            "our families agreed to our marriage.\n\n" +
            "7 March 2026 became another important date in our journey.\n\n" +
            "Our story was moving towards a beautiful new chapter.",

        note: "A new chapter, with the blessings of our families.",

        question: "On which date did our families agree to our marriage?",

        answers: ["7 march 2026", "07 march 2026", "07/03/2026", "7 march"],

        type: "text"
    },

    {
        icon: "💎",
        date: "26 MARCH 2026",
        title: "Officially Engaged",

        story:
            "26 March 2026.\n\n" +
            "Our God Dhana and engagement day!\n\n" +
            "A day filled with happiness, family, celebrations, " +
            "and the beginning of another beautiful chapter.\n\n" +
            "From two people who started talking on Snapchat " +
            "to two people preparing for forever.",

        note: "From a little request to a lifetime commitment.",

        question: "What is our engagement date?",

        answers: ["26 march 2026", "26/03/2026", "26 march", "26th march 2026"],

        type: "text"
    },

    {
        icon: "👰",
        date: "02 FEBRUARY 2027",
        title: "The Next Big Chapter",

        story:
            "And now, the date we are waiting for...\n\n" +
            "02 February 2027.\n\n" +
            "The day we begin a new journey together.\n\n" +
            "But before we reach that day, I have one last question for you.",

        note: "The next chapter is not just another page. It is our future.",

        question: "When is our wedding?",

        answers: ["2 february 2027", "02 february 2027", "02/02/2027", "2 feb", "2nd february 2027"],

        type: "text"
    }

];


/* APP STATE */

let currentPage = 0;
let selectedAnswer = "";
let unlockedPages = new Set();
let musicPlaying = false;


/* ELEMENTS */

const welcomeScreen = document.getElementById("welcomeScreen");
const bookScreen = document.getElementById("bookScreen");

const bookCover = document.getElementById("bookCover");
const storyPage = document.getElementById("storyPage");
const finalPage = document.getElementById("finalPage");

const navigationBar = document.getElementById("navigationBar");

const backgroundMusic = document.getElementById("backgroundMusic");


/* PASSWORD */

function enterBook() {

    const password = document.getElementById("bookPassword").value;

    if (password.trim().toLowerCase() === BOOK_PASSWORD.toLowerCase()) {

        welcomeScreen.classList.remove("active");
        bookScreen.classList.add("active");

        createFloatingHearts();

        backgroundMusic.play().then(() => {
            musicPlaying = true;
            updateMusicButton();
        }).catch(() => {
            musicPlaying = false;
        });

    } else {

        document.getElementById("passwordError").textContent =
            "Wrong password! Try again, my favourite person. ♥";

    }
}


/* BOOK OPENING */

function openBook() {

    bookCover.classList.add("hidden");
    storyPage.classList.remove("hidden");

    currentPage = 0;

    showPage();

}


/* DISPLAY PAGE */

function showPage() {

    if (currentPage >= bookPages.length) {
        showFinalPage();
        return;
    }

    const page = bookPages[currentPage];

    selectedAnswer = "";

    document.getElementById("chapterNumber").textContent =
        "CHAPTER " + String(currentPage + 1).padStart(2, "0");

    document.getElementById("chapterIcon").textContent = page.icon;

    document.getElementById("chapterDate").textContent = page.date;

    document.getElementById("chapterTitle").textContent = page.title;

    document.getElementById("storyText").textContent = page.story;

    document.getElementById("specialNote").textContent = page.note;

    document.getElementById("challengeHeading").textContent =
        "Surprise " + (currentPage + 1);

    document.getElementById("challengeQuestion").textContent =
        page.question;

    document.getElementById("pageNumber").textContent =
        String(currentPage + 1).padStart(2, "0");

    document.getElementById("answerFeedback").textContent = "";

    document.getElementById("answerFeedback").className = "answer-feedback";

    document.getElementById("answerButton").disabled = false;

    document.getElementById("answerButton").textContent =
        "Unlock My Next Surprise ♥";


    const answerArea = document.getElementById("answerArea");

    answerArea.innerHTML = `
        <input
            type="text"
            id="answerInput"
            placeholder="Type your answer here..."
            autocomplete="off"
        >
    `;

    document.getElementById("answerInput").addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            checkAnswer();
        }
    });


    // If this page has already been unlocked, preserve its status.

    if (unlockedPages.has(currentPage)) {

        document.getElementById("answerFeedback").textContent =
            "♥ You already unlocked this memory!";

        document.getElementById("answerFeedback").classList.add("success");

        document.getElementById("answerButton").textContent =
            "Memory Already Unlocked ✓";

        document.getElementById("answerButton").disabled = true;

    }


    updateNavigation();
    updateProgress();

    storyPage.classList.remove("hidden");

    storyPage.style.animation = "none";

    void storyPage.offsetWidth;

    storyPage.style.animation = "pageTurn 0.6s ease";

}


/* ANSWER NORMALIZATION */

function normalizeAnswer(answer) {

    return answer
        .toLowerCase()
        .trim()
        .replace(/[.,!?']/g, "")
        .replace(/\s+/g, " ");

}


/* CHECK ANSWER */

function checkAnswer() {

    const page = bookPages[currentPage];

    const input = document.getElementById("answerInput");

    if (!input || unlockedPages.has(currentPage)) {
        return;
    }

    const userAnswer = normalizeAnswer(input.value);

    const correctAnswers = page.answers.map(normalizeAnswer);

    const feedback = document.getElementById("answerFeedback");

    if (!userAnswer) {

        feedback.textContent = "Come on, Deep! Give me an answer first. 😜";

        feedback.className = "answer-feedback error";

        return;

    }


    if (correctAnswers.includes(userAnswer)) {

        unlockedPages.add(currentPage);

        feedback.textContent =
            "CORRECT! ❤️ You know your Isha so well! Next memory unlocked!";

        feedback.className = "answer-feedback success";

        document.getElementById("answerButton").textContent =
            "Unlocked! Continue →";

        document.getElementById("answerButton").disabled = true;

        input.disabled = true;

        updateNavigation();

        updateProgress();

        launchCelebration();

    } else {

        const hints = [
            "Think about our memories carefully! 😉",
            "Wrong answer, try again! I know you remember this. ❤️",
            "No cheating! Think a little harder. 😂",
            "Aww, you forgot? Try once more, Deep! 💙"
        ];

        feedback.textContent =
            hints[Math.floor(Math.random() * hints.length)];

        feedback.className = "answer-feedback error";

        input.value = "";

        input.focus();

    }

}


/* NEXT PAGE */

function nextPage() {

    if (!unlockedPages.has(currentPage)) {

        return;

    }

    currentPage++;

    if (currentPage >= bookPages.length) {

        showFinalPage();

    } else {

        showPage();

    }

}


/* PREVIOUS PAGE */

function previousPage() {

    if (currentPage > 0) {

        currentPage--;

        showPage();

    }

}


/* FINAL PAGE */

function showFinalPage() {

    storyPage.classList.add("hidden");

    bookCover.classList.add("hidden");

    finalPage.classList.remove("hidden");

    navigationBar.classList.add("hidden");

    document.getElementById("progressText").textContent =
        "All memories unlocked!";

    document.getElementById("progressFill").style.width = "100%";

}


function showFinalLetter() {

    document.getElementById("letterModal").classList.remove("hidden");

}


function closeLetter() {

    document.getElementById("letterModal").classList.add("hidden");

}


/* NAVIGATION */

function updateNavigation() {

    const previousButton = document.querySelector(
        ".navigation-bar .nav-btn:first-child"
    );

    const nextButton = document.getElementById("nextButton");

    const lockedIndicator = document.getElementById("lockedIndicator");

    previousButton.disabled = currentPage === 0;

    const isUnlocked = unlockedPages.has(currentPage);

    nextButton.disabled = !isUnlocked;

    if (isUnlocked) {

        lockedIndicator.textContent = "🔓 Next memory unlocked!";

    } else {

        lockedIndicator.textContent = "🔒 Answer correctly to unlock the next page";

    }

}


function updateProgress() {

    const total = bookPages.length;

    const completed = unlockedPages.size;

    const percentage = (completed / total) * 100;

    document.getElementById("progressText").textContent =
        `Memories unlocked: ${completed} / ${total}`;

    document.getElementById("progressFill").style.width =
        percentage + "%";

}


/* MUSIC */

function toggleMusic() {

    if (musicPlaying) {

        backgroundMusic.pause();

        musicPlaying = false;

    } else {

        backgroundMusic.play().then(() => {

            musicPlaying = true;

            updateMusicButton();

        }).catch(() => {

            musicPlaying = false;

            updateMusicButton();

        });

    }

    updateMusicButton();

}


function updateMusicButton() {

    document.getElementById("musicButton").textContent =
        musicPlaying ? "♫ Music On" : "♫ Music Off";

}


/* FLOATING HEARTS */

function createFloatingHearts() {

    const container = document.getElementById("floatingHearts");

    for (let i = 0; i < 20; i++) {

        const heart = document.createElement("div");

        heart.className = "floating-heart";

        heart.textContent = Math.random() > 0.5 ? "♥" : "♡";

        heart.style.left = Math.random() * 100 + "%";

        heart.style.fontSize = (12 + Math.random() * 20) + "px";

        heart.style.animationDuration = (8 + Math.random() * 12) + "s";

        heart.style.animationDelay = Math.random() * 10 + "s";

        container.appendChild(heart);

    }

}


/* CELEBRATION */

function launchCelebration() {

    const container = document.getElementById("floatingHearts");

    for (let i = 0; i < 12; i++) {

        const heart = document.createElement("div");

        heart.className = "floating-heart";

        heart.textContent = "♥";

        heart.style.left = (35 + Math.random() * 30) + "%";

        heart.style.bottom = "20%";

        heart.style.fontSize = (20 + Math.random() * 20) + "px";

        heart.style.animationDuration = "3s";

        container.appendChild(heart);

        setTimeout(() => heart.remove(), 3500);

    }

}


/* KEYBOARD SUPPORT */

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closeLetter();

    }

});


/* INITIALIZE */

updateMusicButton();