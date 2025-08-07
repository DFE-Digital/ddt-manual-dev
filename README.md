# Service Manual - Node.js Application

A Node.js application built with Express and the GOV.UK Design System, featuring DfE Design System typography, DfE Header (Rebrand), cookie consent management, Google Analytics integration, and automated sitemap generation.

## Features

- **GOV.UK Design System Integration**: Full implementation of GOV.UK Frontend components and styling
- **DfE Design System Typography**: Inter typeface implementation following [DfE Design System typography guidance](https://design.education.gov.uk/design-system/styles/typography)
- **DfE Header (Rebrand)**: New DfE header with landscape logo following [DfE Header (Rebrand) guidance](https://design.education.gov.uk/design-system/govuk-rebrand/dfe-header-rebrand)
- **Cookie Consent Management**: Comprehensive cookie policy and consent management system
- **Google Analytics**: Integrated analytics tracking (only when cookies accepted)
- **Automated Sitemap Generation**: XML sitemap generation with npm command
- **Security**: Helmet.js for security headers and CSP configuration
- **Compression**: Response compression for better performance
- **Accessibility**: WCAG AA compliant design and implementation
- **Service Navigation**: Proper GOV.UK service navigation component
- **Custom Assets**: CSS and JavaScript for enhanced functionality

## Prerequisites

- Node.js 18.0.0 or higher
- npm (comes with Node.js)

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd service-manual
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3020`

## Available Scripts

- `npm start` - Start the production server
- `npm run dev` - Start the development server with nodemon
- `npm test` - Run tests
- `npm run sitemap` - Generate XML sitemap
- `npm run lint` - Check for formatting errors and HTML structure issues
- `npm run accessibility` - Run accessibility tests
- `npm run links` - Validate links and GOV.UK classes
- `npm run check` - Run all checks (lint, accessibility, links)

## Project Structure

```
service-manual/
├── app.js                 # Main application file
├── package.json           # Dependencies and scripts
├── routes/
│   └── index.js          # Route definitions
├── controllers/
│   ├── homeController.js  # Home page controller
│   └── cookieController.js # Cookie management controller
├── middleware/
│   └── cookieMiddleware.js # Cookie consent middleware
├── scripts/
│   └── generate-sitemap.js # Sitemap generation script
├── views/
│   ├── layouts/
│   │   └── layout.html   # Main layout template
│   ├── index.html        # Home page template
│   ├── cookies.html      # Cookie policy page
│   ├── typography.html   # Typography demonstration page
│   ├── error.html        # Error page
│   ├── 404.html          # 404 page
│   └── partials/
│       ├── header.html   # DfE Header (Rebrand) component
│       ├── footer.html   # Footer component
│       ├── service-navigation.html # Service navigation component
│       └── cookie-banner.html # Cookie banner component
├── public/               # Static assets
│   ├── css/
│   │   ├── govuk/       # GOV.UK Frontend CSS
│   │   └── main.css     # Custom styles with Inter typeface and DfE Header
│   ├── js/
│   │   ├── govuk/       # GOV.UK Frontend JavaScript
│   │   └── main.js      # Custom JavaScript
│   ├── images/
│   │   └── rebrand/     # DfE rebrand assets
│   │       ├── department-for-education_white.png
│   │       └── department-for-education_black.png
│   ├── assets/          # GOV.UK Frontend assets
│   └── sitemap.xml      # Generated sitemap
└── README.md            # Documentation
```

## Key Features

### Tools and Templates Page

The application includes a comprehensive Tools and Templates page at `/tools-and-templates` that provides:

- **Design Tools**: Links to design system components and typography guidelines
- **Templates**: Service assessment templates and accessibility templates
- **Resources**: Links to the [DfE Design Manual](https://design.education.gov.uk) and GOV.UK Design System
- **Quick Links**: Easy navigation to other sections of the service manual

The page follows the [DfE Design Manual](https://design.education.gov.uk) patterns and provides a central hub for design resources and tools.

### Automated Sitemap Generation

The application includes an automated sitemap generation system:

#### **Generate Sitemap**
```bash
npm run sitemap
```

This command will:
- Generate a properly formatted XML sitemap
- Include all application routes with appropriate priorities
- Set correct change frequencies for each page
- Output the sitemap to `public/sitemap.xml`
- Serve the sitemap at `/sitemap.xml`

#### **Sitemap Configuration**

The sitemap is configured in `scripts/generate-sitemap.js`:

```javascript
const pages = [
  {
    url: '/',
    changefreq: 'weekly',
    priority: 1.0,
    lastmod: new Date().toISOString(),
    title: 'Home'
  },
  {
    url: '/typography',
    changefreq: 'monthly',
    priority: 0.8,
    lastmod: new Date().toISOString(),
    title: 'Typography'
  },
  {
    url: '/cookies',
    changefreq: 'monthly',
    priority: 0.5,
    lastmod: new Date().toISOString(),
    title: 'Cookies'
  }
];
```

#### **Sitemap Features**

- **Automatic URL Generation**: All routes are automatically included
- **Priority Settings**: Different priorities for different page types
- **Change Frequencies**: Appropriate update frequencies for each page
- **Last Modified Dates**: Automatic timestamp generation
- **XML Formatting**: Properly formatted XML output
- **SEO Optimized**: Follows sitemap protocol standards

#### **Environment Configuration**

You can customize the base URL for the sitemap:

```bash
# Set custom external URL (preferred)
externalURL=https://your-domain.com npm run sitemap

# Set custom base URL (legacy)
BASE_URL=https://your-domain.com npm run sitemap

# Default is http://localhost:3020
npm run sitemap
```

**Environment Variables:**
- `externalURL` - Primary environment variable for sitemap base URL (recommended)
- `BASE_URL` - Legacy environment variable for sitemap base URL (fallback)
- Default: `http://localhost:3020` (if no environment variables are set)

### DfE Header (Rebrand)

The application implements the [DfE Header (Rebrand)](https://design.education.gov.uk/design-system/govuk-rebrand/dfe-header-rebrand) with the new landscape logo:

- **DfE Logo**: Uses the new "Lesser Arms Landscape" logo instead of the "Lesser Arms Stacked" logo
- **Proper Sizing**: Logo is correctly sized and positioned (max-height: 50px, max-width: 300px)
- **Focus State**: Black logo appears when the header link is in focus state
- **Accessibility**: Proper alt text and semantic markup
- **GOV.UK Rebrand**: Supports the GOV.UK rebrand with `govuk-template--rebranded` class

### Typography (DfE Design System)

The application implements the [DfE Design System typography](https://design.education.gov.uk/design-system/styles/typography) using the Inter typeface:

- **Inter Typeface**: Web-based, open source typeface for enhanced readability
- **Typography Styles**: All GOV.UK Design System typography classes with Inter
- **Font Size Modifiers**: Complete set of font size utilities (14px to 80px)
- **Alternative Number Formatting**: Tabular numbers, slashed zero, and alternate digits
- **Character Display**: Full support for uppercase, lowercase, numbers, punctuation, symbols
- **Typography Page**: Dedicated demonstration page at `/typography`

### Cookie Management

The application implements a comprehensive cookie consent system:

- **Cookie Banner**: Appears when users haven't made a choice about analytics cookies
- **Cookie Policy Page**: Detailed information about all cookies used
- **Consent Management**: Users can accept or reject analytics cookies
- **Automatic Cleanup**: Non-essential cookies are cleared when consent is rejected

### GOV.UK Design System

- **Page Template**: Uses the official GOV.UK page template with rebrand styling
- **Components**: Implements header, footer, service navigation, and cookie banner
- **Styling**: Full GOV.UK Frontend CSS and JavaScript integration
- **Accessibility**: WCAG AA compliant design patterns
- **Service Navigation**: Proper service navigation with active states

### Security

- **Helmet.js**: Security headers and Content Security Policy
- **Cookie Security**: Secure, httpOnly, and sameSite cookie attributes
- **CSP Configuration**: Properly configured for GOV.UK Frontend and Google Analytics

### Custom Assets

- **CSS**: Custom styles with Inter typeface and DfE Header implementation
- **JavaScript**: Custom functionality for service navigation and cookie management
- **Images**: DfE rebrand assets and custom images

## Development

### Running in Development Mode

```bash
npm run dev
```

This will start the server with nodemon for automatic reloading.

### Running in Production

```bash
npm start
```

### Testing

```bash
npm test
```

### Generating Sitemap

```bash
# Generate sitemap with default settings
npm run sitemap

# Generate sitemap with external URL (recommended)
externalURL=https://your-domain.com npm run sitemap

# Generate sitemap with legacy base URL
BASE_URL=https://your-domain.com npm run sitemap
```

## Configuration

### Environment Variables

- `PORT`: Server port (default: 3020)
- `NODE_ENV`: Environment mode (development/production)
- `externalURL`: External URL for sitemap generation (recommended)
- `BASE_URL`: Legacy base URL for sitemap generation (fallback)
- Default sitemap URL: `http://localhost:3020` (if no environment variables are set)

### Google Analytics

To enable Google Analytics tracking:

1. Replace `GA_MEASUREMENT_ID` in `views/layouts/layout.html` with your actual Google Analytics measurement ID
2. Ensure users have accepted analytics cookies

## DfE Header (Rebrand) Implementation

### Logo Assets

The application includes the required DfE rebrand logo assets:

- **White Logo**: `public/images/rebrand/department-for-education_white.png` - For use on blue background
- **Black Logo**: `public/images/rebrand/department-for-education_black.png` - For focus state

### CSS Implementation

```css
/* DfE Header (Rebrand) Styles */
.govuk-header__link .govuk-header__logotype {
  max-height: 50px;
  max-width: 300px;
  width: auto;
  height: auto;
}

.govuk-header__link:focus .govuk-header__logotype {
  content: url('/public/images/rebrand/department-for-education_black.png');
}
```

### HTML Implementation

```html
<header class="govuk-header" data-module="govuk-header">
  <div class="govuk-header__container govuk-width-container">
    <div class="govuk-header__logo">
      <a href="/" class="govuk-header__link govuk-header__link--homepage">
        <img src="/public/images/rebrand/department-for-education_white.png" alt="Department for Education" class="govuk-header__logotype">
      </a>
    </div>
  </div>
</header>
```

## Typography Implementation

### Inter Typeface

The application uses the Inter typeface as specified in the [DfE Design System typography guidance](https://design.education.gov.uk/design-system/styles/typography):

```css
/* Import Inter typeface */
@import url('https://rsms.me/inter/inter.css');

/* Apply to all typography elements */
.govuk-template__body {
  font-family: 'Inter', sans-serif;
}
```

### Typography Classes

All standard GOV.UK Design System typography classes are supported:

- **Headings**: `govuk-heading-xl`, `govuk-heading-l`, `govuk-heading-m`, `govuk-heading-s`
- **Body Text**: `govuk-body`, `govuk-body-l`, `govuk-body-s`
- **Captions**: `govuk-caption-xl`, `govuk-caption-l`, `govuk-caption-m`, `govuk-caption-s`
- **Modifiers**: `govuk-!-font-weight-bold`, `govuk-!-font-size-*`

### Alternative Number Formatting

For tables requiring tabular numbers:

```html
<table class="govuk-table">
  <thead class="govuk-table__head">
    <tr class="govuk-table__row">
      <th scope="col" class="govuk-table__header tableNumbers">ID</th>
      <th scope="col" class="govuk-table__header">Name</th>
      <th scope="col" class="govuk-table__header tableNumbers">Score</th>
    </tr>
  </thead>
</table>
```

## Cookie Types

### Essential Cookies

- `cookie-consent`: Remembers user's cookie preferences (1 year expiry)

### Analytics Cookies (Optional)

- `_ga`: Google Analytics tracking (2 years expiry)
- `_gid`: Google Analytics tracking (24 hours expiry)
- `_gat`: Google Analytics rate limiting (10 minutes expiry)

## Contributing

1. Follow the existing code style and conventions
2. Ensure all changes are tested
3. Update documentation as needed
4. Follow GOV.UK Design System and DfE Design System guidelines
5. Run `npm run sitemap` after adding new routes

## License

This project is licensed under the MIT License.

## Support

For support and questions, please refer to:
- [GOV.UK Design System documentation](https://design-system.service.gov.uk/)
- [DfE Design System typography guidance](https://design.education.gov.uk/design-system/styles/typography)
- [DfE Header (Rebrand) guidance](https://design.education.gov.uk/design-system/govuk-rebrand/dfe-header-rebrand)
- Create an issue in the repository 

### Quality Assurance Scripts

The application includes several quality assurance scripts to ensure code quality, accessibility, and proper GOV.UK Design System implementation:

#### **Linting (`npm run lint`)**
Checks for formatting errors and HTML structure issues:
- HTML structure validation (html, head, body tags)
- Missing meta tags (viewport, charset)
- GOV.UK Design System class usage
- CSS formatting and syntax
- Indentation issues

#### **Accessibility Testing (`npm run accessibility`)**
Runs comprehensive accessibility checks:
- Heading structure validation
- Image alt text requirements
- Form label associations
- ARIA attribute validation
- Skip links presence
- Focus indicators
- Color contrast warnings
- Language attributes
- Table structure
- List structure
- Button and link semantics

#### **Link Validation (`npm run links`)**
Validates links and GOV.UK Design System compliance:
- GOV.UK link class usage (`govuk-link`)
- Target="_blank" with proper rel attributes (`rel="noopener noreferrer"`)
- External link security
- Proper href attributes
- Accessible link text
- GOV.UK button classes
- GOV.UK form element classes
- GOV.UK label and fieldset classes

#### **Comprehensive Check (`npm run check`)**
Runs all quality assurance scripts in sequence:
```bash
npm run check
```

This command will:
1. Run linting checks
2. Run accessibility tests
3. Run link validation
4. Report all issues found

#### **Script Output Examples**

**Linting Output:**
```
🔍 Starting linting checks...
📁 Checking views directory...
📊 Linting Results:
✅ No issues found!
```

**Accessibility Output:**
```
♿ Starting accessibility checks...
📁 Checking views directory...
📊 Accessibility Results:
❌ Errors (2): Missing lang attribute on html element
⚠️  Warnings (5): No skip links found
```

**Link Validation Output:**
```
🔗 Starting link validation...
📁 Checking views directory...
📊 Link Validation Results:
❌ Errors (3): Link missing govuk-link class
⚠️  Warnings (2): External link missing rel="noopener noreferrer"
```

#### **Fixing Common Issues**

**Missing GOV.UK Link Classes:**
```html
<!-- Before -->
<a href="/page">Link text</a>

<!-- After -->
<a href="/page" class="govuk-link">Link text</a>
```

**Target="_blank" Links:**
```html
<!-- Before -->
<a href="https://external.com" target="_blank">External link</a>

<!-- After -->
<a href="https://external.com" target="_blank" rel="noopener noreferrer" class="govuk-link">External link</a>
```

**Missing Language Attribute:**
```html
<!-- Before -->
<html class="govuk-template">

<!-- After -->
<html lang="en" class="govuk-template">
```

**Missing Skip Links:**
```html
<!-- Add to layout -->
<a href="#main-content" class="govuk-skip-link" data-module="govuk-skip-link">Skip to main content</a>
``` 