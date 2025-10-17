// import React from "react";
// import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
// import Home from "./pages/Home";
// import Donors from "./pages/Donors";
// import Register from "./pages/Register";
// import Contact from "./pages/Contact";

// function App() {
//   return (
//     <Router>
//       <nav style={{ padding: "10px", background: "#ff4d4d" }}>
//         <Link to="/" style={{ margin: "10px", color: "white" }}>Home</Link>
//         <Link to="/donors" style={{ margin: "10px", color: "white" }}>Donors</Link>
//         <Link to="/register" style={{ margin: "10px", color: "white" }}>Register</Link>
//         <Link to="/contact" style={{ margin: "10px", color: "white" }}>Contact</Link>
//       </nav>

//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/donors" element={<Donors />} />
//         <Route path="/register" element={<Register />} />
//         <Route path="/contact" element={<Contact />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;

// app.js
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import userRoutes from "./routes/userRoutes.js";
import donorRoutes from "./routes/donorRoutes.js";
import requestRoutes from "./routes/requestRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";

dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch((err) => console.error("❌ MongoDB connection failed:", err));

// Routes

// API Routes
app.use("/api/users", userRoutes); // Placeholder
app.use("/api/donors", donorRoutes);
app.use("/api/requests", requestRoutes);
app.use("/api/contact", contactRoutes);

// Default Route
app.get("/", (req, res) => {
  res.send("Hello from Backend Server 🚀");
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
