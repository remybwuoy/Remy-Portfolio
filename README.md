# Fred Fafa - Modern Portfolio Website

A modern, responsive portfolio website built with Next.js 15, TypeScript, Tailwind CSS, and advanced animations using GSAP. Features dark/light mode switching, smooth scrolling, interactive elements, and a contact form with email integration.

## 🚀 Features

### Core Features
- **Responsive Design** - Optimized for all devices (mobile, tablet, desktop)
- **Dark/Light Mode** - Seamless theme switching with smooth transitions
- **Modern Animations** - GSAP-powered animations and micro-interactions
- **Interactive Elements** - Floating elements, hover effects, and smooth scrolling
- **Contact Form** - Functional contact form with Mailtrap email integration
- **SEO Optimized** - Meta tags, semantic HTML, and accessibility features

### Sections
- **Hero Section** - Dynamic typing effect and call-to-action buttons
- **About Section** - Personal introduction with professional image
- **Specializations** - Skills and expertise showcase
- **Innovative Ideas** - Project methodology and approach
- **Featured Projects** - Portfolio showcase with filtering and lazy loading
- **Customer Reviews** - Rotating testimonials with auto-play functionality
- **FAQ Section** - Expandable frequently asked questions
- **Contact Section** - Multi-field contact form with country code selection
- **Footer** - Social links and contact information

## 🛠️ Tech Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Shadcn/UI** - Modern UI component library
- **GSAP** - Professional animation library
- **Lucide React** - Beautiful icon library

### Development Tools
- **ESLint** - Code linting (disabled for build)
- **PostCSS** - CSS processing
- **Tailwind Animate** - Animation utilities

### Email Integration
- **Mailtrap** - Email testing and delivery service

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Setup Instructions

1. **Clone the repository**
\`\`\`bash
git clone <repository-url>
cd modern-portfolio
\`\`\`

2. **Install dependencies**
\`\`\`bash
npm install
# or
yarn install
\`\`\`

3. **Environment Variables**
Create a `.env.local` file in the root directory:
\`\`\`env
MAILTRAP_PASS=your_mailtrap_password
\`\`\`

4. **Run development server**
\`\`\`bash
npm run dev
# or
yarn dev
\`\`\`

5. **Open in browser**
Navigate to `http://localhost:3000`

## 🔧 Configuration

### Theme Configuration
The theme system uses CSS custom properties and can be customized in:
- `app/globals.css` - Color variables and base styles
- `components/theme-provider.tsx` - Theme context and switching logic
- `tailwind.config.ts` - Tailwind theme configuration

### Animation Configuration
GSAP animations are configured in individual components:
- `components/hero-section.tsx` - Hero animations
- `components/floating-elements.tsx` - Interactive floating elements
- `components/customer-reviews-section.tsx` - Testimonial rotations

### Email Configuration
Contact form uses Mailtrap for email delivery:
- Configure credentials in `app/api/contact/route.ts`
- Update email templates as needed
- Test with Mailtrap sandbox environment

## 📱 Responsive Breakpoints

\`\`\`css
sm: 640px   /* Small devices */
md: 768px   /* Medium devices */
lg: 1024px  /* Large devices */
xl: 1280px  /* Extra large devices */
2xl: 1536px /* 2X Extra large devices */
\`\`\`

## 🎨 Design System

### Colors
- **Primary**: Yellow (#fbbf24, #f59e0b, #d97706)
- **Background**: White/Black with theme switching
- **Text**: Gray scale with proper contrast ratios
- **Accent**: Blue (#2563eb) for special elements

### Typography
- **Headings**: Montserrat font family
- **Body**: Poppins font family
- **Weights**: 300, 400, 500, 600, 700

### Spacing
- Consistent spacing using Tailwind's spacing scale
- Section padding: `py-20` (80px vertical)
- Container max-width: `max-w-7xl` (1280px)

## 🔄 Component Structure

### Layout Components
- `app/layout.tsx` - Root layout with theme provider
- `components/navbar.tsx` - Navigation with mobile menu
- `components/footer.tsx` - Footer with social links

### Section Components
- `components/hero-section.tsx` - Landing section
- `components/about-section.tsx` - About information
- `components/specialize-section.tsx` - Skills showcase
- `components/innovative-section.tsx` - Methodology
- `components/projects-section.tsx` - Portfolio gallery
- `components/customer-reviews-section.tsx` - Testimonials
- `components/faq-section.tsx` - FAQ accordion
- `components/contact-section.tsx` - Contact form

### Utility Components
- `components/theme-provider.tsx` - Theme management
- `components/floating-elements.tsx` - Interactive elements
- `components/back-to-top.tsx` - Scroll to top button
- `components/scroll-manager.tsx` - Smooth scrolling

### Custom Hooks
- `hooks/use-mobile.tsx` - Mobile device detection
- `hooks/use-toast.ts` - Toast notifications
- `hooks/use-lazy-load.tsx` - Intersection observer for lazy loading

## 🚀 Deployment

### Vercel (Recommended)
1. Push code to GitHub repository
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically on push

### Other Platforms
The app is configured for static export and can be deployed to:
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Any static hosting service

### Build Commands
\`\`\`bash
# Production build
npm run build

# Start production server
npm start

# Export static files
npm run build && npm run export
\`\`\`

## 🔍 SEO & Performance

### SEO Features
- Semantic HTML structure
- Meta tags and Open Graph
- Structured data markup
- Sitemap generation
- Robot.txt configuration

### Performance Optimizations
- Image optimization with Next.js Image component
- Lazy loading for images and components
- Code splitting and dynamic imports
- CSS optimization with Tailwind purging
- GSAP loaded dynamically to reduce bundle size

### Accessibility
- ARIA labels and roles
- Keyboard navigation support
- Screen reader compatibility
- Color contrast compliance
- Focus management

## 🐛 Troubleshooting

### Common Issues

**GSAP animations not working**
- Ensure GSAP is loaded dynamically: `import("gsap")`
- Check for server-side rendering issues
- Verify element refs are properly set

**Theme switching issues**
- Clear browser cache and localStorage
- Check CSS custom properties are defined
- Verify theme provider wraps the app

**Contact form not sending**
- Verify Mailtrap credentials in environment variables
- Check API route is properly configured
- Test with development tools network tab

**Mobile menu not working**
- Check z-index values for overlay
- Verify click handlers are properly bound
- Test on actual mobile devices

### Performance Issues
- Use React DevTools Profiler
- Check for memory leaks in animations
- Optimize images and assets
- Monitor Core Web Vitals

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Support

For support and questions:
- Email: remy4dev@gmail.com
- GitHub Issues: Create an issue in the repository
- Documentation: Check this README and code comments

## 🔄 Version History

- **v1.0.0** - Initial release with all core features
- Modern design with dark/light mode
- Responsive layout and animations
- Contact form integration
- SEO optimization

---

**Built with ❤️ by Fred Fafa**
