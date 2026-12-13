import type { ComponentProps } from "react";

export function NewTabLink(props: ComponentProps<"a">) {
  return <a {...props} target="_blank" rel="noopener noreferrer" title="Opens in a new tab" />;
}
