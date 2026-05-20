class AuthenticationsHandler {
    constructor(authenticationsService, usersService, tokenManager, validator) {
        this._authenticationsService = authenticationsService;
        this._usersService = usersService;
        this._tokenManager = tokenManager;
        this._validator = validator;

        this.postAuthHandler = this.postAuthHandler.bind(this);
        this.putAuthHandler = this.putAuthHandler.bind(this);
        this.deleteAuthHandler = this.deleteAuthHandler.bind(this);
    }

    async postAuthHandler(req, res, next) {
        try {
            this._validator.validatePostAuthPayload(req.body);
            const { email, password } = req.body;

            const id = await this._usersService.verifyUserCredential(email, password);

            const accessToken = this._tokenManager.generateAccessToken({ id });
            const refreshToken = this._tokenManager.generateRefreshToken({ id });

            await this._authenticationsService.addRefreshToken(refreshToken);

            return res.status(200).json({
                status: "success",
                data: { accessToken, refreshToken },
            });
        } catch (error) {
            next(error);
        }
    }

    async putAuthHandler(req, res, next) {
        try {
            this._validator.validatePutAuthPayload(req.body);
            const { refreshToken } = req.body;

            await this._authenticationsService.verifyRefreshToken(refreshToken);
            const { id } = this._tokenManager.verifyRefreshToken(refreshToken);

            const accessToken = this._tokenManager.generateAccessToken({ id });

            return res.status(200).json({
                status: "success",
                data: { accessToken },
            });
        } catch (error) {
            next(error);
        }
    }

    async deleteAuthHandler(req, res, next) {
        try {
            this._validator.validateDeleteAuthPayload(req.body);
            const { refreshToken } = req.body;

            await this._authenticationsService.verifyRefreshToken(refreshToken);
            await this._authenticationsService.deleteRefreshToken(refreshToken);

            return res.status(200).json({
                status: "success",
                message: "Refresh token berhasil dihapus",
            });
        } catch (error) {
            next(error);
        }
    }
}

export default AuthenticationsHandler;
