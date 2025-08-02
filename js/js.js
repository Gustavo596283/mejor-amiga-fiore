// Variables globales mejoradas
let currentSection = 1;
const totalSections = 7;
let friendName = '';
let particlesInterval;
let starsInterval;

// Función para crear partículas mágicas
function createMagicalParticles() {
    const particlesContainer = document.getElementById('particlesBackground');
    
    particlesInterval = setInterval(() => {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Tamaño aleatorio
        const size = Math.random() * 4 + 2;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        
        // Posición aleatoria
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDuration = (Math.random() * 6 + 8) + 's';
        particle.style.animationDelay = Math.random() * 3 + 's';
        
        particlesContainer.appendChild(particle);
        
        // Remover después de la animación
        setTimeout(() => {
            if (particle.parentNode) {
                particle.remove();
            }
        }, 15000);
    }, 200);
}

// Función para crear estrellas parpadeantes
function createTwinklingStars() {
    const starsContainer = document.getElementById('starsBackground');
    
    // Crear estrellas fijas
    for (let i = 0; i < 50; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.innerHTML = '✨';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.fontSize = (Math.random() * 10 + 8) + 'px';
        star.style.animationDelay = Math.random() * 3 + 's';
        star.style.animationDuration = (Math.random() * 2 + 2) + 's';
        
        starsContainer.appendChild(star);
    }
}

// Función para mostrar el contenido principal con efectos
function showContent() {
    friendName = document.getElementById('friendNameInput').value.trim();
    
    if (friendName === '') {
        // Efecto de error suave
        const input = document.getElementById('friendNameInput');
        input.style.animation = 'shake 0.5s ease-in-out';
        setTimeout(() => {
            input.style.animation = '';
        }, 500);
        
        showCustomAlert('Por favor, escribe tu nombre, mi querida amiga ✨FIORELA✨');
        return;
    }

    // Personalizar mensajes
    personalizeMessages();
    
    // Transición suave
    const welcomeScreen = document.getElementById('welcome-screen');
    const mainContent = document.getElementById('main-content');
    
    welcomeScreen.style.opacity = '0';
    welcomeScreen.style.transform = 'scale(0.9)';
    
    setTimeout(() => {
        welcomeScreen.style.display = 'none';
        mainContent.style.display = 'block';
        mainContent.style.opacity = '0';
        
        setTimeout(() => {
            mainContent.style.opacity = '1';
            updateNavigation();
            createSpecialEntryEffect();
        }, 100);
    }, 500);
}

// Función mejorada para personalizar mensajes
function personalizeMessages() {
    // Actualizar título principal
    const mainTitle = document.querySelector('.section-title-premium');
    if (mainTitle) {
        mainTitle.textContent = `Mi Querida mejor amiga ${friendName}`;
    }
    
    // Actualizar mensaje final
    const finalTitle = document.querySelector('.final-title');
    if (finalTitle) {
        finalTitle.textContent = `Por Favor, No Te Vayas manita ${friendName}`;
    }
    
    // Personalizar carta
    const letterHeader = document.querySelector('.letter-header');
    if (letterHeader) {
        letterHeader.textContent = `Para ti, ${friendName} 💕`;
    }
}

// Efectos especiales de entrada
function createSpecialEntryEffect() {
    const container = document.querySelector('.container');
    
    // Efecto de partículas especiales
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            createSpecialParticle();
        }, i * 100);
    }
}

