import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import {formatDate, formatDistanceToNowStrict} from 'date-fns'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatRelativeData(from: Date){
  const currentData = new Date();
  if (currentData.getTime() - from.getTime() < 24 * 60 *60 *1000){
    return formatDistanceToNowStrict(from, {addSuffix: true})
  } else {
    if (currentData.getFullYear()  === from.getFullYear()) {
      return formatDate(from, "MM d");
    } else {
      return formatDate(from, "MM d, yyyy");
    }
  }
}
