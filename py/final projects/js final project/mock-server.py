#!/usr/bin/env python3
"""
Simple Mock Backend Server for ShopHub
No dependencies required - pure Python
Run: python mock-server.py
"""

from http.server import HTTPServer, BaseHTTPRequestHandler
from urllib.parse import urlparse, parse_qs
import json
import sys

class MockBackendHandler(BaseHTTPRequestHandler):
    # Mock data
    products = [
        {
            "id": "1",
            "title": "Laptop Pro 15",
            "brand": "TechBrand",
            "price": 1299.99,
            "stock": 15,
            "category": "Electronics",
            "thumbnail": "https://via.placeholder.com/200?text=Laptop",
            "description": "High-performance laptop with 15-inch display",
            "rating": 4.5,
            "warranty": 24,
            "issueDate": "2024-01-15"
        },
        {
            "id": "2",
            "title": "Wireless Headphones",
            "brand": "AudioMax",
            "price": 199.99,
            "stock": 45,
            "category": "Audio",
            "thumbnail": "https://via.placeholder.com/200?text=Headphones",
            "description": "Premium noise-cancelling headphones",
            "rating": 4.8,
            "warranty": 12,
            "issueDate": "2024-02-10"
        },
        {
            "id": "3",
            "title": "USB-C Cable",
            "brand": "TechBrand",
            "price": 29.99,
            "stock": 200,
            "category": "Accessories",
            "thumbnail": "https://via.placeholder.com/200?text=Cable",
            "description": "High-quality USB-C charging cable",
            "rating": 4.3,
            "warranty": 6,
            "issueDate": "2024-01-20"
        },
        {
            "id": "4",
            "title": "Mechanical Keyboard",
            "brand": "KeyMaster",
            "price": 149.99,
            "stock": 32,
            "category": "Peripherals",
            "thumbnail": "https://via.placeholder.com/200?text=Keyboard",
            "description": "RGB mechanical keyboard with custom switches",
            "rating": 4.6,
            "warranty": 24,
            "issueDate": "2024-01-25"
        },
        {
            "id": "5",
            "title": "4K Monitor",
            "brand": "DisplayPro",
            "price": 599.99,
            "stock": 8,
            "category": "Electronics",
            "thumbnail": "https://via.placeholder.com/200?text=Monitor",
            "description": "27-inch 4K display with 144Hz refresh rate",
            "rating": 4.7,
            "warranty": 36,
            "issueDate": "2023-12-01"
        },
        {
            "id": "6",
            "title": "Webcam HD",
            "brand": "VisionTech",
            "price": 89.99,
            "stock": 60,
            "category": "Peripherals",
            "thumbnail": "https://via.placeholder.com/200?text=Webcam",
            "description": "1080p HD webcam with auto-focus",
            "rating": 4.2,
            "warranty": 12,
            "issueDate": "2024-01-30"
        }
    ]
    
    categories = [
        {"id": "electronics", "name": "Electronics"},
        {"id": "audio", "name": "Audio"},
        {"id": "accessories", "name": "Accessories"},
        {"id": "peripherals", "name": "Peripherals"}
    ]
    
    brands = ["TechBrand", "AudioMax", "KeyMaster", "DisplayPro", "VisionTech"]
    
    cart = []
    users = []

    def do_OPTIONS(self):
        """Handle CORS preflight requests"""
        self.send_response(200)
        self.send_header('Content-type', 'application/json')
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type, Authorization')
        self.end_headers()

    def send_json(self, status, data):
        """Send JSON response with CORS headers"""
        self.send_response(status)
        self.send_header('Content-type', 'application/json')
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type, Authorization')
        self.end_headers()
        self.wfile.write(json.dumps(data).encode())

    def log_message(self, format, *args):
        """Custom logging"""
        print(f"[{self.log_date_time_string()}] {format % args}")

    def get_body(self):
        """Parse request body"""
        content_length = int(self.headers.get('Content-Length', 0))
        try:
            return json.loads(self.rfile.read(content_length))
        except:
            return {}

    def do_GET(self):
        """Handle GET requests"""
        parsed_url = urlparse(self.path)
        path = parsed_url.path
        query_params = parse_qs(parsed_url.query)
        
        # Extract single values from query params
        page_index = int(query_params.get('page_index', [0])[0])
        page_size = int(query_params.get('page_size', [12])[0])
        keywords = query_params.get('keywords', [''])[0]
        
        # Products endpoints
        if path == '/api/shop/products/all':
            start = page_index * page_size
            end = start + page_size
            return self.send_json(200, {
                'content': self.products[start:end],
                'totalElements': len(self.products),
                'totalPages': (len(self.products) + page_size - 1) // page_size
            })
        
        if path == '/api/shop/products/categories':
            return self.send_json(200, self.categories)
        
        if path == '/api/shop/products/brands':
            return self.send_json(200, self.brands)
        
        if '/api/shop/products/id/' in path:
            product_id = path.split('/')[-1]
            for p in self.products:
                if p['id'] == product_id:
                    return self.send_json(200, p)
            return self.send_json(404, {'message': 'Product not found'})
        
        if path == '/api/shop/products/search':
            filtered = [p for p in self.products 
                       if keywords.lower() in p['title'].lower() 
                       or keywords.lower() in p['description'].lower()]
            return self.send_json(200, {'content': filtered})
        
        if '/api/shop/products/category/' in path:
            category_id = path.split('/')[-1]
            filtered = [p for p in self.products 
                       if p['category'].lower() == category_id.lower()]
            return self.send_json(200, {'content': filtered})
        
        if '/api/shop/products/brand/' in path:
            brand_name = path.split('/')[-1]
            filtered = [p for p in self.products if p['brand'] == brand_name]
            return self.send_json(200, {'content': filtered})
        
        if path == '/api/shop/cart':
            total = sum(item['price'] * item['quantity'] for item in self.cart)
            return self.send_json(200, {'items': self.cart, 'total': total})
        
        if path == '/api/auth':
            return self.send_json(200, {'id': 'mock_user', 'email': 'user@example.com'})
        
        # 404
        self.send_json(404, {'message': 'Not found'})

    def do_POST(self):
        """Handle POST requests"""
        path = self.path
        body = self.get_body()
        
        if path == '/api/shop/products':
            new_product = {**body, 'id': str(len(self.products) + 1)}
            self.products.append(new_product)
            return self.send_json(201, new_product)
        
        if path == '/api/shop/cart/product':
            existing = next((i for i in self.cart if i['id'] == body.get('id')), None)
            if existing:
                existing['quantity'] += body.get('quantity', 1)
            else:
                self.cart.append({**body, 'quantity': body.get('quantity', 1)})
            return self.send_json(201, {'items': self.cart})
        
        if path == '/api/shop/cart/checkout':
            self.cart = []
            return self.send_json(201, {'orderId': '12345', 'message': 'Order placed'})
        
        if path == '/api/auth/sign_up':
            user = {**body, 'id': str(len(self.users) + 1)}
            user.pop('password', None)
            self.users.append(user)
            return self.send_json(201, {'user': user, 'token': f'mock_token_{user["id"]}'})
        
        if path == '/api/auth/sign_in':
            for user in self.users:
                if user.get('email') == body.get('email'):
                    return self.send_json(201, {'user': user, 'token': f'mock_token_{user["id"]}'})
            return self.send_json(401, {'message': 'Invalid credentials'})
        
        self.send_json(404, {'message': 'Not found'})

    def do_PATCH(self):
        """Handle PATCH requests"""
        path = self.path
        body = self.get_body()
        
        if path == '/api/shop/cart/product':
            for item in self.cart:
                if item['id'] == body.get('id'):
                    item['quantity'] = body.get('quantity', 1)
            return self.send_json(200, {'items': self.cart})
        
        self.send_json(404, {'message': 'Not found'})

    def do_DELETE(self):
        """Handle DELETE requests"""
        path = self.path
        body = self.get_body()
        
        if path == '/api/shop/cart':
            self.cart = []
            return self.send_json(200, {'message': 'Cart cleared'})
        
        if path == '/api/shop/cart/product':
            self.cart = [i for i in self.cart if i['id'] != body.get('id')]
            return self.send_json(200, {'items': self.cart})
        
        self.send_json(404, {'message': 'Not found'})


def run_server(port=3000):
    """Start the server"""
    server_address = ('', port)
    httpd = HTTPServer(server_address, MockBackendHandler)
    
    print('\n' + '='*60)
    print('✅ ShopHub Mock Backend Server Started')
    print('='*60)
    print(f'\n📍 Server URL: http://localhost:{port}')
    print(f'📍 API Base: http://localhost:{port}/api')
    print('\n✨ Features Available:')
    print('   ✓ Products (6 sample items)')
    print('   ✓ Categories & Brands')
    print('   ✓ Shopping Cart')
    print('   ✓ Checkout')
    print('   ✓ Authentication')
    print('\n🌐 Open index.html in your browser')
    print('\n⠿ Press Ctrl+C to stop the server')
    print('='*60 + '\n')
    
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print('\n\n🛑 Server stopped')
        sys.exit(0)


if __name__ == '__main__':
    run_server(3000)
