import resumeTemplatesModel from "../models/resumeTemplates.model.js"
import imageService from "../services/image.service.js"

export const uploadTemplates = async (templateName, category, templateDescription, templateCode, dummyCode,templates) => {
  try {
    if (!templates || templates.length === 0) {
      throw new Error("Templates not found.");
    }

    const exists = await resumeTemplatesModel.findOne({ templateCode: templateCode });
    if (exists) {
      throw new Error("Template code already exists");
    }

    const parsedCode = JSON.parse(templateCode);

    if (Array.isArray(parsedCode)) {
      parsedCode.forEach(code => {
        if (typeof code !== "string" || code.trim() === "") {
          throw new Error("Invalid template code in array.");
        }
      });
    } else if (typeof parsedCode === "string" && parsedCode.trim() !== "") {
      parsedCode = [parsedCode];
    } else {
      throw new Error("Template code must be a non-empty string or an array.");
    }

    // Upload previews
    const uploadResults = await Promise.all(
      templates.map(template =>
        imageService.preViewTemplate(template.buffer, template.originalname)
      )
    );

    // Insert docs with required schema fields
    const docsToInsert = uploadResults.map((result, index) => ({
      preView: result.url,                          // ✅ schema field
      templateCode: parsedCode[index] || parsedCode[0],
      category,
      templateName,
      templateDescription,
      dummyCode
    }));

    const savedTemplates = await resumeTemplatesModel.insertMany(docsToInsert);

    return {
      message: `${savedTemplates.length} template(s) uploaded successfully.`,
      resumeTemplates: savedTemplates
    };
  } catch (error) {
    throw new Error(error.message);
  }
};


export const getCategories = async () => {
  try {
    const categories = await resumeTemplatesModel.aggregate([
      {
        $group: {
          _id: "$category",
          templateId: { $first: "$_id" } // category ka ek preview image
        }
      },
      {
        $project: {
          _id: 0,
          category: "$_id",
          templateId: 1
        }
      }
    ]);

    return {
      message: "Categories with preview fetched successfully",
      categories
    };
  } catch (error) {
    throw new Error(error.message);
  }
};


export const getTemplatesByCategory = async (categoryName) => {
  try {
    const templates = await resumeTemplatesModel.find({ category: categoryName });
    return {
      message: `Templates for category "${categoryName}" fetched successfully`,
      templates
    };
  } catch (error) {
    throw new Error(error.message);
  }
};

export const getTemplateById = async (templateId) => {
  try {
    const template = await resumeTemplatesModel.findById(templateId);
    if (!template) throw new Error("Template not found");
    return {
      message: "Template fetched successfully",
      template
    };
  } catch (error) {
    throw new Error(error.message);
  }
};

export const getTemplates = async () => {
  try {
    const templates = await resumeTemplatesModel.find();
    return {
      message: "All templates fetched successfully",
      templates
    };
  } catch (error) {
    throw new Error(error.message);
  }
};

export const getNewTemplates = async () => {
  try {
    const templates = await resumeTemplatesModel.find().sort({ createdAt: -1 }).limit(3);
    return {
      message: "New templates fetched successfully",
      templates
    };
  } catch (error) {
    throw new Error(error.message);
  }
};

export const deleteResumeTemplate = async (ids) => {
  try {
    if (!Array.isArray(ids) || ids.length === 0) {
      throw new Error("Please provide an array of IDs to delete.");
    }

    const deletedResumeTemplate = await resumeTemplatesModel.deleteMany({
      _id: { $in: ids }
    });

    return {
      message: `${deletedResumeTemplate.deletedCount} Templates Deleted Successfully`,
      deletedResumeTemplate
    };
  } catch (err) {
    throw new Error(err.message);
  }
};