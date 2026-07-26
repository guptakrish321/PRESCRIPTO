import contactModel from "../models/contactModel.js";

// Save new contact message from Contact.jsx
export const saveContactMessage = async (req, res) => {
  try {
    const { fullName, email, phone, subject, message } = req.body;

    if (!fullName || !email || !message) {
      return res.json({ success: false, message: "Missing required fields." });
    }

    const newMessage = new contactModel({ fullName, email, phone, subject, message });
    await newMessage.save();

    res.json({ success: true, message: "Message sent successfully!" });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Failed to save message." });
  }
};

// Fetch all messages for Admin Panel
export const getAllMessages = async (req, res) => {
  try {
    const messages = await contactModel.find({}).sort({ date: -1 });
    res.json({ success: true, messages });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Error fetching messages." });
  }
};

// Delete a message by ID
export const deleteMessage = async (req, res) => {
  try {
    const { id } = req.params;
    await contactModel.findByIdAndDelete(id);
    res.json({ success: true, message: "Message deleted successfully." });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Failed to delete message." });
  }
};

// Mark a message as read
export const markAsRead = async (req, res) => {
  try {
    const { id } = req.params;
    const msg = await contactModel.findByIdAndUpdate(
      id,
      { read: true, readAt: Date.now() },
      { new: true }
    );
    if (!msg) {
      return res.json({ success: false, message: "Message not found." });
    }
    res.json({ success: true, message: "Message marked read.", messageData: msg });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Failed to mark message as read." });
  }
};