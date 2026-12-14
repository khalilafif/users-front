import { afterEach, describe, expect, it, vi } from "vitest";
import { getUsers } from "./userService";

describe("getUsers", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("fetches and returns the users response", async () => {
    const usersResponse = {
      users: [
        { id: 1, firstName: "Ada", lastName: "Lovelace", email: "ada@example.com" },
      ],
      total: 1,
      skip: 0,
      limit: 20,
    };
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: vi.fn().mockResolvedValue(usersResponse),
    });
    vi.stubGlobal("fetch", fetchMock);

    await expect(getUsers()).resolves.toEqual(usersResponse);
    expect(fetchMock).toHaveBeenCalledWith(
      "https://dummyjson.com/users?select=lastName,email,firstName,id&limit=20"
    );
  });

  it("throws when the response is not successful", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));

    await expect(getUsers()).rejects.toThrow("Failed to fetch users");
  });
});