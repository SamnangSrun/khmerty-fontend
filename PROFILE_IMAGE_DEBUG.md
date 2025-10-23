# Profile Image Debug Guide 🔍

## Quick Debugging Steps

### 1. Open Browser Console (F12)

When you visit the User Management page, you should see these console logs:

```javascript
Users response: { data: [...], current_page: 1, ... }
Users data: [ { id: 1, name: "...", profile_image_url: "..." } ]
```

### 2. Check Each User Object

Look for:

```javascript
{
  id: 1,
  name: "John Doe",
  email: "john@example.com",
  profile_image: "profile_images/user_1.jpg",
  profile_image_url: "http://localhost/book-store/Khmerty/news-api/public/storage/profile_images/user_1.jpg"
}
```

**If `profile_image_url` is missing or null:**

- Backend is not formatting the response correctly
- Check if user has `profile_image` in database

### 3. Check Image Loading

You should see:

```
Image loaded successfully: http://localhost/.../user_1.jpg
```

**If you see:**

```
Image load error for user: John Doe http://localhost/.../user_1.jpg
```

The URL is returned but the image file doesn't exist or can't be accessed.

---

## Common Issues & Solutions

### Issue 1: `profile_image_url` is null

**Check:**

```sql
SELECT id, name, profile_image FROM users WHERE profile_image IS NOT NULL;
```

**If no results:**

- No users have uploaded profile images yet
- Upload a test image

**If has results but URL still null:**

- Backend `formatUserResponse()` not being called
- Check backend code was saved

### Issue 2: Image URL returns 404

**Test the URL directly:**

1. Copy `profile_image_url` from console
2. Paste in new browser tab
3. Should show the image

**If 404:**

**Check storage symlink:**

```powershell
cd news-api
php artisan storage:link
```

**Check file exists:**

```powershell
ls news-api/storage/app/public/profile_images/
```

**Check public/storage symlink:**

```powershell
ls news-api/public/storage/profile_images/
```

### Issue 3: Image shows broken icon

**In browser console:**

```
Image load error for user: John Doe http://localhost/.../user_1.jpg
```

**Solutions:**

1. **Check CORS:**

   - Images from different domain blocked
   - Unlikely for localhost

2. **Check image format:**

   ```powershell
   file news-api/storage/app/public/profile_images/user_1.jpg
   ```

   Should show: `JPEG image data` or `PNG image data`

3. **Check file permissions:**
   File must be readable by web server

---

## Manual Testing Steps

### Test 1: Check API Response

**Using browser or Postman:**

```http
GET http://localhost/book-store/Khmerty/news-api/public/api/admin/users
Authorization: Bearer YOUR_TOKEN
```

**Expected response:**

```json
{
  "data": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "profile_image": "profile_images/user_1.jpg",
      "profile_image_url": "http://localhost/book-store/Khmerty/news-api/public/storage/profile_images/user_1.jpg"
    }
  ]
}
```

### Test 2: Check Image URL

**Copy `profile_image_url` and open in browser:**

```
http://localhost/book-store/Khmerty/news-api/public/storage/profile_images/user_1.jpg
```

**Should show:**

- ✅ The actual image
- ❌ 404 Not Found (symlink issue)
- ❌ 403 Forbidden (permission issue)

### Test 3: Upload New Image

1. Go to user edit/profile
2. Upload a new image
3. Submit
4. Check console logs
5. Image should appear immediately

---

## PowerShell Debug Commands

### Check Storage Structure

```powershell
# Check if storage directory exists
Test-Path "news-api/storage/app/public/profile_images"

# Check if symlink exists
Test-Path "news-api/public/storage"

# List uploaded images
Get-ChildItem "news-api/storage/app/public/profile_images"

# Check symlink target
Get-Item "news-api/public/storage" | Select-Object Target
```

### Create Missing Directories

```powershell
# Create profile_images directory
New-Item -ItemType Directory -Path "news-api/storage/app/public/profile_images" -Force

# Create storage symlink
cd news-api
php artisan storage:link
```

### Test Image Access

```powershell
# Try to access an image file
$url = "http://localhost/book-store/Khmerty/news-api/public/storage/profile_images/user_1.jpg"
Invoke-WebRequest -Uri $url
```

---

## Frontend Debug Info

### Console Logs Added

**When page loads:**

```javascript
Users response: {...}
Users data: [...]
```

**For each user with image:**

```javascript
Image loaded successfully: http://localhost/.../user_1.jpg
```

**For failed images:**

```javascript
Image load error for user: John Doe http://localhost/.../user_1.jpg
```

### Visual Fallback System

1. **Has image:** Shows actual profile picture
2. **Image fails:** Shows gradient circle with initial
3. **No image:** Shows gray circle with user icon

---

## Quick Fix Checklist

- [ ] Open User Management page
- [ ] Open browser console (F12)
- [ ] Check "Users data" log - do users have `profile_image_url`?
- [ ] If yes, copy one URL
- [ ] Paste URL in new tab - does image load?
- [ ] If 404, run `php artisan storage:link`
- [ ] If still 404, check if file exists in storage
- [ ] If file exists but 404, check .htaccess or server config
- [ ] If image loads in new tab but not in page, check CORS/CSP

---

## Success Indicators

✅ **Everything is working when you see:**

1. Console shows: `Image loaded successfully: ...`
2. Profile pictures visible in user list
3. No broken image icons
4. Fallback avatars only for users without images
5. No 404 errors in Network tab

---

## Next Steps

1. **Open the page**
2. **Check browser console**
3. **Look for the debug logs**
4. **Share what you see** if still not working

The added console.log statements will help us identify exactly where the issue is!
