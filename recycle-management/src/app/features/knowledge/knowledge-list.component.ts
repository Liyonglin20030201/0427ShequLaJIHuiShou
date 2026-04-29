import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { debounceTime, distinctUntilChanged, Subject } from 'rxjs';
import { KnowledgeArticle, KnowledgeCategory, KnowledgeContentType } from '../../core/models/knowledge.model';
import { KnowledgeService } from '../../core/services/knowledge.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-knowledge-list',
  templateUrl: './knowledge-list.component.html',
  styleUrls: ['./knowledge-list.component.css']
})
export class KnowledgeListComponent implements OnInit {
  articles: KnowledgeArticle[] = [];
  hotArticles: KnowledgeArticle[] = [];
  recommendedArticles: KnowledgeArticle[] = [];
  searchKeyword = '';
  selectedCategory: KnowledgeCategory | null = null;
  categories = Object.values(KnowledgeCategory);
  searchSubject = new Subject<string>();
  isLoading = false;
  currentUserId: string | null = null;

  constructor(
    private knowledgeService: KnowledgeService,
    private router: Router,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    const currentUser = this.authService.getCurrentUser();
    this.currentUserId = currentUser?.id || null;

    this.loadHotArticles();
    this.loadRecommendedArticles();
    this.loadAllArticles();

    this.searchSubject.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe(keyword => {
      this.performSearch(keyword);
    });
  }

  loadHotArticles(): void {
    this.knowledgeService.getHotArticles().subscribe({
      next: (articles) => {
        this.hotArticles = articles;
      }
    });
  }

  loadRecommendedArticles(): void {
    this.knowledgeService.getRecommendedArticles(this.currentUserId || undefined).subscribe({
      next: (articles) => {
        this.recommendedArticles = articles;
      }
    });
  }

  loadAllArticles(): void {
    this.isLoading = true;
    this.knowledgeService.getAllArticles().subscribe({
      next: (articles) => {
        this.articles = articles;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  onSearchInput(): void {
    this.searchSubject.next(this.searchKeyword);
  }

  performSearch(keyword: string): void {
    this.isLoading = true;
    if (keyword.trim()) {
      this.knowledgeService.searchArticles(keyword).subscribe({
        next: (articles) => {
          this.articles = articles;
          this.isLoading = false;
        }
      });
    } else {
      this.loadAllArticles();
    }
  }

  filterByCategory(category: KnowledgeCategory | null): void {
    this.selectedCategory = category;
    this.isLoading = true;
    
    if (category) {
      this.knowledgeService.getArticlesByCategory(category).subscribe({
        next: (articles) => {
          this.articles = articles;
          this.isLoading = false;
        }
      });
    } else {
      this.loadAllArticles();
    }
  }

  goToDetail(articleId: string): void {
    this.router.navigate(['/knowledge', articleId]);
  }

  likeArticle(article: KnowledgeArticle, event: Event): void {
    event.stopPropagation();
    this.knowledgeService.likeArticle(article.id).subscribe({
      next: () => {
        article.likeCount++;
      }
    });
  }

  getCategoryName(category: KnowledgeCategory): string {
    return this.knowledgeService.getCategoryName(category);
  }

  getCategoryIcon(category: KnowledgeCategory): string {
    return this.knowledgeService.getCategoryIcon(category);
  }

  getContentTypeName(contentType: KnowledgeContentType): string {
    return this.knowledgeService.getContentTypeName(contentType);
  }

  getContentTypeIcon(contentType: KnowledgeContentType): string {
    return this.knowledgeService.getContentTypeIcon(contentType);
  }

  isQuiz(article: KnowledgeArticle): boolean {
    return article.contentType === KnowledgeContentType.QUIZ;
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('zh-CN');
  }
}
