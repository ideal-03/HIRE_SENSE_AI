const fs = require("fs");
const path = require("path");
const pdfParse = require("pdf-parse");
const mammoth = require("mammoth");

const parseResume = async (filePath) => {
  const absolutePath = path.isAbsolute(filePath)
    ? filePath
    : path.join(__dirname, "../", filePath);

  const ext = path.extname(absolutePath).toLowerCase();
  let text = "";

  try {
    if (!fs.existsSync(absolutePath)) {
      throw new Error(`File not found at: ${absolutePath}`);
    }

    if (ext === ".pdf") {
      const dataBuffer = fs.readFileSync(absolutePath);
      const pdfData = await pdfParse(dataBuffer);
      text = pdfData.text;
    } else if (ext === ".docx") {
      const result = await mammoth.extractRawText({ path: absolutePath });
      text = result.value;
    } else {
      throw new Error("Unsupported file type: " + ext);
    }
  } catch (err) {
    console.error("Parse Error:", err.message);
    text = "";
  }

  return text;
};

module.exports = { parseResume };
