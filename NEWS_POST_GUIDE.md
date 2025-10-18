# News Post Management Guide

## Overview

Complete guide for creating and managing news posts with multiple images and rich content.

## Features

✅ Rich text editor with dynamic content blocks  
✅ Multiple image uploads (img-text-img-text pattern)  
✅ Drag-to-reorder content blocks  
✅ Category selection  
✅ Draft/Published status  
✅ Image preview before publishing  
✅ Full CRUD operations

## Access Points

### Admin Panel Navigation

1. Login as Admin
2. Go to **Admin → News Management → Posts**
3. Or navigate directly to: `http://localhost:5174/admin/news-posts`

### Routes Setup

```javascript
// Already configured in main.jsx
{ path: "/admin/news-posts", element: <NewsPostManagement /> },           // List
{ path: "/admin/news-posts/create", element: <CreateEditNewsPost /> },   // Create
{ path: "/admin/news-posts/edit/:id", element: <CreateEditNewsPost /> }, // Edit
```

## Creating a News Post

### Step 1: Navigate to Create Page

- Click **"Add News Post"** button from News Posts list
- Or go to: `http://localhost:5174/admin/news-posts/create`

### Step 2: Fill Basic Information

```
Title:        Enter post title (required)
Category:     Select from dropdown (required)
Excerpt:      Short summary for preview
Status:       Draft or Published
```

### Step 3: Add Content Blocks

#### Add Text Block

1. Click **"Add Text"** button
2. Type or paste your content
3. Supports rich text (markdown/plain text)

#### Add Image Block

1. Click **"Add Image"** button
2. Click **"Choose File"**
3. Select image (JPG, PNG, GIF - max 5MB)
4. Image preview appears immediately

#### Reorder Blocks

- Use **↑** (up arrow) to move block up
- Use **↓** (down arrow) to move block down
- Create any pattern: text-img-text-img-text

#### Delete Blocks

- Click **🗑️** (trash icon) on any block
- First block cannot be deleted

### Step 4: Preview

- Click **"Preview"** button
- See how post will look to readers
- Click **"Edit"** to return to editing

### Step 5: Save

- Click **"Save Post"** button
- If Draft: Saved but not visible to public
- If Published: Immediately visible to public

## Example Content Structure

### Blog Post Style:

```
Block 1: Text - Introduction paragraph
Block 2: Image - Hero image
Block 3: Text - Main content section 1
Block 4: Image - Supporting image 1
Block 5: Text - Main content section 2
Block 6: Image - Supporting image 2
Block 7: Text - Conclusion
```

### Gallery Style:

```
Block 1: Text - Brief description
Block 2: Image - Photo 1
Block 3: Image - Photo 2
Block 4: Image - Photo 3
Block 5: Text - Caption/explanation
```

## Editing Existing Posts

### Method 1: From Post List

1. Go to News Posts Management
2. Find the post
3. Click **Edit** button
4. Modify as needed
5. Click **"Save Post"**

### Method 2: Direct URL

- Navigate to: `/admin/news-posts/edit/{post_id}`
- Example: `/admin/news-posts/edit/5`

## Managing Posts

### Filtering Posts

```
Search:       Search by title or content
Category:     Filter by category
Status:       All, Draft, Published, Archived
```

### Post Actions

- **View** 👁️ - Preview post
- **Edit** ✏️ - Modify post
- **Delete** 🗑️ - Remove post (with confirmation)

### Post Status

- **Draft** - Not visible to public
- **Published** - Live on website
- **Archived** - Hidden but preserved

## API Endpoints Used

### Create Post

```
POST /api/admin/news/posts
Content-Type: multipart/form-data

Body:
- title (string)
- category_id (integer)
- excerpt (string)
- status (enum: draft/published/archived)
- images[] (files)
- content (string)
```

### Update Post

```
POST /api/admin/news/posts/{id}
Content-Type: multipart/form-data

Body: Same as create
```

### Get Posts (Admin)

```
GET /api/admin/news/posts?search=&status=&category_id=
```

### Delete Post

```
DELETE /api/admin/news/posts/{id}
```

## Image Handling

### Upload Process

1. User selects image file
2. File validated (type, size)
3. Uploaded to `storage/app/public/news_posts/`
4. Filename: `{timestamp}_{random10}.{ext}`
5. URL stored: `/storage/news_posts/{filename}`
6. Frontend displays: `{base_url}/storage/news_posts/{filename}`

### Image Display

```jsx
// Existing images (from database)
src={`${config.base_url}${block.imageUrl}`}
// Result: http://localhost/book-store/Khmerty/news-api/public/storage/news_posts/1760603382_abc.jpg

// New uploads (preview before save)
src={block.preview}
// Result: blob:http://localhost:5174/...
```

### Storage Locations

```
Backend:  storage/app/public/news_posts/
Access:   public/storage/news_posts/ (via symlink)
URL:      /storage/news_posts/{filename}
Full URL: http://localhost/book-store/Khmerty/news-api/public/storage/news_posts/{filename}
```

## Content Block Structure

### Database Storage

