import express from "express";
import {getALLBruxos,getIDBruxos} from "../controllers/bruxosControllers.js"

const router = express.Router();

router.get("/",getALLBruxos);
router.get("/:id",getIDBruxos)

export default router;
