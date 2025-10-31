# Blood Drives Page - Quick Visual Guide

## 🎨 Page Layout

```
┌─────────────────────────────────────────────────────────────┐
│                     HERO SECTION (Red Gradient)             │
│  Upcoming Blood Drives                                      │
│  Find a convenient location and time to donate blood        │
│                                                             │
│  [📋 Grid View]  [📅 Calendar View]  ← Toggle Buttons      │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    GRID VIEW (Default)                      │
│                                                             │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐                 │
│  │  IMAGE   │  │  IMAGE   │  │  IMAGE   │                 │
│  │ Featured │  │          │  │ Featured │                 │
│  │          │  │          │  │          │                 │
│  ├──────────┤  ├──────────┤  ├──────────┤                 │
│  │ Title    │  │ Title    │  │ Title    │                 │
│  │ 📅 Date  │  │ 📅 Date  │  │ 📅 Date  │                 │
│  │ ⏰ Time  │  │ ⏰ Time  │  │ ⏰ Time  │                 │
│  │ 📍 Place │  │ 📍 Place │  │ 📍 Place │                 │
│  │          │  │          │  │          │                 │
│  │ Progress │  │ Progress │  │ Progress │                 │
│  │ ▓▓▓▓▓▓░░ │  │ ▓▓▓▓░░░░ │  │ ▓▓▓▓▓░░░ │                 │
│  │          │  │          │  │          │                 │
│  │ [Details]│  │ [Details]│  │ [Details]│                 │
│  │[Register]│  │[Register]│  │[Register]│                 │
│  └──────────┘  └──────────┘  └──────────┘                 │
│                                                             │
│  ┌──────────┐  ┌──────────┐                               │
│  │  IMAGE   │  │  IMAGE   │                               │
│  └──────────┘  └──────────┘                               │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                   CALENDAR VIEW MODE                        │
│                                                             │
│  ┌─────────────┐  ┌──────────────────────────────────────┐ │
│  │  CALENDAR   │  │  Drives on Friday, October 25, 2025  │ │
│  │             │  │                                       │ │
│  │  Oct 2025   │  │  ┌────────────────────────────────┐  │ │
│  │ S M T W T F │  │  │ IMAGE                          │  │ │
│  │       1 2 3 │  │  │ Community Center Drive         │  │ │
│  │ 4 5 6 7 8 9 │  │  ├────────────────────────────────┤  │ │
│  │10 11 12 13  │  │  │ 📅 Oct 25  ⏰ 9AM-4PM         │  │ │
│  │14 15 16 17  │  │  │ 📍 Downtown Community Center   │  │ │
│  │18 19 20 21  │  │  │ Progress: 45/50 slots          │  │ │
│  │22 23 24[25] │  │  │ [View Details] [Register]      │  │ │
│  │   (red)     │  │  └────────────────────────────────┘  │ │
│  │26 27 28 29  │  │                                       │ │
│  │30 31        │  │  (Drives for selected date shown)     │ │
│  │             │  │                                       │ │
│  │ Red dates = │  │                                       │ │
│  │ Have events │  │                                       │ │
│  └─────────────┘  └──────────────────────────────────────┘ │
│   (Sticky)             (Scrollable)                         │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    DETAIL MODAL (Popup)                     │
│  ┌───────────────────────────────────────────────────────┐  │
│  │ ┌─────────────────────────────────────────────────┐ │  │
│  │ │              LARGE IMAGE HEADER                 │X│  │
│  │ │  ⭐ Featured Event                              │ │  │
│  │ │                                                  │ │  │
│  │ │  Community Center Drive                         │ │  │
│  │ │  [Community]                                    │ │  │
│  │ └─────────────────────────────────────────────────┘ │  │
│  │                                                      │  │
│  │  Event Details          │    About This Drive       │  │
│  │  ─────────────────────  │    ───────────────────    │  │
│  │  📅 Date                │    Join us for our...     │  │
│  │  Friday, Oct 25, 2025   │                           │  │
│  │                         │    Available Slots:       │  │
│  │  ⏰ Time                │    45 / 50                │  │
│  │  9:00 AM - 4:00 PM      │    ▓▓▓▓▓▓▓▓░░           │  │
│  │                         │                           │  │
│  │  📍 Location            │    Requirements:          │  │
│  │  Downtown Community     │    ✓ Valid ID             │  │
│  │  Center                 │    ✓ Age 18+              │  │
│  │  123 Main Street...     │    ✓ Weight > 110 lbs     │  │
│  │                         │                           │  │
│  │  👥 Organizer           │                           │  │
│  │  Red Cross              │                           │  │
│  │                         │                           │  │
│  │  📞 Contact             │                           │  │
│  │  +1-555-0200            │                           │  │
│  │  events@redcross.org    │                           │  │
│  │                         │                           │  │
│  │  ──────────────────────────────────────────────────   │  │
│  │  [       Close       ] [  Register for This Drive ] │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

---

## 🎨 Visual Elements Key

### Event Card Structure
```
┌─────────────────────────┐
│     HERO IMAGE          │ ← 800x600px Unsplash
│     (Blood donation)    │
│  ⭐ Featured (if true)  │ ← Yellow badge (top-right)
│  [Category] (bottom)    │ ← Red badge (Community/Hospital/etc)
└─────────────────────────┘
┌─────────────────────────┐
│ Title (Bold, Large)     │ ← 20px font, font-bold
│                         │
│ 📅 October 25, 2025     │ ← Icon + formatted date
│ ⏰ 9:00 AM - 4:00 PM    │ ← Icon + time range
│ 📍 Downtown Center      │ ← Icon + location
│                         │
│ Description text that   │ ← 2-line truncation
│ gets cut off after...   │
│                         │
│ Slots Available         │
│ 45/50                   │
│ ▓▓▓▓▓▓▓▓░░░░░░░░       │ ← Progress bar (red gradient)
│                         │
│ [View Details]          │ ← Gray button
│ [   Register   ]        │ ← Red gradient button
└─────────────────────────┘
```

### Calendar Highlights
```
Calendar Day States:
━━━━━━━━━━━━━━━━━━━
┌───┐  Normal day (white)
│ 15│
└───┘

