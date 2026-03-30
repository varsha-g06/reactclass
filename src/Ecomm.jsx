import "./ecomm.css";

function Ecomm() {
  return (
    <div className="container">

      <div className="header">
        <h2>LOGO</h2>
        <div className="cart-icon">
          <i className="fa-solid fa-cart-shopping"></i>         
           <p>4</p>
        </div>
      </div>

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

      <div className="cart">

        <h3>My Cart</h3>

        <div className="cart-item">
          <img src="/imgs/Z_phone.jpeg" alt="Z Flip Foldable Mobile" />
          <p>Z Flip Foldable Mobile</p>
          <p className="price">$120</p>
          <i className="fas fa-trash"></i>
        </div>

        <div className="cart-item">
          <img src="/imgs/air.jpeg" alt="Air Pods Pro" />
          <p>Air Pods Pro</p>
          <p className="price">$60</p>
          <i className="fas fa-trash"></i>
        </div>

        <div className="cart-item">
          <img src="/imgs/head.jpg" alt="Head Phones" />
          <p>Head Phones</p>
          <p className="price">$60</p>
          <i className="fas fa-trash"></i>
        </div>

        <div className="cart-item">
          <img src="/imgs/cam.jpeg" alt="250D DSLR Camera" />
          <p>250D DSLR Camera</p>
          <p className="price">$100</p>
          <i className="fas fa-trash"></i>
        </div>

        <div className="total">
          <p>Total</p>
          <p className="price">$340</p>
        </div>

      </div>

    </div>
  );
}

export default Ecomm;