function createSpecialParticle() {
    const particle = document.createElement('div');
    particle.style.position = 'absolute';
    particle.style.fontSize = '20px';
    particle.style.color = '#ffd93d';
    particle.style.pointerEvents = 'none';
    particle.style.zIndex = '1000';
    particle.innerHTML = ['✨', '💫', '⭐', '🌟'][Math.floor(Math.random() * 4)];
    
    const container = document.querySelector('.container');
    particle.style.left = Math.random() * container.offsetWidth + 'px';
    particle.style.top = Math.random() * container.offsetHeight + 'px';
    
    container.appendChild(particle);
    
    // Animación de aparición
    let opacity = 0;
    let scale = 0;
    const animate = () => {
        opacity += 0.05;
        scale += 0.05;
        particle.style.opacity = opacity;
        particle.style.transform = `scale(${scale}) rotate(${scale * 360}deg)`;
        
        if (opacity < 1) {
            requestAnimationFrame(animate);
        } else {
            // Desvanecimiento
            setTimeout(() => {
                let fadeOpacity = 1;
                const fadeOut = () => {
                    fadeOpacity -= 0.02;
                    particle.style.opacity = fadeOpacity;
                    if (fadeOpacity > 0) {
                        requestAnimationFrame(fadeOut);
                    } else {
                        particle.remove();
                    }
                };
                fadeOut();
            }, 2000);
        }
    };
    animate();
}

// Navegación mejorada con efectos
function nextSection() {
    if (currentSection < totalSections) {
        const currentElement = document.getElementById(`section${currentSection}`);
        const nextElement = document.getElementById(`section${currentSection + 1}`);
        
        // Efecto de salida
        currentElement.style.transform = 'translateX(-100%)';
        currentElement.style.opacity = '0';
        
        setTimeout(() => {
            currentElement.style.display = 'none';
            currentElement.style.transform = '';
            currentElement.style.opacity = '';
            
            // Efecto de entrada
            nextElement.style.display = 'block';
            nextElement.style.transform = 'translateX(100%)';
            nextElement.style.opacity = '0';
            
            setTimeout(() => {
                nextElement.style.transform = '';
                nextElement.style.opacity = '1';
            }, 50);
            
            currentSection++;
            updateNavigation();
            
            // Efectos especiales para secciones específicas
            if (currentSection === 3) {
                animateQualityStars();
            } else if (currentSection === 5) {
                animatePromises();
            } else if (currentSection === 7) {
                createFinalFireworks();
            }
        }, 300);
    }
}

function previousSection() {
    if (currentSection > 1) {
        const currentElement = document.getElementById(`section${currentSection}`);
        const prevElement = document.getElementById(`section${currentSection - 1}`);
        
        // Efecto de salida
        currentElement.style.transform = 'translateX(100%)';
        currentElement.style.opacity = '0';
        
        setTimeout(() => {
            currentElement.style.display = 'none';
            currentElement.style.transform = '';
            currentElement.style.opacity = '';
            
            // Efecto de entrada
            prevElement.style.display = 'block';
            prevElement.style.transform = 'translateX(-100%)';
            prevElement.style.opacity = '0';
            
            setTimeout(() => {
                prevElement.style.transform = '';
                prevElement.style.opacity = '1';
            }, 50);
            
            currentSection--;
            updateNavigation();
        }, 300);
    }
}

// Actualización de navegación mejorada
function updateNavigation() {
    const sectionNumber = document.getElementById('sectionNumber');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dots = document.querySelectorAll('.dot');
    
    if (sectionNumber) {
        sectionNumber.textContent = currentSection;
    }
    
    // Actualizar botones
    if (prevBtn) {
        prevBtn.disabled = currentSection === 1;
    }
    
    if (nextBtn) {
        nextBtn.disabled = currentSection === totalSections;
        if (currentSection === totalSections) {
            nextBtn.style.opacity = '0.3';
        } else {
            nextBtn.style.opacity = '1';
        }
    }
    
    // Actualizar puntos indicadores
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index + 1 === currentSection);
    });
}

// Animaciones especiales para secciones específicas
function animateQualityStars() {
    const stars = document.querySelectorAll('.quality-star');
    stars.forEach((star, index) => {
        setTimeout(() => {
            star.style.transform = 'scale(1.1)';
            star.style.boxShadow = '0 10px 25px rgba(255, 217, 61, 0.4)';
            
            setTimeout(() => {
                star.style.transform = '';
                star.style.boxShadow = '';
            }, 500);
        }, index * 200);
    });
}

