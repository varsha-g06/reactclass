function Cart(){
    return(
    <div className="cart">

        <h3>My Cart</h3>

        <div className="cart-item">
          <img src="/Z_phone.jpeg" alt="Z Flip Foldable Mobile" />
          <p>Z Flip Foldable Mobile</p>
          <p className="price">$120</p>
          <i className="fas fa-trash"></i>
        </div>

        <div className="cart-item">
          <img src="/air.jpeg" alt="Air Pods Pro" />
          <p>Air Pods Pro</p>
          <p className="price">$60</p>
          <i className="fas fa-trash"></i>
        </div>

        <div className="cart-item">
          <img src="/head.jpg" alt="Head Phones" />
          <p>Head Phones</p>
          <p className="price">$60</p>
          <i className="fas fa-trash"></i>
        </div>

        <div className="cart-item">
          <img src="/cam.jpeg" alt="250D DSLR Camera" />
          <p>250D DSLR Camera</p>
          <p className="price">$100</p>
          <i className="fas fa-trash"></i>
        </div>

        <div className="total">
          <p>Total</p>
          <p className="price">$340</p>
        </div>

    </div>
  );
}
    
export default Cart;