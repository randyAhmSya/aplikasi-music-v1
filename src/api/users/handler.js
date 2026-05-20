class UsersHandler {
    constructor(service, validator) {
        this._service = service;
        this._validator = validator;

        this.postUserHandler = this.postUserHandler.bind(this);
        this.getUserByIdHandler = this.getUserByIdHandler.bind(this);
    }

    async postUserHandler(req, res, next) {
        try {
            this._validator.validateUserPayload(req.body);
            const { name, email, password, role } = req.body;

            const userId = await this._service.addUser({
                name,
                email,
                password,
                role,
            });

            return res.status(201).json({
                status: "success",
                data: {
                    id: userId,
                },
            });
        } catch (error) {
            next(error); // Lempar ke Global Error Middleware di server.js
        }
    }

    async getUserByIdHandler(req, res, next) {
        try {
            const { id } = req.params;
            const user = await this._service.getUserById(id);

            return res.status(200).json({
                status: "success",
                data: user, // Mengembalikan object user (termasuk name untuk pass Postman test)
            });
        } catch (error) {
            next(error);
        }
    }
}
export default UsersHandler;
