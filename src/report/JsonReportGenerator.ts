import fs from 'fs';
import path from 'path';

export class JsonReportGenerator{
    public generate(
        data: unknown,
        outputPath: string
    ):void{
        const outputDir = path.dirname(outputPath);

        if(!fs.existsSync(outputDir)){
            fs.mkdirSync(outputDir, {recursive: true})
        }

        fs.writeFileSync(
            outputPath,
            JSON.stringify(data, null, 2),
            "utf-8"
        );

        console.log(`✅ JSON Report saved to ${outputPath}`);

    }        
}