# 🧪 Frontend Testing Guide - News System

## ✅ Frontend Server Status

- **Status:** Running ✅
- **URL:** http://localhost:5174/
- **Framework:** Vite + React
- **Build Tool:** Vite v5.4.19

---

## 🎯 How to Test the News System

### 1. Access the Application

Open your browser and visit:

```
http://localhost:5174/
```

### 2. Navigate to News Page

Click on **"News"** in the navigation menu, or visit directly:

```
http://localhost:5174/news
```

---

## ✅ What to Test

### Test 1: News Listing Page (`/news`)

**Expected to See:**

```
✅ Page title: "📰 News & Updates"
✅ Two tabs: "All News" and "Saved News"
✅ Search box with magnifying glass icon
✅ Category filter dropdown
✅ Grid of news article cards (if articles exist)
✅ Each card shows:
   - Featured image
   - Category badge
   - Article title
   - Excerpt/preview
   - Date, views, reading time
   - "Read More →" button
   - Bookmark icon
```

**Test Actions:**

1. ✅ Type in search box → Articles should filter
2. ✅ Select category → Articles should filter by category
3. ✅ Click "Read More" → Navigate to article detail
4. ✅ Click bookmark icon → Save article (requires login)
5. ✅ Click "Saved News" tab → Show bookmarked articles
6. ✅ Resize browser → Layout should be responsive

**Screenshots to Verify:**

**Desktop View (3 columns):**

```
┌─────────────────────────────────────────────────────────┐
│  📰 News & Updates                                      │
│  Stay updated with the latest news and articles         │
│                                                         │
│  [All News]  [Saved News (0)]                          │
│                                                         │
│  [🔍 Search...]  [📁 All Categories ▼]                 │
│                                                         │
│  Showing X articles                                     │
│                                                         │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐             │
│  │ [Image]  │  │ [Image]  │  │ [Image]  │             │
│  │ Category │  │ Category │  │ Category │             │
│  │ Title    │  │ Title    │  │ Title    │             │
│  │ Excerpt  │  │ Excerpt  │  │ Excerpt  │             │
│  │ 📅 👁️ 📖 │  │ 📅 👁️ 📖 │  │ 📅 👁️ 📖 │             │
│  │ Read → 🔖│  │ Read → 🔖│  │ Read → 🔖│             │
│  └──────────┘  └──────────┘  └──────────┘             │
└─────────────────────────────────────────────────────────┘
```

**Mobile View (1 column):**

```
┌──────────────────┐
│ 📰 News & Updates│
│                  │
│ [All] [Saved]   │
│                  │
│ [🔍 Search...]  │
│ [📁 Category]   │
│                  │
│ ┌──────────────┐ │
│ │  [Image]     │ │
│ │  Title       │ │
│ │  Excerpt     │ │
│ │  Read → 🔖   │ │
│ └──────────────┘ │
│ ┌──────────────┐ │
│ │  [Image]     │ │
│ │  Title       │ │
│ └──────────────┘ │
└──────────────────┘
```

---

### Test 2: Article Detail Page (`/news/:id`)

**Expected to See:**

```
✅ "← Back to News" link at top
✅ Featured image (full width)
✅ Article title (large, bold)
✅ Author info: "👤 By [Name]"
✅ Publication date: "📅 October 19, 2025"
✅ View count: "👁️ X views"
✅ Reading time: "📖 X min read"
✅ Category badge
✅ Save button (bookmark icon)
✅ Share buttons: Facebook, Twitter, LinkedIn, Copy
✅ Full article content (with HTML formatting)
✅ Related articles section at bottom (3 articles)
```

**Test Actions:**

1. ✅ Click "← Back to News" → Return to listing
2. ✅ Click bookmark → Save article
3. ✅ Click share buttons → Open share dialogs
4. ✅ Click "Copy link" → Copy URL to clipboard
5. ✅ Click related article → Navigate to that article
6. ✅ Scroll → View count should increment (in database)

**Article Detail Layout:**

```
┌───────────────────────────────────────────────┐
│ ← Back to News                                │
├───────────────────────────────────────────────┤
│                                               │
│           [Featured Image]                    │
│                                               │
├───────────────────────────────────────────────┤
│                                               │
│  Breaking News: Amazing Discovery            │
│                                               │
│  👤 By Admin  📅 Oct 19  👁️ 120  📖 5 min   │
│                                               │
│  [Technology]  [🔖 Save]                      │
│  [Share: 📘 🐦 💼 📋]                         │
│                                               │
│  Full article content here with formatting... │
│                                               │
│  Lorem ipsum dolor sit amet, consectetur      │
│  adipiscing elit. Sed do eiusmod tempor...    │
│                                               │
├───────────────────────────────────────────────┤
│  📚 Related Articles                          │
│                                               │
│  ┌────────┐  ┌────────┐  ┌────────┐         │
│  │ Title  │  │ Title  │  │ Title  │         │
│  │ Read → │  │ Read → │  │ Read → │         │
│  └────────┘  └────────┘  └────────┘         │
└───────────────────────────────────────────────┘
```

---

### Test 3: Search Functionality

**Test Cases:**

```
Search: "technology" → Should show tech articles
Search: "health"     → Should show health articles
Search: "xyz123"     → Should show "No news found"
```

**Expected Behavior:**

- ✅ Filters articles in real-time
- ✅ Shows active filter tag
- ✅ Shows result count
- ✅ Can clear with X button
- ✅ Combines with category filter

---

