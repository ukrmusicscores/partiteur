import { type Score, type InsertScore, type Video, type InsertVideo, type News, type InsertNews } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Scores
  getScores(): Promise<Score[]>;
  getScoresByCategory(category: string): Promise<Score[]>;
  getScore(id: string): Promise<Score | undefined>;
  createScore(score: InsertScore): Promise<Score>;
  searchScores(query: string): Promise<Score[]>;
  
  // Videos
  getVideos(): Promise<Video[]>;
  getVideo(id: string): Promise<Video | undefined>;
  createVideo(video: InsertVideo): Promise<Video>;
  
  // News
  getNews(): Promise<News[]>;
  getNewsItem(id: string): Promise<News | undefined>;
  createNewsItem(news: InsertNews): Promise<News>;
}

export class MemStorage implements IStorage {
  private scores: Map<string, Score>;
  private videos: Map<string, Video>;
  private news: Map<string, News>;

  constructor() {
    this.scores = new Map();
    this.videos = new Map();
    this.news = new Map();
    this.seedData();
  }

  private seedData() {
    // Sample scores data
    const sampleScores: Score[] = [
      {
        id: "1",
        title: "Щедрик (Carol of the Bells)",
        composer: "Микола Леонтович",
        category: "folk",
        voicing: "SATB",
        rating: 5,
        views: 15420,
        imageUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=240",
        pdfUrl: "/scores/schedryk.pdf",
        description: "Традиційна українська колядка в обробці Миколи Леонтовича",
        difficulty: "intermediate",
        createdAt: new Date()
      },
      {
        id: "2",
        title: "Державний гімн України",
        composer: "Михайло Вербицький",
        category: "composers",
        voicing: "SATB",
        rating: 5,
        views: 12350,
        imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=240",
        pdfUrl: "/scores/anthem.pdf",
        description: "Державний гімн України",
        difficulty: "beginner",
        createdAt: new Date()
      },
      {
        id: "3",
        title: "Ой у лузі червона калина",
        composer: "Народна пісня",
        category: "folk",
        voicing: "SATB",
        rating: 5,
        views: 9876,
        imageUrl: "https://images.unsplash.com/photo-1465189684280-6a8fa9b19a7a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=240",
        pdfUrl: "/scores/kalyna.pdf",
        description: "Українська народна пісня",
        difficulty: "intermediate",
        createdAt: new Date()
      },
      {
        id: "4",
        title: "Боже великий, єдиний",
        composer: "Олександр Кошиць",
        category: "spiritual",
        voicing: "SATB",
        rating: 5,
        views: 7654,
        imageUrl: "https://pixabay.com/get/ga4b7955d9ad8b220b2fa0fdde83126d08f4d5f3470491c71705502588822981f860f8f9539e54dec13fec91d670dd2391ef18e997ebffedb4b40cf384fc29a14_1280.jpg",
        pdfUrl: "/scores/bozhe-velykyi.pdf",
        description: "Духовна музика Олександра Кошиця",
        difficulty: "advanced",
        createdAt: new Date()
      },
      {
        id: "5",
        title: "Дивлюсь я на небо",
        composer: "Платон Майборода",
        category: "composers",
        voicing: "SATB",
        rating: 5,
        views: 11200,
        imageUrl: "https://pixabay.com/get/g9f805f1ecdc53f41bd6f11195a5c1a2f591b5a01991c973bfc6cbdf8d82a431502d75094fc13574a6c1a21c005084cc51c8c41a38905deb6112031d18498c39c_1280.jpg",
        pdfUrl: "/scores/dyvlyus-ya.pdf",
        description: "Вокально-симфонічна поема",
        difficulty: "intermediate",
        createdAt: new Date()
      }
    ];

    // Sample videos data
    const sampleVideos: Video[] = [
      {
        id: "1",
        title: "Виконання \"Щедрика\"",
        performer: "Національний академічний хор України",
        duration: "5:23",
        videoUrl: "/videos/schedryk-performance.mp4",
        thumbnailUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=225",
        scoreId: "1",
        views: 25430,
        createdAt: new Date()
      },
      {
        id: "2",
        title: "Гімн України з оркестром",
        performer: "Київський камерний хор",
        duration: "3:47",
        videoUrl: "/videos/anthem-orchestra.mp4",
        thumbnailUrl: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=225",
        scoreId: "2",
        views: 15200,
        createdAt: new Date()
      },
      {
        id: "3",
        title: "Майстер-клас з хорового диригування",
        performer: "Професор Анатолій Авдієвський",
        duration: "12:15",
        videoUrl: "/videos/masterclass.mp4",
        thumbnailUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=225",
        scoreId: null,
        views: 8750,
        createdAt: new Date()
      }
    ];

    // Sample news data
    const sampleNews: News[] = [
      {
        id: "1",
        title: "Міжнародний фестиваль хорової музики у Львові",
        excerpt: "Понад 50 хорових колективів з усього світу візьмуть участь у престижному фестивалі...",
        content: "Детальний опис фестивалю хорової музики...",
        category: "festivals",
        imageUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
        publishedAt: new Date("2024-12-15"),
        createdAt: new Date()
      },
      {
        id: "2",
        title: "Нова колекція партитур духовної музики",
        excerpt: "До каталогу додано 25 нових партитур церковної музики українських композиторів...",
        content: "Детальний опис нової колекції...",
        category: "releases",
        imageUrl: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
        publishedAt: new Date("2024-12-12"),
        createdAt: new Date()
      },
      {
        id: "3",
        title: "Онлайн курси хорового диригування",
        excerpt: "Запускаємо серію безкоштовних майстер-класів для молодих диригентів...",
        content: "Детальний опис освітньої програми...",
        category: "education",
        imageUrl: "https://images.unsplash.com/photo-1465189684280-6a8fa9b19a7a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
        publishedAt: new Date("2024-12-10"),
        createdAt: new Date()
      }
    ];

    // Populate maps
    sampleScores.forEach(score => this.scores.set(score.id, score));
    sampleVideos.forEach(video => this.videos.set(video.id, video));
    sampleNews.forEach(newsItem => this.news.set(newsItem.id, newsItem));
  }

