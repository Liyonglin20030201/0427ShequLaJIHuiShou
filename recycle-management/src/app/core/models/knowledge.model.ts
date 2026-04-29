export enum KnowledgeCategory {
  RECYCLING = 'recycling',
  COMPOSTING = 'composting',
  REDUCTION = 'reduction',
  HAZARDOUS = 'hazardous',
  ENVIRONMENT = 'environment',
  NEWS = 'news'
}

export enum KnowledgeContentType {
  ARTICLE = 'article',
  VIDEO = 'video',
  QUIZ = 'quiz',
  FAQ = 'faq'
}

export interface KnowledgeArticle {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: KnowledgeCategory;
  contentType: KnowledgeContentType;
  coverImage: string;
  author: string;
  viewCount: number;
  likeCount: number;
  isHot: boolean;
  isRecommended: boolean;
  tags: string[];
  videoUrl?: string;
  quizPoints?: number;
  questions?: QuizQuestion[];
  faqItems?: FAQItem[];
  createdAt: Date;
  updatedAt: Date;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: QuizOption[];
  explanation: string;
}

export interface QuizOption {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  isExpanded: boolean;
}

export interface QuizResult {
  id: string;
  userId: string;
  articleId: string;
  articleTitle: string;
  correctCount: number;
  totalCount: number;
  pointsEarned: number;
  answers: UserAnswer[];
  createdAt: Date;
}

export interface UserAnswer {
  questionId: string;
  selectedOptionId: string;
  isCorrect: boolean;
}

export interface UserBrowseHistory {
  id: string;
  userId: string;
  articleId: string;
  category: KnowledgeCategory;
  viewedAt: Date;
  durationSeconds?: number;
}

export interface UserQuizStatus {
  userId: string;
  articleId: string;
  hasCompleted: boolean;
  hasEarnedPoints: boolean;
  lastAttemptAt?: Date;
  bestScore?: number;
  attemptCount: number;
}

export interface UserInterestProfile {
  userId: string;
  categoryPreferences: Map<KnowledgeCategory, number>;
  lastUpdated: Date;
}
