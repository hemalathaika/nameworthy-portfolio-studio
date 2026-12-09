import { describe, expect, it } from "vitest";
import { validateContact } from "@/components/portfolio/Contact";
const ok = { name: "Jo Doe", email: "jo@x.io", subject: "Hello", message: "A real message here" };
describe("contact validation", () => {
  it("accepts valid input", () => expect(validateContact(ok)).toEqual({}));
  it("rejects bad email", () => expect(validateContact({ ...ok, email: "nope" }).email).toBeDefined());
  it("rejects short message", () => expect(validateContact({ ...ok, message: "hi" }).message).toBeDefined());
});
