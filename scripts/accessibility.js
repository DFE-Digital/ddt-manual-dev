#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const cheerio = require('cheerio');

// Configuration
const VIEWS_DIR = path.join(__dirname, '../views');

// Error tracking
let errors = [];
let warnings = [];

function checkAccessibility(filePath) {
    try {
        const content = fs.readFileSync(filePath, 'utf8');
        const $ = cheerio.load(content);
        
        console.log(`🔍 Checking accessibility: ${path.relative(process.cwd(), filePath)}`);
        
        // Check for proper heading structure
        const headings = $('h1, h2, h3, h4, h5, h6');
        let previousLevel = 0;
        
        headings.each((index, element) => {
            const level = parseInt(element.tagName.charAt(1));
            if (level > previousLevel + 1) {
                errors.push(`${filePath}: Heading level skipped (${previousLevel} to ${level})`);
            }
            previousLevel = level;
        });
        
        // Check for proper alt text on images
        $('img').each((index, element) => {
            const alt = $(element).attr('alt');
            if (!alt && alt !== '') {
                errors.push(`${filePath}: Image missing alt attribute`);
            }
        });
        
        // Check for proper form labels
        $('input, select, textarea').each((index, element) => {
            const id = $(element).attr('id');
            if (id) {
                const label = $(`label[for="${id}"]`);
                if (!label.length) {
                    warnings.push(`${filePath}: Form element with id "${id}" missing associated label`);
                }
            }
        });
        
        // Check for proper ARIA attributes
        $('[aria-required]').each((index, element) => {
            const ariaRequired = $(element).attr('aria-required');
            if (ariaRequired !== 'true' && ariaRequired !== 'false') {
                errors.push(`${filePath}: Invalid aria-required value: ${ariaRequired}`);
            }
        });
        
        // Check for proper skip links
        const skipLinks = $('a[href^="#"]');
        if (skipLinks.length === 0) {
            warnings.push(`${filePath}: No skip links found`);
        }
        
        // Check for proper focus indicators
        const focusableElements = $('a, button, input, select, textarea, [tabindex]');
        if (focusableElements.length > 0) {
            // This is a basic check - in a real implementation you'd check for CSS focus styles
            warnings.push(`${filePath}: Ensure focus indicators are visible for all interactive elements`);
        }
        
        // Check for proper color contrast (basic check)
        const colorElements = $('[style*="color"], [style*="background"]');
        if (colorElements.length > 0) {
            warnings.push(`${filePath}: Check color contrast ratios for accessibility`);
        }
        
        // Check for proper language attributes
        if (!$('html[lang]').length) {
            errors.push(`${filePath}: Missing lang attribute on html element`);
        }
        
        // Check for proper table structure
        $('table').each((index, element) => {
            const table = $(element);
            if (!table.find('th').length && !table.find('[scope]').length) {
                warnings.push(`${filePath}: Table missing proper headers or scope attributes`);
            }
        });
        
        // Check for proper list structure
        $('ul, ol').each((index, element) => {
            const list = $(element);
            if (!list.find('li').length) {
                errors.push(`${filePath}: List missing list items`);
            }
        });
        
        // Check for proper button and link semantics
        $('button').each((index, element) => {
            const button = $(element);
            if (!button.text().trim() && !button.find('img[alt]').length) {
                errors.push(`${filePath}: Button missing accessible text or image with alt`);
            }
        });
        
        $('a').each((index, element) => {
            const link = $(element);
            const href = link.attr('href');
            const text = link.text().trim();
            
            if (!href || href === '#') {
                if (!text && !link.find('img[alt]').length) {
                    errors.push(`${filePath}: Link missing accessible text or image with alt`);
                }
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
            checkAccessibility(filePath);
        }
    });
}

function main() {
    console.log('♿ Starting accessibility checks...\n');
    
    // Check views directory
    if (fs.existsSync(VIEWS_DIR)) {
        console.log('📁 Checking views directory...');
        walkDir(VIEWS_DIR);
    }
    
    // Report results
    console.log('\n📊 Accessibility Results:');
    
    if (errors.length === 0 && warnings.length === 0) {
        console.log('✅ No accessibility issues found!');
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