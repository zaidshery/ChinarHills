import Link from "next/link";
import type { Prisma } from "@/generated/prisma/client";
import { getPrismaClient } from "@/lib/prisma";
import { requireAdminPage } from "@/lib/admin/authorization";

const leadStatuses = ["NEW", "CONTACTED", "SITE_VISIT_BOOKED", "FOLLOW_UP", "CONVERTED", "LOST"] as const;
const leadSources = ["WEBSITE_HOME", "WEBSITE_CONTACT"] as const;

export default async function AdminLeadsPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  await requireAdminPage("leads:view");
  const params = await searchParams;
  const search = params.search?.trim().slice(0, 80) ?? "";
  const status = leadStatuses.includes(params.status as typeof leadStatuses[number]) ? params.status as typeof leadStatuses[number] : undefined;
  const source = leadSources.includes(params.source as typeof leadSources[number]) ? params.source as typeof leadSources[number] : undefined;
  const where: Prisma.LeadWhereInput = {
    ...(search ? { OR: [{ name: { contains: search, mode: "insensitive" } }, { phone: { contains: search } }] } : {}),
    ...(status ? { status } : {}),
    ...(source ? { source } : {}),
  };
  const leads = await getPrismaClient().lead.findMany({ where, orderBy: { createdAt: params.sort === "oldest" ? "asc" : "desc" }, take: 250 });
  const exportQuery = new URLSearchParams(Object.entries({ search, status, source }).filter((entry): entry is [string, string] => Boolean(entry[1]))).toString();

  return <main className="p-5 sm:p-7 lg:p-9"><div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-chinar-red">Enquiries</p><h1 className="mt-2 text-4xl text-primary-navy">Lead Management</h1></div><a href={`/admin/leads/export${exportQuery ? `?${exportQuery}` : ""}`} className="inline-flex min-h-11 items-center justify-center rounded-lg border border-accent-gold px-4 text-sm font-semibold text-primary-navy">Export CSV</a></div><form className="mt-6 grid gap-3 rounded-2xl border border-mist-grey bg-white p-4 sm:grid-cols-5"><input name="search" defaultValue={search} placeholder="Name or phone" className="min-h-11 rounded-lg border border-mist-grey px-3 sm:col-span-2" /><select name="status" defaultValue={status ?? ""} className="min-h-11 rounded-lg border border-mist-grey px-3"><option value="">All statuses</option>{leadStatuses.map((value) => <option key={value}>{value}</option>)}</select><select name="source" defaultValue={source ?? ""} className="min-h-11 rounded-lg border border-mist-grey px-3"><option value="">All sources</option>{leadSources.map((value) => <option key={value}>{value}</option>)}</select><button className="min-h-11 rounded-lg bg-primary-navy px-4 text-sm font-semibold text-white">Apply filters</button></form><div className="mt-6 overflow-x-auto rounded-2xl border border-mist-grey bg-white"><table className="w-full min-w-[880px] text-left text-sm"><thead className="bg-primary-navy text-white"><tr>{["Created", "Name", "Phone", "Plot", "Source", "Status", ""].map((label) => <th key={label} className="px-4 py-3 font-semibold">{label}</th>)}</tr></thead><tbody>{leads.map((lead) => <tr key={lead.id} className="border-t border-mist-grey"><td className="px-4 py-3">{lead.createdAt.toLocaleDateString("en-IN")}</td><td className="px-4 py-3 font-semibold text-primary-navy">{lead.name}</td><td className="px-4 py-3">{lead.phone}</td><td className="px-4 py-3">{lead.plotSizeSqFt} sq.ft</td><td className="px-4 py-3">{lead.source}</td><td className="px-4 py-3">{lead.status}</td><td className="px-4 py-3"><Link href={`/admin/leads/${lead.id}`} className="font-semibold text-chinar-red">View</Link></td></tr>)}</tbody></table>{!leads.length ? <p className="p-6 text-sm text-charcoal/65">No leads match these filters.</p> : null}</div></main>;
}
