function Product() {
    return(
    <div className="products">

        <div className="card">
          <img src="/imgs/Z_phone.jpeg" alt="Z Flip Foldable Mobile" />
          <h4>Z Flip Foldable Mobile</h4>
          <p className="price">$120</p>
          <button>Add to Cart</button>
        </div>

        <div className="card">
          <img src="/imgs/air.jpeg" alt="Air Pods Pro" />
          <h4>Air Pods Pro</h4>
          <p className="price">$60</p>
          <button>Add to Cart</button>
        </div>

        <div className="card">
          <img src="/imgs/cam.jpeg" alt="250D DSLR Camera" />
          <h4>250D DSLR Camera</h4>
          <p className="price">$100</p>
          <button>Add to Cart</button>
        </div>

        <div className="card">
          <img src="/imgs/head.jpg" alt="Head Phones" />
          <h4>Head Phones</h4>
          <p className="price">$60</p>
          <button>Add to Cart</button>
        </div>

    </div>
    );
}

export default Product;