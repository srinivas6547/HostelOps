# HostelOps: Comprehensive Management System Plan

This document outlines the architecture, data model, and implementation strategy for the HostelOps application, a dual-sided platform for hostel owners to manage operations and for tenants to find and reserve accommodation.

## 1. System Architecture

- **Backend:** Django (Python) with Django REST Framework (DRF).
- **Frontend:** React (TypeScript/JS) with Vite and Vanilla CSS.
- **Database:** SQLite (Development) / PostgreSQL (Production).

---

## 2. Core Modules

### A. Room & Bed Management (Owner)
- **Hostel Structure:** Support for multiple hostels/buildings.
- **Room Management:** Room numbering, floor levels, room types (AC/Non-AC, Private/Shared).
- **Bed Management:** Tracking individual beds within rooms.
- **Availability Tracking:** Real-time status of occupied vs. vacant beds.

### B. Tenant Portal (Public/Tenant)
- **Hostel Discovery:** Search for hostels by name, location, or price range.
- **Hostel Profiles:** View photos, amenities, rules, and available room types.
- **Reservation System:** Tenants can request to reserve a specific bed/room.
- **User Dashboard:** Tenants can track their reservation status and payment history.

### C. Allocation & Reservation Engine
- **Smart Assignment:** Linking a guest to a specific bed.
- **Booking Workflow:** `Reservation Request` -> `Owner Approval` -> `Check-in/Allocation`.
- **History Tracking:** Log of all previous stays and room transfers.

### D. Fee & Payment Tracking
- **Billing Cycles:** Monthly rent generation for active guests.
- **Online Booking Fees:** Capability to take advance deposits for reservations.
- **Payment Logging:** Recording transactions (Cash, UPI, Bank Transfer).

---

## 3. Data Model (Schema)

| Entity | Key Fields |
| :--- | :--- |
| **User** | Name, Email, Password, Role (Owner, Tenant) |
| **Hostel** | Name, Address, Description, Amenities, Owner Ref |
| **Room** | Room Number, Floor, Type, Base Price, Hostel Ref |
| **Bed** | Bed Code, Status (Vacant, Occupied, Reserved, Maintenance), Room Ref |
| **Reservation** | Tenant Ref, Bed Ref, Requested Date, Status (Pending, Approved, Rejected) |
| **Allocation** | Guest Ref, Bed Ref, Check-in Date, Check-out Date, Active Status |
| **Payment** | Allocation/Reservation Ref, Amount, Date, Status (Paid, Pending) |

---

## 4. Implementation Roadmap

### Phase 1: Backend Foundation (API)
1. Implement User Authentication with Roles (Owner/Tenant).
2. Set up models for Hostels, Rooms, and Beds.
3. Build the Allocation and Reservation logic.

### Phase 2: Owner & Tenant UIs
1. **Owner Dashboard:** Manage rooms, approve reservations, and track fees.
2. **Tenant Discovery UI:** Search and browse hostels with detailed info.
3. **Booking Flow:** Implementation of the reservation request system.

### Phase 3: Operations & Payments
1. **Check-in Workflow:** Convert approved reservations into active allocations.
2. **Payment Module:** Record rent and deposits.
3. **Notifications:** Email/In-app alerts for reservation requests and payment dues.

### Phase 4: Reports & Polish
1. **Analytics:** Occupancy rates for owners.
2. **Financials:** Monthly revenue and pending dues list.
3. **Mobile Optimization:** Responsive design for users on the go.
