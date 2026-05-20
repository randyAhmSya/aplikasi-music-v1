import express from "express";
import verifyToken from "../../midleware/auth.js";

const routes = (handler) => {
    const router = express.Router();
    router.post("/", handler.postAuthHandler);
    router.put("/", handler.putAuthHandler);
    router.delete("/", verifyToken, handler.deleteAuthHandler);
    return router;
};

export default routes;
