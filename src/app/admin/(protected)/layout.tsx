import { AdminHeader } from "@/components/admin/AdminHeader";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { requireAdminPage } from "@/lib/admin/authorization";

export const dynamic = "force-dynamic";

export default async function ProtectedAdminLayout({ children }: { children: React.ReactNode }) {
  const user = await requireAdminPage("dashboard:view");

  return (
    <div className="bg-[#f5f6f8] lg:flex">
      <AdminSidebar role={user.role} />
      <div className="min-w-0 flex-1">
        <AdminHeader user={user} />
        {children}
      </div>
    </div>
  );
}
