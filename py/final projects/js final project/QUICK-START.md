# ShopHub - Quick Start Guide

## Easy Setup (Pick One)

### 🐍 Option 1: Python (Recommended - Easiest)

**Step 1: Install Python**

- Go to: https://www.python.org/downloads/
- Download and install Python
- **IMPORTANT:** During installation, check ✓ "Add Python to PATH"

**Step 2: Start Server**

- In your project folder, find and **double-click** `START-SERVER.bat`
- You should see a green message: `✅ ShopHub Mock Backend Server Started`
- **Leave this window open!**

**Step 3: Open Store**

- Open `index.html` in your browser
- Products will load automatically!

---

### 📦 Option 2: Node.js (Alternative)

**Step 1: Install Node.js**

- Go to: https://nodejs.org
- Download and install LTS version

**Step 2: Start Server**

- Double-click `START-SERVER-NODE.bat` in your project folder
- You should see: `✅ ShopHub Mock Backend Server Started`
- **Leave this window open!**

**Step 3: Open Store**

- Open `index.html` in your browser
- Products will load!

---

## 🔧 Troubleshooting

### ❌ "Python/Node not installed" Error

**Solution:**

- Install Python from https://www.python.org/downloads/
- **During installation:** Check "Add Python to PATH"
- Restart your computer
- Try again

### ❌ Red Error Banner (Cannot connect to server)

**Solution:**

1. Make sure the server window is still open
2. Check if it shows `✅ ShopHub Mock Backend Server Started`
3. Refresh the page (Ctrl+F5 or Cmd+Shift+R)
4. Check browser console (F12) for exact error

### ❌ "Address already in use" Error

**Solution:**

- Close other instances of the server
- Or restart your computer
- Then try starting the server again

### ❌ Products Don't Load

**Solution:**

1. Verify the server window shows green "✅ Started" message
2. Make sure server window is NOT closed
3. Press Ctrl+F5 to hard refresh the page
4. Open browser console (F12) and look for errors

---

## 🔌 Manual Server Start (If .bat doesn't work)

**Option 1: Python**

```bash
python mock-server.py
```

**Option 2: Node.js**

```bash
node mock-server.js
```

---

## For Developers: Real Backend

If you have your own backend server:

1. Open `script.js`
2. Find line ~7:
   ```javascript
   const API_BASE_URL = "http://localhost:3000/api";
   ```
3. Change to your server URL:
   ```javascript
   const API_BASE_URL = "https://api.yourserver.com/api";
   ```
4. Make sure backend has **CORS enabled**

---

## 📋 API Endpoints Provided

The mock server provides:

**Products**

- GET `/api/shop/products/all` - All products (6 samples)
- GET `/api/shop/products/search` - Search products
- GET `/api/shop/products/categories` - Get categories
- GET `/api/shop/products/brands` - Get brands
- GET `/api/shop/products/id/{id}` - Product details

**Cart**

- GET `/api/shop/cart` - Get cart
- POST `/api/shop/cart/product` - Add to cart
- DELETE `/api/shop/cart/product` - Remove from cart
- POST `/api/shop/cart/checkout` - Checkout

**Auth**

- POST `/api/auth/sign_up` - Register
- POST `/api/auth/sign_in` - Login
- GET `/api/auth` - Get user profile

---

## 📁 Project Files

- `index.html` - Store frontend
- `style.css` - Styling
- `script.js` - Frontend logic
- `mock-server.py` - Python server (recommended)
- `mock-server.js` - Node.js server (alternative)
- `START-SERVER.bat` - Easy start for Python ⭐
- `START-SERVER-NODE.bat` - Easy start for Node.js

---

## ✅ Success Checklist

- [ ] Python/Node installed
- [ ] Server window shows `✅ Started` message
- [ ] Server window is NOT closed
- [ ] Products showing in the store
- [ ] Can add items to cart
- [ ] No red error banner at top

**You're ready to test the ShopHub store!**
