const express = require('express');

const port = Number(process.env.PORT) || 8080;
const app = express();

// Serve static files from public directory
app.use('/', express.static('public'));

/**
 * Parse user-agent string to extract OS information
 * @param {string} userAgent - The user-agent header value
 * @returns {string|null} - Formatted software/OS info or null if invalid
 */
function parseUserAgent(userAgent) {
  if (!userAgent) {
    return null;
  }

  const parts = userAgent.split(' ');

  if (parts.length < 4) {
    return userAgent;
  }

  try {
    const osInfo = parts[1].slice(1) + ' ' + parts[2] + ' ' + parts[3].slice(0, -1);
    return osInfo;
  } catch {
    return userAgent;
  }
}

/**
 * Extract client IP address from request
 * @param {object} req - Express request object
 * @returns {string} - Client IP address
 */
function getClientIp(req) {
  return req.headers['x-forwarded-for'] ||
         req.connection?.remoteAddress ||
         req.socket?.remoteAddress ||
         'unknown';
}

// API endpoint to get client header information
app.get('/api/whoami', (req, res) => {
  try {
    const acceptLanguage = req.headers['accept-language'];
    const userAgent = req.headers['user-agent'];

    // Validate required headers
    if (!acceptLanguage || !userAgent) {
      return res.status(400).json({
        error: 'Missing required headers',
        message: 'Accept-Language and User-Agent headers are required'
      });
    }

    const data = {
      ipaddress: getClientIp(req),
      language: acceptLanguage.split(',')[0],
      software: parseUserAgent(userAgent)
    };

    res.json(data);
  } catch (error) {
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to parse request headers'
    });
  }
});

// Redirect all other routes to the API endpoint
app.get('/*', (req, res) => {
  const targetUrl = '//' + req.hostname + '/api/whoami';
  res.redirect(targetUrl);
});

// Start server
app.listen(port, () => {
  console.log(`Request Header Parser listening on port ${port}`);
});
