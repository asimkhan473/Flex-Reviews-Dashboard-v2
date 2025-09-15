# Flex Living Reviews Dashboard

A comprehensive reviews management system for Flex Living properties, integrating with Hostaway API and Google Reviews to provide managers with powerful tools for analyzing and curating guest reviews.

## Features

### 🏠 Property Management
- Multi-property support with individual performance tracking
- Property-specific review filtering and analytics
- Integration with Hostaway listings and Google Places

### 📊 Analytics Dashboard
- Real-time metrics: total reviews, average ratings, property performance
- Visual charts showing rating distribution and monthly trends
- Filtering by property, status, type, rating, and date ranges

### 🔄 Review Management
- Fetch and normalize reviews from multiple sources (Hostaway, Google)
- Manager selection system for public display curation
- Status management (published, pending, rejected)
- Bulk operations for review selection and publishing

### 🌐 Public Display
- Property page layout with integrated reviews section
- Only displays manager-selected reviews for quality control
- Responsive design matching Flex Living brand guidelines
- Rating breakdowns by category (cleanliness, communication, location, value)

## Tech Stack

### Frontend
- **Next.js 15** with App Router
- **React 18** with TypeScript
- **Tailwind CSS v4** for styling
- **shadcn/ui** component library
- **Recharts** for data visualization

### Backend
- **Next.js API Routes** for server-side logic
- **PostgreSQL** database schema (with mock implementation)
- **RESTful API** design with proper error handling

### Integrations
- **Hostaway API** for property management reviews
- **Google Places API** for Google Reviews (with limitations noted)
- **Database sync** for persistent review management

## API Endpoints

### Reviews Management
- `GET /api/reviews/hostaway` - Fetch and normalize Hostaway reviews
- `GET /api/reviews/google` - Fetch Google Reviews (limited to 5 per property)
- `PATCH /api/reviews/[id]` - Update review selection status
- `POST /api/reviews/sync` - Sync reviews from external sources
- `GET /api/reviews/public` - Get selected reviews for public display

## Database Schema

### Core Tables
- **properties** - Property information and external IDs
- **reviews** - Normalized review data from all sources
- **review_categories** - Detailed category ratings
- **review_selections** - Manager selection tracking

### Key Features
- Prevents duplicate reviews with unique constraints
- Supports multiple review sources with normalization
- Tracks manager selections with audit trail
- Optimized with proper indexing for performance

## Key Design Decisions

### 1. API Normalization
All reviews from different sources (Hostaway, Google) are normalized to a consistent format:
- 10-point rating scale (Google's 5-point converted)
- Standardized category structure
- Unified date formatting and guest information

### 2. Manager Control
- Reviews require explicit manager selection for public display
- Separate admin dashboard from public-facing pages
- Bulk selection and publishing capabilities
- Status tracking (published, pending, rejected)

### 3. Performance Optimization
- Client-side filtering and sorting for responsive UX
- Efficient database queries with proper indexing
- Lazy loading and pagination support (ready for large datasets)
- Caching strategies for frequently accessed data

### 4. Responsive Design
- Mobile-first approach with Tailwind CSS
- Professional color scheme matching Flex Living brand
- Accessible design with proper ARIA labels and semantic HTML
- Consistent component library usage

## Google Reviews Integration Findings

### Current Limitations
- **Google Places API** returns maximum 5 "most relevant" reviews per property
- No control over which reviews are returned (Google's algorithm decides)
- No pagination or ability to fetch historical reviews
- Rate limiting and API costs for high-volume usage

### Recommendations
1. **Google My Business API** - Requires business ownership verification but provides more comprehensive access
2. **Third-party services** - Tools like Featurable API or Trustmary for enhanced Google Reviews access
3. **Manual curation** - Focus on Hostaway reviews as primary source, use Google reviews as supplementary

### Implementation Notes
- Mock data provided for demonstration
- Real implementation requires `GOOGLE_PLACES_API_KEY` environment variable
- Error handling for API failures and rate limiting
- Documentation of limitations for stakeholders

## Setup Instructions

### Environment Variables
\`\`\`bash
# Required for Google Reviews integration
GOOGLE_PLACES_API_KEY=your_google_places_api_key

# Required for Hostaway integration (provided)
HOSTAWAY_ACCOUNT_ID=61148
HOSTAWAY_API_KEY=f94377ebbbb479490bb3ec364649168dc443dda2e4830facaf5de2e74ccc9152

# Database connection (for production)
DATABASE_URL=postgresql://username:password@localhost:5432/reviews_db
\`\`\`

### Database Setup
1. Run the SQL scripts in `/scripts` folder to create the schema
2. Execute `001-create-reviews-schema.sql` for table creation
3. Execute `002-seed-sample-reviews.sql` for sample data

### Development
\`\`\`bash
npm install
npm run dev
\`\`\`

### Production Deployment
- Configure environment variables in Vercel/hosting platform
- Set up PostgreSQL database and run migration scripts
- Configure API keys for external integrations
- Test all integrations before going live

## Future Enhancements

### Short Term
- Real database integration (PostgreSQL/MySQL)
- Email notifications for new reviews
- Advanced filtering and search capabilities
- Export functionality for reports

### Long Term
- Multi-language support for international properties
- AI-powered review sentiment analysis
- Automated response suggestions for managers
- Integration with additional review platforms (Booking.com, Airbnb)
- Mobile app for managers

## Support

For technical issues or feature requests, please contact the development team or create an issue in the project repository.
