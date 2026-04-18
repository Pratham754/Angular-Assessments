# Online Order Tracking System

A simple Angular application for viewing and tracking customer orders.

## Features

- **Home Page**: Welcome page with navigation
- **Orders Page**: View all orders in a table with details
- **Navigation**: Route-based navigation between Home and Orders pages
- **Order Status Pipe**: Custom pipe to convert status codes to readable text
  - 0 → Pending
  - 1 → Shipped
  - 2 → Delivered
  - Unknown for others
- **Built-in Pipes**: Currency (INR) and date formatting
- **Classic Directives**: Uses `*ngIf`, `*ngFor`, and `[ngSwitch]` (older Angular syntax)
- **Dark Theme**: Bootstrap styling with dark background

## Project Structure

```
src/app/
├── app.ts              # Root component
├── app.html            # Root template with navigation
├── app.css             # Root styles
├── app.routes.ts       # Route configuration
├── home/               # Home page component
│   ├── home.ts
│   ├── home.html
│   └── home.css
├── orders/             # Orders page component
│   ├── orders.ts
│   ├── orders.html
│   └── orders.css
└── pipes/
    └── order-status.pipe.ts  # Custom pipe for status conversion
```

## Getting Started

### Prerequisites

- Node.js and npm installed
- Angular CLI (optional)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

The app will open at `http://localhost:4200`

### Running Tests

```bash
npm test
```

## How It Works

1. **Routes**: The app has two routes defined in `app.routes.ts`:
   - `/` → Home component
   - `/orders` → Orders component

2. **Orders Data**: Sample orders are defined in the `OrdersComponent` with id, customer name, price, order date, and status.

3. **Custom Pipe**: The `OrderStatusPipe` transforms numeric status codes into readable text:
   ```html
   {{ order.status | orderStatus }}
   ```

4. **Built-in Pipes**: 
   - Currency pipe formats prices: `{{ order.price | currency:'INR' }}`
   - Date pipe formats dates: `{{ order.orderDate | date:'mediumDate' }}`

5. **Conditional Rendering**: `*ngIf` directive shows/hides elements based on order count
6. **Loops**: `*ngFor` loops through orders array
7. **Switch**: `[ngSwitch]` with `*ngSwitchCase` shows status code labels

## Styling

The app uses **Bootstrap 5** for layout and components with a **dark theme**:
- Dark cards for content sections
- Dark tables for order list
- Light text on dark background

Minimal custom CSS is kept in `src/styles.css` for global dark theme overrides.

## Technologies Used

- Angular 21+
- Bootstrap 5
- TypeScript
- CSS
