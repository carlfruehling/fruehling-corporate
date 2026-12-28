import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { topics } from "@/lib/navigation";

export function Action({
  children,
  href,
  topic,
  secondary = false,
}: {
  children: React.ReactNode;
  href?: string;
  topic?: keyof typeof topics;
  secondary?: boolean;
}) {
  const target = href ?? (topic ? "/contact?anliegen=" + topic : "/contact");
  return (
    <Link
      prefetch={false}
      className={secondary ? "link" : "button"}
      href={target}
    >
      {children}
      <ArrowRight size={20} aria-hidden="true" />
    </Link>
  );
}

export function Facts({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="facts">
      {rows.map(([term, text]) => (
        <div key={term}>
          <dt>{term}</dt>
          <dd>{text}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Steps({
  title,
  rows,
  id,
}: {
  title: string;
  rows: [string, string][];
  id: string;
}) {
  return (
    <section className="wrap block columns steps" id={id}>
      <div>
        <span className="kicker">Ablauf</span>
        <h2>{title}</h2>
      </div>
      <ol>
        {rows.map(([heading, text]) => (
          <li key={heading}>
            <h3>{heading}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Invitation({
  title,
  text,
  action,
}: {
  title: string;
  text: string;
  action: string;
}) {
  return (
    <section className="block dark">
      <div className="wrap columns invite">
        <div>
          <span className="kicker">Kontakt · Carl Frühling</span>
          <h2>{title}</h2>
        </div>
        <div>
          <p>{text}</p>
          <Action>{action}</Action>
        </div>
      </div>
    </section>
  );
}
