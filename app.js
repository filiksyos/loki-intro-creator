document.addEventListener("DOMContentLoaded", function() {
    const fonts = [
        'YOU', 
        'US Angel', 
        'The Amazing Spider-Man', 
        'Spongebob', 
        'Soulmate', 
        'Sayyeda', 
        'Qetod', 
        'Power Rangers', 
        'Plain Black Wide', 
        'One Piece', 
        'Old English Five', 
        'Ninja Naruto', 
        'Mostwasted', 
        'Marvel', 
        'Impostograph', 
        'Homoarakhn', 
        'Harry Potter', 
        'Genshin Impact DRIP FONT', 
        'Game of Thrones', 
        'Gabriel', 
        'Fette Classic UNZ Fraktur', 
        'Ditty', 
        'Death Font', 
        'CrushNBurn', 
        'Cloister Black', 
        'ARB 85 Poster Script', 
        'Among Us'
    ];

    const wordInput = document.getElementById('wordInput');
    const createBtn = document.getElementById('createBtn');
    const letterBox = document.getElementById('letterBox');
    const speedControl = document.getElementById('speedControl');
    const speedValue = document.getElementById('speedValue');
    
    let animationInterval = null;
    let currentSpeed = 900;

    // Update speed display
    speedControl.addEventListener('input', function() {
        currentSpeed = parseInt(this.value);
        speedValue.textContent = currentSpeed + 'ms';
        
        // Restart animation with new speed if running
        if (animationInterval && letterBox.children.length > 0) {
            stopAnimation();
            startAnimation();
        }
    });

    // Convert input to uppercase
    wordInput.addEventListener('input', function() {
        this.value = this.value.toUpperCase();
    });

    // Create intro on button click
    createBtn.addEventListener('click', createIntro);

    // Create intro on Enter key
    wordInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            createIntro();
        }
    });

    function createIntro() {
        const word = wordInput.value.trim().toUpperCase();
        
        if (word.length !== 4) {
            alert('Please enter exactly 4 letters!');
            return;
        }

        // Stop existing animation
        stopAnimation();
        
        // Clear previous letters
        letterBox.innerHTML = '';
        
        // Create letter elements
        for (let i = 0; i < word.length; i++) {
            const letter = document.createElement('p');
            letter.className = 'para';
            letter.textContent = word[i];
            letterBox.appendChild(letter);
        }
        
        // Start animation
        startAnimation();
    }

    function startAnimation() {
        const letters = document.querySelectorAll('.para');
        
        if (letters.length === 0) return;
        
        // Initial font change - each letter gets its own random font
        changeFonts(letters);
        
        // Set interval for synchronized changes - all letters change at once
        animationInterval = setInterval(() => {
            changeFonts(letters);
        }, currentSpeed);
    }

    function stopAnimation() {
        if (animationInterval) {
            clearInterval(animationInterval);
            animationInterval = null;
        }
    }

    function changeFonts(letters) {
        // Each letter independently picks its own random font
        letters.forEach(letter => {
            const randomFont = fonts[Math.floor(Math.random() * fonts.length)];
            letter.style.fontFamily = randomFont;
        });
    }

    // Create default LOKI intro on page load
    wordInput.value = 'LOKI';
    createIntro();
});