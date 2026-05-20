class ApplicationsHandler {
    constructor(service, validator) {
        this._service = service;
        this._validator = validator;
        // Bind all methods
        Object.getOwnPropertyNames(Object.getPrototypeOf(this))
            .filter((name) => name !== "constructor")
            .forEach((name) => (this[name] = this[name].bind(this)));
    }

    async postApplicationHandler(req, res, next) {
        try {
            this._validator.validateApplicationPayload(req.body);

            const { job_id, status } = req.body;

            const user_id = req.user.id;

            const applicationId = await this._service.addApplication({
                user_id,
                job_id,
                status,
            });

            return res
                .status(201)
                .json({ status: "success", data: { id: applicationId } });
        } catch (error) {
            next(error); // Jika Joi gagal, ini akan melempar 400 Bad Request (Postman akan hijau!)
        }
    }

    async getApplicationsHandler(req, res, next) {
        try {
            const applications = await this._service.getApplications();
            return res
                .status(200)
                .json({ status: "success", data: { applications } });
        } catch (error) {
            next(error);
        }
    }

    async getApplicationByIdHandler(req, res, next) {
        try {
            const application = await this._service.getApplicationById(req.params.id);
            return res.status(200).json({ status: "success", data: application });
        } catch (error) {
            next(error);
        }
    }

    async getApplicationsByUserHandler(req, res, next) {
        try {
            const applications = await this._service.getApplicationsByUserId(
                req.params.userId,
            );
            return res
                .status(200)
                .json({ status: "success", data: { applications } });
        } catch (error) {
            next(error);
        }
    }

    async getApplicationsByJobHandler(req, res, next) {
        try {
            const applications = await this._service.getApplicationsByJobId(
                req.params.jobId,
            );
            return res
                .status(200)
                .json({ status: "success", data: { applications } });
        } catch (error) {
            next(error);
        }
    }

    async putApplicationHandler(req, res, next) {
        try {
            this._validator.validateUpdateApplicationPayload(req.body);
            await this._service.updateApplicationStatus(
                req.params.id,
                req.body.status,
            );
            return res
                .status(200)
                .json({ status: "success", message: "Status berhasil diperbarui" });
        } catch (error) {
            next(error);
        }
    }

    async deleteApplicationHandler(req, res, next) {
        try {
            await this._service.deleteApplicationById(req.params.id);
            return res
                .status(200)
                .json({ status: "success", message: "Application berhasil dihapus" });
        } catch (error) {
            next(error);
        }
    }
}
export default ApplicationsHandler;
