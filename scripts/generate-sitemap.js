#!/usr/bin/env node

const { SitemapStream, streamToPromise } = require('sitemap');
const { createWriteStream } = require('fs');
const { resolve } = require('path');

// Configuration - use externalURL from environment variables
const BASE_URL = process.env.externalURL || process.env.BASE_URL || 'http://localhost:3020';
const SITEMAP_PATH = resolve(__dirname, '../public/sitemap.xml');

// Define the pages/routes for the sitemap
// This can be extended to automatically detect routes from the application
const pages = [{
        url: '/',
        changefreq: 'weekly',
        priority: 1.0,
        lastmod: new Date().toISOString(),
        title: 'Home'
    },
    {
        url: '/tools-and-templates',
        changefreq: 'monthly',
        priority: 0.9,
        lastmod: new Date().toISOString(),
        title: 'Tools and Templates'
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

async function generateSitemap() {
    try {
        console.log('🚀 Generating sitemap...');
        console.log(`📍 Base URL: ${BASE_URL}`);

        // Check if externalURL is being used
        if (process.env.externalURL) {
            console.log(`🌍 Using external URL from environment: ${process.env.externalURL}`);
        } else if (process.env.BASE_URL) {
            console.log(`🔗 Using BASE_URL from environment: ${process.env.BASE_URL}`);
        } else {
            console.log(`🏠 Using default localhost URL: ${BASE_URL}`);
        }

        // Format the XML for better readability
        const formattedSitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(page => `  <url>
    <loc>${BASE_URL}${page.url}</loc>
    <lastmod>${page.lastmod}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`).join('\n')}
</urlset>`;
    
        // Write to file
        const writeStream = createWriteStream(SITEMAP_PATH);
        writeStream.write(formattedSitemap);
        writeStream.end();

        console.log(`✅ Sitemap generated successfully at: ${SITEMAP_PATH}`);
        console.log(`🌐 Sitemap URL: ${BASE_URL}/sitemap.xml`);
        console.log(`📄 Pages included: ${pages.length}`);
        
        // Log the pages
        pages.forEach(page => {
          console.log(`   - ${page.url} (${page.title}) - priority: ${page.priority}, changefreq: ${page.changefreq}`);
        });

        console.log('\n📋 Sitemap Summary:');
        console.log(`   Total URLs: ${pages.length}`);
        console.log(`   Highest priority: ${Math.max(...pages.map(p => p.priority))}`);
        console.log(`   Lowest priority: ${Math.min(...pages.map(p => p.priority))}`);
        console.log(`   Generated: ${new Date().toLocaleString()}`);

    } catch (error) {
        console.error('❌ Error generating sitemap:', error);
        process.exit(1);
    }
}

// Run the generator
generateSitemap();