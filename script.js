const noBtn = document.getElementById("noBtn");
const question = document.getElementById("question");

const messages = [
    "Please 😔",
    "Don’t do this",
    "I’ll wait…",
    "Okay this hurts",
    "You’re breaking my heart 💔",
    "Just press yes already 😭"
];

let index = 0;

noBtn.addEventListener("mouseover", () => {
    // Move button
    const buttonWidth = noBtn.offsetWidth;
    const buttonHeight = noBtn.offsetHeight;

    const maxX = window.innerWidth - buttonWidth;
    const maxY = window.innerHeight - buttonHeight;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";

    // Change text
    if (index < messages.length) {
        question.innerText = messages[index];
        index++;
    }
});
const yesBtn = document.getElementById("yesBtn");

yesBtn.addEventListener("click", () => {

    // 🎉 Confetti
    confetti({
        particleCount: 150,
        spread: 90,
        origin: { y: 0.6 }
    });

    // Show result after delay
    setTimeout(() => {
        document.body.innerHTML = `
            <div style="display:flex; justify-content:center; align-items:center; height:100vh; flex-direction:column;">
                <h2 style="margin-bottom:20px; font-size:28px;">I knew it 😌</h2>
                <img src="image.png" style="width:350px; height:auto; border-radius:12px;">
            </div>
        `;
    }, 800);
});