
import { mockWebinars, mockRegistrations } from "@/data/mockDashboardData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Users, Video, Clock, Plus, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function DashboardOverview() {
    const totalWebinars = mockWebinars.length;
    const upcomingWebinars = mockWebinars.filter(w => w.status === "Upcoming").length;
    const liveWebinars = mockWebinars.filter(w => w.status === "Live").length;
    const completedWebinars = mockWebinars.filter(w => w.status === "Completed").length;
    const totalRegistrations = mockRegistrations.length;

    const stats = [
        {
            title: "Total Webinars",
            value: totalWebinars,
            icon: Video,
            color: "text-blue-500",
            bg: "bg-blue-500/10",
        },
        {
            title: "Upcoming Webinars",
            value: upcomingWebinars,
            icon: Calendar,
            color: "text-purple-500",
            bg: "bg-purple-500/10",
        },
        {
            title: "Total Registrations",
            value: totalRegistrations,
            icon: Users,
            color: "text-emerald-500",
            bg: "bg-emerald-500/10",
        },
        {
            title: "Live Sessions",
            value: liveWebinars,
            icon: Radio,
            color: "text-red-500",
            bg: "bg-red-500/10",
        },
    ];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-display font-bold tracking-tight">Dashboard</h2>
                    <p className="text-muted-foreground">Overview of webinar activity</p>
                </div>
                <div className="flex items-center gap-2">
                    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 text-sm font-medium border border-emerald-100">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        System Online
                    </div>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => (
                    <Card key={stat.title}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                {stat.title}
                            </CardTitle>
                            <div className={`p-2 rounded-full ${stat.bg}`}>
                                <stat.icon className={`h-4 w-4 ${stat.color}`} />
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stat.value}</div>
                            <p className="text-xs text-muted-foreground mt-1">
                                +{Math.floor(Math.random() * 20) + 5}% from last month
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                {/* Recent Webinars */}
                <Card className="col-span-4">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle>Recent Webinars</CardTitle>
                        <Link to="/dashboard/webinars" className="text-sm text-primary hover:underline">
                            View all
                        </Link>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-6">
                            {mockWebinars.slice(0, 3).map((webinar) => (
                                <div key={webinar.id} className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${webinar.status === "Upcoming" ? "bg-purple-100 text-purple-600" :
                                            webinar.status === "Live" ? "bg-red-100 text-red-600" :
                                                "bg-gray-100 text-gray-600"
                                            }`}>
                                            <Video className="h-5 w-5" />
                                        </div>
                                        <div className="space-y-1">
                                            <p className="font-medium leading-none">{webinar.title}</p>
                                            <p className="text-sm text-muted-foreground">
                                                {webinar.date.toLocaleDateString()} • {webinar.status}
                                            </p>
                                        </div>
                                    </div>
                                    <Button variant="ghost" size="sm">Manage</Button>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Quick Actions */}
                <Card className="col-span-3">
                    <CardHeader>
                        <CardTitle>Quick Actions</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <Link to="/dashboard/webinars/new" className="block">
                                <Button className="w-full justify-start gap-3 h-12" variant="outline">
                                    <div className="p-1 rounded-full bg-primary/10 text-primary">
                                        <Plus className="w-4 h-4" />
                                    </div>
                                    Schedule New Webinar
                                </Button>
                            </Link>

                            <Link to="/dashboard/registrations" className="block">
                                <Button className="w-full justify-start gap-3 h-12" variant="outline">
                                    <div className="p-1 rounded-full bg-blue-500/10 text-blue-500">
                                        <Users className="w-4 h-4" />
                                    </div>
                                    View Registrations
                                </Button>
                            </Link>

                            <Link to="/dashboard/trainers" className="block">
                                <Button className="w-full justify-start gap-3 h-12" variant="outline">
                                    <div className="p-1 rounded-full bg-orange-500/10 text-orange-500">
                                        <Users className="w-4 h-4" />
                                    </div>
                                    Manage Trainers
                                </Button>
                            </Link>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

function Radio(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <circle cx="12" cy="12" r="2" />
            <path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48-.01a6 6 0 0 1 0-8.49m11.31-2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0-14.14" />
        </svg>
    );
}
