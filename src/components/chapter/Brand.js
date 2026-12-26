import { brand } from "@/content/site";
import Link from "next/link";

export function Mark() {
  return (
    <svg viewBox="0 0 34 60" width="28" height="48" fill="currentColor" aria-hidden="true">
      <path d="M31 1H14a14 14 0 0 0 0 28h16v-8H14a6 6 0 0 1 0-12h17zM2 59V45a15 15 0 0 1 30 0v10h2v4H23V45a6 6 0 0 0-12 0v14z" />
      <path d="M14 13h7v4h-4zM23 13h7l-3 4h-4z" fill="#fff" />
    </svg>
  );
}

export function Brand() {
  return (
    <Link className="brand" href="/">
      <Mark />
      <span>
        {brand.name} <small>{brand.chapter}</small>
      </span>
    </Link>
  );
}

export function Label({ children }) {
  return (
    <p className="label">
      <span aria-hidden="true" />
      {children}
    </p>
  );
}

export function LoadingMark() {
  return (
    <div className="loadingMark" role="status" aria-label={"Loading " + brand.name}>
      <Mark />
      <span>{brand.chapter}</span>
      <i />
    </div>
  );
}
