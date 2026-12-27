import DomainIcon from "./DomainIcon";
export function Label({ children }) {
  return (
    <p className="label">
      <span aria-hidden="true" />
      {children}
    </p>
  );
}

export function Heading({ text }) {
  return (
    <>
      {text[0]} <em>{text[1]}</em>
    </>
  );
}
export function PageHeading({ page, description }) {
  return (
    <div className="pageHeading">
      <div className="clanSeal" aria-hidden="true">
        <DomainIcon />
      </div>
      <Label>{page.label}</Label>
      <h1>
        <Heading text={page.heading} />
      </h1>
      {description && <p className="intro">{description}</p>}
    </div>
  );
}
