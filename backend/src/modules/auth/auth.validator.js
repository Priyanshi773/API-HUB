const validateSignup = (req, res, next) => {
     // 1. Required fields
    const { name, email, password } = req.body;

    if (!name?.trim() || !email?.trim() || !password) {
        return res.status(400).json({
            success: false,
            message: "all fields are required"
        });
    }

    // 2. Data type validation
    if (
        typeof name !== "string" ||
        typeof email !== "string" ||
        typeof password !== "string"
    ){
        return res.status(400).json({
            success: false,
            message: "all fields are required"
        });
    }
 
      // 3. Email format validation
    const emailRegex = /^[a-zA-Z0-9]+@gmail\.com$/;

    if (!emailRegex.test(email.trim())) {
        return res.status(400).json({
            success: false,
            message: "Invalid email address"
        });
    }

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

if (!passwordRegex.test(password)) {
    return res.status(400).json({
        success: false,
        message: "Password must contain at least one lowercase, one uppercase, one number and minimum 8 characters"
    });
}

        // 4. Password length validation
    if (password.length < 8) {
        return res.status(400).json({
            success: false,
            message: "Password must be at least 8 characters"
        });
    }

    next();
}

const validateLogin =  (req , res , next ) => {

    const {name,  email  , password} = req.body;

    if( !email?.trim() || !password){
     return res.status(400).json({
        success: false , 
        message: "All fields are required"
     });
    }

    if(
        typeof email !== "string" ||
        typeof password !== "string"
    ){
          return res.status(400).json({
        success: false , 
        message: "All fields are required "
     });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
        return res.status(400).json({
            success: false,
            message: "Invalid email address"
        });
    }

    next();
}

module.exports = {validateSignup , validateLogin};