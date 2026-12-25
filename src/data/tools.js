export const COLOR_THEMES = {
  blue: {
    bar: 'bg-blue-500',
    iconBg: 'bg-blue-50',
    iconBgHover: 'group-hover:bg-blue-100',
    iconText: 'text-blue-600',
    badgeBg: 'bg-blue-50',
    badgeText: 'text-blue-700',
    borderHover: 'hover:border-blue-300',
  },
  red: {
    bar: 'bg-red-500',
    iconBg: 'bg-red-50',
    iconBgHover: 'group-hover:bg-red-100',
    iconText: 'text-red-600',
    badgeBg: 'bg-red-50',
    badgeText: 'text-red-700',
    borderHover: 'hover:border-red-300',
  },
  indigo: {
    bar: 'bg-indigo-500',
    iconBg: 'bg-indigo-50',
    iconBgHover: 'group-hover:bg-indigo-100',
    iconText: 'text-indigo-600',
    badgeBg: 'bg-indigo-50',
    badgeText: 'text-indigo-700',
    borderHover: 'hover:border-indigo-300',
  },
  purple: {
    bar: 'bg-purple-500',
    iconBg: 'bg-purple-50',
    iconBgHover: 'group-hover:bg-purple-100',
    iconText: 'text-purple-600',
    badgeBg: 'bg-purple-50',
    badgeText: 'text-purple-700',
    borderHover: 'hover:border-purple-300',
  },
  green: {
    bar: 'bg-green-500',
    iconBg: 'bg-green-50',
    iconBgHover: 'group-hover:bg-green-100',
    iconText: 'text-green-600',
    badgeBg: 'bg-green-50',
    badgeText: 'text-green-700',
    borderHover: 'hover:border-green-300',
  },
  orange: {
    bar: 'bg-orange-500',
    iconBg: 'bg-orange-50',
    iconBgHover: 'group-hover:bg-orange-100',
    iconText: 'text-orange-600',
    badgeBg: 'bg-orange-50',
    badgeText: 'text-orange-700',
    borderHover: 'hover:border-orange-300',
  },
  teal: {
    bar: 'bg-teal-500',
    iconBg: 'bg-teal-50',
    iconBgHover: 'group-hover:bg-teal-100',
    iconText: 'text-teal-600',
    badgeBg: 'bg-teal-50',
    badgeText: 'text-teal-700',
    borderHover: 'hover:border-teal-300',
  },
};

