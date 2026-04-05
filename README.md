# Finance Dashboard UI

A clean and interactive frontend dashboard built with React + Vite to track financial activity using mock/local data.

## Tech Stack

- React 19
- Vite 8
- Tailwind CSS 4
- Recharts
- LocalStorage for persistence

## Run Locally

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

4. Lint the code:

```bash
npm run lint
```

## Features Implemented

### 1. Dashboard Overview

- Summary cards for Total Balance, Total Income, and Total Expense
- Time-based visualization: balance trend line chart by month
- Category visualization: spending breakdown pie chart by expense category

### 2. Transactions Section

- Transaction list with Date, Amount, Category, and Type
- Search by category
- Filter by transaction type (all/income/expense)
- Sorting options (date and amount)
- Empty state when no transactions match filters

### 3. Basic Role-Based UI (Frontend Simulation)

- Role switch dropdown: Viewer / Admin
- Viewer:
	- Can only view data
	- Cannot add, edit, or delete transactions
- Admin:
	- Can add new transactions
	- Can edit existing transactions
	- Can delete transactions

### 4. Insights Section

- Highest spending category
- Monthly expense comparison (current vs previous month)
- Average expense per expense transaction

### 5. State Management

State is managed with React Context in a single shared store:

- Transactions data
- Filters (search/type/sort)
- Selected role
- Editing state for transaction updates
- Derived analytics (summary, charts, insights)

## Responsiveness and UX

- Responsive layout for mobile, tablet, and desktop
- Readable card/table hierarchy and clear visual grouping
- Graceful no-data handling in charts and transaction table
- Persisted transaction data using LocalStorage

## Project Structure

```text
src/
	components/
		Charts.jsx
		SummaryCard.jsx
		TransactionForm.jsx
		TransactionTable.jsx
	context/
		FinanceContext.jsx
	data/
		mockData.js
	pages/
		Dashboard.jsx
	App.jsx
	index.css
	main.jsx
```

## Notes

- This project is intentionally frontend-only and does not depend on a backend.
- Data starts with mock entries and then persists locally per browser.
