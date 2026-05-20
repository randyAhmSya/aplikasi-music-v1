import Joi from "joi";

const ApplicationPayloadSchema = Joi.object({
    job_id: Joi.string().required(),
    status: Joi.string().optional(),
}).unknown(true);

const UpdateApplicationPayloadSchema = Joi.object({
    status: Joi.string().required(),
});

export { ApplicationPayloadSchema, UpdateApplicationPayloadSchema };
