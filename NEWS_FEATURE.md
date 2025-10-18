# 📰 News Feature - Complete Guide

## Overview

The News feature allows users to browse, read, save, and share news articles. It includes a complete news management system with categories, search, filters, and saved news functionality.

## Components Created

### 1. News.jsx (Main News Page)

**Path:** `src/pages/Index/News.jsx`

**Features:**

- 📋 Display all published news posts in a grid layout
- 🔖 Save/unsave news functionality
- 🔍 Search news by title, content, or category
- 🏷️ Filter by news category
- 📑 Two tabs: "All News" and "Saved News"
- 🌙 Full dark mode support
- 📱 Responsive design

**Key Functions:**

```javascript
- fetchNewsPosts() - Get all news posts
- fetchCategories() - Get all categories
- fetchSavedNews() - Get user's saved news
- toggleSaveNews(postId) - Save/unsave news
- isNewsSaved(postId) - Check if news is saved
```

**API Endpoints Used:**

- `GET /news-posts` - Fetch all news
- `GET /news-categories` - Fetch categories
- `GET /saved-news` - Get saved news
- `POST /saved-news` - Save news
- `DELETE /saved-news/{postId}` - Remove saved news

### 2. NewsDetail.jsx (Individual News Article)

**Path:** `src/pages/Index/NewsDetail.jsx`

**Features:**

- 📖 Display full news article with images
- 💾 Save/unsave functionality
- 📤 Share on social media (Facebook, Twitter, LinkedIn)
- 📋 Copy link to clipboard
- 👁️ View count display
- 🎨 Related articles section
- 📸 Image gallery for multiple images
- 🌙 Dark mode support

**Share Platforms:**

- Facebook
- Twitter
- LinkedIn
- Copy Link

**API Endpoints Used:**

- `GET /news-posts/{id}` - Get news detail
- `POST /news-posts/{id}/share` - Track share count
- `GET /saved-news` - Check if saved
- `POST /saved-news` - Save news
- `DELETE /saved-news/{postId}` - Remove saved news

## Backend API Routes

### Saved News Routes

```php
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/saved-news', [SavedNewsController::class, 'index']);
    Route::post('/saved-news', [SavedNewsController::class, 'store']);
    Route::delete('/saved-news/{postId}', [SavedNewsController::class, 'destroy']);
    Route::post('/saved-news/toggle', [SavedNewsController::class, 'toggle']);
    Route::get('/saved-news/check/{postId}', [SavedNewsController::class, 'checkSaved']);
});
```

### SavedNewsController Methods

#### 1. `index()` - Get Saved News

```php
GET /saved-news
Response: {
    "data": [
        {
            "id": 1,
            "news_post_id": 5,
            "category": {...},
            "author": {...}
        }
    ]
}
```

#### 2. `store()` - Save News

```php
POST /saved-news
Body: { "news_post_id": 5 }
Response: {
    "message": "News saved successfully",
    "is_saved": true
}
```

#### 3. `destroy()` - Remove Saved News

```php
DELETE /saved-news/{postId}
Response: {
    "message": "News removed from saved",
    "is_saved": false
}
```

## Frontend Routes

### Added to main.jsx:

```javascript
// Imports
import News from ".//pages/Index/News.jsx";
import NewsDetail from ".//pages/Index/NewsDetail.jsx";

// Routes
{ path: "/news", element: <News /> },
{ path: "/news/:id", element: <NewsDetail /> },
```

### Navbar Updated:

```javascript
const menuList = [
  { path: "/home", title: "Home" },
  { path: "/books", title: "Books" },
  { path: "/news", title: "News" }, // ← NEW
  { path: "/about", title: "About Us" },
  { path: "/contact", title: "Contact" },
];
```

## Usage Guide

### For Users:

#### 1. Browse News

1. Click "News" in the navbar
2. Browse all published news articles
3. Use search to find specific news
4. Filter by category

#### 2. Save News

1. Click the bookmark icon on any news card
2. News is saved to your account
3. View saved news by clicking "Saved News" tab
4. Click bookmark again to remove from saved

#### 3. Read Full Article

1. Click "Read More" on any news card
2. View full article with images
3. Save the article
4. Share on social media

#### 4. Share News

1. Open a news article
2. Click share button (Facebook, Twitter, LinkedIn, or Copy Link)
3. Share counter is automatically tracked

