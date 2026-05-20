import express from "express";
import verifyToken from "../../midleware/auth.js";

const routes = (handler) => {
    const router = express.Router();
    router.post("/", verifyToken, handler.postCategoryHandler);
    router.get("/", handler.getCategoriesHandler);
    router.get("/:id", handler.getCategoryByIdHandler);
    router.put("/:id", verifyToken, handler.putCategoryByIdHandler);
    router.delete("/:id", verifyToken, handler.deleteCategoryByIdHandler);
    return router;
};

export default routes;
