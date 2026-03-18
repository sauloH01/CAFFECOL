import { RecommendationsService } from './recommendations.service';
import { QuizRecommendationDto } from './dto/quiz-recommendation.dto';
export declare class RecommendationsController {
    private service;
    constructor(service: RecommendationsService);
    quiz(user: any, dto: QuizRecommendationDto): Promise<any[]>;
    getRecommendations(user: any): Promise<any[]>;
}
