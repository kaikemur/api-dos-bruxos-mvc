import express from "express";
import {getALLAnimais,getIDanimais} from "../controllers/animaisControllers.js"

const router = express.Router();

router.get("/",getALLAnimais)
router.get("/:id",getIDanimais)


export default router;