# Health-Lens Design Guidelines

## Design Approach
**System-Based Approach**: Modern healthcare dashboard following Material Design principles with custom health-focused enhancements. Emphasis on clarity, accessibility, and data visualization.

## Core Design Principles
- **Simplicity First**: Clean, minimalistic interface that reduces cognitive load
- **Data-Centric**: Visualizations should be the hero elements
- **Uplifting Healthcare Theme**: Positive, encouraging design language
- **Trust & Professionalism**: Medical-grade visual hierarchy

## Typography
- **Primary Font**: "Poppins" (Google Fonts)
- **Hierarchy**:
  - Hero Headlines: 3xl-4xl, font-bold
  - Section Headings: 2xl, font-semibold
  - Card Titles: lg, font-medium
  - Body Text: base, font-normal
  - Data Labels: sm, font-medium

## Layout System
- **Spacing Units**: Tailwind units of 4, 6, 8, 12, 16, 24
- **Container**: max-w-7xl with px-4
- **Card Spacing**: p-6 for content, gap-4 for grids
- **Section Padding**: py-12 to py-16

## Color Palette
- **Primary Blue**: #1D4ED8 (buttons, accents, links)
- **Background**: White (#FFFFFF) with soft gray (#F9FAFB) sections
- **Text**: Gray-900 for headings, Gray-600 for body
- **Status Colors**: Green for healthy, Yellow/Orange for moderate risk, Red for high risk
- **Gradients**: Soft blue-to-indigo for navbar/hero backgrounds

## Component Library

### Navigation
- Sticky navbar with glassmorphic background (backdrop-blur-md, bg-white/80)
- Logo "Health-Lens" with medical icon (Activity from Lucide)
- Navigation links: Home, Dashboard, Doctor Panel, Login, Register
- Mobile: Hamburger menu with slide-in drawer

### Hero Section (Home Page)
- Full-width section with gradient background (blue-500 to indigo-600)
- Tagline: "A Clear View to Better Health" (text-4xl, bold, white)
- Subtitle describing features (text-lg, white/90)
- Primary CTA button: "Get Started" (rounded-full, px-8, py-3, white bg with blue text)
- Include health-themed illustration/icon set (heart, chart, stethoscope from Lucide)

### Forms (Login/Register)
- Centered cards with max-w-md
- Rounded-2xl borders with shadow-xl
- Input fields: rounded-lg, border-gray-300, focus:ring-2 focus:ring-blue-500
- Role selector: Radio buttons with visual cards (Patient/Doctor icons)
- Submit button: Full-width, rounded-lg, bg-blue-600, hover:bg-blue-700

### Dashboard Layout
- **Patient Dashboard**:
  - Welcome header with user name
  - Grid layout: 2 columns desktop, 1 column mobile
  - Left: HealthForm card (white, rounded-xl, shadow-md)
  - Right: Quick Stats cards (3-row grid showing avg heart rate, last sugar reading, AI risk prediction)
  - Bottom: Full-width Charts section
  
- **Doctor Panel**:
  - Patient summary cards in responsive grid (2-3 columns)
  - Each card: Patient name, last update timestamp, vital stats, risk badge
  - Color-coded risk indicators (border-l-4 accent)
  - Hover effect: scale-105 transition

### Data Visualization (Charts)
- **Recharts Components**:
  - Line Chart: Heart rate/blood pressure trends over 7 days
  - Pie Chart: Symptom frequency distribution
  - Responsive container with aspect ratio 16:9
  - Tooltip: White background, shadow-lg, rounded-md
  - Legend: Bottom placement
  - Grid lines: Subtle gray dotted lines
  - Colors: Blue-600 for heart rate, Red-500 for BP, Green-500 for sugar

### Health Input Form
- Field groups with labels (text-sm, font-medium, text-gray-700)
- Number inputs for vitals (heart rate, BP, sugar level)
- Textarea for symptoms (rounded-lg, min-h-24)
- Button group: Submit (blue) + Reset (gray outline)
- Loading spinner overlay during submission

### Cards & Insights
- Stat cards: White background, p-6, rounded-xl, shadow
- Icon in circle (bg-blue-100, text-blue-600)
- Large number display (text-3xl, font-bold)
- Label underneath (text-sm, text-gray-500)
- AI badge: "AI-powered Insights" with gradient border

## Interactions
- **Hover States**: Subtle scale (hover:scale-105) and shadow increases
- **Button Transitions**: All 200ms ease-in-out
- **Form Validation**: Red border on error, green checkmark on success
- **Toast Notifications**: Top-right corner, slide-in animation, auto-dismiss after 3s
- **Loading States**: Spinner with "Loading..." text, blue-600 color

## Responsive Behavior
- Mobile (<768px): Single column, full-width cards, hamburger menu
- Tablet (768-1024px): 2-column grids, condensed spacing
- Desktop (>1024px): Full layout with sidebar patterns, 3-column grids

## Special Features
- Motivational quote banner: "Health is the real wealth 💙" (text-center, italic, bg-blue-50, py-4)
- Empty state illustrations for no data
- Skeleton loaders while fetching API data
- Success checkmarks with micro-animations

## Images
**Hero Section**: Include an abstract health/wellness illustration showing connected data points, heartbeat lines, or digital health iconography. Position it on the right side of hero text (desktop) or below (mobile). Style: Modern, clean vector art with blue accent colors.