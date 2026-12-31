class NMDHeader extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <header class="site-header" id="nmdHeader">
                <div class="top-bar" id="topBar">
                    <div class="container">
                        <!-- Left: Contact Info -->
                        <div class="top-bar-left">
                            <span class="top-bar-item">
                                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                                Chennai, Tamil Nadu, India
                            </span>
                            <span class="top-bar-divider">|</span>
                            <a href="tel:+919940671829" class="top-bar-item top-bar-link">
                                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                                +91 99406 71829
                            </a>
                            <span class="top-bar-divider">|</span>
                            <div class="top-bar-item top-bar-link">
                                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                                <a href="mailto:nmdtravelss@gmail.com" style="color: inherit; text-decoration: none;">nmdtravelss@gmail.com</a>
                            </div>
                        </div>
                        <!-- Right: Social + Support -->
                        <div class="top-bar-right">
                            <span class="top-bar-item">Follow Us</span>
                            <div class="top-bar-socials">
                                <a href="https://www.facebook.com/earumugam.earumugam.7?mibextid=ZbWKwL" target="_blank" aria-label="Facebook">
                                    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                                </a>
                                <a href="https://www.instagram.com/_nmd_travels?igsh=YTJpdWNseW9tY3hs" target="_blank" aria-label="Instagram">
                                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                                </a>
                                <a href="https://www.linkedin.com/in/nmd-travels-4a20bb381/" target="_blank" aria-label="LinkedIn">
                                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                                </a>
                                <a href="https://wa.me/919940671829" target="_blank" aria-label="WhatsApp">
                                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
                                </a>
                            </div>
                            <span class="top-bar-divider">|</span>
                            <span class="top-bar-item top-bar-badge">
                                <span class="top-bar-pulse"></span>
                                24/7 Customer Support
                            </span>
                        </div>
                    </div>
                </div>
                <div class="container">
                    <a href="/" class="brand">
                        <div class="logo-wrapper">
                            <img src="/assets/img/logo-header-2x.webp" alt="NMD Travels Logo" class="brand-logo" onerror="this.style.display='none'">
                        </div>
                        <div class="brand-divider"></div>
                        <div class="brand-text">
                            <span class="brand-name">NMD Travels</span>
                            <span class="brand-since">EST. 1999</span>
                        </div>
                    </a>
                    
                    <button class="mobile-toggle" aria-label="Toggle Menu">
                        <span class="hamburger"></span>
                    </button>

                    <nav class="site-nav">
                        <ul class="navbar-nav">
                            <li class="nav-item">
                                <a href="/" class="nav-link">Home</a>
                            </li>
                            <li class="nav-item">
                                <a href="/about-us" class="nav-link">About Us</a>
                            </li>
                            <li class="nav-item dropdown">
                                <a href="/services" class="nav-link dropdown-toggle" id="servicesDropdown" role="button" aria-expanded="false">
                                    Services
                                    <svg class="dropdown-chevron" width="10" height="6" viewBox="0 0 10 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <path d="M1 1l4 4 4-4"/>
                                    </svg>
                                </a>
                                <ul class="dropdown-menu" aria-labelledby="servicesDropdown">
                                    <li><a class="dropdown-item" href="/services">All Services</a></li>
                                    <li><a class="dropdown-item" href="/services/taxi-rental-services">Taxi Rental Services</a></li>
                                    <li><a class="dropdown-item" href="/services/tempo-traveller">Tempo Traveller Rental</a></li>
                                    <li><a class="dropdown-item" href="/services/chennai-airport-taxi">Chennai Airport Taxi</a></li>
                                    <li><a class="dropdown-item" href="/services/outstation-taxi">Outstation Cab Service</a></li>
                                    <li><a class="dropdown-item" href="/services/corporate-travel">Corporate Travel</a></li>
                                    <li><a class="dropdown-item" href="/services/mini-bus-rental">Mini Bus Rental</a></li>
                                    <li><a class="dropdown-item" href="/services/luxury-car-rental">Luxury Car Rental</a></li>
                                    <li><a class="dropdown-item" href="/services/one-way-cab">One Way Cab</a></li>
                                    <li><a class="dropdown-item" href="/services/round-trip-cab">Round Trip Cab</a></li>
                                </ul>
                            </li>
                            <li class="nav-item">
                                <a href="/vehicles" class="nav-link">Our Vehicles</a>
                            </li>
                            <li class="nav-item">
                                <a href="/pricing" class="nav-link">Pricing</a>
                            </li>
                            <li class="nav-item">
                                <a href="/contact-us" class="nav-link">Contact</a>
                            </li>
                        </ul>
                        <a href="#" class="btn-book js-book-now" id="headerBookBtn">
                            <span class="btn-text">Book Now</span>
                            <span class="btn-shimmer"></span>
                        </a>
                    </nav>
                </div>
            </header>
        `;

        // Highlight active link based on current path
        const normalizePath = (p) => (p || '').replace(/\/$/, '').replace(/\.html$/, '') || '/';
        const currentPath = normalizePath(window.location.pathname);
        this.querySelectorAll('.nav-link, .dropdown-item').forEach(link => {
            const href = normalizePath(link.getAttribute('href'));
            if (href === currentPath) {
                link.classList.add('active');
                const parentDropdown = link.closest('.dropdown');
                if (parentDropdown) {
                    const toggle = parentDropdown.querySelector('.dropdown-toggle');
                    if (toggle) toggle.classList.add('active');
                }
            }
        });

        // 1. Mobile Menu Logic
        const toggleBtn = this.querySelector('.mobile-toggle');
        const nav = this.querySelector('.site-nav');
        const dropdownParent = this.querySelector('.nav-item.dropdown');
        const servicesDropdown = this.querySelector('#servicesDropdown');

        toggleBtn.addEventListener('click', () => {
            toggleBtn.classList.toggle('active');
            nav.classList.toggle('nav-active');
            if (!nav.classList.contains('nav-active') && dropdownParent) {
                dropdownParent.classList.remove('show');
                if (servicesDropdown) servicesDropdown.setAttribute('aria-expanded', 'false');
            }
        });

        // 2. Dropdown Mobile/Click Toggle Logic (works cleanly without Bootstrap Popper interference)
        if (servicesDropdown && dropdownParent) {
            servicesDropdown.addEventListener('click', (e) => {
                if (window.innerWidth <= 992) {
                    e.preventDefault();
                    e.stopPropagation();
                    dropdownParent.classList.toggle('show');
                    const isExpanded = dropdownParent.classList.contains('show');
                    servicesDropdown.setAttribute('aria-expanded', String(isExpanded));
                }
            });
        }

        // Close mobile drawer when navigating via any dropdown item
        this.querySelectorAll('.dropdown-item').forEach(item => {
            item.addEventListener('click', () => {
                if (window.innerWidth <= 992) {
                    toggleBtn.classList.remove('active');
                    nav.classList.remove('nav-active');
                    if (dropdownParent) dropdownParent.classList.remove('show');
                    if (servicesDropdown) servicesDropdown.setAttribute('aria-expanded', 'false');
                }
            });
        });



        // 3. Modal Trigger Logic
        const headerBookBtn = this.querySelector('#headerBookBtn');
        if (headerBookBtn) {
            headerBookBtn.addEventListener('click', (e) => {
                e.preventDefault();
                const modal = document.getElementById('bookingModal');
                if (modal) {
                    modal.classList.add('open'); 
                    modal.setAttribute('aria-hidden', 'false');
                    document.body.classList.add('modal-open');
                } else {
                    const pageForm = document.getElementById('booking-form') || document.getElementById('pageBookingForm') || document.getElementById('quote-form');
                    if (pageForm) {
                        pageForm.scrollIntoView({ behavior: 'smooth' });
                    } else {
                        window.location.href = '/contact-us';
                    }
                }
            });
        }
    }
}
customElements.define('nmd-header', NMDHeader);

// Auto-inject into placeholder if present
if (typeof document !== 'undefined') {
    const injectHeader = () => {
        const placeholder = document.getElementById('header-placeholder');
        if (placeholder && !placeholder.querySelector('nmd-header') && !document.querySelector('nmd-header')) {
            placeholder.appendChild(document.createElement('nmd-header'));
        }
    };
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', injectHeader);
    } else {
        injectHeader();
    }
}

