import { slugOf } from "./helper.js";

export const urlFor = (title) => `/p/${slugOf(title)}`;
