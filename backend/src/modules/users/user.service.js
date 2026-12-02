
const User = require("./user.model");

// Get user by ID
const getUserById = async (userId) => {
    return await User.findById(userId);
};

// Get user profile
const getUserProfile = async (userId) => {
    const user = await getUserById(userId);

    if (!user) {
        throw new Error("User not found");
    }

    const userProfile = user.toObject();
    delete userProfile.password;

    return userProfile;
};

// Update user profile
const updateUserProfile = async (userId, updateData) => {
    const updatedUser = await User.findByIdAndUpdate(
        userId,
        { name: updateData.name },
        {
            new: true,
            runValidators: true
        }
    );

    if (!updatedUser) {
        throw new Error("User not found");
    }

    const userProfile = updatedUser.toObject();
    delete userProfile.password;

    return userProfile;
};

module.exports = {
    getUserProfile,
    updateUserProfile
};
