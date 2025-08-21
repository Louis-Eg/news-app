const nodemailer = require('nodemailer')
require('dotenv').config()

const transport = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL,
        pass: process.env.PASSWORD
    }
})

const sendMail = async (email, subject, text) => {
    try {
        await transport.sendMail({
            from: process.env.EMAIL,
            to: email,
            subject,
            text
        })
    } catch (error) {
        console.log(error)
    }
}

module.exports = sendMail;