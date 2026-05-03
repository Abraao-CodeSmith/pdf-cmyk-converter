const { exec } = require('child_process');
const fs = require('fs');
const path = require('path');

let arquivo = process.argv[2];
if(!arquivo){
    console.log('📄 Digite o nome do arquivo PDF:');
    process.stdin.once('data', (data)=>{
        arquivo = data.toString().trim();
        if(fs.existsSync(arquivo)) converter(arquivo);
        else console.log('❌ Arquivo não encontrado');
    });
}else if(fs.existsSync(arquivo)){
    converter(arquivo);
}else{
    console.log('❌ Arquivo não encontrado');
}

function converter(entrada){
    const pastaAtual = process.cwd();
    const saida = path.join(pastaAtual, `compativelCdr_${path.basename(entrada)}`);

    console.log(`Convertendo ${entrada}...`);

    const gsPath = path.join(__dirname, '..', 'bin', 'windows', 'gswin64c.exe');
    if(!fs.existsSync(gsPath)) return console.log('❌ Ghostscript não encontrado');

    exec(`"${gsPath}" \
        -dSAFER \
        -dBATCH \
        -dNOPAUSE \
        -sDEVICE=pdfwrite \
        -sColorConversionStrategy=CMYK \
        -sProcessColorModel=DeviceCMYK \
        -dOverrideICC=true \
        -dTextBlackPt=1 \
        -dPDFSETTINGS=/prepress \
        -sOutputFile="${saida}" "${entrada}"      
        `, (error)=>{
            if(error){
               console.log('❌ Erro:', error.message);
            }else{
                if(fs.existsSync(saida)){
                    const stats = fs.statSync(saida);
                    const tamanho = (stats.size / 1024).toFixed(2);
                    console.log(`✅ Convertido!\n📁 Local: ${saida}\n Tamanho: ${tamanho}KB`)
                }else{
                    console.log(`❌ Falha: Arquivo não foi criado. Verifique se o PDF não está corrompido.`);
                }
            }
        });
}