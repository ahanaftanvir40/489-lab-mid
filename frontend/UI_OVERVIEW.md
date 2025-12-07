# Bangladesh Landmarks App - UI Overview

## Application Architecture

### Navigation Structure
```
┌─────────────────────────────────────┐
│         Header (Blue)               │
│    "Landmark Map" / Title           │
├─────────────────────────────────────┤
│                                     │
│         MAIN CONTENT AREA           │
│         (Tab-Specific Views)        │
│                                     │
├─────────────────────────────────────┤
│     Bottom Tab Navigation           │
│  [Map] [Records] [New Entry]        │
└─────────────────────────────────────┘
```

## Screen Layouts

### 1. Overview Screen (Map View)
```
┌─────────────────────────────────────┐
│         Landmark Map                │
├─────────────────────────────────────┤
│                                     │
│         📍                          │
│    Interactive Map View             │
│                                     │
│         📍      📍                  │
│                                     │
│     📍              📍              │
│                                     │
│         (Bangladesh Centered)       │
│                                     │
├─────────────────────────────────────┤
│  Bottom Sheet (on marker tap)      │
│  ┌───────────────────────────────┐ │
│  │  Landmark Title               │ │
│  │  [Image Preview]              │ │
│  │  📍 23.6850°N, 90.3563°E     │ │
│  │  Description text...          │ │
│  │  [Edit ✏️] [Delete 🗑️]       │ │
│  └───────────────────────────────┘ │
└─────────────────────────────────────┘
```

### 2. Records Screen (List View)
```
┌─────────────────────────────────────┐
│         All Landmarks               │
├─────────────────────────────────────┤
│  5 Landmarks                        │
├─────────────────────────────────────┤
│  ┌─────────────────────────────┐   │
│  │  [Landmark Image]           │   │
│  │  National Martyrs Memorial  │   │
│  │  📍 23.9106°N, 90.2656°E   │   │
│  │  National monument...       │   │
│  │  🕐 Dec 7, 2025   Swipe →  │   │
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │  [Landmark Image]           │   │
│  │  Ahsan Manzil              │   │
│  │  📍 23.7086°N, 90.4058°E   │   │
│  │  Pink Palace in Old Dhaka   │   │
│  │  🕐 Dec 7, 2025   Swipe →  │   │
│  └─────────────────────────────┘   │
│                                     │
│  (Scrollable list continues...)     │
│                                     │
├─────────────────────────────────────┤
│  [Map] [Records] [New Entry]        │
└─────────────────────────────────────┘

Swipe Action Reveal:
┌─────────────────────────────┐
│  Landmark Card      │ Edit  │ Delete │
└─────────────────────────────┘
                      (Blue) (Red)
```

### 3. New Entry Screen (Form)
```
┌─────────────────────────────────────┐
│         Add Landmark                │
├─────────────────────────────────────┤
│                                     │
│  Title *                            │
│  ┌─────────────────────────────┐   │
│  │ Enter landmark title        │   │
│  └─────────────────────────────┘   │
│                                     │
│  Location Coordinates *  [Detect GPS]│
│  ┌─────────┐  ┌──────────┐         │
│  │Latitude │  │Longitude │         │
│  └─────────┘  └──────────┘         │
│                                     │
│  Description (Optional)             │
│  ┌─────────────────────────────┐   │
│  │                             │   │
│  │ Enter description           │   │
│  └─────────────────────────────┘   │
│                                     │
│  Image *                            │
│  ┌─────────────────────────────┐   │
│  │      📷                      │   │
│  │  No image selected           │   │
│  └─────────────────────────────┘   │
│                                     │
│  [📷 Gallery] [📸 Take Photo]      │
│                                     │
│  Images resized to 800×600          │
│                                     │
│  ┌─────────────────────────────┐   │
│  │     ✓ Add Landmark          │   │
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │     ✕ Cancel                │   │
│  └─────────────────────────────┘   │
│                                     │
├─────────────────────────────────────┤
│  [Map] [Records] [New Entry]        │
└─────────────────────────────────────┘
```

## UI Components Breakdown

