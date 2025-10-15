"use client"
import { usePathname } from 'next/navigation';
import DashboardHeader from './Dashboard/DashboardHeader';
import Header from './header';

export function HeaderSelector() {
  const pathname = usePathname();
  const isDashboard = pathname?.startsWith('/dashboard');
  
  return isDashboard ? <DashboardHeader /> : <Header />;
}