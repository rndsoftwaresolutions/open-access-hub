import { describe, expect, it, vi } from "vitest";
import { assertAdmin } from "@/lib/admin.functions";

describe("administrator permission checks", () => {
  it("checks the exact user for the admin role before allowing content changes", async () => {
    const rpc = vi.fn().mockResolvedValue({ data: true, error: null });
    const client = { rpc } as never;
    await expect(assertAdmin(client, "admin-user-123")).resolves.toBeUndefined();
    expect(rpc).toHaveBeenCalledWith("has_role", { _user_id: "admin-user-123", _role: "admin" });
  });

  it("rejects a signed-in user who does not have the admin role", async () => {
    const client = { rpc: vi.fn().mockResolvedValue({ data: false, error: null }) } as never;
    await expect(assertAdmin(client, "ordinary-user-456")).rejects.toThrow("Administrator access required");
  });

  it("rejects the change when the role check cannot be verified", async () => {
    const client = { rpc: vi.fn().mockResolvedValue({ data: null, error: { message: "unavailable" } }) } as never;
    await expect(assertAdmin(client, "ordinary-user-789")).rejects.toThrow("Administrator access required");
  });
});
