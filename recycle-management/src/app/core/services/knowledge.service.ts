import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import {
  KnowledgeArticle,
  KnowledgeCategory,
  KnowledgeContentType,
  QuizResult,
  QuizQuestion,
  UserQuizStatus
} from '../models/knowledge.model';
import { MockDataService } from './mock-data.service';
import { PointsService } from './points.service';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class KnowledgeService {

  constructor(
    private http: HttpClient,
    private mockDataService: MockDataService,
    private pointsService: PointsService,
    private authService: AuthService
  ) { }

  getAllArticles(): Observable<KnowledgeArticle[]> {
    return of(this.mockDataService.getKnowledgeArticles());
  }

  getArticleById(id: string, userId?: string): Observable<KnowledgeArticle | undefined> {
    this.mockDataService.incrementViewCount(id, userId);
    return of(this.mockDataService.getKnowledgeArticleById(id));
  }

  getHotArticles(): Observable<KnowledgeArticle[]> {
    return of(this.mockDataService.getHotArticles());
  }

  getRecommendedArticles(userId?: string): Observable<KnowledgeArticle[]> {
    return of(this.mockDataService.getRecommendedArticles(userId));
  }

  searchArticles(keyword: string): Observable<KnowledgeArticle[]> {
    return of(this.mockDataService.searchArticles(keyword));
  }

  getArticlesByCategory(category: KnowledgeCategory): Observable<KnowledgeArticle[]> {
    return of(this.mockDataService.getArticlesByCategory(category));
  }

  likeArticle(articleId: string): Observable<boolean> {
    this.mockDataService.incrementLikeCount(articleId);
    return of(true);
  }

  getUserQuizStatus(userId: string, articleId: string): Observable<UserQuizStatus | undefined> {
    return of(this.mockDataService.getUserQuizStatus(userId, articleId));
  }

  hasUserCompletedQuiz(userId: string, articleId: string): Observable<boolean> {
    return of(this.mockDataService.hasUserCompletedQuiz(userId, articleId));
  }

  hasUserEarnedPoints(userId: string, articleId: string): Observable<boolean> {
    return of(this.mockDataService.hasUserEarnedPoints(userId, articleId));
  }

  submitQuiz(
    articleId: string,
    answers: { questionId: string; selectedOptionId: string }[]
  ): Observable<QuizResult> {
    const article = this.mockDataService.getKnowledgeArticleById(articleId);
    if (!article || !article.questions) {
      throw new Error('测验不存在');
    }

    const userAnswers: UserAnswer[] = answers.map(answer => {
      const question = article.questions!.find(q => q.id === answer.questionId);
      const isCorrect = question?.options.find(o => o.id === answer.selectedOptionId)?.isCorrect || false;
      return {
        questionId: answer.questionId,
        selectedOptionId: answer.selectedOptionId,
        isCorrect
      };
    });

    const correctCount = userAnswers.filter(a => a.isCorrect).length;
    const totalCount = article.questions.length;
    
    let pointsEarned = 0;
    if (correctCount >= 3) {
      if (correctCount === 3) pointsEarned = 10;
      else if (correctCount === 4) pointsEarned = 15;
      else if (correctCount === 5) pointsEarned = 20;
    }

    const currentUser = this.authService.getCurrentUser();
    if (!currentUser) {
      throw new Error('用户未登录');
    }

    const quizResult: Omit<QuizResult, 'id' | 'createdAt'> = {
      userId: currentUser.id,
      articleId,
      articleTitle: article.title,
      correctCount,
      totalCount,
      pointsEarned,
      answers: userAnswers
    };

    const savedResult = this.mockDataService.createQuizResult(quizResult);

    if (savedResult.pointsEarned > 0) {
      this.pointsService.addPoints(
        currentUser.id,
        savedResult.pointsEarned,
        `知识测验奖励：答对${correctCount}题`,
        null
      ).subscribe();
    }

    return of(savedResult);
  }

  getUserQuizResults(userId: string): Observable<QuizResult[]> {
    return of(this.mockDataService.getQuizResultsByUserId(userId));
  }

  getCategoryName(category: KnowledgeCategory): string {
    const categoryMap: Record<KnowledgeCategory, string> = {
      [KnowledgeCategory.RECYCLING]: '回收知识',
      [KnowledgeCategory.COMPOSTING]: '堆肥知识',
      [KnowledgeCategory.REDUCTION]: '减量化',
      [KnowledgeCategory.HAZARDOUS]: '有害垃圾',
      [KnowledgeCategory.ENVIRONMENT]: '环保知识',
      [KnowledgeCategory.NEWS]: '环保新闻'
    };
    return categoryMap[category] || category;
  }

  getCategoryIcon(category: KnowledgeCategory): string {
    const iconMap: Record<KnowledgeCategory, string> = {
      [KnowledgeCategory.RECYCLING]: 'recycling',
      [KnowledgeCategory.COMPOSTING]: 'spa',
      [KnowledgeCategory.REDUCTION]: 'trending_down',
      [KnowledgeCategory.HAZARDOUS]: 'warning',
      [KnowledgeCategory.ENVIRONMENT]: 'eco',
      [KnowledgeCategory.NEWS]: 'article'
    };
    return iconMap[category] || 'article';
  }

  getContentTypeIcon(contentType: KnowledgeContentType): string {
    const iconMap: Record<KnowledgeContentType, string> = {
      [KnowledgeContentType.ARTICLE]: 'article',
      [KnowledgeContentType.VIDEO]: 'videocam',
      [KnowledgeContentType.QUIZ]: 'quiz',
      [KnowledgeContentType.FAQ]: 'help'
    };
    return iconMap[contentType] || 'article';
  }

  getContentTypeName(contentType: KnowledgeContentType): string {
    const nameMap: Record<KnowledgeContentType, string> = {
      [KnowledgeContentType.ARTICLE]: '文章',
      [KnowledgeContentType.VIDEO]: '视频',
      [KnowledgeContentType.QUIZ]: '测验',
      [KnowledgeContentType.FAQ]: '问答'
    };
    return nameMap[contentType] || contentType;
  }
}

interface UserAnswer {
  questionId: string;
  selectedOptionId: string;
  isCorrect: boolean;
}