```json
{
  "title": "Sample News Post",
  "content": "Main text content (from text blocks)",
  "images": [
    "/storage/news_posts/1760603382_abc.jpg",
    "/storage/news_posts/1760603456_def.png"
  ]
}
```

### Frontend State

```javascript
contentBlocks: [
  {
    id: 1729089234,
    type: "text",
    content: "Introduction text..."
  },
  {
    id: 1729089235,
    type: "image",
    file: File object,      // For new uploads
    preview: "blob:...",    // Preview URL
    imageUrl: "/storage..." // For existing images
  }
]
```

## Validation Rules

### Post

- Title: Required, max 255 chars
- Category: Required, must exist
- Status: Required, must be draft/published/archived
- Content: Optional
- Images: Optional, each max 5MB

### Images

- Types: JPEG, PNG, JPG, GIF
- Max size: 5MB per image
- Multiple images allowed

## Component Structure

### CreateEditNewsPost.jsx

```
├── Form Header
│   ├── Back button
│   └── Title
├── Basic Info Section
│   ├── Title input
│   ├── Category dropdown
│   ├── Excerpt textarea
│   └── Status selector
├── Content Blocks Section
│   ├── Add Text button
│   ├── Add Image button
│   └── Content blocks list
│       ├── Text block (textarea)
│       └── Image block (file input + preview)
├── Actions
│   ├── Preview button
│   └── Save button
└── Preview Mode
    └── Read-only content display
```

## Testing Checklist

### Create Post

- [ ] Can create post with title only
- [ ] Can create post with category
- [ ] Can create post with excerpt
- [ ] Can add text blocks
- [ ] Can add image blocks
- [ ] Can upload images successfully
- [ ] Images display in preview
- [ ] Can reorder blocks
- [ ] Can delete blocks
- [ ] Can save as draft
- [ ] Can save as published
- [ ] Preview mode works
- [ ] Post appears in list after save

### Edit Post

- [ ] Can load existing post
- [ ] Existing images display correctly
- [ ] Can modify title
- [ ] Can change category
- [ ] Can change status
- [ ] Can add new blocks
- [ ] Can modify existing blocks
- [ ] Can delete blocks
- [ ] Can upload new images
- [ ] Changes save correctly

### Display

- [ ] Images load from correct URL
- [ ] No broken image icons
- [ ] Images use base_url correctly
- [ ] Both new and old posts display images

## Troubleshooting

### Images Not Displaying

**Problem**: Uploaded images not showing  
**Check**:

1. Storage link exists: `public/storage → ../storage/app/public`
2. Files exist in: `storage/app/public/news_posts/`
3. APP_URL correct in `.env`
4. `filesystems.php` uses relative URLs
5. Frontend uses `config.base_url`

**Solution**:

```bash
# Check storage link
cd public
ls -l storage

# Check files exist
cd storage/app/public/news_posts
ls

# Clear config
php artisan config:clear

# Refresh browser
Ctrl + Shift + R
```

### Upload Fails

**Problem**: Image upload returns error  
**Check**:

1. File size < 5MB
2. File type is JPG/PNG/GIF
3. Storage folder writable
4. Disk space available

**Solution**:

```bash
# Check permissions
icacls "storage\app\public\news_posts" /grant Users:F
```

### Preview Not Working

**Problem**: Preview button shows nothing  
**Check**:

1. Content blocks have data
2. Images have preview or imageUrl
3. No console errors

**Solution**:

- Open DevTools (F12)
- Check Console for errors
- Check Network tab for failed requests

## Best Practices

### Content Creation

1. Write engaging titles (50-60 chars)
2. Use excerpts for SEO (150-160 chars)
3. Add alt text to images
4. Balance text and images
5. Use high-quality images
6. Optimize images before upload
7. Save drafts frequently

### Image Guidelines

- Use JPG for photos
- Use PNG for graphics/screenshots
- Compress images before upload
- Aim for < 500KB per image
- Use descriptive filenames
- Consider mobile viewing

### Organization

- Use consistent category structure
- Draft first, publish after review
- Archive old posts instead of deleting
- Use search to find posts quickly
- Regular content audits

## Common Use Cases

### News Article

```
1. Title: "Major Tech Conference Announced"
2. Category: Technology
3. Status: Published
4. Blocks:
   - Text: Introduction
   - Image: Conference logo
   - Text: Details
   - Image: Venue photo
   - Text: How to register
```

### Product Launch

```
1. Title: "Introducing Our New Product"
2. Category: Products
3. Status: Published
4. Blocks:
   - Text: Announcement
   - Image: Product hero image
   - Text: Key features
   - Image: Feature screenshot 1
   - Image: Feature screenshot 2
   - Text: Pricing and availability
```

### Tutorial

```
1. Title: "How to Setup Your Account"
2. Category: Tutorials
3. Status: Published
4. Blocks:
   - Text: Introduction
   - Image: Step 1 screenshot
   - Text: Step 1 explanation
   - Image: Step 2 screenshot
   - Text: Step 2 explanation
   - Image: Final result
   - Text: Conclusion
```

---

**Status**: ✅ Fully functional and tested  
**Last Updated**: October 16, 2025  
**Ready to use**: Create your first news post now! 🎉
