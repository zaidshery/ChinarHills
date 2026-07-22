import Link from "next/link";
import { Download, Filter, Phone, Search, UserCheck } from "lucide-react";
import type { Prisma } from "@/generated/prisma/client";
import { getPrismaClient } from "@/lib/prisma";
import { requireAdminPage } from "@/lib/admin/authorization";

const leadStatuses = ["NEW", "CONTACTED", "SITE_VISIT_BOOKED", "FOLLOW_UP", "CONVERTED", "LOST"] as const;
const leadSources = ["WEBSITE_HOME", "WEBSITE_CONTACT"] as const;

function getStatusBadgeClass(status: string) {
  switch (status) {
    case "NEW":
      return "bg-chinar-red/10 text-chinar-red border-chinar-red/30";
    case "CONTACTED":
      return "bg-blue-50 text-blue-700 border-blue-200";
    case "SITE_VISIT_BOOKED":
      return "bg-amber-50 text-amber-800 border-amber-300 font-bold";
    case "FOLLOW_UP":
      return "bg-purple-50 text-purple-700 border-purple-200";
    case "CONVERTED":
      return "bg-emerald-50 text-emerald-700 border-emerald-300 font-bold";
    case "LOST":
      return "bg-gray-100 text-gray-600 border-gray-200";
    default:
      return "bg-gray-50 text-gray-700 border-gray-200";
  }
}

