const epress = require("express");
const router = epress.Router();
const { registerUser,loginUser,getAllUsers,getUserById,deleteUserById,updateUser } = require("../controller/userController");

//register a new route
router.post("/register", registerUser)
router.post("/login", loginUser)
router.get("/",getAllUsers)
router.get("/:id", getUserById)
router.delete("/:id", deleteUserById)
router.put("/user/:id", updateUser)

module.exports = router;