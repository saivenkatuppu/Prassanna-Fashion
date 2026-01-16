
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function Settings() {
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
                <h2 className="text-3xl font-display font-bold tracking-tight">Settings</h2>
                <p className="text-muted-foreground">Manage your account and dashboard preferences.</p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Profile Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid gap-2">
                        <Label htmlFor="name">Display Name</Label>
                        <Input id="name" defaultValue="Administrator" />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" defaultValue="admin@prassanna.com" readOnly />
                    </div>
                    <Button
                        onClick={() => {
                            import("sonner").then(({ toast }) => {
                                toast.success("Settings saved successfully");
                            });
                        }}
                    >
                        Save Changes
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}
