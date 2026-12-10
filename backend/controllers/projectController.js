
import Project from "../models/Project.js";

// Get public projects
export const getProjects = async (req, res) => {
  try {
    const projects = await Project.find({ isActive: true })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: projects.length,
      projects,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch projects.",
    });
  }
};

// Get all projects for admin
export const getAdminProjects = async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: projects.length,
      projects,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch admin projects.",
    });
  }
};

// Get one project by slug
export const getProjectBySlug = async (req, res) => {
  try {
    const project = await Project.findOne({
      slug: req.params.slug,
      isActive: true,
    });

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found.",
      });
    }

    res.status(200).json({
      success: true,
      project,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch project.",
    });
  }
};

// Create project
export const createProject = async (req, res) => {
  try {
    const {
      slug,
      category,
      title,
      client,
      industry,
      year,
      color,
      initials,
      featured,
      metric,
      description,
      challenge,
      solution,
      outcomes,
      deliverables,
      tech,
      image,
      isActive,
    } = req.body;

    if (!slug || !category || !title || !description) {
      return res.status(400).json({
        success: false,
        message: "Slug, category, title and description are required.",
      });
    }

    const existingProject = await Project.findOne({
      slug: slug.trim().toLowerCase(),
    });

    if (existingProject) {
      return res.status(409).json({
        success: false,
        message: "A project with this slug already exists.",
      });
    }

    const project = await Project.create({
      slug,
      category,
      title,
      client,
      industry,
      year,
      color,
      initials,
      featured,
      metric,
      description,
      challenge,
      solution,
      outcomes,
      deliverables,
      tech,
      image,
      isActive,
    });

    res.status(201).json({
      success: true,
      message: "Project created successfully.",
      project,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create project.",
    });
  }
};

// Update project
export const updateProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found.",
      });
    }

    const allowedFields = [
      "slug",
      "category",
      "title",
      "client",
      "industry",
      "year",
      "color",
      "initials",
      "featured",
      "metric",
      "description",
      "challenge",
      "solution",
      "outcomes",
      "deliverables",
      "tech",
      "image",
      "isActive",
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        project[field] = req.body[field];
      }
    });

    await project.save();

    res.status(200).json({
      success: true,
      message: "Project updated successfully.",
      project,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "That project slug is already in use.",
      });
    }

    res.status(500).json({
      success: false,
      message: "Failed to update project.",
    });
  }
};

// Delete project
export const deleteProject = async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Project deleted successfully.",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete project.",
    });
  }
};
