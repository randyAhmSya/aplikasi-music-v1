class ProfileHandler {
    constructor(usersService, applicationsService, bookmarksService) {
        this._usersService = usersService;
        this._applicationsService = applicationsService;
        this._bookmarksService = bookmarksService;

        Object.getOwnPropertyNames(Object.getPrototypeOf(this))
            .filter((name) => name !== "constructor")
            .forEach((name) => (this[name] = this[name].bind(this)));
    }

    async getProfileHandler(req, res, next) {
        try {
            const profile = await this._usersService.getUserById(req.user.id);
            return res.status(200).json({ status: "success", data: profile });
        } catch (error) {
            next(error);
        }
    }

    async getProfileApplicationsHandler(req, res, next) {
        try {
            const applications =
                await this._applicationsService.getApplicationsByUserId(req.user.id);
            return res
                .status(200)
                .json({ status: "success", data: { applications } });
        } catch (error) {
            next(error);
        }
    }

    async getProfileBookmarksHandler(req, res, next) {
        try {
            const bookmarks = await this._bookmarksService.getBookmarksByUserId(
                req.user.id,
            );
            return res.status(200).json({ status: "success", data: { bookmarks } });
        } catch (error) {
            next(error);
        }
    }
}

export default ProfileHandler;
