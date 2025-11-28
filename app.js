import express from "express";
import joyasRoutes from "./routes/joyas.routes.js";
import logger from "./middlewares/logger.js";

const app = express();
app.use(express.json());
app.use(logger);

app.use("/joyas", joyasRoutes);

app.use((err, req, res, next) => {
  console.error("❌ ERROR:", err.message);
  res.status(500).json({ error: "Error interno del servidor" });
});

app.get("/", (req, res) => {
  res.redirect("/joyas");
});

app.listen(3000, () => console.log("🔥 Servidor en http://localhost:3000"));
