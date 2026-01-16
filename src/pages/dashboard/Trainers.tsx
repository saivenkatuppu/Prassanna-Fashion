
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Trainers() {
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
                <h2 className="text-3xl font-display font-bold tracking-tight">Trainers</h2>
                <p className="text-muted-foreground">Manage your teaching staff.</p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>All Trainers</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-center py-12 text-muted-foreground">
                        No trainers found.
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
