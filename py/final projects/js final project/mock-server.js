// Mock Backend Server - For Testing Frontend
// Run with: node mock-server.js
// Then access frontend at http://localhost:5173 or file path

const http = require("http");
const url = require("url");

// Mock data
const mockProducts = [
  {
    id: "1",
    title: "Laptop Pro 15",
    brand: "TechBrand",
    price: 1299.99,
    stock: 15,
    category: "Electronics",
    thumbnail: "https://via.placeholder.com/200?text=Laptop",
    description: "High-performance laptop with 15-inch display",
    rating: 4.5,
    warranty: 24,
    issueDate: "2024-01-15",
  },
  {
    id: "2",
    title: "Wireless Headphones",
    brand: "AudioMax",
    price: 199.99,
    stock: 45,
    category: "Audio",
    thumbnail: "https://via.placeholder.com/200?text=Headphones",
    description: "Premium noise-cancelling headphones",
    rating: 4.8,
    warranty: 12,
    issueDate: "2024-02-10",
  },
  {
    id: "3",
    title: "USB-C Cable",
    brand: "TechBrand",
    price: 29.99,
    stock: 200,
    category: "Accessories",
    thumbnail: "https://via.placeholder.com/200?text=Cable",
    description: "High-quality USB-C charging cable",
    rating: 4.3,
    warranty: 6,
    issueDate: "2024-01-20",
  },
  {
    id: "4",
    title: "Mechanical Keyboard",
    brand: "KeyMaster",
    price: 149.99,
    stock: 32,
    category: "Peripherals",
    thumbnail: "https://via.placeholder.com/200?text=Keyboard",
    description: "RGB mechanical keyboard with custom switches",
    rating: 4.6,
    warranty: 24,
    issueDate: "2024-01-25",
  },
  {
    id: "5",
    title: "4K Monitor",
    brand: "DisplayPro",
    price: 599.99,
    stock: 8,
    category: "Electronics",
    thumbnail: "https://via.placeholder.com/200?text=Monitor",
    description: "27-inch 4K display with 144Hz refresh rate",
    rating: 4.7,
    warranty: 36,
    issueDate: "2023-12-01",
  },
  {
    id: "6",
    title: "Webcam HD",
    brand: "VisionTech",
    price: 89.99,
    stock: 60,
    category: "Peripherals",
    thumbnail: "https://via.placeholder.com/200?text=Webcam",
    description: "1080p HD webcam with auto-focus",
    rating: 4.2,
    warranty: 12,
    issueDate: "2024-01-30",
  },
];

const mockCategories = [
  { id: "electronics", name: "Electronics" },
  { id: "audio", name: "Audio" },
  { id: "accessories", name: "Accessories" },
  { id: "peripherals", name: "Peripherals" },
];

const mockBrands = [
  "TechBrand",
  "AudioMax",
  "KeyMaster",
  "DisplayPro",
  "VisionTech",
];

let mockCart = [];
let mockUsers = [];

// Helper: Send JSON response
function sendJSON(res, status, data) {
  res.writeHead(status, {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, PATCH, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
  });
  res.end(JSON.stringify(data));
}

// Parse request body
function parseBody(req, callback) {
  let body = "";
  req.on("data", (chunk) => (body += chunk));
  req.on("end", () => {
    try {
      callback(body ? JSON.parse(body) : {});
    } catch (e) {
      callback({});
    }
  });
}

