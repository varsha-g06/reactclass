import Card from "./Component/Card";

function Section3() {
  return (
    <div className="Section3">
      <Card
        icon="fa-solid fa-building"
        title="Office Address"
        description="123 Main Street, Cityville, State 12345"
      />
      <Card
        icon="fa-solid fa-phone-volume"
        title="Call 9876543210"
        description="Timing 9AM to 7PM Monday–Saturday"
      />
      <Card
        icon="fa-solid fa-location-dot"
        title="Location"
        description="Find us on the map"
      />
        {/* <div>
        <i className="fa-solid fa-phone-volume"></i>
        <h1>Call 9876543210</h1>
        <p>Timing 9AM to 7PM Monday–Saturday</p>
      </div>
      <div>
          <i className="fa-solid fa-location-dot"></i>
          <h1>Location</h1>
          <p>Find us on the map</p>
        </div> */}
      </div>
  );
}

export default Section3;