import { useShop } from "../context/useShop.js";
import ProductCard from "../components/ProductCard.jsx";

import "../data/styles/Home.css";

export default function Home() {
  const { visibleProducts } = useShop();


  // Slider images
  

  return (
    <div className="home-container">
<div className="banner-slider">
  <div className="banner-slides">
    <div className="banner-slide">
      <img src="https://media.istockphoto.com/id/2177820358/photo/group-of-fresh-organic-fruits-and-vegetables-on-outdoors-table.jpg?s=612x612&w=0&k=20&c=W6dNl-Ka8kDwfsHsI0d0bAgxsybRGh7Vimt5wLdJRUo=" alt="Banner 1" />
      <div className="banner-content">
        <h1>Fresh Organic Products</h1>
        <p>Healthy, sustainable, and delivered to your door</p>
       
      </div>
    </div>

    <div className="banner-slide">
      <img src="https://media.istockphoto.com/id/472007206/photo/fresh-produce.webp?a=1&b=1&s=612x612&w=0&k=20&c=PWvI4RntOrRHKtgmp_1wj7bKUidy9gCot9qFLvot7ZA=" alt="Banner 2" />
      <div className="banner-content">
        <h1>Farm Fresh Vegetables</h1>
        <p>Direct from local farms to your kitchen</p>
      
      </div>
    </div>

    <div className="banner-slide">
      <img src="https://media.istockphoto.com/id/2227010213/photo/assorted-fresh-fruits-and-berries.jpg?s=612x612&w=0&k=20&c=xEbQUSEhNheaQkbC3XrHwd3KiFMmfobh51Te33nCd20=" alt="Banner 3" />
      <div className="banner-content">
        <h1>Organic Fruits</h1>
        <p>Naturally grown, full of nutrients</p>
       
      </div>
    </div>

    <div className="banner-slide">
      <img src="https://media.istockphoto.com/id/2195629776/photo/many-varieties-of-cheese-on-a-board-bottles-of-milk-cottage-cheese-sour-cream-a-bunch-of-ears.jpg?s=612x612&w=0&k=20&c=MbXHx_iHkMq8iuxeym1Rad2x1d4SEi0QfQRc7_YNeiU=" alt="Banner 4" />
      <div className="banner-content">
        <h1>Healthy Lifestyle</h1>
        <p>Organic products for a better you</p>
      
      </div>
    </div>
  </div>
</div>


      {/* Products */}
      <div className="product-grid">
        {visibleProducts.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
