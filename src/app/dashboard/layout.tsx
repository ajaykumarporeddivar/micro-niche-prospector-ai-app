'use client';

import { AppSidebar } from '@/components/layout';
import { LayoutDashboard, PlusCircle, FileText, Settings } from 'lucide-react';

interface NavItem {
  icon: React.ReactNode;
  label: string;
  href: string;
}

const navItems: NavItem[] = [
  { icon: <PlusCircle size={16} />, label: 'New Analysis', href: '/dashboard/niche-intake' },
  { icon: <LayoutDashboard size={16} />, label: 'Dashboard', href: '/dashboard/analysis-dashboard' },
  { icon: <FileText size={16} />, label: 'Reports', href: '/dashboard/niche-reports' },
  { icon: <Settings size={16} />, label: 'Settings', href: '/dashboard/settings' }, // Added as a common dashboard element
];

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen bg-zinc-50">
      <AppSidebar items={navItems} projectName="Micro-Niche Prospector AI" />
      <div className="flex-1 ml-64 flex flex-col min-h-full">
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}