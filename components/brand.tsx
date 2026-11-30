export function Brand({ href = "/" }: { href?: string }) {
  return (
    <a className="brand" href={href} aria-label="Vendors.ca">
      <span className="maple" aria-hidden="true" />
      <span>
        Vendors<span className="brand-domain">.ca</span>
      </span>
    </a>
  );
}
