# 📰 News Feature - Visual Layout Guide

## Page Layouts

### 1. News Browse Page (`/news`)

```
┌────────────────────────────────────────────────────────────────┐
│  Navbar: [Home] [Books] [News] [About] [Contact] 🔔 👤        │
└────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────┐
│  📰 News & Updates                                              │
│  Stay updated with the latest news and articles                │
│                                                                 │
│  ┌─────────────────┬─────────────────┐                        │
│  │ All News        │ 🔖 Saved News (3)│                        │
│  └─────────────────┴─────────────────┘                        │
│  ═════════                                                      │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │ Filters                                                   │ │
│  │ ┌──────────────────────┬──────────────────────────────┐ │ │
│  │ │ 🔍 Search news...    │ 🏷️ All Categories          │ │ │
│  │ └──────────────────────┴──────────────────────────────┘ │ │
│  │                                                           │ │
│  │ Active filters: [Search: "test" ×] [Category: Tech ×]   │ │
│  └──────────────────────────────────────────────────────────┘ │
│                                                                 │
│  Showing 12 articles                                            │
│                                                                 │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐                    │
│  │ [IMAGE]  │  │ [IMAGE]  │  │ [IMAGE]  │                    │
│  │ Tech     │  │ Sports   │  │ Health   │                    │
│  │          │  │          │  │          │                    │
│  │ Article  │  │ Article  │  │ Article  │                    │
│  │ Title 1  │  │ Title 2  │  │ Title 3  │                    │
│  │          │  │          │  │          │                    │
│  │ Article  │  │ Article  │  │ Article  │                    │
│  │ excerpt  │  │ excerpt  │  │ excerpt  │                    │
│  │ text...  │  │ text...  │  │ text...  │                    │
│  │          │  │          │  │          │                    │
│  │ 📅 Oct 16│  │ 📅 Oct 15│  │ 📅 Oct 14│                    │
│  │ 👁️ 245   │  │ 👁️ 189   │  │ 👁️ 356   │                    │
│  │          │  │          │  │          │                    │
│  │ Read More│  │ Read More│  │ Read More│                    │
│  │      🔖  │  │      🔖  │  │      🔖  │  ← Bookmark        │
│  └──────────┘  └──────────┘  └──────────┘                    │
│                                                                 │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐                    │
│  │ [IMAGE]  │  │ [IMAGE]  │  │ [IMAGE]  │                    │
│  │ Article  │  │ Article  │  │ Article  │                    │
│  │ Title 4  │  │ Title 5  │  │ Title 6  │                    │
│  └──────────┘  └──────────┘  └──────────┘                    │
│                                                                 │
└────────────────────────────────────────────────────────────────┘
```

### 2. News Detail Page (`/news/:id`)

