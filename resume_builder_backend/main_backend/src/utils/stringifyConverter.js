function parseResume(text) {
  const resume = {
    name: "",
    role: "",
    contact: {},
    summary: "",
    skills: { technical: [], soft: [] },
    experience: [],
    projects: [],
    education: [],
    certifications: [],
    achievements: [],
    personalDetails: {}
  };

  // Split and clean lines
  const lines = text
    .split("\n")
    .map(l => l.trim())
    .filter(l => l && !l.startsWith("```"));

  // Extract name (first line starting with #) and role (next non-empty line)
  resume.name = lines.find(l => l.startsWith("#"))?.replace(/^#\s*/, "") || "";
  const nameIndex = lines.findIndex(l => l.startsWith("#"));
  resume.role = lines[nameIndex + 1] || "";

  // Extract contact info (first line with "|" after role)
  const contactLine = lines.find(l => l.includes("|")) || "";
  const contactParts = contactLine.split("|").map(c => c.trim());
  resume.contact = {
    phone: contactParts[0] || "",
    email: contactParts[1] || "",
    linkedin: contactParts[2]?.replace(/\[|\]/g, "").split("(")[1]?.replace(")", "") || "",
    github: contactParts[3]?.replace(/\[|\]/g, "").split("(")[1]?.replace(")", "") || "",
    address: contactParts[4] || ""
  };

  // Section parsing
  let currentSection = "";
  let currentItem = null;

  lines.forEach(line => {
    if (line.startsWith("## Summary")) currentSection = "summary";
    else if (line.startsWith("## Skills")) currentSection = "skills";
    else if (line.startsWith("## Experience")) currentSection = "experience";
    else if (line.startsWith("## Projects")) currentSection = "projects";
    else if (line.startsWith("## Education") || line.startsWith("## Academics")) currentSection = "education";
    else if (line.startsWith("## Certifications")) currentSection = "certifications";
    else if (line.startsWith("## Achievements")) currentSection = "achievements";
    else if (line.startsWith("## Personal Details")) currentSection = "personalDetails";
    else {
      switch (currentSection) {
        case "summary":
          resume.summary += line + " ";
          break;
        case "skills":
          if (line.startsWith("**Technical")) currentItem = "technical";
          else if (line.startsWith("**Soft")) currentItem = "soft";
          else if (line.startsWith("*")) resume.skills[currentItem].push(line.replace("*", "").trim());
          break;
        case "experience":
          if (line.startsWith("**")) {
            currentItem = { title: line.replace(/\*\*/g, ""), points: [] };
            resume.experience.push(currentItem);
          } else if (line.startsWith("*")) currentItem?.points.push(line.replace("*", "").trim());
          break;
        case "projects":
          if (line.startsWith("**")) {
            currentItem = { title: line.replace(/\*\*/g, ""), details: [] };
            resume.projects.push(currentItem);
          } else if (line.startsWith("*")) currentItem?.details.push(line.replace("*", "").trim());
          break;
        case "education":
          if (line.startsWith("**")) resume.education.push(line.replace(/\*\*/g, ""));
          else if (line.startsWith("*") && resume.education.length) resume.education[resume.education.length - 1] += " " + line.replace("*", "").trim();
          break;
        case "certifications":
          if (line.startsWith("*")) resume.certifications.push(line.replace("*", "").trim());
          break;
        case "achievements":
          if (line.startsWith("*")) resume.achievements.push(line.replace("*", "").trim());
          break;
        case "personalDetails":
          if (line.includes(":")) {
            const [k, v] = line.replace("*", "").replace(/\*\*/g, "").split(":").map(x => x.trim());
            resume.personalDetails[k.toLowerCase().replace(/\s+/g, "")] = v;
          }
          break;
      }
    }
  });

  return JSON.stringify(resume, null, 2);
}

module.exports = { parseResume };
