const resumeSchema = {
  personalDetails: {
    title: "Personal Details",
    sections: [
      {
        sectionTitle: "Identification Information",
        fields: [
          { label: "First Name", name: "firstName", type: "text" },
          { label: "Last Name", name: "lastName", type: "text" },
          { label: "Date of Birth", name: "dateOfBirth", type: "date" },
          { label: "Gender (optional)", name: "gender", type: "text", optional: true }
        ]
      },
      {
        sectionTitle: "Contact Information",
        fields: [
          { label: "Phone Number", name: "phone", type: "tel" },
          { label: "Email Address", name: "email", type: "email" },
          { label: "Website (optional)", name: "website", type: "url", optional: true }
        ]
      },
      {
        sectionTitle: "Professional Links",
        fields: [
          { label: "LinkedIn Profile", name: "linkedin", type: "url" },
          { label: "GitHub Profile", name: "github", type: "url" },
          { label: "Portfolio (optional)", name: "portfolio", type: "url", optional: true }
        ]
      },
      {
        sectionTitle: "Address (optional)",
        fields: [
          { label: "Street", name: "street", type: "text", optional: true },
          { label: "City", name: "city", type: "text", optional: true },
          { label: "State", name: "state", type: "text", optional: true },
          { label: "Country", name: "country", type: "text", optional: true },
          { label: "ZIP Code", name: "zip", type: "text", optional: true }
        ]
      }
    ]
  },

  careerObjective: {
    title: "Career Objective",
    sections: [
      {
        fields: [
          { label: "Objective Statement", name: "careerObjective", type: "textarea" }
        ]
      }
    ]
  },

  education: {
    title: "Education",
    repeatable: true,
    sections: [
      {
        fields: [
          { label: "Institution", name: "institution", type: "text" },
          { label: "Degree", name: "degree", type: "text" },
          { label: "Field of Study", name: "fieldOfStudy", type: "text" },
          { label: "Start Date", name: "startDate", type: "date" },
          { label: "End Date (optional)", name: "endDate", type: "date", optional: true },
          { label: "Grade (optional)", name: "grade", type: "text", optional: true },
          { label: "Description (optional)", name: "description", type: "textarea", optional: true }
        ]
      }
    ]
  },

  workExperience: {
    title: "Work Experience",
    repeatable: true,
    sections: [
      {
        fields: [
          { label: "Job Title", name: "jobTitle", type: "text" },
          { label: "Company", name: "company", type: "text" },
          { label: "Location (optional)", name: "location", type: "text", optional: true },
          { label: "Start Date", name: "startDate", type: "date" },
          { label: "End Date (optional)", name: "endDate", type: "date", optional: true },
          { label: "Responsibilities", name: "responsibilities", type: "list" },
          { label: "Achievements (optional)", name: "achievements", type: "list", optional: true }
        ]
      }
    ]
  },

  internships: {
    title: "Internships",
    repeatable: true,
    sections: [
      {
        fields: [
          { label: "Role", name: "role", type: "text" },
          { label: "Organization", name: "organization", type: "text" },
          { label: "Location (optional)", name: "location", type: "text", optional: true },
          { label: "Start Date", name: "startDate", type: "date" },
          { label: "End Date (optional)", name: "endDate", type: "date", optional: true },
          { label: "Description (optional)", name: "description", type: "textarea", optional: true }
        ]
      }
    ]
  },

  projects: {
    title: "Projects",
    repeatable: true,
    sections: [
      {
        fields: [
          { label: "Project Title", name: "title", type: "text" },
          { label: "Description", name: "description", type: "textarea" },
          { label: "Technologies Used", name: "technologies", type: "list" },
          { label: "Live Link (optional)", name: "link", type: "url", optional: true },
          { label: "GitHub (optional)", name: "github", type: "url", optional: true }
        ]
      }
    ]
  },

  certifications: {
    title: "Certifications",
    repeatable: true,
    sections: [
      {
        fields: [
          { label: "Certification Name", name: "name", type: "text" },
          { label: "Issuing Organization", name: "issuingOrganization", type: "text" },
          { label: "Issue Date", name: "issueDate", type: "date" },
          { label: "Expiration Date (optional)", name: "expirationDate", type: "date", optional: true },
          { label: "Credential ID (optional)", name: "credentialID", type: "text", optional: true },
          { label: "Credential URL (optional)", name: "credentialURL", type: "url", optional: true }
        ]
      }
    ]
  },

  skills: {
    title: "Skills",
    sections: [
      {
        fields: [
          { label: "Technical Skills", name: "technical", type: "list" },
          { label: "Tools (optional)", name: "tools", type: "list", optional: true },
          { label: "Soft Skills (optional)", name: "softSkills", type: "list", optional: true },
          { label: "Languages", name: "languages", type: "listObject", fields: [
            { label: "Language", name: "language", type: "text" },
            { label: "Proficiency", name: "proficiency", type: "select", options: ["Beginner", "Intermediate", "Fluent", "Native"] }
          ]}
        ]
      }
    ]
  },

  achievements: {
    title: "Achievements",
    sections: [
      {
        fields: [
          { label: "Achievements", name: "achievements", type: "list", optional: true }
        ]
      }
    ]
  },

  extracurricular: {
    title: "Extracurricular Activities",
    repeatable: true,
    sections: [
      {
        fields: [
          { label: "Activity", name: "activity", type: "text" },
          { label: "Role (optional)", name: "role", type: "text", optional: true },
          { label: "Description (optional)", name: "description", type: "textarea", optional: true }
        ]
      }
    ]
  },

  references: {
    title: "References",
    repeatable: true,
    sections: [
      {
        fields: [
          { label: "Name", name: "name", type: "text" },
          { label: "Designation (optional)", name: "designation", type: "text", optional: true },
          { label: "Company (optional)", name: "company", type: "text", optional: true },
          { label: "Email", name: "email", type: "email" },
          { label: "Phone (optional)", name: "phone", type: "tel", optional: true }
        ]
      }
    ]
  }
};

export default resumeSchema;
