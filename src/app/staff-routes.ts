/** One-way compatibility alias; the router supplies paths relative to its basename. */
export function staffAliasTarget(location: {
  pathname: string;
  search: string;
  hash: string;
}) {
  return (
    location.pathname.replace(/^\/admin(?=\/|$)/, "/petugas") +
    location.search +
    location.hash
  );
}
