# Real-Time Chat UI


This project is a real-time chat interface built using React and TypeScript.  
It simulates backend message delivery and streaming responses using setTimeout

# Setup Steps
npm create vite@latest my-app
npm install
npm run dev


# Instructions to Run the App

After installing dependencies, run:

npm run dev

The app will run on:

Local: http://localhost:5173/


# Features

- Chat window with left/right message bubbles
- Timestamp for each message
- Message status:
  - Sent
  - Delivered
  - Failed
- Simulated backend using setTimeout
- Random failure simulation
- Retry option for failed messages
- Streaming bot response in chunks (3–5 parts)
- Typing indicator
- Chat history stored in localStorage
- Chat history loads on page refresh

---

# Streaming Simulation

Bot responses are split into small chunks and displayed one by one using delays.  
This creates a real-time streaming effect similar to modern chat applications.

---

# Assumptions

- No real backend is used.
- All API calls are simulated using setTimeout.
- Failure is randomly generated for demonstration.
- Streaming is simulated by splitting text into chunks.
- The app runs locally in development mode.

---

# Tech Stack

- React
- TypeScript
- CSS
- LocalStorage



# Improvements with more time
>real backend integration,error handling,enhanced UX ,screen reader support,memoization to prevent re-rendering