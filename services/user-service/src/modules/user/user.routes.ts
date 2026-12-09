import { Router } from "express";
import { userController } from "./user.controller";
import { loginValidation, registerValidation, updateProfileValidation } from "./user.validation";
import { validateRequest } from "../../middlewares/validate-request";
import { authenticate } from "../../middlewares/auth.middleware";

const router = Router();

// Regsiter a new user
router.post(
    "/register", 
    registerValidation,
    validateRequest,
    userController.register
);

router.post(
    "/login",
    loginValidation,
    validateRequest,
    userController.login
);

// router.get("/protected", authenticate, (req, res) => { "/me" route already tests the same middleware as "/protected" 
//     return res.status(200).json({                        while also retrieving the actual user's profile
//         message: "Access granted",
//         userId: req.userId
//     });
// });

router.get(
    "/me", 
    authenticate, 
    userController.me
);

router.put(
    "/me",
    authenticate,
    updateProfileValidation,
    validateRequest,
    userController.updateProfile
);

router.delete(
    "/me",
    authenticate,
    userController.deleteAccount
);


export default router;