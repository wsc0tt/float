# Float - Asset Equity Tracking Platform

A full-stack financial application for tracking real asset equity positions. Built to demonstrate enterprise application development patterns using .NET/C# backend with modern React frontend.

## 🎯 Purpose

Float helps users monitor their true financial position by tracking assets (homes, vehicles, equipment) alongside associated loans, calculating real-time equity, and projecting future values. Unlike traditional net worth trackers, Float focuses specifically on equity positions and underwater asset detection.

## 🛠️ Tech Stack

**Backend:**

- .NET 8 Web API
- Entity Framework Core (Code-First)
- PostgreSQL
- RESTful API architecture
- Dependency Injection

**Frontend:**

- React 18 with TypeScript
- Tanstack Query (React Query) for state management
- React Hook Form for form validation
- Tailwind CSS v4
- React Router v6

**Planned Deployment:**

- Azure App Service (API)
- Azure Static Web Apps (Frontend)
- Azure Database for PostgreSQL

## ✨ Key Features

### Current (MVP)

- **Asset Management**: Full CRUD operations for tracking major assets
- **Loan Integration**: Link loans to assets with amortization calculations
- **Equity Calculation**: Real-time equity computation (asset value - loan balance)
- **Growth Rate Tracking**: Support for both appreciating assets (homes) and depreciating assets (vehicles)
- **Underwater Detection**: Visual indicators for negative equity positions
- **Dashboard Analytics**: Aggregate views of total equity, assets, and debt
- **Type-Safe Forms**: Validated inputs with error handling using React Hook Form

### In Development

- Historical equity trend charts
- Projection calculators (extra payments, future equity)
- Daily equity snapshots (background jobs)
- Export functionality

## 🏗️ Architecture & Design Decisions

### Backend Patterns

- **Service Layer Architecture**: Separated business logic (depreciation, amortization calculations) from controllers
- **DTO Pattern**: Clean separation between database models and API contracts
- **Repository Pattern** (via EF Core): Database abstraction for testability
- **Code-First Migrations**: Version-controlled database schema changes

### Frontend Patterns

- **API Service Layer**: Centralized data fetching with TypeScript interfaces
- **Optimistic Updates**: Instant UI updates with background sync (Tanstack Query)
- **Controlled Components**: React Hook Form for performant form state
- **Compound Components**: Reusable UI components with prop-based composition

### Database Design

- Normalized schema with proper foreign key relationships
- One-to-one: Asset ↔ Loan
- One-to-many: Asset ↔ EquitySnapshots
- Audit fields (LastUpdated) for data freshness tracking

## 🚀 Local Development Setup

### Prerequisites

- .NET 8 SDK
- Node.js 18+
- PostgreSQL 14+

### Backend Setup

```bash
cd Float.API
dotnet restore
dotnet ef database update
dotnet run
```

API runs on `https://localhost:5269`

### Frontend Setup

```bash
cd float-ui
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`

### Environment Configuration

Configure PostgreSQL connection in `Float.API/appsettings.json`:

```json
{
    "ConnectionStrings": {
        "DefaultConnection": "Host=localhost;Database=floatdb;Username=postgres;Password=yourpassword"
    }
}
```

## 📊 Sample Data

Create assets via the UI or use Swagger (`https://localhost:5269/swagger`) to POST:

```json
{
    "name": "2022 Honda Civic",
    "type": "Vehicle",
    "purchasePrice": 28000,
    "currentValue": 24000,
    "purchaseDate": "2022-01-15T00:00:00Z",
    "annualDepreciationRate": 15
}
```

## 🎓 Learning Outcomes

This project demonstrates:

- Full-stack development with modern enterprise technologies
- RESTful API design and implementation
- TypeScript for type-safe frontend development
- Entity Framework Core with complex relationships
- Financial calculation algorithms (amortization, depreciation)
- State management in React applications
- Form validation and user experience patterns

## 📝 Roadmap

- [ ] Deploy to Azure cloud platform
- [ ] Add historical equity charts (Recharts)
- [ ] Implement background job for daily snapshots
- [ ] Add user authentication (Azure AD B2C)
- [ ] Export data to CSV/PDF
- [ ] Mobile responsive design improvements
- [ ] Unit and integration tests

## 👤 Author

**William Scott**

- GitHub: [@wsc0tt](https://github.com/wsc0tt)
- LinkedIn: [linkedin.com/in/wscottdev](https://linkedin.com/in/wscottdev)

## 📄 License

This project is open source and available for educational purposes.

---

_Built as a portfolio project to demonstrate full-stack development capabilities with enterprise-grade technologies._
