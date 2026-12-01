// WHISPERS FOR YOU — Fairy's little universe
// Temporary demo password. Change this to your chosen 4 digits.
const DEMO_PASSWORD = "707529";

// Keep empty until the secure backend is configured.
// Do not put a Supabase service-role key in this file.
const ANSWER_API_URL = "";

const $ = (id) => document.getElementById(id);
let enteredPassword = "";
let messageOrder = [];
let currentMessageIndex = 0;

const messages = [
  ["Cute message","♡","A Little Reminder","Some people make ordinary moments feel magical. You're one of them."],
  ["Shayari","🌙","Chaand Si Baat","चाँद को देखा तो एक ख़याल आया,\nकुछ लोग भी कितने ख़ास होते हैं,\nबिना कुछ कहे ही चेहरे पर,\nएक प्यारी सी मुस्कान छोड़ जाते हैं।"],
  ["Secret note","💌","A Tiny Secret","If smiles were stars, yours would light up the entire sky."],
  ["Cute message","✨","Just Because","I hope something unexpectedly beautiful happens to you today."],
  ["Shayari","🌷","Ek Ehsaas","ना जाने कैसी कशिश है तेरी मुस्कान में,\nदिल ठहर सा जाता है एक ही अरमान में।"],
  ["Secret note","💗","For You","You deserve the kind of happiness that doesn't need a reason."],
  ["Cute message","🦋","Butterfly Effect","Maybe the smallest moments become the biggest memories."],
  ["Shayari","🌙","Khamoshi","कुछ बातें लफ़्ज़ों की मोहताज नहीं होतीं,\nकुछ मुस्कानें वजह की मोहताज नहीं होतीं।"],
  ["Secret note","💌","A Wish","May your dreams always find their way to you."],
  ["Cute message","♡","Little Sunshine","Even the moon borrows a little of your charm."],
  ["Shayari","✨","Ek Muskurahat","तेरी हँसी का असर कुछ ऐसा होता है,\nउदास दिल भी फिर से मुस्कुराता है।"],
  ["Cute message","🌸","A Gentle Thought","Never forget how wonderfully you make this world a little softer."],
  ["Secret note","💗","Hidden Between Stars","Some wishes are whispered to the stars. This one is for your happiness."],
  ["Shayari","🌷","Khubsurat Lamha","हर लम्हा खूबसूरत हो ज़रूरी तो नहीं,\nपर कुछ चेहरे हर लम्हे को खूबसूरत बना देते हैं।"],
  ["Cute message","🦋","A Compliment","You have a way of making simple things feel special."],
  ["Secret note","💌","One Small Wish","I hope life is extra gentle with your heart."],
  ["Shayari","🌙","Raat Ka Sitara","रात की ख़ामोशी में एक बात लिखी है,\nतेरी ख़ुशी की हर दुआ माँगी है।"],
  ["Cute message","♡","A Happy Thought","Somewhere, someone is smiling just because you exist."],
  ["Secret note","✨","A Little Magic","You don't need a crown to be someone's fairy tale."],
  ["Shayari","🌸","Bina Kahe","बिना कहे भी कुछ एहसास रहते हैं,\nकुछ लोग दिल के बहुत पास रहते हैं।"],
  ["Cute message","💗","For Your Smile","Please keep that smile. It looks beautiful on you."],
  ["Shayari","🌙","Chaand Aur Tum","चाँद अपनी जगह, सितारे अपनी जगह,\nतेरी मुस्कान का मगर जवाब कहाँ।"],
  ["Secret note","💌","A Quiet Promise","May you always have a reason to believe in beautiful beginnings."],
  ["Cute message","🌷","A Soft Reminder","You are allowed to take your time, grow, dream, and shine."],
  ["Shayari","✨","Kuch Log","कुछ लोग कहानी नहीं होते,\nफिर भी यादों में सबसे ख़ास होते हैं।"],
  ["Secret note","♡","A Small Thank You","Thank you for being exactly who you are."],
  ["Cute message","🦋","A Beautiful Soul","The world needs more kindness like yours."],
  ["Shayari","🌸","Muskurate Rehna","तेरी राहों में फूल खिलते रहें,\nतेरे हिस्से में बस ख़ुशियाँ मिलती रहें।"],
  ["Secret note","💗","A Star's Wish","Whenever life feels heavy, remember that brighter days exist."],
  ["Cute message","🌙","Moonlight","May your nights be peaceful and your mornings full of hope."],
  ["Shayari","💌","Ek Dua","तेरी आँखों में ख़्वाब सजते रहें,\nतेरे लबों पर मुस्कान बसती रहे।"],
  ["Cute message","✨","Tiny Happiness","I hope you find happiness in the little things today."],
  ["Secret note","🌷","A Gentle Wish","May you never have to make yourself smaller to make others comfortable."],
  ["Shayari","♡","Yaadon Mein","कुछ पल दिल में उतर जाते हैं,\nकुछ लोग यादों में ठहर जाते हैं।"],
  ["Cute message","🦋","Keep Shining","Your light doesn't need anyone's permission to shine."],
  ["Secret note","💌","A Thought","You are more than enough, even on days when you doubt yourself."],
  ["Shayari","🌙","Sukoon","तेरी ख़ुशी से एक सुकून मिलता है,\nजैसे तपती धूप में साया मिलता है।"],
  ["Cute message","🌸","A Little Joy","May your favourite song play at just the right moment."],
  ["Secret note","✨","A Wish From Here","I hope every tomorrow gives you something worth smiling about."],
  ["Shayari","💗","Khwaab","ख़्वाब तेरे हमेशा ऊँचे रहें,\nऔर क़दम तेरे हमेशा आगे बढ़ें।"],
  ["Cute message","♡","A Friendly Reminder","You make being yourself look like the most beautiful thing."],
  ["Shayari","🌷","Haseen Lamhe","कुछ लम्हे तस्वीरों में नहीं आते,\nवो बस दिल में हमेशा के लिए रह जाते हैं।"],
  ["Secret note","💌","For Your Heart","May you always be surrounded by people who understand your silence."],
  ["Cute message","🌙","Starry Night","If tonight feels quiet, let the stars keep you company."],
  ["Shayari","✨","Ek Khayal","तेरा ज़िक्र हो तो लफ़्ज़ कम पड़ जाते हैं,\nकुछ एहसास बस मुस्कान बन जाते हैं।"],
  ["Secret note","🦋","A Little Courage","Keep choosing the things that make your soul feel alive."],
  ["Cute message","🌸","A Sweet Thought","You deserve flowers, kind words, and peaceful days."],
  ["Shayari","💗","Duaon Mein","तेरे हिस्से में हर खुशी आए,\nहर अधूरी दुआ पूरी हो जाए।"],
  ["Secret note","♡","A Reminder","You never have to earn the right to be treated with kindness."],
  ["Cute message","💌","Just One Thing","Don't forget to be proud of how far you've come."],
  ["Shayari","🌙","Roshni","अँधेरों से डरना कैसा,\nजब तेरे अंदर ही इतनी रोशनी है।"],
  ["Cute message","✨","A Little Spark","You are someone's favourite kind of unexpected happiness."],
  ["Secret note","🌷","A Hope","May your heart always feel safe enough to be honest."],
  ["Shayari","🦋","Ehsaas","हर बात कह देना ज़रूरी नहीं,\nकुछ एहसास ख़ामोशी में भी पूरे होते हैं।"],
  ["Cute message","♡","A Small Smile","Here's a little reminder to smile at yourself today."],
  ["Secret note","💗","From This Sky","No matter how cloudy the day gets, the stars are still there."],
  ["Shayari","🌸","Teri Khushi","तेरी ख़ुशी की वजहें हज़ार हों,\nतेरी आँखों में कभी आँसू न हों।"],
  ["Cute message","💌","A Sweet Wish","May your favourite memories become ordinary parts of your life."],
  ["Secret note","🌙","A Quiet Moment","Take a deep breath. You're doing better than you think."],
  ["Shayari","✨","Khaas","भीड़ में भी कुछ चेहरे अलग लगते हैं,\nकुछ लोग बिना वजह ख़ास लगते हैं।"],
  ["Cute message","🦋","Your Own Magic","Never stop being curious, kind, and wonderfully you."],
  ["Secret note","♡","A Gentle Thought","May the love you give to the world find its way back to you."],
  ["Shayari","🌷","Muskaan","तेरी मुस्कान का मौसम बना रहे,\nदिल में ख़ुशियों का आना-जाना रहे।"],
  ["Cute message","💗","A Little Reminder","Even on your quiet days, you are still special."],
  ["Secret note","💌","A Thank You","Thank you for giving this little universe a reason to exist."],
  ["Shayari","🌙","Sitare","सितारों से बस इतनी सी बात कही,\nतेरी दुनिया में ख़ुशियों की बरसात रहे।"],
  ["Cute message","✨","A Happy Ending","Whatever today brings, I hope it ends with a smile."],
  ["Secret note","🌸","One Last Wish","May you always find your way back to yourself."],
  ["Shayari","♡","Dil Ki Baat","कुछ एहसास बहुत नर्म होते हैं,\nजो दिल में रहकर भी ख़ूबसूरत होते हैं।"],
  ["Cute message","🦋","Keep Being You","There is only one you, and that is already something wonderful."]
];

