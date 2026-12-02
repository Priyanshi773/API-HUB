
const userService = require("./user.service");

// GET PROFILE
const getProfile = async (req, res) => {
    try {
        const user = await userService.getUserProfile(
            req.user.id
        );

        res.status(200).json({
            success: true,
            message: "Profile fetched successfully",
            user
        });

    } catch (error) {
        res.status(404).json({
            success: false,
            message: error.message
        });
    }
};

// UPDATE PROFILE
const updateProfile = async (req, res) => {
    try {
        const user = await userService.updateUserProfile(
            req.user.id,
            req.body
        );

        res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            user
        });

    } catch (error) {
        res.status(404).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getProfile,
    updateProfile
};
