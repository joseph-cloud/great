// index.js
const express = require("express");
const axios = require("axios");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

// Root check
app.get("/", (req, res) => {
  res.send("Bible Bot is running ✅");
});

// Dialogflow webhook endpoint
app.post("/webhook", async (req, res) => {
  const userText = req.body.queryResult.queryText; // What user typed
  let responseText = "Sorry, I couldn’t find that verse. Try again like 'John 3:16'.";

  try {
    // Call Bible API
    const apiRes = await axios.get(`https://bible-api.com/${encodeURIComponent(userText)}`);

    if (apiRes.data && apiRes.data.text) {
      responseText = `${apiRes.data.reference} → ${apiRes.data.text.trim()}`;
    }
  } catch (err) {
    console.error("Bible API error:", err.message);
  }

  // Send back to Dialogflow → Telegram
  res.json({
    fulfillmentText: responseText,
  });
});

// Port for Railway
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
