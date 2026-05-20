import InvariantError from "../../exceptions/InvariantError.js";

class DocumentsHandler {
    constructor(service) {
        this._service = service;
        Object.getOwnPropertyNames(Object.getPrototypeOf(this))
            .filter((name) => name !== "constructor")
            .forEach((name) => (this[name] = this[name].bind(this)));
    }

    async postDocumentHandler(req, res, next) {
        try {
            if (!req.file) {
                throw new InvariantError("File dokumen wajib diunggah");
            }

            // req.user.id didapat dari middleware auth (verifyToken)
            const userId = req.user.id;
            const filename = req.file.filename;

            // Buat public URL statis
            const host = process.env.HOST || "localhost";
            const port = process.env.PORT || 3000;
            const url = `http://${host}:${port}/uploads/${filename}`;

            const documentId = await this._service.addDocument(userId, filename, url);

            return res
                .status(201)
                .json({ status: "success", data: { id: documentId } });
        } catch (error) {
            next(error);
        }
    }

    async getDocumentsHandler(req, res, next) {
        try {
            const documents = await this._service.getDocuments();
            return res.status(200).json({ status: "success", data: { documents } });
        } catch (error) {
            next(error);
        }
    }

    async getDocumentByIdHandler(req, res, next) {
        try {
            const document = await this._service.getDocumentById(req.params.id);
            return res.status(200).json({ status: "success", data: document });
        } catch (error) {
            next(error);
        }
    }

    async deleteDocumentHandler(req, res, next) {
        try {
            await this._service.deleteDocumentById(req.params.id);
            return res
                .status(200)
                .json({ status: "success", message: "Dokumen berhasil dihapus" });
        } catch (error) {
            next(error);
        }
    }
}

export default DocumentsHandler;
