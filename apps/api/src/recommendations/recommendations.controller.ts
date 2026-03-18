import { Controller, Post, Body, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { RecommendationsService } from './recommendations.service';
import { QuizRecommendationDto } from './dto/quiz-recommendation.dto';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@ApiTags('Recommendations')
@Controller('recommendations')
export class RecommendationsController {
  constructor(private service: RecommendationsService) {}

  @Post('quiz')
  @ApiOperation({
    summary: 'Enviar respuestas del quiz y retornar cafés recomendados',
  })
  @ApiResponse({ status: 200, description: 'Recomendaciones generadas' })
  async quiz(@CurrentUser() user: any, @Body() dto: QuizRecommendationDto) {
    if (user?.id) {
      await this.service.saveProfile(user.id, dto);
      return this.service.getRecommendations(user.id);
    }
    return this.service.getRecommendationsByProfile(dto);
  }

  @Get()
  @ApiOperation({
    summary: 'Obtener recomendaciones basadas en perfil guardado',
  })
  @ApiResponse({ status: 200, description: 'Recomendaciones retornadas' })
  async getRecommendations(@CurrentUser() user: any) {
    if (!user?.id) {
      return this.service.getFeaturedRecommendations();
    }
    return this.service.getRecommendations(user.id);
  }
}
