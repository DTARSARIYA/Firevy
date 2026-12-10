
import ProjectEnquiry from "../models/ProjectEnquiry.js";

// Submit project enquiry
export const createProjectEnquiry = async (req, res) => {
  try {
    const {
      name,
      email,
      company,
      launchDate,
      budgetMin,
      budgetMax,
      selectedServices,
      summary,
      newsletter,
    } = req.body;

    if (!name || !email || !company || !launchDate) {
      return res.status(400).json({
        success: false,
        message: "Name, email, company and launch date are required.",
      });
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    const minBudget = Number(budgetMin);
    const maxBudget = Number(budgetMax);

    if (
      !Number.isFinite(minBudget) ||
      !Number.isFinite(maxBudget) ||
      minBudget <= 0 ||
      maxBudget < minBudget
    ) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid project budget range.",
      });
    }

    let services = selectedServices;

    if (typeof services === "string") {
      try {
        services = JSON.parse(services);
      } catch {
        services = [services];
      }
    }

    if (!Array.isArray(services) || services.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please select at least one service.",
      });
    }

    if (!summary?.trim() && !req.file) {
      return res.status(400).json({
        success: false,
        message: "Please provide a project summary or upload a project brief.",
      });
    }

    if (summary && summary.trim().length < 10) {
      return res.status(400).json({
        success: false,
        message: "Project summary must contain at least 10 characters.",
      });
    }

    const parsedLaunchDate = new Date(launchDate);

    if (Number.isNaN(parsedLaunchDate.getTime())) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid launch date.",
      });
    }

    const enquiry = await ProjectEnquiry.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      company: company.trim(),
      launchDate: parsedLaunchDate,
      budgetMin: minBudget,
      budgetMax: maxBudget,
      selectedServices: services,
      summary: summary || "",
      briefFile: req.file ? req.file.filename : "",
      newsletter: newsletter === true || newsletter === "true",
    });

    res.status(201).json({
      success: true,
      message: "Your project enquiry has been submitted successfully.",
      enquiryId: enquiry._id,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Please check your project enquiry details.",
      });
    }

    res.status(500).json({
      success: false,
      message: "Failed to submit project enquiry.",
    });
  }
};

// Get all project enquiries (admin only)
export const getProjectEnquiries = async (req, res) => {
  try {
    const enquiries = await ProjectEnquiry.find()
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: enquiries.length,
      enquiries,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch project enquiries.",
    });
  }
};

// Update project enquiry status (admin only)
export const updateProjectEnquiryStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const allowedStatuses = ["new", "in-progress", "resolved"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid enquiry status.",
      });
    }

    const enquiry = await ProjectEnquiry.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!enquiry) {
      return res.status(404).json({
        success: false,
        message: "Project enquiry not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Project enquiry status updated.",
      enquiry,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update project enquiry status.",
    });
  }
};

// Delete project enquiry (admin only)
export const deleteProjectEnquiry = async (req, res) => {
  try {
    const enquiry = await ProjectEnquiry.findByIdAndDelete(req.params.id);

    if (!enquiry) {
      return res.status(404).json({
        success: false,
        message: "Project enquiry not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Project enquiry deleted successfully.",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete project enquiry.",
    });
  }
};
