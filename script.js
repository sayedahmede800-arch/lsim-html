document.addEventListener('DOMContentLoaded', function() {
    const button = document.getElementById('birthdayButton');
    const message = document.getElementById('message');
    const canvas = document.getElementById('heartsCanvas');
    const ctx = canvas.getContext('2d');

    // Set canvas size
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Floating hearts animation
    const hearts = [];
    function createHeart() {
        return {
            x: Math.random() * canvas.width,
            y: canvas.height + 50,
            size: Math.random() * 20 + 10,
            speed: Math.random() * 2 + 1,
            opacity: Math.random() * 0.7 + 0.3,
            rotation: 0,
            rotationSpeed: Math.random() * 0.1 + 0.05
        };
    }

    function animateHearts() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        if (hearts.length < 20) {
            hearts.push(createHeart());
        }

        hearts.forEach((heart, index) => {
            heart.y -= heart.speed;
            heart.rotation += heart.rotationSpeed;
            heart.opacity -= 0.005;

            if (heart.y < 0 || heart.opacity <= 0) {
                hearts.splice(index, 1);
                return;
            }

            ctx.save();
            ctx.globalAlpha = heart.opacity;
            ctx.translate(heart.x, heart.y);
            ctx.rotate(heart.rotation);
            ctx.fillText('💖', -heart.size / 2, heart.size / 2);
            ctx.restore();
        });

        requestAnimationFrame(animateHearts);
    }
    animateHearts();

    // Button click event
    button.addEventListener('click', function() {
        button.style.display = 'none';
        message.classList.remove('hidden');
        message.classList.add('show');
        
        // Stop hearts animation briefly for effect, then resume slower
        setTimeout(() => {
            // Hearts continue floating
        }, 1000);
    });
});