┌───┐  Has events (light red + dot)
│●25│  ← Red background (#fecaca)
└───┘     Dot at bottom (#991b1b)

┌───┐  Selected date (dark red gradient)
│■25│  ← White text, gradient bg
└───┘

┌───┐  Today (light red, bold)
│▣17│  ← Red text, light background
└───┘
```

### Progress Bar
```
Available Slots Visualization:
━━━━━━━━━━━━━━━━━━━━━━━━━━
Slots Available: 45 / 50

Full width = 50 slots
Filled = 5 booked (10%)
Empty = 45 available (90%)

Visual:
▓▓░░░░░░░░░░░░░░░░░░ (90% empty)
│  │
│  └─ Empty (gray)
└──── Filled (red gradient)
```

### Modal Layout Grid
```
┌─────────────────────────────────────┐
│     FULL-WIDTH IMAGE HEADER         │
│           (h-64 = 256px)            │
│                                     │
│  Title overlaid on image            │
└─────────────────────────────────────┘
┌───────────────────┬─────────────────┐
│                   │                 │
│  EVENT DETAILS    │  ABOUT & INFO   │
│  (Left Column)    │  (Right Column) │
│                   │                 │
│  • Date           │  • Description  │
│  • Time           │  • Slots chart  │
│  • Location       │  • Requirements │
│  • Organizer      │                 │
│  • Contact        │                 │
│                   │                 │
└───────────────────┴─────────────────┘
┌─────────────────────────────────────┐
│  [   Close Button   ]               │
│  [ Register Button  ] (Red gradient)│
└─────────────────────────────────────┘
```

---

## 🎨 Color Palette Used

### Primary Colors
```css
Blood Red Gradient:
from-blood-600 (#dc2626)
to-blood-700   (#b91c1c)

Background:
from-gray-50   (#f9fafa)
to-blood-50    (#fef2f2)
```

### Accent Colors
```css
Featured Badge:
bg-yellow-400   (#fbbf24)
text-yellow-900 (#78350f)

Category Badge:
bg-blood-600    (#dc2626)
text-white      (#ffffff)

Calendar Dates:
Light red: #fecaca
Dark red:  #991b1b
```

### Text Colors
```css
Headings:  text-gray-900 (#111827)
Body:      text-gray-600 (#4b5563)
Links:     text-blood-600 (#dc2626)
Muted:     text-gray-500 (#6b7280)
```

---

## 🎬 Animations

### Card Hover
```
Initial State:
  transform: translateY(0) scale(1)
  shadow: lg

On Hover:
  transform: translateY(-8px) scale(1.02)
  shadow: 2xl
  transition: 300ms ease
```

### Button Interactions
```
Hover:
  scale: 1.05
  
Tap/Click:
  scale: 0.95
  
Release:
  scale: 1.05 → 1.0 (spring)
```

### Modal Entrance
```
Backdrop:
  opacity: 0 → 1 (300ms)

Modal:
  opacity: 0 → 1
  scale: 0.9 → 1.0
  duration: 300ms
  easing: ease-out
```

### View Mode Toggle
```
Active Button:
  bg: white
  color: blood-600
  shadow: lg
  
Inactive Button:
  bg: blood-500
  color: white
  shadow: none
  
Transition: 300ms all
```

---

## 📐 Responsive Breakpoints

### Mobile (< 768px)
```
Calendar View: Stack vertically
Grid View:     1 column
Cards:         Full width
Modal:         Full screen (bottom sheet)
```

### Tablet (768px - 1024px)
```
Calendar View: Side-by-side (40/60 split)
Grid View:     2 columns
Cards:         Half width
Modal:         Centered (90% width)
```

### Desktop (> 1024px)
```
Calendar View: Side-by-side (33/67 split)
Grid View:     3 columns
Cards:         Third width
Modal:         Centered (max-w-4xl)
```

---

## 🎯 Interactive States

### Card States
```
Default:    White bg, shadow-lg
Hover:      Lifted (-8px), shadow-2xl
Active:     Pressed (scale 0.98)
Selected:   Border-2 border-blood-600
```

### Calendar Date States
```
Normal:     White, gray text
Has Event:  Light red bg, red text, dot
Today:      Light red bg, bold text
Selected:   Dark red gradient, white text
```

### Button States
```
Default:    Gradient bg, white text
Hover:      Scaled up (1.05), brighter
Active:     Scaled down (0.95)
Disabled:   Gray, cursor-not-allowed
Loading:    Spinner, disabled
```

---

## 📱 Touch Targets

All interactive elements meet accessibility guidelines:
```
Minimum Touch Target: 44px × 44px

Button:        px-8 py-4 (128px × 64px minimum)
Calendar Day:  p-0.75 (48px × 48px)
Card Buttons:  px-4 py-2 (96px × 48px)
Close Button:  w-10 h-10 (40px × 40px) + padding
```

---

**Visual Guide Complete!**
**For live demo, visit: http://localhost:3011/drives**
