function toggleChatbot() {
      const bot = document.getElementById("chatbot");
      bot.style.display = bot.style.display === "block" ? "none" : "block";
    
    }

    function sendMessage() {
      const input = document.getElementById("chat-input");
      const chatBody = document.getElementById("chat-body");

      const userMessage = input.value.trim();
      if (!userMessage) return;

      chatBody.innerHTML += `<div><strong>You:</strong> ${userMessage}</div>`;

      const botResponse = getBotResponse(userMessage);
      chatBody.innerHTML += `<div><strong>TravelBot:</strong> ${botResponse}</div>`;

      input.value = "";
      chatBody.scrollTop = chatBody.scrollHeight;
    }
/*
    function getBotResponse(message) {
      if (message.toLowerCase().includes("package")) {
        return "We offer packages for Goa, Manali, Kerala & more!";
      } else if (message.toLowerCase().includes("contact")) {
        return "You can contact us at travelbuddy@example.com 📧";
      } else {
        return "I'm here to help you plan your dream trip! 🌍";
      }
    }*/


    function getBotResponse(message) {
  message = message.toLowerCase();

  // General greetings
  if (message.includes("hello") || message.includes("hi")) {
    return "Hello! Welcome to our travel site. How can I help you?";
  }

  // Booking-related queries
  if (message.includes("book") || message.includes("booking")) {
    return "To book a trip, go to the 'Book' section or click on any destination's 'Book Now' button.";
  }

  // Destination suggestions
  if (message.includes("suggest") || message.includes("recommend")) {
    return "Sure! For adventure try Leh Ladakh, for peace go with Kerala, and for luxury pick Paris.";
  }

  // Contact information
  if (message.includes("contact") || message.includes("call") || message.includes("email")) {
    return "You can reach us at kuwartanvi55@gmail.com or call +123-456-7890.";
  }

  // About us
  if (message.includes("about")) {
    return "We are a travel agency offering customizable tour packages across the globe. Read more in the 'About Us' section.";
  }

  // Packages
  if (message.includes("packages") || message.includes("deals") || message.includes("offers")) {
    return "We have exciting packages for Paris, Kerala, and Leh Ladakh. Check the 'Packages' section for full details.";
  }

  // Weather
  if (message.includes("weather")) {
    return "Currently, we don't show live weather, but it's a great idea! For now, you can check weather on Google or ask me for best seasons.";
  }

  // Chatbot praise/fun
  if (message.includes("who are you") || message.includes("bot") || message.includes("chat")) {
    return "I'm TravelBot 🧳 – your virtual travel assistant. Ask me anything about your trip!";
  }

  // Default fallback
  return "I'm still learning! Try asking about packages, booking, contact info, or destination suggestions.";
}
