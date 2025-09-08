import express from "express";
import {getALLPocoes,getIDPocoes} from "../controllers/pocoesControllers.js"

const router = express.Router();

router.get("/",getALLPocoes);
router.get("/:id",getIDPocoes);

export default router;