const cookieController = {
  showCookiePolicy: (req, res) => {
    const currentConsent = req.cookies['cookie-consent'];
    
    res.render('cookies', {
      title: 'Cookies',
      pageTitle: 'Cookies',
      currentConsent: currentConsent
    });
  },

  updateCookieConsent: (req, res) => {
    const { cookieConsent } = req.body;
    
    if (cookieConsent === 'accepted' || cookieConsent === 'rejected') {
      // Set cookie consent with 1 year expiry
      res.cookie('cookie-consent', cookieConsent, {
        maxAge: 365 * 24 * 60 * 60 * 1000, // 1 year
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict'
      });
      
      // If consent is rejected, clear any existing analytics cookies
      if (cookieConsent === 'rejected') {
        res.clearCookie('_ga');
        res.clearCookie('_gid');
        res.clearCookie('_gat');
      }
    }
    
    // Redirect back to the referring page or home
    const redirectUrl = req.headers.referer || '/';
    res.redirect(redirectUrl);
  }
};

module.exports = cookieController; 