import { describe, expect, it } from "vitest";
import { bookEditions } from "@/routes/the-book";

describe("Book editions", () => {
  it("offers the Kindle edition for $0.99", () => {
    expect(bookEditions.find(edition => edition.title === "Kindle")?.priceValue).toBe(0.99);
  });

  it("offers the paperback edition for $19.99", () => {
    expect(bookEditions.find(edition => edition.title === "Paperback")?.priceValue).toBe(19.99);
  });
});
