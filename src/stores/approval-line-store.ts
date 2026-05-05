"use client";

import { create } from "zustand";

import type { ApprovalLine, ApprovalRole, OrgUser, SavedApprovalLine } from "@/features/approval-line/types";

const emptyApprovalLine: ApprovalLine = {
  reference: [],
  reviewer: [],
  approver: []
};

type ApprovalLineState = {
  draft: ApprovalLine;
  savedLines: SavedApprovalLine[];
  addUser: (user: OrgUser, role: ApprovalRole) => void;
  removeUser: (role: ApprovalRole, userId: string) => void;
  clearDraft: () => void;
  saveDraft: () => SavedApprovalLine | null;
  removeSavedLine: (id: string) => void;
  clearSavedLines: () => void;
};

export const useApprovalLineStore = create<ApprovalLineState>((set, get) => ({
  draft: emptyApprovalLine,
  savedLines: [],
  addUser: (user, role) =>
    set((state) => {
      const draft = removeUserFromAllRoles(state.draft, user.id);

      return {
        draft: {
          ...draft,
          [role]: [...draft[role], user]
        }
      };
    }),
  removeUser: (role, userId) =>
    set((state) => ({
      draft: {
        ...state.draft,
        [role]: state.draft[role].filter((user) => user.id !== userId)
      }
    })),
  clearDraft: () => set({ draft: emptyApprovalLine }),
  saveDraft: () => {
    const draft = get().draft;
    const total = Object.values(draft).flat().length;

    if (total === 0) {
      return null;
    }

    const savedLine: SavedApprovalLine = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      ...draft
    };

    set((state) => ({
      savedLines: [savedLine, ...state.savedLines],
      draft: emptyApprovalLine
    }));

    return savedLine;
  },
  removeSavedLine: (id) =>
    set((state) => ({
      savedLines: state.savedLines.filter((line) => line.id !== id)
    })),
  clearSavedLines: () => set({ savedLines: [] })
}));

function removeUserFromAllRoles(line: ApprovalLine, userId: string): ApprovalLine {
  return {
    reference: line.reference.filter((user) => user.id !== userId),
    reviewer: line.reviewer.filter((user) => user.id !== userId),
    approver: line.approver.filter((user) => user.id !== userId)
  };
}
