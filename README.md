---

<div align="center">
  <h1>🚀 Job Posting Website</h1>
  
  <p><strong>A modern, full-stack job board application built with Next.js 15, Prisma, and custom authentication.</strong></p>
  
  <p>This platform allows users to browse jobs, apply for positions, and enables employers to post job listings and manage applications.</p>

  <div>
    <img src="https://img.shields.io/badge/Next.js-15.5.6-black?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js" />
    <img src="https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Prisma-6.8.2-2D3748?style=for-the-badge&logo=prisma&logoColor=white" alt="Prisma" />
    <img src="https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white" alt="SQLite" />
  </div>
  
  <div>
    <img src="https://img.shields.io/badge/Tailwind%20CSS-4.0-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/JWT-Authentication-000000?style=for-the-badge&logo=json-web-tokens&logoColor=white" alt="JWT" />
    <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
  </div>

  <br />
  
  <p>
    <a href="#-features"><strong>Explore Features »</strong></a>
    ·
    <a href="#-quick-start"><strong>Quick Start</strong></a>
    ·
    <a href="#-deployment-options"><strong>Deploy</strong></a>
  </p>
</div>

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Quick Start](#-quick-start)
- [Project Structure](#-project-structure)
- [Database Schema](#-database-schema)
- [Key Features Implementation](#-key-features-implementation)
- [Available Scripts](#-available-scripts)
- [Authentication & API](#-authentication--api)
- [Deployment Options](#-deployment-options)
- [Contributing](#-contributing)
- [Roadmap](#-roadmap)
- [License](#-license)
- [Support](#-support)

---

## ✨ Features

<table>
<tr>
<td width="50%">

### 🔍 **For Job Seekers**
- ✅ **Browse Jobs** - Explore detailed job listings
- ✅ **Smart Search** - Filter by location, type, salary
- ✅ **Apply Instantly** - One-click job applications
- ✅ **Track Applications** - Monitor application status
- ✅ **Secure Login** - Email/password authentication
- ✅ **Dashboard** - Personalized application overview

</td>
<td width="50%">

### 🏢 **For Employers**
- ✅ **Post Jobs** - Create detailed job listings
- ✅ **Manage Applications** - Review and respond to applicants
- ✅ **Company Profile** - Build your company presence
- ✅ **Analytics Dashboard** - Track job performance
- ✅ **Application Management** - Update status efficiently
- ✅ **Employer Tools** - Comprehensive hiring toolkit

</td>
</tr>
</table>

### 🛡️ **Security & Performance**
- 🔐 **JWT Authentication** - Secure, stateless authentication
- 🔒 **Password Encryption** - bcryptjs with salt rounds
- 🛡️ **Protected Routes** - Middleware-based security
- ⚡ **Server Actions** - Modern Next.js data fetching
- 🚀 **Turbopack** - Lightning-fast development builds
- 📱 **Responsive Design** - Mobile-first approach

## 🛠️ Tech Stack

<div align="center">

| Category | Technologies |
|----------|-------------|
| **Frontend** | ![Next.js](https://img.shields.io/badge/Next.js-black?logo=next.js&logoColor=white) ![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black) ![TypeScript](https://img.shields.io/badge/TypeScript-blue?logo=typescript&logoColor=white) |
| **Styling** | ![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-38B2AC?logo=tailwind-css&logoColor=white) ![Lucide React](https://img.shields.io/badge/Lucide-Icons-orange) |
| **Backend** | ![Next.js API](https://img.shields.io/badge/Next.js%20API-black?logo=next.js&logoColor=white) ![Server Actions](https://img.shields.io/badge/Server%20Actions-gray) |
| **Database** | ![Prisma](https://img.shields.io/badge/Prisma-2D3748?logo=prisma&logoColor=white) ![SQLite](https://img.shields.io/badge/SQLite-003B57?logo=sqlite&logoColor=white) |
| **Auth** | ![JWT](https://img.shields.io/badge/JWT-000000?logo=json-web-tokens&logoColor=white) ![bcryptjs](https://img.shields.io/badge/bcryptjs-green) |
| **DevTools** | ![Turbopack](https://img.shields.io/badge/Turbopack-red) ![ESLint](https://img.shields.io/badge/ESLint-4B32C3?logo=eslint&logoColor=white) |

</div>

### **Why This Stack?**

- **Next.js 15** → App Router, Server Components, and optimized performance
- **Prisma** → Type-safe database queries with excellent developer experience  
- **Custom Auth** → Simple, secure JWT implementation without OAuth complexity
- **Tailwind CSS** → Utility-first styling for rapid, consistent UI development
- **SQLite** → Zero-config database perfect for development and demos

## 🚀 Quick Start

> **Prerequisites**: Node.js 18+, npm/yarn/pnpm, Git

### **⚡ 1-Minute Setup**

```bash
# Clone and setup
git clone <repository-url>
cd job-posting-website
npm install

# Configure environment
echo 'DATABASE_URL="file:./dev.db"' > .env.local
echo 'JWT_SECRET="'$(node -e "console.log(require('crypto').randomBytes(32).toString('base64'))")'"' >> .env.local

# Initialize database
npx prisma migrate dev --name init
npx prisma generate

# Start development server
npm run dev
```

🎉 **Open [http://localhost:3000](http://localhost:3000)** to see your job board!

### **📁 Project Overview**

```
job-posting-website/
├── 🏠 app/                    # Next.js App Router
│   ├── 🔐 auth/              # Authentication (signin/signup)
│   ├── 📊 dashboard/         # User dashboard & analytics
│   ├── 💼 jobs/              # Job listings & details
│   └── 🎨 globals.css        # Tailwind styles
├── 🧩 components/            # Reusable UI components
├── 📚 lib/                   # Utilities (auth, Prisma)
├── 🗄️ prisma/               # Database schema & migrations
└── 📄 README.md             # You are here!
```

### **🔧 Environment Variables**

Create `.env.local` in your project root:

```env
# Database
DATABASE_URL="file:./dev.db"

# Authentication (generate with: node -e "console.log(require('crypto').randomBytes(32).toString('base64'))")
JWT_SECRET="your-super-secure-jwt-secret-key"

# Optional: For production
# DATABASE_URL="postgresql://username:password@localhost:5432/jobboard"
```

## 🗃️ Database Schema

<details>
<summary><strong>📊 Click to expand database structure</strong></summary>

Our job board uses a clean, normalized schema designed for scalability:

```prisma
model User {
  id           String        @id @default(cuid())
  name         String?
  email        String        @unique
  password     String        // 🔒 bcrypt hashed
  createdAt    DateTime      @default(now())
  
  // 🔗 Relations
  jobs         Job[]         @relation("JobPoster")
  applications Application[]
}

model Job {
  id          String   @id @default(cuid())
  title       String
  description String   // 📝 Rich text job description
  company     String
  location    String
  salary      String?  // 💰 Optional salary info
  type        String   // 📋 Full-time, Part-time, Contract
  createdAt   DateTime @default(now())
  
  // 🔗 Relations with cascade delete
  posterId     String
  poster       User           @relation("JobPoster", fields: [posterId], references: [id], onDelete: Cascade)
  applications Application[]
}

model Application {
  id        String   @id @default(cuid())
  status    String   @default("PENDING") // ⏳ PENDING | ✅ ACCEPTED | ❌ REJECTED
  appliedAt DateTime @default(now())
  
  // 🔗 Relations with cascade delete
  userId String
  user   User   @relation(fields: [userId], references: [id], onDelete: Cascade)
  jobId  String
  job    Job    @relation(fields: [jobId], references: [id], onDelete: Cascade)
  
  // 🚫 Prevent duplicate applications
  @@unique([userId, jobId])
}
```

**Database Features:**
- 🔄 **Cascade Deletes** - Clean up related data automatically
- 🚫 **Unique Constraints** - Prevent duplicate applications
- 📅 **Timestamps** - Track creation and application dates
- 🔗 **Foreign Keys** - Maintain data integrity

</details>

## 🎨 Key Features Implementation

### Authentication Flow
- **Registration**: Secure email/password registration with input validation
- **Login**: JWT token generation and secure cookie storage
- **Protected Routes**: Server-side authentication checks using middleware
- **Session Management**: Automatic token validation and refresh
- **Password Security**: bcryptjs with 12 salt rounds for password hashing

### Job Management System
- **CRUD Operations**: Complete job posting lifecycle management
- **Application System**: Track application status with real-time updates
- **User Dashboard**: Comprehensive application and job management interface
- **Search & Filter**: Advanced job filtering capabilities (coming soon)

### Modern UI/UX Design
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Modern Interface**: Clean, professional design with consistent spacing
- **Interactive Elements**: Smooth hover effects and transitions
- **Accessibility**: Semantic HTML, ARIA labels, and keyboard navigation
- **Performance**: Optimized images and lazy loading

## 🔧 Available Scripts

```bash
# Development
npm run dev          # Start development server with Turbopack
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint for code quality

# Database Management
npx prisma migrate dev       # Create and apply new migrations
npx prisma migrate reset     # Reset database (development only)
npx prisma studio           # Open Prisma Studio database GUI
npx prisma generate          # Regenerate Prisma client
npx prisma db seed          # Run database seeding (if configured)

# Deployment
npm run build && npm run start  # Build and start production server
```

## 🌐 Authentication & API

The application uses **Server Actions** for seamless server-client communication:

### Authentication Actions
- `signInAction()` - Authenticate user and create session
- `signUpAction()` - Register new user account
- `signOut()` - Clear session and redirect to login

### Job Management Actions
- `createJob()` - Post new job listing
- `getJobs()` - Fetch all jobs with optional filtering
- `getJobById()` - Get specific job details
- `deleteJob()` - Remove job posting (employer only)

### Application Actions
- `applyForJob()` - Submit job application
- `updateApplicationStatus()` - Update application status (employer only)
- `getUserApplications()` - Fetch user's application history

## 🚀 Deployment Options

<table>
<tr>
<td width="33%">

### **🚀 Vercel (Recommended)**
```bash
# 1. Push to GitHub
git add . && git commit -m "Deploy"
git push origin main

# 2. Deploy to Vercel
# - Connect GitHub repo
# - Set environment variables
# - Deploy automatically
```

**Pros:** Zero config, automatic deployments, great DX

</td>
<td width="33%">

### **🚂 Railway**
```bash
# 1. Install Railway CLI
npm install -g @railway/cli

# 2. Deploy
railway login
railway init
railway up
```

**Pros:** Built-in PostgreSQL, simple pricing

</td>
<td width="33%">

### **⚡ Render**
```bash
# 1. Connect GitHub repo
# 2. Set build command:
npm run build

# 3. Set start command:
npm run start
```

**Pros:** Free tier, automatic SSL, PostgreSQL

</td>
</tr>
</table>

### **🔧 Production Environment Variables**

```env
# Database (switch to PostgreSQL for production)
DATABASE_URL="postgresql://username:password@host:5432/dbname"

# Security
JWT_SECRET="your-production-jwt-secret"

# Optional: Additional security
NEXTAUTH_URL="https://yourdomain.com"
NEXTAUTH_SECRET="your-nextauth-secret"
```

### **📊 Database Migration for Production**

```bash
# Deploy database changes
npx prisma migrate deploy

# Generate client
npx prisma generate

# Optional: Seed data
npx prisma db seed
```

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Make your changes** with proper commit messages
4. **Test your changes** thoroughly
5. **Push to your fork**
   ```bash
   git push origin feature/amazing-feature
   ```
6. **Open a Pull Request** with detailed description

### Code Style Guidelines
- Follow TypeScript best practices
- Use Prettier for code formatting
- Write descriptive commit messages
- Add comments for complex logic
- Test all functionality before submitting

## 📋 Roadmap

<details>
<summary><strong>🎯 Planned Features (Click to expand)</strong></summary>

### **🔍 Enhanced Search & Discovery**
- [ ] **Advanced Filters** - Salary range, experience level, remote options
- [ ] **Search Suggestions** - Auto-complete and search history
- [ ] **Saved Searches** - Email alerts for new matching jobs
- [ ] **Job Recommendations** - AI-powered job matching algorithm

### **💼 Employer Features**
- [ ] **Company Profiles** - Dedicated company pages with branding
- [ ] **Bulk Job Management** - Import/export job listings
- [ ] **Applicant Tracking** - Advanced ATS features
- [ ] **Analytics Dashboard** - Job performance metrics and insights

### **👥 User Experience**
- [ ] **File Upload** - Resume/CV upload for applications
- [ ] **Social Login** - Google, GitHub, LinkedIn OAuth
- [ ] **Email Notifications** - Status updates and reminders
- [ ] **Mobile App** - React Native companion app

### **🛡️ Security & Performance**
- [ ] **Two-Factor Auth** - Enhanced account security
- [ ] **Rate Limiting** - API protection and abuse prevention
- [ ] **CDN Integration** - Global content delivery
- [ ] **Database Optimization** - Query optimization and indexing

### **🔧 Developer Features**
- [ ] **API Documentation** - Swagger/OpenAPI docs
- [ ] **Webhook Support** - Real-time integrations
- [ ] **Admin Dashboard** - Content moderation tools
- [ ] **Testing Suite** - Comprehensive test coverage

</details>

**📊 Progress Tracking:**
- ✅ Core Features: 100% Complete
- 🟡 Enhanced Search: 0% Complete
- 🟡 Employer Tools: 0% Complete
- 🟡 Mobile Experience: 0% Complete

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

**What this means:**
- ✅ Commercial use allowed
- ✅ Modification allowed  
- ✅ Distribution allowed
- ✅ Private use allowed
- ❌ No warranty provided
- ❌ No liability

---

## 🙏 Acknowledgments

<div align="center">

**Built with amazing open-source technologies:**

[![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

**Special thanks to:**
- **Vercel Team** - For Next.js and hosting platform
- **Prisma Team** - For the excellent database toolkit
- **Tailwind Labs** - For the utility-first CSS framework
- **Open Source Community** - For making development accessible

</div>

---

## 📞 Support

<div align="center">

**Need help? We're here for you!**

| Contact Method | Link | Response Time |
|---|---|---|
| 🐛 **Bug Reports** | [Create an Issue](https://github.com/yourusername/job-posting-website/issues) | 24-48 hours |
| 💬 **General Questions** | [GitHub Discussions](https://github.com/yourusername/job-posting-website/discussions) | 1-3 days |
| 📧 **Direct Contact** | [your-email@example.com](mailto:your-email@example.com) | 1-2 days |
| 📖 **Documentation** | [Project Wiki](https://github.com/yourusername/job-posting-website/wiki) | Always available |

**Before asking for help:**
1. ✅ Check existing [Issues](https://github.com/yourusername/job-posting-website/issues)
2. ✅ Read the [Documentation](https://github.com/yourusername/job-posting-website/wiki)  
3. ✅ Try the [Quick Start](#-quick-start) guide
4. ✅ Search [Discussions](https://github.com/yourusername/job-posting-website/discussions)

</div>

---

<div align="center">
  <h3>🌟 Built with ❤️ using Next.js 15, Prisma, and modern web technologies</h3>
  <p><strong>⭐ Star this repository if you found it helpful!</strong></p>
  
  <p>
    <a href="https://github.com/yourusername/job-posting-website">🔗 View on GitHub</a>
    ·
    <a href="https://your-demo-site.vercel.app">🚀 Live Demo</a>
    ·
    <a href="#-quick-start">📖 Documentation</a>
  </p>
</div>
