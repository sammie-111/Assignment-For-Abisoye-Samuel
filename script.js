/**
 * Fuel Buy — Shared External JavaScript
 * Author: Abisoye Samuel Roland (Matric No: 202660094436CB)
 * Documentation: Variables, DOM Manipulation, Event Listeners, Typewriter Effect, 
 *                Universal 20px Inverse-Color Spotlight Tracker, 3D Tilt, Active Page Highlight,
 *                Live Order Calculator, and Contact Form Validation.
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. UNIVERSAL 20px CIRCULAR INVERSE SPOTLIGHT TRACKER (BUTTONS, CARDS & SOCIAL ICONS)
       ========================================================================== */
    const spotlightElements = document.querySelectorAll('.spotlight-btn, .spotlight-card, .social-icon-link');
    spotlightElements.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            el.style.setProperty('--mouse-x', `${x}px`);
            el.style.setProperty('--mouse-y', `${y}px`);
        });
    });


    /* ==========================================================================
       2. LIGHT / DARK MODE TOGGLE
       ========================================================================== */
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    if (themeToggleBtn) {
        const themeText = themeToggleBtn.querySelector('.theme-text');
        const moonSvg = themeToggleBtn.querySelector('.moon-svg');
        const sunSvg = themeToggleBtn.querySelector('.sun-svg');
        const htmlElement = document.documentElement;

        const savedTheme = localStorage.getItem('fuel_buy_theme') || 'light';
        htmlElement.setAttribute('data-theme', savedTheme);
        updateThemeUI(savedTheme);

        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = htmlElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            
            htmlElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('fuel_buy_theme', newTheme);
            updateThemeUI(newTheme);
        });

        function updateThemeUI(theme) {
            if (theme === 'dark') {
                if (themeText) themeText.textContent = 'Light Mode';
                if (moonSvg) moonSvg.classList.add('hidden');
                if (sunSvg) sunSvg.classList.remove('hidden');
            } else {
                if (themeText) themeText.textContent = 'Dark Mode';
                if (sunSvg) sunSvg.classList.add('hidden');
                if (moonSvg) moonSvg.classList.remove('hidden');
            }
        }
    }


    /* ==========================================================================
       3. MOBILE HAMBURGER MENU TOGGLE & ACTIVE PAGE HIGHLIGHT
       ========================================================================== */
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navLinksContainer = document.getElementById('navLinks');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburgerBtn && navLinksContainer) {
        hamburgerBtn.addEventListener('click', () => {
            navLinksContainer.classList.toggle('open');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navLinksContainer.classList.remove('open');
            });
        });
    }

    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('data-page');
        if (linkPage === currentPath || (currentPath === '' && linkPage === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });


    /* ==========================================================================
       4. TYPEWRITER ANIMATION (Home Page)
       ========================================================================== */
    const typewriterEl = document.getElementById('typewriter');
    if (typewriterEl) {
        const phrases = ['Fuel Buy', 'PMS • AGO • LPG', 'Akure Fuel Delivery'];
        let phraseIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typeSpeed = 120;

        function typeWriterEffect() {
            const currentPhrase = phrases[phraseIndex];

            if (isDeleting) {
                typewriterEl.textContent = currentPhrase.substring(0, charIndex - 1);
                charIndex--;
                typeSpeed = 60;
            } else {
                typewriterEl.textContent = currentPhrase.substring(0, charIndex + 1);
                charIndex++;
                typeSpeed = 120;
            }

            if (!isDeleting && charIndex === currentPhrase.length) {
                isDeleting = true;
                typeSpeed = 2000;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                typeSpeed = 500;
            }

            setTimeout(typeWriterEffect, typeSpeed);
        }

        setTimeout(typeWriterEffect, 600);
    }


    /* ==========================================================================
       5. NAKED 3D HOLOGRAPHIC NOZZLE CONTAINER (Home Page Centerpiece)
       ========================================================================== */
    const hologramContainer = document.getElementById('hologramContainer');
    const hologramCore = document.getElementById('hologramCore');
    const hologramPanel = document.getElementById('hologramPanel');

    if (hologramContainer && hologramCore && hologramPanel) {
        hologramContainer.addEventListener('mousemove', (e) => {
            const rect = hologramContainer.getBoundingClientRect();
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = -((e.clientY - rect.top - centerY) / centerY) * 10;
            const rotateY = ((e.clientX - rect.left - centerX) / centerX) * 10;
            
            hologramCore.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-12px)`;
        });

        hologramContainer.addEventListener('mouseleave', () => {
            hologramCore.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
        });

        hologramCore.addEventListener('click', (e) => {
            e.stopPropagation();
            hologramPanel.classList.toggle('hidden');
        });

        document.addEventListener('click', (e) => {
            if (!hologramContainer.contains(e.target)) {
                hologramPanel.classList.add('hidden');
            }
        });
    }


    /* ==========================================================================
       6. LIVE FUEL ORDER CALCULATOR & PRODUCT SELECTION (Products Page)
       ========================================================================== */
    const selectProductBtns = document.querySelectorAll('.select-product-btn');
    const calcProductSelect = document.getElementById('calcProductSelect');
    const calcQuantityInput = document.getElementById('calcQuantityInput');
    const quantityLabel = document.getElementById('quantityLabel');
    const calcAddressInput = document.getElementById('calcAddressInput');
    const calcPhoneInput = document.getElementById('calcPhoneInput');
    const generateTicketBtn = document.getElementById('generateTicketBtn');
    
    const sumProductName = document.getElementById('sumProductName');
    const sumUnitPrice = document.getElementById('sumUnitPrice');
    const sumQuantity = document.getElementById('sumQuantity');
    const sumSubtotal = document.getElementById('sumSubtotal');
    const sumDeliveryFee = document.getElementById('sumDeliveryFee');
    const sumGrandTotal = document.getElementById('sumGrandTotal');
    
    const orderTicketContainer = document.getElementById('orderTicketContainer');
    const ticketBodyContent = document.getElementById('ticketBodyContent');

    const productsData = {
        pms: { name: 'Petrol (PMS)', price: 1360, unit: 'Liters' },
        ago: { name: 'Diesel (AGO)', price: 1820, unit: 'Liters' },
        lpg: { name: 'Cooking Gas (LPG)', price: 1480, unit: 'kg' }
    };

    if (calcProductSelect && calcQuantityInput) {
        selectProductBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const targetProduct = e.target.getAttribute('data-target');
                calcProductSelect.value = targetProduct;
                updateCalculator();
                document.querySelector('.calculator-wrapper').scrollIntoView({ behavior: 'smooth' });
            });
        });

        calcProductSelect.addEventListener('change', updateCalculator);
        calcQuantityInput.addEventListener('input', updateCalculator);

        function updateCalculator() {
            const selectedKey = calcProductSelect.value;
            const product = productsData[selectedKey];
            let quantity = parseInt(calcQuantityInput.value) || 0;

            if (quantity < 5) quantity = 5;
            if (quantity > 5000) quantity = 5000;

            if (quantityLabel) {
                quantityLabel.textContent = `Quantity (${product.unit}) [Min: 5, Max: 5,000]:`;
            }

            const unitPrice = product.price;
            const subtotal = unitPrice * quantity;
            const deliveryFee = 1500;
            const grandTotal = subtotal + deliveryFee;

            if (sumProductName) sumProductName.textContent = product.name;
            if (sumUnitPrice) sumUnitPrice.textContent = `₦${unitPrice.toLocaleString()}`;
            if (sumQuantity) sumQuantity.textContent = `${quantity.toLocaleString()} ${product.unit}`;
            if (sumSubtotal) sumSubtotal.textContent = `₦${subtotal.toLocaleString()}`;
            if (sumDeliveryFee) sumDeliveryFee.textContent = `₦${deliveryFee.toLocaleString()}`;
            if (sumGrandTotal) sumGrandTotal.textContent = `₦${grandTotal.toLocaleString()}`;
        }

        updateCalculator();

        if (generateTicketBtn) {
            generateTicketBtn.addEventListener('click', () => {
                const selectedKey = calcProductSelect.value;
                const product = productsData[selectedKey];
                const quantity = parseInt(calcQuantityInput.value) || 5;
                const address = calcAddressInput ? calcAddressInput.value.trim() : '';
                const phone = calcPhoneInput ? calcPhoneInput.value.trim() : '';

                if (!address || !phone) {
                    alert('Please provide your Akure Delivery Address and Phone Number to generate the dispatch ticket.');
                    if (calcAddressInput && !address) calcAddressInput.focus();
                    else if (calcPhoneInput) calcPhoneInput.focus();
                    return;
                }

                const unitPrice = product.price;
                const subtotal = unitPrice * quantity;
                const deliveryFee = 1500;
                const grandTotal = subtotal + deliveryFee;
                const orderId = 'FB-' + Math.floor(100000 + Math.random() * 900000);

                if (ticketBodyContent) {
                    ticketBodyContent.innerHTML = `
                        <p><strong>Order ID:</strong> ${orderId}</p>
                        <p><strong>Product:</strong> ${product.name} (${quantity.toLocaleString()} ${product.unit})</p>
                        <p><strong>Delivery Address:</strong> ${address}, Akure</p>
                        <p><strong>Phone Number:</strong> ${phone}</p>
                        <p><strong>Grand Total:</strong> ₦${grandTotal.toLocaleString()} (Includes ₦1,500 Delivery)</p>
                        <p><strong>Status:</strong> Awaiting Dispatch Confirmation</p>
                    `;
                }

                if (orderTicketContainer) {
                    orderTicketContainer.classList.remove('hidden');
                    orderTicketContainer.scrollIntoView({ behavior: 'smooth' });
                }
            });
        }
    }


    /* ==========================================================================
       7. CONTACT FORM VALIDATION & FEEDBACK (Contact Page)
       ========================================================================== */
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        const contactName = document.getElementById('contactName');
        const contactEmail = document.getElementById('contactEmail');
        const contactSubject = document.getElementById('contactSubject');
        const contactMessage = document.getElementById('contactMessage');

        const nameError = document.getElementById('nameError');
        const emailError = document.getElementById('emailError');
        const subjectError = document.getElementById('subjectError');
        const messageError = document.getElementById('messageError');
        const formSuccessBanner = document.getElementById('formSuccessBanner');

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;

            if (nameError) nameError.textContent = '';
            if (emailError) emailError.textContent = '';
            if (subjectError) subjectError.textContent = '';
            if (messageError) messageError.textContent = '';
            if (formSuccessBanner) formSuccessBanner.classList.add('hidden');

            const nameVal = contactName ? contactName.value.trim() : '';
            if (nameVal.length < 3) {
                if (nameError) nameError.textContent = 'Full Name must be at least 3 characters long.';
                isValid = false;
            }

            const emailVal = contactEmail ? contactEmail.value.trim() : '';
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailVal)) {
                if (emailError) emailError.textContent = 'Please enter a valid email address.';
                isValid = false;
            }

            const subjectVal = contactSubject ? contactSubject.value.trim() : '';
            if (subjectVal.length < 3) {
                if (subjectError) subjectError.textContent = 'Subject is required (min 3 characters).';
                isValid = false;
            }

            const messageVal = contactMessage ? contactMessage.value.trim() : '';
            if (messageVal.length < 10) {
                if (messageError) messageError.textContent = 'Message must be at least 10 characters long.';
                isValid = false;
            }

            if (isValid) {
                if (formSuccessBanner) {
                    formSuccessBanner.classList.remove('hidden');
                    formSuccessBanner.scrollIntoView({ behavior: 'smooth' });
                }
                contactForm.reset();
            }
        });
    }

});