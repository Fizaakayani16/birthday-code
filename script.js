document.addEventListener('DOMContentLoaded', function() {
    // Elements
    const celebrateBtn = document.getElementById('celebrateBtn');
    const giftMessage = document.getElementById('giftMessage');
    const closeBtn = document.getElementById('closeBtn');
    const balloonsContainer = document.querySelector('.balloons-container');
    const confettiContainer = document.querySelector('.confetti-container');
    const cake = document.querySelector('.birthday-cake');
    const giftIcon = document.querySelector('.gift-icon');
    const studentName = document.querySelector('.student-name');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    // Balloon colors
    const balloonColors = [
        '#ff4081', '#7c4dff', '#00bcd4', '#ff9800', '#8bc34a',
        '#f44336', '#9c27b0', '#3f51b5', '#2196f3', '#009688'
    ];
    
    // Confetti colors
    const confettiColors = [
        '#ff4081', '#7c4dff', '#00bcd4', '#ff9800', '#8bc34a',
        '#f44336', '#9c27b0', '#3f51b5', '#2196f3', '#009688'
    ];
    
    // Create initial balloons
    createBalloons(10);
    
    // Event listeners
    celebrateBtn.addEventListener('click', celebrate);
    closeBtn.addEventListener('click', closeMessage);
    cake.addEventListener('click', showMessage);
    
    // Alternative way to show gift message by clicking the gift icon
    if (giftIcon) {
        giftIcon.addEventListener('click', function() {
            showMessage();
            playSound();
        });
    }
    
    // Add cake animation
    if (cake) {
        cake.addEventListener('click', function() {
            cake.classList.add('animate__animated', 'animate__bounce');
            setTimeout(() => {
                cake.classList.remove('animate__animated', 'animate__bounce');
            }, 1000);
            playSound('https://www.soundjay.com/human/sounds/human-crowd-cheering-01.mp3');
        });
    }
    
    // Initialize gallery items with hover effects
    initGalleryItems();
    
    // Add animation to student name
    if (studentName) {
        studentName.addEventListener('mouseover', function() {
            addSparkle(this);
            this.style.transform = 'scale(1.1)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 500);
        });
    }
    
    // Functions
    function celebrate() {
        // Create more balloons
        createBalloons(20);
        
        // Create confetti
        createConfetti(100);
        
        // Play celebration sound
        playSound();
        
        // Show message after a delay
        setTimeout(showMessage, 1500);
    }
    
    function createBalloons(count) {
        for (let i = 0; i < count; i++) {
            const balloon = document.createElement('div');
            balloon.classList.add('balloon');
            
            // Random balloon properties
            const color = balloonColors[Math.floor(Math.random() * balloonColors.length)];
            const size = Math.random() * 30 + 30; // 30-60px
            const left = Math.random() * 100; // 0-100%
            const delay = Math.random() * 5; // 0-5s
            const duration = Math.random() * 10 + 10; // 10-20s
            
            // Apply styles
            balloon.style.backgroundColor = color;
            balloon.style.width = `${size}px`;
            balloon.style.height = `${size * 1.2}px`;
            balloon.style.left = `${left}%`;
            balloon.style.animationDuration = `${duration}s`;
            balloon.style.animationDelay = `${delay}s`;
            
            // Add string to balloon
            const string = document.createElement('div');
            string.style.position = 'absolute';
            string.style.width = '1px';
            string.style.height = `${size * 1.5}px`;
            string.style.backgroundColor = 'rgba(255, 255, 255, 0.7)';
            string.style.bottom = '100%';
            string.style.left = '50%';
            string.style.transform = 'translateX(-50%)';
            balloon.appendChild(string);
            
            // Add to container
            balloonsContainer.appendChild(balloon);
            
            // Remove after animation completes
            setTimeout(() => {
                balloon.remove();
            }, (duration + delay) * 1000);
        }
    }
    
    function createConfetti(count) {
        for (let i = 0; i < count; i++) {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti');
            
            // Random confetti properties
            const color = confettiColors[Math.floor(Math.random() * confettiColors.length)];
            const size = Math.random() * 10 + 5; // 5-15px
            const left = Math.random() * 100; // 0-100%
            const delay = Math.random() * 3; // 0-3s
            const duration = Math.random() * 3 + 2; // 2-5s
            const shape = Math.random() > 0.5 ? '50%' : '0'; // Circle or square
            
            // Apply styles
            confetti.style.backgroundColor = color;
            confetti.style.width = `${size}px`;
            confetti.style.height = `${size}px`;
            confetti.style.left = `${left}%`;
            confetti.style.top = '0';
            confetti.style.borderRadius = shape;
            confetti.style.animationDuration = `${duration}s`;
            confetti.style.animationDelay = `${delay}s`;
            
            // Add to container
            confettiContainer.appendChild(confetti);
            
            // Remove after animation completes
            setTimeout(() => {
                confetti.remove();
            }, (duration + delay) * 1000);
        }
    }
    
    function showMessage() {
        giftMessage.classList.remove('hidden');
        setTimeout(() => {
            giftMessage.classList.add('show');
        }, 10);
    }
    
    function closeMessage() {
        giftMessage.classList.remove('show');
        setTimeout(() => {
            giftMessage.classList.add('hidden');
        }, 500);
    }
    
    function playSound(url = 'https://www.soundjay.com/misc/sounds/bell-ringing-05.mp3') {
        // Create audio element
        const audio = new Audio(url);
        audio.volume = 0.5;
        audio.play().catch(e => console.log('Audio play failed:', e));
    }
    
    // Add sparkle effect
    function addSparkle(element) {
        const sparkles = 20;
        const colors = ['#ff4081', '#7c4dff', '#00bcd4', '#ffeb3b', '#ff9800'];
        
        for (let i = 0; i < sparkles; i++) {
            const sparkle = document.createElement('div');
            sparkle.className = 'sparkle';
            sparkle.style.left = `${Math.random() * 100}%`;
            sparkle.style.top = `${Math.random() * 100}%`;
            sparkle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            sparkle.style.width = `${Math.random() * 5 + 2}px`;
            sparkle.style.height = sparkle.style.width;
            
            element.appendChild(sparkle);
            
            // Remove sparkle after animation
            setTimeout(() => {
                sparkle.remove();
            }, 1000);
        }
    }
    
    // Initialize gallery items
    function initGalleryItems() {
        if (galleryItems) {
            galleryItems.forEach(item => {
                item.addEventListener('mouseenter', function() {
                    addSparkle(this);
                });
                
                item.addEventListener('click', function() {
                    this.classList.add('animate__animated', 'animate__pulse');
                    setTimeout(() => {
                        this.classList.remove('animate__animated', 'animate__pulse');
                    }, 1000);
                });
            });
        }
    }
    
    // Add some random balloons periodically
    setInterval(() => {
        createBalloons(2);
    }, 10000);
});

