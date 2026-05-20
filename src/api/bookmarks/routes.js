import express from "express";
import verifyToken from "../../midleware/auth.js";

const routes = (handler) => {
    const router = express.Router();
    router.use(verifyToken);

    // Rute ini menangani format /jobs/:jobId/bookmark dan /bookmarks
    router.post("/jobs/:jobId/bookmark", handler.postBookmarkHandler);
    router.get("/jobs/:jobId/bookmark/:id", handler.getBookmarkByIdHandler);
    router.delete("/jobs/:jobId/bookmark", handler.deleteBookmarkHandler);
    router.get("/bookmarks", handler.getBookmarksHandler);

    return router;
};

export default routes;
