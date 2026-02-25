# Backend Setup Guide (Node.js + Express + PostgreSQL)

## 1️⃣ Install Node.js

Download and install:
https://nodejs.org

After installing, verify:

```bash
node -v
npm -v
```

Both commands should show a version number.

---

## 2️⃣ Create Project Folder

```bash
mkdir todo-api
cd todo-api
```

---

## 3️⃣ Initialize Node Project

```bash
npm init -y
```

This creates `package.json`.

---

## 4️⃣ Install Dependencies

```bash
npm install express pg dotenv uuid
```

Install dev dependency:

```bash
npm install --save-dev nodemon
```

---

## 5️⃣ Add Start Scripts

Open `package.json` and add:

```json
"scripts": {
  "start": "node index.js",
  "dev": "nodemon index.js"
}
```

---

## 6️⃣ Create Basic File Structure (Later Phase)

For now, just create:

```
index.js
```

We will refactor later into:

```
src/
```

---

## 7️⃣ Run the App

```bash
npm run dev
```

Server should start on:

```
http://localhost:8000
```

---

## 8️⃣ Create Supabase Account (Later Phase)

1. Go to https://supabase.com
2. Create project
3. Copy the **Database connection string**
4. We will use it in `.env` file later

```
DATABASE_URL=your_connection_string
```

---

You're ready 🚀
