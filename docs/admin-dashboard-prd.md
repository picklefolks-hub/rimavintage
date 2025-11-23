# Product Requirements Document: Admin Dashboard Enhancement

## 1. Overview

### 1.1 Purpose
Transform the Rima Vintage admin dashboard from a basic product listing interface into a comprehensive, functional administrative control center that provides insights, efficient management tools, and streamlined workflows.

### 1.2 Current State
The existing admin dashboard (`/admin/dashboard`) currently provides:
- Basic product listing table
- Simple navigation to orders and add product
- Product edit/delete/view actions
- No analytics or insights
- No filtering or search capabilities
- Limited order management features

### 1.3 Goals
- **Provide actionable insights** through analytics and metrics
- **Improve operational efficiency** with better filtering, search, and bulk actions
- **Enhance order management** with shipping tracking and status updates
- **Enable better inventory control** with low stock alerts
- **Create intuitive navigation** with sidebar and breadcrumbs

---

## 2. User Stories

### 2.1 Dashboard Analytics
> **As an admin**, I want to see key business metrics at a glance so that I can understand the current state of my business without navigating through multiple pages.

**Acceptance Criteria:**
- Display total revenue (all-time and current month)
- Show total orders count (all-time and current month)
- Display total products count
- Show low stock alerts count
- Display recent orders summary
- Show top-selling products

### 2.2 Enhanced Order Management
> **As an admin**, I want to efficiently manage orders with filtering, search, and shipping tracking so that I can process orders faster and keep customers informed.

**Acceptance Criteria:**
- Filter orders by status (pending, processing, shipped, delivered)
- Search orders by customer name, email, or order ID
- Update shipping information (carrier, tracking number)
- View shipping timeline
- Bulk update order statuses
- Export orders to CSV

### 2.3 Improved Product Management
> **As an admin**, I want to quickly find and manage products with search, filtering, and bulk actions so that I can maintain my inventory efficiently.

**Acceptance Criteria:**
- Search products by name or category
- Filter products by category, stock level, or discount status
- Sort products by various fields (name, price, stock, date)
- Bulk update product prices or discounts
- Bulk delete products
- View low stock products separately
- Quick stock adjustment from dashboard

### 2.4 User Management
> **As an admin**, I want to view and manage customer accounts so that I can provide better customer service and understand my customer base.

**Acceptance Criteria:**
- View list of all registered users
- See user registration date and order count
- View user's order history
- Search users by name or email
- View user favorites

### 2.5 Navigation & UX
> **As an admin**, I want intuitive navigation and a responsive interface so that I can efficiently manage the store from any device.

**Acceptance Criteria:**
- Sidebar navigation with all admin sections
- Breadcrumb navigation
- Mobile-responsive design
- Quick actions menu
- Keyboard shortcuts for common actions

---

## 3. Functional Requirements

### 3.1 Dashboard Overview Page

#### 3.1.1 Analytics Cards
| Metric | Description | Calculation |
|--------|-------------|-------------|
| Total Revenue | All-time revenue | Sum of all completed orders |
| Monthly Revenue | Current month revenue | Sum of current month completed orders |
| Total Orders | All-time orders | Count of all orders |
| Monthly Orders | Current month orders | Count of current month orders |
| Total Products | Active products | Count of all products |
| Low Stock Alerts | Products below threshold | Count of products with stock ≤ 5 |

#### 3.1.2 Recent Orders Widget
- Display last 5 orders
- Show order ID, customer name, total, status
- Click to view order details
- Quick status update dropdown

#### 3.1.3 Top Products Widget
- Display top 5 best-selling products
- Show product name, image, units sold, revenue
- Link to product edit page

#### 3.1.4 Low Stock Alerts Widget
- Display products with stock ≤ 5
- Show product name, current stock, quick restock button
- Link to product edit page

### 3.2 Enhanced Orders Page

#### 3.2.1 Filtering & Search
- **Status Filter**: All, Pending, Processing, Shipped, Delivered
- **Date Range Filter**: Last 7 days, Last 30 days, Last 3 months, Custom range
- **Search**: By order ID, customer name, customer email
- **Shipping Status Filter**: Preparing, Shipped, In Transit, Delivered

#### 3.2.2 Shipping Management
- **Carrier Selection**: Aras Kargo, Yurtiçi Kargo, MNG Kargo, PTT Kargo
- **Tracking Number Input**: Text field with validation
- **Shipping Status Update**: Dropdown with statuses
- **Timeline View**: Visual timeline showing order → shipped → delivered
- **Automatic Timestamps**: Record shippedAt and deliveredAt

#### 3.2.3 Bulk Actions
- Select multiple orders (checkbox)
- Bulk status update
- Bulk export to CSV
- Bulk print shipping labels (future enhancement)

### 3.3 Enhanced Products Page

#### 3.3.1 Filtering & Search
- **Category Filter**: All categories dropdown
- **Stock Filter**: All, In Stock (>0), Low Stock (≤5), Out of Stock (0)
- **Discount Filter**: All, On Sale (discount > 0), Regular Price
- **Search**: By product name
- **Sort**: Name, Price (low/high), Stock (low/high), Date Added

#### 3.3.2 Table Enhancements
- Sortable columns
- Pagination (20 items per page)
- Quick stock adjustment (+/- buttons)
- Inline discount editing
- Product status toggle (active/inactive - future)

#### 3.3.3 Bulk Actions
- Select multiple products (checkbox)
- Bulk delete
- Bulk discount application
- Bulk category change
- Bulk export to CSV

### 3.4 User Management Page (New)

#### 3.4.1 User List
- Display all registered users
- Show: Name, Email, Registration Date, Total Orders, Total Spent
- Search by name or email
- Sort by registration date, total orders, total spent

