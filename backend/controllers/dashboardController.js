
import Project from "../models/Project.js";
import ContactEnquiry from "../models/ContactEnquiry.js";
import ProjectEnquiry from "../models/ProjectEnquiry.js";

export const getDashboardStats = async (req, res) => {
  try {
    const [
      totalProjects,
      activeProjects,
      featuredProjects,
      totalContactEnquiries,
      totalProjectEnquiries,
      newContactEnquiries,
      newProjectEnquiries,
      recentContacts,
      recentProjects,
    ] = await Promise.all([
      Project.countDocuments(),
      Project.countDocuments({ isActive: true }),
      Project.countDocuments({ featured: true }),
      ContactEnquiry.countDocuments(),
      ProjectEnquiry.countDocuments(),
      ContactEnquiry.countDocuments({ status: "new" }),
      ProjectEnquiry.countDocuments({ status: "new" }),
      ContactEnquiry.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .select("name email message status createdAt"),
      ProjectEnquiry.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .select("name email company status createdAt"),
    ]);

    const recentEnquiries = [
      ...recentContacts.map((item) => ({
        ...item.toObject(),
        enquiryType: "contact",
      })),
      ...recentProjects.map((item) => ({
        ...item.toObject(),
        enquiryType: "project",
      })),
    ]
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() -
          new Date(a.createdAt).getTime()
      )
      .slice(0, 8);

    res.status(200).json({
      success: true,
      stats: {
        totalProjects,
        activeProjects,
        featuredProjects,
        totalContactEnquiries,
        totalProjectEnquiries,
        totalEnquiries: totalContactEnquiries + totalProjectEnquiries,
        newContactEnquiries,
        newProjectEnquiries,
        newEnquiries: newContactEnquiries + newProjectEnquiries,
      },
      recentEnquiries,
    });
  } catch (error) {
    console.error("Dashboard statistics error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to load dashboard statistics.",
    });
  }
};
