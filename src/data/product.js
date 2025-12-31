const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      description: "Noise cancelling over-ear headphones with 30h battery",
      price: 129.99,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=40",
      category: "Electronics",
      stock: 25,
      rating: 4.5
    },
    {
      id: 2,
      name: "Running Shoes",
      description: "Lightweight running shoes with air cushion",
      price: 89.99,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200",
      category: "Sports",
      stock: 40,
      rating: 4.2
    },
    {
      id: 3,
      name: "Cotton T-Shirt",
      description: "100% cotton plain t-shirt, available in multiple colors",
      price: 24.99,
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
      category: "Fashion",
      stock: 100,
      rating: 4.0
    },
    {
      id: 4,
      name: "Smart Watch",
      description: "Fitness tracker with heart rate monitor and GPS",
      price: 199.99,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
      category: "Electronics",
      stock: 15,
      rating: 4.7
    },
    {
      id: 5,
      name: "Coffee Mug",
      description: "Ceramic mug with heat retention technology",
      price: 19.99,
      image: "https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?w=400",
      category: "Home",
      stock: 200,
      rating: 4.3
    },
    {
      id: 6,
      name: "Backpack",
      description: "Water-resistant backpack with laptop compartment",
      price: 59.99,
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400",
      category: "Fashion",
      stock: 30,
      rating: 4.4
    }
  ];
  
  // Simulate API calls
  export const getProducts = () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(products);
      }, 300); // Simulate network delay
    });
  };
  
  export const getProductById = (id) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const product = products.find(p => p.id === parseInt(id));
        if (product) {
          resolve(product);
        } else {
          reject(new Error("Product not found"));
        }
      }, 300);
    });
  };
  
  export default products;