// Ambient background stars and floating hearts
const starBackground = $("star-background");
const floatingHearts = $("floating-hearts");

for (let i = 0; i < 90; i++) {
  const star = document.createElement("span");
  star.className = "background-star";
  star.textContent = Math.random() > 0.5 ? "✦" : "·";
  star.style.left = Math.random() * 100 + "%";
  star.style.top = Math.random() * 100 + "%";
  star.style.animationDelay = Math.random() * 5 + "s";
  starBackground.appendChild(star);
}
for (let i = 0; i < 14; i++) {
  const heart = document.createElement("span");
  heart.className = "floating-heart";
  heart.textContent = ["♡", "♥", "❤"][Math.floor(Math.random() * 3)];
  heart.style.left = Math.random() * 100 + "%";
  heart.style.animationDelay = Math.random() * 12 + "s";
  heart.style.animationDuration = 9 + Math.random() * 10 + "s";
  floatingHearts.appendChild(heart);
}

// Six-digit keypad
function updatePasswordDots() {
  [...$("password-dots").children].forEach((dot, i) =>
    dot.classList.toggle("filled", i < enteredPassword.length)
  );
}
function clearPassword() {
  enteredPassword = "";
  updatePasswordDots();
}
function checkPassword() {
  if (enteredPassword === DEMO_PASSWORD) {
    $("lock-message").textContent = "";
    $("lock-screen").classList.remove("active");
    $("welcome-modal").classList.remove("hidden");
  } else {
    $("lock-message").textContent = "Not quite! Try again, Fairy ♡";
    clearPassword();
  }
}
document.querySelectorAll("[data-number]").forEach(button => {
  button.addEventListener("click", () => {
    const value = button.dataset.number;
    if (value === "clear") {
      clearPassword();
      $("lock-message").textContent = "";
    } else if (value === "enter") {
      checkPassword();
    } else if (enteredPassword.length < 6) {
      enteredPassword += value;
      updatePasswordDots();
    }
  });
});

