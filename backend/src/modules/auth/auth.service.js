const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const {
    createUser,
    findUserByEmail ,
} = require("../users/user.model");

const signupUser = async ({ name, email, password }) => {

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = findUserByEmail(normalizedEmail);

    if (existingUser) {
        const error = new Error("Email already registered");
        error.statusCode = 409;
        throw error;
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const newUser = createUser({
        name: name.trim(),
        email: normalizedEmail,
        password: hashedPassword
    });

    const { password: _, ...safeUser } = newUser;

     const token = jwt.sign(
    { id: newUser.id },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
);

    return {
        safeUser,
        token 
     } ;

}

const loginUser = async ({ email , password }) => {
      
     const normalizedEmail = email.trim().toLowerCase();

      const user = await findUserByEmail(normalizedEmail);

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
        { id: user.id },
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