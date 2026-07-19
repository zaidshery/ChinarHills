import { Images, Map, Sparkles, Users } from "lucide-react";
import { getPrismaClient } from "@/lib/prisma";
import { requireAdminPage, roleHasPermission } from "@/lib/admin/authorization";

export default async function AdminDashboardPage() {
  const user = await requireAdminPage("dashboard:view");
  const db = getPrismaClient();
  const canViewLeads = roleHasPermission(user.role, "leads:view");
  const canManagePlots = roleHasPermission(user.role, "plots:manage");
  const [leads, plots, gallery, amenities] = await Promise.all([
    canViewLeads ? db.lead.count() : Promise.resolve(0),
    canManagePlots ? db.plot.count() : Promise.resolve(0),
    db.galleryImage.count(),
    db.amenity.count(),
  ]);
  const cards = [
    { label: "Leads", value: leads, icon: Users, visible: canViewLeads },
    { label: "Plots", value: plots, icon: Map, visible: canManagePlots },
    { label: "Gallery items", value: gallery, icon: Images, visible: true },
    { label: "Amenities", value: amenities, icon: Sparkles, visible: true },
  ].filter((card) => card.visible);

  return <main className="p-5 sm:p-7 lg:p-9"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-chinar-red">Admin overview</p><h1 className="mt-2 text-4xl text-primary-navy">Dashboard</h1><p className="mt-2 text-sm text-charcoal/70">Manage project enquiries, inventory and approved website content.</p><div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{cards.map((card) => { const Icon = card.icon; return <article key={card.label} className="rounded-2xl border border-mist-grey bg-white p-5 shadow-sm"><span className="grid size-10 place-items-center rounded-full bg-[#f7f2e8] text-accent-gold"><Icon className="size-5" aria-hidden="true" /></span><p className="mt-4 text-3xl font-semibold text-primary-navy">{card.value}</p><p className="mt-1 text-sm text-charcoal/65">{card.label}</p></article>; })}</div></main>;
}
