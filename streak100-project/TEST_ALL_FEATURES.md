# 🧪 Complete Feature Testing Guide

This guide will help you verify that ALL features in Streak100 are working properly.

## ✅ Pre-Test Checklist

Before testing, ensure:
- [ ] Backend running on http://localhost:5001
- [ ] Frontend running on http://localhost:5174
- [ ] Supabase database connected
- [ ] Browser DevTools open (F12)

## 🔐 1. Authentication Features

### Register New User
- [ ] Go to http://localhost:5174
- [ ] Click "Register" tab
- [ ] Enter username (min 3 chars)
- [ ] Enter valid email
- [ ] Enter password (min 6 chars)
- [ ] Click "Create Account"
- [ ] ✅ Should see success message
- [ ] ✅ Should switch to login tab
- [ ] ✅ Check Network tab: POST to /api/auth/register (201)

### Login
- [ ] Enter registered email
- [ ] Enter correct password
- [ ] Click "Sign In"
- [ ] ✅ Should redirect to dashboard
- [ ] ✅ Check localStorage: token should be saved
- [ ] ✅ Check Network tab: POST to /api/auth/login (200)

### Wrong Password
- [ ] Enter registered email
- [ ] Enter wrong password
- [ ] Click "Sign In"
- [ ] ❌ Should show "Invalid credentials" error
- [ ] ❌ Should NOT login

### Demo Account
- [ ] Click "Try Demo Account"
- [ ] ✅ Should login instantly
- [ ] ✅ Should see mock data
- [ ] ✅ No API calls made

## 🏠 2. Dashboard Features

### Stats Display
- [ ] Check XP level bar shows correctly
- [ ] Check stats grid shows: Active, Done, Streak, Badges
- [ ] Check numbers are displayed
- [ ] ✅ All stats visible

### Active Challenges
- [ ] Check challenge cards display
- [ ] Check progress rings show percentage
- [ ] Check "Check In" button visible
- [ ] Check 🔴 Live badge on running challenges
- [ ] ✅ Challenges load from API

### Badge Showcase
- [ ] Check badges row displays
- [ ] Check badge icons and names
- [ ] ✅ Badges visible

## 🗺️ 3. Explore Features

### Browse Challenges
- [ ] Click "Explore" in bottom nav
- [ ] Check challenges list loads
- [ ] Check challenge cards show:
  - Title, emoji, category
  - Participant count
  - Deadline countdown
  - Mode (solo/competitive)
- [ ] ✅ Challenges display correctly

### Search
- [ ] Enter search term in search bar
- [ ] Check results filter
- [ ] ✅ Search works

### Filter by Category
- [ ] Click category filters (All, Fitness, Learning, etc.)
- [ ] Check challenges filter by category
- [ ] ✅ Category filter works

### Filter by Mode
- [ ] Click mode filters (All, Solo, Competitive)
- [ ] Check challenges filter by mode
- [ ] ✅ Mode filter works

### Sort
- [ ] Try "Popular" sort
- [ ] Try "Newest" sort
- [ ] Try "Ending Soon" sort
- [ ] ✅ Sorting works

### Join Challenge
- [ ] Click on a challenge card
- [ ] Click "Join Challenge" button
- [ ] ✅ Should join successfully
- [ ] ✅ Check Network: POST to /api/challenges/:id/join

## 🎯 4. Challenge Detail Features

### View Challenge
- [ ] Click on a challenge
- [ ] Check challenge details display:
  - Title, description, emoji
  - Creator info
  - Progress ring
  - Stats (Day, Streak, Days Left)
  - Participant count
- [ ] ✅ All details visible

### Tabs
- [ ] Click "Chat" tab
- [ ] Click "Leaderboard" tab
- [ ] Click "AI Coach" tab
- [ ] ✅ All tabs work

### Check-In
- [ ] Click "Check In Today" button
- [ ] If GPS required: Allow location
- [ ] ✅ Should check in successfully
- [ ] ✅ Progress should increase
- [ ] ✅ Check Network: POST to /api/challenges/:id/checkin

### Leaderboard
- [ ] Go to Leaderboard tab
- [ ] Check participants list
- [ ] Check ranking order
- [ ] Check progress and streak display
- [ ] ✅ Leaderboard loads

### Group Chat
- [ ] Go to Chat tab
- [ ] Type a message
- [ ] Click send
- [ ] ✅ Message should appear
- [ ] ✅ Check Network: POST to /api/challenges/:id/chat

### Like Message
- [ ] Click heart icon on a message
- [ ] ✅ Like count should increase
- [ ] ✅ Check Network: PUT to /api/challenges/:id/chat/:msgId/like

