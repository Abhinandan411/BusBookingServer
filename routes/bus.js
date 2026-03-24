import express from "express";
import { getBusDetails, searchBuses  } from "../controller/bus.js";

const router = express.Router();

router.get("/search", searchBuses);
router.get("/:busId", getBusDetails);

export default router;