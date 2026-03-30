
import "./finance.css";


function Finance() {
  return (
    <div className="container">
      <div className="header">
        <i className="fa-solid fa-building-columns"></i>
        <h4>Community Capital Bank</h4>
      </div>

      <div className="Section1">
        <h1>Get instant Money. Quick and Easy Cash Loan.</h1>
        <i className="fa-solid fa-handshake"></i>
      </div>

      <div className="Section2">
        <div>
          <i className="fa-solid fa-house"></i>
          <h1>Property Loan</h1>
          <p>
            Get the key to your dream home, latest interest rates, minimal
            documentation, quick loan approval.
          </p>
        </div>

        <div>
          <i className="fa-solid fa-car"></i>
          <h1>Car Loan</h1>
          <p>
            Get your dream car now. Affordable interest rates, happily drive
            your dream car.
          </p>
        </div>

        <div>
          <i className="fa-solid fa-motorcycle"></i>
          <h1>Bike Loan</h1>
          <p>
            Best deal on your two-wheeler loan. Ride your dream bike & scooter
            today!
          </p>
        </div>
      </div>

      <div className="Section3">
        <div>
          <i className="fa-solid fa-building"></i>
          <h1>Office Address</h1>
          <p>123 Main Street, Cityville, State 12345</p>
        </div>

        <div>
          <i className="fa-solid fa-phone-volume"></i>
          <h1>Call 9876543210</h1>
          <p>Timing 9AM to 7PM Monday–Saturday</p>
        </div>

        <div>
          <i className="fa-solid fa-location-dot"></i>
          <h1>Location</h1>
          <p>Find us on the map</p>
        </div>
      </div>

      
      <div className="footer">
        <p>© 2023 Community Capital Bank. All Rights Reserved</p>
        <i className="fa-brands fa-youtube"></i>
        <i className="fa-brands fa-facebook"></i>
        <i className="fa-brands fa-x-twitter"></i>
      </div>
    </div>
  );
}

export default Finance;
