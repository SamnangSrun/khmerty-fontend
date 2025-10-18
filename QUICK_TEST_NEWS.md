# 🚀 Quick Test Guide - News Feature

## Test the News Page (5 minutes)

### 1. Navigate to News Page ✅

```
1. Open your browser
2. Go to: http://localhost:5173
3. Click "News" in the navbar
4. You should see the News page
```

### 2. Browse News ✅

```
✓ See all published news posts in grid layout
✓ Each card shows: image, title, excerpt, date, views
✓ Cards are responsive (3 columns on desktop, 1 on mobile)
```

### 3. Test Search 🔍

```
1. Type in search box: "test" or any keyword
2. Results filter in real-time
3. Active filter chip appears below search
4. Click X on chip to clear filter
```

### 4. Test Category Filter 🏷️

```
1. Select a category from dropdown
2. News posts filter by category
3. Active filter chip appears
4. Click X to clear filter
5. Try combining search + category filter
```

### 5. Save News (Login Required) 🔖

```
1. If not logged in:
   - Click bookmark icon
   - Should show: "Please login to save news"

2. If logged in:
   - Click bookmark icon (outline)
   - Icon turns solid blue
   - Toast: "News saved successfully"
   - Saved count increases in tab
```

### 6. Test Saved News Tab 📑

```
1. Click "Saved News" tab
2. Shows only bookmarked articles
3. Shows count: "Saved News (3)"
4. Click bookmark to unsave
5. Article disappears from saved list
```

### 7. Read Full Article 📖

```
1. Click "Read More" on any card
2. Opens NewsDetail page
3. Shows:
   - Full article with images
   - Category badge
   - Author, date, views
   - Share buttons
   - Save button
   - Related articles
```

### 8. Test Sharing 📤

```
1. On news detail page
2. Click Facebook icon → Opens share dialog
3. Click Twitter icon → Opens tweet dialog
4. Click LinkedIn icon → Opens share dialog
5. Click Copy icon → "Link copied to clipboard!"
```

### 9. Test Dark Mode 🌙

```
1. Toggle dark mode in navbar
2. Check News page styling
3. Check NewsDetail page styling
4. All cards, buttons, text should adapt
```

### 10. Test Responsive Design 📱

```
1. Resize browser window
2. Desktop: 3-column grid
3. Tablet: 2-column grid
4. Mobile: 1-column grid
5. Navigation adapts
```

## Expected Results

### News Page Should Show:

✅ Header: "📰 News & Updates"
✅ Two tabs: "All News" and "Saved News (X)"
✅ Search bar with search icon
✅ Category dropdown filter
✅ News cards in grid layout
✅ Each card has bookmark button
✅ "Read More" links work
✅ Dark mode works

### NewsDetail Page Should Show:

✅ Back button to news list
✅ Category badge
✅ Full title
✅ Author, date, views
✅ Featured image
✅ Share buttons (4 buttons)
✅ Save button (changes color when saved)
✅ Full article content
✅ Image gallery (if multiple images)
✅ Related articles section (3 articles)

### API Calls Should Work:

✅ GET /news-posts → Returns all posts
✅ GET /news-categories → Returns categories
✅ GET /saved-news → Returns saved posts
✅ POST /saved-news → Saves post
✅ DELETE /saved-news/{id} → Removes saved
✅ GET /news-posts/{id} → Returns single post
✅ POST /news-posts/{id}/share → Tracks share

## Quick Debug

### Issue: No news showing

**Check:**

```
1. Are there news posts in database?
2. Admin panel → News Posts → Create some test posts
3. Make sure posts are published (status = published)
```

### Issue: Save not working

**Check:**

```
1. Is user logged in? Check localStorage token
2. Open DevTools → Console for errors
3. Network tab → Check API response
```

### Issue: Images not loading

**Check:**

```
1. config.base_url in src/utils/config.js
2. Should be: http://localhost/book-store/Khmerty/news-api/public
3. Check if storage/app/public has images
```

### Issue: Search not working

**Check:**

```
1. Type in search box
2. Should filter immediately
3. Clear filters and try again
```

## Test Data

### Create Test News (Admin Panel):

```
1. Go to /admin/news-posts/create
2. Title: "Breaking News: Test Article"
3. Category: Select any
4. Content: Add some test content
5. Upload image
6. Click Create
7. Repeat 5-10 times for testing
```

### Test User Account:

```
1. Make sure you have a user account
2. Login before testing save feature
3. Token should be in localStorage
```

## Success Criteria

✅ Can browse all news
✅ Search works correctly
✅ Category filter works
✅ Can save news (when logged in)
✅ Saved tab shows only saved news
✅ Can unsave news
✅ News detail page loads
✅ Share buttons work
✅ Related articles show
✅ Dark mode works
✅ Responsive on mobile
✅ No console errors

## Test Complete! 🎉

If all tests pass:

- ✅ News feature is working perfectly
- ✅ Save functionality is operational
- ✅ Sharing is functional
- ✅ Dark mode supported
- ✅ Responsive design working

You now have a complete News system with save, search, filter, and share capabilities!

## Next Steps

1. **Create More Content:** Add more news posts in admin panel
2. **Test on Mobile:** Check on real mobile device
3. **Share on Social:** Test sharing on actual Facebook/Twitter
4. **Add More Categories:** Create diverse news categories
5. **Monitor Usage:** Check saved news analytics

---

**Note:** Make sure your Laravel backend is running:

```bash
cd news-api
php artisan serve
```

And your React frontend:

```bash
cd news
npm run dev
```

Happy Testing! 🚀
