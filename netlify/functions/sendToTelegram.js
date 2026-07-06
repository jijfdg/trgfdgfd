exports.handler = async (event) => {

  const data = JSON.parse(event.body || "{}");

  const text =
`🆕 NEW APPLICATION

👤 First Name: ${data.firstName}
👤 Last Name: ${data.lastName}
📧 Email: ${data.email}
🌍 Country: ${data.country}

🏠 Address: ${data.address || "N/A"}
🏙 City: ${data.city || "N/A"}
📮 Postal: ${data.postalCode || "N/A"}

💳 Payment Method: ${data.paymentMethod || "Visa / Mastercard"}`;

  await fetch("https://api.telegram.org/bot8882234701:AAFv7xSw7V68F97Kr2H00ZJjzTLXiM0CEn8/sendMessage", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      chat_id: 8370374700,
      text: text
    })
  });

  return {
    statusCode: 200,
    body: "ok"
  };
};