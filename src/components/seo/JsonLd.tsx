interface JsonLdProps {
  data: Record<string, unknown>;
}

/**
 * Server-rendered JSON-LD script element safely escaping `<` characters
 * without relying on dangerouslySetInnerHTML.
 */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script type="application/ld+json">
      {JSON.stringify(data).replace(/</g, "\\u003c")}
    </script>
  );
}
