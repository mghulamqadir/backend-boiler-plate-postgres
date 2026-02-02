# Backend Boilerplate - PostgreSQL

A production-ready Express.js backend boilerplate with PostgreSQL, authentication, authorization, and file uploads.

## Features

- ✅ **Authentication & Authorization** - JWT-based with role management
- ✅ **Database** - PostgreSQL + Sequelize ORM with migrations
- ✅ **File Uploads** - Multer + AWS S3 integration
- ✅ **Input Validation** - Joi schema validation
- ✅ **API Documentation** - Swagger/OpenAPI
- ✅ **Email Service** - Brevo integration (optional)
- ✅ **Security** - Bcrypt password hashing, CORS, environment validation
- ✅ **Code Quality** - ESLint + Prettier + Husky pre-commit hooks
- ✅ **Logging** - Morgan HTTP request logging

## Tech Stack

| Component | Technology |
|-----------|-----------|
| Runtime | Node.js >=18 |
| Framework | Express 5 |
| Database | PostgreSQL + Sequelize |
| Authentication | JWT |
| Validation | Joi |
| File Upload | Multer + AWS S3 |
| Email | Brevo (optional) |
| Logging | Morgan |
| Documentation | Swagger/OpenAPI |
| Code Quality | ESLint, Prettier, Husky |

## Project Structure

```
.
├── src/
│   ├── config/              # Configuration files
│   │   ├── postgres.config.js
│   │   ├── aws.config.js
│   │   └── swagger.config.js
│   ├── controllers/         # Route controllers
│   │   ├── auth.controllers.js
│   │   ├── user.controllers.js
│   │   └── media.controllers.js
│   ├── middlewares/         # Express middlewares
│   │   ├── auth.middleware.js
│   │   ├── role.middleware.js
│   │   ├── token.middleware.js
│   │   ├── multer.middleware.js
│   │   └── user.middleware.js
│   ├── models/              # Sequelize models
│   │   ├── user.model.js
│   │   ├── otp.model.js
│   │   └── index.js
│   ├── routes/              # Express routes
│   │   ├── auth.route.js
│   │   ├── user.route.js
│   │   ├── media.route.js
│   │   └── index.js
│   ├── services/            # Business logic
│   │   ├── auth.services.js
│   │   ├── user.services.js
│   │   └── media.services.js
│   └── utils/               # Utility functions
│       ├── response.handler.js
│       ├── jwt.token.js
│       ├── validator.utils.js
│       ├── constant.utils.js
│       ├── bufferImage.utils.js
│       ├── brevo.utils.js
│       └── dbTypes.js
├── migrations/              # Sequelize migrations
├── app.js                   # Express app configuration
├── index.js                 # Server entry point
├── .env.example             # Environment variables template
├── eslint.config.mjs        # ESLint configuration
├── sequelize-cli.config.cjs # Sequelize CLI configuration
├── package.json
└── README.md
```

## Quick Start

### 1. Clone & Install

```bash
git clone <repository-url>
cd backend-boilerplate-postgres
npm install
```

### 2. Environment Setup

Copy `.env.example` to `.env` and configure:

```bash
cp .env.example .env
```

**Required environment variables:**

```env
# Server
PORT=3000
NODE_ENV=development

# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=backend_db
DB_USER=postgres
DB_PASSWORD=your_password

# JWT
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d

# AWS S3 (for file uploads)
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your_access_key
AWS_SECRET_ACCESS_KEY=your_secret_key
AWS_S3_BUCKET_NAME=your_bucket_name

# Email (Brevo)
BREVO_API_KEY=your_brevo_api_key
SENDER_NAME=Your App
SENDER_EMAIL=noreply@yourapp.com
CONTACT_EMAIL=support@yourapp.com
```

### 3. Database Setup

Create the PostgreSQL database:

```bash
createdb backend_db
```

Run migrations:

```bash
npm run db:migrate
```

### 4. Start Development Server

```bash
npm run dev
```

Server runs at: `http://localhost:3000`

API Docs: `http://localhost:3000/api-docs`

## Available Scripts

| Command | Description |
|---------|------------|
| `npm start` | Production server |
| `npm run dev` | Development server with auto-reload |
| `npm run db:migrate` | Run pending migrations |
| `npm run db:migrate:undo` | Undo last migration |
| `npm run db:migrate:undo:all` | Undo all migrations |
| `npm run lint` | Check code with ESLint |
| `npm run lint:fix` | Fix linting issues |
| `npm run format` | Format code with Prettier |

## API Endpoints

### Authentication

