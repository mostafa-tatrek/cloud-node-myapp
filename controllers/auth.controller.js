const User = require("../models/User.model");
const s3 = require("../config/s3");
const { PutObjectCommand } = require("@aws-sdk/client-s3");
const { v4: uuidv4 } = require("uuid");

exports.home = (req, res) => {
    res.send("Hello NTI -Mansoura");
};

exports.login = async (req, res) => {
    try {
        const { name, password } = req.body;

        if (!req.file) {
            return res.status(400).json({
                message: "Image required"
            });
        }

        const fileName = `${uuidv4()}-${req.file.originalname}`;

        const command = new PutObjectCommand({
            Bucket: process.env.AWS_BUCKET_NAME,
            Key: fileName,
            Body: req.file.buffer,
            ContentType: req.file.mimetype
        });

        await s3.send(command);

        const imageUrl =
            `https://${process.env.AWS_BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com/${fileName}`;

        const user = await User.create({
            name,
            password,
            imageUrl
        });

        res.status(201).json(user);
    } catch (error) {
        console.log(error);
        res.status(500).json({
            error: error.message
        });
    }
};