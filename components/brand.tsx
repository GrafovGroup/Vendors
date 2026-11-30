export function Brand({ href = "/" }: { href?: string }) {
  return (
    <a className="brand" href={href} aria-label="Vendors.ca">
      <picture>
        <source media="print" srcSet="/brand/wordmark-dark.svg" />
        <img src="/brand/wordmark-light.svg" width={2353} height={430} alt="" />
      </picture>
    </a>
  );
}
