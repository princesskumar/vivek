"use client";

import { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  LayoutDashboard,
  UserPlus,
  ListOrdered,
  FileText,
  Stethoscope,
  Receipt,
  FlaskConical,
  Pill,
  Scan,
  Video,
  BedDouble,
  Users,
  Clock,
  Package,
  BarChart3,
  UserCircle,
  MessageSquare,
  Share2,
  ShieldCheck,
  Brain,
  Menu,
  ChevronDown,
  LogOut
} from "lucide-react";

const modules = [
  { id: "dashboard", name: "Clinical Dashboard", icon: LayoutDashboard, path: "/dashboard" },
  { id: "patients", name: "Patient Registration", icon: UserPlus, path: "/patients" },
  { id: "queue", name: "Queue Management", icon: ListOrdered, path: "/queue" },
  { id: "emr", name: "EMR", icon: FileText, path: "/emr" },
  { id: "prescriptions", name: "Smart Prescription", icon: Stethoscope, path: "/prescriptions" },
  { id: "billing", name: "Billing & Insurance", icon: Receipt, path: "/billing" },
  { id: "lab", name: "Lab Management", icon: FlaskConical, path: "/lab" },
  { id: "pharmacy", name: "Pharmacy", icon: Pill, path: "/pharmacy" },
  { id: "radiology", name: "Radiology & Imaging", icon: Scan, path: "/radiology" },
  { id: "telemedicine", name: "Telemedicine", icon: Video, path: "/telemedicine" },
  { id: "ipd", name: "IPD Management", icon: BedDouble, path: "/ipd" },
  { id: "staff", name: "Staff & HRM", icon: Users, path: "/staff" },
  { id: "attendance", name: "Attendance", icon: Clock, path: "/attendance" },
  { id: "inventory", name: "Inventory & Stores", icon: Package, path: "/inventory" },
  { id: "reports", name: "Reports & Analytics", icon: BarChart3, path: "/reports" },
  { id: "patient-portal", name: "Patient Portal", icon: UserCircle, path: "/patient-portal" },
  { id: "communication", name: "Communication Hub", icon: MessageSquare, path: "/communication" },
  { id: "referrals", name: "Referral Management", icon: Share2, path: "/referrals" },
  { id: "compliance", name: "Compliance & Legal", icon: ShieldCheck, path: "/compliance" },
  { id: "ai-engine", name: "AI Clinical Engine", icon: Brain, path: "/ai-engine" },
];

function SidebarContent() {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center border-b px-6">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-medical-primary flex items-center justify-center">
            <span className="text-white font-bold">M</span>
          </div>
          <span className="font-bold text-lg text-medical-dark">MedAxis</span>
        </div>
      </div>
      <nav className="flex-1 overflow-auto px-3 py-4">
        <div className="space-y-1">
          {modules.map((module) => {
            const Icon = module.icon;
            const isActive = pathname === module.path || pathname.startsWith(`${module.path}/`);

            return (
              <Link
                key={module.id}
                href={module.path}
                className={cn(
                  "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-medical-primary text-white"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                )}
              >
                <Icon className="h-4 w-4" />
                <span className="truncate">{module.name}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <div className="flex h-16 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-4">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64 p-0">
              <SidebarContent />
            </SheetContent>
          </Sheet>
          <h1 className="text-lg font-semibold text-medical-dark hidden md:block">
            Clinical Management Platform
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" className="hidden md:flex items-center gap-2">
            <Avatar className="h-8 w-8">
              <AvatarFallback className="bg-medical-secondary text-white text-xs">DR</AvatarFallback>
            </Avatar>
            <span className="text-sm">Dr. Demo</span>
            <ChevronDown className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon">
            <LogOut className="h-5 w-5" />
            <span className="sr-only">Logout</span>
          </Button>
        </div>
      </div>
    </header>
  );
}

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 flex-col border-r bg-card">
        <SidebarContent />
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-auto p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
