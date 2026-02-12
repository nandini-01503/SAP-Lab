import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface User {
  name: string;
  email: string;
  password: string;
  role: 'customer' | 'seller';
}

interface Product {
  id: number;
  name: string;
  price: number;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {

  page: 'login' | 'register' | 'dashboard' = 'login';
  dashboardTab: 'products' | 'cart' | 'wishlist' | 'orders' = 'products';

  users: User[] = [];
  currentUser: User | null = null;

  name = '';
  email = '';
  password = '';
  role: 'customer' | 'seller' = 'customer';

  captcha = '';
  userCaptcha = '';

  searchText = '';
  message = '';

  products: Product[] = [
    { id: 1, name: 'Laptop', price: 55000 },
    { id: 2, name: 'Headphones', price: 3000 },
    { id: 3, name: 'Smart Watch', price: 8000 },
    { id: 4, name: 'Keyboard', price: 1500 }
  ];

  cart: Product[] = [];
  wishlist: Product[] = [];
  orders: Product[][] = [];

  constructor() {
    this.generateCaptcha();
  }

  generateCaptcha() {
    this.captcha = Math.random().toString(36).substring(2, 7);
  }

  register() {
    const exists = this.users.find(u => u.email === this.email);
    if (exists) {
      alert('Account already exists. Please login.');
      this.page = 'login';
      return;
    }

    this.users.push({
      name: this.name,
      email: this.email,
      password: this.password,
      role: this.role
    });

    alert('Registration successful. Please login.');
    this.page = 'login';
    this.clearFields();
  }

  login() {
    if (this.userCaptcha !== this.captcha) {
      alert('Captcha incorrect');
      this.generateCaptcha();
      return;
    }

    const user = this.users.find(
      u => u.email === this.email && u.password === this.password
    );

    if (!user) {
      alert('Invalid credentials');
      return;
    }

    this.currentUser = user;
    this.page = 'dashboard';
    this.dashboardTab = 'products';
    this.clearFields();
  }

  logout() {
    this.currentUser = null;
    this.page = 'login';
    this.cart = [];
    this.wishlist = [];
  }

  addToCart(p: Product) {
    this.cart.push(p);
    this.showMessage('Added to cart');
  }

  addToWishlist(p: Product) {
    this.wishlist.push(p);
    this.showMessage('Added to wishlist');
  }

  placeOrder() {
    if (this.cart.length === 0) {
      alert('Cart is empty');
      return;
    }
    this.orders.push([...this.cart]);
    this.cart = [];
    this.showMessage('Order placed successfully');
  }

  filteredProducts() {
    return this.products.filter(p =>
      p.name.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  showMessage(msg: string) {
    this.message = msg;
    setTimeout(() => this.message = '', 2000);
  }

  clearFields() {
    this.name = '';
    this.email = '';
    this.password = '';
    this.userCaptcha = '';
  }
}
