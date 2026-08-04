import { readRequirement } from "../utils/fileReader";
import { saveOutput } from "../utils/fileWriter";
import { IGenerator } from "../interfaces/IGenerator";

export class RequirementProcessor{
    async process(
        inputPath:string,
        outputPath:string,
        generator: IGenerator
    ){
        const requirement = await readRequirement(inputPath);

        const output = await generator.generate(requirement);

        await saveOutput(outputPath, output);
    }
}

