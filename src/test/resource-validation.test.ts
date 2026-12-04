import { describe, expect, it } from "vitest";
import { resourceRequestSchema } from "@/lib/resource-validation";

const validRequest = {
  firstName: "Alex",
  email: "alex@example.com",
  resource: "tip-self-assessment",
};

describe("Resource request validation", () => {
  it("requires a first name", () => {
    expect(resourceRequestSchema.safeParse({ ...validRequest, firstName: " " }).success).toBe(false);
  });

  it("requires a valid email address", () => {
    expect(resourceRequestSchema.safeParse({ ...validRequest, email: "not-an-email" }).success).toBe(false);
  });

  it("accepts a complete request for one of the four resources", () => {
    expect(resourceRequestSchema.safeParse(validRequest).success).toBe(true);
    expect(resourceRequestSchema.safeParse({ ...validRequest, resource: "another-tool" }).success).toBe(false);
  });
});
