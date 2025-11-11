// Mobile Navigation
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Header background on scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = 'none';
    }
});

// Reservation Form Validation and Submission
const reservationForm = document.getElementById('reservationForm');

reservationForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(this);
    const checkin = formData.get('checkin');
    const checkout = formData.get('checkout');
    const quartos = formData.get('quartos');
    const hospedes = formData.get('hospedes');
    const adultos = formData.get('adultos');
    const criancas = formData.get('criancas');
    const cupom = formData.get('cupom');
    
    // Validate dates
    const checkinDate = new Date(checkin);
    const checkoutDate = new Date(checkout);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (checkinDate < today) {
        alert('A data de entrada não pode ser anterior a hoje.');
        return;
    }
    
    if (checkoutDate <= checkinDate) {
        alert('A data de saída deve ser posterior à data de entrada.');
        return;
    }
    
    // Validate guest numbers
    const totalHospedes = parseInt(hospedes);
    const totalAdultos = parseInt(adultos);
    const totalCriancas = parseInt(criancas);
    
    if (totalAdultos + totalCriancas !== totalHospedes) {
        alert('O número total de hóspedes deve ser igual à soma de adultos e crianças.');
        return;
    }
    
    if (totalHospedes > 5) {
        alert('O Engenho Serra Preta comporta no máximo 5 pessoas.');
        return;
    }
    
    // Create WhatsApp message
    const checkinFormatted = checkinDate.toLocaleDateString('pt-BR');
    const checkoutFormatted = checkoutDate.toLocaleDateString('pt-BR');
    
    let message = `Olá! Gostaria de fazer uma reserva no Engenho Serra Preta com os seguintes dados:\n\n`;
    message += `📅 Check-in: ${checkinFormatted}\n`;
    message += `📅 Check-out: ${checkoutFormatted}\n`;
    message += `🏠 Quartos: ${quartos}\n`;
    message += `👥 Total de Hóspedes: ${hospedes}\n`;
    message += `👨‍👩‍👧‍👦 Adultos: ${adultos}\n`;
    message += `👶 Crianças: ${criancas}\n`;
    
    if (cupom) {
        message += `🎫 Cupom: ${cupom}\n`;
    }
    
    message += `\nAguardo retorno para confirmar a disponibilidade e valores. Obrigado!`;
    
    // Encode message for WhatsApp URL
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/5583999999999?text=${encodedMessage}`;
    
    // Open WhatsApp
    window.open(whatsappURL, '_blank');
});

// Set minimum date for check-in to today
const checkinInput = document.getElementById('checkin');
const checkoutInput = document.getElementById('checkout');

if (checkinInput && checkoutInput) {
    const today = new Date().toISOString().split('T')[0];
    checkinInput.min = today;
    
    // Update checkout minimum date when check-in changes
    checkinInput.addEventListener('change', function() {
        const checkinDate = new Date(this.value);
        checkinDate.setDate(checkinDate.getDate() + 1);
        checkoutInput.min = checkinDate.toISOString().split('T')[0];
        
        // Clear checkout if it's before the new minimum
        if (checkoutInput.value && new Date(checkoutInput.value) <= new Date(this.value)) {
            checkoutInput.value = '';
        }
    });
}

// Update guest totals automatically
const adultosSelect = document.getElementById('adultos');
const criancasSelect = document.getElementById('criancas');
const hospedesSelect = document.getElementById('hospedes');

function updateGuestTotal() {
    const adultos = parseInt(adultosSelect.value) || 0;
    const criancas = parseInt(criancasSelect.value) || 0;
    const total = adultos + criancas;
    
    // Update hospedes select to match total
    hospedesSelect.value = total;
    
    // Validate maximum capacity
    if (total > 5) {
        alert('O Domo comporta no máximo 5 pessoas. Por favor, ajuste os números.');
        return false;
    }
    
    return true;
}

if (adultosSelect && criancasSelect && hospedesSelect) {
    adultosSelect.addEventListener('change', updateGuestTotal);
    criancasSelect.addEventListener('change', updateGuestTotal);
}

// Contact Form
const contactForm = document.querySelector('.contact-form form');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const name = formData.get('name') || this.querySelector('input[type="text"]').value;
        const email = formData.get('email') || this.querySelector('input[type="email"]').value;
        const phone = formData.get('phone') || this.querySelector('input[type="tel"]').value;
        const message = formData.get('message') || this.querySelector('textarea').value;
        
        // Create WhatsApp message for contact
        let whatsappMessage = `Olá! Entrei em contato através do site do Domo Bananeiras.\n\n`;
        whatsappMessage += `Nome: ${name}\n`;
        whatsappMessage += `E-mail: ${email}\n`;
        whatsappMessage += `Telefone: ${phone}\n`;
        whatsappMessage += `Mensagem: ${message}`;
        
        const encodedMessage = encodeURIComponent(whatsappMessage);
        const whatsappURL = `https://wa.me/5583999999999?text=${encodedMessage}`;
        
        window.open(whatsappURL, '_blank');
    });
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.amenity-item, .testimonial-card, .gallery-item');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Gallery lightbox effect
document.querySelectorAll('.gallery-item img').forEach(img => {
    img.addEventListener('click', function() {
        // Create lightbox overlay
        const lightbox = document.createElement('div');
        lightbox.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.9);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            cursor: pointer;
        `;
        
        // Create image element
        const lightboxImg = document.createElement('img');
        lightboxImg.src = this.src;
        lightboxImg.style.cssText = `
            max-width: 90%;
            max-height: 90%;
            object-fit: contain;
            border-radius: 10px;
        `;
        
        lightbox.appendChild(lightboxImg);
        document.body.appendChild(lightbox);
        
        // Close lightbox on click
        lightbox.addEventListener('click', () => {
            document.body.removeChild(lightbox);
        });
        
        // Close lightbox on escape key
        const handleEscape = (e) => {
            if (e.key === 'Escape') {
                document.body.removeChild(lightbox);
                document.removeEventListener('keydown', handleEscape);
            }
        };
        document.addEventListener('keydown', handleEscape);
    });
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    // Set initial guest total
    if (typeof updateGuestTotal === 'function') {
        updateGuestTotal();
    }
});
