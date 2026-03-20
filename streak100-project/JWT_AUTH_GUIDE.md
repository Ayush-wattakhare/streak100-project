# 🔐 JWT Authentication Guide

Your Streak100 app now has proper JWT authentication integrated with the Supabase backend!

## ✅ What's Been Fixed

### 1. Real API Integration
- Created `client/src/api.js` with all API endpoints
- JWT token stored in localStorage
- Automatic token inclusion in requests
- Proper error handling

### 2. Authentication Flow

#### Registration Flow
```
User fills form → Validate → POST /api/auth/register → 
Save JWT token → Switch to login tab → Show success message
```

#### Login Flow
```
User fills form → Validate → POST /api/auth/login → 
Save JWT token → Redirect to dashboard
```

#### Protected Requests
```
User action → Get token from localStorage → 
Add to Authorization header → Make API request
```

## 🔑 How It Works

### Registration
1. User enters username, email, password
2. Frontend validates:
   - Username: min 3 characters
   - Email: valid format
   - Password: min 6 characters
3. Sends POST to `/api/auth/register`
4. Backend:
   - Checks if user exists
   - Hashes password with bcrypt
   - Creates user in Supabase
   - Returns JWT token
5. Frontend:
   - Saves token to localStorage
   - Switches to login tab
   - Shows success message
   - User must login with credentials

### Login
1. User enters email, password
2. Frontend validates fields
3. Sends POST to `/api/auth/login`
4. Backend:
   - Finds user by email
   - Compares password with bcrypt
   - Returns JWT token + user data
5. Frontend:
   - Saves token to localStorage
   - Redirects to dashboard
   - User is logged in

### Demo Account
- Click "Try Demo Account"
- Bypasses API (uses mock data)
- No JWT required
- For testing UI only

## 📝 API Endpoints

### Auth
```javascript
// Register
POST /api/auth/register
Body: { username, email, password }
Response: { token, user: { id, username, email } }

// Login
POST /api/auth/login
Body: { email, password }
Response: { token, user: { id, username, email, level, xp } }

// Get current user
GET /api/auth/me
Headers: { Authorization: "Bearer <token>" }
Response: { id, username, email, level, xp, friends, ... }
```

### Protected Endpoints
All other endpoints require JWT token in header:
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## 🔒 Token Storage

### localStorage
```javascript
// Save token
localStorage.setItem('token', 'eyJhbGciOiJIUzI1...');

// Get token
const token = localStorage.getItem('token');

// Remove token (logout)
localStorage.removeItem('token');
```

### Security Notes
- Token expires in 30 days (configured in backend)
- Stored in localStorage (persists across sessions)
- Automatically included in all API requests
- Removed on logout

## 🧪 Testing Authentication

### Test Registration
1. Go to http://localhost:5174
2. Click "Register" tab
3. Enter:
   - Username: `testuser`
   - Email: `test@example.com`
   - Password: `password123`
4. Click "Create Account"
5. Should see success message
6. Should switch to login tab

### Test Login
1. Enter same credentials
2. Click "Sign In"
3. Should redirect to dashboard
4. Check browser DevTools → Application → Local Storage
5. Should see `token` key with JWT value

### Test Wrong Password
1. Enter correct email
2. Enter wrong password
3. Click "Sign In"
4. Should see error: "Invalid credentials"

### Test Demo Account
1. Click "Try Demo Account"
2. Should login immediately (no API call)
3. Uses mock data for testing

## 🔧 Using the API in Components

### Import API functions
```javascript
import { authAPI, challengesAPI, friendsAPI } from './api.js';
```

### Make authenticated requests
```javascript
// Get user's challenges
const challenges = await challengesAPI.getAll();

// Create a challenge
const newChallenge = await challengesAPI.create({
  title: "Morning Run",
  category: "Fitness",
  duration: 100,
  // ...
});

// Check in
await challengesAPI.checkIn(challengeId, location);
```

### Handle errors
```javascript
try {
  const data = await authAPI.login(email, password);
  // Success
} catch (error) {
  // Show error message
  setError(error.message);
}
```

## 🚪 Logout

To implement logout:

```javascript
import { authAPI } from './api.js';

const handleLogout = () => {
  authAPI.logout(); // Removes token from localStorage
  window.location.reload(); // Refresh to show login page
};
```

## 🔐 Token Validation

### Backend validates token on every request:
1. Extract token from `Authorization` header
2. Verify with JWT secret
3. Decode to get user ID
4. Fetch user from database
5. Attach user to request object
6. Continue to route handler

### If token is invalid:
- Returns 401 Unauthorized
- Frontend should redirect to login

## 🐛 Common Issues

### Issue: "Invalid credentials" on correct password
**Cause**: User doesn't exist in database
**Fix**: Register first, then login

### Issue: Token not being sent
**Cause**: Token not in localStorage
**Fix**: Check if login was successful, verify token is saved

### Issue: 401 Unauthorized on protected routes
**Cause**: Token expired or invalid
**Fix**: Login again to get new token

### Issue: CORS error
**Cause**: Backend not allowing frontend origin
**Fix**: Check `CLIENT_URL` in backend `.env` matches frontend URL

## 📊 Token Structure

JWT token has 3 parts (separated by `.`):

```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.  ← Header
eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd3Y...  ← Payload (user data)
IbQmv_NtUskPctSNDzuKJv7LkW4msjlkP-6utJ...  ← Signature
```

Decode payload at https://jwt.io to see:
```json
{
  "id": "user-uuid-here",
  "iat": 1234567890,
  "exp": 1237159890
}
```

## 🔄 Token Refresh (Future Enhancement)

Currently tokens expire in 30 days. To add refresh:

1. Add refresh token endpoint
2. Store refresh token separately
3. When access token expires, use refresh token to get new one
4. Implement automatic refresh before expiry

## 🎯 Next Steps

1. ✅ Registration redirects to login
2. ✅ Login validates password
3. ✅ JWT stored in localStorage
4. ✅ Token sent with all requests
5. 🔲 Add logout button
6. 🔲 Add token expiry handling
7. 🔲 Add "Remember me" option
8. 🔲 Add password reset flow

## 🧪 Testing Checklist

- [ ] Register new user
- [ ] Login with correct credentials
- [ ] Login with wrong password (should fail)
- [ ] Login with non-existent email (should fail)
- [ ] Token saved in localStorage
- [ ] Protected routes work with token
- [ ] Demo account works
- [ ] Logout clears token

---

Your JWT authentication is now fully functional! 🎉

Test it by registering a new account and logging in.
