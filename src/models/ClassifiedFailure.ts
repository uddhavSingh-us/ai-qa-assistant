import { Failure } from './Failure';
import { FailureCategory } from './FailureCategory';

export interface ClassifiedFailure extends Failure{
    category:FailureCategory;
    confidence: number;
    probableCause: string;
}