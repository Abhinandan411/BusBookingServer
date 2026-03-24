import jwt from "jsonwebtoken";
import { OAuth2Client } from "google-auth-library";
import User from "../models/user.js";


const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);


const generateToken = (user) => {
    const accessToken = jwt.sign(
        { userId: user._id },
        process.env.ACCESS_TOKEN_SECRET,
        { expiresIn: process.env.ACCESS_TOKEN_EXPIRY }
    );

    const refreshToken = jwt.sign(
        { userId: user._id },
        process.env.REFRESH_TOKEN_SECRET,
        { expiresIn: process.env.REFRESH_TOKEN_EXPIRY }
    )
    return { accessToken, refreshToken };
}

export const loginOrSignup = async (req, res) => {
    const { id_token } = req.body;
    try {
        const ticket = await client.verifyIdToken({
            idToken: id_token,
            audience: process.env.GOOGLE_CLIENT_ID,
        });
        const payload = ticket.getPayload();
        const { email, sub: google_id, picture, name, email_verified } = payload;
        if (!email_verified) {
            return res.status(400).json({ error: "Email is not verified" });
        }
        let user = await User.findOne({ email });
        let isNewUser = false;

        if (!user) {
            isNewUser = true;
            user = new User({ email, google_id, name, user_photo: picture, createdAt: new Date(), updatedAt: new Date() });
            await user.save();
        }

        const { accessToken, refreshToken } = generateToken(user.toObject());
        res.status(200).json({ user, accessToken, refreshToken, isNewUser });

    } catch (error) {
        res.status(500).json({ error: 'Faliled to authenticate with Google' });
    }
}


export const refreshToken = async (req, res) => {
    const { refreshToken: reqRefreshToken } = req.body;
    if (!reqRefreshToken) {
        return res.status(401).json({ error: 'Refresh token is required' });
    }

    try {
        jwt.verify(reqRefreshToken, process.env.REFRESH_TOKEN_SECRET);
        const user = await User.findById(decoded.userId);
        if (!user) {
            return res.status(401).json({ error: 'User not found' });
        }

        const newAccessToken = jwt.sign(
            { userId: user._id },
            process.env.ACCESS_TOKEN_SECRET,
            { expiresIn: process.env.ACCESS_TOKEN_EXPIRY }
        );
        res.status(200).json({ accessToken: newAccessToken });
    }
    catch (err) {
        console.log(err);
        res.status(403).json({ error: 'Failed to refresh access token' });
    }
}
