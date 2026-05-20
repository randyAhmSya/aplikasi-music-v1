class JobsHandler {
    constructor(service, validator) {
        this._service = service;
        this._validator = validator;

        this.postJobHandler = this.postJobHandler.bind(this);
        this.getJobsHandler = this.getJobsHandler.bind(this);
        this.getJobByIdHandler = this.getJobByIdHandler.bind(this);
        this.getJobsByCompanyHandler = this.getJobsByCompanyHandler.bind(this);
        this.getJobsByCategoryHandler = this.getJobsByCategoryHandler.bind(this);
        this.putJobByIdHandler = this.putJobByIdHandler.bind(this);
        this.deleteJobByIdHandler = this.deleteJobByIdHandler.bind(this);
    }

    async postJobHandler(req, res, next) {
        try {
            this._validator.validateJobPayload(req.body);
            const jobId = await this._service.addJob(req.body);
            return res.status(201).json({ status: "success", data: { id: jobId } });
        } catch (error) {
            next(error);
        }
    }

    async getJobsHandler(req, res, next) {
        try {
            // Menangkap query params untuk search filter
            const { title, "company-name": companyName } = req.query;
            const jobs = await this._service.getJobs({ title, companyName });
            return res.status(200).json({ status: "success", data: { jobs } });
        } catch (error) {
            next(error);
        }
    }

    async getJobByIdHandler(req, res, next) {
        try {
            const job = await this._service.getJobById(req.params.id);
            return res.status(200).json({ status: "success", data: job });
        } catch (error) {
            next(error);
        }
    }

    async getJobsByCompanyHandler(req, res, next) {
        try {
            const jobs = await this._service.getJobsByCompanyId(req.params.companyId);
            return res.status(200).json({ status: "success", data: { jobs } });
        } catch (error) {
            next(error);
        }
    }

    async getJobsByCategoryHandler(req, res, next) {
        try {
            const jobs = await this._service.getJobsByCategoryId(
                req.params.categoryId,
            );
            return res.status(200).json({ status: "success", data: { jobs } });
        } catch (error) {
            next(error);
        }
    }

    async putJobByIdHandler(req, res, next) {
        try {
            this._validator.validateUpdateJobPayload(req.body);
            // this._validator.validateJobPayload(req.body);
            await this._service.editJobById(req.params.id, req.body);
            return res
                .status(200)
                .json({ status: "success", message: "Job berhasil diperbarui" });
        } catch (error) {
            next(error);
        }
    }

    async deleteJobByIdHandler(req, res, next) {
        try {
            await this._service.deleteJobById(req.params.id);
            return res
                .status(200)
                .json({ status: "success", message: "Job berhasil dihapus" });
        } catch (error) {
            next(error);
        }
    }
}

export default JobsHandler;
