const User = require('../models/User')
const sendMail = require('../utils/mailer')

class UserController {
    static async Register(req, res) {
        const { firstName, lastName, phoneNo, email, password } = req.body
        if (!firstName || !lastName || !phoneNo || !email || !password)
            return res.status(400).json({ message: 'All fields are required' })

        try {
            const user = await User.findOne({ email, phoneNo })
            if (user) {
                return res.status(400).json({ message: 'User already exists' })
            }
            const newUser = new User({ firstName, lastName, phoneNo, email, password })
            await newUser.save()
            await sendMail(email, 'Welcome to BlogApp',
                `You have successfully registered on BlogApp.\n 
                Please verify your email to continue.\n
                OTP: ${newUser.otp} \n
                OTP expires in 30 minutes.`)

            return res.status(201).json({ message: 'User created successfully', newUser })
        } catch (error) {
            return res.status(500).json({ message: error.message })

        }
    }

    static async Login(req, res) {
        const { email, password } = req.body;
        if (!email || !password)
            return res.status(400).json({ message: 'Email and password are required' });

        try {
            const user = await User.findOne({ email });
            if (!user)
                return res.status(400).json({ message: 'Invalid Credentials' });

            const isMatch = await user.matchPassword(password);
            if (!isMatch)
                return res.status(400).json({ message: 'Invalid Credentials' });

            return res.status(200).json({ message: 'Login Successful', token: user.generateAuthToken() });
        } catch (error) {
            return res.status(500).json({ message: error.message });
        }
    }

    static async ForgotPassword(req, res) {
        const { email } = req.body;
        if (!email)
            return res.status(400).json({ message: 'Email is required' });

        try {
            const user = await User.findOne({ email });
            if (!user)
                return res.status(400).json({ message: 'User does not exist' });

            await sendMail(email, 'Reset Password Instructions',
                `You are receiving this email because you (or someone else) has requested the reset of a password. Please click on the following link, or paste this into your browser to continue: \n\n http://${req.headers.host}/reset-password/${user.resetPasswordToken} \n\n If you did not request this, please ignore this email and your password will remain unchanged.`);

            return res.status(200).json({ message: 'Check your email for the reset link' });
        } catch (error) {
            return res.status(500).json({ message: error.message });
        }
    }

    static async ResetPassword(req, res) {
        const { password, resetPasswordToken } = req.body;
        if (!password || !resetPasswordToken)
            return res.status(400).json({ message: 'Password and token are required' });

        try {
            const user = await User.findOne({ resetPasswordToken, resetPasswordExpires: { $gt: Date.now() } });
            if (!user)
                return res.status(400).json({ message: 'Token has expired or is invalid' });

            user.password = password;
            user.resetPasswordToken = undefined;
            user.resetPasswordExpires = undefined;
            await user.save();

            return res.status(200).json({ message: 'Password reset successful' });
        } catch (error) {
            return res.status(500).json({ message: error.message });
        }
    }

}

module.exports = UserController;
