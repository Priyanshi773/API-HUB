const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../users/user.model");

const signupUser = async ({ name, email, password }) => {

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({ email: normalizedEmail });

    if (existingUser) {
        const error = new Error("Email already registered");
        error.statusCode = 409;
        throw error;
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const newUser = await User.create({
    name: name.trim(),
    email: normalizedEmail,
    password: hashedPassword
});

    const { password: _, ...safeUser } = newUser;

    

    return {
        safeUser,
         
     } ;

}

const loginUser = async ({ email , password }) => {
      
     const normalizedEmail = email.trim().toLowerCase();

     const user = await User.findOne({ email: normalizedEmail }).select("+password");

     if (!user) {
        const error = new Error("Invalid email ");
        error.statusCode = 401;
        throw error;
    }

      const isPasswordValid = await bcrypt.compare(
        password,
        user.password
    );

       if (!isPasswordValid) {
        const error = new Error("Invalid  password");
        error.statusCode = 401;
        throw error;
    }

      const { password: _, ...safeUser } = user;

        const token = jwt.sign(
       { id: user._id.toString() },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
    );

    return {
        safeUser,
        token 
    }
}
module.exports = {
    signupUser, loginUser
};