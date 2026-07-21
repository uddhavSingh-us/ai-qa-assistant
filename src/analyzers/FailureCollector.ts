import * as fs from "fs";
import {Failure } from "../models/Failure";

export class FailureCollector{
    collect(reportPath: string): Failure[]{
        const report = JSON.parse(
            fs.readFileSync(reportPath, "utf-8")
        );

        const failures:Failure[]= [];

        // We'll implement the parsing logic after seeing
        // the actual Playwright JSON structure.
        if(!report.suites){
            return failures;
        }

        report.suites.forEach((suite:any) => {
            this.processSuite(suite, failures);
        });
        return failures;
        
    }


    private processSuite(suite:any,failures:Failure[]){
        if(!suite.specs) return;

        suite.specs.forEach((spec:any)=>{
            this.processSpec(spec, failures);
        })
    }

    private processSpec(spec:any, failures:Failure[]){
        if(!spec.tests) return;

        spec.tests.forEach((test:any) => {
            this.processTest(spec.title, test, failures);
            
        });
    }

    private processTest(
        testName:string,
        test:any,
        failures:Failure[]
    ){
        if(!test.results) return;

        test.results.forEach((result:any) => {
            this.processResult(testName, result, failures);
        });
    };


    private processResult(
        testName:string,
        result:any,
        failures:Failure[]
    ){
        if(result.status !== "failed"){
            return;
        }

        failures.push({
           testName,
           status: "failed",
           errorMessage:result.error?.message ?? "",
           stackTrace: result.error?.stack ?? "",
           file:result.error?.location?.file ?? "",
           line: result.error?.location?.line ?? 0,
           column: result.error?.location?.column ?? 0
        })
    }




}