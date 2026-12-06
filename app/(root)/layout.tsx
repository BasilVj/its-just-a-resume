import { AppSidebar } from "@/components/layout/sidebar/AppSidebar";
import { MobileHeader } from "@/components/layout/header/MobileHeader";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

export default function ShellLayout({ children }: LayoutProps<"/">) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <MobileHeader />
        {children}
      </SidebarInset>
    </SidebarProvider>
  );
}
