#!/usr/bin/env node

/**
 * 🛡️ Baseline Guard GitHub App
 * Automated web feature compliance checking for GitHub repositories
 */

const { App } = require('@octokit/app');
const { createProbot } = require('probot');
const { BaselineGuardBot } = require('./src/bot');
const { WebDashboard } = require('./src/dashboard');
const express = require('express');
const path = require('path');

// Configuration
const config = {
    appId: process.env.GITHUB_APP_ID,
    privateKey: process.env.GITHUB_PRIVATE_KEY,
    webhookSecret: process.env.GITHUB_WEBHOOK_SECRET,
    port: process.env.PORT || 3000,
    baselineTarget: process.env.BASELINE_TARGET || 'widely-available'
};

// Validate required environment variables
if (!config.appId || !config.privateKey || !config.webhookSecret) {
    console.error('❌ Missing required environment variables:');
    console.error('   GITHUB_APP_ID, GITHUB_PRIVATE_KEY, GITHUB_WEBHOOK_SECRET');
    process.exit(1);
}

async function main() {
    console.log('🛡️ Starting Baseline Guard GitHub App...');

    // Create Express app
    const app = express();
    
    // Serve static files for dashboard
    app.use('/static', express.static(path.join(__dirname, 'public')));
    
    // Create Probot app
    const probot = createProbot({
        appId: config.appId,
        privateKey: config.privateKey,
        secret: config.webhookSecret
    });

    // Initialize Baseline Guard bot
    const baselineBot = new BaselineGuardBot(config);
    probot.load(baselineBot.register.bind(baselineBot));

    // Initialize web dashboard
    const dashboard = new WebDashboard();
    dashboard.register(app);

    // Health check endpoint
    app.get('/health', (req, res) => {
        res.json({
            status: 'healthy',
            app: 'baseline-guard-github-app',
            version: require('./package.json').version,
            timestamp: new Date().toISOString()
        });
    });

    // Root endpoint
    app.get('/', (req, res) => {
        res.send(`
            <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 800px; margin: 50px auto; padding: 40px; text-align: center; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border-radius: 12px;">
                <div style="font-size: 64px; margin-bottom: 24px;">🛡️</div>
                <h1 style="margin: 0 0 24px 0; font-size: 48px;">Baseline Guard</h1>
                <p style="font-size: 20px; margin-bottom: 32px; opacity: 0.9;">Automated web feature compliance checking for GitHub repositories</p>
                <div style="display: flex; gap: 16px; justify-content: center; flex-wrap: wrap;">
                    <a href="/dashboard" style="background: rgba(255,255,255,0.2); color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px; backdrop-filter: blur(10px);">📊 Dashboard</a>
                    <a href="https://github.com/apps/baseline-guard" style="background: rgba(255,255,255,0.2); color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px; backdrop-filter: blur(10px);">🚀 Install App</a>
                    <a href="/docs" style="background: rgba(255,255,255,0.2); color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px; backdrop-filter: blur(10px);">📚 Documentation</a>
                </div>
            </div>
        `);
    });

    // API endpoints
    app.post('/api/scan', express.json(), async (req, res) => {
        try {
            const { owner, repo, ref = 'main' } = req.body;
            
            if (!owner || !repo) {
                return res.status(400).json({ error: 'Missing owner or repo' });
            }

            const result = await baselineBot.triggerManualScan(owner, repo, ref);
            res.json(result);
            
        } catch (error) {
            console.error('Manual scan failed:', error);
            res.status(500).json({ error: 'Scan failed', details: error.message });
        }
    });

    app.get('/api/reports/:reportId', async (req, res) => {
        try {
            const { reportId } = req.params;
            const report = await baselineBot.getReport(reportId);
            
            if (!report) {
                return res.status(404).json({ error: 'Report not found' });
            }
            
            res.json(report);
            
        } catch (error) {
            console.error('Failed to retrieve report:', error);
            res.status(500).json({ error: 'Failed to retrieve report' });
        }
    });

    app.get('/api/status/:owner/:repo', async (req, res) => {
        try {
            const { owner, repo } = req.params;
            const status = await baselineBot.getRepositoryStatus(owner, repo);
            res.json(status);
            
        } catch (error) {
            console.error('Failed to get repository status:', error);
            res.status(500).json({ error: 'Failed to get repository status' });
        }
    });

    // Start server
    const server = app.listen(config.port, () => {
        console.log(`🚀 Baseline Guard GitHub App running on port ${config.port}`);
        console.log(`📊 Dashboard: http://localhost:${config.port}/dashboard`);
        console.log(`⚡ API: http://localhost:${config.port}/api`);
        console.log(`🎯 Target: ${config.baselineTarget}`);
    });

    // Graceful shutdown
    process.on('SIGTERM', () => {
        console.log('🛑 Received SIGTERM, shutting down gracefully...');
        server.close(() => {
            console.log('✅ Server closed successfully');
            process.exit(0);
        });
    });

    process.on('SIGINT', () => {
        console.log('🛑 Received SIGINT, shutting down gracefully...');
        server.close(() => {
            console.log('✅ Server closed successfully');
            process.exit(0);
        });
    });
}

// Error handling
process.on('unhandledRejection', (reason, promise) => {
    console.error('❌ Unhandled Rejection at:', promise, 'reason:', reason);
});

process.on('uncaughtException', (error) => {
    console.error('❌ Uncaught Exception:', error);
    process.exit(1);
});

// Start the application
main().catch((error) => {
    console.error('❌ Failed to start Baseline Guard GitHub App:', error);
    process.exit(1);
});