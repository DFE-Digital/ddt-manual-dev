// Custom JavaScript for Service Manual

// Header Navigation and Search Functionality
document.addEventListener('DOMContentLoaded', function() {
    const navigationToggle = document.getElementById('super-navigation-menu-toggle');
    const searchToggle = document.getElementById('super-search-menu-toggle');
    const navigationMenu = document.getElementById('super-navigation-menu');
    const searchMenu = document.getElementById('super-search-menu');
    const searchForm = document.querySelector('.gem-c-search__form');

    // Function to close all menus and reset button states
    function closeAllMenus() {
        // Close navigation
        if (navigationToggle && navigationMenu) {
            navigationToggle.setAttribute('aria-expanded', 'false');
            navigationMenu.setAttribute('hidden', 'hidden');
            navigationToggle.classList.remove('gem-c-layout-super-navigation-header__open-button');
        }
        // Close search
        if (searchToggle && searchMenu) {
            searchToggle.setAttribute('aria-expanded', 'false');
            searchMenu.setAttribute('hidden', 'hidden');
            searchToggle.classList.remove('gem-c-layout-super-navigation-header__open-button');
        }
    }

    // Toggle navigation menu
    if (navigationToggle && navigationMenu) {
        navigationToggle.addEventListener('click', function() {
            const isExpanded = navigationToggle.getAttribute('aria-expanded') === 'true';
            const isHidden = navigationMenu.hasAttribute('hidden');

            if (isHidden) {
                // Open navigation menu
                navigationToggle.setAttribute('aria-expanded', 'true');
                navigationMenu.removeAttribute('hidden');
                navigationToggle.classList.add('gem-c-layout-super-navigation-header__open-button');

                // Track mega menu open
                trackEvent('Navigation', 'Mega Menu Toggle', {
                    action: 'Show',
                    location: 'Super Navigation Header',
                    timestamp: new Date().toISOString()
                });

                // Close search if open
                if (searchToggle && searchMenu) {
                    searchToggle.setAttribute('aria-expanded', 'false');
                    searchMenu.setAttribute('hidden', 'hidden');
                    searchToggle.classList.remove('gem-c-layout-super-navigation-header__open-button');
                }
            } else {
                // Close navigation menu
                navigationToggle.setAttribute('aria-expanded', 'false');
                navigationMenu.setAttribute('hidden', 'hidden');
                navigationToggle.classList.remove('gem-c-layout-super-navigation-header__open-button');

                // Track mega menu close
                trackEvent('Navigation', 'Mega Menu Toggle', {
                    action: 'Hide',
                    location: 'Super Navigation Header',
                    timestamp: new Date().toISOString()
                });
            }
        });
    }

    // Toggle search panel
    if (searchToggle && searchMenu) {
        searchToggle.addEventListener('click', function() {
            const isExpanded = searchToggle.getAttribute('aria-expanded') === 'true';
            const isHidden = searchMenu.hasAttribute('hidden');

            if (isHidden) {
                // Open search menu
                searchToggle.setAttribute('aria-expanded', 'true');
                searchMenu.removeAttribute('hidden');
                searchToggle.classList.add('gem-c-layout-super-navigation-header__open-button');

                // Track search open
                trackEvent('Navigation', 'Search Toggle', {
                    action: 'Show',
                    location: 'Super Navigation Header',
                    timestamp: new Date().toISOString()
                });

                // Close navigation if open
                if (navigationToggle && navigationMenu) {
                    navigationToggle.setAttribute('aria-expanded', 'false');
                    navigationMenu.setAttribute('hidden', 'hidden');
                    navigationToggle.classList.remove('gem-c-layout-super-navigation-header__open-button');
                }
            } else {
                // Close search menu
                searchToggle.setAttribute('aria-expanded', 'false');
                searchMenu.setAttribute('hidden', 'hidden');
                searchToggle.classList.remove('gem-c-layout-super-navigation-header__open-button');

                // Track search close
                trackEvent('Navigation', 'Search Toggle', {
                    action: 'Hide',
                    location: 'Super Navigation Header',
                    timestamp: new Date().toISOString()
                });
            }
        });
    }

    // Handle search form submission
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const searchInput = searchForm.querySelector('.gem-c-search__input');
            if (searchInput && searchInput.value.trim()) {
                // Track search submission
                trackEvent('Navigation', 'Search Submit', {
                    query: searchInput.value.trim(),
                    location: 'Super Navigation Header',
                    timestamp: new Date().toISOString()
                });

                // Implement your search functionality here
                console.log('Searching for:', searchInput.value.trim());
            }
        });
    }

    // Close panels on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeAllMenus();

            // Track menu close via escape key
            trackEvent('Navigation', 'Menu Close', {
                action: 'Escape Key',
                location: 'Super Navigation Header',
                timestamp: new Date().toISOString()
            });
        }
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
        if (navigationToggle && navigationMenu) {
            if (!navigationToggle.contains(event.target) && !navigationMenu.contains(event.target)) {
                if (!navigationMenu.hasAttribute('hidden')) {
                    navigationToggle.setAttribute('aria-expanded', 'false');
                    navigationMenu.setAttribute('hidden', 'hidden');
                    navigationToggle.classList.remove('gem-c-layout-super-navigation-header__open-button');

                    // Track mega menu close
                    trackEvent('Navigation', 'Mega Menu Close', {
                        action: 'Click Outside',
                        location: 'Super Navigation Header',
                        timestamp: new Date().toISOString()
                    });
                }
            }
        }
    });

    // Service navigation toggle functionality
    const serviceNavToggle = document.querySelector('.govuk-js-service-navigation-toggle');
    const serviceNavList = document.querySelector('.govuk-service-navigation__list');

    if (serviceNavToggle && serviceNavList) {
        serviceNavToggle.addEventListener('click', function() {
            const isHidden = serviceNavList.hidden;
            serviceNavList.hidden = !isHidden;
            serviceNavToggle.hidden = isHidden;

            // Track service navigation toggle
            trackEvent('Navigation', 'Service Navigation Toggle', {
                action: isHidden ? 'Show' : 'Hide',
                location: 'Service Navigation',
                timestamp: new Date().toISOString()
            });
        });
    }

    // Track header logo clicks
    const headerLogo = document.querySelector('.gem-c-layout-super-navigation-header__header-logo a');
    if (headerLogo) {
        headerLogo.addEventListener('click', function() {
            trackEvent('Navigation', 'Header Logo Click', {
                action: 'Home Navigation',
                location: 'Super Navigation Header',
                destination: '/',
                timestamp: new Date().toISOString()
            });
        });
    }

    // Track all navigation links in the mega menu
    const megaMenuLinks = document.querySelectorAll('.gem-c-layout-super-navigation-header__navigation-second-item-link');
    megaMenuLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            const linkText = this.textContent.trim();
            const linkHref = this.getAttribute('href');
            const isExternal = linkHref && (linkHref.startsWith('http') || linkHref.startsWith('//'));
            const column = this.closest('.gem-c-layout-super-navigation-header__column--services-and-information') ? 'Services and Information' : 'Government Activity';

            trackEvent('Navigation', 'Mega Menu Link Click', {
                text: linkText,
                href: linkHref,
                external: isExternal,
                column: column,
                location: 'Super Navigation Header',
                timestamp: new Date().toISOString()
            });
        });
    });

    // Track service navigation links
    const serviceNavLinks = document.querySelectorAll('.govuk-service-navigation__link');
    serviceNavLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            const linkText = this.textContent.trim();
            const linkHref = this.getAttribute('href');
            const isActive = this.closest('.govuk-service-navigation__item').classList.contains('govuk-service-navigation__item--active');

            trackEvent('Navigation', 'Service Navigation Link Click', {
                text: linkText,
                href: linkHref,
                active: isActive,
                location: 'Service Navigation',
                timestamp: new Date().toISOString()
            });
        });
    });

    // Track any other header interactions
    const headerElements = document.querySelectorAll('.gem-c-layout-super-navigation-header a, .gem-c-layout-super-navigation-header button');
    headerElements.forEach(function(element) {
        if (!element.classList.contains('gem-c-layout-super-navigation-header__navigation-second-item-link') &&
            !element.closest('.gem-c-layout-super-navigation-header__header-logo') &&
            element.id !== 'super-navigation-menu-toggle' &&
            element.id !== 'super-search-menu-toggle') {
            element.addEventListener('click', function() {
                const elementType = this.tagName.toLowerCase();
                const elementText = this.textContent.trim();
                const elementHref = this.getAttribute('href');

                trackEvent('Navigation', 'Header Element Click', {
                    type: elementType,
                    text: elementText,
                    href: elementHref,
                    location: 'Super Navigation Header',
                    timestamp: new Date().toISOString()
                });
            });
        }
    });

    // Cookie banner functionality
    const cookieBanner = document.querySelector('.govuk-cookie-banner');
    if (cookieBanner) {
        // Hide cookie banner if user has already made a choice
        const cookieConsent = getCookie('cookie-consent');
        if (cookieConsent) {
            cookieBanner.style.display = 'none';
        }
    }

    // Development analytics viewer (only in development)
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        initAnalyticsViewer();
    }
});