### For Admins:

#### Create News Post

1. Go to Admin Panel → News Posts
2. Click "Create New Post"
3. Fill in:
   - Title
   - Category
   - Content (rich text editor)
   - Upload images
4. Click "Create Post"

## Features Summary

### News Page Features:

✅ Grid layout with news cards
✅ Search functionality
✅ Category filter
✅ All/Saved tabs
✅ Save/Unsave buttons
✅ Dark mode
✅ Responsive design
✅ Image thumbnails
✅ View counts
✅ Date display

### News Detail Features:

✅ Full article display
✅ Rich text content
✅ Featured image
✅ Image gallery
✅ Save functionality
✅ Social media sharing
✅ Copy link
✅ Related articles
✅ View tracking
✅ Dark mode
✅ Responsive design

## Database Structure

### saved_news table:

```
- id
- user_id (foreign key to users)
- news_post_id (foreign key to news_posts)
- created_at
- updated_at
```

### Relationships:

- User hasMany SavedNews
- NewsPost hasMany SavedNews (through saved_news pivot)
- User belongsToMany NewsPost (savedNews relationship)

## Styling

### Color Scheme:

- **Primary:** Blue (#3B82F6)
- **Background Light:** Gray-50 (#F9FAFB)
- **Background Dark:** #0a0a0a
- **Card Light:** White
- **Card Dark:** #1a1a1a

### Icons Used:

- 📰 News header
- 🔖 Save/Bookmark
- 🔍 Search
- 🏷️ Category
- 👁️ Views
- 📅 Date
- 👤 Author
- 📤 Share
- ⬅️ Back

## Testing Checklist

### User Features:

- [ ] Browse all news posts
- [ ] Search for news
- [ ] Filter by category
- [ ] Save news article
- [ ] View saved news tab
- [ ] Remove from saved
- [ ] Read full article
- [ ] Share on Facebook
- [ ] Share on Twitter
- [ ] Share on LinkedIn
- [ ] Copy link
- [ ] View related articles
- [ ] Test dark mode
- [ ] Test responsive design

### Admin Features:

- [ ] Create news post
- [ ] Edit news post
- [ ] Upload images
- [ ] Delete news post
- [ ] Manage categories
- [ ] View news reports

## API Testing

### Test Save News:

```bash
# Get saved news
curl -X GET http://localhost/book-store/Khmerty/news-api/public/api/saved-news \
  -H "Authorization: Bearer YOUR_TOKEN"

# Save news
curl -X POST http://localhost/book-store/Khmerty/news-api/public/api/saved-news \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"news_post_id": 1}'

# Remove saved news
curl -X DELETE http://localhost/book-store/Khmerty/news-api/public/api/saved-news/1 \
  -H "Authorization: Bearer YOUR_TOKEN"

# Check if saved
curl -X GET http://localhost/book-store/Khmerty/news-api/public/api/saved-news/check/1 \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## Troubleshooting

### Issue: Saved news not showing

**Solution:** Ensure user is logged in and has valid token

### Issue: Images not loading

**Solution:** Check config.base_url in utils/config.js

### Issue: Share not working

**Solution:** Check if browser allows popup windows

### Issue: Search not working

**Solution:** Clear filters and try again

## Future Enhancements

### Potential Features:

1. Comments on news articles
2. Like/reaction system
3. Email notifications for new news
4. Newsletter subscription
5. Tags/keywords for news
6. Author profiles
7. News archive by date
8. Print-friendly view
9. Audio reading (text-to-speech)
10. Multilingual support

## Performance Optimization

### Implemented:

- Pagination for news list
- Lazy loading images
- Debounced search
- Cached saved news list
- Optimized database queries

### Recommendations:

- Add Redis cache for popular news
- Implement infinite scroll
- Add image compression
- Use CDN for images
- Add service worker for offline reading

## Security

### Implemented:

- Authentication required for saving
- Input validation
- XSS protection (dangerouslySetInnerHTML for trusted content)
- CSRF protection
- SQL injection protection (Eloquent ORM)

## Conclusion

The News feature is now fully functional with:

- ✅ Browse and read news
- ✅ Save/unsave functionality
- ✅ Search and filters
- ✅ Social media sharing
- ✅ Dark mode support
- ✅ Responsive design
- ✅ Complete API integration

Users can now stay updated with the latest news and save their favorite articles for later reading!
