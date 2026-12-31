export type Language = "id" | "en";

export interface Level {
  name: string;
  instructions: { id: string };
  board: string;
  style: Record<string, string>;
  before: string;
  after: string;
  selector?: string;
  classes?: Record<string, string>;
}

export interface QuestionDetail {
  soal: string;
  percobaan: number;
  status: "Benar" | "Belum Selesai";
  jawabanSiswa: string;
  jawabanBenar: string;
}

export interface QuizData {
  score: number;
  correctAnswers: number;
  perQuestionDetails: QuestionDetail[];
}
