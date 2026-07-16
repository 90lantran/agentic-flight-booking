import { z } from "zod";

export const SearchRequestSchema = z.object({
  query: z.string().min(1),
});

export const SearchResponseSchema = z.object({
  searchId: z.string(),
  status: z.enum(["queued", "running", "complete", "needs_clarification"]),
  clarificationQuestions: z.array(z.string()),
});

export type SearchRequest = z.infer<typeof SearchRequestSchema>;
export type SearchResponse = z.infer<typeof SearchResponseSchema>;

