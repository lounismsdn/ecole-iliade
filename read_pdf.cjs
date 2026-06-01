const fs = require('fs');
const pdf = require('pdf-parse');

const pdfPath = 'c:\\Users\\msdnl\\Desktop\\laformatik\\Registre_General_Etudiants_ILIADE.pdf';
let dataBuffer = fs.readFileSync(pdfPath);

async function run() {
    const parser = new pdf.PDFParse({});
    await parser.load(dataBuffer);
    console.log("PDF loaded.");
    const text = await parser.getText();
    fs.writeFileSync('c:\\Users\\msdnl\\Desktop\\laformatik\\pdf_text.txt', text);
    console.log("PDF parsed successfully!");
    console.log("Length:", text.length);
    console.log("Preview:\n", text.substring(0, 1000));
}

run().catch(err => {
    console.error("Error in run:", err);
});
