function Product() {
    return(
    <div className="products">

        <div className="card">
          <img src="/Z_phone.jpeg" alt="Z Flip Foldable Mobile" />
          <h4>Z Flip Foldable Mobile</h4>
          <p className="price">$120</p>
          <button>Add to Cart</button>
        </div>

        <div className="card">
          <img src="/air.jpeg" alt="Air Pods Pro" />
          <h4>Air Pods Pro</h4>
          <p className="price">$60</p>
          <button>Add to Cart</button>
        </div>

        <div className="card">
          <img src="/cam.jpeg" alt="250D DSLR Camera" />
          <h4>250D DSLR Camera</h4>
          <p className="price">$100</p>
          <button>Add to Cart</button>
        </div>

        <div className="card">
          <img src="/head.jpg" alt="Head Phones" />
          <h4>Head Phones</h4>
          <p className="price">$60</p>
          <button>Add to Cart</button>
        </div>

    </div>
    );
}

export default Product;