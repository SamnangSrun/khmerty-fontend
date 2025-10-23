# Reading Time Feature ✅

## Overview

Added a "reading time" calculator to news posts that estimates how long it will take users to read an article.

## Changes Made

### 1. News.jsx (News Listing Page)

**Added `calculateReadingTime` function:**

```javascript
const calculateReadingTime = (content) => {
  if (!content) return "1 min read";

  // Strip HTML tags and get plain text
  const plainText = stripHtmlTags(content);

  // Average reading speed is 200-250 words per minute
  const wordsPerMinute = 200;
  const wordCount = plainText.trim().split(/\s+/).length;
  const readingTime = Math.ceil(wordCount / wordsPerMinute);

  return `${readingTime} min read`;
};
```

**Updated Meta Info Display:**

- Added reading time next to date and views
- Format: "📖 X min read"

**Location:** `src/pages/Index/News.jsx`

---

### 2. NewsDetail.jsx (Individual News Article Page)

**Added `calculateReadingTime` function:**

- Same calculation logic as News.jsx
- Calculates based on word count
- Uses 200 words per minute as average reading speed

**Updated Meta Info Display:**

- Shows author, date, views, and reading time
- Format: "📖 X min read"

**Location:** `src/pages/Index/NewsDetail.jsx`

---

## How It Works

### Reading Time Calculation

1. **Strip HTML Tags**

   - Removes all HTML formatting from content
   - Keeps only plain text

2. **Count Words**

   - Splits text by whitespace
   - Counts total words

3. **Calculate Time**

   - Uses 200 words per minute (average reading speed)
   - Formula: `Math.ceil(wordCount / 200)`
   - Rounds up to nearest minute

4. **Display Format**
   - "1 min read" for short articles
   - "5 min read" for medium articles
   - "15 min read" for long articles

---

## User Experience

### On News Listing Page (`/news`)

Each news card now shows:

- 📅 Publication date
- 👁️ View count
- 📖 Reading time estimate

**Example:**

```
Title: "Breaking News: New Feature Released"
[Image]
Lorem ipsum dolor sit amet...

📅 Oct 19, 2025  👁️ 120  📖 5 min read

[Read More →]  [🔖]
```

---

### On News Detail Page (`/news/:id`)

Article header shows:

- 👤 Author name
- 📅 Publication date (full format)
- 👁️ View count
- 📖 Reading time estimate

**Example:**

```
Breaking News: New Feature Released

👤 By Admin  📅 October 19, 2025  👁️ 120 views  📖 5 min read
```

---

## Technical Details

### Reading Speed Reference

- **Average reading speed:** 200-250 words per minute
- **Implementation uses:** 200 wpm (conservative estimate)
- **Calculation:** Always rounds UP to ensure users have enough time

### Word Count Calculation

```javascript
const wordCount = plainText.trim().split(/\s+/).length;
```

- Trims whitespace
- Splits by any whitespace characters (spaces, tabs, newlines)
- Counts resulting array length

### HTML Stripping

```javascript
const doc = new DOMParser().parseFromString(html, "text/html");
return doc.body.textContent || "";
```

- Uses native DOMParser
- Safely removes all HTML tags
- Returns clean text content

---

## Examples

### Short Article (200 words)

- Reading time: **1 min read**
- Content: News brief, announcement

### Medium Article (1000 words)

- Reading time: **5 min read**
- Content: Standard news article, blog post

### Long Article (3000 words)

- Reading time: **15 min read**
- Content: In-depth analysis, tutorial

---

## Benefits

✅ **User Experience**

- Users know time commitment before reading
- Helps users choose what to read based on available time
- Sets proper expectations

✅ **Engagement**

- Users more likely to complete articles they start
- Reduces bounce rate
- Encourages reading appropriate-length content

✅ **Professionalism**

- Common feature on modern news/blog platforms
- Makes content look more professional
- Industry standard practice

---

## Display Locations

### 1. News Listing Page

- **File:** `src/pages/Index/News.jsx`
- **Location:** Meta info section of each card
- **Shows:** Alongside date and views

### 2. News Detail Page

- **File:** `src/pages/Index/NewsDetail.jsx`
- **Location:** Article header meta info
- **Shows:** Alongside author, date, and views

---

## Testing

### Test Different Article Lengths

**Short Article (< 500 words):**

- Expected: 1-2 min read
- Test: Create a brief news announcement

**Medium Article (500-1500 words):**

- Expected: 3-7 min read
- Test: Standard blog post

**Long Article (> 2000 words):**

- Expected: 10+ min read
- Test: In-depth tutorial or guide

### Test HTML Content

- Create article with HTML formatting
- Verify reading time ignores HTML tags
- Only counts actual text content

### Test Edge Cases

- Empty content → "1 min read"
- Very short content → "1 min read"
- Content with lots of whitespace → Accurate count

---

## Future Enhancements

### Possible Improvements:

1. **Adjustable Reading Speed**

   ```javascript
   // Allow users to set their reading speed
   const userReadingSpeed = 250; // words per minute
   ```

2. **Language-Specific Speeds**

   ```javascript
   // Different languages have different reading speeds
   const readingSpeedsByLanguage = {
     en: 200,
     km: 180, // Khmer might be slower
   };
   ```

3. **Consider Images/Media**

   ```javascript
   // Add extra time for viewing images
   const imageCount = post.images?.length || 0;
   const imageTime = imageCount * 0.5; // 30 seconds per image
   ```

4. **Complexity Factor**
   ```javascript
   // Adjust for technical/complex content
   const hasCodeBlocks = content.includes("<code>");
   if (hasCodeBlocks) readingTime *= 1.5;
   ```

---

## Related Files

- ✅ `src/pages/Index/News.jsx` - News listing with reading time
- ✅ `src/pages/Index/NewsDetail.jsx` - Article view with reading time
- 📄 `READING_TIME_FEATURE.md` - This documentation

---

## Status: ✅ Complete

Both news pages now display reading time estimates for all published articles!

Users can see how long articles will take to read before clicking through.
