# Boo Personality Database - Backend Assignment

This project implements a high-performance backend system for personality profiles (MBTI, Enneagram, etc.) featuring a collaborative commenting and voting system optimized for massive scale.

## 🚀 Key Features & Improvements

### 1. Database Persistence (MongoDB)
*   Integrated **MongoDB Memory Server** for seamless testing without external database dependencies.
*   Designed **Mongoose Schemas** with robust relationships between *Profiles*, *Users*, and *Comments*.

### 2. High-Scale Architecture (Optimization for Millions of Users)
The system is architected to remain responsive under heavy load:
*   **Strategic Indexing**: Added database indexes on frequently queried fields (`profileId`, `personality types`, `createdAt`) to ensure O(1) or O(log N) lookup speeds.
*   **Denormalization**: Implemented a `likeCount` field on comments to bypass expensive aggregation queries during "Best Comments" sorting.
*   **Lean Queries**: Leveraged `.lean()` execution to minimize Node.js memory overhead by returning plain JS objects instead of heavy Mongoose documents.
*   **Pagination Support**: Native support for `limit` and `skip` parameters to handle large datasets effectively.

### 3. Advanced Commenting & Voting
*   **Dynamic Filtering**: Filter comments by personality categories (MBTI, Enneagram, Zodiac).
*   **Flexible Sorting**: Toggle between "Recent" (chronological) or "Best" (popularity) views.
*   **Atomic-like Voting**: Efficient Like/Unlike toggle logic ensuring data consistency.

### 4. Comprehensive Testing Suite
*   **Integration Tests**: Built with Jest and Supertest.
*   Covers end-to-end flows: profile management, user simulation, commenting logic, and voting integrity.

---

## 🛠️ Getting Started

### Prerequisites
- Node.js installed

### Installation
```bash
cd server
npm install
```

### Running Automated Tests
```bash
npm test
```

### Running the Server
```bash
npm start
```
The server will be available at `http://localhost:3000`.

---

## 📂 API Documentation (Postman)
A pre-configured Postman collection is available in the root directory:
`Boo_API_Collection.postman_collection.json`

**Import this file to Postman to test all endpoints:**
- **Profiles**: Create, Get Default, Get by ID.
- **Users**: Create/Find user accounts.
- **Comments**: Post, Filter/Sort, and Vote (Like/Unlike).

## 🗂️ Project Structure
- `/models`: Database schemas (Mongoose).
- `/routes`: API logic for Profiles, Users, and Comments.
- `/config`: In-memory database configuration.
- `/tests`: Integration test suite.
- `/views`: EJS templates for the frontend.
