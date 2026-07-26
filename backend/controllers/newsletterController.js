import newsletterModel from "../models/newsletterModel.js";

// API to subscribe to the newsletter
const subscribeNewsletter = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.json({
        success: false,
        message: "Email is required",
      });
    }

    const existing = await newsletterModel.findOne({ email });

    if (existing) {
      return res.json({
        success: false,
        message: "This email is already subscribed!",
      });
    }

    await newsletterModel.create({
      email,
      date: Date.now(),
    });

    return res.json({
      success: true,
      message: "Successfully subscribed to the newsletter!",
    });
  } catch (error) {
    console.log(error);

    return res.json({
      success: false,
      message: error.message,
    });
  }
};

// API to get all subscribers for Admin Panel
const getAllSubscribers = async (req, res) => {
  try {
    const subscribers = await newsletterModel
      .find({})
      .sort({ date: -1 });

    return res.json({
      success: true,
      subscribers,
    });
  } catch (error) {
    console.log(error);

    return res.json({
      success: false,
      message: error.message,
    });
  }
};

// API to get REAL subscriber count
const getSubscriberCount = async (req, res) => {
  try {
    const count = await newsletterModel.countDocuments({});

    return res.json({
      success: true,
      count,
    });
  } catch (error) {
    console.log(error);

    return res.json({
      success: false,
      message: error.message,
    });
  }
};

export {
  subscribeNewsletter,
  getAllSubscribers,
  getSubscriberCount,
};