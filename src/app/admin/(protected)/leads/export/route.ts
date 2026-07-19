import type { Prisma } from "@/generated/prisma/client";
import { AdminAuthenticationError, AdminAuthorizationError, requireAdminPermission } from "@/lib/admin/authorization";
import { getPrismaClient } from "@/lib/prisma";

function csv(value: unknown) {
  let text = String(value ?? "").replaceAll('"', '""');
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return `"${text}"`;
}

export async function GET(request: Request) {
  try { await requireAdminPermission("leads:export"); } catch (error) {
    if (error instanceof AdminAuthenticationError) return new Response("Unauthorized", { status: 401 });
    if (error instanceof AdminAuthorizationError) return new Response("Forbidden", { status: 403 });
    return new Response("Admin storage unavailable", { status: 503 });
  }
  const url = new URL(request.url);
  const search = url.searchParams.get("search")?.trim().slice(0, 80) ?? "";
  const status = url.searchParams.get("status");
  const source = url.searchParams.get("source");
  const where: Prisma.LeadWhereInput = {
    ...(search ? { OR: [{ name: { contains: search, mode: "insensitive" } }, { phone: { contains: search } }] } : {}),
    ...(["NEW", "CONTACTED", "SITE_VISIT_BOOKED", "FOLLOW_UP", "CONVERTED", "LOST"].includes(status ?? "") ? { status: status as Prisma.EnumLeadStatusFilter["equals"] } : {}),
    ...(["WEBSITE_HOME", "WEBSITE_CONTACT"].includes(source ?? "") ? { source: source as Prisma.EnumLeadSourceFilter["equals"] } : {}),
  };
  const leads = await getPrismaClient().lead.findMany({ where, orderBy: { createdAt: "desc" }, take: 5000 });
  const header = ["Created", "Name", "Phone", "Email", "Enquiry Type", "Plot Size", "Visit Date", "Source", "Status", "Message", "Admin Notes"];
  const rows = leads.map((lead) => [lead.createdAt.toISOString(), lead.name, lead.phone, lead.email, lead.enquiryType, lead.plotSizeSqFt, lead.preferredVisitDate?.toISOString().slice(0, 10), lead.source, lead.status, lead.message, lead.adminNotes]);
  const body = [header, ...rows].map((row) => row.map(csv).join(",")).join("\r\n");
  return new Response(`\uFEFF${body}`, { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="chinar-hills-leads-${new Date().toISOString().slice(0, 10)}.csv"`, "Cache-Control": "no-store" } });
}
