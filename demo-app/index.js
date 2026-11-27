const Flagsmith = require("flagsmith-nodejs");

const flagsmith = new Flagsmith({
  environmentKey: process.env.FLAGSMITH_ENVIRONMENT_KEY || "ser.placeholder_key",
});

async function calculateCheckoutTotal(user, cartAmount) {
  // Baseline logic: flat 5% standard discount
  const discountRate = 0.05;
  return {
    userId: user.id,
    originalAmount: cartAmount,
    discountRate,
    finalAmount: +(cartAmount * (1 - discountRate)).toFixed(2),
  };
}

(async () => {
  console.log("Standard user:", await calculateCheckoutTotal({ id: "u_101", tier: "standard" }, 1000));
  console.log("Beta user:", await calculateCheckoutTotal({ id: "u_202", tier: "beta" }, 1000));
})();