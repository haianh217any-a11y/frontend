# API Documentation - Workflow System

## Base URL

- Development: `http://localhost:8081/api`
- Production: `https://your-domain.com/api`

## Endpoints

### 1. Get All Workflow Steps

```
GET /api/workflow/steps
```

**Response:**

```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "Tiếp nhận và tư vấn",
      "description": "Tiếp nhận yêu cầu từ khách hàng...",
      "imageUrl": "https://api.builder.io/...",
      "status": "pending",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ],
  "message": "Workflow steps retrieved successfully"
}
```

### 2. Get Specific Workflow Step

```
GET /api/workflow/steps/:id
```

**Parameters:**

- `id` (number): Step ID

**Response:**

```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Tiếp nhận và tư vấn",
    "description": "Tiếp nhận yêu cầu từ khách hàng...",
    "imageUrl": "https://api.builder.io/...",
    "status": "pending",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  },
  "message": "Workflow step retrieved successfully"
}
```

### 3. Update Step Status

```
PUT /api/workflow/steps/:id/status
```

**Parameters:**

- `id` (number): Step ID

**Body:**

```json
{
  "status": "in_progress", // "pending" | "in_progress" | "completed"
  "userId": "user123" // optional
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Tiếp nhận và tư vấn",
    "description": "Tiếp nhận yêu cầu từ khách hàng...",
    "imageUrl": "https://api.builder.io/...",
    "status": "in_progress",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T12:00:00.000Z"
  },
  "message": "Step status updated successfully"
}
```

### 4. Get User Progress

```
GET /api/workflow/progress/:userId
```

**Parameters:**

- `userId` (string): User ID (defaults to 'default' if not provided)

**Response:**

```json
{
  "success": true,
  "data": {
    "userId": "user123",
    "currentStepId": 2,
    "completedSteps": [1],
    "startedAt": "2024-01-01T00:00:00.000Z",
    "lastActivity": "2024-01-01T12:00:00.000Z"
  },
  "message": "Progress retrieved successfully"
}
```

### 5. Update User Progress

```
POST /api/workflow/progress
```

**Body:**

```json
{
  "userId": "user123", // optional, defaults to 'default'
  "currentStepId": 2,
  "completedSteps": [1] // optional
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "userId": "user123",
    "currentStepId": 2,
    "completedSteps": [1],
    "startedAt": "2024-01-01T00:00:00.000Z",
    "lastActivity": "2024-01-01T12:00:00.000Z"
  },
  "message": "Progress updated successfully"
}
```

### 6. Lovable Integration

```
POST /api/workflow/lovable-integration
```

**Body:**

```json
{
  "action": "sync_progress", // "sync_progress" | "get_status" | "update_step"
  "userId": "user123", // optional
  "data": {} // additional data for specific actions
}
```

**Response (sync_progress):**

```json
{
  "success": true,
  "data": {
    "currentStep": 2,
    "completedSteps": [1],
    "totalSteps": 5,
    "lastActivity": "2024-01-01T12:00:00.000Z"
  },
  "message": "Progress synced successfully"
}
```

**Response (get_status):**

```json
{
  "success": true,
  "data": {
    "steps": [
      {
        "id": 1,
        "title": "Tiếp nhận và tư vấn",
        "status": "completed"
      }
    ],
    "userProgress": {
      "userId": "user123",
      "currentStepId": 2,
      "completedSteps": [1],
      "startedAt": "2024-01-01T00:00:00.000Z",
      "lastActivity": "2024-01-01T12:00:00.000Z"
    }
  },
  "message": "Status retrieved successfully"
}
```

## CORS Configuration

The API supports cross-origin requests from:

- `http://localhost:3000`
- `http://localhost:8080`
- `https://lovable.dev`
- `*.lovable.dev`
- `*.projects.builder.codes`

## Usage Examples

### JavaScript/TypeScript (Fetch API)

```javascript
// Get all workflow steps
const getSteps = async () => {
  const response = await fetch("http://localhost:8081/api/workflow/steps");
  const data = await response.json();
  return data;
};

// Update step status
const updateStepStatus = async (stepId, status) => {
  const response = await fetch(
    `http://localhost:8081/api/workflow/steps/${stepId}/status`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status, userId: "user123" }),
    },
  );
  const data = await response.json();
  return data;
};

// Sync with Lovable
const syncWithLovable = async (userId) => {
  const response = await fetch(
    "http://localhost:8081/api/workflow/lovable-integration",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        action: "sync_progress",
        userId: userId,
      }),
    },
  );
  const data = await response.json();
  return data;
};
```

### cURL Examples

```bash
# Get all workflow steps
curl -X GET "http://localhost:8081/api/workflow/steps"

# Update step status
curl -X PUT "http://localhost:8081/api/workflow/steps/1/status" \
  -H "Content-Type: application/json" \
  -d '{"status": "in_progress", "userId": "user123"}'

# Sync with Lovable
curl -X POST "http://localhost:8081/api/workflow/lovable-integration" \
  -H "Content-Type: application/json" \
  -d '{"action": "sync_progress", "userId": "user123"}'
```

## Integration with Lovable Project

To integrate with your Lovable project at `https://lovable.dev/projects/abfbaa3f-2f6a-43db-98a1-ef0eb7a2b109`:

1. **Call the sync endpoint** from your Lovable project to get current workflow progress
2. **Use the update endpoints** to modify workflow state from Lovable
3. **Use webhooks** or polling to keep both systems in sync

The `/api/workflow/lovable-integration` endpoint is specifically designed for this integration and provides all necessary data exchange capabilities.
