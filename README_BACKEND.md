# BorrowBox Backend Setup Guide

## Overview
BorrowBox now has a full backend server with secure authentication, API endpoints, and persistent data storage.

## Features
- ✅ Secure password hashing with bcrypt
- ✅ JWT token-based authentication
- ✅ RESTful API endpoints
- ✅ JSON file-based database (easy to migrate to MongoDB/PostgreSQL later)
- ✅ CORS enabled for frontend communication
- ✅ User registration and login
- ✅ CRUD operations for items and requests
- ✅ Authorization (users can only modify their own items/requests)

## Installation

1. **Install Node.js** (if not already installed)
   - Download from https://nodejs.org/
   - Version 14 or higher recommended

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start the Server**
   ```bash
   npm start
   ```
   
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

4. **Access the Application**
   - Frontend: http://localhost:3000
   - API: http://localhost:3000/api

## Project Structure

```
BorrowBox/
├── server.js          # Express server and API routes
├── api.js             # Frontend API client
├── script.js          # Frontend JavaScript (updated to use API)
├── package.json       # Node.js dependencies
├── data/              # JSON database files (auto-created)
│   ├── users.json
│   ├── items.json
│   └── requests.json
└── [HTML/CSS files]
```

## API Endpoints

### Authentication
- `POST /api/register` - Register new user
- `POST /api/login` - Login user
- `GET /api/me` - Get current user (requires auth)

### Items
- `GET /api/items` - Get all items
- `GET /api/items/:id` - Get single item
- `POST /api/items` - Create item (requires auth)
- `PUT /api/items/:id` - Update item (requires auth, owner only)
- `DELETE /api/items/:id` - Delete item (requires auth, owner only)

### Requests
- `GET /api/requests` - Get all requests
- `GET /api/requests/:id` - Get single request
- `POST /api/requests` - Create request (requires auth)
- `DELETE /api/requests/:id` - Delete request (requires auth, requester only)

## Environment Variables

Create a `.env` file (optional) for production:
```
PORT=3000
JWT_SECRET=your-super-secret-key-change-this-in-production
```

## Security Features

1. **Password Hashing**: All passwords are hashed using bcrypt before storage
2. **JWT Tokens**: Secure token-based authentication
3. **Authorization**: Users can only modify their own items/requests
4. **Input Validation**: Server validates all inputs

## Database

Currently uses JSON files in the `data/` directory. This is perfect for development and small deployments. For production, consider migrating to:
- MongoDB
- PostgreSQL
- MySQL

## Frontend Changes

The frontend (`script.js`) has been updated to:
- Use API calls instead of localStorage
- Handle authentication tokens
- Make async API requests
- Display error messages

## Troubleshooting

1. **Port already in use**: Change PORT in server.js or .env
2. **CORS errors**: Make sure server.js has CORS enabled (already configured)
3. **API not working**: Check browser console for errors, verify server is running
4. **Authentication issues**: Clear browser localStorage and try logging in again

## Next Steps

- Add email verification
- Implement password reset
- Add file upload for item images
- Migrate to MongoDB/PostgreSQL
- Add rate limiting
- Implement real-time notifications
- Add messaging system

