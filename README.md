# MySkill Clone - Platform E-Learning Modern

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18+-blue.svg)](https://reactjs.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-13+-blue.svg)](https://postgresql.org/)

> Platform pembelajaran online lengkap dengan fitur e-learning, bootcamp, mentoring, dan komunitas. Dibangun dengan teknologi modern untuk pengalaman belajar yang optimal.

## 🚀 Fitur Utama

### 🎓 E-Learning Platform
- **Course Management**: Ribuan course berkualitas dengan sistem modul dan lesson
- **Progress Tracking**: Pelacakan kemajuan belajar secara real-time
- **Interactive Learning**: Video pembelajaran, quiz, dan assignment
- **Certificate Generation**: Sertifikat otomatis setelah menyelesaikan course

### 👥 Bootcamp System
- **Intensive Programs**: Program pelatihan intensif dengan mentor berpengalaman
- **Live Sessions**: Kelas online interaktif dengan video conferencing
- **Project-Based Learning**: Pembelajaran berbasis proyek real-world
- **Career Support**: Job placement assistance dan portfolio development

### 🎯 Mentoring 1-on-1
- **Expert Mentors**: Mentor berpengalaman di berbagai bidang
- **Flexible Scheduling**: Penjadwalan sesi mentoring yang fleksibel
- **Video Conferencing**: Sesi mentoring dengan WebRTC
- **CV Review**: Review CV dan portfolio oleh mentor profesional

### 💬 Community Forum
- **Discussion Threads**: Diskusi dan tanya jawab dengan komunitas
- **Real-time Chat**: Chat real-time menggunakan Socket.IO
- **Knowledge Sharing**: Berbagi pengetahuan dan pengalaman
- **Networking**: Networking dengan fellow learners dan mentor

### 💳 Payment & Certification
- **Multiple Payment Methods**: Stripe, Midtrans, bank transfer
- **Secure Transactions**: Pembayaran aman dengan enkripsi
- **Digital Certificates**: Sertifikat digital dengan verifikasi
- **Invoice Management**: Sistem invoice dan payment tracking

## 🛠 Tech Stack

### Frontend
- **React 18** dengan TypeScript
- **Vite** untuk build tool yang cepat
- **TailwindCSS** untuk styling modern
- **Framer Motion** untuk animasi smooth
- **Zustand** untuk state management
- **React Query** untuk data fetching
- **React Hook Form** + **Zod** untuk form validation
- **Socket.IO Client** untuk real-time features

### Backend
- **Node.js** dengan Express.js
- **Prisma ORM** dengan PostgreSQL
- **JWT** untuk authentication
- **bcryptjs** untuk password hashing
- **Socket.IO** untuk real-time communication
- **Multer** + **Cloudinary** untuk file upload
- **Nodemailer** / **SendGrid** untuk email service
- **Stripe** untuk payment processing

### Database & Storage
- **PostgreSQL** sebagai primary database
- **Cloudinary** untuk media storage (images, videos)
- **Redis** untuk caching dan session storage

### DevOps & Tools
- **Docker** untuk containerization
- **GitHub Actions** untuk CI/CD
- **ESLint** + **Prettier** untuk code quality
- **Jest** untuk testing

## 📂 Struktur Project

```
myskill-clone/
│
├── client/                     # Frontend React App
│   ├── public/                 # Static assets
│   ├── src/
│   │   ├── assets/             # Images, icons, etc.
│   │   ├── components/         # Reusable components
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── ProtectedRoute.tsx
│   │   ├── pages/              # Page components
│   │   │   ├── HomePage.tsx
│   │   │   ├── auth/
│   │   │   │   ├── LoginPage.tsx
│   │   │   │   └── RegisterPage.tsx
│   │   │   ├── courses/
│   │   │   │   ├── CoursesPage.tsx
│   │   │   │   └── CourseDetailPage.tsx
│   │   │   ├── bootcamp/
│   │   │   ├── mentoring/
│   │   │   ├── forum/
│   │   │   └── profile/
│   │   ├── layouts/            # Layout components
│   │   │   ├── MainLayout.tsx
│   │   │   └── AuthLayout.tsx
│   │   ├── services/           # API services
│   │   │   ├── api.ts
│   │   │   └── authApi.ts
│   │   ├── store/              # State management
│   │   │   └── authStore.ts
│   │   ├── hooks/              # Custom hooks
│   │   ├── utils/              # Utility functions
│   │   └── main.tsx           # App entry point
│   ├── package.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── tsconfig.json
│
├── server/                     # Backend API
│   ├── controllers/            # Business logic
│   │   └── authController.js
│   ├── routes/                 # API routes
│   │   ├── authRoutes.js
│   │   ├── courseRoutes.js
│   │   ├── bootcampRoutes.js
│   │   ├── mentoringRoutes.js
│   │   ├── forumRoutes.js
│   │   ├── paymentRoutes.js
│   │   └── adminRoutes.js
│   ├── middleware/             # Express middleware
│   │   ├── auth.js
│   │   ├── errorHandler.js
│   │   └── notFound.js
│   ├── services/               # External services
│   │   └── emailService.js
│   ├── utils/                  # Utility functions
│   ├── config/                 # Configuration files
│   ├── uploads/                # File uploads
│   ├── prisma/                 # Database schema
│   │   ├── schema.prisma
│   │   └── seed.js
│   ├── package.json
│   └── server.js
│
├── .env.example                # Environment variables template
├── .gitignore                  # Git ignore rules
├── package.json               # Root package.json (workspaces)
└── README.md                  # Documentation
```

## 🚀 Quick Start

### Prerequisites

Pastikan Anda sudah menginstall:
- **Node.js** (v18 atau lebih baru)
- **PostgreSQL** (v13 atau lebih baru)
- **Git**
- **npm** atau **yarn**

### 1. Clone Repository

```bash
git clone https://github.com/your-username/myskill-clone.git
cd myskill-clone
```

### 2. Install Dependencies

```bash
# Install root dependencies
npm install

# Install all workspace dependencies
npm run install:all
```

### 3. Environment Setup

```bash
# Copy environment template
cp .env.example .env

# Edit environment variables
nano .env
```

**Required Environment Variables:**

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/myskill_db"

# Server
PORT=5000
NODE_ENV=development

# JWT
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRES_IN=7d

# OAuth (Google)
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# Cloudinary (File Upload)
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# Email Service
SENDGRID_API_KEY=your_sendgrid_api_key
FROM_EMAIL=noreply@myskill-clone.com

# Payment (Stripe)
STRIPE_PUBLIC_KEY=pk_test_your_stripe_public_key
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key

# Frontend URL
CLIENT_URL=http://localhost:5173
```

### 4. Database Setup

```bash
# Generate Prisma client
npm run db:generate

# Run database migrations
npm run db:migrate

# Seed database with sample data
npm run db:seed
```

### 5. Run Application

```bash
# Run both frontend and backend
npm run dev

# Or run separately:
npm run client:dev    # Frontend only (http://localhost:5173)
npm run server:dev    # Backend only (http://localhost:5000)
```

### 6. Access Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000/api
- **Database Studio**: http://localhost:5555 (run `npm run db:studio`)

## 🔑 Default Accounts

Setelah seeding database, Anda dapat login dengan akun berikut:

### Admin Account
- **Email**: admin@myskill-clone.com
- **Password**: admin123
- **Role**: Admin

### Mentor Account
- **Email**: mentor@myskill-clone.com
- **Password**: admin123
- **Role**: Mentor

## 📖 API Documentation

### Authentication Endpoints

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/auth/register` | Register new user | Public |
| POST | `/api/auth/login` | Login user | Public |
| POST | `/api/auth/google` | Google OAuth login | Public |
| GET | `/api/auth/verify` | Verify JWT token | Private |
| POST | `/api/auth/forgot-password` | Send password reset email | Public |
| POST | `/api/auth/reset-password` | Reset password with token | Public |

### Course Endpoints

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/courses` | Get all courses | Public |
| GET | `/api/courses/:id` | Get course by ID | Public |
| POST | `/api/courses/:id/enroll` | Enroll in course | Private |
| GET | `/api/courses/:id/lessons` | Get course lessons | Private |
| POST | `/api/courses/:id/progress` | Update course progress | Private |

### Bootcamp Endpoints

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/bootcamps` | Get all bootcamps | Public |
| GET | `/api/bootcamps/:id` | Get bootcamp by ID | Public |
| POST | `/api/bootcamps/:id/enroll` | Enroll in bootcamp | Private |

### Mentoring Endpoints

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/mentoring/mentors` | Get all mentors | Public |
| POST | `/api/mentoring/book` | Book mentoring session | Private |
| GET | `/api/mentoring` | Get user's mentoring sessions | Private |

### Forum Endpoints

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/forum/discussions` | Get all discussions | Public |
| POST | `/api/forum/discussions` | Create new discussion | Private |
| GET | `/api/forum/discussions/:id` | Get discussion by ID | Public |
| POST | `/api/forum/discussions/:id/comments` | Add comment | Private |

## 🧪 Testing

### Run Tests

```bash
# Run all tests
npm test

# Run frontend tests
npm run test:client

# Run backend tests
npm run test:server

# Run tests in watch mode
npm run test:watch
```

### Test Coverage

```bash
# Generate test coverage report
npm run test:coverage
```

## 🚀 Deployment

### Environment Variables for Production

```env
NODE_ENV=production
DATABASE_URL="your_production_database_url"
JWT_SECRET="your_production_jwt_secret"
CLIENT_URL="https://your-domain.com"
# ... other production variables
```

### Build for Production

```bash
# Build frontend
npm run client:build

# Build backend (if needed)
npm run server:build
```

### Deploy to Vercel (Frontend)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy frontend
cd client
vercel --prod
```

### Deploy to Railway/Heroku (Backend)

1. Create account di platform pilihan
2. Connect repository
3. Set environment variables
4. Deploy automatically

### Docker Deployment

```bash
# Build and run with Docker Compose
docker-compose up -d
```

## 🔧 Development Guidelines

### Code Style

- Gunakan **ESLint** dan **Prettier** untuk konsistensi kode
- Ikuti **TypeScript** best practices di frontend
- Gunakan **semantic commit messages**

### Git Workflow

```bash
# Create feature branch
git checkout -b feature/your-feature-name

# Make changes and commit
git add .
git commit -m "feat: add new feature"

# Push and create PR
git push origin feature/your-feature-name
```

### Database Changes

```bash
# Create new migration
npx prisma migrate dev --name your_migration_name

# Reset database (development only)
npx prisma migrate reset
```

## 🐛 Troubleshooting

### Common Issues

#### 1. Database Connection Error
```bash
# Check PostgreSQL is running
sudo service postgresql status

# Check connection string
echo $DATABASE_URL
```

#### 2. Port Already in Use
```bash
# Kill process on port 5000
npx kill-port 5000

# Kill process on port 5173
npx kill-port 5173
```

#### 3. Module Not Found
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

#### 4. Prisma Client Issues
```bash
# Regenerate Prisma client
npx prisma generate

# Reset and regenerate
npx prisma migrate reset
npx prisma generate
```

## 📊 Performance Optimization

### Frontend Optimization
- **Code Splitting**: Automatic dengan Vite
- **Lazy Loading**: Implementasi lazy loading untuk pages
- **Image Optimization**: Cloudinary untuk optimasi gambar
- **Caching**: React Query untuk caching API calls

### Backend Optimization
- **Database Indexing**: Index pada field yang sering di-query
- **Rate Limiting**: Pembatasan request untuk API
- **Compression**: Gzip compression untuk response
- **Caching**: Redis untuk caching data

## 🤝 Contributing

Kami menerima kontribusi dari komunitas! Silakan ikuti langkah berikut:

1. **Fork** repository ini
2. **Create** feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** perubahan (`git commit -m 'Add amazing feature'`)
4. **Push** ke branch (`git push origin feature/amazing-feature`)
5. **Open** Pull Request

### Contribution Guidelines

- Pastikan kode mengikuti style guide
- Tambahkan tests untuk fitur baru
- Update dokumentasi jika diperlukan
- Gunakan semantic commit messages

## 📄 License

Project ini menggunakan [MIT License](LICENSE).

## 🙏 Acknowledgments

- **React** team untuk amazing framework
- **Prisma** untuk excellent ORM
- **TailwindCSS** untuk utility-first CSS
- **Vercel** untuk awesome hosting platform
- **MySkill** sebagai inspirasi design dan fitur

## 📞 Support

Jika Anda mengalami masalah atau memiliki pertanyaan:

- **GitHub Issues**: [Create new issue](https://github.com/your-username/myskill-clone/issues)
- **Email**: support@myskill-clone.com
- **Discord**: [Join our community](https://discord.gg/myskill-clone)

## 🔮 Roadmap

### Phase 1 (Current)
- ✅ Authentication system
- ✅ Course management
- ✅ Basic UI/UX
- ✅ Database schema

### Phase 2 (Next)
- 🚧 Payment integration
- 🚧 Video streaming
- 🚧 Mobile app (React Native)
- 🚧 Advanced analytics

### Phase 3 (Future)
- 📋 AI-powered recommendations
- 📋 Live streaming classes
- 📋 Mobile notifications
- 📋 Offline learning

---

**Made with ❤️ by Developer Community**

> Jika project ini membantu Anda, jangan lupa beri ⭐ star di GitHub!
