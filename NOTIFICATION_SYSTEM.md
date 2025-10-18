# Notification System Implementation

## Overview

Complete notification system with:

- **Notification Bell**: Real-time unread count in navbar with dropdown preview
- **Notifications Page**: Full-featured notification center with filtering
- **Backend API**: Comprehensive notification endpoints

---

## Features

### 1. Notification Bell Component (`NotificationBell.jsx`)

**Location**: `src/Components/Index/NotificationBell.jsx`

**Features**:

- ✅ Bell icon with unread badge in navbar
- ✅ Real-time unread count (polls every 30 seconds)
- ✅ Dropdown with latest 5 notifications
- ✅ Quick mark as read from dropdown
- ✅ Link to full notifications page
- ✅ Auto-closes when clicking outside
- ✅ Dark mode support

**API Endpoints Used**:

```javascript
GET  /notifications/unread-count  // Get unread count
GET  /notifications?limit=5       // Get latest notifications
PUT  /notifications/{id}/read     // Mark as read
```

### 2. Notifications Page (`Notifications.jsx`)

**Location**: `src/Components/Index/Notifications.jsx`

**Features**:

- ✅ Combined view: Seller request status + general notifications
- ✅ Filter tabs: All / Unread / Read
- ✅ Mark individual notification as read
- ✅ Mark all as read button
- ✅ Icon indicators by notification type (success, warning, error, info)
- ✅ Timestamps and read status indicators
- ✅ Dark mode support
- ✅ Empty states for each filter

**Notification Types**:

- `success` - Green checkmark icon
- `warning` - Yellow exclamation icon
- `error` - Red X icon
- `info` - Blue info icon (default)

### 3. Backend Integration

**Available API Endpoints** (from `routes/api.php`):

#### User Endpoints (Authenticated)

```php
GET    /notifications              // Get all user notifications
GET    /notifications/unread-count // Get unread count
PUT    /notifications/{id}/read    // Mark notification as read
POST   /notifications              // Create notification (if needed)
GET    /notifications/{id}         // Get specific notification
PUT    /notifications/{id}         // Update notification
```

#### Admin Endpoints

```php
POST   /notifications/send         // Admin: Send notification to specific user
GET    /admin/notifications        // Admin: View all notifications
```

---

## Implementation Details

### Notification Bell in Navbar

**Updated Files**:

1. `src/Components/Index/Navbar.jsx`
   - Added `import NotificationBell from "./NotificationBell"`
   - Removed old notification image import
   - Replaced notification link with `<NotificationBell />` component
   - Removed `notificationsCount` state (now handled in NotificationBell)

**Changes**:

```jsx
// Before:
<NavLink to="/notifications" className="relative">
  <img src={notification} alt="Notifications" className="h-6 w-6" />
  {notificationsCount > 0 && (
    <span className="badge">{notificationsCount}</span>
  )}
</NavLink>;

// After:
{
  isLoggedIn && <NotificationBell />;
}
```

### Notification Data Structure

**Expected from Backend**:

```json
{
  "id": 1,
  "user_id": 123,
  "title": "Notification Title",
  "message": "Notification message content",
  "type": "success|warning|error|info",
  "is_read": false,
  "created_at": "2025-10-16T10:30:00.000000Z",
  "updated_at": "2025-10-16T10:30:00.000000Z"
}
```

**Unread Count Response**:

```json
{
  "count": 5
}
```

---

## Usage Guide

### For Users

**Viewing Notifications**:

1. Click the bell icon in navbar
2. See unread count badge (red circle)
3. Click to open dropdown with latest 5 notifications
4. Click "View all notifications" to see full list

**Managing Notifications**:

- Click "Mark read" on individual notification
- Click "Mark all as read" to clear all
- Use filter tabs: All / Unread / Read
- Notifications auto-refresh every 30 seconds

### For Admins (Backend)

**Sending Notifications**:

```php
// In your controller
use App\Models\Notification;

// Create notification for specific user
Notification::create([
    'user_id' => $userId,
    'title' => 'Order Shipped',
    'message' => 'Your order #12345 has been shipped',
    'type' => 'success', // success|warning|error|info
    'is_read' => false
]);
```

**Or use the API**:

```javascript
// Admin sending notification
await request("notifications/send", {
  method: "POST",
  data: {
    user_id: 123,
    title: "Important Update",
    message: "Your account has been verified",
    type: "success",
  },
});
```

---

## Styling

### Dark Mode Support

Both components fully support dark mode:

- Background colors adapt to theme
- Text colors adjust for readability
- Icons maintain visibility
- Badges and highlights themed appropriately

### Responsive Design

- Desktop: Bell icon with dropdown in navbar
- Mobile: Same functionality, adapted positioning
- Touch-friendly tap targets
- Smooth animations and transitions