// Helper function to get cookie value
function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
    return null;
}

// Google Analytics event tracking (only if cookies accepted)
function trackEvent(category, action, label) {
    // Check if cookies are accepted and GA is available
    if (getCookie('cookie-consent') === 'accepted') {
        const eventData = {
            category: category,
            action: action,
            label: typeof label === 'object' ? JSON.stringify(label) : label,
            timestamp: new Date().toISOString(),
            page: window.location.pathname,
            userAgent: navigator.userAgent
        };

        // For gtag (GA4)
        if (typeof gtag !== 'undefined') {
            gtag('event', action, {
                event_category: category,
                event_label: eventData.label,
                custom_parameter: 'header_navigation',
                page_location: window.location.href,
                page_title: document.title
            });
        }

        // For legacy GA (Universal Analytics)
        if (typeof ga !== 'undefined') {
            ga('send', 'event', category, action, eventData.label);
        }

        // Console log for debugging (remove in production)
        console.log('GA Event:', eventData);

        // Store event in sessionStorage for debugging
        const events = JSON.parse(sessionStorage.getItem('ga_events') || '[]');
        events.push(eventData);
        sessionStorage.setItem('ga_events', JSON.stringify(events.slice(-50))); // Keep last 50 events
    }
}

// Development analytics viewer
function initAnalyticsViewer() {
    // Create analytics viewer button
    const viewerButton = document.createElement('button');
    viewerButton.textContent = 'Analytics Events';
    viewerButton.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        z-index: 10000;
        background: #1d70b8;
        color: white;
        border: none;
        padding: 10px 15px;
        border-radius: 5px;
        cursor: pointer;
        font-family: 'Inter', sans-serif;
        font-size: 14px;
        box-shadow: 0 2px 4px rgba(0,0,0,0.2);
    `;

    viewerButton.addEventListener('click', function() {
        showAnalyticsViewer();
    });

    document.body.appendChild(viewerButton);
}

function showAnalyticsViewer() {
    // Remove existing viewer if present
    const existingViewer = document.getElementById('analytics-viewer');
    if (existingViewer) {
        existingViewer.remove();
    }

    const events = JSON.parse(sessionStorage.getItem('ga_events') || '[]');

    const viewer = document.createElement('div');
    viewer.id = 'analytics-viewer';
    viewer.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 80%;
        max-width: 800px;
        max-height: 80vh;
        background: white;
        border: 2px solid #1d70b8;
        border-radius: 8px;
        padding: 20px;
        z-index: 10001;
        overflow-y: auto;
        font-family: 'Inter', sans-serif;
    `;

    const header = document.createElement('h2');
    header.textContent = `Analytics Events (${events.length} events)`;
    header.style.cssText = 'margin-top: 0; color: #1d70b8;';

    const closeButton = document.createElement('button');
    closeButton.textContent = '✕';
    closeButton.style.cssText = `
        position: absolute;
        top: 10px;
        right: 10px;
        background: none;
        border: none;
        font-size: 20px;
        cursor: pointer;
        color: #666;
    `;
    closeButton.addEventListener('click', () => viewer.remove());

    const content = document.createElement('div');
    content.style.cssText = 'margin-top: 20px;';

    if (events.length === 0) {
        content.innerHTML = '<p>No analytics events recorded yet. Try clicking on navigation elements.</p>';
    } else {
        const eventsList = events.reverse().map(event => `
            <div style="border-bottom: 1px solid #eee; padding: 10px 0;">
                <strong>${event.category} - ${event.action}</strong><br>
                <small>${new Date(event.timestamp).toLocaleString()}</small><br>
                <code style="background: #f5f5f5; padding: 2px 4px; border-radius: 3px; font-size: 12px;">${event.label}</code>
            </div>
        `).join('');
        content.innerHTML = eventsList;
    }

    viewer.appendChild(header);
    viewer.appendChild(closeButton);
    viewer.appendChild(content);
    document.body.appendChild(viewer);
}