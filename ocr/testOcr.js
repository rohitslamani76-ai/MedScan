const INDIAN_MEDICINE_DB = [
  // ================= FEVER, PAIN & INFLAMMATION =================
  {
    key: "dolo 650",
    aliases: ["dolo 650", "dolo", "paracetamol 650", "calpol 650", "p 650", "pacimol 650"],
    composition: "Paracetamol 650mg",
    askScript: "Ask medical store for Paracetamol 650mg plain tablets (Jan Aushadhi).",
    brands: [
      { brand: "Jan Aushadhi Paracetamol 650mg", company: "Jan Aushadhi (PMBJP)", priceInr: 15, pack: "15 tabs" },
      { brand: "P-650", company: "Apex Laboratories", priceInr: 22, pack: "15 tabs" },
      { brand: "Pacimol 650", company: "Ipca Laboratories", priceInr: 32, pack: "15 tabs" },
      { brand: "Dolo 650", company: "Micro Labs", priceInr: 32, pack: "15 tabs" }
    ]
  },
  {
    key: "zerodol-sp",
    aliases: ["zerodol-sp", "zerodol sp", "zerodol", "aceclofenac paracetamol serratiopeptidase", "hifenac d", "signoflam"],
    composition: "Aceclofenac 100mg + Paracetamol 325mg + Serratiopeptidase 15mg",
    askScript: "Ask medical store for Aceclofenac 100mg + Paracetamol 325mg + Serratiopeptidase 15mg (Jan Aushadhi).",
    brands: [
      { brand: "Jan Aushadhi Aceclofenac + PCM + Serratiopeptidase", company: "Jan Aushadhi (PMBJP)", priceInr: 20, pack: "10 tabs" },
      { brand: "Hifenac-D", company: "Intas Pharma", priceInr: 118, pack: "10 tabs" },
      { brand: "Zerodol-SP", company: "Ipca Laboratories", priceInr: 118, pack: "10 tabs" },
      { brand: "Signoflam", company: "Lupin", priceInr: 125, pack: "10 tabs" }
    ]
  },
  {
    key: "combiflam",
    aliases: ["combiflam", "ibuprofen paracetamol", "ibugesic plus", "brufen plus"],
    composition: "Ibuprofen 400mg + Paracetamol 325mg",
    askScript: "Ask medical store for Ibuprofen 400mg + Paracetamol 325mg tablets (Jan Aushadhi).",
    brands: [
      { brand: "Jan Aushadhi Ibuprofen + Paracetamol", company: "Jan Aushadhi (PMBJP)", priceInr: 12, pack: "10 tabs" },
      { brand: "Ibugesic Plus", company: "Cipla", priceInr: 32, pack: "15 tabs" },
      { brand: "Combiflam", company: "Sanofi India / Indian Market", priceInr: 45, pack: "20 tabs" },
      { brand: "Brufen Power", company: "Abbott India / Indian Market", priceInr: 48, pack: "15 tabs" }
    ]
  },
  {
    key: "ultracet",
    aliases: ["ultracet", "tramadol paracetamol", "calpol t", "tramadol pcm"],
    composition: "Tramadol 37.5mg + Paracetamol 325mg",
    askScript: "Ask medical store for Tramadol 37.5mg + Paracetamol 325mg tablets (prescription required).",
    brands: [
      { brand: "Jan Aushadhi Tramadol + Paracetamol", company: "Jan Aushadhi (PMBJP)", priceInr: 28, pack: "10 tabs" },
      { brand: "Tramajak-P", company: "Cipla", priceInr: 110, pack: "15 tabs" },
      { brand: "Tramadol-P (Branded)", company: "Alkem Labs", priceInr: 165, pack: "15 tabs" },
      { brand: "Ultracet", company: "Indian Retail Market", priceInr: 235, pack: "15 tabs" }
    ]
  },

  // ================= ACIDITY, GAS & STOMACH =================
  {
    key: "pan-d",
    aliases: ["pan-d", "pan d", "pand", "pantoprazole domperidone", "pantocid d", "pantodac d", "pantop d"],
    composition: "Pantoprazole 40mg + Domperidone 30mg SR",
    askScript: "Ask medical store for Pantoprazole 40mg + Domperidone 30mg SR capsules (Jan Aushadhi).",
    brands: [
      { brand: "Jan Aushadhi Pantoprazole + Domperidone", company: "Jan Aushadhi (PMBJP)", priceInr: 22, pack: "10 caps" },
      { brand: "Pantop-D", company: "Aristo Pharma", priceInr: 195, pack: "10 caps" },
      { brand: "Pan-D", company: "Alkem Labs", priceInr: 199, pack: "10 caps" },
      { brand: "Pantocid D SR", company: "Sun Pharma", priceInr: 210, pack: "10 caps" }
    ]
  },
  {
    key: "omez-d",
    aliases: ["omez-d", "omez d", "omeprazole domperidone", "omed", "ocid d"],
    composition: "Omeprazole 20mg + Domperidone 10mg",
    askScript: "Ask medical store for Omeprazole 20mg + Domperidone 10mg capsules (Jan Aushadhi).",
    brands: [
      { brand: "Jan Aushadhi Omeprazole + Domperidone", company: "Jan Aushadhi (PMBJP)", priceInr: 18, pack: "10 caps" },
      { brand: "Ocid-D", company: "Zydus Cadila", priceInr: 145, pack: "15 caps" },
      { brand: "Omez-D", company: "Dr. Reddy's", priceInr: 188, pack: "15 caps" },
      { brand: "Omefiz-D", company: "Cipla", priceInr: 192, pack: "15 caps" }
    ]
  },
  {
    key: "pantocid 40",
    aliases: ["pantocid 40", "pantocid", "pantoprazole 40", "pan 40", "pantop 40"],
    composition: "Pantoprazole 40mg",
    askScript: "Ask medical store for Pantoprazole 40mg plain tablets (Jan Aushadhi).",
    brands: [
      { brand: "Jan Aushadhi Pantoprazole 40mg", company: "Jan Aushadhi (PMBJP)", priceInr: 14, pack: "10 tabs" },
      { brand: "Pantop 40", company: "Aristo Pharma", priceInr: 135, pack: "15 tabs" },
      { brand: "Pan 40", company: "Alkem Labs", priceInr: 155, pack: "15 tabs" },
      { brand: "Pantocid 40", company: "Sun Pharma", priceInr: 165, pack: "15 tabs" }
    ]
  },
  {
    key: "ondem 4",
    aliases: ["ondem", "ondansetron", "emeset", "vomikind"],
    composition: "Ondansetron 4mg",
    askScript: "Ask medical store for Ondansetron 4mg tablets (Jan Aushadhi).",
    brands: [
      { brand: "Jan Aushadhi Ondansetron 4mg", company: "Jan Aushadhi (PMBJP)", priceInr: 10, pack: "10 tabs" },
      { brand: "Vomikind 4", company: "Mankind Pharma", priceInr: 45, pack: "10 tabs" },
      { brand: "Emeset 4", company: "Cipla", priceInr: 52, pack: "10 tabs" },
      { brand: "Ondem 4", company: "Alkem Labs", priceInr: 55, pack: "10 tabs" }
    ]
  },

  // ================= ANTIBIOTICS & ANTIPARASITICS =================
  {
    key: "augmentin 625",
    aliases: ["augmentin", "augmentin 625", "amoxycillin clavulanic", "amoxyclav", "moxikind cv", "clavam 625"],
    composition: "Amoxycillin 500mg + Clavulanic Acid 125mg",
    askScript: "Ask medical store for Amoxycillin 500mg + Clavulanic Acid 125mg (Amoxyclav 625) generic tablets.",
    brands: [
      { brand: "Jan Aushadhi Amoxyclav 625", company: "Jan Aushadhi (PMBJP)", priceInr: 55, pack: "10 tabs" },
      { brand: "Moxikind-CV 625", company: "Mankind Pharma", priceInr: 165, pack: "10 tabs" },
      { brand: "Clavam 625", company: "Alkem Labs", priceInr: 205, pack: "10 tabs" },
      { brand: "Augmentin 625 Duo", company: "Indian Retail Market", priceInr: 204, pack: "10 tabs" }
    ]
  },
  {
    key: "azithral 500",
    aliases: ["azithral", "azithromycin", "azee 500", "azikind 500"],
    composition: "Azithromycin 500mg",
    askScript: "Ask medical store for Azithromycin 500mg tablets (Jan Aushadhi).",
    brands: [
      { brand: "Jan Aushadhi Azithromycin 500mg", company: "Jan Aushadhi (PMBJP)", priceInr: 38, pack: "5 tabs" },
      { brand: "Azikind 500", company: "Mankind Pharma", priceInr: 95, pack: "5 tabs" },
      { brand: "Azee 500", company: "Cipla", priceInr: 119, pack: "5 tabs" },
      { brand: "Azithral 500", company: "Alembic Pharma", priceInr: 132, pack: "5 tabs" }
    ]
  },
  {
    key: "zoclar 500",
    aliases: ["zoclar", "zoclar 500", "clarithromycin", "claribid", "claritek"],
    composition: "Clarithromycin 500mg",
    askScript: "Ask medical store for Clarithromycin 500mg tablets (Jan Aushadhi).",
    brands: [
      { brand: "Jan Aushadhi Clarithromycin 500mg", company: "Jan Aushadhi (PMBJP)", priceInr: 95, pack: "10 tabs" },
      { brand: "Claritek 500", company: "Zydus Cadila", priceInr: 260, pack: "10 tabs" },
      { brand: "Claribid 500", company: "Cipla / Indian Market", priceInr: 285, pack: "10 tabs" },
      { brand: "Zoclar 500", company: "Sun Pharma", priceInr: 310, pack: "10 tabs" }
    ]
  },
  {
    key: "taxim-o 200",
    aliases: ["taxim-o", "taxim o", "cefixime 200", "monocef-o", "zifi 200", "mahacef 200"],
    composition: "Cefixime 200mg",
    askScript: "Ask medical store for Cefixime 200mg tablets (Jan Aushadhi).",
    brands: [
      { brand: "Jan Aushadhi Cefixime 200mg", company: "Jan Aushadhi (PMBJP)", priceInr: 42, pack: "10 tabs" },
      { brand: "Mahacef 200", company: "Mankind Pharma", priceInr: 108, pack: "10 tabs" },
      { brand: "Zifi 200", company: "FDC Limited", priceInr: 112, pack: "10 tabs" },
      { brand: "Taxim-O 200", company: "Alkem Labs", priceInr: 118, pack: "10 tabs" }
    ]
  },
  {
    key: "ciplox 500",
    aliases: ["ciplox", "ciprofloxacin", "cifran 500", "ciplox 500"],
    composition: "Ciprofloxacin 500mg",
    askScript: "Ask medical store for Ciprofloxacin 500mg tablets (Jan Aushadhi).",
    brands: [
      { brand: "Jan Aushadhi Ciprofloxacin 500mg", company: "Jan Aushadhi (PMBJP)", priceInr: 18, pack: "10 tabs" },
      { brand: "Cifran 500", company: "Sun Pharma", priceInr: 46, pack: "10 tabs" },
      { brand: "Ciplox 500", company: "Cipla", priceInr: 48, pack: "10 tabs" },
      { brand: "Zoxan 500", company: "FDC Limited", priceInr: 52, pack: "10 tabs" }
    ]
  },
  {
    key: "metrogyl 400",
    aliases: ["metrogyl", "metronidazole", "flagyl 400"],
    composition: "Metronidazole 400mg",
    askScript: "Ask medical store for Metronidazole 400mg tablets (Jan Aushadhi).",
    brands: [
      { brand: "Jan Aushadhi Metronidazole 400mg", company: "Jan Aushadhi (PMBJP)", priceInr: 9, pack: "15 tabs" },
      { brand: "Metrogyl 400", company: "JB Chemicals", priceInr: 22, pack: "15 tabs" },
      { brand: "Flagyl 400", company: "Indian Retail Market", priceInr: 24, pack: "15 tabs" },
      { brand: "Aldezol 400", company: "Albert David", priceInr: 25, pack: "15 tabs" }
    ]
  },
  {
    key: "ivercid",
    aliases: ["ivercid", "ivermectin", "wvermect", "vermectin", "iverjohn", "ivermectol"],
    composition: "Ivermectin 12mg",
    askScript: "Ask medical store for Ivermectin 12mg tablets (Jan Aushadhi).",
    brands: [
      { brand: "Jan Aushadhi Ivermectin 12mg", company: "Jan Aushadhi (PMBJP)", priceInr: 14, pack: "10 tabs" },
      { brand: "Iverjohn 12", company: "Johnlee Pharma", priceInr: 28, pack: "10 tabs" },
      { brand: "Ivermectol 12", company: "Sun Pharma", priceInr: 38, pack: "10 tabs" },
      { brand: "Ivercid 12", company: "Cipla / Alkem", priceInr: 52, pack: "10 tabs" }
    ]
  },

  // ================= ALLERGY, COLD & COUGH =================
  {
    key: "levo m",
    aliases: ["levo m", "levom", "levocetirizine montelukast", "montair lc", "levocet m"],
    composition: "Levocetirizine 5mg + Montelukast 10mg",
    askScript: "Ask medical store for Levocetirizine 5mg + Montelukast 10mg tablets (Jan Aushadhi).",
    brands: [
      { brand: "Jan Aushadhi Montelukast + Levocetirizine", company: "Jan Aushadhi (PMBJP)", priceInr: 25, pack: "10 tabs" },
      { brand: "L-Cet M", company: "Lupin", priceInr: 118, pack: "10 tabs" },
      { brand: "Levo M", company: "Alkem Labs", priceInr: 145, pack: "10 tabs" },
      { brand: "Montair LC", company: "Cipla", priceInr: 215, pack: "15 tabs" }
    ]
  },
  {
    key: "allegra 120",
    aliases: ["allegra", "allegra 120", "fexofenadine 120", "fexo 120"],
    composition: "Fexofenadine 120mg",
    askScript: "Ask medical store for Fexofenadine 120mg tablets (Jan Aushadhi).",
    brands: [
      { brand: "Jan Aushadhi Fexofenadine 120mg", company: "Jan Aushadhi (PMBJP)", priceInr: 22, pack: "10 tabs" },
      { brand: "Fexova 120", company: "Ipca Laboratories", priceInr: 160, pack: "10 tabs" },
      { brand: "Fexokind 120", company: "Mankind Pharma", priceInr: 172, pack: "10 tabs" },
      { brand: "Allegra 120", company: "Indian Retail Market", priceInr: 225, pack: "10 tabs" }
    ]
  },
  {
    key: "cetirizine 10",
    aliases: ["cetirizine", "okacet", "alerid", "cetzine"],
    composition: "Cetirizine 10mg",
    askScript: "Ask medical store for Cetirizine 10mg tablets (Jan Aushadhi).",
    brands: [
      { brand: "Jan Aushadhi Cetirizine 10mg", company: "Jan Aushadhi (PMBJP)", priceInr: 5, pack: "10 tabs" },
      { brand: "Okacet", company: "Cipla", priceInr: 19, pack: "10 tabs" },
      { brand: "Alerid", company: "Cipla", priceInr: 21, pack: "10 tabs" },
      { brand: "Cetzine", company: "Dr. Reddy's", priceInr: 22, pack: "10 tabs" }
    ]
  },

  // ================= DIABETES, BP & THYROID =================
  {
    key: "glycomet 500",
    aliases: ["glycomet", "metformin 500", "glycomet 500"],
    composition: "Metformin 500mg",
    askScript: "Ask medical store for Metformin 500mg tablets (Jan Aushadhi).",
    brands: [
      { brand: "Jan Aushadhi Metformin 500mg", company: "Jan Aushadhi (PMBJP)", priceInr: 8, pack: "10 tabs" },
      { brand: "Metfor 500", company: "Cipla", priceInr: 22, pack: "10 tabs" },
      { brand: "Glycomet 500", company: "USV Private Ltd", priceInr: 24, pack: "10 tabs" },
      { brand: "Cetapin 500", company: "Indian Retail Market", priceInr: 26, pack: "10 tabs" }
    ]
  },
  {
    key: "telma 40",
    aliases: ["telma", "telma 40", "telmisartan 40", "telmikind 40"],
    composition: "Telmisartan 40mg",
    askScript: "Ask medical store for Telmisartan 40mg tablets (Jan Aushadhi).",
    brands: [
      { brand: "Jan Aushadhi Telmisartan 40mg", company: "Jan Aushadhi (PMBJP)", priceInr: 18, pack: "10 tabs" },
      { brand: "Telmikind 40", company: "Mankind Pharma", priceInr: 68, pack: "10 tabs" },
      { brand: "Telvas 40", company: "Aristo Pharma", priceInr: 85, pack: "10 tabs" },
      { brand: "Telma 40", company: "Glenmark Pharma", priceInr: 215, pack: "30 tabs" }
    ]
  },
  {
    key: "amlokind 5",
    aliases: ["amlokind", "amlodipine 5", "amlong 5", "stamlo 5"],
    composition: "Amlodipine 5mg",
    askScript: "Ask medical store for Amlodipine 5mg tablets (Jan Aushadhi).",
    brands: [
      { brand: "Jan Aushadhi Amlodipine 5mg", company: "Jan Aushadhi (PMBJP)", priceInr: 6, pack: "10 tabs" },
      { brand: "Amlokind 5", company: "Mankind Pharma", priceInr: 18, pack: "10 tabs" },
      { brand: "Amlong 5", company: "Micro Labs", priceInr: 32, pack: "15 tabs" },
      { brand: "Stamlo 5", company: "Dr. Reddy's", priceInr: 55, pack: "15 tabs" }
    ]
  },
  {
    key: "atorva 10",
    aliases: ["atorva", "atorvastatin 10", "lipikind 10", "storvas 10"],
    composition: "Atorvastatin 10mg",
    askScript: "Ask medical store for Atorvastatin 10mg tablets (Jan Aushadhi).",
    brands: [
      { brand: "Jan Aushadhi Atorvastatin 10mg", company: "Jan Aushadhi (PMBJP)", priceInr: 12, pack: "10 tabs" },
      { brand: "Lipikind 10", company: "Mankind Pharma", priceInr: 38, pack: "10 tabs" },
      { brand: "Atorva 10", company: "Zydus Cadila", priceInr: 68, pack: "15 tabs" },
      { brand: "Storvas 10", company: "Sun Pharma", priceInr: 95, pack: "15 tabs" }
    ]
  },

  // ================= PREGNANCY, VITAMINS & SUPPLEMENTS =================
  {
    key: "folic acid",
    aliases: ["folic acid", "folicacid", "folvite", "folsafe", "vitamin b9"],
    composition: "Folic Acid 5mg",
    askScript: "Ask medical store for Folic Acid 5mg plain tablets (Jan Aushadhi).",
    brands: [
      { brand: "Jan Aushadhi Folic Acid 5mg", company: "Jan Aushadhi (PMBJP)", priceInr: 8, pack: "15 tabs" },
      { brand: "Folvite 5mg", company: "Zydus / Indian Market", priceInr: 72, pack: "45 tabs" },
      { brand: "Folsafe 5mg", company: "Mankind Pharma", priceInr: 78, pack: "30 tabs" },
      { brand: "Fol-5", company: "Alkem Labs", priceInr: 82, pack: "30 tabs" }
    ]
  },
  {
    key: "vomilast",
    aliases: ["vomilast", "doxylamine", "doxinate", "vomikind d"],
    composition: "Doxylamine Succinate 10mg + Pyridoxine HCl (Vitamin B6) 10mg",
    askScript: "Ask medical store for Doxylamine 10mg + Vitamin B6 10mg tablets (Jan Aushadhi).",
    brands: [
      { brand: "Jan Aushadhi Doxylamine + Pyridoxine", company: "Jan Aushadhi (PMBJP)", priceInr: 18, pack: "10 tabs" },
      { brand: "Doxinate", company: "Svizera / Indian", priceInr: 68, pack: "10 tabs" },
      { brand: "Vomilast", company: "Sun Pharma", priceInr: 72, pack: "10 tabs" },
      { brand: "Vomikind-D", company: "Mankind Pharma", priceInr: 85, pack: "10 tabs" }
    ]
  },
  {
    key: "gestakind",
    aliases: ["gestakind", "isoxsuprine", "duvadilan", "suprox"],
    composition: "Isoxsuprine HCl 10mg / 20mg / 40mg SR",
    askScript: "Ask medical store for Isoxsuprine HCl tablets in the prescribed strength (Jan Aushadhi).",
    brands: [
      { brand: "Jan Aushadhi Isoxsuprine", company: "Jan Aushadhi (PMBJP)", priceInr: 22, pack: "10 tabs" },
      { brand: "Suprox", company: "Cipla", priceInr: 45, pack: "10 tabs" },
      { brand: "Gestakind 10", company: "Mankind Pharma", priceInr: 58, pack: "10 tabs" },
      { brand: "Isoxsuprine SR", company: "Alkem Labs", priceInr: 92, pack: "10 tabs" }
    ]
  },
  {
    key: "shelcal 500",
    aliases: ["shelcal", "shelcal 500", "calcium vitamin d3", "cipcal 500"],
    composition: "Calcium 500mg + Vitamin D3 250 IU",
    askScript: "Ask medical store for Calcium 500mg + Vitamin D3 tablets (Jan Aushadhi).",
    brands: [
      { brand: "Jan Aushadhi Calcium + Vitamin D3", company: "Jan Aushadhi (PMBJP)", priceInr: 20, pack: "15 tabs" },
      { brand: "Cipcal 500", company: "Cipla", priceInr: 95, pack: "15 tabs" },
      { brand: "Calcikind 500", company: "Mankind Pharma", priceInr: 112, pack: "15 tabs" },
      { brand: "Shelcal 500", company: "Torrent Pharma", priceInr: 145, pack: "15 tabs" }
    ]
  },
  {
    key: "limcee 500",
    aliases: ["limcee", "vitamin c 500", "ascorbic acid 500", "celin 500"],
    composition: "Vitamin C (Ascorbic Acid) 500mg",
    askScript: "Ask medical store for Vitamin C 500mg chewable tablets (Jan Aushadhi).",
    brands: [
      { brand: "Jan Aushadhi Vitamin C 500mg", company: "Jan Aushadhi (PMBJP)", priceInr: 10, pack: "15 tabs" },
      { brand: "Limcee 500", company: "Abbott India / Indian Market", priceInr: 24, pack: "15 tabs" },
      { brand: "Celin 500", company: "Indian Retail Market", priceInr: 28, pack: "25 tabs" },
      { brand: "Sukcee 500", company: "Alkem Labs", priceInr: 32, pack: "15 tabs" }
    ]
  }
];
const fs = require("fs");
const path = require("path");
const Tesseract = require("tesseract.js");

