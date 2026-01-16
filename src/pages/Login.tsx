
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import logo from "@/assets/logo.png"; // We will handle if this image does not exist validation separately, or use text fallback


const Login = () => {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            toast.success("Successfully logged in");
            navigate("/dashboard");
        }, 1000);
    };

    return (
        <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
            <div className="w-full max-w-[400px] bg-card p-8 rounded-2xl shadow-sm border border-border/50 animate-in fade-in zoom-in duration-300">
                <div className="text-center mb-8">
                    {/* Logo Area */}
                    <div className="flex justify-center mb-6">
                        <div className="flex flex-col items-center">
                            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-serif text-2xl font-bold mb-2">
                                P
                            </div>
                            <h1 className="font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary uppercase tracking-widest text-sm">
                                Prassanna
                            </h1>
                            <p className="text-[10px] text-muted-foreground tracking-widest uppercase">
                                Fashion Designs
                            </p>
                        </div>
                    </div>

                    <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">
                        Welcome Back
                    </h2>
                    <p className="text-sm text-muted-foreground mt-2">
                        Sign in to access your account
                    </p>
                </div>

                <form onSubmit={handleLogin} className="space-y-5">
                    <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input
                            id="email"
                            type="email"
                            placeholder="Enter your email"
                            required
                            className="h-11"
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <div className="relative">
                            <Input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                required
                                className="h-11 pr-10"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-3 text-muted-foreground hover:text-foreground transition-colors"
                            >
                                {showPassword ? (
                                    <EyeOff className="w-5 h-5" />
                                ) : (
                                    <Eye className="w-5 h-5" />
                                )}
                            </button>
                        </div>
                    </div>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                            <input
                                type="checkbox"
                                id="remember"
                                className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary accent-primary"
                            />
                            <Label htmlFor="remember" className="text-sm font-normal cursor-pointer text-muted-foreground">
                                Remember me
                            </Label>
                        </div>
                        <Button variant="link" className="p-0 h-auto text-sm font-medium text-destructive hover:text-destructive/90" type="button">
                            Forgot password?
                        </Button>
                    </div>

                    <Button type="submit" className="w-full h-11 text-base font-medium bg-foreground text-background hover:bg-foreground/90" disabled={isLoading}>
                        {isLoading ? "Signing in..." : "Sign In"}
                    </Button>
                </form>

                <div className="mt-8 text-center">
                    <Link to="/" className="text-sm text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-2">
                        <ArrowLeft className="w-4 h-4" />
                        Back to Home
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Login;
