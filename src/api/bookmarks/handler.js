class BookmarksHandler {
    constructor(service) {
        this._service = service;
        Object.getOwnPropertyNames(Object.getPrototypeOf(this))
            .filter((name) => name !== "constructor")
            .forEach((name) => (this[name] = this[name].bind(this)));
    }

    async postBookmarkHandler(req, res, next) {
        try {
            // Mengambil userId dari JWT token dan jobId dari URL parameter
            const bookmarkId = await this._service.addBookmark(
                req.user.id,
                req.params.jobId,
            );
            return res
                .status(201)
                .json({ status: "success", data: { id: bookmarkId } });
        } catch (error) {
            next(error);
        }
    }

    async getBookmarksHandler(req, res, next) {
        try {
            const bookmarks = await this._service.getBookmarksByUserId(req.user.id);
            return res.status(200).json({ status: "success", data: { bookmarks } });
        } catch (error) {
            next(error);
        }
    }

    async getBookmarkByIdHandler(req, res, next) {
        try {
            const bookmark = await this._service.getBookmarkById(req.params.id);
            return res.status(200).json({ status: "success", data: bookmark });
        } catch (error) {
            next(error);
        }
    }

    async deleteBookmarkHandler(req, res, next) {
        try {
            await this._service.deleteBookmarkByUserIdAndJobId(
                req.user.id,
                req.params.jobId,
            );
            return res
                .status(200)
                .json({ status: "success", message: "Bookmark berhasil dihapus" });
        } catch (error) {
            next(error);
        }
    }
}

export default BookmarksHandler;