```
┌────────────────────────────────────────────────────────────────┐
│  Navbar: [Home] [Books] [News] [About] [Contact] 🔔 👤        │
└────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────┐
│  ⬅️ Back to News                                                │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │                                                           │ │
│  │  Technology                                               │ │
│  │                                                           │ │
│  │  Breaking News: AI Revolution in 2025                    │ │
│  │                                                           │ │
│  │  👤 By John Doe  📅 October 16, 2025  👁️ 1,234 views     │ │
│  │                                                           │ │
│  │  ┌─────────────────────────────────────────────────────┐│ │
│  │  │                                                       ││ │
│  │  │           [FEATURED IMAGE]                            ││ │
│  │  │                                                       ││ │
│  │  └─────────────────────────────────────────────────────┘│ │
│  │                                                           │ │
│  │  Share: [f] [𝕏] [in] [📋]        [🔖 Saved]             │ │
│  │  ───────────────────────────────────────────────────────│ │
│  │                                                           │ │
│  │  Full article content goes here with rich text           │ │
│  │  formatting. Lorem ipsum dolor sit amet, consectetur     │ │
│  │  adipiscing elit. Sed do eiusmod tempor incididunt       │ │
│  │  ut labore et dolore magna aliqua.                       │ │
│  │                                                           │ │
│  │  Ut enim ad minim veniam, quis nostrud exercitation      │ │
│  │  ullamco laboris nisi ut aliquip ex ea commodo           │ │
│  │  consequat. Duis aute irure dolor in reprehenderit       │ │
│  │  in voluptate velit esse cillum dolore eu fugiat         │ │
│  │  nulla pariatur.                                          │ │
│  │                                                           │ │
│  │  Gallery                                                  │ │
│  │  ┌────────┐ ┌────────┐ ┌────────┐                       │ │
│  │  │[IMAGE] │ │[IMAGE] │ │[IMAGE] │                       │ │
│  │  └────────┘ └────────┘ └────────┘                       │ │
│  │                                                           │ │
│  └──────────────────────────────────────────────────────────┘ │
│                                                                 │
│  Related Articles                                               │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐                    │
│  │ [IMAGE]  │  │ [IMAGE]  │  │ [IMAGE]  │                    │
│  │ Related  │  │ Related  │  │ Related  │                    │
│  │ Article 1│  │ Article 2│  │ Article 3│                    │
│  │ 📅 Oct 15│  │ 📅 Oct 14│  │ 📅 Oct 13│                    │
│  └──────────┘  └──────────┘  └──────────┘                    │
│                                                                 │
└────────────────────────────────────────────────────────────────┘
```

### 3. Saved News Tab View

```
┌────────────────────────────────────────────────────────────────┐
│  📰 News & Updates                                              │
│                                                                 │
│  ┌─────────────────┬─────────────────┐                        │
│  │ All News        │ 🔖 Saved News (5)│                        │
│  └─────────────────┴─────────────────┘                        │
│                      ═════════                                  │
│                                                                 │
│  Showing 5 articles                                             │
│                                                                 │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐                    │
│  │ [IMAGE]  │  │ [IMAGE]  │  │ [IMAGE]  │                    │
│  │ Saved    │  │ Saved    │  │ Saved    │                    │
│  │ Article 1│  │ Article 2│  │ Article 3│                    │
│  │      🔖  │  │      🔖  │  │      🔖  │  ← Filled bookmark │
│  └──────────┘  └──────────┘  └──────────┘                    │
│                                                                 │
└────────────────────────────────────────────────────────────────┘
```

### 4. Mobile View (News Browse)

```
┌─────────────────────┐
│ ☰  News    🔔  👤  │
└─────────────────────┘

┌─────────────────────┐
│ 📰 News & Updates   │
│                     │
│ [All] [Saved (3)]   │
│ ═════               │
│                     │
│ ┌─────────────────┐ │
│ │ 🔍 Search...    │ │
│ │ 🏷️ Categories   │ │
│ └─────────────────┘ │
│                     │
│ ┌─────────────────┐ │
│ │   [IMAGE]       │ │
│ │   Tech          │ │
│ │                 │ │
│ │   Article Title │ │
│ │                 │ │
│ │   Excerpt text  │ │
│ │   goes here...  │ │
│ │                 │ │
│ │   📅 Oct 16     │ │
│ │   👁️ 245        │ │
│ │                 │ │
│ │   Read More  🔖 │ │
│ └─────────────────┘ │
│                     │
│ ┌─────────────────┐ │
│ │   [IMAGE]       │ │
│ │   Article 2     │ │
│ └─────────────────┘ │
│                     │
└─────────────────────┘
```

## Component Breakdown

### News Card Component

```
┌──────────────────────┐
│                      │
│    [IMAGE 200px]     │  ← Thumbnail
│                      │
├──────────────────────┤
│ [Category Badge]     │  ← Blue badge
│                      │
│ Article Title Here   │  ← Bold, 2 lines max
│                      │
│ Article excerpt      │  ← Gray text, 3 lines
│ text goes here to    │
│ give preview...      │
│                      │
│ 📅 Oct 16  👁️ 245   │  ← Meta info
│                      │
├──────────────────────┤
│ Read More →     🔖   │  ← Actions
└──────────────────────┘
```

