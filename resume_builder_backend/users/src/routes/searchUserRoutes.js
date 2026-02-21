import express from "express";
import {
    findusers,
    getuserDetailsById
} from "../controllers/searchUser.controller.js";
import authMiddleware  from "../middlewares/auth.middleware.js";

const router = express.Router();

router.use(authMiddleware.protect);

router.get('/search/:query', findusers)
router.get('/userdata/:id', getuserDetailsById)

export default router;