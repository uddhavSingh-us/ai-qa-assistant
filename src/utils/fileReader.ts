import fs from 'fs/promises';


export async function readRequirement(path:string):Promise<string>{
    return await fs.readFile(path, "utf-8");
}