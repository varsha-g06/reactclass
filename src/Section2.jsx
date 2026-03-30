import Card  from "./Component/Card";
function Section2() {
  return (
    <div className="Section2">
<Card
icon="fa-solid fa-house"
title="Property Loan"
description="Get the key to your dream home, latest interest rates, minimal"
/>
<Card
icon="fa-solid fa-car"
title="Car Loan"
description="Get your dream car now. Affordable interest rates, happily drive your dream car."
/>
<Card
icon="fa-solid fa-motorcycle"
title="Bike Loan"
description="Best deal on your two-wheeler loan. Ride your dream bike & scooter today!"
/>
</div>
  );            
}
export default Section2;