function animatePromises() {
    const promises = document.querySelectorAll('.promise-item');
    promises.forEach((promise, index) => {
        setTimeout(() => {
            promise.style.transform = 'scale(1.05)';
            promise.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
            
            setTimeout(() => {
                promise.style.transform = '';
                promise.style.backgroundColor = '';
            }, 800);
        }, index * 300);
    });
}

function createFinalFireworks() {
    const container = document.querySelector('.final-card');
    
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const firework = document.createElement('div');
            firework.style.position = 'absolute';
            firework.style.fontSize = '25px';
            firework.style.pointerEvents = 'none';
            firework.innerHTML = ['🎆', '🎇', '✨', '💫', '⭐'][Math.floor(Math.random() * 5)];
            
            firework.style.left = Math.random() * 100 + '%';
            firework.style.top = Math.random() * 100 + '%';
            
            container.appendChild(firework);
            
            // Animación de fuegos artificiales
            let scale = 0;
            let opacity = 1;
            const animate = () => {
                scale += 0.1;
                opacity -= 0.02;
                firework.style.transform = `scale(${scale}) rotate(${scale * 180}deg)`;
                firework.style.opacity = opacity;
                
                if (opacity > 0) {
                    requestAnimationFrame(animate);
                } else {
                    firework.remove();
                }
            };
            animate();
        }, i * 100);
    }
}

// Función de sorpresa mejorada
function showSurprise() {
    const surpriseMessages = [
        `🌟 ${friendName}, eres mi estrella más brillante! 🌟`,
        `💎 Tu amistad es el tesoro más valioso que tengo 💎`,
        `🌈 Juntas podemos superar cualquier tormenta 🌈`,
        `✨ Eres la magia que ilumina mi vida ✨`,
        `💝 Mi corazón late más fuerte cuando estás cerca 💝`
    ];
    
    let currentMessage = 0;
    
    const showMessage = () => {
        if (currentMessage < surpriseMessages.length) {
            showCustomAlert(surpriseMessages[currentMessage], () => {
                currentMessage++;
                if (currentMessage < surpriseMessages.length) {
                    setTimeout(showMessage, 1000);
                } else {
                    // Efecto final espectacular
                    createSurpriseFireworks();
                    showCustomAlert(`💫 ${friendName}, tienes una sorpresa especial esperándote mañana... 💫\n\nSolo dame la oportunidad de demostrarte lo mucho que significas para mí. 🤗💕`);
                }
            });
        }
    };
    
    showMessage();
}

