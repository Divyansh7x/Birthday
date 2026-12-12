
document.addEventListener("click", function (event) {

    // PAGE 1: WELCOME TO PAGE 2: PHOTO COLLAGE
    if (event.target.closest("#surpriseBtn")) {

        document.body.innerHTML = `
            <div class="single-photo-page">

                <div class="sticker sticker-one">🐼</div>
                <div class="sticker sticker-two">💗</div>
                <div class="sticker sticker-three">🌷</div>
                <div class="sticker sticker-four">✨</div>
                <div class="sticker sticker-five">🦋</div>

                <p class="small-heading">A LITTLE SURPRISE FOR YOU</p>
                <h1>My Favourite Person ❤️</h1>
                <p class="photo-intro">A few pictures, a million memories.</p>

                <div class="photo-collage">

                    <div class="photo-item photo-main">
                        <img src="images/panda1.jpg" alt="Sristi">
                        <span>My Panda 🐼</span>
                    </div>

                    <div class="photo-item photo-second">
                        <img src="images/panda2.jpg" alt="Sristi">
                        <span>Pretty Smile 🌷</span>
                    </div>

                    <div class="photo-item photo-third">
                        <img src="images/panda3.jpg" alt="Sristi">
                        <span>My Sunshine ☀️</span>
                    </div>

                </div>

                <h2>Hey, My Panda! 💗</h2>

                <p class="photo-message">
                    You make ordinary days feel a little more beautiful.
                    Never forget how special you are to me. ❤️
                </p>

                
<div class="music-section">
    <p>A song that reminds me of you 🎧</p>

    <div class="song-player">
        <div class="song-icon">♫</div>

        <h3>Tu Chahiye ❤️</h3>
        <p>A little song for you</p>

        <audio controls>
            <source src="music/tu-chahiye.mp3" type="audio/mpeg">
           
        </audio>
    </div>
</div>



                <button id="nextPageBtn" class="next-page-button">
                    Open Your Final Surprise 💌
                </button>

                <p class="bottom-note">Made with love, just for you ♡</p>
            </div>
        `;
    }

    // PAGE 2: PHOTO COLLAGE TO PAGE 3: ENVELOPE
    else if (event.target.closest("#nextPageBtn")) {

        document.body.innerHTML = `
            <div class="birthday-reveal-page">

                <div class="reveal-sticker reveal-a">💗</div>
                <div class="reveal-sticker reveal-b">✨</div>
                <div class="reveal-sticker reveal-c">🌷</div>
                <div class="reveal-sticker reveal-d">🦋</div>

                <p class="small-heading">ONE LAST LITTLE SURPRISE</p>

                <h1>Something For You, Sristi ❤️</h1>

                <p class="reveal-subtitle">
                    I have one little birthday wish waiting for you...
                </p>

                <div class="birthday-envelope" id="birthdayEnvelope">

                    <div class="envelope-back"></div>

                    <div class="envelope-letter">
                        <span>For Sristi ♡</span>
                    </div>

                    <div class="envelope-flap"></div>
                    <div class="envelope-front"></div>

                    <div class="envelope-heart">♥</div>

                </div>

                <button id="openLetterBtn" class="open-letter-button">
                    Open My Letter 💌
                </button>

                <div class="birthday-letter" id="birthdayLetter">

                    <p class="letter-label">A LITTLE BIRTHDAY NOTE</p>

                    <h2>Happy Birthday, Sristi! ❤️</h2>

                    <p>
                        I hope tumhara ye birthday bahut special ho.
                        Life mein tumhe woh sab mile jo tum genuinely
                        chahti ho.
                    </p>

                    <p>
                        Hamesha khush rehna, apni smile kabhi mat khona
                        aur life ke har naye phase ko enjoy karna.
                    </p>

                    <p>
                        I really wish ki tumhare aane wale din
                        beautiful moments se bhare hon.
                    </p>

                    <p>
                        Take care, keep smiling and enjoy your day
                        to the fullest.
                    </p>

                    <h3>Once again, Happy Birthday, Panda! 🐼</h3>

                </div>

                <p class="bottom-note">A little wish, from me to you ♡</p>

            </div>
        `;
    }

    // PAGE 3: OPEN THE ENVELOPE AND REVEAL THE LETTER
    else if (event.target.closest("#openLetterBtn")) {

        const envelope = document.getElementById("birthdayEnvelope");
        const letter = document.getElementById("birthdayLetter");
        const button = document.getElementById("openLetterBtn");

        envelope.classList.add("envelope-opened");
        letter.classList.add("letter-visible");

        button.textContent = "Your Birthday Wish ❤️";
        button.disabled = true;
    }

});
