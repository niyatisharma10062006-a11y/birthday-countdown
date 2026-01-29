// Set birthday date
const birthday = new Date("March 11, 2026");

// Messages for each day
const messages = [
  "30 days to go… and a lifetime of memories with you 💗",
  "29 days left — you already make the world brighter ✨",
  "28 days — best friend like you is rare 💫",
  "27 days — thankful for you every single day 🌸",
  "26 days — your smile deserves a celebration 🥹",
  "25 days — halfway to your month of magic 🎀",
  "24 days — you’re my safe place 🤍",
  "23 days — growing older, glowing brighter ✨",
  "22 days — you make ordinary days special 🌷",
  "21 days — countdown feels emotional already 💕",
  "20 days — you deserve all the love 🎂",
  "19 days — almost your age 😉",
  "18 days — so lucky to call you mine 💗",
  "17 days — friendship like ours is forever ♾️",
  "16 days — your laugh is my favourite sound 🥰",
  "15 days — half month done, heart full 💖",
  "14 days — two weeks to the QUEEN 👑",
  "13 days — best days ahead 🌈",
  "12 days — my favourite human 🤍",
  "11 days — excitement rising 🎉",
  "10 days — double digits baby ✨",
  "9 days — almost there 🥹",
  "8 days — counting every second ⏳",
  "7 days — one week to MAGIC 🎂",
  "6 days — can you feel it? 💕",
  "5 days — birthday vibes loading 🎀",
  "4 days — smile extra today 🌸",
  "3 days — heart racing 💗",
  "2 days — almost YOUR DAY 😭",
  "1 day — tomorrow we celebrate YOU 🎉",
  "TODAY — HAPPY BIRTHDAY MY SOUL 🤍🎂"
];

// Update countdown and message
function updateCountdown() {
  const now = new Date();
  const diffTime = birthday - now;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  // Countdown number
  document.getElementById("countdown").innerText =
    diffDays > 0 ? `${diffDays} days to go 💗` : "TODAY IS YOUR BIRTHDAY 🎂💖";

  // Daily message
  if (diffDays >= 0 && diffDays < messages.length) {
    document.getElementById("dailyMessage").innerText =
      messages[messages.length - 1 - diffDays];
  }
}

// Run countdown immediately
updateCountdown();
