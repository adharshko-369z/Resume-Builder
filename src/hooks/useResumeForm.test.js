import { describe, it, expect, vi, afterEach } from "vitest"
import { loadSavedData } from "./useResumeForm"
import { initialFormData } from "../data/formDefaults"

afterEach(() => {
  vi.unstubAllGlobals()   // put the real globals back after each test
})

describe("loadSavedData", () => {
  it("returns the defaults when nothing is saved", () => {
    vi.stubGlobal("localStorage", { getItem: () => null })
    expect(loadSavedData()).toEqual(initialFormData)
  })

  it("returns the defaults when the saved text is broken", () => {
    vi.stubGlobal("localStorage", { getItem: () => "{broken" })
    expect(loadSavedData()).toEqual(initialFormData)
  })

  it("returns the saved data when it is valid", () => {
    const saved = { ...initialFormData, summary: { professionalSummary: "Hello" } }
    vi.stubGlobal("localStorage", { getItem: () => JSON.stringify(saved) })
    expect(loadSavedData()).toEqual(saved)
  })
})