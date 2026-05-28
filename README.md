# Cookit 🧑‍🍳

A modern Recipe Management System with Korean/Chinese minimalist design. Discover, save, and manage your favorite recipes with a clean and elegant interface.

## ✨ Features

- **User Authentication**: Secure JWT-based login/register system
- **Recipe Management**: Create, edit, delete, and organize your recipes
- **External Recipe Search**: Find recipes from Spoonacular API
- **Favorites System**: Save and manage your favorite recipes
- **Responsive Design**: Beautiful Korean/Chinese minimalist UI
- **Search & Filter**: Find recipes by name, cuisine, or ingredients

## 🛠 Tech Stack

### Frontend
- **React 18** with Vite
- **Tailwind CSS** with custom Korean/Chinese minimalist theme
- **React Router v6** for navigation
- **Axios** for API calls
- **Lucide React** for icons

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose
- **JWT** for authentication
- **bcrypt** for password hashing
- **express-validator** for validation

## 🚀 Quick Start

### Option 1: Docker (Recommended)

1. **Clone the repository:**
   ```bash
   git clone <your-repo>
   cd cookit
   ```

2. **Set up environment variables:**
   Create a `.env` file in the root directory:
   ```env
   JWT_SECRET=your-jwt-secret-change-this
   SPOONACULAR_API_KEY=your-spoonacular-key
   ```

3. **Start with Docker Compose:**
   ```bash
   docker-compose up -d
   ```

   This will start:
   - MongoDB on `localhost:27017`
   - Backend API on `http://localhost:5000`
   - Frontend app on `http://localhost:3000`

4. **Stop the services:**
   ```bash
   docker-compose down
   ```

### Option 2: Local Development

#### Prerequisites
- Node.js (v18+)
- MongoDB (local or cloud)
- Spoonacular API key (optional, for external recipes)

#### Installation

1. **Clone and install dependencies:**
   ```bash
   git clone <your-repo>
   cd cookit
   npm run install:all
   ```

2. **Set up environment variables:**
   
   **Backend** (`server/ENV.example` → `server/.env`):
   ```env
   MONGO_URI=mongodb://localhost:27017/cookit
   JWT_SECRET=your-secret-key
   SPOONACULAR_API_KEY=your-spoonacular-key
   CLIENT_URL=http://localhost:3000
   PORT=5000
   ```

   **Frontend** (`client/ENV.example` → `client/.env`):
   ```env
   VITE_API_URL=http://localhost:5000
   ```

3. **Start development servers:**
   ```bash
   npm run dev
   ```

   This will start:
   - Backend server on `http://localhost:5000`
   - Frontend app on `http://localhost:3000`

### Individual Commands

- **Backend only:** `npm run dev:server`
- **Frontend only:** `npm run dev:client`
- **Run tests:** `npm test`
- **Build for production:** `npm run build`

## 📁 Project Structure

```
cookit/
├── server/                 # Backend API
│   ├── src/
│   │   ├── routes/        # API routes
│   │   ├── models/        # Mongoose models
│   │   ├── middleware/    # Auth & error handling
│   │   └── config/        # Database config
│   └── __tests__/         # Backend tests
├── client/                 # Frontend React app
│   ├── src/
│   │   ├── pages/         # React pages
│   │   ├── components/    # Reusable components
│   │   ├── context/       # React context
│   │   └── services/      # API service
│   └── __tests__/         # Frontend tests
└── README.md
```

## 🎨 Design System

The app features a Korean/Chinese minimalist design with:

- **Color Palette**: Soft blues (#4B9CD3, #A7C7E7) with clean whites and grays
- **Typography**: Inter + Noto Sans KR fonts
- **Components**: Rounded corners, subtle shadows, smooth animations
- **Layout**: Clean, centered design with generous white space

## 🔧 API Endpoints

### Authentication
- `POST /auth/register` - User registration
- `POST /auth/login` - User login

### Recipes
- `GET /recipes` - Get user's recipes
- `GET /recipes/:id` - Get specific recipe
- `POST /recipes` - Create new recipe
- `PUT /recipes/:id` - Update recipe
- `DELETE /recipes/:id` - Delete recipe

### External
- `GET /external/recipes?q=term` - Search external recipes

## 🧪 Testing

- **Backend**: Jest + Supertest
- **Frontend**: Vitest + React Testing Library
- **CI/CD**: GitHub Actions with automated testing

### Run Tests

```bash
# All tests
npm test

# Backend only
npm run test:server

# Frontend only
npm run test:client
```

### Docker Testing

```bash
# Test Docker build
docker-compose build

# Run tests in containers
docker-compose run backend npm test
docker-compose run frontend npm test
```

## 🚀 Deployment

### Docker Production

1. **Build and run with Docker Compose:**
   ```bash
   docker-compose -f docker-compose.yml up -d
   ```

2. **Scale services:**
   ```bash
   docker-compose up -d --scale backend=3
   ```

3. **View logs:**
   ```bash
   docker-compose logs -f
   ```

### Cloud Deployment

#### Backend (Render)
1. Connect your GitHub repo to Render
2. Set environment variables in Render dashboard
3. Deploy from main branch

#### Frontend (Vercel)
1. Connect your GitHub repo to Vercel
2. Set build command: `cd client && npm run build`
3. Set output directory: `client/dist`

#### Database (MongoDB Atlas)
1. Create a MongoDB Atlas cluster
2. Get connection string
3. Update `MONGO_URI` in environment variables

## 📝 Environment Variables

### Docker (.env)
```env
JWT_SECRET=your-jwt-secret-change-this
SPOONACULAR_API_KEY=your-spoonacular-api-key
```

### Local Development

#### Backend (.env)
```env
MONGO_URI=mongodb://localhost:27017/cookit
JWT_SECRET=your-jwt-secret
SPOONACULAR_API_KEY=your-spoonacular-api-key
CLIENT_URL=http://localhost:3000
PORT=5000
```

#### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Credits

- **Spoonacular API** for external recipe data
- **Lucide React** for beautiful icons
- **Tailwind CSS** for utility-first styling
- **Korean/Chinese minimalist design** inspiration

---

**Cookit** - Where culinary creativity meets elegant design 🍳✨
