import arcjet, { shield, detectBot, tokenBucket } from "@arcjet/node";
import { ARCJET_KEY } from "./env.js";

const aj = arcjet({
  key: ARCJET_KEY, // Get your actor key from https://console.arcjet.com
  // Track budgets per user – replace "userId" with any stable identifier
  characteristics: ["ip.src"],
  rules: [
    // Shield protects against common web attacks such as SQL injection
    shield({ mode: "LIVE" }),
    // Block all automated clients – bots inflate AI costs
    detectBot({
      mode: "DRY_RUN", // Allow Postman while testing the rate-limit rule
      allow: ["CATEGORY:SEARCH_ENGINE"], // Block all bots. See https://arcjet.com/bot-list
    }),
    // Enforce budgets to control AI costs. Adjust rates and limits as needed.
    tokenBucket({
      mode: "LIVE", 
      refillRate: 5, // Refill 5 tokens per hour
      interval: 10,  //REFILL EVERY 10 SEC
      capacity: 10, // Maximum 5,000 tokens in the bucket
    }),
  ],
});

export default aj;
