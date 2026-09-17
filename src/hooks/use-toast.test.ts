import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { act, renderHook } from "@testing-library/react";
import { reducer, useToast, toast } from "./use-toast";

type State = ReturnType<typeof reducer>;

const emptyState: State = { toasts: [] };

const makeToast = (id: string) => ({
  id,
  open: true,
  title: `toast-${id}`,
});

describe("use-toast reducer", () => {
  it("ADD_TOAST prepends the toast", () => {
    const next = reducer(emptyState, {
      type: "ADD_TOAST",
      toast: makeToast("1"),
    });
    expect(next.toasts).toHaveLength(1);
    expect(next.toasts[0].id).toBe("1");
  });

  it("ADD_TOAST respects the toast limit of 1", () => {
    const withOne = reducer(emptyState, {
      type: "ADD_TOAST",
      toast: makeToast("1"),
    });
    const withTwo = reducer(withOne, {
      type: "ADD_TOAST",
      toast: makeToast("2"),
    });
    expect(withTwo.toasts).toHaveLength(1);
    expect(withTwo.toasts[0].id).toBe("2");
  });

  it("UPDATE_TOAST merges fields into the matching toast", () => {
    const withOne = reducer(emptyState, {
      type: "ADD_TOAST",
      toast: makeToast("1"),
    });
    const updated = reducer(withOne, {
      type: "UPDATE_TOAST",
      toast: { id: "1", title: "updated" },
    });
    expect(updated.toasts[0].title).toBe("updated");
  });

  it("UPDATE_TOAST leaves non-matching toasts untouched", () => {
    const withOne = reducer(emptyState, {
      type: "ADD_TOAST",
      toast: makeToast("1"),
    });
    const updated = reducer(withOne, {
      type: "UPDATE_TOAST",
      toast: { id: "does-not-exist", title: "nope" },
    });
    expect(updated.toasts[0].title).toBe("toast-1");
  });

  it("DISMISS_TOAST sets open=false for the given id", () => {
    const withOne = reducer(emptyState, {
      type: "ADD_TOAST",
      toast: makeToast("1"),
    });
    const dismissed = reducer(withOne, {
      type: "DISMISS_TOAST",
      toastId: "1",
    });
    expect(dismissed.toasts[0].open).toBe(false);
  });

  it("DISMISS_TOAST without id closes all toasts", () => {
    const withOne = reducer(emptyState, {
      type: "ADD_TOAST",
      toast: makeToast("1"),
    });
    const dismissed = reducer(withOne, { type: "DISMISS_TOAST" });
    expect(dismissed.toasts.every((t) => t.open === false)).toBe(true);
  });

  it("REMOVE_TOAST removes the matching toast", () => {
    const withOne = reducer(emptyState, {
      type: "ADD_TOAST",
      toast: makeToast("1"),
    });
    const removed = reducer(withOne, {
      type: "REMOVE_TOAST",
      toastId: "1",
    });
    expect(removed.toasts).toHaveLength(0);
  });

  it("REMOVE_TOAST without id clears all toasts", () => {
    const withOne = reducer(emptyState, {
      type: "ADD_TOAST",
      toast: makeToast("1"),
    });
    const removed = reducer(withOne, { type: "REMOVE_TOAST" });
    expect(removed.toasts).toHaveLength(0);
  });
});

describe("useToast / toast", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    act(() => {
      vi.runOnlyPendingTimers();
    });
    vi.useRealTimers();
  });

  it("adds a toast and exposes it through the hook", () => {
    const { result } = renderHook(() => useToast());

    act(() => {
      toast({ title: "Hello" });
    });

    expect(result.current.toasts).toHaveLength(1);
    expect(result.current.toasts[0].title).toBe("Hello");
    expect(result.current.toasts[0].open).toBe(true);
  });

  it("returns an id, dismiss and update handle from toast()", () => {
    let handle: ReturnType<typeof toast> | undefined;
    const { result } = renderHook(() => useToast());

    act(() => {
      handle = toast({ title: "Initial" });
    });

    expect(handle?.id).toBeTruthy();

    act(() => {
      handle?.update({
        id: handle.id,
        title: "Changed",
      });
    });
    expect(result.current.toasts[0].title).toBe("Changed");

    act(() => {
      handle?.dismiss();
    });
    expect(result.current.toasts[0].open).toBe(false);
  });

  it("dismiss() from the hook closes the toast", () => {
    const { result } = renderHook(() => useToast());

    act(() => {
      toast({ title: "Bye" });
    });
    act(() => {
      result.current.dismiss(result.current.toasts[0].id);
    });

    expect(result.current.toasts[0].open).toBe(false);
  });
});
