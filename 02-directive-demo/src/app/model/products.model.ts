export interface Products {
    id: number;
    name: string;
    category: 'Laptop' | 'Phone' | 'Accessory';
    price: number;
    stock: number;
}

export const productsData: Products[] = [
    { id: 1, name: 'Dell XPS 13', category: 'Laptop', price: 999, stock: 10 },
    { id: 2, name: 'iPhone 13', category: 'Phone', price: 799, stock: 0 },
    { id: 3, name: 'Samsung Galaxy S21', category: 'Phone', price: 699, stock: 15 },
    { id: 4, name: 'Apple Watch Series 6', category: 'Accessory', price: 399, stock: 5 },
    { id: 5, name: 'Logitech MX Master 3', category: 'Accessory', price: 99, stock: 20 },
    { id: 6, name: 'MacBook Pro', category: 'Laptop', price: 1299, stock: 8 },
    { id: 7, name: 'Sony WH-1000XM4', category: 'Accessory', price: 349, stock: 12 },
    { id: 8, name: 'HP Spectre x360', category: 'Laptop', price: 1099, stock: 7 },
    { id: 9, name: 'Google Pixel 6', category: 'Phone', price: 599, stock: 0 },
    { id: 10, name: 'OnePlus 9', category: 'Phone', price: 729, stock: 10 },
    { id: 11, name: 'Apple AirPods Pro', category: 'Accessory', price: 249, stock: 15 },
    { id: 12, name: 'Dell UltraSharp Monitor', category: 'Accessory', price: 499, stock: 0 },
    { id: 13, name: 'Lenovo ThinkPad X1 Carbon', category: 'Laptop', price: 1399, stock: 6 },
    { id: 14, name: 'Asus ROG Zephyrus G14', category: 'Laptop', price: 1449, stock: 9 },
    { id: 15, name: 'Microsoft Surface Laptop 4', category: 'Laptop', price: 999, stock: 11 },
];