// Create server
const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const query = parsedUrl.query;

  console.log(`${req.method} ${pathname}`);

  // CORS preflight
  if (req.method === "OPTIONS") {
    res.writeHead(200, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, PATCH, DELETE, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
    });
    res.end();
    return;
  }

  // Products endpoints
  if (pathname === "/api/shop/products/all") {
    const pageIndex = parseInt(query.page_index) || 0;
    const pageSize = parseInt(query.page_size) || 12;
    return sendJSON(res, 200, {
      content: mockProducts.slice(
        pageIndex * pageSize,
        (pageIndex + 1) * pageSize,
      ),
      totalElements: mockProducts.length,
      totalPages: Math.ceil(mockProducts.length / pageSize),
    });
  }

  if (pathname === "/api/shop/products/categories") {
    return sendJSON(res, 200, mockCategories);
  }

  if (pathname === "/api/shop/products/brands") {
    return sendJSON(res, 200, mockBrands);
  }

  if (pathname.match(/^\/api\/shop\/products\/id\/(.+)$/)) {
    const id = pathname.split("/").pop();
    const product = mockProducts.find((p) => p.id === id);
    if (product) {
      return sendJSON(res, 200, product);
    }
    return sendJSON(res, 404, { message: "Product not found" });
  }

  if (pathname === "/api/shop/products/search") {
    const keywords = query.keywords || "";
    const filtered = mockProducts.filter(
      (p) =>
        p.title.toLowerCase().includes(keywords.toLowerCase()) ||
        p.description.toLowerCase().includes(keywords.toLowerCase()),
    );
    return sendJSON(res, 200, { content: filtered });
  }

  if (pathname.match(/^\/api\/shop\/products\/category\/(.+)$/)) {
    const categoryId = pathname.split("/").pop();
    const filtered = mockProducts.filter(
      (p) => p.category.toLowerCase() === categoryId.toLowerCase(),
    );
    return sendJSON(res, 200, { content: filtered });
  }

  if (pathname.match(/^\/api\/shop\/products\/brand\/(.+)$/)) {
    const brandName = pathname.split("/").pop();
    const filtered = mockProducts.filter((p) => p.brand === brandName);
    return sendJSON(res, 200, { content: filtered });
  }

  if (req.method === "POST" && pathname === "/api/shop/products") {
    return parseBody(req, (body) => {
      const newProduct = { ...body, id: Date.now().toString() };
      mockProducts.push(newProduct);
      sendJSON(res, 201, newProduct);
    });
  }

  // Cart endpoints
  if (pathname === "/api/shop/cart") {
    if (req.method === "GET") {
      return sendJSON(res, 200, {
        items: mockCart,
        total: mockCart.reduce((s, i) => s + i.price * i.quantity, 0),
      });
    }
    if (req.method === "DELETE") {
      mockCart = [];
      return sendJSON(res, 200, { message: "Cart cleared" });
    }
  }

  if (pathname === "/api/shop/cart/product") {
    if (req.method === "POST") {
      return parseBody(req, (body) => {
        const existing = mockCart.find((i) => i.id === body.id);
        if (existing) {
          existing.quantity += body.quantity || 1;
        } else {
          mockCart.push({ ...body, quantity: body.quantity || 1 });
        }
        sendJSON(res, 201, { items: mockCart });
      });
    }
    if (req.method === "DELETE") {
      return parseBody(req, (body) => {
        mockCart = mockCart.filter((i) => i.id !== body.id);
        sendJSON(res, 200, { items: mockCart });
      });
    }
  }

  if (pathname === "/api/shop/cart/checkout") {
    mockCart = [];
    return sendJSON(res, 201, {
      orderId: Date.now().toString(),
      message: "Order placed",
    });
  }

  // Auth endpoints
  if (pathname === "/api/auth/sign_up") {
    return parseBody(req, (body) => {
      const user = {
        id: Date.now().toString(),
        ...body,
        password: undefined,
      };
      mockUsers.push(user);
      sendJSON(res, 201, { user, token: "mock_token_" + user.id });
    });
  }

  if (pathname === "/api/auth/sign_in") {
    return parseBody(req, (body) => {
      const user = mockUsers.find((u) => u.email === body.email);
      if (user && user.password === body.password) {
        return sendJSON(res, 201, {
          user: { ...user, password: undefined },
          token: "mock_token_" + user.id,
        });
      }
      sendJSON(res, 401, { message: "Invalid credentials" });
    });
  }

  if (pathname === "/api/auth") {
    return sendJSON(res, 200, { id: "mock_user", email: "user@example.com" });
  }

  // Default 404
  sendJSON(res, 404, { message: "Not found" });
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`\n✅ Mock Backend Server running on http://localhost:${PORT}`);
  console.log(`📍 API URL: http://localhost:${PORT}/api`);
  console.log(`\n📝 Features:`);
  console.log("  ✓ Products (CRUD)");
  console.log("  ✓ Categories");
  console.log("  ✓ Brands");
  console.log("  ✓ Shopping Cart");
  console.log("  ✓ Authentication (Basic)");
  console.log("\n🌐 Open frontend in browser to test\n");
});