### Test 4: Category Filter

**Test Cases:**

```
Select: "Technology"        → Show tech articles
Select: "Health & Lifestyle" → Show health articles
Select: "All Categories"    → Show all articles
```

**Expected Behavior:**

- ✅ Dropdown shows all categories
- ✅ Filters immediately on selection
- ✅ Shows active filter tag
- ✅ Combines with search

---

### Test 5: Bookmarking (Requires Login)

**Test Without Login:**

```
Click bookmark → Toast: "Please login to save news"
```

**Test With Login:**

```
1. Click empty bookmark 🔖 → Fills in 📌
2. Toast: "News saved successfully"
3. Switch to "Saved News" tab → Article appears
4. Click filled bookmark 📌 → Empties 🔖
5. Toast: "News removed from saved"
```

---

### Test 6: Social Sharing

**Test Each Button:**

```
📘 Facebook  → Opens: facebook.com/sharer/...
🐦 Twitter   → Opens: twitter.com/intent/tweet...
💼 LinkedIn  → Opens: linkedin.com/sharing/...
📋 Copy Link → Toast: "Link copied to clipboard!"
```

---

### Test 7: Reading Time Display

**Verify on Listing Page:**

```
Each card shows: 📖 X min read
```

**Verify on Detail Page:**

```
Header shows: 📖 X min read
```

**Test Logic:**

- Short article (200 words) → "1 min read"
- Medium article (1000 words) → "5 min read"
- Long article (3000 words) → "15 min read"

---

### Test 8: Dark Mode

**Toggle dark mode:**

```
Light Mode → Dark Mode → Light Mode
```

**Expected:**

- ✅ Background changes
- ✅ Text color inverts
- ✅ Cards have dark background
- ✅ Borders adjust
- ✅ Smooth transition
- ✅ Icons remain visible

---

### Test 9: Responsive Design

**Test Breakpoints:**

**Mobile (< 768px):**

- ✅ 1 column grid
- ✅ Stacked filters
- ✅ Full-width search
- ✅ Touch-friendly buttons

**Tablet (768px - 1024px):**

- ✅ 2 column grid
- ✅ Side-by-side filters

**Desktop (> 1024px):**

- ✅ 3 column grid
- ✅ Max width container
- ✅ Hover effects

---

### Test 10: Empty States

**No Articles:**

```
Expected:
📭
No news found
Try adjusting your filters
```

**No Saved Articles:**

```
Expected:
📭
You haven't saved any news yet
```

**No Search Results:**

```
Expected:
📭
No news found
Try adjusting your filters
```

---

## 🐛 Common Issues to Check

### Issue 1: Images Not Loading

**Check:**

```
- Backend images stored in: storage/app/public/news/
- Symlink exists: public/storage → storage/app/public
- Image URLs start with: http://localhost/.../storage/news/...
```

**Fix:**

```powershell
cd news-api
php artisan storage:link
```

---

### Issue 2: API Not Responding

**Check:**

```
- Backend server running (XAMPP Apache + MySQL)
- API base URL in config.js: http://localhost/book-store/Khmerty/news-api/public/api/
- CORS enabled in backend
```

**Test API:**

```
GET http://localhost/book-store/Khmerty/news-api/public/api/posts
```

---

### Issue 3: No Articles Showing

**Check:**

```
- Articles exist in database
- Articles status = "published" (not draft/archived)
- Frontend calling correct endpoint: "posts"
- Check browser console for errors
```

**Verify in Database:**

```sql
SELECT id, title, status FROM news_posts WHERE status = 'published';
```

---

### Issue 4: Bookmarks Not Working

**Check:**

```
- User is logged in
- Token in localStorage
- saved_news table exists
- API endpoint: saved-news
```

**Check Console:**

```
F12 → Console → Look for errors
```

---

## 📊 Browser Developer Tools

### Check Network Tab

```
F12 → Network tab
```

**Verify Requests:**

- ✅ GET /api/posts → Status 200
- ✅ GET /api/categories → Status 200
- ✅ POST /api/saved-news → Status 200 (when saving)
- ✅ All images → Status 200

---

### Check Console Tab

```
F12 → Console tab
```

**Should NOT see:**

- ❌ CORS errors
- ❌ 404 errors
- ❌ Undefined errors
- ❌ Network errors

**Should see (debug logs):**

- ✅ "Image loaded successfully: ..."
- ✅ "Users response: ..."

---

## ✅ Success Criteria

The frontend is working correctly if:

1. ✅ News listing page loads without errors
2. ✅ Articles display in grid layout
3. ✅ Search filters articles correctly
4. ✅ Category filter works
5. ✅ Article detail page shows full content
6. ✅ Images load properly
7. ✅ Reading time displays
8. ✅ Bookmark functionality works (with login)
9. ✅ Social sharing opens correct URLs
10. ✅ Responsive on all screen sizes
11. ✅ Dark mode toggles correctly
12. ✅ No console errors
13. ✅ API requests succeed
14. ✅ Related articles show

---

## 🎉 Testing Complete!

If all tests pass, the news system frontend is **fully functional**!

**Access Points:**

- **Frontend:** http://localhost:5174/
- **News Page:** http://localhost:5174/news
- **Backend API:** http://localhost/book-store/Khmerty/news-api/public/api/

**Quick Test:**

1. Visit http://localhost:5174/news
2. You should see published news articles!
3. Click on any article to read it
4. Try search and filters
5. Bookmark an article (login required)

**Everything should work smoothly!** ✨