$("explore-button").addEventListener("click", () => {
  $("welcome-modal").classList.add("hidden");
  $("universe-screen").classList.add("active");
  createInteractiveStars();
});

// Shuffle all messages so none repeat until the full set has appeared.
function shuffleMessages() {
  messageOrder = messages.map((_, i) => i);
  for (let i = messageOrder.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [messageOrder[i], messageOrder[j]] = [messageOrder[j], messageOrder[i]];
  }
  currentMessageIndex = 0;
}
function getNextMessage() {
  if (currentMessageIndex >= messageOrder.length) shuffleMessages();
  return messages[messageOrder[currentMessageIndex++]];
}
function showMessage() {
  const [type, icon, title, text] = getNextMessage();
  $("message-icon").textContent = icon;
  $("message-category").textContent = type;
  $("message-title").textContent = title;
  $("message-text").textContent = text;
  $("message-modal").classList.remove("hidden");
}
shuffleMessages();

function createInteractiveStars() {
  const container = $("interactive-stars");
  container.replaceChildren();
  for (let i = 0; i < 70; i++) {
    const star = document.createElement("button");
    star.className = "interactive-star";
    star.type = "button";
    star.textContent = i % 3 === 0 ? "✦" : "✧";
    star.setAttribute("aria-label", "Open a little message");
    let x, y;
    do {
      x = 4 + Math.random() * 92;
      y = 5 + Math.random() * 88;
    } while (x > 38 && x < 62 && y > 32 && y < 68);
    star.style.left = x + "%";
    star.style.top = y + "%";
    star.style.animationDelay = Math.random() * 3 + "s";
    star.addEventListener("click", showMessage);
    container.appendChild(star);
  }
}
$("next-message").addEventListener("click", showMessage);
$("close-message").addEventListener("click", () => $("message-modal").classList.add("hidden"));

$("moon").addEventListener("click", () => $("proposal-modal").classList.remove("hidden"));
$("close-proposal").addEventListener("click", () => $("proposal-modal").classList.add("hidden"));

async function submitAnswer(answer) {
  $("proposal-modal").classList.add("hidden");

  if (!ANSWER_API_URL) {
    $("response-icon").textContent = "🌙";
    $("response-title").textContent = "One Last Step";
    $("response-text").textContent =
      "This is a preview: the private answer system is not connected yet, so your answer has not been saved.";
    $("response-modal").classList.remove("hidden");
    return;
  }

  try {
    const response = await fetch(ANSWER_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ answer, submittedAt: new Date().toISOString() })
    });
    if (!response.ok) throw new Error("Submission failed");
    if (answer === "YES") {
      $("response-icon").textContent = "❤️";
      $("response-title").textContent = "You Made It Glow!";
      $("response-text").textContent =
        "Thank you for sharing your heart. You just made this little universe glow a little brighter. ❤️";
    } else {
      $("response-icon").textContent = "🌷";
      $("response-title").textContent = "Thank You, Fairy";
      $("response-text").textContent =
        "Thank you for being honest. Your feelings matter, and I wish you nothing but happiness. 🌷";
    }
  } catch (error) {
    $("response-icon").textContent = "🌷";
    $("response-title").textContent = "A Little Pause";
    $("response-text").textContent =
      "Your response couldn't be sent right now. Please try again later.";
    console.error(error);
  }
  $("response-modal").classList.remove("hidden");
}
$("yes-button").addEventListener("click", () => submitAnswer("YES"));
$("no-button").addEventListener("click", () => submitAnswer("NO"));
$("finish-button").addEventListener("click", () => $("response-modal").classList.add("hidden"));
