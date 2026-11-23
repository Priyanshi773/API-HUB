const { randomUUID } = require("crypto");

const users = [];

const createUser = ({name , email  , password}) => {
    const newuser = {
        id: randomUUID(),
        name,
        email,
        password,
        role: "user",
        isVerified: false,
        createdAt: new Date()
    };

    users.push(newuser)

    return newuser;
}

const findUserByEmail = (email) => {
    return users.find(
        (user) => user.email === email
    ) || null;
};

module.exports = {
    createUser,
    findUserByEmail
};