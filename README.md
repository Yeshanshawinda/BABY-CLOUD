# Baby Cloud - Store Management System

A baby care products store and customer management system built with Node.js, Express, and Supabase.

## Features

- **Inventory Management** - Add, edit, delete products with categories
- **Billing/Create Invoice** - Select products, set quantity, add courier charges
- **Sales History** - View all past invoices with details
- **Low Stock Alerts** - Warning when stock is low (≤3)
- **PDF Invoice Generation** - Auto-generates downloadable invoices
- **Dashboard Stats** - Total products, sales count, revenue

## Tech Stack

- Frontend: HTML + Tailwind CSS + DaisyUI
- Backend: Node.js + Express
- Database: Supabase (PostgreSQL)
- PDF Generation: jsPDF

## Getting Started

### Prerequisites

- Node.js installed
- Supabase account

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```
   cp .env.example .env
   ```
   
   Edit `.env` with your Supabase credentials:
   ```
   SUPABASE_URL=your-supabase-url
   SUPABASE_SERVICE_KEY=your-service-key
   PORT=3000
   ```

4. Set up the database using the schema in `supabase-schema.sql`

5. Start the server:
   ```bash
   npm start
   ```

6. Open http://localhost:3000

## API Endpoints

- `GET /api/products` - List all products
- `POST /api/products` - Add new product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product
- `POST /api/create-bill` - Create invoice
- `GET /api/sales` - Get sales history
- `GET /api/low-stock` - Get low stock items

## License

MIT
