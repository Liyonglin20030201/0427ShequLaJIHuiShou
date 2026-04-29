import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { KnowledgeArticle, KnowledgeContentType, QuizQuestion, QuizOption, FAQItem, UserQuizStatus } from '../../core/models/knowledge.model';
import { KnowledgeService } from '../../core/services/knowledge.service';
import { AuthService } from '../../core/services/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-knowledge-detail',
  templateUrl: './knowledge-detail.component.html',
  styleUrls: ['./knowledge-detail.component.css']
})
export class KnowledgeDetailComponent implements OnInit {
  article!: KnowledgeArticle;
  isLoading = true;
  notFound = false;
  
  currentQuestionIndex = 0;
  selectedAnswers: { [questionId: string]: string } = {};
  isQuizSubmitted = false;
  quizResult: any = null;
  
  currentUserId: string | null = null;
  quizStatus: UserQuizStatus | null = null;
  hasEarnedPoints: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private knowledgeService: KnowledgeService,
    private authService: AuthService,
    private snackBar: MatSnackBar
  ) { }

  ngOnInit(): void {
    const currentUser = this.authService.getCurrentUser();
    this.currentUserId = currentUser?.id || null;

    this.route.paramMap.subscribe(params => {
      const articleId = params.get('id');
      if (articleId) {
        this.loadArticle(articleId);
        if (this.currentUserId) {
          this.loadQuizStatus(articleId);
        }
      }
    });
  }

  loadArticle(id: string): void {
    this.isLoading = true;
    this.knowledgeService.getArticleById(id, this.currentUserId || undefined).subscribe({
      next: (article) => {
        if (article) {
          this.article = article;
          this.currentQuestionIndex = 0;
          this.selectedAnswers = {};
          this.isQuizSubmitted = false;
          this.quizResult = null;
        } else {
          this.notFound = true;
        }
        this.isLoading = false;
      },
      error: () => {
        this.notFound = true;
        this.isLoading = false;
      }
    });
  }

  loadQuizStatus(articleId: string): void {
    if (!this.currentUserId) return;

    this.knowledgeService.getUserQuizStatus(this.currentUserId, articleId).subscribe({
      next: (status) => {
        this.quizStatus = status || null;
        this.hasEarnedPoints = status?.hasEarnedPoints || false;
        if (status?.hasCompleted) {
          this.isQuizSubmitted = true;
        }
      }
    });
  }

  isArticle(): boolean {
    return this.article?.contentType === KnowledgeContentType.ARTICLE;
  }

  isVideo(): boolean {
    return this.article?.contentType === KnowledgeContentType.VIDEO;
  }

  isQuiz(): boolean {
    return this.article?.contentType === KnowledgeContentType.QUIZ;
  }

  isFAQ(): boolean {
    return this.article?.contentType === KnowledgeContentType.FAQ;
  }

  getCategoryName(): string {
    return this.knowledgeService.getCategoryName(this.article?.category);
  }

  getCategoryIcon(): string {
    return this.knowledgeService.getCategoryIcon(this.article?.category);
  }

  goBack(): void {
    this.router.navigate(['/knowledge']);
  }

  likeArticle(): void {
    this.knowledgeService.likeArticle(this.article.id).subscribe({
      next: () => {
        this.article.likeCount++;
        this.snackBar.open('感谢您的点赞！', '关闭', { duration: 2000 });
      }
    });
  }

  selectOption(question: QuizQuestion, option: QuizOption): void {
    if (!this.isQuizSubmitted) {
      this.selectedAnswers[question.id] = option.id;
    }
  }

  isOptionSelected(question: QuizQuestion, option: QuizOption): boolean {
    return this.selectedAnswers[question.id] === option.id;
  }

  canGoNext(): boolean {
    return this.currentQuestionIndex < (this.article?.questions?.length || 0) - 1;
  }

  canGoPrev(): boolean {
    return this.currentQuestionIndex > 0;
  }

  goNext(): void {
    if (this.canGoNext()) {
      this.currentQuestionIndex++;
    }
  }

  goPrev(): void {
    if (this.canGoPrev()) {
      this.currentQuestionIndex--;
    }
  }

  goToQuestion(index: number): void {
    this.currentQuestionIndex = index;
  }

  isQuestionAnswered(index: number): boolean {
    const question = this.article?.questions?.[index];
    return question ? !!this.selectedAnswers[question.id] : false;
  }

  canSubmitQuiz(): boolean {
    if (!this.article?.questions) return false;
    if (this.hasEarnedPoints) return false;
    return this.article.questions.every(q => !!this.selectedAnswers[q.id]);
  }

  submitQuiz(): void {
    if (this.hasEarnedPoints) {
      this.snackBar.open('您已完成过此测验并获得过积分，无法重复领取', '关闭', { duration: 3000 });
      return;
    }

    if (!this.canSubmitQuiz()) {
      this.snackBar.open('请完成所有题目后再提交', '关闭', { duration: 3000 });
      return;
    }

    const answers = Object.entries(this.selectedAnswers).map(([questionId, selectedOptionId]) => ({
      questionId,
      selectedOptionId
    }));

    this.knowledgeService.submitQuiz(this.article.id, answers).subscribe({
      next: (result) => {
        this.isQuizSubmitted = true;
        this.quizResult = result;
        this.hasEarnedPoints = result.pointsEarned > 0;
        this.loadQuizStatus(this.article.id);
        
        if (result.pointsEarned > 0) {
          this.snackBar.open(
            `恭喜！答对${result.correctCount}题，获得${result.pointsEarned}积分！`,
            '关闭',
            { duration: 5000 }
          );
        } else {
          this.snackBar.open(
            `答对${result.correctCount}题，需要答对3题及以上才能获得积分`,
            '关闭',
            { duration: 3000 }
          );
        }
      },
      error: (err) => {
        this.snackBar.open(err.message || '提交失败，请重试', '关闭', { duration: 3000 });
      }
    });
  }

  getCorrectCount(): number {
    return this.quizResult?.correctCount || 0;
  }

  getPointsEarned(): number {
    return this.quizResult?.pointsEarned || 0;
  }

  isCurrentQuestionCorrect(): boolean {
    if (!this.article?.questions || !this.isQuizSubmitted) return false;
    const question = this.article.questions[this.currentQuestionIndex];
    const selectedOptionId = this.selectedAnswers[question.id];
    const selectedOption = question.options.find(o => o.id === selectedOptionId);
    return selectedOption?.isCorrect || false;
  }

  isQuestionCorrectByIndex(index: number): boolean {
    if (!this.article?.questions || !this.isQuizSubmitted) return false;
    const question = this.article.questions[index];
    const selectedOptionId = this.selectedAnswers[question.id];
    const selectedOption = question.options.find(o => o.id === selectedOptionId);
    return selectedOption?.isCorrect || false;
  }

  isOptionCorrect(question: QuizQuestion, option: QuizOption): boolean {
    return this.isQuizSubmitted && option.isCorrect;
  }

  isOptionWrong(question: QuizQuestion, option: QuizOption): boolean {
    return this.isQuizSubmitted && !option.isCorrect && this.selectedAnswers[question.id] === option.id;
  }

  toggleFAQ(faq: FAQItem): void {
    faq.isExpanded = !faq.isExpanded;
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  getOptionLabel(question: QuizQuestion, option: QuizOption): string {
    const index = question.options.indexOf(option);
    return String.fromCharCode(65 + index);
  }

  getAttemptCount(): number {
    return this.quizStatus?.attemptCount || 0;
  }

  getBestScore(): number {
    return this.quizStatus?.bestScore || 0;
  }
}
