
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function LiveSessions() {
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
                <h2 className="text-3xl font-display font-bold tracking-tight">Live Sessions</h2>
                <p className="text-muted-foreground">Manage ongoing and scheduled live info sessions.</p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Active Sessions</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-center py-12 text-muted-foreground">
                        No active live sessions.
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