export default async function AdminLeadsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  await requireAdminPage("leads:view");
  const params = await searchParams;
  const search = params.search?.trim().slice(0, 80) ?? "";
  const status = leadStatuses.includes(params.status as typeof leadStatuses[number])
    ? (params.status as typeof leadStatuses[number])
    : undefined;
  const source = leadSources.includes(params.source as typeof leadSources[number])
    ? (params.source as typeof leadSources[number])
    : undefined;

  const where: Prisma.LeadWhereInput = {
    ...(search ? { OR: [{ name: { contains: search, mode: "insensitive" } }, { phone: { contains: search } }] } : {}),
    ...(status ? { status } : {}),
    ...(source ? { source } : {}),
  };

  const leads = await getPrismaClient().lead.findMany({
    where,
    orderBy: { createdAt: params.sort === "oldest" ? "asc" : "desc" },
    take: 250,
  });

  const exportQuery = new URLSearchParams(
    Object.entries({ search, status, source }).filter((entry): entry is [string, string] => Boolean(entry[1]))
  ).toString();

  return (
    <main className="p-6 lg:p-8 space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-chinar-red">CRM Enquiries</p>
          <h1 className="mt-1 font-heading text-3xl sm:text-4xl font-bold text-primary-navy">
            Lead Management
          </h1>
          <p className="mt-1 text-sm text-charcoal/70">
            Track, filter, and convert township plot enquiries and site visit requests.
          </p>
        </div>

        <a
          href={`/admin/leads/export${exportQuery ? `?${exportQuery}` : ""}`}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-accent-gold bg-white px-5 text-sm font-semibold text-primary-navy shadow-xs transition-all hover:bg-accent-gold/10"
        >
          <Download className="size-4 text-accent-gold" aria-hidden="true" />
          <span>Export CSV</span>
        </a>
      </div>

      {/* Filter Bar */}
      <form className="grid gap-3 rounded-2xl border border-mist-grey bg-white p-4 shadow-xs sm:grid-cols-5 items-center">
        <div className="relative sm:col-span-2">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-charcoal/40" />
          <input
            name="search"
            defaultValue={search}
            placeholder="Search by name or phone number..."
            className="w-full min-h-11 rounded-xl border border-mist-grey pl-10 pr-3.5 text-sm text-charcoal outline-none focus:border-accent-gold focus:ring-1 focus:ring-accent-gold"
          />
        </div>

        <select
          name="status"
          defaultValue={status ?? ""}
          className="min-h-11 rounded-xl border border-mist-grey px-3.5 text-sm text-charcoal outline-none focus:border-accent-gold"
        >
          <option value="">All Statuses</option>
          {leadStatuses.map((value) => (
            <option key={value} value={value}>
              {value.replaceAll("_", " ")}
            </option>
          ))}
        </select>

        <select
          name="source"
          defaultValue={source ?? ""}
          className="min-h-11 rounded-xl border border-mist-grey px-3.5 text-sm text-charcoal outline-none focus:border-accent-gold"
        >
          <option value="">All Sources</option>
          {leadSources.map((value) => (
            <option key={value} value={value}>
              {value.replaceAll("_", " ")}
            </option>
          ))}
        </select>

        <button
          type="submit"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary-navy px-4 text-sm font-semibold text-white shadow-xs transition-all hover:bg-primary-navy/90"
        >
          <Filter className="size-4" aria-hidden="true" />
          <span>Apply Filters</span>
        </button>
      </form>

      {/* Desktop Table View */}
      <div className="hidden md:block overflow-hidden rounded-2xl border border-mist-grey bg-white shadow-xs">
        <table className="w-full text-left text-sm">
          <thead className="bg-primary-navy text-white text-xs uppercase tracking-wider">
            <tr>
              <th className="px-5 py-3.5 font-bold">Created</th>
              <th className="px-5 py-3.5 font-bold">Name</th>
              <th className="px-5 py-3.5 font-bold">Phone</th>
              <th className="px-5 py-3.5 font-bold">Plot Interest</th>
              <th className="px-5 py-3.5 font-bold">Source</th>
              <th className="px-5 py-3.5 font-bold">Status</th>
              <th className="px-5 py-3.5 font-bold text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-mist-grey/60">
            {leads.map((lead) => (
              <tr key={lead.id} className="transition-colors hover:bg-gray-50/60">
                <td className="px-5 py-4 text-charcoal/70 text-xs">
                  {lead.createdAt.toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </td>
                <td className="px-5 py-4 font-bold text-primary-navy">
                  {lead.name}
                </td>
                <td className="px-5 py-4 font-medium text-charcoal">
                  <a
                    href={`tel:${lead.phone}`}
                    className="inline-flex items-center gap-1.5 hover:text-chinar-red hover:underline"
                  >
                    <Phone className="size-3.5 text-accent-gold" />
                    <span>{lead.phone}</span>
                  </a>
                </td>
                <td className="px-5 py-4 font-semibold text-primary-navy">
                  {lead.plotSizeSqFt} sq.ft
                </td>
                <td className="px-5 py-4 text-xs text-charcoal/80">
                  <span className="rounded-md bg-gray-100 px-2 py-1 font-mono">
                    {lead.source}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <span
                    className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${getStatusBadgeClass(
                      lead.status
                    )}`}
                  >
                    {lead.status.replaceAll("_", " ")}
                  </span>
                </td>
                <td className="px-5 py-4 text-right">
                  <Link
                    href={`/admin/leads/${lead.id}`}
                    className="inline-flex items-center gap-1 font-bold text-chinar-red hover:underline text-xs"
                  >
                    <UserCheck className="size-3.5" />
                    <span>Manage</span>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {!leads.length ? (
          <div className="p-12 text-center">
            <p className="text-sm font-semibold text-charcoal/60">No leads match the selected filters.</p>
          </div>
        ) : null}
      </div>

      {/* Mobile Responsive Cards */}
      <div className="space-y-3 md:hidden">
        {leads.map((lead) => (
          <div key={lead.id} className="rounded-2xl border border-mist-grey bg-white p-4 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-charcoal/50">
                {lead.createdAt.toLocaleDateString("en-IN")}
              </span>
              <span
                className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase ${getStatusBadgeClass(
                  lead.status
                )}`}
              >
                {lead.status.replaceAll("_", " ")}
              </span>
            </div>

            <div>
              <p className="font-bold text-primary-navy text-base">{lead.name}</p>
              <a href={`tel:${lead.phone}`} className="text-sm font-semibold text-chinar-red flex items-center gap-1.5 mt-0.5">
                <Phone className="size-3.5" />
                {lead.phone}
              </a>
            </div>

            <div className="flex items-center justify-between border-t border-mist-grey/60 pt-2 text-xs">
              <span className="font-medium text-charcoal">Interest: {lead.plotSizeSqFt} sq.ft</span>
              <Link href={`/admin/leads/${lead.id}`} className="font-bold text-chinar-red underline">
                View CRM Details →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
