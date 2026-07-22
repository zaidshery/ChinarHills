import Link from "next/link";
import { Filter, MapPin, Plus, Search } from "lucide-react";
import type { Prisma } from "@/generated/prisma/client";
import { getPrismaClient } from "@/lib/prisma";
import { requireAdminPage } from "@/lib/admin/authorization";
import { createPlotAction } from "@/server/actions/admin-cms";

const statuses = ["AVAILABLE", "HOLD", "BOOKED", "SOLD"] as const;

function getPlotBadgeClass(status: string) {
  switch (status) {
    case "AVAILABLE":
      return "bg-emerald-50 text-emerald-700 border-emerald-300 font-bold";
    case "HOLD":
      return "bg-amber-50 text-amber-800 border-amber-300 font-bold";
    case "BOOKED":
      return "bg-purple-50 text-purple-700 border-purple-200";
    case "SOLD":
      return "bg-gray-100 text-gray-600 border-gray-200";
    default:
      return "bg-gray-50 text-gray-700 border-gray-200";
  }
}

export default async function AdminPlotsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  await requireAdminPage("plots:manage");
  const params = await searchParams;
  const search = params.search?.trim().slice(0, 50) ?? "";
  const block = params.block?.trim().slice(0, 50) ?? "";
  const status = statuses.includes(params.status as typeof statuses[number])
    ? (params.status as typeof statuses[number])
    : undefined;

  const where: Prisma.PlotWhereInput = {
    ...(search ? { plotNumber: { contains: search, mode: "insensitive" } } : {}),
    ...(block ? { block: { equals: block, mode: "insensitive" } } : {}),
    ...(status ? { status } : {}),
  };

  const db = getPrismaClient();
  const [plots, blocks] = await Promise.all([
    db.plot.findMany({
      where,
      orderBy: [{ block: "asc" }, { plotNumber: "asc" }],
      take: 500,
    }),
    db.plot.findMany({
      distinct: ["block"],
      select: { block: true },
      orderBy: { block: "asc" },
    }),
  ]);

  return (
    <main className="p-6 lg:p-8 space-y-6">
      {/* Page Header */}
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-chinar-red">Township Inventory</p>
        <h1 className="mt-1 font-heading text-3xl sm:text-4xl font-bold text-primary-navy">
          Plot Management
        </h1>
        <p className="mt-1 text-sm text-charcoal/70">
          Manage 105.5 Acres township plot availability, sizing, facing, and status.
        </p>
      </div>

      {/* Add Plot Form */}
      <form action={createPlotAction} className="rounded-2xl border border-mist-grey bg-white p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex items-center gap-2 border-b border-mist-grey/60 pb-3">
          <Plus className="size-5 text-accent-gold" />
          <h2 className="font-heading text-xl font-bold text-primary-navy">Add New Plot</h2>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="text-xs font-bold text-primary-navy block mb-1">Plot Number *</label>
            <input
              name="plotNumber"
              required
              maxLength={50}
              placeholder="e.g. A-101"
              className="w-full min-h-11 rounded-xl border border-mist-grey px-3.5 text-sm outline-none focus:border-accent-gold"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-primary-navy block mb-1">Block / Sector *</label>
            <input
              name="block"
              required
              maxLength={50}
              placeholder="e.g. Block A"
              className="w-full min-h-11 rounded-xl border border-mist-grey px-3.5 text-sm outline-none focus:border-accent-gold"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-primary-navy block mb-1">Size (sq.ft) *</label>
            <select name="sizeSqFt" className="w-full min-h-11 rounded-xl border border-mist-grey px-3.5 text-sm outline-none focus:border-accent-gold">
              {[1000, 1500, 1800].map((size) => (
                <option key={size} value={size}>
                  {size} sq.ft
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-bold text-primary-navy block mb-1">Facing</label>
            <input
              name="facing"
              maxLength={50}
              placeholder="e.g. East / North-East"
              className="w-full min-h-11 rounded-xl border border-mist-grey px-3.5 text-sm outline-none focus:border-accent-gold"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-primary-navy block mb-1">Price (₹)</label>
            <input
              name="price"
              inputMode="decimal"
              placeholder="e.g. 2500000"
              className="w-full min-h-11 rounded-xl border border-mist-grey px-3.5 text-sm outline-none focus:border-accent-gold"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-primary-navy block mb-1">Initial Status</label>
            <select name="status" className="w-full min-h-11 rounded-xl border border-mist-grey px-3.5 text-sm outline-none focus:border-accent-gold">
              {statuses.map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="text-xs font-bold text-primary-navy block mb-1">Notes</label>
            <input
              name="notes"
              maxLength={4000}
              placeholder="Optional plot specifications or remarks..."
              className="w-full min-h-11 rounded-xl border border-mist-grey px-3.5 text-sm outline-none focus:border-accent-gold"
            />
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary-navy px-6 text-sm font-semibold text-white shadow-xs hover:bg-primary-navy/90"
          >
            <span>Save Plot to Inventory</span>
          </button>
        </div>
      </form>

      {/* Filter Bar */}
      <form className="grid gap-3 rounded-2xl border border-mist-grey bg-white p-4 shadow-xs sm:grid-cols-4 items-center">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-charcoal/40" />
          <input
            name="search"
            defaultValue={search}
            placeholder="Plot Number"
            className="w-full min-h-11 rounded-xl border border-mist-grey pl-10 pr-3.5 text-sm outline-none focus:border-accent-gold"
          />
        </div>

        <select
          name="block"
          defaultValue={block}
          className="min-h-11 rounded-xl border border-mist-grey px-3.5 text-sm outline-none focus:border-accent-gold"
        >
          <option value="">All Blocks</option>
          {blocks.map((item) => (
            <option key={item.block} value={item.block}>
              {item.block}
            </option>
          ))}
        </select>

        <select
          name="status"
          defaultValue={status ?? ""}
          className="min-h-11 rounded-xl border border-mist-grey px-3.5 text-sm outline-none focus:border-accent-gold"
        >
          <option value="">All Statuses</option>
          {statuses.map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>

        <button
          type="submit"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-accent-gold bg-white px-4 text-sm font-semibold text-primary-navy hover:bg-accent-gold/10"
        >
          <Filter className="size-4 text-accent-gold" />
          <span>Filter Inventory</span>
        </button>
      </form>

      {/* Plot Table */}
      <div className="overflow-hidden rounded-2xl border border-mist-grey bg-white shadow-xs">
        <table className="w-full text-left text-sm">
          <thead className="bg-primary-navy text-white text-xs uppercase tracking-wider">
            <tr>
              <th className="px-5 py-3.5 font-bold">Plot #</th>
              <th className="px-5 py-3.5 font-bold">Block</th>
              <th className="px-5 py-3.5 font-bold">Size</th>
              <th className="px-5 py-3.5 font-bold">Facing</th>
              <th className="px-5 py-3.5 font-bold">Price</th>
              <th className="px-5 py-3.5 font-bold">Status</th>
              <th className="px-5 py-3.5 font-bold text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-mist-grey/60">
            {plots.map((plot) => (
              <tr key={plot.id} className="transition-colors hover:bg-gray-50/60">
                <td className="px-5 py-4 font-bold text-primary-navy flex items-center gap-1.5">
                  <MapPin className="size-3.5 text-accent-gold" />
                  <span>{plot.plotNumber}</span>
                </td>
                <td className="px-5 py-4 font-semibold text-charcoal">{plot.block}</td>
                <td className="px-5 py-4 font-medium text-charcoal">{plot.sizeSqFt} sq.ft</td>
                <td className="px-5 py-4 text-xs text-charcoal/70">{plot.facing || "—"}</td>
                <td className="px-5 py-4 font-bold text-primary-navy">
                  {plot.price ? `₹${Number(plot.price).toLocaleString("en-IN")}` : "Contact for Price"}
                </td>
                <td className="px-5 py-4">
                  <span
                    className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${getPlotBadgeClass(
                      plot.status
                    )}`}
                  >
                    {plot.status}
                  </span>
                </td>
                <td className="px-5 py-4 text-right">
                  <Link
                    href={`/admin/plots/${plot.id}`}
                    className="font-bold text-chinar-red hover:underline text-xs"
                  >
                    Edit Plot →
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {!plots.length ? (
          <div className="p-12 text-center">
            <p className="text-sm font-semibold text-charcoal/60">No plots match the selected inventory filters.</p>
          </div>
        ) : null}
      </div>
    </main>
  );
}
