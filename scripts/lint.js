#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const cheerio = require('cheerio');

// Configuration
const VIEWS_DIR = path.join(__dirname, '../views');
const PUBLIC_DIR = path.join(__dirname, '../public');

// Error tracking
let errors = [];
let warnings = [];

function checkHtmlFile(filePath) {
    try {
        const content = fs.readFileSync(filePath, 'utf8');
        const $ = cheerio.load(content);

        console.log(`🔍 Checking: ${path.relative(process.cwd(), filePath)}`);

        // Check for proper HTML structure
        if (!$('html').length) {
            errors.push(`${filePath}: Missing <html> tag`);
        }

        if (!$('head').length) {
            errors.push(`${filePath}: Missing <head> tag`);
        }

        if (!$('body').length) {
            errors.push(`${filePath}: Missing <body> tag`);
        }

        // Check for proper title
        if (!$('title').length) {
            warnings.push(`${filePath}: Missing <title> tag`);
        }

        // Check for proper meta viewport
        if (!$('meta[name="viewport"]').length) {
            warnings.push(`${filePath}: Missing viewport meta tag`);
        }

        // Check for proper charset
        if (!$('meta[charset]').length && !$('meta[http-equiv="Content-Type"]').length) {
            warnings.push(`${filePath}: Missing charset meta tag`);
        }

        // Check for proper GOV.UK classes
        const govukClasses = ['govuk-template', 'govuk-header', 'govuk-main-wrapper', 'govuk-width-container'];
        govukClasses.forEach(className => {
            if (!$(`.${className}`).length && !$(`[class*="${className}"]`).length) {
                warnings.push(`${filePath}: Missing GOV.UK class: ${className}`);
            }
        });

        // Check for proper indentation (basic check)
        const lines = content.split('\n');
        lines.forEach((line, index) => {
            if (line.trim() && !line.startsWith(' ') && !line.startsWith('\t') &&
                !line.startsWith('<!DOCTYPE') && !line.startsWith('<html') &&
                !line.startsWith('</html>') && !line.startsWith('{%') &&
                !line.startsWith('{{') && !line.startsWith('{#') &&
                !line.startsWith('<!--') && !line.startsWith('-->')) {
                // This is a basic check - might need refinement
                if (line.includes('<') && line.includes('>')) {
                    warnings.push(`${filePath}:${index + 1}: Possible indentation issue`);
                }
            }
        });

    } catch (error) {
        errors.push(`${filePath}: Error reading file - ${error.message}`);
    }
}

function checkCssFile(filePath) {
    try {
        const content = fs.readFileSync(filePath, 'utf8');
        console.log(`🔍 Checking: ${path.relative(process.cwd(), filePath)}`);

        // Check for basic CSS formatting
        const lines = content.split('\n');
        let braceCount = 0;

        lines.forEach((line, index) => {
            const trimmedLine = line.trim();

            // Count braces
            braceCount += (trimmedLine.match(/{/g) || []).length;
            braceCount -= (trimmedLine.match(/}/g) || []).length;

            // Check for missing semicolons
            if (trimmedLine && !trimmedLine.endsWith('{') && !trimmedLine.endsWith('}') &&
                !trimmedLine.endsWith(';') && !trimmedLine.startsWith('/*') &&
                !trimmedLine.startsWith('*') && !trimmedLine.startsWith('*/') &&
                !trimmedLine.includes('@import') && !trimmedLine.includes('@media') &&
                !trimmedLine.includes('@keyframes') && !trimmedLine.includes('@font-face')) {
                if (trimmedLine.includes(':') && !trimmedLine.includes('{')) {
                    warnings.push(`${filePath}:${index + 1}: Possible missing semicolon`);
                }
            }
        });

        if (braceCount !== 0) {
            errors.push(`${filePath}: Unmatched braces detected`);
        }

    } catch (error) {
        errors.push(`${filePath}: Error reading file - ${error.message}`);
    }
}

function walkDir(dir, fileTypes) {
    const files = fs.readdirSync(dir);

    files.forEach(file => {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);

        if (stat.isDirectory()) {
            walkDir(filePath, fileTypes);
        } else if (fileTypes.some(type => file.endsWith(type))) {
            if (file.endsWith('.html')) {
                checkHtmlFile(filePath);
            } else if (file.endsWith('.css')) {
                checkCssFile(filePath);
            }
        }
    });
}

function main() {
    console.log('🔍 Starting linting checks...\n');

    // Check views directory
    if (fs.existsSync(VIEWS_DIR)) {
        console.log('📁 Checking views directory...');
        walkDir(VIEWS_DIR, ['.html']);
    }

    // Check public directory
    if (fs.existsSync(PUBLIC_DIR)) {
        console.log('\n📁 Checking public directory...');
        walkDir(PUBLIC_DIR, ['.css', '.html']);
    }

    // Report results
    console.log('\n📊 Linting Results:');

    if (errors.length === 0 && warnings.length === 0) {
        console.log('✅ No issues found!');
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