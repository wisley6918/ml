document.getElementById("startBtn").addEventListener("click", function () {

    document.body.innerHTML = `
    <div class="hero">
        <h2>💖 One Last Question... 💖</h2>

        <p>
            Since you came into my life, you've made me smile more than you know.
            Every moment with you feels special.
        </p>

        <h1 style="color:#ff2f7c; margin:30px 0;">
            Will You Be My Girlfriend? 🥹❤️
        </h1>

        <button onclick="yesAnswer()">YES ❤️</button>
        <button id="noBtn" style="margin-left:15px;">Not Yet 🙈</button>
    </div>
    `;

    const noBtn = document.getElementById("noBtn");

    noBtn.addEventListener("mouseover", function () {
        noBtn.style.position = "absolute";
        noBtn.style.left = Math.random() * 80 + "%";
        noBtn.style.top = Math.random() * 80 + "%";
    });

});

function yesAnswer(){
    document.body.innerHTML = `
    <div class="hero">
        <h1 style="font-size:3rem;">🎉❤️ YAY! ❤️🎉</h1>

        <p style="font-size:1.4rem; margin-top:20px;">
            You just made me the happiest person alive! 🥹💕
        </p>

        <h2 style="margin-top:30px;">
            I promise to cherish, respect, and appreciate you every day. ❤️
        </h2>
    </div>
    `;
}
