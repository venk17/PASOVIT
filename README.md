# PASOVIT E-commerce Store

A full-stack MERN (MongoDB, Express.js, React, Node.js) e-commerce application for a clothing store.

## Features

### Backend
- **Authentication**: JWT with HTTP-only cookies, bcrypt password hashing
- **Product Management**: Advanced filtering by category, size, price range, search
- **Cart System**: Guest cart (localStorage) and user cart (MongoDB)
- **Order Management**: Order placement with stock validation and email confirmation
- **Email Service**: Nodemailer integration for order confirmations

### Frontend
- **Modern UI**: Responsive design with Tailwind CSS
- **State Management**: Context API for authentication and cart
- **Product Catalog**: Search, filtering, and pagination
- **User Experience**: Smooth transitions, loading states, error handling

## Tech Stack

### Backend
- Node.js & Express.js
- MongoDB & Mongoose
- JWT & bcryptjs
- Nodemailer
- Cookie-parser & CORS

### Frontend
- React 18 & Vite
- React Router v6
- Tailwind CSS
- Axios
- Lucide React (icons)

## Quick Start

### Prerequisites
- Node.js 18+
- MongoDB installed and running

### Installation

1. **Clone and install dependencies**
```bash
git clone <repository>
cd mern-ecommerce-store
npm install
```

2. **Install backend dependencies**
```bash
cd backend
npm install
```

3. **Install frontend dependencies**
```bash
cd ../frontend
npm install
```

4. **Configure environment variables**

Create `backend/.env`:
```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://localhost:27017/mern-ecommerce
JWT_SECRET=your_super_secret_jwt_key_here_change_in_production
JWT_EXPIRE=7d

EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
EMAIL_FROM=PASOVIT Store <noreply@pasovit.com>
```

5. **Seed the database**
```bash
cd backend
npm run seed
```

6. **Start the development servers**

From the root directory:
```bash
npm run dev
```

Or start individually:
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

The backend will run on `http://localhost:5000` and frontend on `http://localhost:3000`.

## Project Structure

```
mern-ecommerce-store/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── productController.js
│   │   ├── cartController.js
│   │   └── orderController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Cart.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── products.js
│   │   ├── cart.js
│   │   └── orders.js
│   ├── utils/
│   │   └── emailService.js
│   ├── seedProducts.js
│   ├── server.js
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── index.html
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user

### Products
- `GET /api/products` - Get all products (with filtering)
- `GET /api/products/:id` - Get single product
- `GET /api/products/categories` - Get all categories

### Cart
- `GET /api/cart` - Get user cart
- `POST /api/cart/add` - Add item to cart
- `PUT /api/cart/update` - Update cart item
- `DELETE /api/cart/remove` - Remove item from cart

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get single order

## Features in Detail

### Product Filtering
- Text search across name and description
- Category filtering
- Size filtering
- Price range filtering
- Pagination with configurable limits

### Cart Management
- Guest users: Cart stored in localStorage
- Authenticated users: Cart stored in MongoDB
- Automatic sync when user logs in
- Real-time stock validation

### Order Processing
- Stock validation before order placement
- Automatic inventory management
- Email confirmation with order details
- Order history tracking

### Security Features
- JWT tokens in HTTP-only cookies
- Password hashing with bcrypt
- Protected routes middleware
- Input validation and sanitization

## Development

### Available Scripts

**Root level:**
- `npm run dev` - Start both backend and frontend
- `npm run server` - Start backend only
- `npm run client` - Start frontend only
- `npm run seed` - Seed database with products

**Backend:**
- `npm run dev` - Start with nodemon
- `npm start` - Start production server
- `npm run seed` - Seed products

**Frontend:**
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Email Configuration

For email functionality, you'll need to:

1. Enable 2FA on your Gmail account
2. Generate an App Password
3. Use the App Password in the `EMAIL_PASS` environment variable

## Production Deployment

1. Set `NODE_ENV=production` in backend `.env`
2. Configure production MongoDB URI
3. Set secure JWT secret
4. Configure email service for production
5. Build frontend: `cd frontend && npm run build`
6. Serve frontend build files through Express

## License

This project is created for educational purposes as part of the PASOVIT backend assignment.