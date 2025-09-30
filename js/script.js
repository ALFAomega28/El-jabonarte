/* ===========================================
   JAVASCRIPT PARA EL JABONARTE
   Funcionalidades interactivas de la página web
   =========================================== */

// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    console.log('Página de El Jabonarte cargada correctamente');
    
    // Inicializar todas las funcionalidades
    initSmoothScrolling();
    initContactForm();
    initProductButtons();
    initNavbarScroll();
    initAnimations();
});

/* ===========================================
   NAVEGACIÓN SUAVE ENTRE SECCIONES
   =========================================== */
function initSmoothScrolling() {
    // Obtener todos los enlaces de navegación
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Agregar evento de clic a cada enlace
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Prevenir el comportamiento por defecto del enlace
            e.preventDefault();
            
            // Obtener el ID de la sección a la que queremos ir
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            // Si la sección existe, hacer scroll suave hacia ella
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Cerrar el menú móvil si está abierto (para futuras mejoras)
                console.log(`Navegando a la sección: ${targetId}`);
            }
        });
    });
}

/* ===========================================
   FUNCIONALIDAD DEL FORMULARIO DE CONTACTO CON FORMSPREE
   =========================================== */
function initContactForm() {
    // Obtener el formulario de contacto
    const contactForm = document.getElementById('contactForm');
    
    // Verificar que el formulario existe
    if (!contactForm) {
        console.log('Formulario de contacto no encontrado');
        return;
    }
    
    // Verificar si hay un parámetro de éxito en la URL
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('success') === 'true') {
        showSuccessMessage();
        // Limpiar la URL
        window.history.replaceState({}, document.title, window.location.pathname);
    }
    
    // Agregar evento de envío al formulario
    contactForm.addEventListener('submit', function(e) {
        // Obtener los datos del formulario
        const formData = new FormData(contactForm);
        const nombre = formData.get('nombre');
        const email = formData.get('email');
        const mensaje = formData.get('mensaje');
        const asunto = formData.get('asunto');
        
        // Validar que todos los campos requeridos estén completos
        if (!nombre || !email || !mensaje || !asunto) {
            showErrorMessage('Por favor, completa todos los campos requeridos del formulario.');
            return;
        }
        
        // Validar formato de email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showErrorMessage('Por favor, ingresa un correo electrónico válido.');
            return;
        }
        
        // Mostrar indicador de carga
        showLoadingMessage();
        
        // El formulario se enviará automáticamente a Formspree
        // No necesitamos prevenir el comportamiento por defecto
        console.log('Enviando formulario a Formspree...');
        console.log('Datos del formulario:');
        console.log('- Nombre:', nombre);
        console.log('- Email:', email);
        console.log('- Asunto:', asunto);
        console.log('- Mensaje:', mensaje);
    });
}

/* ===========================================
   MOSTRAR MENSAJE DE ÉXITO
   =========================================== */
function showSuccessMessage() {
    // Crear elemento de mensaje de éxito
    const successMessage = document.createElement('div');
    successMessage.innerHTML = `
        <div style="
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #3E6D5A, #2d5a4a);
            color: white;
            padding: 1rem 2rem;
            border-radius: 10px;
            box-shadow: 0 5px 20px rgba(0, 0, 0, 0.3);
            z-index: 10000;
            font-family: 'Poppins', sans-serif;
            font-weight: 500;
            animation: slideInRight 0.5s ease-out;
        ">
            ✅ ¡Mensaje enviado correctamente! Te contactaremos pronto.
        </div>
    `;
    
    // Agregar estilos de animación
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Agregar el mensaje al body
    document.body.appendChild(successMessage);
    
    // Remover el mensaje después de 4 segundos
    setTimeout(() => {
        if (successMessage.parentNode) {
            successMessage.parentNode.removeChild(successMessage);
        }
    }, 4000);
}

/* ===========================================
   MOSTRAR MENSAJE DE ERROR
   =========================================== */
function showErrorMessage(message) {
    // Crear elemento de mensaje de error
    const errorMessage = document.createElement('div');
    errorMessage.innerHTML = `
        <div style="
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #e74c3c, #c0392b);
            color: white;
            padding: 1rem 2rem;
            border-radius: 10px;
            box-shadow: 0 5px 20px rgba(0, 0, 0, 0.3);
            z-index: 10000;
            font-family: 'Poppins', sans-serif;
            font-weight: 500;
            animation: slideInRight 0.5s ease-out;
        ">
            ❌ ${message}
        </div>
    `;
    
    // Agregar el mensaje al body
    document.body.appendChild(errorMessage);
    
    // Remover el mensaje después de 5 segundos
    setTimeout(() => {
        if (errorMessage.parentNode) {
            errorMessage.parentNode.removeChild(errorMessage);
        }
    }, 5000);
}

/* ===========================================
   MOSTRAR MENSAJE DE CARGA
   =========================================== */
function showLoadingMessage() {
    // Crear elemento de mensaje de carga
    const loadingMessage = document.createElement('div');
    loadingMessage.innerHTML = `
        <div style="
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #3498db, #2980b9);
            color: white;
            padding: 1rem 2rem;
            border-radius: 10px;
            box-shadow: 0 5px 20px rgba(0, 0, 0, 0.3);
            z-index: 10000;
            font-family: 'Poppins', sans-serif;
            font-weight: 500;
            animation: slideInRight 0.5s ease-out;
        ">
            ⏳ Enviando mensaje...
        </div>
    `;
    
    // Agregar el mensaje al body
    document.body.appendChild(loadingMessage);
    
    // Remover el mensaje después de 3 segundos
    setTimeout(() => {
        if (loadingMessage.parentNode) {
            loadingMessage.parentNode.removeChild(loadingMessage);
        }
    }, 3000);
}

