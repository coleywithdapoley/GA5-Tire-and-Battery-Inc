import { structuredDataGraph } from "@/lib/seo";

export function StructuredData() {
  const graph = structuredDataGraph();

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
