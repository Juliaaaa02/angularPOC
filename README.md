# Angular Clean Architecture

A minimal Angular project outline following Clean Architecture principles.

## Folder Structure

```
src/app/
├── core/                    # Domain Layer
│   ├── domain/
│   │   ├── entities/        # Business entities
│   │   └── repositories/    # Repository interfaces
│   └── usecases/            # Application use cases
│
├── data/                    # Infrastructure Layer  
│   ├── datasources/         # API data sources
│   ├── dto/                 # Data Transfer Objects
│   ├── mappers/             # Entity ↔ DTO mappers
│   └── repositories/        # Repository implementations
│
├── presentation/            # UI Layer
│   ├── pages/               # Smart/container components
│   ├── components/          # Dumb/presentational components
│   └── state/               # State management
│
└── shared/                  # Common utilities
    ├── components/          # Reusable UI components
    ├── directives/          # Custom directives
    ├── pipes/               # Custom pipes
    └── services/            # Utility services
```

## Getting Started

```bash
npm install
npm start
```
