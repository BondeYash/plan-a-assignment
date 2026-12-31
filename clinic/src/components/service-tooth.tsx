import type { ReactNode } from "react";

const TOOTH =
  "M20 8c5 0 8 3 12 3s7-3 12-3c8 0 12 6 12 14 0 7-3 11-5 17-2 7-2 17-7 17-5 0-4-14-12-14s-7 14-12 14c-5 0-5-10-7-17-2-6-5-10-5-17C8 14 12 8 20 8z";

/** Only the top of the tooth, for the implant drawing. */
const CROWN =
  "M20 6c5 0 8 3 12 3s7-3 12-3c8 0 12 5 12 12 0 9-5 16-11 16H19C13 34 8 27 8 18 8 11 12 6 20 6z";

/** The detail drawn on top of the tooth for each service id. */
const DETAILS: Record<string, ReactNode> = {
  "check-up": (
    <path className="fill-action" stroke="none" d="M41 14c1 6 3 8 9 9-6 1-8 3-9 9-1-6-3-8-9-9 6-1 8-3 9-9z" />
  ),
  fillings: (
    <path className="fill-action" stroke="none" d="M23 17c4-2 6 1 9 1s6-3 9-1 3 8-1 10-5 1-8 1-5 1-8-1-5-8-1-10z" />
  ),
  "root-canal": (
    <path className="stroke-error" strokeWidth="4" d="M25 24c2 3 12 3 14 0M25 25c0 9-4 16-5 25M39 25c0 9 4 16 5 25" />
  ),
  "braces-aligners": (
    <>
      <path className="stroke-action" d="M2 25h60" />
      <rect className="fill-action" stroke="none" x="25" y="18" width="14" height="14" rx="3" />
    </>
  ),
  implants: (
    <>
      <path className="fill-action" stroke="none" d="M25 38h14l-4 22h-6z" />
      <path className="stroke-soft" strokeWidth="2" d="M24 44l16-2M25 50l14-2M26 56l12-2" />
    </>
  ),
  children: (
    <>
      <circle className="fill-deep" stroke="none" cx="25" cy="22" r="2.5" />
      <circle className="fill-deep" stroke="none" cx="39" cy="22" r="2.5" />
      <path d="M25 29c3 5 11 5 14 0" />
    </>
  ),
};

type ServiceToothProps = { serviceId: string; className?: string };

/** A decorative tooth drawing that shows what each treatment does. */
export function ServiceTooth({ serviceId, className }: ServiceToothProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`stroke-deep ${className ?? ""}`}
    >
      <path className="fill-enamel" d={serviceId === "implants" ? CROWN : TOOTH} />
      {DETAILS[serviceId]}
    </svg>
  );
}
