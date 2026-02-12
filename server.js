// File: server.js
// SMTP Email Tester - Backend Server
// Install dependencies: npm install express nodemailer cors body-parser

const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('.')); // Serve HTML file

// Endpoint untuk testing SMTP connection
app.post('/api/test-smtp', async (req, res) => {
    const { smtpHost, smtpPort, smtpUsername, smtpPassword, useSSL } = req.body;
    
    console.log('Testing SMTP connection...');
    console.log('Host:', smtpHost);
    console.log('Port:', smtpPort);
    console.log('Username:', smtpUsername);
    
    const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: parseInt(smtpPort),
        secure: useSSL, // true for 465, false for other ports
        auth: {
            user: smtpUsername,
            pass: smtpPassword
        },
        tls: {
            rejectUnauthorized: false // For self-signed certificates
        }
    });
    
    try {
        // Verify connection
        await transporter.verify();
        console.log('✅ SMTP connection successful');
        res.json({ 
            success: true, 
            message: 'SMTP connection verified successfully!' 
        });
    } catch (error) {
        console.error('❌ SMTP connection failed:', error.message);
        res.json({ 
            success: false, 
            message: 'SMTP connection failed: ' + error.message 
        });
    }
});

// Endpoint untuk mengirim email
app.post('/api/send-email', async (req, res) => {
    const { 
        smtpHost, 
        smtpPort, 
        smtpUsername, 
        smtpPassword, 
        useSSL,
        from, 
        fromName, 
        to, 
        subject, 
        message 
    } = req.body;
    
    console.log('\n📧 Sending email...');
    console.log('From:', from);
    console.log('To:', to);
    console.log('Subject:', subject);
    
    const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: parseInt(smtpPort),
        secure: useSSL,
        auth: {
            user: smtpUsername,
            pass: smtpPassword
        },
        tls: {
            rejectUnauthorized: false
        }
    });
    
    const mailOptions = {
        from: fromName ? `"${fromName}" <${from}>` : from,
        to: to,
        subject: subject,
        text: message,
        html: message.replace(/\n/g, '<br>')
    };
    
    try {
        const info = await transporter.sendMail(mailOptions);
        console.log('✅ Email sent successfully');
        console.log('Message ID:', info.messageId);
        
        res.json({ 
            success: true, 
            message: 'Email sent successfully!',
            messageId: info.messageId
        });
    } catch (error) {
        console.error('❌ Failed to send email:', error.message);
        res.json({ 
            success: false, 
            message: 'Failed to send email: ' + error.message 
        });
    }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'SMTP Tester Backend is running' });
});

// Start server
app.listen(PORT, () => {
    console.log(`\n🚀 SMTP Email Tester Server`);
    console.log(`📡 Server running on http://localhost:${PORT}`);
    console.log(`📧 API endpoints:`);
    console.log(`   - POST /api/test-smtp - Test SMTP connection`);
    console.log(`   - POST /api/send-email - Send test email`);
    console.log(`\n✨ Ready to test SMTP connections!\n`);
});

module.exports = app;