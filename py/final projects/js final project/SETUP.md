# ShopHub - Setup & Configuration Guide

## Quick Start

### Option A: Use Mock Backend (Recommended for Testing)

A mock backend server is included for testing. Follow these steps:

1. **Open Terminal/Command Prompt** in your project folder
2. **Install Node.js** (if not already installed) from https://nodejs.org
3. **Run the mock server:**

   ```bash
   node mock-server.js
   ```

   You should see:

   ```
   ✅ Mock Backend Server running on http://localhost:3000
   ```

4. **Open the frontend** in your browser:
   - If using a web server: Visit your server address
   - If using file system: Open `index.html` directly
5. **Test the store** - Products should load, no red error banner

### Option B: Configure Real Backend

If you have your own backend server:

**Step 1: Configure API Connection**

Open `script.js` and find this line at the top (line ~7):

```javascript
const API_BASE_URL = "http://localhost:3000/api";
```

Change this to match your backend server address.

**Step 2: Server Requirements**

Your backend server **MUST** have:

1. **CORS Enabled** - To accept requests from this frontend
2. **Proper endpoints** matching the API routes (see API Endpoints below)
3. **Running and accessible** at the configured URL

**Step 3: Test the Connection**

1. Open `index.html` in your browser
2. Check if products load from your backend
3. If you see a red error banner, verify your backend is running and CORS is enabled

## Common Issues & Solutions

### "Cannot reach server" Error

**Problem:** Red banner at top says "Cannot reach server"

**Solutions:**

1. Ensure backend is running on your configured port
2. Check `API_BASE_URL` is correct in `script.js`
3. Verify CORS is enabled in backend
4. Check browser console (F12) for detailed error messages

### CORS Error

**Problem:** Browser console shows "CORS error"

**Solution:** Enable CORS in your backend. Example for Node.js/Express:

```javascript
const cors = require("cors");
app.use(cors());
```

### Cannot Load Products

**Problem:** Products don't load, but no error banner

**Solution:**

- Backend might be running but endpoints are different
- Check browser console for 404 errors
- Verify endpoint paths match API documentation

## API Endpoints

The frontend expects these endpoints:

### Products

- `GET /shop/products/all` - Get all products (paginated)
- `GET /shop/products/search` - Search products
- `GET /shop/products/categories` - Get categories list
- `GET /shop/products/brands` - Get brands list
- `GET /shop/products/id/{id}` - Get product details
- `GET /shop/products/category/{id}` - Get products by category
- `GET /shop/products/brand/{name}` - Get products by brand
- `POST /shop/products` - Create product
- `PATCH /shop/products/id/{id}` - Update product
- `DELETE /shop/products/all` - Delete all products

### Cart

- `GET /shop/cart` - Get cart
- `POST /shop/cart/product` - Add to cart
- `PATCH /shop/cart/product` - Update cart item
- `DELETE /shop/cart/product` - Remove from cart
- `DELETE /shop/cart` - Clear cart
- `POST /shop/cart/checkout` - Checkout

### Authentication

- `POST /auth/sign_up` - Register new user
- `POST /auth/sign_in` - Login user
- `POST /auth/sign_out` - Logout
- `GET /auth` - Get current user
- `GET /auth/id/{id}` - Get user by ID
- `PATCH /auth/update` - Update profile
- `DELETE /auth/delete` - Delete account

## Development Tips

### Browser Console

Press `F12` and open the Console tab to see:

- Connection errors
- API response details
- JavaScript errors

### Debugging API Calls

All API errors are logged to console. Check them to understand what's wrong.

### Local Testing

```bash
# Example: Start backend on port 3000
node server.js  # or your backend command
```

Then access the frontend at: `file:///path/to/index.html`

## Firewall & Network

If accessing from another computer:

- Ensure backend port is open
- Check firewall settings
- Use machine IP instead of `localhost`

Example: `http://192.168.1.100:3000/api`

## Files Overview

- **index.html** - Main application structure
- **style.css** - All styling and responsive design
- **script.js** - JavaScript logic and API integration
- **SETUP.md** - This file

## Support

For connection issues:

1. Check browser console (F12)
2. Verify backend is running
3. Check API_BASE_URL is correct
4. Ensure CORS is enabled
5. Review backend logs for errors
