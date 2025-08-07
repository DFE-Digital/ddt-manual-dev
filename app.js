// Load environment variables from .env file
require('dotenv').config();

const express = require('express');
const compression = require('compression');
const cookieParser = require('cookie-parser');
const helmet = require('helmet');
const path = require('path');
const nunjucks = require('express-nunjucks');

const routes = require('./routes');
const cookieMiddleware = require('./middleware/cookieMiddleware');

const app = express();
const port = process.env.PORT || 3020;

// Security middleware
app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
            fontSrc: ["'self'", "https://fonts.gstatic.com"],
            scriptSrc: ["'self'", "'unsafe-inline'"],
            imgSrc: ["'self'", "data:", "https:"],
            connectSrc: ["'self'", "https://www.google-analytics.com"]
        }
    }
}));

// Compression middleware
app.use(compression());

// Body parsing middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Cookie parsing middleware
app.use(cookieParser());

// Static files - all served from public folder
app.use('/public', express.static(path.join(__dirname, 'public')));
app.use('/assets', express.static(path.join(__dirname, 'public')));

// View engine setup
app.set('view engine', 'html');
app.set('views', path.join(__dirname, 'views'));

// Configure Nunjucks
nunjucks(app, {
    watch: process.env.NODE_ENV !== 'production',
    noCache: process.env.NODE_ENV !== 'production'
});

// Cookie consent middleware
app.use(cookieMiddleware);

// Routes
app.use('/', routes);

// Clean URLs
app.get(/\.html?$/i, function(req, res) {
    let urlPath = req.path;
    const parts = urlPath.split(".");
    parts.pop();
    urlPath = parts.join(".");
    res.redirect(urlPath);
});

// Dynamic Route Matching for URLs without extensions
app.get(/^([^.]+)$/, function(req, res, next) {
    matchRoutes(req, res, next);
});

// Route matching function
function matchRoutes(req, res, next) {
    let path = req.path;

    // Remove the first slash, render won't work with it
    path = path.startsWith("/") ? path.slice(1) : path;

    // If it's blank, render the root index
    if (path === "") {
        path = "index";
    }

    console.log(path);

    renderPath(path, res, next);
}

function renderPath(path, res, next) {
    // Try to render the path
    res.render(path, function(error, html) {
        if (!error) {
            // Success - send the response
            res.set({ "Content-type": "text/html; charset=utf-8" });
            res.end(html);
            return;
        }
        if (!error.message.startsWith("template not found")) {
            // We got an error other than template not found - call next with the error
            next(error);
            return;
        }
        if (!path.endsWith("/index")) {
            // Maybe it's a folder - try to render [path]/index.html
            renderPath(path + "/index", res, next);
            return;
        }
        // We got template not found both times - call next to trigger the 404 page
        next();
    });
}

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).render('error', {
        title: 'There is a problem with the service',
        error: process.env.NODE_ENV === 'development' ? err : {}
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).render('404', {
        title: 'Page not found'
    });
});

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});

module.exports = app;