#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const cheerio = require('cheerio');

// Configuration
const VIEWS_DIR = path.join(__dirname, '../views');

// Error tracking
let errors = [];
let warnings = [];

function checkLinks(filePath) {
    try {
        const content = fs.readFileSync(filePath, 'utf8');
        const $ = cheerio.load(content);

        console.log(`🔍 Checking links: ${path.relative(process.cwd(), filePath)}`);

        // Check all links
        $('a').each((index, element) => {
            const link = $(element);
            const href = link.attr('href');
            const target = link.attr('target');
            const rel = link.attr('rel');
            const classes = link.attr('class') || '';

            // Check for GOV.UK link class
            if (!classes.includes('govuk-link')) {
                errors.push(`${filePath}: Link missing govuk-link class: ${href || 'no href'}`);
            }

            // Check for target="_blank" with proper rel attribute
            if (target === '_blank') {
                if (!rel || !rel.includes('noopener') || !rel.includes('noreferrer')) {
                    errors.push(`${filePath}: Link with target="_blank" missing rel="noopener noreferrer": ${href || 'no href'}`);
                }
            }

            // Check for external links (basic check)
            if (href && (href.startsWith('http://') || href.startsWith('https://'))) {
                if (!rel || !rel.includes('noopener') || !rel.includes('noreferrer')) {
                    warnings.push(`${filePath}: External link missing rel="noopener noreferrer": ${href}`);
                }
            }

            // Check for proper href attributes
            if (!href || href === '#' || href === '') {
                warnings.push(`${filePath}: Link with empty or missing href: ${link.text().trim() || 'no text'}`);
            }

            // Check for proper link text
            const text = link.text().trim();
            if (!text && !link.find('img[alt]').length) {
                errors.push(`${filePath}: Link missing accessible text or image with alt: ${href || 'no href'}`);
            }

            // Check for proper link structure
            if (text && text.length < 3) {
                warnings.push(`${filePath}: Link text might be too short: "${text}"`);
            }
        });

        // Check for proper button styling
        $('button').each((index, element) => {
            const button = $(element);
            const classes = button.attr('class') || '';

            // Check for GOV.UK button classes
            if (!classes.includes('govuk-button')) {
                warnings.push(`${filePath}: Button missing govuk-button class`);
            }
        });

        // Check for proper form styling
        $('input, select, textarea').each((index, element) => {
            const input = $(element);
            const classes = input.attr('class') || '';

            // Check for GOV.UK form classes
            if (!classes.includes('govuk-input') && !classes.includes('govuk-select') && !classes.includes('govuk-textarea')) {
                if (input.attr('type') !== 'hidden') {
                    warnings.push(`${filePath}: Form element missing GOV.UK class: ${input.attr('type') || 'unknown type'}`);
                }
            }
        });

        // Check for proper label styling
        $('label').each((index, element) => {
            const label = $(element);
            const classes = label.attr('class') || '';

            // Check for GOV.UK label classes
            if (!classes.includes('govuk-label')) {
                warnings.push(`${filePath}: Label missing govuk-label class`);
            }
        });

        // Check for proper fieldset styling
        $('fieldset').each((index, element) => {
            const fieldset = $(element);
            const classes = fieldset.attr('class') || '';

            // Check for GOV.UK fieldset classes
            if (!classes.includes('govuk-fieldset')) {
                warnings.push(`${filePath}: Fieldset missing govuk-fieldset class`);
            }
        });

        // Check for proper legend styling
        $('legend').each((index, element) => {
            const legend = $(element);
            const classes = legend.attr('class') || '';

            // Check for GOV.UK legend classes
            if (!classes.includes('govuk-fieldset__legend')) {
                warnings.push(`${filePath}: Legend missing govuk-fieldset__legend class`);
            }
        });

    } catch (error) {
        errors.push(`${filePath}: Error reading file - ${error.message}`);
    }
}

function walkDir(dir) {
    const files = fs.readdirSync(dir);

    files.forEach(file => {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);

        if (stat.isDirectory()) {
            walkDir(filePath);
        } else if (file.endsWith('.html')) {
            checkLinks(filePath);
        }
    });
}

function main() {
    console.log('🔗 Starting link validation...\n');

    // Check views directory
    if (fs.existsSync(VIEWS_DIR)) {
        console.log('📁 Checking views directory...');
        walkDir(VIEWS_DIR);
    }

    // Report results
    console.log('\n📊 Link Validation Results:');

    if (errors.length === 0 && warnings.length === 0) {
        console.log('✅ No link issues found!');
        process.exit(0);
    }

    if (errors.length > 0) {
        console.log(`\n❌ Errors (${errors.length}):`);
        errors.forEach(error => console.log(`   ${error}`));
    }

    if (warnings.length > 0) {
        console.log(`\n⚠️  Warnings (${warnings.length}):`);
        warnings.forEach(warning => console.log(`   ${warning}`));
    }

    console.log(`\n📈 Summary: ${errors.length} errors, ${warnings.length} warnings`);

    if (errors.length > 0) {
        process.exit(1);
    } else {
        process.exit(0);
    }
}

main();