// Alerta personalizada bonita
function showCustomAlert(message, callback) {
    // Crear overlay
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.7);
        z-index: 10000;
        display: flex;
        justify-content: center;
        align-items: center;
        backdrop-filter: blur(10px);
    `;
    
    // Crear modal
    const modal = document.createElement('div');
    modal.style.cssText = `
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        padding: 30px;
        border-radius: 20px;
        text-align: center;
        color: white;
        max-width: 350px;
        margin: 20px;
        box-shadow: 0 25px 50px rgba(0, 0, 0, 0.5);
        transform: scale(0.7);
        opacity: 0;
        transition: all 0.3s ease;
        border: 2px solid rgba(255, 255, 255, 0.3);
    `;
    
    const messageText = document.createElement('p');
    messageText.style.cssText = `
        font-size: 16px;
        line-height: 1.6;
        margin-bottom: 20px;
        white-space: pre-line;
    `;
    messageText.textContent = message;
    
    const closeBtn = document.createElement('button');
    closeBtn.style.cssText = `
        background: linear-gradient(45deg, #ff6b9d, #ffd93d);
        border: none;
        padding: 12px 25px;
        border-radius: 20px;
        color: white;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
    `;
    closeBtn.textContent = '✨ Continuar ✨';
    
    closeBtn.addEventListener('click', () => {
        modal.style.transform = 'scale(0.7)';
        modal.style.opacity = '0';
        setTimeout(() => {
            overlay.remove();
            if (callback) callback();
        }, 300);
    });
    
    modal.appendChild(messageText);
    modal.appendChild(closeBtn);
    overlay.appendChild(modal);
    document.body.appendChild(overlay);
    
    // Animación de entrada
    setTimeout(() => {
        modal.style.transform = 'scale(1)';
        modal.style.opacity = '1';
    }, 100);
}

// Función para crear fuegos artificiales de sorpresa
function createSurpriseFireworks() {
    const container = document.body;
    
    for (let i = 0; i < 40; i++) {
        setTimeout(() => {
            const firework = document.createElement('div');
            firework.style.cssText = `
                position: fixed;
                font-size: 30px;
                pointer-events: none;
                z-index: 9999;
                color: ${['#ff6b9d', '#ffd93d', '#6bcf7f', '#4facfe'][Math.floor(Math.random() * 4)]};
            `;
            firework.innerHTML = ['🎆', '🎇', '✨', '💫', '⭐', '🌟'][Math.floor(Math.random() * 6)];
            
            firework.style.left = Math.random() * window.innerWidth + 'px';
            firework.style.top = Math.random() * window.innerHeight + 'px';
            
            container.appendChild(firework);
            
            // Animación explosiva
            let scale = 0;
            let opacity = 1;
            let rotation = 0;
            const animate = () => {
                scale += 0.05;
                opacity -= 0.015;
                rotation += 10;
                firework.style.transform = `scale(${scale}) rotate(${rotation}deg)`;
                firework.style.opacity = opacity;
                
                if (opacity > 0) {
                    requestAnimationFrame(animate);
                } else {
                    firework.remove();
                }
            };
            animate();
        }, i * 50);
    }
}

// Función para reiniciar con efectos
function resetApp() {
    const mainContent = document.getElementById('main-content');
    const welcomeScreen = document.getElementById('welcome-screen');
    
    // Efecto de salida
    mainContent.style.opacity = '0';
    mainContent.style.transform = 'scale(0.9)';
    
    setTimeout(() => {
        mainContent.style.display = 'none';
        
        // Limpiar input
        const nameInput = document.getElementById('friendNameInput');
        if (nameInput) {
            nameInput.value = '';
            nameInput.style.animation = '';
        }
        
        // Reiniciar variables
        currentSection = 1;
        friendName = '';
        
        // Ocultar todas las secciones excepto la primera
        for (let i = 2; i <= totalSections; i++) {
            const sectionElement = document.getElementById(`section${i}`);
            if (sectionElement) {
                sectionElement.style.display = 'none';
            }
        }
        
        // Mostrar primera sección
        const firstSection = document.getElementById('section1');
        if (firstSection) {
            firstSection.style.display = 'block';
        }
        
        // Mostrar pantalla de bienvenida con efecto
        welcomeScreen.style.display = 'block';
        welcomeScreen.style.opacity = '0';
        welcomeScreen.style.transform = 'scale(0.9)';
        
        setTimeout(() => {
            welcomeScreen.style.opacity = '1';
            welcomeScreen.style.transform = 'scale(1)';
            mainContent.style.opacity = '';
            mainContent.style.transform = '';
        }, 100);
        
    }, 500);
}

// Función para manejar navegación con teclado mejorada
function handleKeyboardNavigation(event) {
    const mainContent = document.getElementById('main-content');
    const welcomeScreen = document.getElementById('welcome-screen');
    
    if (mainContent && mainContent.style.display === 'block') {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
            event.preventDefault();
            previousSection();
        } else if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
            event.preventDefault();
            nextSection();
        } else if (event.key === 'Escape') {
            event.preventDefault();
            resetApp();
        }
    } else if (welcomeScreen && welcomeScreen.style.display !== 'none') {
        if (event.key === 'Enter') {
            event.preventDefault();
            showContent();
        }
    }
}

// Función para mostrar imágenes si existen
function handleImageLoading() {
    const photos = document.querySelectorAll('.gallery-photo');
    photos.forEach(photo => {
        photo.onerror = function() {
            this.style.display = 'none';
            const placeholder = this.nextElementSibling;
            if (placeholder && placeholder.classList.contains('photo-placeholder')) {
                placeholder.style.display = 'flex';
            }
        };
        
        photo.onload = function() {
            this.style.display = 'block';
            const placeholder = this.nextElementSibling;
            if (placeholder && placeholder.classList.contains('photo-placeholder')) {
                placeholder.style.display = 'none';
            }
        };
    });
}

// Función de inicialización mejorada
function initializeApp() {
    try {
        // Crear efectos de fondo
        createMagicalParticles();
        createTwinklingStars();
        
        // Configurar eventos
        document.addEventListener('keydown', handleKeyboardNavigation);
        
        // Configurar navegación inicial
        updateNavigation();
        
        // Manejar carga de imágenes
        handleImageLoading();
        
        // Configurar sección inicial
        const firstSection = document.getElementById('section1');
        if (firstSection) {
            firstSection.style.display = 'block';
        }
        
        // Crear efecto de entrada inicial
        setTimeout(() => {
            createSpecialEntryEffect();
        }, 1000);
        
        console.log('✨ Aplicación mágica para mi mejor amiga inicializada correctamente ✨');
        
    } catch (error) {
        console.error('Error al inicializar:', error);
        showCustomAlert('Ha ocurrido un error. Por favor, recarga la página.');
    }
}

// Función para detectar dispositivos móviles mejorada
function isMobileDevice() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || 
           window.innerWidth <= 768;
}

// Optimizaciones para móviles
function optimizeForMobile() {
    if (isMobileDevice()) {
        // Reducir partículas en móviles
        clearInterval(particlesInterval);
        particlesInterval = setInterval(() => {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            const size = Math.random() * 3 + 1;
            particle.style.width = size + 'px';
            particle.style.height = size + 'px';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDuration = (Math.random() * 8 + 10) + 's';
            
            document.getElementById('particlesBackground').appendChild(particle);
            
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.remove();
                }
            }, 18000);
        }, 800);
        
        // Reducir estrellas
        const stars = document.querySelectorAll('.star');
        stars.forEach((star, index) => {
            if (index % 2 === 0) {
                star.remove();
            }
        });
    }
}

// Función para manejar errores globales
function handleGlobalError(error) {
    console.error('Error global:', error);
    showCustomAlert('Algo no salió como esperaba, pero nuestro mensaje de amistad sigue intacto 💕');
}

// Funciones de utilidad mejoradas
function createPulseEffect(element) {
    element.style.animation = 'magical-pulse 1s ease-in-out';
    setTimeout(() => {
        element.style.animation = '';
    }, 1000);
}

function addShakeEffect(element) {
    element.style.animation = 'shake 0.5s ease-in-out';
    setTimeout(() => {
        element.style.animation = '';
    }, 500);
}

// Animación de shake para errores
const shakeKeyframes = `
@keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-5px); }
    75% { transform: translateX(5px); }
}`;

// Agregar keyframes al documento
const styleSheet = document.createElement('style');
styleSheet.textContent = shakeKeyframes;
document.head.appendChild(styleSheet);

// Event listeners principales
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    optimizeForMobile();
});

window.addEventListener('error', function(event) {
    handleGlobalError(event.error);
});

window.addEventListener('resize', function() {
    if (isMobileDevice()) {
        optimizeForMobile();
    }
});

// Funciones de depuración (solo en desarrollo)
if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    window.debugFriendshipApp = {
        goToSection: (num) => {
            if (num >= 1 && num <= totalSections) {
                // Ocultar sección actual
                document.getElementById(`section${currentSection}`).style.display = 'none';
                
                // Mostrar sección solicitada
                currentSection = num;
                document.getElementById(`section${currentSection}`).style.display = 'block';
                updateNavigation();
            }
        },
        showAllSections: () => {
            for (let i = 1; i <= totalSections; i++) {
                document.getElementById(`section${i}`).style.display = 'block';
            }
        },
        createTestFireworks: () => {
            createSurpriseFireworks();
        }
    };
    
    console.log('🔧 Funciones de depuración disponibles en window.debugFriendshipApp');
}