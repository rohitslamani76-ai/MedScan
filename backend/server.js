const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));

function parsePrescription(rawText) {
  const lines = rawText.split('\n').map((l) => l.trim()).filter(Boolean);
  const medications = [];

  for (const line of lines) {
    const dosageMatch = line.match(/\b\d+\s?(mg|ml|mcg|g)\b/i);
    const freqMatch = line.match(/\b(\d-\d-\d|once|twice|thrice|daily|OD|BD|TDS)\b/i);

    if (dosageMatch) {
      const name = line.replace(dosageMatch[0], '').replace(freqMatch?.[0] || '', '').trim();
      medications.push({
        name: name || 'Unknown Medicine',
        dosage: dosageMatch[0],
        frequency: freqMatch ? freqMatch[0] : 'As directed',
      });
    }
  }
  return medications;
}

app.post('/scan', (req, res) => {
  const rawText = req.body.sampleText || 'Paracetamol 500mg 1-0-1\nAmoxicillin 250mg BD';
  const medications = parsePrescription(rawText);
  res.json({ medications });
});

app.listen(3000, () => console.log('Backend running on http://localhost:3000'));
