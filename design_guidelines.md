# Free PDF Text & Font Editor - Design Guidelines (Updated)

## Design Approach
**Modern Glassmorphism & Professional UI**: Inspired by Google Docs' clean interface and Canva's modern style, featuring transparency, blur effects, smooth gradients, and a trustworthy light blue-white theme.

## Core Design Principles
- **Glassmorphism First**: Frosted glass effects with blur, transparency, and subtle borders
- **Gradient Accents**: Smooth light blue to white gradients for depth and visual interest
- **3D Interactive Elements**: Large rounded buttons with depth and hover animations
- **Responsive Excellence**: Adaptive layouts for desktop (1200px+), tablet (768-1199px), and mobile (<768px)
- **Trust & Simplicity**: Clean visual hierarchy with clear call-to-actions

## Color System

### Light Mode (Primary)
- **Primary Blue**: `#4A90E2` to `#5BA3F5` (gradient for buttons and accents)
- **Background**: `#F8FAFB` (very light blue-grey)
- **Glass Background**: `rgba(255, 255, 255, 0.7)` with backdrop blur
- **Card Background**: `rgba(255, 255, 255, 0.85)` with backdrop blur
- **Text Primary**: `#1A202C` (dark charcoal)
- **Text Secondary**: `#4A5568` (medium grey)
- **Border**: `rgba(74, 144, 226, 0.2)` (subtle blue tint)
- **Success Green**: `#48BB78`
- **Error Red**: `#F56565`
- **Shadow**: `0 8px 32px rgba(74, 144, 226, 0.15)`

### Dark Mode
- **Background**: `#0F1419` (very dark blue-black)
- **Glass Background**: `rgba(20, 30, 48, 0.7)` with backdrop blur
- **Card Background**: `rgba(30, 40, 58, 0.85)` with backdrop blur
- **Primary Blue**: `#5BA3F5` to `#7BB8FF` (lighter gradient)
- **Text Primary**: `#F7FAFC` (off-white)
- **Text Secondary**: `#A0AEC0` (light grey)
- **Border**: `rgba(91, 163, 245, 0.3)`

## Typography
- **Primary Font**: Poppins (headings, buttons, navigation)
- **Secondary Font**: Inter (body text, labels)
- **Heading Sizes**: H1 (2.5rem/700), H2 (1.75rem/600), H3 (1.25rem/600)
- **Body**: 1rem/400
- **Button Text**: 1rem/600

## Layout System

### Desktop (1200px+)
- **Grid**: 3-column layout (sidebar-256px | main-flex | sidebar-300px)
- **Container**: max-w-7xl centered
- **Spacing**: p-8, gap-6

### Tablet (768-1199px)
- **Grid**: 2-column with collapsible sidebars
- **Spacing**: p-6, gap-4

### Mobile (<768px)
- **Stack**: Single column, full width
- **Buttons**: Full width for easy tapping
- **Spacing**: p-4, gap-3

## Component Specifications

### Navigation Bar
- **Height**: 72px
- **Background**: Glassmorphism white with blur
- **Logo**: "PDF Editor Pro" with icon
- **Links**: Home, About, Contact
- **Actions**: Dark/Light toggle (right), responsive hamburger menu (mobile)
- **Shadow**: Subtle bottom shadow for depth

### Upload Zone
- **Size**: 600px x 400px (desktop), full width (mobile)
- **Background**: Glassmorphism card with dashed border
- **Hover State**: Blue glow, scale(1.02), border solid
- **Drag Active**: Background blue tint, pulse animation
- **Button**: Large 3D effect, gradient blue background
- **Icon**: 64px cloud upload icon

### PDF Canvas
- **Background**: Glassmorphism card with shadow-xl
- **Preview Thumbnail**: 200px x 280px with shadow
- **Navigation**: Large round buttons for prev/next page
- **Zoom Controls**: Icon buttons with tooltips

### Buttons (3D Effect)
- **Primary**: Gradient blue background, 4px shadow, rounded-xl (12px)
- **Hover**: Lift effect (translateY(-2px)), deeper shadow
- **Active**: Press down (translateY(1px))
- **Size**: Large (px-8 py-4), Medium (px-6 py-3), Icon (h-12 w-12)

### Sidebars
- **Background**: Glassmorphism with subtle gradient
- **Width**: 256px (left), 300px (right)
- **Border**: 1px solid rgba(blue, 0.2)
- **Sections**: Clear dividers with labels

### Footer
- **Height**: auto (min 120px)
- **Background**: Glassmorphism dark with gradient
- **Layout**: 3 columns (Brand | Links | Social)
- **Copyright**: Small text, centered on mobile
- **Social Icons**: 32px, hover scale effect

### Progress Loader
- **Style**: Circular spinner with gradient border
- **Size**: 48px diameter
- **Animation**: Smooth rotation (1s linear infinite)
- **Backdrop**: Glassmorphism overlay with blur

## AdSense Placement

### Top Banner (728x90)
- **Position**: Below navigation, above main content
- **Container**: Centered, max-width wrapper
- **Mobile**: Stack or hide, show 320x50 alternative

### Sidebar Vertical (300x600)
- **Position**: Right sidebar, below editor tools
- **Sticky**: Scrolls with content
- **Mobile**: Repositioned to after upload zone

### Footer Inline (728x90)
- **Position**: Above footer, centered
- **Padding**: Generous spacing (p-8)
- **Mobile**: 320x100 alternative

## Animations & Transitions

### Hover Effects
- **Buttons**: `transform: translateY(-2px); box-shadow: deeper;` (200ms ease)
- **Cards**: `box-shadow: enhanced;` (300ms ease)
- **Icons**: `transform: scale(1.1);` (150ms ease)

### Page Transitions
- **Fade In**: `opacity 0 to 1` (400ms ease-in-out)
- **Slide Up**: `translateY(20px) to 0` (500ms ease-out)

### Loading States
- **Pulse**: `opacity 0.5 to 1` (1.5s infinite)
- **Spin**: `rotate(360deg)` (1s linear infinite)

### Success/Error Toasts
- **Slide In**: From top-right (300ms ease-out)
- **Auto Dismiss**: 3s delay, fade out (200ms)

## Glassmorphism Implementation

### CSS Properties
```css
background: rgba(255, 255, 255, 0.7);
backdrop-filter: blur(10px);
-webkit-backdrop-filter: blur(10px);
border: 1px solid rgba(255, 255, 255, 0.3);
box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
```

### Gradient Overlays
```css
background: linear-gradient(135deg, #4A90E2 0%, #5BA3F5 100%);
```

## Responsive Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1199px
- **Desktop**: ≥ 1200px

## Accessibility
- **Focus States**: Clear blue ring on all interactive elements
- **Color Contrast**: WCAG AA compliant (4.5:1 minimum)
- **Keyboard Navigation**: Full support with visible indicators
- **ARIA Labels**: All icons and controls properly labeled

## Success & Error States

### Success (Green Theme)
- **Background**: `#48BB78` with white text
- **Icon**: Check circle
- **Animation**: Bounce in effect

### Error (Red Theme)
- **Background**: `#F56565` with white text
- **Icon**: X circle
- **Animation**: Shake effect

## Visual Hierarchy
1. **Primary Actions**: Large gradient buttons with 3D effect
2. **Secondary Actions**: Outline buttons with hover effects
3. **Tertiary Actions**: Ghost buttons or icon-only
4. **Information**: Cards with glassmorphism
5. **Supporting Text**: Muted colors with smaller size

This design creates a modern, trustworthy, and highly professional PDF editing experience that feels premium while remaining 100% free.
