const fs = require("fs");
const path = require("path");
const { createWorker } = require("tesseract.js");
const sharp = require("sharp");

function toInputBuffer(imageInput) {
  if (Buffer.isBuffer(imageInput)) {
    return imageInput;
  }

  if (typeof imageInput !== "string" || imageInput.trim() === "") {
    throw new Error("Expected a non-empty base64 string, data URL, or file path.");
  }

  const trimmed = imageInput.trim();

  // If a local file path is passed, read it directly
  if (fs.existsSync(trimmed)) {
    return fs.readFileSync(trimmed);
  }

  // Strip "data:image/...;base64," prefix if present
  const base64Part = trimmed.includes(",") ? trimmed.split(",")[1] : trimmed;
  const cleanedBase64 = base64Part.replace(/\s+/g, "");

  if (!cleanedBase64) {
    throw new Error("Invalid or empty base64 image data.");
  }

  const buffer = Buffer.from(cleanedBase64, "base64");
  if (buffer.length === 0) {
    throw new Error("Decoded base64 buffer is empty.");
  }

  return buffer;
}

async function preprocessPrescription(inputBuffer) {
  return sharp(inputBuffer)
    .rotate() // Auto-orient based on EXIF rotation
    .grayscale() // Remove color noise
    .resize({ width: 1800, withoutEnlargement: false }) // Upscale small/medium scans for sharper edges
    .sharpen() // Crisp up printed characters
    .png()
    .toBuffer();
}

async function extractText(imageBase64) {
  const rawBuffer = toInputBuffer(imageBase64);
  const processedBuffer = await preprocessPrescription(rawBuffer);

  const worker = await createWorker("eng");
  try {
    // PSM 6 treats the image as a single uniform block of text
    await worker.setParameters({ tessedit_pageseg_mode: "6" });
    const { data } = await worker.recognize(processedBuffer);

    const cleanText = (data.text || "")
      .replace(/\r\n/g, "\n")
      .replace(/[ \t]+/g, " ")
      .replace(/\n{3,}/g, "\n\n")
      .trim();

    return {
      text: cleanText,
      confidence: typeof data.confidence === "number" ? Number(data.confidence.toFixed(2)) : null,
    };
  } finally {
    await worker.terminate();
  }
}

// Standalone test runner: `node ocr/testOcr.js`
if (require.main === module) {
  (async () => {
    const samplePath = path.join(__dirname, "sample.jpg");

    if (!fs.existsSync(samplePath)) {
      console.error(`Sample image not found at: ${samplePath}`);
      console.error("Place a printed prescription image at ocr/sample.jpg and run again.");
      process.exit(1);
    }

    const base64Image = fs.readFileSync(samplePath, { encoding: "base64" });
    const result = await extractText(base64Image);

    console.log("Confidence:", result.confidence);
    console.log("--- Extracted Prescription Text ---");
    console.log(result.text);
  })();
}

module.exports = { extractText };