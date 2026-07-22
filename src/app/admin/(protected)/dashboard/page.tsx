import Link from "next/link";
import { ArrowRight, Building, CheckCircle2, Clock, Images, Map, Plus, Sparkles, Users } from "lucide-react";
import { getPrismaClient } from "@/lib/prisma";
import { requireAdminPage, roleHasPermission } from "@/lib/admin/authorization";

export default async function AdminDashboardPage() {
  const user = await requireAdminPage("dashboard:view");
  const db = getPrismaClient();

  const canViewLeads = roleHasPermission(user.role, "leads:view");
  const canManagePlots = roleHasPermission(user.role, "plots:manage");

  const [
    totalLeads,
    newLeads,
    totalPlots,
    availablePlots,
    bookedPlots,
    galleryCount,
    amenitiesCount,
    recentLeads,
  ] = await Promise.all([
    canViewLeads ? db.lead.count() : Promise.resolve(0),
    canViewLeads ? db.lead.count({ where: { status: "NEW" } }) : Promise.resolve(0),
    canManagePlots ? db.plot.count() : Promise.resolve(0),
    canManagePlots ? db.plot.count({ where: { status: "AVAILABLE" } }) : Promise.resolve(0),
    canManagePlots ? db.plot.count({ where: { status: "BOOKED" } }) : Promise.resolve(0),
    db.galleryImage.count(),
    db.amenity.count(),
    canViewLeads
      ? db.lead.findMany({
          orderBy: { createdAt: "desc" },
          take: 5,
        })
      : Promise.resolve([]),
  ]);

  const cards = [
    {
      label: "Total Leads",
      value: totalLeads,
      subtext: `${newLeads} new enquiries pending`,
      icon: Users,
      visible: canViewLeads,
      href: "/admin/leads",
      badgeColor: "bg-chinar-red/10 text-chinar-red",
    },
    {
      label: "Plots Inventory",
      value: totalPlots,
      subtext: `${availablePlots} available, ${bookedPlots} booked`,
      icon: Map,
      visible: canManagePlots,
      href: "/admin/plots",
      badgeColor: "bg-emerald-50 text-emerald-700",
    },
    {
      label: "Gallery Showcase",
      value: galleryCount,
      subtext: "Published township photos",
      icon: Images,
      visible: true,
      href: "/admin/gallery",
      badgeColor: "bg-blue-50 text-blue-700",
    },
    {
      label: "Township Amenities",
      value: amenitiesCount,
      subtext: "Active lifestyle features",
      icon: Sparkles,
      visible: true,
      href: "/admin/amenities",
      badgeColor: "bg-amber-50 text-amber-800",
    },
  ].filter((card) => card.visible);

  return (
    <main className="p-6 lg:p-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-chinar-red">Executive Overview</p>
          <h1 className="mt-1 font-heading text-3xl sm:text-4xl font-bold text-primary-navy">
            Township Dashboard
          </h1>
          <p className="mt-1 text-sm text-charcoal/70">
            Real-time management of Chinar Hills 105.5 Acres plot inventory, enquiries, and media assets.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {canManagePlots ? (
            <Link
              href="/admin/plots"
              className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl bg-primary-navy px-4 text-xs font-semibold text-white shadow-xs hover:bg-primary-navy/90"
            >
              <Plus className="size-4 text-accent-gold" />
              <span>Add Plot</span>
            </Link>
          ) : null}
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              href={card.href}
              className="group relative overflow-hidden rounded-2xl border border-mist-grey bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-accent-gold hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className={`grid size-12 place-items-center rounded-2xl ${card.badgeColor}`}>
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <ArrowRight className="size-4 text-charcoal/30 transition-transform group-hover:translate-x-1 group-hover:text-accent-gold" />
              </div>

              <div className="mt-5">
                <p className="font-heading text-4xl font-bold text-primary-navy">{card.value}</p>
                <p className="mt-1 text-sm font-bold text-charcoal">{card.label}</p>
                <p className="mt-0.5 text-xs text-charcoal/60">{card.subtext}</p>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Secondary Grid: Recent Enquiries & Township Quick Controls */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Lead Activity */}
        {canViewLeads ? (
          <div className="lg:col-span-2 rounded-2xl border border-mist-grey bg-white p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-mist-grey/60 pb-4">
              <div className="flex items-center gap-2">
                <Clock className="size-5 text-chinar-red" />
                <h2 className="font-heading text-xl font-bold text-primary-navy">Recent Enquiries</h2>
              </div>
              <Link href="/admin/leads" className="text-xs font-bold text-chinar-red hover:underline">
                View All Leads →
              </Link>
            </div>

            <div className="divide-y divide-mist-grey/50">
              {recentLeads.map((lead) => (
                <div key={lead.id} className="flex items-center justify-between py-3.5 first:pt-0 last:pb-0">
                  <div>
                    <p className="font-bold text-sm text-primary-navy">{lead.name}</p>
                    <p className="text-xs text-charcoal/60">
                      {lead.phone} • Interested in <span className="font-semibold text-charcoal">{lead.plotSizeSqFt} sq.ft</span>
                    </p>
                  </div>

                  <div className="text-right">
                    <span className="inline-block rounded-full bg-chinar-red/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-chinar-red">
                      {lead.status.replaceAll("_", " ")}
                    </span>
                    <p className="mt-1 text-[10px] text-charcoal/50">
                      {lead.createdAt.toLocaleDateString("en-IN")}
                    </p>
                  </div>
                </div>
              ))}

              {!recentLeads.length ? (
                <p className="py-8 text-center text-xs text-charcoal/60">No recent leads submitted yet.</p>
              ) : null}
            </div>
          </div>
        ) : null}

        {/* Quick Management Shortcuts */}
        <div className="rounded-2xl border border-mist-grey bg-white p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-2 border-b border-mist-grey/60 pb-4">
            <Building className="size-5 text-accent-gold" />
            <h2 className="font-heading text-xl font-bold text-primary-navy">Township Quick Links</h2>
          </div>

          <div className="space-y-2.5">
            <Link
              href="/admin/plots"
              className="flex items-center justify-between rounded-xl border border-mist-grey/70 bg-gray-50/60 p-3.5 text-xs font-bold text-primary-navy transition-all hover:border-accent-gold hover:bg-white"
            >
              <div className="flex items-center gap-2.5">
                <Map className="size-4 text-accent-gold" />
                <span>Plot Inventory Manager</span>
              </div>
              <ArrowRight className="size-3.5 text-charcoal/40" />
            </Link>

            <Link
              href="/admin/gallery"
              className="flex items-center justify-between rounded-xl border border-mist-grey/70 bg-gray-50/60 p-3.5 text-xs font-bold text-primary-navy transition-all hover:border-accent-gold hover:bg-white"
            >
              <div className="flex items-center gap-2.5">
                <Images className="size-4 text-accent-gold" />
                <span>Site Gallery CMS</span>
              </div>
              <ArrowRight className="size-3.5 text-charcoal/40" />
            </Link>

            <Link
              href="/admin/settings"
              className="flex items-center justify-between rounded-xl border border-mist-grey/70 bg-gray-50/60 p-3.5 text-xs font-bold text-primary-navy transition-all hover:border-accent-gold hover:bg-white"
            >
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="size-4 text-accent-gold" />
                <span>Site Settings & SEO</span>
              </div>
              <ArrowRight className="size-3.5 text-charcoal/40" />
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
