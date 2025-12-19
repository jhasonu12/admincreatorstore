import { format } from "date-fns";

export function formatDate(dateInput, dateFormat = "MMM d, yyyy") {
  try {
    return format(new Date(dateInput), dateFormat);
  } catch (e) {
    return String(dateInput);
  }
}
