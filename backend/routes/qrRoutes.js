const router = require("express").Router();
const auth = require("../middlewares/auth.js");

const {generateQR, getUserQRs } = require("../controllers/qrController.js");

router.post("/generate",auth,generateQR);
router.get("/myqrs",auth,getUserQRs);

module.exports = router;