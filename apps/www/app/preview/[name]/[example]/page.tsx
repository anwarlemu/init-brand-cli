import { notFound } from "next/navigation";

import { Alone } from "@www/components/alone";
import { examples } from "@www/lib/examples.generated";
import { findItem, items } from "@www/lib/registry";

export function generateStaticParams() {
  return items.flatMap((i) => i.examples.map((e) => ({ name: i.name, example: e.name })));
}

export const metadata = { robots: { index: false } };

export default async function ExamplePage({ params }: { params: Promise<{ name: string; example: string }> }) {
  const { name, example } = await params;
  const item = findItem(name);
  const Example = examples[name]?.[example];
  const meta = item?.examples.find((e) => e.name === example);
  if (!item || !Example || !meta) notFound();
  return (
    <Alone surface={item.surface} center={meta.center} bleed={meta.bleed}>
      <Example />
    </Alone>
  );
}
