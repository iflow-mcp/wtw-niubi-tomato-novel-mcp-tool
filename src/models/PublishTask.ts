export interface PublishTask {
  id: string;
  chapterId: string;
  novelId: string;
  scheduledTime: Date;
  status: "pending" | "processing" | "completed" | "failed";
  errorMessage?: string;
  createdAt: Date;
  completedAt?: Date;
}