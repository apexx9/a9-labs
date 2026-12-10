import type { ReactNode } from "react";

type Props = { children: ReactNode; className?: string };

export default function SiteWrapper({ children, className = "" }: Props) {
  return <div className={`site-wrapper ${className}`.trim()}>{children}</div>;
}
