import { body } from "express-validator";

const ALLOWED_UPDATE_FIELDS = ['email', 'firstName', 'lastName'];

export const registerValidation = [
    body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Invalid email format")
    .normalizeEmail(),

    body("password")
    .isString()
    .withMessage("Password must be a string")
    .notEmpty()
    .withMessage("Password must contain at least 8 characters"),

    body("firstName")
    .isString()
    .trim()
    .notEmpty()
    .withMessage("First Name is required"),

    body("lastName")
    .isString()
    .trim()
    .notEmpty()
    .withMessage("Last Name is required"),
]; 

export const loginValidation = [
    body("email")
    .trim()
    .notEmpty().withMessage("Email is required")
    .isEmail().withMessage("Invalid email format")
    .normalizeEmail(),

    body("password")
    .notEmpty().withMessage("Password is required"),
];

export const updateProfileValidation = [
    body().custom((value) => {
        
        if (
            !value ||
            typeof value !== "object" ||
            Array.isArray(value) ||
            (!value.email && !value.firstName && !value.lastName)
        ) {
            throw new Error("At least one field must be provided");
        }

        const receivedFields = Object.keys(value);

        if (!receivedFields.some(field => ALLOWED_UPDATE_FIELDS.includes(field))) {
            throw new Error("At least one valid field must be provided");
        }

        const invalidFields = receivedFields.filter(
            (field) => !ALLOWED_UPDATE_FIELDS.includes(field)
        );

        if(invalidFields.length > 0) {
            throw new Error(`Invalid fields provided: ${invalidFields.join(', ')}`);
        }

        return true;
    }),

    body("email")
    .optional()
    .trim()
    .notEmpty().withMessage("Email cannot be empty")
    .isEmail().withMessage("Invalid email format")
    .normalizeEmail(),

    body("firstName")
    .optional()
    .trim()
    .notEmpty().withMessage("First name cannot be empty"),

    body("lastName")
    .optional()
    .trim()
    .notEmpty().withMessage("Last name cannot be empty"),
];