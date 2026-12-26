# UserHub

UserHub is a full-stack user management web application built with Next.js, TypeScript, Prisma ORM, and PostgreSQL.

It provides a simple platform for user registration, authentication, profile management, and account settings.

## Features

- User registration
- User login and logout
- Personalized user dashboard
- Profile management
- Password change
- Session management
- Responsive interface
- Form validation

## Tech Stack

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS
- Zustand
- Axios
- Lucide React

### Backend
- Next.js API Routes
- Prisma ORM
- PostgreSQL
- Zod
- bcrypt
- Jose

### Deployment
- Vercel
- Supabase

## Project Structure

```text
userhub/
├── .github/
|   ├──workflows/
├── prisma/
│   ├── migrations/
|       ├── app/
│       └── snapshots/
├── public/
├── src/
│   ├── app/
│   │   ├── api/
│   │   ├── auth/
│   │   └── dashboard/
│   ├── components/
|   ├── prisma/
│   ├── store/
│   ├── types/
│   └── utils/
├── .env.example
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm
- PostgreSQL database

### Installation

1. Clone the repository.

```bash
git clone https://github.com/Kristal951/Userhub.git
```

2. Navigate to the project directory.

```bash
cd Userhub
```

3. Install dependencies.

```bash
npm install
```

4. Configure your environment variables.

```env
DATABASE_URL="your_database_url"
JWT_SECRET="your_jwt_secret"
```

5. Set up the database.

```bash
npx prisma db migrate
```

6. Start the development server.

```bash
npm run dev
```

7. Open [http://localhost:3000](http://localhost:3000).

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run start` | Start production server |
| `npm run lint` | Run lint checks |
| `npx tsc --noEmit` | Run TypeScript checks |
| `npm run contract:emit` | Emit the Prisma contract |

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Authenticate a user |
| POST | `/api/auth/logout` | End a session |
| PATCH | `/api/profile` | Update user profile |
| POST | `/api/auth/change-password` | Change password |
| POST | `/api/auth/me` | Get user profile |

## Deployment

UserHub is deployed on Vercel, with PostgreSQL hosted on Supabase.

## Project Status

🚧 Under active development.

## Author

**Kristal Dev**

Full-Stack Developer

- GitHub: [GitHub Profile](https://github.com/kristal951)
- Portfolio: [Kristal Dev](https://kristaldev-porrfolio.vercel.app)

---

Built with Next.js and TypeScript.