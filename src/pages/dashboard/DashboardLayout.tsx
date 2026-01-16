
import { useState } from "react";
import { Outlet } from "react-router-dom";
import {
    Menu,
    Search,
    Bell
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { DashboardSidebar } from "./DashboardSidebar";

export default function DashboardLayout() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <div className="min-h-screen bg-muted/20 flex">
            {/* Desktop Sidebar */}
            <aside className="hidden md:block w-64 fixed inset-y-0 z-50">
                <DashboardSidebar />
            </aside>

            {/* Main Content */}
            <div className="flex-1 md:ml-64 flex flex-col min-h-screen transition-all duration-300 ease-in-out">

                {/* Header */}
                <header className="h-16 bg-card border-b border-border sticky top-0 z-40 px-6 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                            <SheetTrigger asChild>
                                <Button variant="ghost" size="icon" className="md:hidden">
                                    <Menu className="w-5 h-5" />
                                </Button>
                            </SheetTrigger>
                            <SheetContent side="left" className="p-0 w-64">
                                <DashboardSidebar />
                            </SheetContent>
                        </Sheet>

                        <div className="relative hidden sm:block w-64">
                            <Search className="absolute left-2.5 top-2.5 w-4 h-4 text-muted-foreground" />
                            <Input placeholder="Search..." className="pl-9 bg-muted/50 border-none focus-visible:ring-1" />
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <Button
                            variant="ghost"
                            size="icon"
                            className="relative"
                            onClick={() => {
                                // Dynamic import to avoid circular dependency if needed, or just assume toast is available globally or imported
                                import("sonner").then(({ toast }) => {
                                    toast.info("No new notifications");
                                });
                            }}
                        >
                            <Bell className="w-5 h-5 text-muted-foreground" />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full" />
                        </Button>
                        <Separator orientation="vertical" className="h-6" />
                        <Button
                            variant="ghost"
                            className="flex items-center gap-3 pl-0 hover:bg-transparent"
                            onClick={() => {
                                import("sonner").then(({ toast }) => {
                                    toast.info("Profile settings coming soon");
                                });
                            }}
                        >
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-medium">Admin User</p>
                                <p className="text-xs text-muted-foreground font-normal">Coordinator</p>
                            </div>
                            <Avatar>
                                <AvatarImage src="https://github.com/shadcn.png" />
                                <AvatarFallback>AD</AvatarFallback>
                            </Avatar>
                        </Button>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 p-6 overflow-auto">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
