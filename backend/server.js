const express = require('express');
const cors = require('cors');
const Tesseract = require('tesseract.js');

const app = express();
app.use(cors());
app.use(express.json({ limit: '15mb' }));

function parsePrescription(rawText) {
  const lines = rawText.split('\n').map((l) => l.trim()).filter(Boolean);
  const medications = [];

  for (const line of lines) {
    const dosageMatch = line.match(/\b\d+\s?(mg|ml|mcg|g)\b/i);
    const freqMatch = line.match(/\b(\d-\d-\d|once|twice|thrice|daily|OD|BD|TDS|SOS)\b/i);

    if (dosageMatch) {
      const name = line
        .replace(/^(Tab\.?|Cap\.?|Syr\.?)\s*/i, '')
        .replace(dosageMatch[0], '')
        .replace(freqMatch?.[0] || '', '')
        .trim();
      medications.push({
        name: name || 'Unknown Medicine',
        dosage: dosageMatch[0],
        frequency: freqMatch ? freqMatch[0] : 'As directed',
      });
    }
  }
  return medications;
}

app.post('/scan', async (req, res) => {
  try {
    let rawText = req.body.sampleText || '';

    if (req.body.imageBase64) {
      const cleanBase64 = req.body.imageBase64.replace(/^data:image\/\w+;base64,/, '');
      const buffer = Buffer.from(cleanBase64, 'base64');
      const result = await Tesseract.recognize(buffer, 'eng');
      rawText = result.data.text;
    }

    const medications = parsePrescription(rawText);
    res.json({ rawText, medications });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'OCR scan failed' });
  }
});

app.listen(3000, '0.0.0.0', () => console.log('Backend + OCR running on http://localhost:3000'));