  // Score methods
  async getScores(): Promise<Score[]> {
    return Array.from(this.scores.values()).sort((a, b) => b.views - a.views);
  }

  async getScoresByCategory(category: string): Promise<Score[]> {
    return Array.from(this.scores.values())
      .filter(score => score.category === category)
      .sort((a, b) => b.views - a.views);
  }

  async getScore(id: string): Promise<Score | undefined> {
    return this.scores.get(id);
  }

  async createScore(insertScore: InsertScore): Promise<Score> {
    const id = randomUUID();
    const score: Score = { 
      ...insertScore, 
      id,
      views: 0,
      rating: 0,
      description: insertScore.description || null,
      difficulty: insertScore.difficulty || "intermediate",
      createdAt: new Date()
    };
    this.scores.set(id, score);
    return score;
  }

  async searchScores(query: string): Promise<Score[]> {
    const lowercaseQuery = query.toLowerCase();
    return Array.from(this.scores.values()).filter(score =>
      score.title.toLowerCase().includes(lowercaseQuery) ||
      score.composer.toLowerCase().includes(lowercaseQuery)
    );
  }

  // Video methods
  async getVideos(): Promise<Video[]> {
    return Array.from(this.videos.values()).sort((a, b) => b.views - a.views);
  }

  async getVideo(id: string): Promise<Video | undefined> {
    return this.videos.get(id);
  }

  async createVideo(insertVideo: InsertVideo): Promise<Video> {
    const id = randomUUID();
    const video: Video = { 
      ...insertVideo, 
      id,
      views: 0,
      scoreId: insertVideo.scoreId || null,
      createdAt: new Date()
    };
    this.videos.set(id, video);
    return video;
  }

  // News methods
  async getNews(): Promise<News[]> {
    return Array.from(this.news.values()).sort((a, b) => 
      new Date(b.publishedAt || 0).getTime() - new Date(a.publishedAt || 0).getTime()
    );
  }

  async getNewsItem(id: string): Promise<News | undefined> {
    return this.news.get(id);
  }

  async createNewsItem(insertNews: InsertNews): Promise<News> {
    const id = randomUUID();
    const newsItem: News = { 
      ...insertNews, 
      id,
      publishedAt: new Date(),
      createdAt: new Date()
    };
    this.news.set(id, newsItem);
    return newsItem;
  }
}

export const storage = new MemStorage();
