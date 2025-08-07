const express = require('express');
const router = express.Router();
const path = require('path');

const homeController = require('../controllers/homeController');
const cookieController = require('../controllers/cookieController');

// Home page
router.get('/', homeController.index);

// Cookie management routes
router.get('/cookies', cookieController.showCookiePolicy);
router.post('/cookies', cookieController.updateCookieConsent);

// Sitemap route
router.get('/sitemap.xml', (req, res) => {
    res.setHeader('Content-Type', 'application/xml');
    res.sendFile(path.join(__dirname, '../public/sitemap.xml'));
});

module.exports = router;