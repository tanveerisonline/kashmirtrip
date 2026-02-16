# TripKashmir Frontend

Complete React-based frontend application for TripKashmir Marketplace - Kashmir's premier tourism booking platform.

## Quick Start

### Prerequisites

- Node.jsx 16+ and npm/yarn
- Git

### Installation

1. Clone the repository
   \`\`\`bash
   git clone https://github.com/tripkashmir/frontend.git
   cd tripkashmir-frontend
   \`\`\`

2. Install dependencies
   \`\`\`bash
   npm install
   \`\`\`

3. Create .env file
   \`\`\`bash
   cp .env.example .env

# Edit .env with your configuration

\`\`\`

4. Start development server
   \`\`\`bash
   npm start
   \`\`\`

The app will open at \`http://localhost:3000\`

### Build for Production

\`\`\`bash
npm run build
\`\`\`

## Project Structure

See \`FOLDER_STRUCTURE.md\` for detailed folder organization.

### Key Directories

- \`/src/components\` - React components
- \`/src/pages\` - Page components
- \`/src/services\` - API services
- \`/src/hooks\` - Custom React hooks
- \`/src/redux\` - Redux store and slices
- \`/src/utils\` - Utility functions
- \`/src/styles\` - Global styles

## Main Technologies

- React 18
- React Router v6
- Redux Toolkit
- Axios
- Formik + Yup (Forms)
- Razorpay (Payments)
- Socket.IO (Real-time)
- Mapbox GL (Maps)

## Environment Variables

See \`.env.example\` for all required environment variables.

## Development

### Code Formatting

\`\`\`bash
npm run format
\`\`\`

### Linting

\`\`\`bash
npm run lint
\`\`\`

### Testing

\`\`\`bash
npm test
\`\`\`

## API Integration

All API calls go through \`/src/services/api.jsx\`. Add new endpoints there.

## Redux Store Structure

- \`authSlice\` - Authentication state
- \`bookingSlice\` - Booking state
- \`searchSlice\` - Search state
- \`userSlice\` - User profile state
- \`notificationSlice\` - Notifications state

## Deployment

### To Vercel

\`\`\`bash
npm i -g vercel
vercel
\`\`\`

### To AWS S3 + CloudFront

\`\`\`bash
npm run build
aws s3 sync build/ s3://your-bucket-name
\`\`\`

## Troubleshooting

### Port 3000 already in use

\`\`\`bash
PORT=3001 npm start
\`\`\`

### Clear cache

\`\`\`bash
rm -rf node_modules package-lock.jsxon
npm install
\`\`\`

## Contributing

1. Create a branch for your feature
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## License

Proprietary - TripKashmir 2025
