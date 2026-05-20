import express from "express";
import verifyToken from "../../midleware/auth.js";
import upload from "../../midleware/upload.js";

const routes = (handler) => {
    const router = express.Router();

    // POST dengan middleware auth DAN multer (upload.single('document'))
    router.post(
        "/",
        verifyToken,
        upload.single("document"),
        handler.postDocumentHandler,
    );

    router.get("/", handler.getDocumentsHandler);
    router.get("/:id", handler.getDocumentByIdHandler);
    router.delete("/:id", verifyToken, handler.deleteDocumentHandler);

    return router;
};

export default routes;
