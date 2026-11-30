import clsx from "clsx";
import { ClassValue, twMerge } from "cn";
import { format } from "date-fns";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function toDatetimelocal(date: string) {
  return format(new Date(date), "yyyy-MM-dd'T'HH:mm");
}

export function formatDateTime(date: string) {
  return format(date, "dd MMM yyyy h:mm:ss a");
}

export const usdFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export function splitPascalCase(value: string) {
  return value.replace(/([a-z])([A-Z])/g, "$1 $2");
}

export function debounce<F extends (...args: Parameters<F>) => ReturnType<F>>(
  func: F,
  waitFor: number,
) {
  let timeout: ReturnType<typeof setTimeout>;

  const debounced = (...args: Parameters<F>): void => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), waitFor);
  };

  debounced.cancel = () => clearTimeout(timeout);
  return debounced;
}
