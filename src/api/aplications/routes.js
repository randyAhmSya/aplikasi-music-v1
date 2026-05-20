import express from "express";
import verifyToken from "../../midleware/auth.js";

const routes = (handler) => {
    const router = express.Router();
    router.use(verifyToken);

    router.post("/", handler.postApplicationHandler);
    router.get("/", handler.getApplicationsHandler);
    router.get("/:id", handler.getApplicationByIdHandler);
    router.get("/user/:userId", handler.getApplicationsByUserHandler);
    router.get("/job/:jobId", handler.getApplicationsByJobHandler);
    router.put("/:id", handler.putApplicationHandler);
    router.delete("/:id", handler.deleteApplicationHandler);
    return router;
};

export default routes;