### Reply to Message
- [ ] Click reply icon on a message
- [ ] Type reply
- [ ] Send
- [ ] ✅ Reply should show with context

### AI Coach
- [ ] Go to AI Coach tab
- [ ] Check tips display for category
- [ ] ✅ Tips visible

### Live Timer (if creator)
- [ ] If you created the challenge
- [ ] Click "Start Live Now"
- [ ] ✅ Timer should start
- [ ] ✅ All participants see timer

### Edit Challenge (if creator)
- [ ] If you created the challenge
- [ ] Click edit icon
- [ ] Modify details
- [ ] Save
- [ ] ✅ Changes should save
- [ ] ✅ Check Network: PUT to /api/challenges/:id

## 👥 5. Friends Features

### View Friends List
- [ ] Click "Friends" in bottom nav
- [ ] Check friends list displays
- [ ] Check online/offline indicators
- [ ] ✅ Friends load from API

### Search Users
- [ ] Type in search bar
- [ ] Check user results appear
- [ ] ✅ Search works
- [ ] ✅ Check Network: GET to /api/friends/search

### Send Friend Request
- [ ] Search for a user
- [ ] Click "Add Friend"
- [ ] ✅ Request should send
- [ ] ✅ Check Network: POST to /api/friends/request/:userId

### View Friend Requests
- [ ] Click "Requests" tab
- [ ] Check pending requests display
- [ ] ✅ Requests visible

### Accept Request
- [ ] Click "Accept" on a request
- [ ] ✅ Should add to friends list
- [ ] ✅ Check Network: PUT to /api/friends/request/:id/accept

### Reject Request
- [ ] Click "Ignore" on a request
- [ ] ✅ Should remove from requests
- [ ] ✅ Check Network: PUT to /api/friends/request/:id/reject

## 💬 6. Messages Features

### View Conversations
- [ ] Click "Messages" in bottom nav
- [ ] Check conversation list displays
- [ ] Check unread badges
- [ ] ✅ Conversations load

### Open Chat
- [ ] Click on a conversation
- [ ] Check message history loads
- [ ] ✅ Messages display

### Send Message
- [ ] Type a message
- [ ] Click send
- [ ] ✅ Message should appear
- [ ] ✅ Check Network: POST to /api/messages/:friendId

### Typing Indicator
- [ ] Start typing
- [ ] ✅ Should show "typing..." (if implemented)

### Read Receipts
- [ ] Send a message
- [ ] ✅ Should show ✓ (sent)
- [ ] ✅ Should show ✓✓ (read) when friend reads

### Mark as Read
- [ ] Open unread message
- [ ] ✅ Should mark as read
- [ ] ✅ Check Network: PUT to /api/messages/:id/read

## 👤 7. Profile Features

### View Profile
- [ ] Click "Profile" in bottom nav
- [ ] Check profile displays:
  - Avatar
  - Username, email
  - Level and XP bar
  - Stats grid
  - Badges
- [ ] ✅ All info visible

### Stats Tab
- [ ] Click "Stats" tab
- [ ] Check stats display
- [ ] ✅ Stats visible

### Badges Tab
- [ ] Click "Badges" tab
- [ ] Check badges grid
- [ ] ✅ Badges display

### Calendar Tab
- [ ] Click "Calendar" tab
- [ ] Check calendar displays
- [ ] Check check-in days highlighted
- [ ] ✅ Calendar works

### Reminders Tab
- [ ] Click "Reminders" tab
- [ ] Check reminder list
- [ ] ✅ Reminders display

### Settings Tab
- [ ] Click "Settings" tab
- [ ] Check settings options
- [ ] ✅ Settings visible

## ➕ 8. Create Challenge Features

### Open Create Modal
- [ ] Click "+" button in bottom nav
- [ ] ✅ Modal should open

### Fill Form
- [ ] Enter title
- [ ] Enter description
- [ ] Select emoji
- [ ] Select category
- [ ] Select mode (solo/competitive)
- [ ] Select visibility (public/private)
- [ ] Set duration (slider)
- [ ] Set reminder time
- [ ] ✅ All fields work

### Duration Presets
- [ ] Click preset buttons (7, 14, 21, 30, 60, 100, 180, 365)
- [ ] ✅ Slider should update

### Start Mode
- [ ] Select "Start Now"
- [ ] Select "Schedule"
- [ ] If scheduled: Pick date/time
- [ ] ✅ Both modes work

