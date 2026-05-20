import Joi from "joi";

const JobPayloadSchema = Joi.object({
    company_id: Joi.string().required(),
    category_id: Joi.string().required(),
    title: Joi.string().required(),
    description: Joi.string().required(),
    job_type: Joi.string().required(),
    experience_level: Joi.string().optional(),
    location_type: Joi.string().optional(),
    location_city: Joi.string().allow("", null).optional(),
    salary_min: Joi.number().allow(null).optional(),
    salary_max: Joi.number().allow(null).optional(),
    is_salary_visible: Joi.boolean().optional().default(false),
    status: Joi.string().optional().default("open"),
});
const UpdateJobPayloadSchema = Joi.object({
    company_id: Joi.string().optional(),
    category_id: Joi.string().optional(),
    title: Joi.string().optional(),
    description: Joi.string().optional(),
    job_type: Joi.string().optional(),
    experience_level: Joi.string().optional(),
    location_type: Joi.string().optional(),
    location_city: Joi.string().allow("", null).optional(),
    salary_min: Joi.number().allow(null).optional(),
    salary_max: Joi.number().allow(null).optional(),
    is_salary_visible: Joi.boolean().optional(),
    status: Joi.string().optional(),
});

export { JobPayloadSchema, UpdateJobPayloadSchema };
