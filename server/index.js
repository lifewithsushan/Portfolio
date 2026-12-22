import "./loadEnv.js";
import express from "express";
import cors from "cors";
import { chatRouter } from "./routes/chat.js";
import { contactRouter } from "./routes/contact.js";

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use("/api/chat", chatRouter);
app.use("/api/contact", contactRouter);
app.use("/chat", chatRouter);
app.use("/contact", contactRouter);

app.get("/api/health", (_req, res) => res.json({ status: "ok" }));

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});