document.addEventListener("DOMContentLoaded", () => {
    // 1. Inicialización del Contador de Escasez (5 Minutos Progresivos)
    let time = 299; // Segundos totales
    const countdownEl = document.getElementById('countdown');
    
    if (countdownEl) {
        const updateCountdown = () => {
            const minutes = Math.floor(time / 60);
            let seconds = time % 60;
            seconds = seconds < 10 ? '0' + seconds : seconds;
            countdownEl.innerHTML = `0${minutes}:${seconds}`;
            if (time > 0) time--;
        };
        setInterval(updateCountdown, 1000);
    }

    // 2. Efecto Dinámico Scroll Reveal mediante IntersectionObserver
    const observerOptions = { 
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
                observer.unobserve(entry.target); // Dejar de observar una vez visible para rendimiento
            }
        });
    }, observerOptions);

    document.querySelectorAll('section').forEach(section => {
        section.classList.add('reveal-init');
        observer.observe(section);
    });
});

/**
 * 3. Gestión y Rastreo de Conversiones (Manejo Técnico de Hotmart Checkout)
 * Evita la pérdida de eventos de píxeles debido a transiciones rápidas de dominio.
 */
function trackAndRedirect(event) {
    event.preventDefault();
    const destinationUrl = event.currentTarget.href;

    // Disparador del evento estándar de Checkout en Meta Ads
    if (typeof fbq !== 'undefined') {
        fbq('track', 'InitiateCheckout');
    }

    // Delay asíncrono controlado (250ms) para garantizar la transmisión de red del píxel
    setTimeout(() => {
        window.location.href = destinationUrl;
    }, 250);
}