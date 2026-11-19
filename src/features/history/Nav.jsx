import React from "react";
import { href } from "../../shared/paths.js";

export default function Nav() {
  return <a href={href("/plans")}>Plans</a>;
}
