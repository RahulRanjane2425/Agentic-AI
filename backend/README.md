# Real-Time Policy Monitoring Backend

A FastAPI-based backend system for monitoring regulatory website changes in real-time.

## Features

- ✅ Real-time website monitoring
- ✅ Content change detection using SHA256 hashing
- ✅ Version history tracking with timestamps
- ✅ In-memory storage (no database required)
- ✅ CORS support for frontend integration
- ✅ Comprehensive error handling
- ✅ RESTful API endpoints

## Installation

### Prerequisites

- Python 3.8+
- pip

### Setup Steps

1. **Install dependencies:**

   ```bash
   pip install -r requirements.txt
   ```

2. **Run the backend:**

   ```bash
   uvicorn main:app --reload
   ```

   The API will be available at `http://127.0.0.1:8000`

## API Endpoints

### 1. Health Check

```
GET /
```

Returns API status and health information.

**Response:**

```json
{
  "status": "running",
  "message": "Policy Monitoring API is active",
  "timestamp": "2024-01-15T10:30:00",
  "version": "1.0.0"
}
```

---

### 2. Monitor URL

```
POST /monitor
```

Fetches content from a URL and monitors it for changes.

**Request Body:**

```json
{
  "url": "https://example.com/policy"
}
```

**Response:**

```json
{
  "success": true,
  "message": "URL monitored successfully",
  "url": "https://example.com/policy",
  "is_new_version": true,
  "hash": "abc123...",
  "timestamp": "2024-01-15T10:30:00"
}
```

**Error Responses:**

- `400`: Invalid URL format
- `400`: Failed to fetch content
- `500`: Hash computation error

---

### 3. Get All Monitored URLs

```
GET /urls
```

Returns list of all monitored URLs with summary information.

**Response:**

```json
[
  {
    "url": "https://example.com/policy",
    "created_at": "2024-01-15T10:00:00",
    "version_count": 3,
    "latest_hash": "abc123...",
    "latest_timestamp": "2024-01-15T10:30:00"
  }
]
```

---

### 4. Get Version History

```
GET /history/{url}
```

Retrieves complete version history for a specific URL.

**Parameters:**

- `url` (path): The monitored URL

**Response:**

```json
{
  "url": "https://example.com/policy",
  "history": [
    {
      "content": "Policy text...",
      "hash": "abc123...",
      "timestamp": "2024-01-15T10:00:00"
    },
    {
      "content": "Updated policy text...",
      "hash": "def456...",
      "timestamp": "2024-01-15T10:30:00"
    }
  ],
  "total_versions": 2
}
```

**Error Responses:**

- `404`: URL not found in monitoring list

---

### 5. Delete Monitored URL

```
DELETE /monitor
```

Removes a URL from monitoring and deletes all its history.

**Request Body:**

```json
{
  "url": "https://example.com/policy"
}
```

**Response:**

```json
{
  "success": true,
  "message": "Successfully deleted monitoring for: https://example.com/policy",
  "url": "https://example.com/policy",
  "timestamp": "2024-01-15T10:30:00"
}
```

**Error Responses:**

- `404`: URL not found in monitoring list

---

### 6. Get Statistics

```
GET /stats
```

Returns overall monitoring statistics.

**Response:**

```json
{
  "success": true,
  "timestamp": "2024-01-15T10:30:00",
  "total_monitored_urls": 5,
  "total_versions": 12,
  "average_versions_per_url": 2.4
}
```

---

## Project Structure

```
backend/
├── main.py                          # FastAPI application & endpoints
├── scraper.py                       # Web scraping functionality
├── diff_checker.py                  # SHA256 hashing & change detection
├── database.py                      # Storage reference
├── requirements.txt                 # Python dependencies
│
├── services/
│   ├── __init__.py
│   └── storage_service.py          # In-memory storage implementation
│
└── utils/
    ├── __init__.py
    └── text_cleaner.py             # HTML parsing & text cleaning
```

## CORS Configuration

The backend is configured to accept requests from:

- `http://localhost:5173` (Vite dev server)
- `http://localhost:3000` (Standard React dev server)

To add more origins, edit `main.py` CORS configuration.

## Frontend Integration

### Using fetch():

```javascript
// Monitor a URL
const response = await fetch("http://127.0.0.1:8000/monitor", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ url: "https://example.com/policy" }),
});

const data = await response.json();
```

### Using axios:

```javascript
import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

// Monitor a URL
await api.post("/monitor", { url: "https://example.com/policy" });

// Get all monitored URLs
const urls = await api.get("/urls");

// Get history
const history = await api.get(
  `/history/${encodeURIComponent("https://example.com/policy")}`,
);
```

## How It Works

1. **URL Monitoring**: When you POST to `/monitor` with a URL, the backend:
   - Validates the URL format
   - Fetches the webpage content
   - Extracts readable text (removes HTML, scripts, navigation)
   - Computes SHA256 hash

2. **Change Detection**:
   - Compares new hash with previous hash
   - Only stores new version if content changed
   - Maintains complete version history with timestamps

3. **Storage**:
   - All data stored in-memory (Python dictionaries)
   - Data persists during server uptime
   - Resets when server restarts

## Development

### View API Documentation

- Swagger UI: `http://127.0.0.1:8000/docs`
- ReDoc: `http://127.0.0.1:8000/redoc`

### Hot Reload

The `--reload` flag enables automatic restart on code changes during development.

### Debugging

Enable debug logging by checking terminal output when requests are made.

## Limitations

- **In-memory storage**: Data resets when server restarts
- **Single process**: Not suitable for multi-worker deployments (use a database for production)
- **No authentication**: Add JWT/OAuth for production
- **No rate limiting**: Add rate limiting middleware for production

## Future Enhancements

- Add database support (PostgreSQL, MongoDB)
- Implement authentication
- Add email notifications for changes
- Implement background jobs for periodic monitoring
- Add webhook support
- Database persistence
- Advanced filtering and search

## License

MIT
