# taotungPOS Backend API

Backend API สำหรับระบบ POS ร้านเต้าทึง พัฒนาด้วย Elysia + Bun

## 🚀 เริ่มต้นใช้งาน

### ติดตั้ง Dependencies

```bash
bun install
```

### รัน Development Server

```bash
bun run dev
```

Server จะทำงานที่ `http://localhost:3000`

### รัน Production Server

```bash
bun run start
```

## 📚 API Documentation

เข้าถึง Swagger UI ที่: `http://localhost:3000/swagger`

## 🔐 Authentication

### Login
```http
POST /auth/login
Content-Type: application/json

{
  "username": "admin",
  "password": "admin123"
}
```

**Response:**
```json
{
  "success": true,
  "user": {
    "id": "...",
    "username": "admin",
    "name": "ผู้ดูแลระบบ",
    "role": "admin"
  },
  "token": "simple_token_..."
}
```

### Get Current User
```http
GET /auth/me
Authorization: Bearer {token}
```

## 📦 Orders API

### Get All Orders
```http
GET /orders
```

### Get Order by ID
```http
GET /orders/:id
```

### Create New Order
```http
POST /orders
Content-Type: application/json

{
  "orderNumber": "001",
  "total": 100,
  "cashier": "พนักงาน A",
  "items": [
    {
      "id": "1",
      "name": "เต้าทึงธรรมดา",
      "quantity": 2,
      "price": 30
    }
  ]
}
```

### Get Today's Summary
```http
GET /orders/today/summary
```

**Response:**
```json
{
  "success": true,
  "summary": {
    "totalOrders": 10,
    "totalSales": 1500,
    "orders": [...]
  }
}
```

### Delete Order
```http
DELETE /orders/:id
```

## 🗄️ Database

ใช้ SQLite (Bun's built-in) กับ Drizzle ORM

### Schema Tables
- `users` - ผู้ใช้งานระบบ
- `orders` - คำสั่งซื้อ
- `special_menus` - เมนูพิเศษ
- `toppings` - ท็อปปิ้ง

### Database Commands
```bash
# Generate migrations
bun run db:generate

# Push schema to database
bun run db:push
```

## 🔧 Project Structure

```
backend/
├── src/
│   ├── db/
│   │   ├── index.ts      # Database connection
│   │   └── schema.ts     # Database schema
│   ├── routes/
│   │   ├── auth.ts       # Authentication routes
│   │   └── orders.ts     # Orders routes
│   └── index.ts          # Main server file
├── drizzle.config.ts     # Drizzle configuration
└── package.json
```

## 🔑 Default Credentials

```
Username: admin
Password: admin123
```

**⚠️ แนะนำให้เปลี่ยนรหัสผ่านในการใช้งานจริง**

## 🌐 CORS

CORS เปิดให้ทุก origin ในโหมด development
สำหรับ production ควรกำหนด allowed origins

## 📝 Notes

- ใช้ Bun runtime แทน Node.js
- ใช้ Elysia framework (เร็วกว่า Express)
- Database: SQLite (ไฟล์ `taotungpos.db`)
- Auto Swagger documentation
- Hot reload ใน development mode

## 🚧 TODO

- [ ] เพิ่ม JWT authentication (ปัจจุบันใช้ simple token)
- [ ] เพิ่ม password hashing (bcrypt)
- [ ] เพิ่ม input validation ที่ครบถ้วน
- [ ] เพิ่ม rate limiting
- [ ] เพิ่ม logging middleware
- [ ] เพิ่ม unit tests
