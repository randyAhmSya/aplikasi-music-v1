import express from "express";
import verifyToken from "../../midleware/auth.js";

const routes = (handler) => {
    const router = express.Router();
    router.post("/", verifyToken, handler.postCompanyHandler);
    router.get("/", handler.getCompaniesHandler);
    router.get("/:id", handler.getCompanyByIdHandler);
    router.put("/:id", verifyToken, handler.putCompanyByIdHandler);
    router.delete("/:id", verifyToken, handler.deleteCompanyByIdHandler);
    return router;
};

export default routes;
