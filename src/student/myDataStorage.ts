/** Remembers the last ID number on this device so "My data" can open straight away. Demo convenience only. */
const KEY = "oneApply.studentId";

export const rememberStudentId = (nationalId: string): void => {
  try {
    sessionStorage.setItem(KEY, nationalId);
  } catch {
    // Private mode or storage disabled: the student types the number instead.
  }
};

export const recallStudentId = (): string => {
  try {
    return sessionStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
};
