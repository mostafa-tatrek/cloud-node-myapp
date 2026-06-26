const express = require("express");
const router = express.Router();
const upload = require("../middlewares/upload");
const authController = require("../controllers/auth.controller");

router.get("/", authController.home);


router.get("/login-page", (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Login Form</title>
        </head>
        <body>
            <h2>Login Form</h2>

            <form 
                action="/login" 
                method="POST" 
                enctype="multipart/form-data"
            >
                <div>
                    <label>Name:</label>
                    <input type="text" name="name" required />
                </div>

                <br/>

                <div>
                    <label>Password:</label>
                    <input type="password" name="password" required />
                </div>

                <br/>

                <div>
                    <label>Image:</label>
                    <input type="file" name="image" required />
                </div>

                <br/>

                <button type="submit">Submit</button>
            </form>
        </body>
        </html>
    `);
});

router.post(
    "/login",
    upload.single("image"),
    authController.login
);

module.exports = router;