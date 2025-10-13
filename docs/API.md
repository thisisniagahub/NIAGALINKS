# Librelinks API Documentation

## Base URL

```
Production: https://librelinks.vercel.app/api
Development: http://localhost:3000/api
```

## Authentication

Most endpoints require authentication via NextAuth.js session cookies.

## Rate Limiting

- General endpoints: 100 requests per 15 minutes
- Authentication endpoints: 5 requests per 15 minutes
- AI endpoints: 10 requests per minute
- QR generation: 20 requests per minute

## Error Responses

All errors follow this format:

```json
{
  "success": false,
  "error": "Error type",
  "message": "Human readable message",
  "details": [] // Optional, only in development
}
```

## Endpoints

### Links

#### GET /api/links

Get all links for a user.

**Query Parameters:**

- `userId` (string, required): User ID

**Response:**

```json
{
  "success": true,
  "data": [
    {
      "id": "link123",
      "title": "My Website",
      "url": "https://example.com",
      "description": "Personal website",
      "isSocial": false,
      "order": 0,
      "clicks": 42,
      "user": {
        "id": "user123",
        "name": "John Doe",
        "handle": "johndoe"
      }
    }
  ],
  "count": 1
}
```

#### POST /api/links

Create a new link.

**Request Body:**

```json
{
  "title": "My Website",
  "url": "https://example.com",
  "description": "Personal website",
  "isSocial": false,
  "order": 0
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "id": "link123",
    "title": "My Website",
    "url": "https://example.com",
    "userId": "user123",
    "createdAt": "2024-01-01T00:00:00.000Z"
  },
  "message": "Link created successfully"
}
```

#### PUT /api/links

Update link order.

**Request Body:**

```json
{
  "links": [{ "id": "link1" }, { "id": "link2" }]
}
```

### AI Chat

#### POST /api/ai/chat

Chat with AI assistant.

**Request Body:**

```json
{
  "message": "How can I improve my profile?",
  "conversationHistory": [
    {
      "role": "user",
      "content": "Hello"
    },
    {
      "role": "assistant",
      "content": "Hi! How can I help you?"
    }
  ]
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "response": "Here are some ways to improve your profile...",
    "timestamp": "2024-01-01T00:00:00.000Z",
    "context": {
      "linksCount": 5,
      "totalViews": 100
    }
  }
}
```

### QR Codes

#### POST /api/qr/generate

Generate QR code for a link.

**Request Body:**

```json
{
  "linkId": "link123",
  "options": {
    "fgColor": "#000000",
    "bgColor": "#FFFFFF",
    "size": 300,
    "logo": "https://example.com/logo.png"
  }
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "qrCode": {
      "dataUrl": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA...",
      "svg": "<svg>...</svg>",
      "url": "https://librelinks.vercel.app/user?link=link123&qr=true",
      "size": 300
    }
  }
}
```

### Analytics

#### GET /api/analytics/views

Get profile view analytics.

**Query Parameters:**

- `filter` (string): `last_hour`, `last_24_hours`, `last_7_days`, `last_30_days`
- `handle` (string): User handle

#### GET /api/analytics/clicks/[id]

Track link click.

**Path Parameters:**

- `id` (string): Link ID

## Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `405` - Method Not Allowed
- `429` - Too Many Requests
- `500` - Internal Server Error
