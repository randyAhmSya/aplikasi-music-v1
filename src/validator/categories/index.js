import InvariantError from "../../exceptions/InvariantError.js";
import CategoryPayloadSchema from "./schema.js";

const CategoriesValidator = {
    validateCategoryPayload: (payload) => {
        const validationResult = CategoryPayloadSchema.validate(payload);
        if (validationResult.error)
            throw new InvariantError(validationResult.error.message);
    },
};

export default CategoriesValidator;
