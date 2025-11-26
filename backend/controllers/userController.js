import User from "../models/User.js";
// fetch user
export const getUsers = async (req, res) => {
  try {
    const users = await User.find({});
    return res.status(200).json(users);
  } catch (err) {
    return res
      .status(500)
      .json({ message: "Server error", error: err.message });
  }
};
// create new user
export const createUser = async (req, res) => {
  try {
    const { name, email, dob } = req.body;
    console.log({ name, email, dob }, "=====line 23");

    if (!name || !email || !dob) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (!/^[A-Za-z ]{3,}$/.test(name)) {
      return res
        .status(400)
        .json({ message: "Name must be at least 3 letters" });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ message: "Invalid email format" });
    }

    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(409).json({ message: "Email already exists" });
    }

    const user = await User.create({ name, email, dob });
    return res.status(201).json(user);
  } catch (err) {
    return res
      .status(500)
      .json({ message: "Server error", error: err.message });
  }
};

// update user
export const updateUser = async (req, res) => {
  try {
    const { name, email, dob } = req.body;
    const { id } = req.params;

    if (name && !/^[A-Za-z ]{3,}$/.test(name)) {
      return res
        .status(400)
        .json({ message: "Name must be at least 3 letters" });
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ message: "Invalid email format" });
    }

    if (email) {
      const emailExists = await User.findOne({ email, _id: { $ne: id } });
      if (emailExists) {
        return res
          .status(409)
          .json({ message: "Email already used by another user" });
      }
    }

    const updatedUser = await User.findByIdAndUpdate(
      id,
      { name, email, dob },
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json(updatedUser);
  } catch (err) {
    return res
      .status(500)
      .json({ message: "Server error", error: err.message });
  }
};

//delete user
export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    console.log({ id }, "===========line 108");

    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({ message: "User deleted successfully" });
  } catch (err) {
    return res
      .status(500)
      .json({ message: "Server error", error: err.message });
  }
};
