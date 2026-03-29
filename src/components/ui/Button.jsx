export function Button({ href, children, variant = "primary", className = "", download }) {
  const v = variant === "ghost" ? "btn--ghost" : "btn--primary"
  const external = href.startsWith("http")
  return (
    <a
      className={`btn ${v} ${className}`.trim()}
      href={href}
      {...(download != null ? { download } : {})}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  )
}
