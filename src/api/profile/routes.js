import express from "express";
import verifyToken from "../../midleware/auth.js";

const routes = (handler) => {
    const router = express.Router();
    router.use(verifyToken);

    router.get("/", handler.getProfileHandler);
    router.get("/applications", handler.getProfileApplicationsHandler);
    router.get("/bookmarks", handler.getProfileBookmarksHandler);
    return router;
};

export default routes;