// Add sparkle effect to the title
document.addEventListener('DOMContentLoaded', function() {
    const title = document.querySelector('.title');
    
    function createSparkle() {
        const sparkle = document.createElement('div');
        sparkle.style.position = 'absolute';
        sparkle.style.width = '10px';
        sparkle.style.height = '10px';
        sparkle.style.borderRadius = '50%';
        sparkle.style.backgroundColor = 'white';
        sparkle.style.boxShadow = '0 0 10px 2px gold';
        
        // Random position within the title
        const titleRect = title.getBoundingClientRect();
        const left = Math.random() * titleRect.width;
        const top = Math.random() * titleRect.height;
        
        sparkle.style.left = `${left}px`;
        sparkle.style.top = `${top}px`;
        sparkle.style.opacity = '0';
        
        // Animation
        sparkle.animate([
            { opacity: 0, transform: 'scale(0)' },
            { opacity: 1, transform: 'scale(1)' },
            { opacity: 0, transform: 'scale(0)' }
        ], {
            duration: 1000,
            easing: 'ease-in-out'
        });
        
        title.appendChild(sparkle);
        
        // Remove after animation
        setTimeout(() => {
            sparkle.remove();
        }, 1000);
    }
    
    // Create sparkles periodically
    setInterval(createSparkle, 300);
});