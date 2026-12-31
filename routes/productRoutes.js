const express = require("express")
const router = express.Router()
const controller = require("../controllers/productcontroller.js")
const { authMiddleware } = require("../middlewares/authMiddleware.js")
const { roleMiddleware } = require("../middlewares/roleMiddleware.js")

router.get("/products", controller.getProducts)
router.get("/products/:id", controller.getProductById)
router.post("/products", authMiddleware, roleMiddleware("seller"), controller.createProduct)
router.put("/products/:id", authMiddleware, roleMiddleware("admin"), controller.updateProduct)
router.delete("/products/:id", authMiddleware, roleMiddleware("admin"), controller.deleteProduct)

module.exports = router