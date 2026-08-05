import { Router, type IRouter } from "express";
import healthRouter from "./health";
import poeRouter from "./poe";
import designsRouter from "./designs";

const router: IRouter = Router();

router.use(healthRouter);
router.use(poeRouter);
router.use(designsRouter);

export default router;
