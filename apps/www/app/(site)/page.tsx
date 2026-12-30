import Link from "next/link";

import { Ribbon } from "@/react/components/visuals/Ribbon";
import { Button } from "@/react/components/ui/Button";
import { Command, PageBody, Section } from "@www/components/chrome";
import { CLI, INSTALL_COMMAND, REPO, grouped, items, registryName } from "@www/lib/registry";

export default function HomePage() {
  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-edge px-6 pt-64 pb-16 max-sm:px-4 max-sm:pt-76 max-sm:pb-12">
        <div className="absolute inset-x-0 top-0 -z-1 h-full max-sm:h-3/5"><Ribbon route="lead" /></div>
        <h1 className="max-w-180 type-section text-fg">{registryName} design system</h1>
        <p className="mt-5 max-w-140 type-body text-fg-soft">Colors, type, logos, the thread ribbon, stamps and {items.length} components (React and web components) for {registryName} projects, with a CLI to install them and keep projects on brand.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/components">Browse components</Button>
          <Button href="/theme" variant="secondary">See the theme</Button>
        </div>
      </section>
      <PageBody className="max-w-250">
        <Section title="Install the CLI" description="Run these once in the project folder. init adds the stylesheet, fonts and instructions for coding agents.">
          <div className="grid gap-2">
            <Command command={INSTALL_COMMAND} />
            <Command command={`${CLI} init`} />
          </div>
        </Section>
        <Section title="Add components" description="React projects get React files. Other projects get web components.">
          <div className="grid gap-2">
            <Command command={`${CLI} add button site-header hero`} />
            <Command command={`${CLI} view hero`} />
          </div>
        </Section>
        <Section title="Make graphics" description="Social posts, ads, slides, print files and the ribbon as stills or loops.">
          <div className="grid gap-2">
            <Command command={`${CLI} illustrate ribbon --theme light`} />
            <Command command={`${CLI} image post-statement --headline "..." --body "..."`} />
          </div>
        </Section>
        <Section title="For agents" description="Lists every command, template, component and token as JSON.">
          <Command command={`${CLI} manifest --json`} />
        </Section>
        {grouped.map((g) => (
          <Section key={g.id} title={g.label}>
            <ul className="grid grid-cols-[repeat(auto-fill,minmax(15rem,1fr))] gap-3">
              {g.items.map((i) => (
                <li key={i.name}>
                  <Link href={`/components/${i.name}`} className="grid h-full content-start gap-2 relative plate-container rim-edge paper-surface-raised p-5 transition-[background-color] duration-160 ease-standard hover:paper-surface-hover">
                    <span className="type-heading-4">{i.title}</span>
                    <span className="line-clamp-3 type-ui text-fg-muted">{i.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Section>
        ))}
        <p className="type-caption text-fg-faint">
          Source: <a href={REPO} className="underline decoration-edge-strong underline-offset-4 transition-[text-decoration-color] duration-160 ease-standard hover:decoration-fg">{REPO.replace("https://", "")}</a>
        </p>
      </PageBody>
    </>
  );
}
