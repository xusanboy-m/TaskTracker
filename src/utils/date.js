import { toISODateOffset } from "../constants/tasks";

const UZ_MONTHS = [
  "yanvar",
  "fevral",
  "mart",
  "aprel",
  "may",
  "iyun",
  "iyul",
  "avgust",
  "sentabr",
  "oktabr",
  "noyabr",
  "dekabr",
];

export function formatDueDate(dateStr, status) {
  if (!dateStr) return null;

  const todayStr = toISODateOffset(0);
  const tomorrowStr = toISODateOffset(1);
  const yesterdayStr = toISODateOffset(-1);

  const parts = dateStr.split("-").map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return null;

  const [year, month, day] = parts;
  const formatted = `${day} ${UZ_MONTHS[month - 1] ?? ""}`.trim();
  const isDone = status === "done";

  if (dateStr === todayStr) {
    return { text: `Bugun (${formatted})`, state: isDone ? "done" : "today" };
  }
  if (dateStr === tomorrowStr) {
    return { text: `Ertaga (${formatted})`, state: "upcoming" };
  }
  if (dateStr === yesterdayStr) {
    return { text: `Kecha (${formatted})`, state: isDone ? "done" : "overdue" };
  }
  if (dateStr < todayStr) {
    return { text: `${formatted}, ${year}`, state: isDone ? "done" : "overdue" };
  }
  return { text: `${formatted}, ${year}`, state: "upcoming" };
}
