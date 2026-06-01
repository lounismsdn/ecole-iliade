const fs = require('fs');
const pdf = require('pdf-parse');

const pdfPath = 'c:\\Users\\msdnl\\Desktop\\laformatik\\Registre_General_Etudiants_ILIADE.pdf';

let dataBuffer = fs.readFileSync(pdfPath);

pdf(dataBuffer).then(function(data) {
    fs.writeFileSync('c:\\Users\\msdnl\\Desktop\\laformatik\\pdf_text.txt', data.text);
    console.log("PDF parsed successfully!");
    console.log(data.text.substring(0, 1000));
}).catch(err => {
    console.error("Error parsing PDF:", err);
});
