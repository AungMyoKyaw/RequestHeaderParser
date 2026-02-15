# Request Header Parser

A simple microservice that parses request headers and returns client information including IP address, preferred language, and software/OS details.

## Features

- Returns client IP address (supports proxies via `x-forwarded-for`)
- Extracts preferred language from `Accept-Language` header
- Parses user-agent string for software/OS information

## API Endpoint

### GET /api/whoami

Returns a JSON object with client header information.

**Example Request:**
```
GET /api/whoami
```

**Example Response:**
```json
{
  "ipaddress": "192.168.1.1",
  "language": "en-US",
  "software": "Macintosh; Intel Mac OS X 10_15_7"
}
```

### Response Fields

| Field | Description |
|-------|-------------|
| `ipaddress` | Client's IP address (from `x-forwarded-for` header or direct connection) |
| `language` | Client's preferred language (first value from `Accept-Language` header) |
| `software` | Client's operating system parsed from `User-Agent` header |

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/aungmyokyaw/RequestHeaderParser.git
   cd RequestHeaderParser
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the server:
   ```bash
   npm start
   ```

## Development

For development with auto-reload on file changes:

```bash
npm run dev
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port number | `8080` |

## Deployment

This project includes a `Procfile` for Heroku deployment:

```bash
# Deploy to Heroku
heroku create
git push heroku master
```

## License

ISC License - see [package.json](package.json) for details.

## Author

Aung Myo Kyaw
