# Crexi Full-Stack Interview

## Goal

Build a full-stack TypeScript application using **NestJS**, **Angular**, and **Drizzle ORM** with SQLite. The application is a commercial real estate property search platform that demonstrates proficiency across the entire stack.

### Evaluation Criteria

- **Feature Completion** — Did you deliver working functionality for each task? We're looking at whether the features meet the requirements, handle edge cases, and work end-to-end across the stack.
- **Code Quality & Best Practices** — Is the code clean, well-structured, and maintainable? We evaluate adherence to Angular/NestJS conventions, proper typing, separation of concerns, component design, error handling, and consistent patterns throughout the codebase.
- **AI Usage** — We encourage you to use AI tools. We want to see **how** you use them — the prompts you write, the skills you leverage, and how you orchestrate AI assistance to be productive. Treat AI as a tool in your workflow and show us your ability to direct it effectively.
- **Thought Process** — How do you break down problems and direct AI to solve them? We're looking at how you decompose tasks, sequence your prompts, and course-correct when output isn't right.
q
## Tech Stack

| Layer       | Technology                          |
| ----------- | ----------------------------------- |
| Frontend    | Angular, Angular Material, Tailwind |
| Backend     | NestJS                              |
| ORM         | Drizzle ORM                         |
| Database    | SQLite (via better-sqlite3)         |
| Monorepo    | Nx                                  |
| State Mgmt  | NgRx (optional)                     |

> [!TIP]
> **State Management** - We have included all of the `@ngrx` packages but you're welcome to use any state management library you see fit or just stateful services.
>
> **Component Library** - We have included [@angular/material](https://material.angular.io/components/categories) but you're welcome to use any component library that suites your needs. Ex: [PrimeNG](https://primeng.org/installation)
>
> **Styling** - We have included [tailwindcss](https://tailwindcss.com/docs/styling-with-utility-classes) but you can style using scss, or css directly if you prefer.

## Getting Started

Run `npm start` to install dependencies, push the database schema, and serve the full stack in one step.

- API is available at `http://localhost:3000/api`
- Web app is available at `http://localhost:4200`

Or run each step manually:

- Install packages with `npm install`
- Push the database schema with `npm run db:push`
- Serve the full stack with `npm run start:full` (automatically starts the API)
- Serve only the web app with `npm run start:web` (API calls require a separate API server)

## Tasks

### 1. Property Search Page
Build a property search page that displays commercial real estate listings in a card-based layout. Each card should show basic property information such as name, address, price, property type, and a thumbnail image. Clicking a card should navigate to the property detail page.

### 2. Property Detail Page
Create a property detail page at `/properties/:id` that displays comprehensive information about a single property including full description, location details, financials, property specs, and image gallery.

### 3. Sorting, Filtering & Pagination
Enhance the property search page with:
- **Sorting** by price, name, date listed, etc.
- **Filtering** by property type, price range, location, etc.
- **Pagination** to handle large result sets efficiently (server-side)

### 4. Property Chat Bot Widget
Add an AI-powered chat bot widget to the property detail page that allows users to ask questions and get more information about the property they are viewing.

## Useful Commands

| Command | Description |
| --- | --- |
| `npm run start:full` | Serve the full stack (web + api) |
| `npm run start:web` | Serve just the web app |
| `npm run start:api` | Serve just the API |
| `npm run build:web` | Build the web app |
| `npm run build:api` | Build the API |
| `npm run test:web` | Run web unit tests |
| `npm run lint:web` | Lint the web app |
| `npm run affected` | Run affected lint, test, and build |
| `npm run db:generate` | Generate a migration |
| `npm run db:push` | Push schema to DB |
| `npm run db:studio` | Open Drizzle Studio |

## NX Tips

> [!TIP]
> **NX Generators** - you're more than welcome to modify the [NX Generators](https://nx.dev/reference/nx-json#generators) section inside of the `nx.json` file with any changes you prefer for your setup.

- [@nx/angular:component](https://nx.dev/nx-api/angular/generators/component) - `npm run generate -- @nx/angular:component`
- [@nx/angular:service](https://nx.dev/nx-api/angular/generators/service) - `npm run generate -- @nx/angular:service`
- [@nx/angular:pipe](https://nx.dev/nx-api/angular/generators/pipe) - `npm run generate -- @nx/angular:pipe`
- [@nx/angular:directive](https://nx.dev/nx-api/angular/generators/directive) - `npm run generate -- @nx/angular:directive`
- [@nx/angular:library](https://nx.dev/nx-api/angular/generators/library) - `npm run generate -- @nx/angular:library`
