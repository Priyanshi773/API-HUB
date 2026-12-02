const cookieParser = require('cookie-parser');
const { signupUser, loginUser } = require("./auth.service");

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
    const { safeUser, token } = await loginUser(req.body);

    res.cookie('token', token, {
      httpOnly: true,
      secure: true,
      sameSite: 'strict',
      maxAge: 15 * 60 * 1000
    });

    return res.status(200).json({
      success: true,
      message: "Login successful",
      data: safeUser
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

const logout = async (req, res) => {

     res.clearCookie("token", {
        httpOnly: true,
        secure: true, // localhost HTTP par false rakho
        sameSite: "strict"
    });
    
  return res.status(200).json({
    success: true,
    message: "Logout successful"
  });
}

module.exports = {
  signup,
  login,
  logout
};