export const TOOLS = [
  {
    slug: 'invoice-duplicator',
    name: 'Invoice Duplicator',
    shortName: 'Invoice Duplicator',
    category: 'PDF & Printing',
    color: 'blue',
    icon: 'files',
    cardDescription:
      'Take a standard A4 invoice, crop the top half, and duplicate it to the bottom half to print two copies on one sheet.',
    tagline:
      'Upload an A4 invoice and adjust the cut position to print two crisp A5 copies on a single A4 sheet.',
    seoTitle: 'A4 Invoice Duplicator & Cropper — Print 2 Invoices on 1 Sheet Free',
    seoDescription:
      'Save paper and cut printing costs by duplicating half-page A4/A5 invoices onto one A4 PDF sheet. Adjust the cut line without distortion. 100% private, browser-side processing.',
    keywords:
      'invoice duplicator, crop invoice pdf, print 2 invoices on one page, a4 to a5 invoice, save printing paper, pdf cropper, two per page invoice',
    overview:
      'Many e-commerce marketplaces, billing apps, and shipping portals generate invoices that only occupy the top half of an A4 page. Printing one invoice per sheet wastes half your paper and toner. Invoice Duplicator crops your PDF cleanly using vector-safe masking and places two distortion-free copies onto a single A4 sheet—ready for duplex-free, 2-up printing and easy cutting.',
    steps: [
      'Upload your A4 invoice PDF using the file drop zone.',
      'Adjust the "Cut Position" slider (25%–75%) to remove empty whitespace at the bottom.',
      'Preview the generated dual-copy A4 PDF directly in your browser.',
      'Download the ready-to-print A4 PDF containing two crisp copies per sheet.',
    ],
    tips: [
      'Keep the cut position at 50% for standard half-page invoices, or slide left if your invoice is compact.',
      'Vector text stays sharp because pdf-lib embeds and clips the original PDF page without rasterizing.',
      'Great for printing customer copy + merchant copy on a single sheet and slicing in half.',
    ],
    useCases: ['Retail Invoices', 'E-commerce Shipping Labels', 'Payment Receipts', 'Delivery Challans'],
    faqs: [
      {
        question: 'Does Invoice Duplicator upload my invoices to a server?',
        answer:
          'No. All PDF cropping and duplication runs 100% locally inside your web browser using pdf-lib. Your financial documents never leave your device.',
      },
      {
        question: 'Will text or barcodes become blurry when duplicated?',
        answer:
          'No. The tool preserves original PDF vector graphics and text rather than converting pages to low-resolution images, so barcodes and small fonts print crisply.',
      },
      {
        question: 'Can I remove extra blank space at the bottom of my invoice?',
        answer:
          'Yes. Use the Cut Position slider (between 25% and 75%) to crop out empty bottom whitespace before duplicating onto the A4 output.',
      },
    ],
    relatedSlugs: ['pdf-merge', 'pdf-sign', 'image-to-pdf'],
  },
  {
    slug: 'passport-photo',
    name: 'Passport Photo Maker',
    shortName: 'Passport Photo',
    category: 'Photo & ID',
    color: 'red',
    icon: 'user-square',
    cardDescription:
      'Create professional passport photos. Remove background, change colors, add a suit, and tile on A4 or 4x6 paper.',
    tagline:
      'Create compliant passport and visa photos with AI background removal, custom background colors, optional suit overlay, and print-ready tiling.',
    seoTitle: 'Passport Size Photo Maker Online — Free Background Remover & Print Tiling',
    seoDescription:
      'Make professional 35x45mm or US 2x2 inch passport photos in your browser. Remove backgrounds with AI, pick solid colors, crop accurately, and tile onto A4, A5, or 4x6 sheets.',
    keywords:
      'passport photo maker, visa photo maker, 35x45mm photo, 2x2 passport photo, passport photo a4 print, background remover passport, id photo maker',
    overview:
      'Passport Photo Maker turns any clear portrait photo into a print-ready sheet of ID photos without visiting a studio. Crop to exact 35x45mm (India/UK/EU/Schengen) or 2"x2" (US) proportions, remove busy backgrounds locally with AI, switch to compliant white or blue backgrounds, optionally layer a formal suit, and export a precision-tiled PDF with cutting guides on A4, A5, or 4x6 photo paper.',
    steps: [
      'Upload a front-facing portrait photo (JPG or PNG).',
      'Crop your face and shoulders to the target 35x45mm or 2"x2" aspect ratio.',
      'Click "Remove Background" to isolate the subject locally using in-browser AI.',
      'Choose a background color (White, Blue, Light Blue, Red) and optionally enable the formal suit overlay.',
      'Select your print paper size (A4, A5, or 4x6) and generate a tiled PDF with crop marks.',
    ],
    tips: [
      'Take your photo in even daylight facing a window to avoid harsh shadows behind your ears or chin.',
      'Stand against a plain wall for the cleanest AI edge detection around hair.',
      'Always print the generated PDF at "Actual Size" (100% scale) rather than "Fit to Page" so dimensions stay millimeter-accurate.',
    ],
    useCases: ['Passport Applications', 'Visa Documents', 'Driver & Student IDs', 'Exam Admit Cards'],
    faqs: [
      {
        question: 'Which passport photo sizes are supported?',
        answer:
          'You can choose between standard 35mm x 45mm (used in India, UK, Europe, Australia, and many other countries) and 2" x 2" (50.8mm x 50.8mm, standard for US passports and visas).',
      },
      {
        question: 'How many photos fit on an A4 or 4x6 sheet?',
        answer:
          'The PDF generator automatically calculates the maximum grid of photos that fit cleanly with 2mm spacing and dashed cutting guides on A4, A5, or 4" x 6" paper.',
      },
      {
        question: 'Are my personal photos sent to any cloud API?',
        answer:
          'No. Background removal runs directly inside your browser via WebAssembly/ONNX. Once the model assets are cached by your browser, your photos never leave your device.',
      },
    ],
    relatedSlugs: ['background-remover', 'image-to-pdf', 'invoice-duplicator'],
  },
  {
    slug: 'background-remover',
    name: 'Background Remover',
    shortName: 'Background Remover',
    category: 'Photo & ID',
    color: 'indigo',
    icon: 'image',
    cardDescription:
      'Automatically remove backgrounds from images using AI. Features comparison slider, edge smoothing, and custom backgrounds.',
    tagline:
      'Remove image backgrounds instantly in your browser using AI—with before/after comparison, edge smoothing, shadows, and custom backdrops.',
    seoTitle: 'Free AI Background Remover — Remove Image Backgrounds Online Privately',
    seoDescription:
      'Remove backgrounds from PNG and JPG images for free in your browser using AI. Apply transparent, solid color, gradient, or custom image backgrounds with edge feathering and shadows.',
    keywords:
      'background remover, remove background free, transparent png maker, ai background removal, browser background remover, change photo background',
    overview:
      'Background Remover runs neural foreground segmentation directly inside your browser so you can isolate people, products, logos, or objects without uploading sensitive photos or paying per-image credits. After cutting out the background, refine edges with smoothing, tune brightness and contrast, add subtle drop shadows, inspect with an interactive before/after slider, and export high-resolution transparent or styled PNGs.',
    steps: [
      'Drop or upload any JPG, PNG, or WebP image into the workspace.',
      'Wait a few seconds while the local AI model segments the subject.',
      'Use the Before/After comparison slider to inspect cutout precision.',
      'Keep a transparent background or apply solid colors, gradients, or a custom background image.',
      'Fine-tune edge blur, drop shadow, brightness, and contrast, then download as PNG.',
    ],
    tips: [
      'First run downloads the AI segmentation model into your browser cache; subsequent images process much faster.',
      'Add 1–2px of edge smoothing if the subject has fine hair against a high-contrast background.',
      'Use transparent export for logos, stickers, and e-commerce product thumbnails.',
    ],
    useCases: ['E-commerce Product Shots', 'Profile & ID Photos', 'Marketing Graphics', 'Transparent Stickers'],
    faqs: [
      {
        question: 'Is there a daily limit or watermark on exports?',
        answer:
          'No limits and no watermarks. Because processing runs on your own CPU/GPU inside the browser, you can process as many images as you want at full quality.',
      },
      {
        question: 'Can I replace the removed background with another photo or gradient?',
        answer:
          'Yes. You can export with a transparent background or immediately apply preset solid colors, studio gradients, or upload your own custom backdrop image.',
      },
      {
        question: 'Why does the first image take a few seconds longer?',
        answer:
          'On the very first run, your browser fetches the AI model weights. After that, the weights are cached locally for faster cutouts.',
      },
    ],
    relatedSlugs: ['passport-photo', 'image-to-pdf', 'text-extractor'],
  },
  {
    slug: 'pdf-merge',
    name: 'Merge PDFs',
    shortName: 'Merge PDFs',
    category: 'PDF & Printing',
    color: 'purple',
    icon: 'files',
    cardDescription:
      'Combine multiple PDF files into a single document. Fast, secure, and client-side only.',
    tagline:
      'Combine multiple PDF documents into a single file. Reorder files cleanly with zero server uploads.',
    seoTitle: 'Merge PDF Files Online Free — Combine & Reorder PDFs Privately',
    seoDescription:
      'Combine multiple PDF files into one document directly in your browser. Reorder files up or down before merging. Fast, unlimited, and 100% private.',
    keywords:
      'merge pdf online, combine pdf files, pdf joiner, concatenate pdf, merge documents free, private pdf merger',
    overview:
      'Merge PDFs lets you bundle invoices, contracts, scanned pages, and reports into a single unified PDF in seconds. Unlike cloud PDF sites that limit file counts or upload private paperwork to third-party servers, everything executes locally via pdf-lib—keeping confidential documents strictly on your machine.',
    steps: [
      'Select or drag and drop two or more PDF files into the upload zone.',
      'Use "+ Add more" if you want to append additional PDFs.',
      'Use the up and down arrow controls to arrange the exact document order.',
      'Click "Merge PDFs" and download your combined PDF file.',
    ],
    tips: [
      'Place your cover sheet or summary page at the top of the list before merging.',
      'Need to sign the combined packet afterwards? Open the downloaded file in E-Sign PDF.',
    ],
    useCases: ['Report Assembly', 'Invoice Packets', 'Job Application Portfolios', 'Document Archiving'],
    faqs: [
      {
        question: 'Is there a file size or file count limit?',
        answer:
          'There are no artificial server limits. Performance depends only on your device memory since merging happens locally in your browser.',
      },
      {
        question: 'Does merging compress or reduce PDF quality?',
        answer:
          'No. Pages are copied directly at their original vector and image fidelity without recompression.',
      },
    ],
    relatedSlugs: ['pdf-sign', 'invoice-duplicator', 'image-to-pdf'],
  },
  {
    slug: 'pdf-sign',
    name: 'E-Sign PDF',
    shortName: 'E-Sign PDF',
    category: 'PDF & Printing',
    color: 'green',
    icon: 'pen',
    cardDescription:
      'Sign your PDF documents. Draw, type, or upload your signature.',
    tagline:
      'Draw, type with calligraphic fonts, or upload your signature, drag it onto any PDF page, and download the signed PDF.',
    seoTitle: 'E-Sign PDF Online Free — Draw, Type or Upload Signature in Browser',
    seoDescription:
      'Sign PDF documents online without printing or uploading files. Draw your signature, pick an elegant cursive font, or upload a signature image, then position and resize on any page.',
    keywords:
      'e-sign pdf, sign pdf online free, digital signature pdf, draw signature on pdf, type signature pdf, private pdf signer',
    overview:
      'Skip printing, signing with a pen, and scanning back in. E-Sign PDF renders your PDF right inside the browser, lets you create a signature by drawing, typing with curated handwriting fonts (Dancing Script, Great Vibes, Sacramento), or uploading a PNG, and lets you drag and resize the signature onto the exact page and spot before embedding it into the PDF.',
    steps: [
      'Upload the PDF document you want to sign.',
      'Create a signature using Draw, Type (handwriting fonts), or Upload Image.',
      'Navigate to the target page in the PDF preview.',
      'Drag your signature onto the signature line and adjust its size with the slider.',
      'Click "Sign & Download" to embed the signature and save the signed PDF.',
    ],
    tips: [
      'Use a touchscreen, trackpad, or stylus in Draw mode for the cleanest signature strokes.',
      'Uploading a PNG signature with a transparent background blends naturally over dark or colored form lines.',
    ],
    useCases: ['NDAs & Contracts', 'Offer Letters', 'Consent & Permission Forms', 'Tax & Application Forms'],
    faqs: [
      {
        question: 'Are my PDFs or signatures stored anywhere?',
        answer:
          'Never. Both PDF rendering (pdf.js) and signature embedding (pdf-lib) run strictly inside your browser session.',
      },
      {
        question: 'Can I sign a multi-page PDF on a specific page?',
        answer:
          'Yes. Use the page navigation controls above the document preview to jump to any page before placing and applying your signature.',
      },
    ],
    relatedSlugs: ['pdf-merge', 'invoice-duplicator', 'text-extractor'],
  },
  {
    slug: 'image-to-pdf',
    name: 'Image to PDF',
    shortName: 'Image to PDF',
    category: 'PDF & Printing',
    color: 'orange',
    icon: 'image',
    cardDescription:
      'Convert images to PDF. Support for JPG and PNG.',
    tagline:
      'Convert one or multiple JPG and PNG images into a clean, single multi-page PDF document.',
    seoTitle: 'Image to PDF Converter Online Free — JPG & PNG to PDF in Browser',
    seoDescription:
      'Convert JPG and PNG photos or scans into a single PDF document directly in your browser. Reorder images easily with zero server uploads or watermarks.',
    keywords:
      'image to pdf, jpg to pdf, png to pdf, convert photos to pdf, batch image to pdf, free online pdf converter',
    overview:
      'Image to PDF packages scanned receipts, smartphone document photos, certificates, and illustrations into a single portable PDF. Drag and drop multiple JPG or PNG files, arrange their page order with visual thumbnails, and download a crisp PDF with zero upload wait times.',
    steps: [
      'Upload one or more JPG or PNG images using the drop zone.',
      'Use the up/down controls on the thumbnail list to order your pages.',
      'Add more images anytime before converting.',
      'Click "Convert to PDF" and download the finished document.',
    ],
    tips: [
      'Crop glare and crooked borders from smartphone scans before converting for a cleaner document.',
      'If you have an existing PDF you want to append these images to, convert images to PDF first and then use Merge PDFs.',
    ],
    useCases: ['Scanned Receipts', 'Photo Portfolios', 'ID & Certificate Copies', 'Homework & Notes Submissions'],
    faqs: [
      {
        question: 'Which image formats are supported?',
        answer:
          'JPG/JPEG and PNG images are natively embedded into the generated PDF at full quality.',
      },
      {
        question: 'Can I reorder pages before generating the PDF?',
        answer:
          'Yes. Each uploaded image shows a thumbnail preview with move-up, move-down, and remove controls.',
      },
    ],
    relatedSlugs: ['pdf-merge', 'text-extractor', 'passport-photo'],
  },
  {
    slug: 'google-doc-to-markdown',
    name: 'Google Doc to Markdown',
    shortName: 'Google Doc to Markdown',
    category: 'Productivity',
    color: 'indigo',
    icon: 'clipboard-paste',
    cardDescription:
      'Convert Google Doc rich text to Markdown and HTML. Perfect for preserving formatting when pasting to Samsung Notes.',
    tagline:
      'Paste rich text from Google Docs and convert it instantly into clean Markdown and formatted HTML.',
    seoTitle: 'Google Doc to Markdown & HTML Converter — Clean Rich Text Formatting',
    seoDescription:
      'Convert copied Google Docs rich text into clean Markdown or HTML while preserving headings, bold, italics, links, and nested lists. Great for Samsung Notes, Notion, and blogs.',
    keywords:
      'google docs to markdown, rich text to markdown, gdocs to md, samsung notes formatting, html to markdown, clean markdown converter',
    overview:
      'Copying from Google Docs into Markdown editors, developer docs, or note apps like Samsung Notes often breaks bold text, strips lists, or carries messy inline CSS spans. This converter parses clipboard HTML using custom Turndown rules tailored specifically for Google Docs quirks, giving you editable Markdown alongside live rendered HTML you can copy with one click.',
    steps: [
      'Select and copy your formatted text directly inside Google Docs (Ctrl+C / Cmd+C).',
      'Click the paste area and paste (Ctrl+V / Cmd+V) to extract clipboard rich HTML.',
      'Switch between Code, Preview, or Split view to inspect or tweak the Markdown.',
      'Copy either clean Markdown syntax or rendered rich HTML for apps like Samsung Notes.',
    ],
    tips: [
      'Use "Copy Formatted Preview" when pasting into rich-text apps like Samsung Notes or email clients.',
      'Use "Copy Markdown" for GitHub READMEs, Astro/Jekyll blogs, Obsidian, or Notion.',
    ],
    useCases: ['Samsung Notes Pasting', 'Blog Publishing', 'Technical Documentation', 'Markdown Knowledge Bases'],
    faqs: [
      {
        question: 'Why does normal copy-paste from Google Docs lose formatting?',
        answer:
          'Google Docs wraps bold and italic styles inside generic <span> tags with inline CSS rather than semantic <strong> or <em> tags. This tool detects those Google Docs span styles and maps them to clean Markdown.',
      },
      {
        question: 'Does it preserve numbered and bulleted lists?',
        answer:
          'Yes. Custom list rules preserve ordered numbers, nested indentation, and bullet points.',
      },
    ],
    relatedSlugs: ['text-extractor', 'pdf-merge', 'pdf-sign'],
  },
  {
    slug: 'text-extractor',
    name: 'Text Extractor (OCR)',
    shortName: 'Text Extractor (OCR)',
    category: 'Productivity',
    color: 'teal',
    icon: 'scan-text',
    cardDescription:
      'Extract text from images and PDFs. Perfect for cheques, receipts, and documents.',
    tagline:
      'Run local Optical Character Recognition (OCR) on images and multi-page PDFs to turn scans into editable text.',
    seoTitle: 'Free Online OCR Text Extractor — Extract Text from Images & PDFs',
    seoDescription:
      'Extract editable text from JPG, PNG images and scanned PDFs using browser-side Tesseract OCR. Ideal for receipts, bank cheques, notes, and printed forms without uploading files.',
    keywords:
      'ocr online free, text extractor, image to text, pdf to text ocr, scan to text, extract text from cheque, browser ocr',
    overview:
      'Text Extractor (OCR) converts photographs of documents, scanned PDFs, receipts, and cheques into selectable, editable text using Tesseract.js inside your browser. For multi-page PDFs, each page is rendered at high resolution via pdf.js and processed sequentially with live per-page progress tracking—without ever uploading confidential paperwork.',
    steps: [
      'Upload an image (JPG, PNG) or a scanned PDF file.',
      'Click "Extract Text" to start local OCR analysis.',
      'Track live recognition progress per page.',
      'Edit the recognized text inline, copy it to your clipboard, or download it as a .txt file.',
    ],
    tips: [
      'Use bright, even lighting and keep pages flat without skew for significantly higher OCR accuracy.',
      'Crop out surrounding desk clutter before scanning small receipts or cheques.',
    ],
    useCases: ['Bank Cheques', 'Expense Receipts', 'Scanned PDFs', 'Printed Forms & Notes'],
    faqs: [
      {
        question: 'Can it extract text from multi-page scanned PDFs?',
        answer:
          'Yes. Every page in the PDF is rendered at 2x scale in your browser and processed through OCR, returning page-labeled text you can copy or download.',
      },
      {
        question: 'Are scanned receipts or cheques uploaded for OCR?',
        answer:
          'No. Tesseract.js runs inside WebAssembly directly in your browser tab, so sensitive account numbers and receipts stay private.',
      },
    ],
    relatedSlugs: ['image-to-pdf', 'google-doc-to-markdown', 'pdf-sign'],
  },
  {
    slug: "csv-to-labels",
    name: "CSV to Sticker Labels",
    shortName: "CSV Labels",
    category: "PDF & Printing",
    color: "orange",
    icon: "tag",
    cardDescription:
      "Convert CSV or pasted lists into print-ready A4 sticker label sheets (3x8, 2x5, 4x10, or custom) and export PNG or PDF.",
    tagline:
      "Upload a CSV or paste label rows, choose an A4 sticker grid plan, customize typography, and export PNG or multi-page PDF sheets.",
    seoTitle: "Free CSV to Sticker Labels Generator — Print A4 Address & Product Labels",
    seoDescription:
      "Turn CSV contact lists or product SKUs into print-ready 3x8, 2x5, or 4x10 A4 sticker label sheets directly in your browser. Export high-DPI PNG or multi-page PDF.",
    keywords:
      "csv to labels, sticker label generator, a4 address labels pdf, print mailing labels from csv, 24 labels per page a4",
    overview:
      "CSV to Sticker Labels converts spreadsheets or pasted address lines into crisp 300-DPI A4 sticker sheets. Pick from standard 3x8 (24 labels), 2x5 (10 shipping labels), or 4x10 (40 compact labels) presets—or configure your own custom grid, font size, colors, and cut guides without uploading contact data.",
    steps: [
      "Upload a .csv file or switch to the Edit / Paste Text tab to enter label lines manually.",
      "Select a Sheet Grid Plan (3x8, 2x5, 4x10, or custom columns and rows).",
      "Customize font style, font size, text color, column gap, and cut-guide borders.",
      "Preview every A4 page and export as PNG or a multi-page print-ready PDF.",
    ],
    tips: [
      `Enable "Skip first row" when your CSV includes column headers like Name, Address, Phone.`,
      "Use the 2x5 shipping preset for large parcel labels and 3x8 or 4x10 for mailing stickers.",
    ],
    useCases: ["Mailing Address Stickers", "Shipping Parcel Labels", "Product & Box Tags", "Event Name Badges"],
    faqs: [
      {
        question: "How many labels fit on one A4 page?",
        answer:
          "You can pick 24 labels (3x8), 10 shipping labels (2x5), 40 compact labels (4x10), or define any custom column and row count. Extra rows automatically flow onto additional PDF pages.",
      },
      {
        question: "Is my CSV contact list uploaded anywhere?",
        answer:
          "No. CSV parsing, canvas rendering, and PDF generation run 100% locally inside your browser.",
      },
    ],
    relatedSlugs: ["invoice-duplicator", "image-to-pdf", "id-card-generator"],
  },
  {
    slug: "id-card-generator",
    name: "ID Card & Poster Studio",
    shortName: "ID Card Studio",
    category: "Image & Photo",
    color: "indigo",
    icon: "id-card",
    cardDescription:
      "Design event badges, staff ID cards, or social story posters with portrait cropping, theme plans, and custom backgrounds.",
    tagline:
      "Select a badge or poster plan, upload and crop a portrait, customize colors or backgrounds, and export crisp PNG or JPG cards.",
    seoTitle: "Free Online ID Card & Event Badge Maker — Custom Portrait & Templates",
    seoDescription:
      "Create event delegate badges, staff ID cards, and social story posters in your browser. Crop portraits cleanly, choose theme colors or custom backgrounds, and download PNG or JPG.",
    keywords:
      "id card generator, event badge maker, delegate pass creator, staff id card online, portrait poster maker",
    overview:
      "ID Card & Poster Studio lets organizers, teams, and creators produce branded event badges, staff ID cards, and social frames in seconds. Pick a preset layout size, crop your portrait with zoom and rotation controls, customize colors and text—or upload your own template background—completely offline.",
    steps: [
      "Choose a Card / Poster Plan (Event Badge, Corporate ID, Social Story, or Square Post).",
      "Select an accent theme and photo shape (Rounded, Circle, or Square), or upload a custom background.",
      "Upload a portrait and frame it using the interactive zoom and rotation cropper.",
      "Customize organization, role tag, name, and subtitle, then download as PNG or JPG.",
    ],
    tips: [
      "Use Circle shape on Square or Corporate ID layouts for a clean modern profile look.",
      "Upload your own PNG background graphic if your event already has custom artwork.",
    ],
    useCases: ["Conference Delegate Badges", "Employee & Student IDs", "Event Social Frames", "Speaker Announcements"],
    faqs: [
      {
        question: "Can I use my own background template image?",
        answer:
          `Yes. Click "Optional: Upload Custom Background" to overlay your cropped portrait and text onto your own template artwork.`,
      },
      {
        question: "Are uploaded portraits sent to any server?",
        answer:
          "No. Image cropping and canvas compositing happen locally in your browser.",
      },
    ],
    relatedSlugs: ["passport-photo", "background-remover", "csv-to-labels"],
  }
];

export function getToolBySlug(slug) {
  return TOOLS.find((t) => t.slug === slug);
}

export function getRelatedTools(tool) {
  if (!tool?.relatedSlugs) return [];
  return tool.relatedSlugs.map((slug) => getToolBySlug(slug)).filter(Boolean);
}
