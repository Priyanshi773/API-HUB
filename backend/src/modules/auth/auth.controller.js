
const { signupUser , loginUser } = require("./auth.service");

const signup = async (req, res) => {
  try {
    const user = await signupUser(req.body);

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: user
    });

  } catch (error) {
    console.error("Signup error:", error);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.statusCode
        ? error.message
        : "Internal server error"
    });
  }
};

const login = async (req, res) => {
    try {
        const user = await loginUser(req.body);

        return res.status(200).json({
            success: true,
            message: "Login successful",
            data: user
        });

    } catch (error) {
        console.error("Login error:", error);

        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.statusCode
                ? error.message
                : "Internal server error"
        });
    }
};

const logout = async( req ,res ) => {
    return res.status(200).json({
        success: true,
        message: "Logout successful"
    });
}

module.exports = {
  signup ,
  login,
  logout
};
