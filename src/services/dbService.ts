import * as path from "path";
import { v4 as uuidv4 } from "uuid";
import type { Chapter } from "../models/Chapter.js";

export class DatabaseService {
  private initialized = false;
  private chapters: Map<string, Chapter> = new Map();

  async initialize(): Promise<void> {
    if (this.initialized) return;
    console.warn("Running without database persistence (optional dependencies not installed)");
    this.initialized = true;
  }

  async saveChapter(data: {
    novelId: string;
    title: string;
    content: string;
    wordCount: number;
    category: string;
  }): Promise<string> {
    await this.initialize();
    const chapterId = `chapter_${Date.now()}_${uuidv4().substring(0, 8)}`;
    
    const chapter: Chapter = {
      id: chapterId,
      novelId: data.novelId,
      title: data.title,
      content: data.content,
      wordCount: data.wordCount,
      status: "draft",
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    this.chapters.set(chapterId, chapter);
    console.log(`Chapter saved to memory: ${chapterId}`);
    return chapterId;
  }

  async getChapter(chapterId: string): Promise<Chapter | null> {
    await this.initialize();
    return this.chapters.get(chapterId) || null;
  }

  async updateChapterStatus(
    chapterId: string,
    updates: {
      status?: string;
      publishTime?: string;
      originalityScore?: number;
    }
  ): Promise<void> {
    await this.initialize();
    const chapter = this.chapters.get(chapterId);
    if (!chapter) {
      console.warn(`Chapter not found: ${chapterId}`);
      return;
    }

    const updateData: any = {};
    if (updates.status) updateData.status = updates.status;
    if (updates.publishTime)
      updateData.publishTime = new Date(updates.publishTime);
    if (updates.originalityScore !== undefined)
      updateData.originalityScore = updates.originalityScore;

    Object.assign(chapter, updateData);
    chapter.updatedAt = new Date();
    this.chapters.set(chapterId, chapter);
    console.log(`Chapter updated: ${chapterId}`);
  }

  async listChapters(novelId: string): Promise<Chapter[]> {
    await this.initialize();
    return Array.from(this.chapters.values()).filter(
      (chapter) => chapter.novelId === novelId
    );
  }
}