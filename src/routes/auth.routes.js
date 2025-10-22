import { Router } from "express"
import { registerUser, login, logoutUser, verifyEmail, refreshAccessToken, forgotPasswordRequest, resetForgotPassword, getCurrentUser, changeCurrrentPassoword, resendEmailVerification  } from "../controllers/auth.controllers.js"
import { validate } from "../middlewares/validator.middleware.js"
import { userLoginValidator, userRegisterValidator, userChangeCurrentPasswordValidator, userForgotPasswordValidator, userResetForgotPasswordValidator } from "../validators/index.js"
import { verifyJWT } from "../middlewares/auth.middleware.js"

const router = Router()

//unsecure routes
router.route("/register").post(userRegisterValidator(), validate, registerUser)
router.route("/login").post(userLoginValidator(), validate, login)
router.route("/verify-email/:verificationToken").get(verifyEmail)
router.route("/refresh-token").get(refreshAccessToken)
router.route("/forgot-password").post(userForgotPasswordValidator(), validate , forgotPasswordRequest)
router.route("/reset-password/:refreshToken").post(userResetForgotPasswordValidator(), validate , resetForgotPassword)

//secure routes
router.route("/logout").post(verifyJWT, logoutUser)
router.route("/current-user").post(verifyJWT, getCurrentUser)
router.route("/change-password").post(verifyJWT, userChangeCurrentPasswordValidator(), validate, changeCurrrentPassoword)
router.route("/resend-email-verification").post(verifyJWT, resendEmailVerification)

export default router