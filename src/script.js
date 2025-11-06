document.addEventListener('DOMContentLoaded', function() {
    const welcomeButton = document.getElementById('welcomeButton');
    const welcomeMessage = document.getElementById('welcomeMessage');
    const catContainer = document.getElementById('catContainer');
    const catSprite = document.getElementById('catSprite');
    
    const catFrames = [
        'sprites/sprite1.png',
        'sprites/sprite2.png',
        'sprites/sprite3.png'
    ];

    let currentFrame = 0;
    let animationInterval;

    function animateCat() {
        catSprite.src = catFrames[currentFrame];
        currentFrame = (currentFrame + 1) % catFrames.length;
    }

    welcomeButton.addEventListener('click', function() {
        // Clear any existing content
        welcomeMessage.innerHTML = '';
        catContainer.style.display = 'none';
        
        // Get user's name
        const userName = prompt('Please enter your username:');
        
        if (userName) {
            // Simulate typing effect
            const messages = [
                'Initializing system...',
                'Loading user profile...',
                `Welcome, ${userName}!`,
                'System ready.',
                'Loading system mascot...'
            ];
            
            let messageIndex = 0;
            let charIndex = 0;
            
            function typeWriter() {
                if (messageIndex < messages.length) {
                    if (charIndex < messages[messageIndex].length) {
                        welcomeMessage.innerHTML += messages[messageIndex].charAt(charIndex);
                        charIndex++;
                        setTimeout(typeWriter, 50); // Adjust typing speed here
                    } else {
                        welcomeMessage.innerHTML += '<br>';
                        messageIndex++;
                        charIndex = 0;
                        if (messageIndex < messages.length) {
                            setTimeout(typeWriter, 500); // Delay between messages
                        } else {
                            // Show the cat after all messages are displayed
                            setTimeout(() => {
                                catContainer.style.display = 'block';
                                // Start the cat animation
                                if (animationInterval) {
                                    clearInterval(animationInterval);
                                }
                                animateCat(); // Show first frame immediately
                                animationInterval = setInterval(animateCat, 200); // Animate every 200ms for smoother animation
                                // Add the cat's message
                                setTimeout(() => {
                                    welcomeMessage.innerHTML += `\nMeow! Nice to meet you, ${userName}! Let's have fun together! =^.^=`;
                                }, 500);
                            }, 1000);
                        }
                    }
                }
            }
            
            // Start the typing animation
            typeWriter();
        }
    });
});
