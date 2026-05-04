// Write this function. It takes a divisor and RETURNS a new function.
function createVolumetricCalculator(divisor) {
    return function(length, width, height) {
        return (length*width*height)/divisor;
    }
  }
  const ninjaVanCalc = createVolumetricCalculator(5000);
  const jtCalc = createVolumetricCalculator(6000);
  // Both should work correctly with different divisors
  console.log("NinjaVan:", ninjaVanCalc(30, 20, 15)); // (30*20*15)/5000
  console.log("J&T:", jtCalc(30, 20, 15));             // (30*20*15)/6000