#### 3.4.2 User Details
- Click user to view details modal/page
- Show user information
- Display order history
- Show favorite products
- View total lifetime value

### 3.5 Navigation & Layout

#### 3.5.1 Sidebar Navigation
```
RIMA VINTAGE ADMIN
├── Dashboard (Overview)
├── Products
│   ├── All Products
│   ├── Add New Product
│   └── Low Stock
├── Orders
│   ├── All Orders
│   ├── Pending Orders
│   └── Shipped Orders
├── Customers
│   └── All Customers
└── Settings (future)
```

#### 3.5.2 Breadcrumbs
- Show current location path
- Clickable navigation trail
- Example: `Dashboard > Orders > Order #123`

---

## 4. Technical Requirements

### 4.1 Database Queries
- Optimize queries with proper indexing
- Use Prisma aggregations for analytics
- Implement pagination for large datasets
- Cache frequently accessed data (future)

### 4.2 UI Components
- Reuse existing shadcn/ui components
- Create new components:
  - `StatsCard` - Analytics metric card
  - `OrdersTable` - Enhanced orders table with filters
  - `ProductsTable` - Enhanced products table with filters
  - `ShippingManager` - Shipping information form
  - `AdminSidebar` - Navigation sidebar
  - `BulkActionBar` - Bulk action controls

### 4.3 API Endpoints
- `GET /api/admin/analytics` - Dashboard statistics
- `GET /api/admin/orders` - Orders with filtering
- `PATCH /api/admin/orders/bulk` - Bulk order updates
- `GET /api/admin/products` - Products with filtering
- `PATCH /api/admin/products/bulk` - Bulk product updates
- `GET /api/admin/customers` - Customer list
- `GET /api/admin/customers/[id]` - Customer details

### 4.4 Performance
- Server-side pagination
- Debounced search inputs
- Optimistic UI updates
- Loading states for all async operations

---

## 5. Design Specifications

### 5.1 Color Coding
- **Pending Orders**: Yellow/Amber
- **Processing Orders**: Blue
- **Shipped Orders**: Purple
- **Delivered Orders**: Green
- **Low Stock**: Red/Orange alert
- **Out of Stock**: Red

### 5.2 Responsive Breakpoints
- Mobile: < 768px (stacked layout, hamburger menu)
- Tablet: 768px - 1024px (collapsed sidebar)
- Desktop: > 1024px (full sidebar)

### 5.3 Typography
- Maintain existing "font-light tracking-wider" aesthetic
- Use consistent heading hierarchy
- Monospace font for order IDs and tracking numbers

---

## 6. Implementation Phases

### Phase 1: Dashboard Analytics (Priority: High)
- Create analytics API endpoint
- Build StatsCard component
- Implement dashboard overview page
- Add recent orders widget
- Add low stock alerts widget

### Phase 2: Enhanced Order Management (Priority: High)
- Add order filtering and search
- Implement shipping management UI
- Create shipping update API
- Add order timeline view
- Implement bulk actions

### Phase 3: Enhanced Product Management (Priority: Medium)
- Add product filtering and search
- Implement sortable columns
- Add quick stock adjustment
- Create bulk actions UI and API
- Add pagination

### Phase 4: User Management (Priority: Medium)
- Create customers page
- Build user list table
- Implement user details view
- Add user search and filtering

### Phase 5: Navigation & Polish (Priority: Low)
- Create admin sidebar component
- Implement breadcrumbs
- Add keyboard shortcuts
- Improve mobile responsiveness
- Add loading states and animations

---

## 7. Success Metrics

### 7.1 Quantitative Metrics
- **Time to process order**: Reduce from ~2 minutes to ~30 seconds
- **Product search time**: < 2 seconds to find any product
- **Dashboard load time**: < 1 second for analytics
- **Mobile usability**: 100% feature parity on mobile

### 7.2 Qualitative Metrics
- Admin can view business health at a glance
- Intuitive navigation without training
- Efficient bulk operations
- Clear visual hierarchy and status indicators

---

## 8. Future Enhancements

### 8.1 Advanced Analytics
- Revenue charts (daily, weekly, monthly)
- Sales trends and forecasting
- Customer lifetime value analysis
- Product performance analytics

### 8.2 Automation
- Automatic low stock email alerts
- Automatic order status updates via carrier APIs
- Scheduled reports

### 8.3 Additional Features
- Product variants (size, color)
- Discount codes and promotions
- Customer segments and marketing
- Multi-admin roles and permissions
- Activity logs and audit trail

---

## 9. Risks & Mitigation

| Risk | Impact | Mitigation |
|------|--------|------------|
| Performance degradation with large datasets | High | Implement pagination, indexing, and caching |
| Complex UI overwhelming users | Medium | Progressive disclosure, clear visual hierarchy |
| Mobile responsiveness challenges | Medium | Mobile-first design approach |
| Data consistency in bulk operations | High | Transaction-based updates, proper error handling |

---

## 10. Appendix

### 10.1 Current Database Schema
See [schema.prisma](file:///c:/Users/3413/Desktop/rimavintage/prisma/schema.prisma) for complete schema.

Key models:
- `Product`: Inventory items
- `Order`: Customer orders with shipping fields
- `OrderItem`: Line items
- `User`: Customer accounts
- `Favorite`: User favorites

### 10.2 Existing Components
- `Button`, `Card`, `Input` from shadcn/ui
- `DeleteProductButton`: Client component for product deletion
- `OrderStatusSelector`: Order status dropdown

### 10.3 Authentication
- JWT-based authentication
- Admin email: `admin@rimavintage.com`
- Session cookie validation on all admin pages
