import { Failure } from "../models/Failure";
import { ClassifiedFailure } from "../models/ClassifiedFailure";
import { FailureCategory } from "../models/FailureCategory";

/*
export class FailureClassifier{
    public classify(failures:Failure[]):ClassifiedFailure[]{
        return failures.map(failure => this.classifyFailure(failure))
    }

    private classifyFailure(failure:Failure):ClassifiedFailure{

        const message = failure.errorMessage.toLocaleLowerCase();

        if(message.includes("getbylabel") ||
           message.includes("locator") ||
           message.includes("locator.fill")
        ){


        return {
            ...failure,
            category: FailureCategory.UNKNOWN,
            confidence:0.98,
            probableCause:"Unable to determine failure cause. "
        };
        }

        if (message.includes("page.goto")) {

        return {
            ...failure,
            category: FailureCategory.NAVIGATION,
            confidence: 0.98,
            probableCause: "Navigation to the application failed."
        };
    }

    if (message.includes("expect")) {

        return {
            ...failure,
            category: FailureCategory.ASSERTION,
            confidence: 0.95,
            probableCause: "Assertion failed because expected and actual values differ."
        };
    }

    if (message.includes("timeout")) {

        return {
            ...failure,
            category: FailureCategory.TIMEOUT,
            confidence: 0.90,
            probableCause: "Operation exceeded the allowed timeout."
        };
    }

    return {
        ...failure,
        category: FailureCategory.UNKNOWN,
        confidence: 0,
        probableCause: "Unable to determine failure cause."
    };
}
}
*/

export class FailureClassifier{
    
    public classify(failures:Failure[]):ClassifiedFailure[]{
        return failures.map(failure=> this.classifyFailure(failure));
    }

    private classifyFailure(failure: Failure):ClassifiedFailure{

        const message = failure.errorMessage.toLocaleLowerCase();

        return (
            this.classifyLocator(failure, message) ??
            this.classifyNavigation(failure, message) ??
            this.classifyAssertion(failure, message) ??
            this.classifyTimeout(failure, message) ??
            this.unknownFailure(failure, message)
        );

    };

    private classifyLocator(
        failure:Failure,
        message:string
    ):ClassifiedFailure | null{
        if(
            message.includes("locator") ||
            message.includes("getbylabel") ||
            message.includes("locator.fill")
        ){
            return {
                ...failure,
                category:FailureCategory.LOCATOR,
                confidence: 0.98,
                probableCause: "Element locator could not be found."
            };
        }

        return null;
    };


    private classifyNavigation(
        failure:Failure,
        message:string
    ):ClassifiedFailure | null{
        if(
            message.includes("page.goto") ||
            message.includes("navigation")
        ){
            return {
                ...failure,
                category:FailureCategory.NAVIGATION,
                confidence:0.97,
                probableCause: "Navigation to application failed."
            };
        }
        return null;
    }
    
    ;
    private classifyAssertion(
        failure:Failure,
        message:string
    ):ClassifiedFailure | null{
         if (message.includes("expect")) {

            return {
                ...failure,
                category: FailureCategory.ASSERTION,
                confidence: 0.96,
                probableCause: "Expected and actual values do not match."
            };
        }

        return null;
    };


    private classifyTimeout(
        failure:Failure,
        message:string
    ):ClassifiedFailure | null{
        if(message.includes("timeout")){
            return {
                ...failure,
                category: FailureCategory.TIMEOUT,
                confidence:0.90,
                probableCause:"execution exeeded the configured timeout."
            };
        }
        return null;
    };


    private unknownFailure(
        failure: Failure,
        message:string
    ):ClassifiedFailure{
        return{
            ...failure,
            category:FailureCategory.UNKNOWN,
            confidence:0,
            probableCause: "Unable to determine failure cause. "
        }
    };



}

