import { Router } from "express";
import { getJoyas, getJoyasFiltradas } from "../controllers/joyas.controller.js";

const router = Router();

router.get("/", getJoyas);
router.get("/filtros", getJoyasFiltradas);

export default router;
