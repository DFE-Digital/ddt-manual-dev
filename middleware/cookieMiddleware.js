const cookieConsent = (req, res, next) => {
    // Check if user has given cookie consent
    const cookieConsent = req.cookies['cookie-consent'];

    // Set cookie consent status in res.locals for use in templates
    res.locals.cookieConsent = cookieConsent === 'accepted';
    res.locals.cookieConsentGiven = !!cookieConsent;
    
    // Make request path available to templates
    res.locals.request = req;

    // If no consent given, clear any existing cookies except essential ones
    if (!cookieConsent) {
        // Clear non-essential cookies
        const essentialCookies = ['cookie-consent'];
        Object.keys(req.cookies).forEach(cookieName => {
            if (!essentialCookies.includes(cookieName)) {
                res.clearCookie(cookieName);
            }
        });
    }

    next();
};

module.exports = cookieConsent;