"use client"

import { Sidebar, SidebarFooter } from "@/components/ui/sidebar"

import { NewResumeButton } from "@/components/layout/sidebar/NewResumeButton"
import { ProfileMenu } from "@/components/layout/sidebar/ProfileMenu"
import { SidebarBrand } from "@/components/layout/sidebar/SidebarBrand"
import { SidebarNav } from "@/components/layout/sidebar/SidebarNav"
import { VaultUsage } from "@/components/layout/sidebar/VaultUsage"

export function AppSidebar() {
  return (
    <Sidebar collapsible="icon" className="border-sidebar-border shadow-sidebar">
      <SidebarBrand />
      <NewResumeButton />
      <SidebarNav />
      <SidebarFooter className="gap-3 border-t border-neutral-100 bg-sidebar p-4 group-data-[collapsible=icon]:items-center group-data-[collapsible=icon]:px-2">
        <VaultUsage />
        <ProfileMenu />
      </SidebarFooter>
    </Sidebar>
  )
}
