# Artistic Creative Corner - Kids Art Website

A beautiful, responsive website for a creative art studio offering classes in sand art, embroidery, mehndi, and painting for kids in Pitt Meadows & Port Coquitlam.

## Features

- 🎨 Modern, colorful design perfect for a kids' art studio
- 📱 Fully responsive design (mobile, tablet, desktop)
- 🎓 Showcase programs and pricing
- 💬 Customer testimonials
- 🏕️ Summer camp registration
- ⚡ Built with Next.js and Tailwind CSS

## Tech Stack

- **Framework**: Next.js 14
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Runtime**: Node.js

## Getting Started

### Prerequisites

- Node.js 16.x or higher
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/impritheartist-ctrl/kids-art-website.git
cd kids-art-website
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm run start
```

## Project Structure

```
kids-art-website/
├── pages/
│   ├── _app.tsx          # Next.js app wrapper
│   └── index.tsx         # Main website page
├── styles/
│   └── globals.css       # Global styles
├── public/               # Static assets
├── next.config.js        # Next.js configuration
├���─ tailwind.config.js    # Tailwind CSS configuration
├── tsconfig.json         # TypeScript configuration
└── package.json          # Project dependencies
```

## Customization

### Colors
Edit the Tailwind classes in `pages/index.tsx` to change the color scheme.

### Content
Update the `programs`, `pricing`, and `testimonials` arrays in `pages/index.tsx` to customize the content.

### Contact Information
Update the footer section in `pages/index.tsx` with your actual contact details.

## Deployment

This project can be easily deployed to:
- **Vercel** (recommended for Next.js) - Connect your GitHub repo
- **Netlify** - Build command: `npm run build`
- **AWS Amplify**, **Heroku**, or any Node.js hosting

### Deploy to Vercel

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your GitHub repository
4. Deploy with one click

## License

This project is open source and available under the MIT License.

## Contact

- 📸 Instagram: @impri_the_artist
- ✉️ Email: impritheartist@gmail.com
- 📍 Location: Pitt Meadows, BC

---

**Built with ❤️ for the Artistic Creative Corner**
