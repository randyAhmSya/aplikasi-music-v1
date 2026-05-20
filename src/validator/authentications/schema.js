import Joi from "joi";

const PostAuthSchema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
});

const PutAuthSchema = Joi.object({
    refreshToken: Joi.string().required(),
});

const DeleteAuthSchema = Joi.object({
    refreshToken: Joi.string().required(),
});

export { PostAuthSchema, PutAuthSchema, DeleteAuthSchema };
