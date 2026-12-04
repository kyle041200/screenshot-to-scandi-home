import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { resourceRequestSchema } from "@/lib/resource-validation";

const freeToolsSchema = z.object({
  firstName: z.string().trim().min(1, "Please enter your first name.").max(100, "First name must be under 100 characters."),
  email: z.string().trim().email("Please enter a valid email address.").max(255, "Email must be under 255 characters."),
});

export const submitFreeToolsAccess = createServerFn({ method: "POST" })
  .inputValidator((input: { firstName: string; email: string }) => freeToolsSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: inserted, error } = await supabaseAdmin
      .from("free_tools_submissions")
      .insert({ first_name: data.firstName, email: data.email })
      .select("id")
      .single();
    if (error) throw new Error("Unable to save your request right now. Please try again.");
    return { ok: true as const, id: inserted.id, firstName: data.firstName };
  });

export const submitResourceRequest = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => resourceRequestSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: inserted, error } = await supabaseAdmin
      .from("free_tools_submissions")
      .insert({ first_name: data.firstName, email: data.email, resource_key: data.resource })
      .select("id")
      .single();
    if (error) throw new Error("Unable to save your request right now. Please try again.");
    return { ok: true as const, id: inserted.id, firstName: data.firstName, resource: data.resource };
  });