### Create Challenge
- [ ] Click "Create Challenge"
- [ ] ✅ Should create successfully
- [ ] ✅ Should appear in dashboard
- [ ] ✅ Check Network: POST to /api/challenges

## 📱 9. Responsive Design

### Mobile View (< 768px)
- [ ] Resize browser to mobile width
- [ ] Check bottom nav displays
- [ ] Check single column layout
- [ ] Check cards stack vertically
- [ ] Check buttons are tappable
- [ ] ✅ Mobile layout works

### Tablet View (768px - 1024px)
- [ ] Resize to tablet width
- [ ] Check 2-column layout
- [ ] ✅ Tablet layout works

### Desktop View (> 1024px)
- [ ] Resize to desktop width
- [ ] Check 3-4 column layout
- [ ] Check hover effects
- [ ] ✅ Desktop layout works

### Landscape Mobile
- [ ] Rotate device/browser to landscape
- [ ] Check layout adjusts
- [ ] ✅ Landscape works

## 🔔 10. Notifications & Toasts

### Toast Messages
- [ ] Perform actions (check-in, send message, etc.)
- [ ] ✅ Toast notifications appear
- [ ] ✅ Auto-dismiss after 2-3 seconds

### Reminder Banner
- [ ] Wait for reminder time
- [ ] ✅ Banner should appear if not checked in

## 🎨 11. UI/UX Features

### Animations
- [ ] Check fade-in animations on page load
- [ ] Check progress ring animations
- [ ] Check button hover effects (desktop)
- [ ] ✅ Animations smooth

### Loading States
- [ ] Check loading indicators during API calls
- [ ] ✅ Loading states display

### Error Handling
- [ ] Try actions with network offline
- [ ] ✅ Error messages display

### Empty States
- [ ] Check empty challenge list
- [ ] Check empty friends list
- [ ] Check empty messages
- [ ] ✅ Empty states show helpful messages

## 🔒 12. Security Features

### JWT Token
- [ ] Login
- [ ] Check localStorage has token
- [ ] Check token sent in API requests (Network tab)
- [ ] ✅ Token working

### Protected Routes
- [ ] Try accessing API without token
- [ ] ✅ Should return 401 Unauthorized

### Password Validation
- [ ] Try short password (< 6 chars)
- [ ] ✅ Should show error

### Input Validation
- [ ] Try invalid email
- [ ] Try short username
- [ ] ✅ Validation works

## 🐛 Common Issues to Check

### Issue: Challenges not loading
- [ ] Check backend is running
- [ ] Check Network tab for errors
- [ ] Check console for errors

### Issue: Can't login
- [ ] Check credentials are correct
- [ ] Check backend logs
- [ ] Check token is saved

### Issue: API calls failing
- [ ] Check CORS settings
- [ ] Check API URL is correct
- [ ] Check token is valid

### Issue: UI not responsive
- [ ] Check responsive.css is loaded
- [ ] Check viewport meta tag
- [ ] Check browser zoom level

## 📊 Test Results Summary

Fill this out after testing:

### Working Features ✅
- [ ] Authentication (register, login, logout)
- [ ] Dashboard (stats, challenges, badges)
- [ ] Explore (browse, search, filter, sort)
- [ ] Challenge Detail (view, join, check-in)
- [ ] Leaderboard
- [ ] Group Chat
- [ ] Friends (list, search, requests)
- [ ] Messages (conversations, send, read)
- [ ] Profile (stats, badges, calendar)
- [ ] Create Challenge
- [ ] Responsive Design
- [ ] Notifications

### Issues Found ❌
List any issues:
1. 
2. 
3. 

### Performance
- [ ] Page loads in < 3 seconds
- [ ] API calls respond in < 1 second
- [ ] Animations are smooth (60fps)
- [ ] No console errors

## 🎯 Final Checklist

- [ ] All authentication flows work
- [ ] All CRUD operations work (Create, Read, Update, Delete)
- [ ] All API endpoints respond correctly
- [ ] All UI components display properly
- [ ] Responsive design works on all screen sizes
- [ ] No console errors
- [ ] No network errors
- [ ] JWT authentication working
- [ ] Real-time features work (if implemented)
- [ ] Error handling works

---

## 🚀 If All Tests Pass

Congratulations! Your Streak100 app is fully functional! 🎉

## 🔧 If Tests Fail

1. Check the specific feature in the code
2. Check backend logs for errors
3. Check browser console for errors
4. Check Network tab for failed requests
5. Refer to documentation files for help

---

**Test Date**: _____________
**Tester**: _____________
**Result**: ⬜ Pass ⬜ Fail
**Notes**: _____________
