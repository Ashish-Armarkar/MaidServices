const isValidEmail = (value) =>
  typeof value === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

// In-memory OTP store (for demo - use Redis/DB in production)
const otpStore = new Map();

const generateOTP = () =>
  Math.floor(100000 + Math.random() * 900000).toString();

const isValidOTP = (email, otp) => {
  const stored = otpStore.get(email);
  if (!stored) return false;
  if (Date.now() > stored.expires) {
    otpStore.delete(email);
    return false;
  }
  return stored.otp === otp;
};

export const sendOTP = (req, res) => {
  const { email } = req.body;

  if (!email || !isValidEmail(email)) {
    return res.status(400).json({ message: "Valid email is required." });
  }

  const otp = generateOTP();
  const expires = Date.now() + 10 * 60 * 1000; // 10 minutes

  otpStore.set(email, { otp, expires });

  // In production, send email here
  console.log(`📧 OTP for ${email}: ${otp}`);

  return res.status(200).json({
    message: "OTP sent successfully",
    email,
  });
};

export const verifyOTPAndSignup = (req, res) => {
  const { email, otp, name, password, confirmPassword, address, images } =
    req.body;

  if (
    !email ||
    !otp ||
    !name ||
    !password ||
    !confirmPassword ||
    !address ||
    !Array.isArray(images) ||
    images.length === 0 ||
    images.some((item) => typeof item !== "string")
  ) {
    return res.status(400).json({
      message:
        "All fields are required and images must be an array of strings.",
    });
  }

  if (!isValidEmail(email)) {
    return res.status(400).json({ message: "Invalid email address." });
  }

  if (!isValidOTP(email, otp)) {
    return res.status(400).json({ message: "Invalid or expired OTP." });
  }

  if (password !== confirmPassword) {
    return res.status(400).json({ message: "Passwords do not match." });
  }

  if (password.length < 6) {
    return res.status(400).json({
      message: "Password must be at least 6 characters long.",
    });
  }

  // Clear OTP after successful verification
  otpStore.delete(email);

  return res.status(201).json({
    message: "User registered successfully",
    user: { name, email, address, images },
  });
};

export const signup = (req, res) => {
  const { name, email, password, confirmPassword, address, images } = req.body;

  if (
    !name ||
    !email ||
    !password ||
    !confirmPassword ||
    !address ||
    !Array.isArray(images) ||
    images.length === 0 ||
    images.some((item) => typeof item !== "string")
  ) {
    return res.status(400).json({
      message:
        "Invalid signup payload. All fields are required and images must be an array of strings.",
    });
  }

  if (!isValidEmail(email)) {
    return res.status(400).json({ message: "Invalid email address." });
  }

  if (password !== confirmPassword) {
    return res.status(400).json({ message: "Passwords do not match." });
  }

  if (password.length < 6) {
    return res.status(400).json({
      message: "Password must be at least 6 characters long.",
    });
  }
};
export const login = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res
      .status(400)
      .json({ message: "Email and password are required." });
  }

  if (!isValidEmail(email)) {
    return res.status(400).json({ message: "Invalid email address." });
  }

  // In production, verify against database
  // For demo, accept any valid email/password
  if (password.length < 6) {
    return res.status(400).json({ message: "Invalid credentials." });
  }

  // Generate a simple token (use JWT in production)
  const token = `demo-token-${Date.now()}`;

  return res.status(200).json({
    message: "Login successful",
    user: { email },
    token,
  });
};
