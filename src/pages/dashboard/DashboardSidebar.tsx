
import { Link, useLocation } from "react-router-dom";
import {
    LayoutDashboard,
    Video,
    Users,
    BarChart3,
    Settings,
    LogOut,
    GraduationCap,
    Radio
} from "lucide-react";
import { Button } from "@/components/ui/button";

const sidebarItems = [
    { icon: LayoutDashboard, label: "Overview", path: "/dashboard" },
    { icon: Video, label: "Webinars", path: "/dashboard/webinars" },
    { icon: Users, label: "Registrations", path: "/dashboard/registrations" },
    { icon: GraduationCap, label: "Trainers", path: "/dashboard/trainers" },
    { icon: Radio, label: "Live Sessions", path: "/dashboard/live-sessions" },
    { icon: BarChart3, label: "Analytics", path: "/dashboard/analytics" },
    { icon: Settings, label: "Settings", path: "/dashboard/settings" },
];

export function DashboardSidebar() {
    const location = useLocation();

    const isActive = (path: string) => {
        if (path === "/dashboard" && location.pathname === "/dashboard") return true;
        if (path !== "/dashboard" && location.pathname.startsWith(path)) return true;
        return false;
    };

    return (
        <div className="h-full flex flex-col bg-card border-r border-border">
            <div className="p-6 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold font-serif">
                    P
                </div>
                <div>
                    <h1 className="font-display font-bold text-lg tracking-tight">Prassanna</h1>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">Admin Panel</p>
                </div>
            </div>

            <div className="flex-1 py-6 px-4 space-y-1">
                {sidebarItems.map((item) => (
                    <Link key={item.path} to={item.path}>
                        <Button
                            variant={isActive(item.path) ? "secondary" : "ghost"}
                            className={`w-full justify-start gap-3 mb-1 ${isActive(item.path)
                                ? "bg-primary/10 text-primary hover:bg-primary/15"
                                : "text-muted-foreground hover:text-foreground"
                                }`}
                        >
                            <item.icon className="w-5 h-5" />
                            {item.label}
                        </Button>
                    </Link>
                ))}
            </div>

            <div className="p-4 border-t border-border">
                <Link to="/">
                    <Button variant="ghost" className="w-full justify-start gap-3 text-red-500 hover:text-red-600 hover:bg-red-50">
                        <LogOut className="w-5 h-5" />
                        Logout
                    </Button>
                </Link>
            </div>
        </div>
    );
}
