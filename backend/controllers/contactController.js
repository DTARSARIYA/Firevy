
import ContactEnquiry from "../models/ContactEnquiry.js";

// Submit contact enquiry
export const createContactEnquiry = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      source,
      message,
      newsletter,
    } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "Name, email and message are required.",
      });
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    if (name.trim().length < 2 || name.trim().length > 80) {
      return res.status(400).json({
        success: false,
        message: "Name must contain 2 to 80 characters.",
      });
    }

    if (message.trim().length < 10 || message.trim().length > 2000) {
      return res.status(400).json({
        success: false,
        message: "Message must contain 10 to 2000 characters.",
      });
    }

    const enquiry = await ContactEnquiry.create({
      name,
      email,
      phone,
      source,
      message,
      newsletter: Boolean(newsletter),
    });

    res.status(201).json({
      success: true,
      message: "Your enquiry has been submitted successfully.",
      enquiryId: enquiry._id,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Please check the submitted enquiry details.",
      });
    }

    res.status(500).json({
      success: false,
      message: "Failed to submit your enquiry.",
    });
  }
};

// Get all enquiries (admin only)
export const getContactEnquiries = async (req, res) => {
  try {
    const enquiries = await ContactEnquiry.find()
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: enquiries.length,
      enquiries,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch contact enquiries.",
    });
  }
};

// Update enquiry status (admin only)
export const updateContactEnquiryStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = ["new", "in-progress", "resolved"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid enquiry status.",
      });
    }

    const enquiry = await ContactEnquiry.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!enquiry) {
      return res.status(404).json({
        success: false,
        message: "Enquiry not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Enquiry status updated.",
      enquiry,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update enquiry status.",
    });
  }
};

// Delete enquiry (admin only)
export const deleteContactEnquiry = async (req, res) => {
  try {
    const enquiry = await ContactEnquiry.findByIdAndDelete(req.params.id);

    if (!enquiry) {
      return res.status(404).json({
        success: false,
        message: "Enquiry not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Enquiry deleted successfully.",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete enquiry.",
    });
  }
};