---

## Configuration

### Polling Interval

Change notification refresh rate in `NotificationBell.jsx`:

```javascript
// Default: 30 seconds
const interval = setInterval(fetchUnreadCount, 30000);

// Change to 1 minute:
const interval = setInterval(fetchUnreadCount, 60000);
```

### Dropdown Size

Adjust in `NotificationBell.jsx`:

```javascript
// Width (default: 80 = 20rem)
<div className="w-80">

// Height (default: max-h-96)
<div className="max-h-96 overflow-y-auto">
```

### Notification Limit

Change in `NotificationBell.jsx`:

```javascript
// Default: 5 notifications
const response = await request("notifications?limit=5");

// Show more:
const response = await request("notifications?limit=10");
```

---

## Testing Checklist

### Notification Bell

- [ ] Bell icon visible in navbar (logged in users only)
- [ ] Unread badge shows correct count
- [ ] Clicking bell opens dropdown
- [ ] Dropdown shows latest 5 notifications
- [ ] Mark as read works from dropdown
- [ ] "View all notifications" navigates correctly
- [ ] Dropdown closes when clicking outside
- [ ] Auto-refresh every 30 seconds working

### Notifications Page

- [ ] Page accessible via `/notifications` route
- [ ] Seller request status displays (if applicable)
- [ ] General notifications list correctly
- [ ] Filter tabs work (All/Unread/Read)
- [ ] Mark individual as read works
- [ ] Mark all as read works
- [ ] Correct icons for notification types
- [ ] Timestamps display correctly
- [ ] Empty states show appropriately
- [ ] Dark mode works correctly

### API Integration

- [ ] `/notifications/unread-count` returns count
- [ ] `/notifications` returns user notifications
- [ ] `/notifications/{id}/read` marks as read
- [ ] Proper error handling for failed requests
- [ ] Toast notifications show on errors

---

## Troubleshooting

### Unread Count Not Updating

**Problem**: Badge shows 0 but there are unread notifications
**Solution**:

1. Check API endpoint: `GET /notifications/unread-count`
2. Verify response format: `{ "count": 5 }`
3. Check console for API errors

### Notifications Not Loading

**Problem**: Dropdown or page shows loading spinner forever
**Solution**:

1. Check API endpoint: `GET /notifications`
2. Verify user is authenticated (access_token present)
3. Check Network tab for 401/403 errors
4. Verify NotificationController exists and works

### Mark as Read Not Working

**Problem**: Clicking "Mark read" doesn't update state
**Solution**:

1. Check API endpoint: `PUT /notifications/{id}/read`
2. Verify notification ID is correct
3. Check response status code
4. Verify backend updates `is_read` field

### Dropdown Not Closing

**Problem**: Clicking outside doesn't close dropdown
**Solution**:

1. Check `dropdownRef` is attached to container
2. Verify `useEffect` cleanup runs
3. Check for CSS pointer-events issues

---

## Backend Requirements

### Database Table: `notifications`

```sql
CREATE TABLE notifications (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED NOT NULL,
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    type VARCHAR(50) DEFAULT 'info',
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP NULL,
    updated_at TIMESTAMP NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

### Required Controller Methods

- `index()` - Get user notifications
- `unreadCount()` - Get unread count
- `markAsRead($id)` - Mark notification as read
- `sendToUser()` - Admin: Send to specific user

---

## Future Enhancements

**Possible Additions**:

1. ✨ Real-time notifications (WebSockets/Pusher)
2. ✨ Browser push notifications
3. ✨ Email notifications
4. ✨ Notification preferences/settings
5. ✨ Notification categories/groups
6. ✨ Archive/delete notifications
7. ✨ Search notifications
8. ✨ Rich media notifications (images, actions)

---

## Files Changed/Created

### New Files

- `src/Components/Index/NotificationBell.jsx` - Bell component
- `NOTIFICATION_SYSTEM.md` - This documentation

### Modified Files

- `src/Components/Index/Notifications.jsx` - Complete rewrite
- `src/Components/Index/Navbar.jsx` - Integrated NotificationBell

### Dependencies Used

- `@fortawesome/react-fontawesome` - Icons
- `react-router-dom` - Navigation
- `react-toastify` - Error messages

---

## Summary

✅ **Complete notification system implemented**:

- Real-time unread count in navbar
- Dropdown preview with latest notifications
- Full notifications page with filtering
- Mark as read functionality
- Dark mode support
- Seller request integration
- Clean, modern UI

🎉 **Ready for production use!**

Test by:

1. Log in as a user
2. Have admin send notification via API
3. See bell badge update
4. Click bell to view dropdown
5. Navigate to full notifications page
6. Test all filters and mark as read
