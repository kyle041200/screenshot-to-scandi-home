import { z } from "zod";

export const resourceKeySchema = z.enum([
  "tip-self-assessment",
  "enemies-of-learning",
  "beyond-business-diagnostic",
  "four-elements-of-trust",
]);

export const resourceRequestSchema = z.object({
  firstName: z.string().trim().min(1, "Please enter your first name.").max(100, "First name must be under 100 characters."),
  email: z.string().trim().email("Please enter a valid email address.").max(255, "Email must be under 255 characters."),
  resource: resourceKeySchema,
});

export type ResourceKey = z.infer<typeof resourceKeySchema>;
