import { exec } from "child_process";
import { promisify } from "util";

const execAsync = promisify(exec);

export class PlaywrightExecutor {

    async execute(): Promise<boolean> {

        try {

            console.log("\n====================================");
            console.log(" Running Playwright Tests...");
            console.log("====================================\n");

            await execAsync(
                "npx playwright test",
                {
                    maxBuffer: 1024 * 1024 * 20
                }
            );

            console.log("\n Playwright Execution Completed.\n");

            return true;

        } catch (error: any) {

            console.log("\n Playwright finished with failing tests.");

            /*
             Playwright throws an error when tests fail.
             That's expected.

             We still want the JSON report.

             So return false instead of crashing.
            */

            return false;
        }
    }
}