const express = require('express');
const os = require('os');

const app = express();

const PORT = process.env.PORT || 3000;
const VERSION = process.env.APP_VERSION || '1.0.0';

app.get('/', (req, res) => {
    res.send(`
        <html>
        <head>
            <title>DevOps CI/CD Demo</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    margin: 40px;
                }
                .container {
                    padding: 20px;
                    border: 1px solid #ddd;
                    border-radius: 10px;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>🚀 DevOps CI/CD Demo Application</h1>

                <h3>Deployment Details</h3>

                <p><strong>Application Version:</strong> ${VERSION}</p>
                <p><strong>Hostname:</strong> ${os.hostname()}</p>
                <p><strong>Server Time:</strong> ${new Date()}</p>

                <h3>Pipeline Features</h3>
                <ul>
                    <li>GitHub Webhook Trigger</li>
                    <li>Jenkins Pipeline</li>
                    <li>Docker Build</li>
                    <li>Trivy Security Scan</li>
                    <li>Automatic Deployment</li>
                    <li>Build Versioning</li>
                </ul>

                <p>Deployment Successful ✅</p>
            </div>
        </body>
        </html>
    `);
});

app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'UP',
        version: VERSION,
        hostname: os.hostname()
    });
});

app.listen(PORT, () => {
    console.log(`Application running on port ${PORT}`);
});
