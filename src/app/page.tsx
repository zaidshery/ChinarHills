import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { siteContent } from "@/data/site-content";

export default function Home() {
  return (
    <main className="min-h-screen px-6 py-8 md:px-10">
      <section className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-5xl flex-col justify-center">
        <div className="mb-8 h-px w-24 bg-accent" />
        <p className="mb-4 font-body text-sm font-semibold uppercase tracking-[0.18em] text-chinar-red">
          {siteContent.brandLine}
        </p>
        <h1 className="max-w-4xl text-5xl leading-tight md:text-7xl">
          {siteContent.projectArea} of Premium Township Living
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-8 text-foreground md:text-lg">
          A clean project foundation is ready for the Chinar Hills website and
          CMS. Full homepage sections, lead capture, admin, auth, and CMS work
          belong to later phases.
        </p>

        <Card className="mt-10 max-w-2xl border-mist-grey bg-card shadow-sm">
          <CardHeader>
            <CardTitle>Phase 1 Foundation</CardTitle>
            <CardDescription>
              Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui,
              Prisma placeholder, and DigitalOcean Spaces placeholder.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-3">
            <Button>Project Ready</Button>
            <Button variant="outline">Brand Tokens Added</Button>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
