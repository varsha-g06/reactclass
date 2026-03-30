import '@fortawesome/fontawesome-free/css/all.min.css';

import "./Ecom.css";
import Header from "./Header";
import Product from "./Product";
import Cart from "./Cart";

function App() {
  return (
    <div className="container">
      <Header />
      <Product />
      <Cart />
    </div>
  );
}

export default App;
// function App() {
//   return <h1>Hello World</h1>;
// }

// export default App;
