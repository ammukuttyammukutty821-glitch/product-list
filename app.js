const products = [
  {
    id: 1,
    name: "Laptop",
    price: "₹55,000",
    image: "laptop.image.jpg"
  },
  {
    id: 2,
    name: "Smartphone",
    price: "₹25,000",
    image: "3133101.jpg"
  },
  {
    id: 3,
    name: "Headphones",
    price: "₹2,999",
    image: "headphone.image.png"
  },
  {
    id: 4,
    name: "Smart Watch",
    price: "₹5,499",
    image: "smartwatch.image.jpeg"
  },
  {
    id: 5,
    name: "Camera",
    price: "₹39,999",
    image: "18965897.jpg"
  },
  {
    id: 6,
    name: "Tablet",
    price: "₹18,999",
    image: "tab.image.png"
    
  }
];

function ProductCard({product}) {
  return (
    <div className="card">
      <img src={product.image} alt={product.name} />
      <h2>{product.name}</h2>
      <p className="price">{product.price}</p>
      <button onClick={() => alert(product.name + " added to cart!")}>
        Add to Cart
      </button>
    </div>
  );
}

function App() {
  return (
    <div>
      <h1>React Product Listing</h1>

      <div className="product-container">
        {products.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);