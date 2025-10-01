# Design Guidelines: 유니버슈룹 Campus Umbrella Rental Service

## Design Approach: Korean Student Service Aesthetic

**Reference Inspiration**: Korean startup services (Toss, Karrot, Baemin) - bright, friendly, illustration-driven design that resonates with Korean early 20s demographic.

**Core Principle**: Create an approachable, eco-conscious service that feels familiar to Korean university students while emphasizing convenience and social responsibility.

---

## Color Palette

**Light Mode (Primary)**
- Primary: 168 85% 45% (Vibrant teal - eco-friendly, fresh)
- Secondary: 220 90% 56% (Bright blue - trust, service)
- Accent: 45 95% 60% (Warm yellow - friendly highlights)
- Success: 142 71% 45% (Green - eco/sustainability)
- Background: 0 0% 98% (Soft white)
- Surface: 0 0% 100% (Pure white cards)
- Text Primary: 222 47% 11% (Deep navy)
- Text Secondary: 215 16% 47% (Muted blue-gray)

**Dark Mode (Admin Dashboard)**
- Background: 222 47% 11%
- Surface: 217 33% 17%
- Primary: 168 85% 65%
- Text: 0 0% 95%

---

## Typography

**Font Stack**
- Primary: 'Pretendard', -apple-system, BlinkMacSystemFont, system-ui, sans-serif (Korean-optimized)
- Display: 'Pretendard', weight 700-800 for headers
- Body: 'Pretendard', weight 400-500

**Scale**
- Hero Headline: text-5xl md:text-6xl lg:text-7xl font-bold
- Section Headers: text-3xl md:text-4xl font-bold
- Card Titles: text-xl md:text-2xl font-semibold
- Body Text: text-base md:text-lg
- Small Text: text-sm

---

## Layout System

**Spacing Primitives**: Use Tailwind units of 4, 6, 8, 12, 16, 20, 24 for consistent rhythm

**Container Strategy**
- Full-width sections with max-w-7xl inner containers
- Form containers: max-w-2xl for optimal readability
- Content sections: py-16 md:py-24 spacing

**Grid Usage**
- Benefits/Features: 1-column mobile → 2-column tablet → 3-column desktop
- Forms: Single column, max-w-2xl centered
- Admin Dashboard: Responsive table with card fallback on mobile

---

## Component Library

### Hero Section
- **Layout**: Full-width gradient background (teal to blue), 70vh minimum
- **Image**: Illustrative scene showing diverse students with colorful umbrellas on campus, rain elements, cheerful atmosphere
- **Content**: Bold headline emphasizing free/eco service, subheadline explaining concept, prominent CTA button
- **Style**: Overlapping illustration elements, soft shadows, rounded corners (16px)

### Benefits Section (한국 20대 감성)
- **Grid**: 3 benefit cards with icons
- **Content Ideas**:
  - "비 올 때 우산 없어도 OK!" (Convenience)
  - "광고로 무료 이용!" (Free service through ads)
  - "환경도 지키고 편리하게" (Eco-friendly)
- **Visual**: Playful icons, gradient card backgrounds, hover lift effect (translate-y-1)

### Application Forms
- **Rental Form Fields**: 
  - Date pickers (rental/return dates) - side by side on desktop
  - Text inputs (name, email, department, student ID, phone)
  - All fields required with clear validation
- **Advertiser Form Fields**:
  - Company name, representative name, phone, email
- **Style**: Rounded inputs (rounded-lg), soft shadows, focus:ring-2 primary color, clear labels above inputs
- **Submit Button**: Large, primary color, rounded-full, bold text

### Advertiser Section
- **Headline**: "우산에 광고를 싣고, 캠퍼스를 누비세요"
- **Description**: Emphasize recycled umbrellas, free service model, theft-free guarantee
- **Visual**: Two-column layout (benefit text + form) on desktop, stacked on mobile
- **Background**: Light teal gradient with subtle pattern

### Admin Dashboard
- **Authentication**: Simple centered login card, dark mode
- **Layout**: Sidebar navigation (rentals/advertisers toggle), main content area
- **Tables**: Responsive with all form fields displayed, alternating row colors, search/filter capability
- **Data Display**: Clean cards showing submission count, status indicators, timestamp

### Footer
- **Content**: Company info (유니버슈룹), privacy officer (최성준), address (국민대학교), privacy policy link
- **Style**: Dark background (primary dark), light text, minimal padding
- **Layout**: Centered text on mobile, multi-column on desktop

---

## Visual Elements

### Images
1. **Hero Image**: Vibrant illustration of students sharing umbrellas on campus, rain with colorful elements, cheerful mood (full-width background)
2. **Benefits Icons**: Custom-styled icons for each benefit (umbrella, recycle symbol, heart/community)
3. **Advertiser Section**: Image showing umbrella with tasteful ad branding example

### Animations
- Minimal, purposeful only
- Hero CTA: Subtle scale on hover
- Benefit cards: Gentle hover lift (transform translate-y-1)
- Form inputs: Smooth focus ring transition
- Page transitions: Fade in sections on scroll (optional, subtle)

### Design Patterns
- Rounded corners throughout (8px cards, 12px buttons, 6px inputs)
- Soft shadows for depth (shadow-md for cards, shadow-lg for modals)
- Gradient accents sparingly (hero, section dividers)
- White space generous between sections
- Mobile-first responsive breakpoints

---

## Key UX Considerations

- **Korean Language**: All text in Korean, natural phrasing for university students
- **Trust Signals**: Display company info prominently, clear privacy handling
- **Mobile Optimization**: 90%+ of Korean students browse mobile - prioritize touch targets (min 44px)
- **Form Validation**: Real-time feedback, clear error messages in Korean
- **Accessibility**: High contrast text, keyboard navigation, screen reader support
- **Loading States**: Skeleton screens for admin dashboard data loading