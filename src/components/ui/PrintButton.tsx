"use client";

import { buttonClass } from "./button";
import { Icon } from "./Icon";

export function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className={buttonClass("secondary")}>
      <Icon name="print" />
      Print or save as PDF
    </button>
  );
}
