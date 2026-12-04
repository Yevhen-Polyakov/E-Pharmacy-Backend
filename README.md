# E-Pharmacy Backend

## 📋 Project Description

**E-Pharmacy Backend** is the server-side component of an online pharmacy web application, developed using Node.js with Express and MongoDB. The project provides a REST API for managing products, pharmacies, users, shopping cart, and orders.

The project provides complete functionality for an online pharmacy: from a catalog of medicines to order processing and user reviews.

---

## 🎯 Core Features

### 1. **User Management (Auth)**
- User registration and authentication
- Password hashing using bcrypt
- User session management
- Cookie-based authentication

### 2. **Product Catalog (Products)**
- Retrieve list of all medicines
- Search and filter products
- Get information about specific products
- Manage product availability and pricing

### 3. **Pharmacy Management (Pharmacies)**
- Retrieve list of all pharmacies
- Information about pharmacy location and contacts
- Information about product availability in specific pharmacies
- Find the nearest pharmacy

### 4. **Shopping Cart (Cart)**
- Add items to cart
- Remove items from cart
- Change item quantities
- View cart contents
- Calculate total cost

### 5. **Order Processing (Checkout & Orders)**
- Create order from cart contents
- Choose delivery and payment methods
- Track order status
- User order history

### 6. **Reviews and Ratings (Reviews)**
- Add reviews for products
- Rate products
- View reviews from other users
- Delete own reviews

---

## 🛠️ Technology Stack

### Main Dependencies:
- **Express.js** (v5.3.0) — web framework for creating REST APIs
- **MongoDB + Mongoose** (v9.11.4) — NoSQL database and ODM
- **bcrypt** (v6.0.0) — password hashing
- **CORS** (v2.8.6) — cross-domain request management
- **Cookie Parser** (v1.4.7) — cookie parsing
- **Celebrate** (v16.0.0) — request data validation
- **Pino HTTP** (v11.0.0) — HTTP request logging
- **http-errors** (v2.0.1) — HTTP error management

### Development Tools:
- **Nodemon** (v3.1.14) — automatic server restart on changes
- **ESLint** (v10.13.0) — code quality checking
- **.env** — environment variable management

---

## 📁 Project Structure

```
src/
├── models/              # MongoDB schemas and models
│   ├── user.js         # User model
│   ├── products.js     # Product model (medicines)
│   ├── pharmacies.js   # Pharmacy model
│   ├── cart.js         # Cart model
│   ├── orders.js       # Order model
│   ├── session.js      # User session model
│   └── reviews.js      # Review model
│
├── routes/              # API routes
│   ├── authRoutes.js   # Authentication routes
│   ├── productsRoutes.js # Product catalog routes
│   ├── pharmaciesRoutes.js # Pharmacy routes
│   ├── cartRoutes.js   # Cart routes
│   ├── checkoutRoutes.js # Checkout routes
│   └── reviewsRouters.js # Reviews routes
│
├── controllers/         # Business logic for handling requests
│   ├── authController.js
│   ├── productsController.js
│   ├── pharmaciesController.js
│   ├── cartController.js
│   ├── checkoutController.js
│   └── reviewsController.js
│
├── services/            # Additional services
│   └── (services for business logic)
│
├── middleware/          # Middleware handlers
│   ├── logger.js       # Request logging
│   ├── errorHandler.js # Error handling
│   └── notFoundHandler.js # 404 handling
│
├── validations/         # Request data validation
│   └── (validation schemas)
│
├── constants/           # Application constants
│   └── (constants and configuration)
│
├── db/                  # Database connection
│   └── connectMongoDB.js # MongoDB connection
│
└── server.js           # Main server file
```

---

## 🚀 Installation and Setup

### Prerequisites:
- Node.js (v18 or higher)
- MongoDB (local or cloud server)
- npm or yarn

### Installation Steps:

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd E-Pharmacy-Backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create a `.env` file** with environment variables:
   ```env
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/epharmacy
   NODE_ENV=development
   ```

4. **Start the server:**
   - For development (with auto-reload):
     ```bash
     npm run dev
     ```
   - For production:
     ```bash
     npm start
     ```

The server will start on `http://localhost:3000`

---

## 🔄 Available Scripts

| Command | Description |
|---------|---------|
| `npm start` | Start server in production mode |
| `npm run dev` | Start server in development mode with auto-reload |
| `npm run migrate:suppliers` | Migrate supplier data to cart |
| `npm test` | Run tests |

---

## 🔐 Security

- **Password Hashing:** All passwords are hashed using bcrypt before storing in the database
- **CORS:** Configured to control cross-domain access
- **Cookie-based Sessions:** Using secure cookies for session management
- **Input Validation:** Celebrate library for validating all incoming requests
- **Environment Variables:** Sensitive data stored in `.env` file

---

## 📝 API Endpoints

### Authentication (Auth)
- `POST /auth/register` — Register new user
- `POST /auth/login` — User login
- `POST /auth/logout` — User logout
- `GET /auth/me` — Get current user information

### Products
- `GET /products` — Get all products
- `GET /products/:id` — Get specific product
- `GET /products/search?q=...` — Search products

### Pharmacies
- `GET /pharmacies` — Get list of pharmacies
- `GET /pharmacies/:id` — Get pharmacy information
- `GET /pharmacies/:id/products` — Get products in specific pharmacy

### Shopping Cart
- `GET /cart` — View cart
- `POST /cart` — Add product to cart
- `PUT /cart/:itemId` — Change product quantity
- `DELETE /cart/:itemId` — Remove product from cart

### Orders (Checkout)
- `POST /checkout` — Create order
- `GET /orders` — Get user order history
- `GET /orders/:orderId` — Get order information

### Reviews
- `GET /reviews/:productId` — Get product reviews
- `POST /reviews` — Add review
- `DELETE /reviews/:reviewId` — Delete review

---

## 🗄️ Data Models

### User
```javascript
{
  _id: ObjectId,
  email: String (unique),
  password: String (hashed),
  firstName: String,
  lastName: String,
  phone: String,
  address: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Product
```javascript
{
  _id: ObjectId,
  name: String,
  description: String,
  price: Number,
  category: String,
  image: String,
  inStock: Boolean,
  quantity: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Order
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  items: Array,
  totalPrice: Number,
  status: String,
  deliveryAddress: String,
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🐛 Logging

The project uses **Pino HTTP** for logging all incoming requests. Logs are output to the console with beautiful formatting through pino-pretty.

Example logging:
```
  GET /products 200 - 45.123ms
  POST /cart 201 - 32.456ms
  POST /auth/login 401 - 12.789ms
```

---

## 📊 Error Handling

The application has built-in error handlers:
- `notFoundHandler` — handles 404 errors
- `errorHandler` — global application error handling
- Data validation through Celebrate with informative error messages

---

## 🔄 Migrations

The project includes a migration script for data operations:
- `npm run migrate:suppliers` — migrate supplier data to cart (see MIGRATION_SUPPLIERS.md)

---

## 🤝 Contributing

Instructions for making changes:
1. Create a branch for your feature
2. Follow the project's code style (checked by ESLint)
3. Create a Pull Request with a description of changes

---

## 📄 License

ISC

---

## 👨‍💻 Author

The project was developed as an educational project as part of the GO-IT program.

---

## 📚 Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Mongoose Documentation](https://mongoosejs.com/)

---

## 🆘 Support

If you encounter issues:
1. Check that all dependencies are installed: `npm install`
2. Ensure MongoDB is running and accessible
3. Check environment variables in the `.env` file
4. Check console logs for error diagnostics
