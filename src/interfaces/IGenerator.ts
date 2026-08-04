/*

This is one of the most important files in the project.

Why?
Because every generator must obey the same contract.

*/

export interface IGenerator {
    generate(input:string):Promise<string>;
}