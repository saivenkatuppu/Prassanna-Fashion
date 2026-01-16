
import { useState } from "react";
import { Link } from "react-router-dom";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
    Plus,
    Search,
    MoreVertical,
    Eye,
    Edit,
    Trash2,
    Share2
} from "lucide-react";
import { mockWebinars, WebinarStatus } from "@/data/mockDashboardData";

export default function Webinars() {
    const [filter, setFilter] = useState<WebinarStatus | "All">("All");
    const [search, setSearch] = useState("");

    const filteredWebinars = mockWebinars.filter((webinar) => {
        const matchesFilter = filter === "All" || webinar.status === filter;
        const matchesSearch = webinar.title.toLowerCase().includes(search.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    const getStatusColor = (status: WebinarStatus) => {
        switch (status) {
            case "Upcoming": return "bg-purple-500/10 text-purple-500 hover:bg-purple-500/20";
            case "Live": return "bg-red-500/10 text-red-500 hover:bg-red-500/20 animate-pulse";
            case "Completed": return "bg-blue-500/10 text-blue-500 hover:bg-blue-500/20";
            default: return "bg-gray-500/10 text-gray-500";
        }
    };

    const handleShare = (webinarTitle: string) => {
        const message = `Hello, I want to register for *${webinarTitle}* — Please help.`;
        const url = `https://wa.me/916302458752?text=${encodeURIComponent(message)}`;
        window.open(url, "_blank");
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-display font-bold tracking-tight">Webinars</h2>
                    <p className="text-muted-foreground">Manage your upcoming and past webinars.</p>
                </div>
                <Link to="/dashboard/webinars/new">
                    <Button className="gap-2">
                        <Plus className="w-4 h-4" />
                        Create New
                    </Button>
                </Link>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-card p-4 rounded-lg border border-border">
                <div className="relative w-full sm:w-72">
                    <Search className="absolute left-2.5 top-2.5 w-4 h-4 text-muted-foreground" />
                    <Input
                        placeholder="Search webinars..."
                        className="pl-9"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <div className="flex gap-2 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0">
                    {(["All", "Upcoming", "Live", "Completed"] as const).map((status) => (
                        <Button
                            key={status}
                            variant={filter === status ? "default" : "outline"}
                            size="sm"
                            onClick={() => setFilter(status)}
                            className="whitespace-nowrap"
                        >
                            {status}
                        </Button>
                    ))}
                </div>
            </div>

            {/* Desktop View */}
            <div className="hidden md:block border border-border rounded-lg bg-card overflow-hidden">
                <Table>
                    <TableHeader>
                        <TableRow className="bg-muted/50">
                            <TableHead>Title</TableHead>
                            <TableHead>Date & Time</TableHead>
                            <TableHead>Mode</TableHead>
                            <TableHead>Seats</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredWebinars.length > 0 ? (
                            filteredWebinars.map((webinar) => (
                                <TableRow key={webinar.id} className="group">
                                    <TableCell className="font-medium">
                                        <div className="flex items-center gap-3">
                                            <img src={webinar.image} alt="" className="w-10 h-10 rounded-md object-cover" />
                                            <div>
                                                <div className="font-bold">{webinar.title}</div>
                                                <div className="text-xs text-muted-foreground">{webinar.speaker}</div>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="text-sm">
                                            {webinar.date.toLocaleDateString()}
                                        </div>
                                        <div className="text-xs text-muted-foreground">
                                            {webinar.date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant="outline">{webinar.mode}</Badge>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-primary"
                                                    style={{ width: `${(webinar.filledSeats / webinar.totalSeats) * 100}%` }}
                                                />
                                            </div>
                                            <span className="text-xs text-muted-foreground">
                                                {webinar.filledSeats}/{webinar.totalSeats}
                                            </span>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge className={`${getStatusColor(webinar.status)} border-0`}>
                                            {webinar.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex justify-end gap-2">
                                            <Button variant="ghost" size="icon" onClick={() => handleShare(webinar.title)} title="Share on WhatsApp">
                                                <Share2 className="w-4 h-4 text-emerald-600" />
                                            </Button>
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button variant="ghost" size="icon">
                                                        <MoreVertical className="w-4 h-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuItem>
                                                        <Eye className="w-4 h-4 mr-2" /> View Details
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem>
                                                        <Edit className="w-4 h-4 mr-2" /> Edit Webinar
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem className="text-red-600">
                                                        <Trash2 className="w-4 h-4 mr-2" /> Delete
                                                    </DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={6} className="text-center py-12 text-muted-foreground">
                                    No webinars found matching your criteria.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>

            {/* Mobile View */}
            <div className="md:hidden space-y-4">
                {filteredWebinars.length > 0 ? (
                    filteredWebinars.map((webinar) => (
                        <div key={webinar.id} className="bg-card p-4 rounded-lg border border-border shadow-sm">
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex items-center gap-3">
                                    <img src={webinar.image} alt="" className="w-12 h-12 rounded-md object-cover" />
                                    <div>
                                        <h3 className="font-bold text-sm line-clamp-1">{webinar.title}</h3>
                                        <p className="text-xs text-muted-foreground">{webinar.speaker}</p>
                                    </div>
                                </div>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" size="icon" className="-mr-2 h-8 w-8">
                                            <MoreVertical className="w-4 h-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                        <DropdownMenuItem>
                                            <Eye className="w-4 h-4 mr-2" /> View Details
                                        </DropdownMenuItem>
                                        <DropdownMenuItem>
                                            <Edit className="w-4 h-4 mr-2" /> Edit Webinar
                                        </DropdownMenuItem>
                                        <DropdownMenuItem className="text-red-600">
                                            <Trash2 className="w-4 h-4 mr-2" /> Delete
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>

                            <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                                <div>
                                    <p className="text-xs text-muted-foreground mb-1">Date & Time</p>
                                    <p className="font-medium">{webinar.date.toLocaleDateString()}</p>
                                    <p className="text-xs">{webinar.date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground mb-1">Mode</p>
                                    <Badge variant="outline">{webinar.mode}</Badge>
                                </div>
                            </div>

                            <div className="mb-4">
                                <div className="flex justify-between text-xs mb-1">
                                    <span className="text-muted-foreground">Seats Filled</span>
                                    <span className="font-medium">{webinar.filledSeats}/{webinar.totalSeats}</span>
                                </div>
                                <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-primary"
                                        style={{ width: `${(webinar.filledSeats / webinar.totalSeats) * 100}%` }}
                                    />
                                </div>
                            </div>

                            <div className="flex items-center justify-between pt-3 border-t border-border">
                                <Badge className={`${getStatusColor(webinar.status)} border-0`}>
                                    {webinar.status}
                                </Badge>
                                <Button variant="ghost" size="sm" onClick={() => handleShare(webinar.title)} className="text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50">
                                    <Share2 className="w-4 h-4 mr-2" />
                                    Share
                                </Button>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-12 text-muted-foreground bg-card rounded-lg border border-border">
                        No webinars found matching your criteria.
                    </div>
                )}
            </div>
        </div>
    );
}