/* ===========================================
   FUNCIONALIDAD DE BOTONES DE PRODUCTOS
   =========================================== */
function initProductButtons() {
    // Obtener todos los botones de productos
    const productButtons = document.querySelectorAll('.product-btn');
    
    // Agregar evento de clic a cada botón
    productButtons.forEach((button, index) => {
        button.addEventListener('click', function() {
            // Obtener el título del producto
            const productCard = this.closest('.product-card');
            const productTitle = productCard.querySelector('.product-title').textContent;
            
            console.log(`Botón "Ver más" clickeado para: ${productTitle}`);
            
            // Mostrar información del producto (simulado)
            showProductInfo(productTitle, index + 1);
        });
    });
}

/* ===========================================
   MOSTRAR INFORMACIÓN DEL PRODUCTO
   =========================================== */
function showProductInfo(productTitle, productNumber) {
    // Crear modal de información del producto
    const modal = document.createElement('div');
    modal.innerHTML = `
        <div style="
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 10000;
        ">
            <div style="
                background: white;
                padding: 2rem;
                border-radius: 15px;
                max-width: 500px;
                width: 90%;
                text-align: center;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
                font-family: 'Poppins', sans-serif;
            ">
                <h3 style="color: #3E6D5A; margin-bottom: 1rem;">${productTitle}</h3>
                <p style="color: #666; margin-bottom: 1.5rem;">
                    Este es un producto artesanal elaborado con ingredientes 100% naturales. 
                    Para más información sobre disponibilidad y precios, contáctanos a través 
                    del formulario de contacto.
                </p>
                <button onclick="this.closest('div').parentNode.remove()" style="
                    background: linear-gradient(135deg, #3E6D5A, #2d5a4a);
                    color: white;
                    border: none;
                    padding: 0.8rem 2rem;
                    border-radius: 25px;
                    cursor: pointer;
                    font-weight: 500;
                ">
                    Cerrar
                </button>
            </div>
        </div>
    `;
    
    // Agregar el modal al body
    document.body.appendChild(modal);
    
    // Cerrar modal al hacer clic fuera de él
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

/* ===========================================
   EFECTOS DE SCROLL EN LA NAVEGACIÓN
   =========================================== */
function initNavbarScroll() {
    const header = document.querySelector('.header');
    
    // Agregar evento de scroll
    window.addEventListener('scroll', function() {
        // Si el scroll es mayor a 100px, agregar clase de scroll
        if (window.scrollY > 100) {
            header.style.background = 'linear-gradient(135deg, rgba(62, 109, 90, 0.95), rgba(45, 90, 74, 0.95))';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.background = 'linear-gradient(135deg, #3E6D5A, #2d5a4a)';
            header.style.backdropFilter = 'none';
        }
    });
}

/* ===========================================
   ANIMACIONES AL HACER SCROLL
   =========================================== */
function initAnimations() {
    // Crear observador de intersección para animaciones
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    // Observar elementos que deben animarse
    const animatedElements = document.querySelectorAll('.strength-item, .product-card, .contact-form, .social-links');
    
    animatedElements.forEach(element => {
        // Configurar estado inicial
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        
        // Agregar al observador
        observer.observe(element);
    });
}

/* ===========================================
   FUNCIONES UTILITARIAS
   =========================================== */

// Función para validar email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Función para mostrar notificaciones
function showNotification(message, type = 'info') {
    console.log(`[${type.toUpperCase()}] ${message}`);
}

// Función para formatear texto
function formatText(text) {
    return text.trim().toLowerCase().replace(/\s+/g, ' ');
}

/* ===========================================
   MANEJO DE ERRORES
   =========================================== */
window.addEventListener('error', function(e) {
    console.error('Error en la página:', e.error);
    showNotification('Ha ocurrido un error. Por favor, recarga la página.', 'error');
});

/* ===========================================
   INICIALIZACIÓN ADICIONAL
   =========================================== */

// Mostrar mensaje de bienvenida en la consola
console.log(`
🌿 ¡Bienvenido a El Jabonarte! 🌿
Página web cargada correctamente.
Desarrollada con HTML, CSS y JavaScript puro.
Chatbot integrado para atención al cliente.
`);

/* ===========================================
   INTEGRACIÓN CON CHATBOT
   =========================================== */

// Función para inicializar el chatbot
function initChatbot() {
    // Esperar a que el chatbot esté disponible
    const checkChatbot = setInterval(() => {
        if (window.chatbase && window.chatbase("getState") === "initialized") {
            console.log('Chatbot de El Jabonarte inicializado correctamente');
            
            // Configurar mensaje de bienvenida personalizado
            if (window.chatbase) {
                window.chatbase("setConfig", {
                    welcomeMessage: "¡Hola! Soy el asistente virtual de El Jabonarte. ¿En qué puedo ayudarte hoy? 🌿",
                    brandName: "El Jabonarte",
                    brandColor: "#3E6D5A"
                });
            }
            
            clearInterval(checkChatbot);
        }
    }, 1000);
    
    // Timeout después de 10 segundos
    setTimeout(() => {
        clearInterval(checkChatbot);
    }, 10000);
}

// Inicializar chatbot cuando la página esté lista
document.addEventListener('DOMContentLoaded', function() {
    // Pequeño delay para asegurar que el script del chatbot se haya cargado
    setTimeout(initChatbot, 2000);
});

// Agregar información de depuración
if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    console.log('Modo desarrollo activado');
    console.log('Para probar el formulario, completa todos los campos y envía el mensaje');
}
