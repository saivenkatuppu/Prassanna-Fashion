
import { useState } from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { Search, MoreVertical, Download, Filter } from "lucide-react";
import { mockRegistrations, mockWebinars } from "@/data/mockDashboardData";

export default function Registrations() {
    const [search, setSearch] = useState("");

    const filteredRegistrations = mockRegistrations.filter((reg) =>
        reg.name.toLowerCase().includes(search.toLowerCase()) ||
        reg.email.toLowerCase().includes(search.toLowerCase())
    );

    const getWebinarTitle = (id: string) => mockWebinars.find(w => w.id === id)?.title || "Unknown Webinar";

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-display font-bold tracking-tight">Registrations</h2>
                    <p className="text-muted-foreground">View and manage student registrations.</p>
                </div>
                <Button variant="outline" className="gap-2">
                    <Download className="w-4 h-4" />
                    Export CSV
                </Button>
            </div>

            <div className="flex gap-4 items-center bg-card p-4 rounded-lg border border-border">
                <div className="relative flex-1">
                    <Search className="absolute left-2.5 top-2.5 w-4 h-4 text-muted-foreground" />
                    <Input
                        placeholder="Search by name or email..."
                        className="pl-9"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <Button variant="outline" size="icon">
                    <Filter className="w-4 h-4" />
                </Button>
            </div>

            <div className="border border-border rounded-lg bg-card overflow-hidden">
                <Table>
                    <TableHeader>
                        <TableRow className="bg-muted/50">
                            <TableHead className="w-12">
                                <Checkbox />
                            </TableHead>
                            <TableHead>Student Name</TableHead>
                            <TableHead>Contact Info</TableHead>
                            <TableHead>Webinar</TableHead>
                            <TableHead>Registered At</TableHead>
                            <TableHead>Attended</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredRegistrations.map((reg) => (
                            <TableRow key={reg.id}>
                                <TableCell>
                                    <Checkbox />
                                </TableCell>
                                <TableCell className="font-medium">{reg.name}</TableCell>
                                <TableCell>
                                    <div className="text-sm">{reg.email}</div>
                                    <div className="text-xs text-muted-foreground">{reg.phone}</div>
                                </TableCell>
                                <TableCell className="max-w-[200px] truncate" title={getWebinarTitle(reg.webinarId)}>
                                    {getWebinarTitle(reg.webinarId)}
                                </TableCell>
                                <TableCell className="text-muted-foreground text-sm">
                                    {reg.registeredAt.toLocaleDateString()}
                                </TableCell>
                                <TableCell>
                                    <Checkbox checked={reg.attended} disabled />
                                </TableCell>
                                <TableCell className="text-right">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" size="icon">
                                                <MoreVertical className="w-4 h-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem>View Details</DropdownMenuItem>
                                            <DropdownMenuItem>Send Reminder</DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