- `POST /api/auth/signup` - Register new user
- `POST /api/auth/verify-email` - Verify email with OTP
- `POST /api/auth/login` - Login user
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password

### User Management

- `GET /api/user/profile` - Get current user profile
- `GET /api/user/:id` - Get user by ID
- `PUT /api/user/profile` - Update user profile
- `DELETE /api/user/:id` - Delete user account
- `GET /api/user/admin/all` - Get all users (admin only)

### Media Upload

- `POST /api/media/upload` - Upload single file
- `POST /api/media/upload-multiple` - Upload multiple files
- `GET /api/media/:fileId` - Download file

## Database Models

### User Model

```javascript
{
  id: UUID (primary key),
  name: String,
  email: String (unique),
  emailLower: String (for case-insensitive queries),
  password: String (hashed),
  role: Enum('user', 'admin'),
  isVerified: Boolean,
  profilePicture: String (S3 URL),
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

### OTP Model

```javascript
{
  id: UUID,
  userId: UUID (foreign key),
  email: String,
  newCode: String,
  purpose: Enum('signup', 'password-reset'),
  isUsed: Boolean,
  expiresAt: Timestamp,
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

## Authentication Flow

### Signup & Email Verification

```
1. User submits signup form
2. System generates OTP and sends email
3. User verifies email with OTP
4. User account is activated
5. User can login
```

### Login & Token Generation

```
1. User submits email & password
2. System validates credentials
3. System generates JWT token
4. Client stores token in localStorage
5. Client includes token in Authorization header for subsequent requests
```

### Protected Routes

```
GET /api/user/profile
Authorization: Bearer <jwt_token>
```

## Error Handling

All API errors follow this format:

```json
{
  "error": "Error Title",
  "message": "Error description",
  "details": ["Specific detail 1", "Specific detail 2"]
}
```

## Middleware

### Authentication Middleware

Validates JWT token in Authorization header. Attaches user info to request object.

```javascript
// Protected route
router.get('/profile', authenticateToken, getUserProfile);
```

### Role-Based Access Control

Restricts endpoints to specific user roles.

```javascript
// Admin-only route
router.get('/admin/users', authenticateToken, authorizeRole('admin'), getAllUsers);
```

### File Upload Middleware

Multer configuration for file uploads with validation.

```javascript
router.post('/upload', authenticateToken, uploadMiddleware, uploadFile);
```

## Security Best Practices

1. **Environment Variables** - All sensitive config in `.env`
2. **Password Hashing** - Bcrypt with salt rounds = 10
3. **JWT Tokens** - Expiration set via JWT_EXPIRE env
4. **CORS** - Configure allowed origins in production
5. **Input Validation** - Joi schemas for all inputs
6. **SQL Injection Prevention** - Sequelize parameterized queries
7. **Rate Limiting** - (Can be added with express-rate-limit)
8. **HTTPS** - Use reverse proxy (nginx) in production

## Deployment

### Environment Variables for Production

Set environment variables on your hosting platform (Heroku, AWS, etc.):

```bash
NODE_ENV=production
JWT_SECRET=<strong-random-key>
DB_HOST=<production-db-host>
DB_USER=<db-user>
DB_PASSWORD=<db-password>
```

### Running on Production

```bash
npm start
```

### Docker Deployment

Create `Dockerfile`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

EXPOSE 3000

CMD ["npm", "start"]
```

Build and run:

```bash
docker build -t backend-boilerplate .
docker run -p 3000:3000 --env-file .env backend-boilerplate
```

## Extending the Boilerplate

### Adding a New Model

1. Create model file in `src/models/`
2. Add model import and associations in `src/models/index.js`
3. Create migration: `npx sequelize migration:create --name create-your-model`
4. Run migration: `npm run db:migrate`

### Adding a New Route

1. Create controller in `src/controllers/`
2. Create route file in `src/routes/`
3. Add route import in `src/routes/index.js`
4. Add Swagger documentation in route file

### Adding Validation

Use Joi for input validation:

```javascript
const schema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(8).required(),
});

const { error, value } = schema.validate(req.body);
```

## Troubleshooting

### Database Connection Error

```
Error: connect ECONNREFUSED 127.0.0.1:5432
```

**Solution:** Ensure PostgreSQL is running and credentials in `.env` are correct.

### JWT Token Invalid

```
Error: Invalid token
```

**Solution:** Ensure JWT_SECRET matches between token generation and validation.

### File Upload Fails

```
Error: S3 bucket not found
```

**Solution:** Check AWS credentials and bucket name in `.env`.

## License

MIT

## Contributing

1. Fork repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## Support

For issues and questions, please open a GitHub issue.
