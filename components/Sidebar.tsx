import { SidebarClient } from '@/components/SidebarClient';
import { sidebarManifest } from '@/lib/sidebar-manifest';

export function Sidebar() {
  return <SidebarClient sections={sidebarManifest()} />;
}