// Non-medicine line patterns (clinic headers, doctor names, patient details, dates, phones)
const IGNORE_PATTERNS = [
  /^\s*dr\.?\s+/i,
  /\b(clinic|hospital|nursing|home|medical|centre|center|pharmacy|diagnostics|lab)\b/i,
  /\b(mbbs|md|ms|dnb|bams|bhms|reg\.?\s*no|registration|license|mci|kmc)\b/i,
  /\b(patient|name|age|sex|gender|male|female|weight|height|bp|pulse|temp|spo2)\s*[:\-]/i,
  /\b(date|time|visit|follow[\s\-]?up|next\s+visit|signature|sign|stamp|address|road|street|nagar|bangalore|tumkur|karnataka|india|pin)\b/i,
  /\b(ph|phone|mob|mobile|tel|call|contact|email|www\.|\.com)\b/i,
  /\b\d{1,2}[\/\-\.]\d{1,2}[\/\-\.]\d{2,4}\b/,
  /\b(?:\+91[\-\s]?)?[6-9]\d{9}\b/,
  /^(rx|r\/x|advice|diagnosis|complaints|history|investigations|note|notes|total|amount|rs\.?|inr)\b/i
];

function cleanOcrLine(line) {
  return line
    .replace(/[\|¦!]+/g, " ")
    .replace(/[“”"'`~^_]+/g, " ")
    .replace(/(\d)\s*\+\s*(\d)/g, "$1+$2")
    .replace(/\+\s*$/g, "")
    .replace(/^\s*[\d\.\)\-\*•>]+\s+/, "")
    .replace(/\bFOLICACID\b/gi, "FOLIC ACID")
    .replace(/\bWVERMECT\w*/gi, "IVERMECTIN")
    .replace(/\bLEVOM\b/gi, "LEVO M")
    .replace(/\bPAND\b/gi, "PAN-D")
    .replace(/\bMG\s*\+/gi, "MG")
    .replace(/\s+/g, " ")
    .trim();
}

function isNonMedicineLine(line) {
  if (!line || line.length < 3) return true;
  if (!/[a-zA-Z]{3,}/.test(line)) return true;
  return IGNORE_PATTERNS.some((pattern) => pattern.test(line));
}

function normalizeForMatch(text) {
  return text.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
}

function levenshtein(a, b) {
  const m = a.length;
  const n = b.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

function findIndianMedicineMatch(cleanedLine) {
  const normLine = normalizeForMatch(cleanedLine);

  for (const med of INDIAN_MEDICINE_DB) {
    for (const alias of med.aliases) {
      if (normLine.includes(alias)) return med;
    }
  }

  const words = normLine.split(" ");
  let bestMed = null;
  let bestScore = 0.72;

  for (const med of INDIAN_MEDICINE_DB) {
    for (const alias of med.aliases) {
      if (alias.length < 4) continue;
      for (const word of words) {
        if (word.length < 4) continue;
        const dist = levenshtein(word, alias);
        const sim = 1 - dist / Math.max(word.length, alias.length);
        if (sim > bestScore) {
          bestScore = sim;
          bestMed = med;
        }
      }
    }
  }

  return bestMed;
}

function parseDosage(line) {
  const match = line.match(/\b(\d+(?:\.\d+)?\s*(?:mg|mcg|ml|gm|g|iu))\b/i);
  return match ? match[1].toUpperCase().replace(/\s+/g, " ") : null;
}

function parseSchedule(line) {
  const patternMatch = line.match(/\b([01]-[01]-[01](?:-[01])?|OD|BD|TDS|TID|QID|HS|SOS|PRN)\b/i);
  const foodMatch = line.match(/\b(after\s+food|before\s+food|with\s+food|empty\s+stomach|at\s+night|morning|evening)\b/i);

  const parts = [];
  if (patternMatch) parts.push(patternMatch[1].toUpperCase());
  if (foodMatch) {
    parts.push(foodMatch[1].toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase()));
  }
  return parts.length > 0 ? parts.join(" • ") : null;
}

function parseMedicationLine(rawLine) {
  const cleaned = cleanOcrLine(rawLine);
  if (isNonMedicineLine(cleaned)) return null;

  const matched = findIndianMedicineMatch(cleaned);
  const dosage = parseDosage(cleaned);
  const schedule = parseSchedule(cleaned);

  if (!matched && !dosage && !schedule) return null;

  if (matched) {
    const cheapestToExpensive = [...matched.brands].sort((a, b) => a.priceInr - b.priceInr);
    const expensiveToCheapest = [...matched.brands].sort((a, b) => b.priceInr - a.priceInr);

    return {
      rawLine: rawLine.trim(),
      cleanedLine: cleaned,
      name: matched.key.replace(/\b\w/g, (c) => c.toUpperCase()),
      composition: matched.composition,
      dosage: dosage || "As prescribed",
      schedule: schedule || "As directed",
      matchedInDb: true,
      askScript: matched.askScript,
      cheapestToExpensive,
      expensiveToCheapest
    };
  }

  const nameGuess = cleaned
    .replace(/\b(\d+(?:\.\d+)?\s*(?:mg|mcg|ml|gm|g|iu))\b/gi, "")
    .replace(/\b([01]-[01]-[01](?:-[01])?|OD|BD|TDS|TID|QID|HS|SOS|PRN)\b/gi, "")
    .replace(/\b(after\s+food|before\s+food|with\s+food|empty\s+stomach|tab|tablet|cap|capsule|syrup)\b/gi, "")
    .replace(/\s+/g, " ")
    .trim();

  return {
    rawLine: rawLine.trim(),
    cleanedLine: cleaned,
    name: nameGuess || cleaned,
    composition: "Unmapped — check strip for generic salt",
    dosage: dosage || "As prescribed",
    schedule: schedule || "As directed",
    matchedInDb: false,
    askScript: "Show this prescription to the pharmacist and ask for a Jan Aushadhi or Indian generic with the same salt composition.",
    cheapestToExpensive: [],
    expensiveToCheapest: []
  };
}

function parsePrescriptionText(rawText) {
  const lines = rawText.split(/\r?\n/);
  const medications = [];
  const seenKeys = new Set();

  for (const line of lines) {
    const parsed = parseMedicationLine(line);
    if (!parsed) continue;

    const dedupeKey = parsed.matchedInDb ? parsed.name.toLowerCase() : parsed.cleanedLine.toLowerCase();
    if (seenKeys.has(dedupeKey)) continue;
    seenKeys.add(dedupeKey);

    medications.push(parsed);
  }

  return { rawText, medications };
}

async function runTestOcr() {
  const imagePath = path.join(__dirname, "sample.jpg");
  if (!fs.existsSync(imagePath)) {
    console.error(`Error: Image not found at ${imagePath}`);
    process.exit(1);
  }

  const worker = await Tesseract.createWorker("eng", 1, {
    langPath: __dirname
  });

  try {
    const {
      data: { text }
    } = await worker.recognize(imagePath);

    const result = parsePrescriptionText(text);
    console.log(JSON.stringify(result, null, 2));
  } finally {
    await worker.terminate();
  }
}

module.exports = {
  INDIAN_MEDICINE_DB,
  cleanOcrLine,
  isNonMedicineLine,
  parseMedicationLine,
  parsePrescriptionText
};

if (require.main === module) {
  runTestOcr().catch((err) => {
    console.error("OCR Pipeline Error:", err);
    process.exit(1);
  });
}