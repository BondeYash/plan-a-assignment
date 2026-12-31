import { clinic } from "@/data/clinic";

/** The mark is a lowercase "n" for Nilanjana that is also a smiling tooth. */
export function Logo() {
  return (
    <span className="group flex items-center gap-2.5 text-lg leading-none font-extrabold tracking-tight sm:text-xl">
      <svg
        viewBox="0 0 64 64"
        aria-hidden="true"
        className="size-10 shrink-0 transition-transform duration-500 ease-spring group-hover:-rotate-12"
      >
        <path
          className="fill-deep"
          d="M8 16C8 8 14 4 20 7c5 2.5 8 2.5 13 0C45 2 57 9 57 25v24c0 5-4 9-8.5 9S40 54 40 49V38c0-5-3-8-7.5-8S25 33 25 38v11c0 5-4 9-8.5 9S8 54 8 49z"
        />
        <path
          className="fill-none stroke-enamel"
          strokeWidth="4.5"
          strokeLinecap="round"
          d="M21 19c5 7 17 7 22 0"
        />
      </svg>
      <span>
        {clinic.doctor}&apos;s
        <br />
        Dental Care
      </span>
    </span>
  );
}