### Filter Section

```
┌────────────────────────────────────────────┐
│  ┌──────────────────┬──────────────────┐  │
│  │ 🔍 Search...     │ 🏷️ All Categories│  │
│  └──────────────────┴──────────────────┘  │
│                                            │
│  Active filters:                           │
│  [Search: "AI" ×]  [Category: Tech ×]     │
└────────────────────────────────────────────┘
```

### Share Buttons

```
Share: [f Facebook] [𝕏 Twitter] [in LinkedIn] [📋 Copy]
       └─ Blue     └─ Sky      └─ Blue       └─ Gray
```

### Save Button States

```
Not Saved:  [🔖 Save]     ← Gray background
Saved:      [🔖 Saved]    ← Blue background
```

## Color Scheme

### Light Mode:

```
Background:     #F9FAFB (Gray-50)
Cards:          #FFFFFF (White)
Text:           #111827 (Gray-900)
Secondary Text: #6B7280 (Gray-600)
Primary:        #3B82F6 (Blue-600)
Border:         #E5E7EB (Gray-200)
```

### Dark Mode:

```
Background:     #0a0a0a (Very Dark)
Cards:          #1a1a1a (Dark Gray)
Text:           #FFFFFF (White)
Secondary Text: #9CA3AF (Gray-400)
Primary:        #60A5FA (Blue-400)
Border:         #374151 (Gray-700)
```

## Spacing & Layout

### Grid Layout:

```
Desktop (lg):   3 columns, gap-6 (24px)
Tablet (md):    2 columns, gap-6 (24px)
Mobile (sm):    1 column, gap-4 (16px)
```

### Card Padding:

```
Image: No padding (full width)
Content: p-5 (20px all sides)
```

### Container:

```
max-width: 7xl (1280px)
padding: px-4 sm:px-6 lg:px-8
```

## Icons Used

### Navigation & Actions:

- 📰 News (header icon)
- 🔖 Save/Bookmark
- 🔍 Search
- 🏷️ Category tag
- ❌ Close/Remove filter
- ⬅️ Back arrow
- 👁️ Views
- 📅 Calendar/Date
- 👤 Author/User

### Social Share:

- [f] Facebook
- [𝕏] Twitter/X
- [in] LinkedIn
- 📋 Copy Link

### Status:

- ✅ Success
- ⚠️ Warning
- ❌ Error
- ℹ️ Info

## Responsive Breakpoints

```javascript
sm: 640px   // Mobile landscape
md: 768px   // Tablet
lg: 1024px  // Desktop
xl: 1280px  // Large desktop
```

## Animation & Transitions

### Hover Effects:

- Cards: `hover:shadow-xl`
- Images: `hover:scale-110` (10% zoom)
- Buttons: `hover:bg-blue-700`
- Links: `hover:text-blue-600`

### Transitions:

- All: `transition-colors duration-300`
- Images: `transition-transform duration-300`
- Shadows: `transition-shadow duration-300`

## Loading States

### Initial Load:

```
┌───────────────────┐
│                   │
│   ⭕ Loading...   │  ← Spinning circle
│                   │
└───────────────────┘
```

### Empty State:

```
┌───────────────────┐
│                   │
│       📭          │
│                   │
│  No news found    │
│                   │
└───────────────────┘
```

## Toast Notifications

```
Position: top-right
Duration: 3 seconds

Success:  ✅ News saved successfully
Error:    ❌ Failed to save news
Info:     ℹ️ Please login to save news
```

## Accessibility Features

- ✅ ARIA labels on buttons
- ✅ Keyboard navigation
- ✅ Focus states
- ✅ Alt text on images
- ✅ Semantic HTML
- ✅ Color contrast (WCAG AA)

---

This visual guide shows exactly how the News feature looks and behaves! 🎨
