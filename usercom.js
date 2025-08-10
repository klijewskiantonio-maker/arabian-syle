export async function trackPurchase(userEmail, orderValue, productName) {
  try {
    await fetch(`https://api.user.com/v1/events/`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.USERCOM_REST_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: "purchase_completed",
        email: userEmail,
        properties: { order_value: orderValue, currency: "EUR", product: productName }
      }),
    });
  } catch (error) {
    console.error("User.com event error:", error);
  }
}
