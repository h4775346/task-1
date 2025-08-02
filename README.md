# Website Section Generator

A full-stack application that generates website sections based on user input. Built with Next.js frontend, NestJS backend, and MongoDB database.

## Features

- **Frontend (Next.js)**: Modern React application with Tailwind CSS
- **Backend (NestJS)**: RESTful API with MongoDB integration
- **Database (MongoDB)**: Stores generated website sections
- **Real-time Generation**: Generate 3 dummy sections (Hero, About, Contact) based on website idea
- **Loading States**: User-friendly loading indicators
- **Error Handling**: Comprehensive error handling and validation

## Prerequisites

- Node.js (v18 or higher)
- MongoDB (running locally or MongoDB Atlas)
- npm or yarn

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../forntend
npm install
```

### 2. Database Setup

Make sure MongoDB is running on your system. The application will connect to:
- **Local MongoDB**: `mongodb://localhost:27017/website-generator`
- **Database Name**: `website-generator`

If you're using MongoDB Atlas, update the connection string in `backend/src/app.module.ts`.

### 3. Running the Application

#### Start the Backend (NestJS)
```bash
cd backend
npm run start:dev
```
The backend will run on `http://localhost:4000`

#### Start the Frontend (Next.js)
```bash
cd forntend
npm run dev
```
The frontend will run on `http://localhost:3000`

### 4. Using the Application

1. Open your browser and navigate to `http://localhost:3000`
2. Enter a website idea (e.g., "Landing page for bakery")
3. Click "Generate Sections"
4. View the generated sections (Hero, About, Contact)
5. Sections are automatically stored in MongoDB

## API Endpoints

### Backend API (Port 4000)

- `POST /website-sections/generate` - Generate sections for a website idea
- `GET /website-sections` - Get all sections
- `GET /website-sections/idea/:websiteIdea` - Get sections by website idea

### Example API Usage

```bash
# Generate sections
curl -X POST http://localhost:4000/website-sections/generate \
  -H "Content-Type: application/json" \
  -d '{"websiteIdea": "Landing page for bakery"}'

# Get all sections
curl http://localhost:4000/website-sections
```

## Project Structure

```
task/
├── backend/                 # NestJS Backend
│   ├── src/
│   │   ├── controllers/     # API controllers
│   │   ├── services/        # Business logic
│   │   ├── schemas/         # MongoDB schemas
│   │   └── main.ts         # Application entry point
│   └── package.json
├── forntend/               # Next.js Frontend
│   ├── src/app/
│   │   ├── components/     # React components
│   │   └── page.tsx        # Main page
│   └── package.json
└── README.md
```

## Technologies Used

### Backend
- **NestJS**: Progressive Node.js framework
- **MongoDB**: NoSQL database
- **Mongoose**: MongoDB object modeling
- **TypeScript**: Type-safe JavaScript

### Frontend
- **Next.js 15**: React framework
- **React 19**: UI library
- **Tailwind CSS**: Utility-first CSS framework
- **Axios**: HTTP client
- **TypeScript**: Type-safe JavaScript

## Development

### Backend Development
```bash
cd backend
npm run start:dev    # Development mode with hot reload
npm run build        # Build for production
npm run start:prod   # Start production build
```

### Frontend Development
```bash
cd forntend
npm run dev          # Development mode
npm run build        # Build for production
npm run start        # Start production build
```

## Error Handling

The application includes comprehensive error handling:

- **Frontend**: Form validation, API error handling, loading states
- **Backend**: Input validation, database error handling, HTTP status codes
- **CORS**: Configured for local development

## Database Schema

### WebsiteSection
```typescript
{
  _id: ObjectId,
  title: string,        // Section title (Hero, About, Contact)
  content: string,      // Section content
  websiteIdea: string,  // Original website idea
  createdAt: Date,      // Auto-generated timestamp
  updatedAt: Date       // Auto-generated timestamp
}
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE). # task
