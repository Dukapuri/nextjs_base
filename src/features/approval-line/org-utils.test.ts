import { describe, expect, it } from "vitest";

import { mockOrgTree } from "./mock-org-data";
import { filterOrgUsers, findOrgUser, flattenOrgUsers, toOrgTreeData } from "./org-utils";

describe("org-utils", () => {
  it("flattens users from nested departments", () => {
    expect(flattenOrgUsers(mockOrgTree)).toHaveLength(12);
  });

  it("filters users by name, title, department, or email", () => {
    const users = flattenOrgUsers(mockOrgTree);

    expect(filterOrgUsers(users, "프론트엔드팀").map((user) => user.name)).toEqual(["김하늘", "이도윤"]);
    expect(filterOrgUsers(users, "security")).toEqual([]);
    expect(filterOrgUsers(users, "haneul")).toHaveLength(1);
  });

  it("finds a user by id", () => {
    const users = flattenOrgUsers(mockOrgTree);

    expect(findOrgUser(users, "u-1001")?.name).toBe("김하늘");
    expect(findOrgUser(users, "missing")).toBeNull();
  });

  it("converts departments to antd tree data", () => {
    const treeData = toOrgTreeData(mockOrgTree);

    expect(treeData[0]?.key).toBe("company");
    expect(treeData[0]?.children?.length).toBeGreaterThan(0);
  });
});
