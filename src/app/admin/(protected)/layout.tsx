import { AdminHeader } from "@/components/admin/AdminHeader";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { requireAdminPage } from "@/lib/admin/authorization";

export const dynamic = "force-dynamic";

export default async function ProtectedAdminLayout({ children }: { children: React.ReactNode }) {
  const user = await requireAdminPage("dashboard:view");

  return (
    <div className="min-h-screen bg-[#f5f6f8] flex flex-col font-body">
      <AdminHeader user={user} />
      <div className="flex flex-1">
        <AdminSidebar role={user.role} />
        <main className="min-w-0 flex-1 p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
