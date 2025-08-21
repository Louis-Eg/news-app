const mongoose = require('mongoose')
const bcrypt = require('bcrypt')


const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true
    },
    lastName: {
        type: String,
        required: true
    },
    phoneNo: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    profileImage: {
        type: String,
        // required: true
    },
    otp: {
        type: String,
        // required: true
    },
    otpExpiry: {
        type: Date,
        // required: true
    },
    verified: {
        type: Boolean,
        required: false,
        default: false
    }

})

userSchema.pre('save', function (next) {
    const user = this;
    const saltRounds = 10;
    bcrypt.hash(user.password, saltRounds, function (err, hash) {
        if (err) {
            return next(err);
        }
        user.password = hash;
        next();
    });
    user.otp = Math.floor(100000 + Math.random() * 900000);
    user.otpExpiry = Date.now() + 3600000;
    next();
}
)


userSchema.methods.generateOTP = function () {
    user.otp = Math.floor(100000 + Math.random() * 900000);
    user.otpExpiry = Date.now() + 3600000;
}

userSchema.methods.verifyOTP = function () {
    return bcrypt.compare(otp, user.otp);
}

userSchema.methods.verifyEmail = function () {
    return bcrypt.compare(email, this.email);
}

userSchema.methods.generateToken = function () {
    return jwt.sign({ _id: this._id }, process.env.JWT_SECRET)
}



module.exports = mongoose.model('User', userSchema)