### Bottom Tab Bar
- **Position**: Fixed at bottom
- **Height**: 60px
- **Style**: White background with border
- **Active Color**: Blue (#2563eb)
- **Inactive Color**: Gray (#6b7280)
- **Tabs**:
  1. Overview - Map icon
  2. Records - List icon
  3. New Entry - Add circle icon

### Map View Features
- **Provider**: React Native Maps (supports OpenStreetMap)
- **Center**: Bangladesh (23.6850°N, 90.3563°E)
- **Markers**: Red location pins with custom styling
- **Map Style**: Night/dark themed with custom colors
- **Zoom**: 5-degree lat/long delta
- **Interaction**: Tap markers to open bottom sheet

### Bottom Sheet Panel
- **States**: Collapsed (-1), 25%, 40%
- **Background**: White with rounded top corners
- **Shadow**: Elevated with shadow
- **Handle**: Drag indicator at top
- **Content**:
  - Bold title (24px)
  - Image preview (150px height)
  - Coordinates with location icon
  - Description text
  - Two action buttons side-by-side

### Landmark Cards (List)
- **Layout**: Card-based with shadow
- **Spacing**: 16px margin between cards
- **Components**:
  - Top: Full-width image (180px)
  - Title: Bold, 20px
  - Location: Icon + coordinates
  - Description: 2-line truncate
  - Footer: Date + swipe hint
- **Swipe Actions**:
  - Left swipe reveals Edit (blue) and Delete (red)
  - 80px width per action

### Form Inputs
- **Style**: White background, gray border
- **Border Radius**: 8px
- **Padding**: 12px
- **Font Size**: 16px
- **Labels**: Bold, 14px, dark gray
- **Required Fields**: Marked with asterisk (*)

### Buttons
- **Primary (Add/Submit)**: Blue background, white text
- **Secondary (Cancel)**: White with gray border
- **Delete**: Red background, white text
- **Edit**: Blue background, white text
- **Height**: 48-56px
- **Border Radius**: 8px
- **Icon + Text**: Centered with gap

### Image Picker
- **Placeholder**: Dashed border box, 200px height
- **Preview**: Rounded corners, full width
- **Remove Button**: Red circle in top-right corner
- **Selection Buttons**: Two equal-width buttons with icons

## Color Palette

### Primary Colors
- **Primary Blue**: #2563eb (buttons, links, active states)
- **Primary Dark**: #1e40af (hover states)
- **Danger Red**: #ef4444 (delete, markers)
- **Success Green**: #10b981 (success states)

### Neutral Colors
- **Background**: #f3f4f6 (light gray)
- **Surface**: #ffffff (white cards, inputs)
- **Text Primary**: #1f2937 (dark gray)
- **Text Secondary**: #6b7280 (medium gray)
- **Text Light**: #9ca3af (light gray)
- **Border**: #e5e7eb (light border)
- **Border Dark**: #d1d5db (medium border)

### Map Theme (Night Mode)
- **Land**: #242f3e (dark blue-gray)
- **Water**: #17263c (dark blue)
- **Roads**: Custom styled
- **Labels**: Muted colors

## Typography

### Font Sizes
- **Heading**: 24-28px (screen titles)
- **Title**: 20px (card titles)
- **Body**: 16px (inputs, buttons)
- **Secondary**: 14px (labels, descriptions)
- **Caption**: 12px (hints, dates)
- **Small**: 11px (fine print)

### Font Weights
- **Bold**: 700 (titles, buttons)
- **Semi-Bold**: 600 (labels, headers)
- **Regular**: 400 (body text)

## Interactive States

### Button States
- **Normal**: Full color
- **Pressed**: Slightly transparent
- **Disabled**: Gray with reduced opacity
- **Loading**: Spinner animation

### Card States
- **Normal**: White background
- **Pressed**: Slight gray overlay
- **Swiped**: Reveals action buttons

### Map States
- **Marker Normal**: Red pin
- **Marker Selected**: Larger/animated
- **Bottom Sheet**: Expanded/collapsed

## Animations

- **Bottom Sheet**: Smooth slide up/down
- **Swipe Actions**: Reveal animation with spring
- **Tab Transition**: Fade in/out
- **Loading**: Spinner rotation
- **Alert Dialogs**: Fade in with scale

## Responsive Design

- **Portrait Orientation**: Primary support
- **Tablet Support**: Larger spacing and text
- **Safe Area**: Respects device notches/edges
- **Keyboard Avoidance**: Form scrolls above keyboard

## Accessibility Features

- **Touch Targets**: Minimum 44x44px
- **Color Contrast**: WCAG AA compliant
- **Icons**: Paired with text labels
- **Error Messages**: Clear and descriptive
- **Feedback**: Visual and text confirmations

## Mock Data Landmarks

1. **National Martyrs Memorial** (23.9106°N, 90.2656°E)
2. **Ahsan Manzil** (23.7086°N, 90.4058°E)
3. **Lalbagh Fort** (23.7187°N, 90.3876°E)
4. **Shat Gombuj Mosque** (22.6869°N, 89.4434°E)
5. **Cox's Bazar Beach** (21.4272°N, 92.0058°E)

All landmarks include images, descriptions, and proper coordinates within Bangladesh.
