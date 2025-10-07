import { Router } from "express";
import usersControllers from "../controllers/users";

const router = Router();

router.get("/all", usersControllers.getAll);


export default router;
