import InvariantError from "../../exceptions/InvariantError.js";
import {
    ApplicationPayloadSchema,
    UpdateApplicationPayloadSchema,
} from "./schema.js";

const ApplicationsValidator = {
    validateApplicationPayload: (payload) => {
        const validationResult = ApplicationPayloadSchema.validate(payload);
        if (validationResult.error)
            throw new InvariantError(validationResult.error.message);
    },
    validateUpdateApplicationPayload: (payload) => {
        const validationResult = UpdateApplicationPayloadSchema.validate(payload);
        if (validationResult.error)
            throw new InvariantError(validationResult.error.message);
    },
};

export default ApplicationsValidator;
