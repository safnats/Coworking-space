const jwt = require("jsonwebtoken");
const { OAuth2Client } = require("google-auth-library");
const users = require('../models/userModel');

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const findUserByEmail = (email) =>
  users.findOne({ email: { $regex: new RegExp(`^${escapeRegex(email)}$`, "i") } });

const sanitizeUser = (userDoc) => {
  const userObj = userDoc.toObject ? userDoc.toObject() : { ...userDoc };
  delete userObj.password;
  return userObj;
};

exports.registerController = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json("Please fill all required fields");
  }

  const normalizedEmail = email.trim().toLowerCase();

  try {
    const ExistingUser = await findUserByEmail(normalizedEmail);
    if (ExistingUser) {
      return res.status(409).json("user already Exist");
    }

    const newUser = new users({
      username: name.trim(),
      email: normalizedEmail,
      password,
      authProvider: "local"
    });
    await newUser.save();
    return res.status(200).json(sanitizeUser(newUser));
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json("user already Exist");
    }
    return res.status(400).json(err.message || "Registration failed");
  }
};

exports.loginController = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json("Email and password are required");
  }

  const normalizedEmail = email.trim().toLowerCase();

  try {
    const ExistingUser = await findUserByEmail(normalizedEmail);
    if (!ExistingUser) {
      return res.status(401).json("account not exist");
    }

    if (!ExistingUser.password) {
      return res.status(401).json("This account uses Google Sign-In. Please continue with Google.");
    }

    if (ExistingUser.password == password) {
      const token = jwt.sign(
        { userId: ExistingUser._id, userEmail: ExistingUser.email, role: ExistingUser.role },
        process.env.jwt_password
      );
      return res.status(200).json({ user: sanitizeUser(ExistingUser), token });
    }

    return res.status(401).json("invalid email/password");
  } catch (err) {
    return res.status(500).json(err.message || "Login failed");
  }
};

exports.googleAuthController = async (req, res) => {
  const idToken = req.body?.credential || req.body?.idToken;

  if (!idToken || typeof idToken !== "string") {
    return res.status(400).json("Google ID token is required");
  }

  const googleClientId = process.env.GOOGLE_CLIENT_ID;
  if (!googleClientId) {
    return res.status(500).json("Google authentication is not configured on the server");
  }

  try {
    const client = new OAuth2Client(googleClientId);
    const ticket = await client.verifyIdToken({
      idToken,
      audience: googleClientId
    });
    const payload = ticket.getPayload();

    if (!payload || !payload.email || !payload.email_verified) {
      return res.status(401).json("Google account email is not verified");
    }

    const normalizedEmail = payload.email.trim().toLowerCase();
    const googleName = (payload.name || normalizedEmail.split("@")[0]).trim();
    const googlePicture = payload.picture || "";
    const googleId = payload.sub;

    let user = await findUserByEmail(normalizedEmail);

    if (user) {
      let modified = false;
      if (!user.googleId) {
        user.googleId = googleId;
        modified = true;
      }
      const targetProvider = user.password ? "both" : "google";
      if (user.authProvider !== targetProvider) {
        user.authProvider = targetProvider;
        modified = true;
      }
      if (!user.profile && googlePicture) {
        user.profile = googlePicture;
        modified = true;
      }
      if (modified) {
        await user.save();
      }
    } else {
      try {
        user = new users({
          username: googleName,
          email: normalizedEmail,
          googleId,
          authProvider: "google",
          profile: googlePicture,
          role: "user"
        });
        await user.save();
      } catch (saveErr) {
        if (saveErr.code === 11000) {
          user = await findUserByEmail(normalizedEmail);
        } else {
          throw saveErr;
        }
      }
    }

    const token = jwt.sign(
      { userId: user._id, userEmail: user.email, role: user.role },
      process.env.jwt_password
    );

    return res.status(200).json({ user: sanitizeUser(user), token });
  } catch (error) {
    console.error("Google authentication failed:", error.message);
    return res.status(401).json("Invalid or expired Google token");
  }
};

exports.getAllUserscontroller = async (req, res) => {
  try {
const usersdetails = await users.find({ role: "user" })


    res.status(200).json(usersdetails)
  } catch (err) {
    res.status(500).json(err)
  }
}














exports.updateAdminController = async (req, res) => {
  try {
    console.log("inside updateAdminController")

    const { username, password,role } = req.body
    const adminId = req.userId

    let updateData = { username }

    if (password) {
      updateData.password = password
    }
if (role) {
      updateData.role = role   // ✅ VERY IMPORTANT
    }
    if (req.file) {
      updateData.profile = req.file.filename
    }

    const updatedUser = await users.findByIdAndUpdate(
      adminId,
      updateData,
      { new: true }
    )

    res.status(200).json(updatedUser)

  } catch (error) {
    console.error(error)
    res.status(500).json(error)
  }
}

exports.updateuserController=async(req,res)=>{
    console.log("inside updateuserContoller");
        const { username, password,role } = req.body


     const userId = req.userId

    let updateData = { username }

    if (password) {
      updateData.password = password
    }
if (role) {
      updateData.role = role   // ✅ VERY IMPORTANT
    }
    if (req.file) {
      updateData.profile = req.file.filename
    }

    try {
 const updateduser=await users.findOneAndUpdate( { userId},updateData,{new:true})

    if (!updateduser) {
      return res.status(404).json("User not found")
    }

   

         res.status(200).json(updateduser)
        
    } catch (error) {
        res.status(500).json(error)
    }
}


