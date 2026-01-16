import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { ArrowLeft, CheckCircle, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

interface RegisterFormData {
    fullName: string;
    phone: string;
    email: string;
    event: string;
}

const Register = () => {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const { register, handleSubmit, setValue, formState: { errors } } = useForm<RegisterFormData>();

    const onSubmit = (data: RegisterFormData) => {
        console.log("Registration Submitted:", data);
        setTimeout(() => {
            setIsSubmitted(true);
            toast.success("Registration successful!");
        }, 1000);
    };

    if (isSubmitted) {
        return (
            <div className="min-h-screen bg-background flex flex-col">
                <Header />
                <main className="flex-1 flex items-center justify-center p-4">
                    <div className="max-w-md w-full text-center space-y-6 animate-in fade-in zoom-in duration-300">
                        <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                            <CheckCircle className="w-10 h-10 text-blue-600" />
                        </div>
                        <h1 className="font-display text-3xl font-bold">Registration Confirmed!</h1>
                        <p className="text-muted-foreground">
                            You have successfully registered for the session. We will send the joining details to your email and WhatsApp shortly.
                        </p>
                        <div className="flex flex-col gap-3">
                            <Button asChild className="w-full">
                                <Link to="/">Return to Home</Link>
                            </Button>
                        </div>
                    </div>
                </main>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background flex flex-col">
            <Header />
            <main className="flex-1 pt-24 pb-12 px-4 md:px-6">
                <div className="max-w-xl mx-auto">
                    <Link to="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-8 transition-colors">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Home
                    </Link>

                    <div className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-sm">
                        <div className="mb-8">
                            <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mb-4">
                                <Video className="w-6 h-6 text-blue-600" />
                            </div>
                            <h1 className="font-display text-3xl font-bold mb-2">Webinar Registration</h1>
                            <p className="text-muted-foreground">
                                Secure your spot in our upcoming live sessions.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="fullName">Full Name</Label>
                                <Input
                                    id="fullName"
                                    placeholder="Enter your full name"
                                    {...register("fullName", { required: "Name is required" })}
                                />
                                {errors.fullName && <p className="text-red-500 text-xs">{errors.fullName.message}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="phone">Phone Number</Label>
                                <Input
                                    id="phone"
                                    type="tel"
                                    placeholder="+91 63024 58752"
                                    {...register("phone", {
                                        required: "Phone number is required",
                                        pattern: {
                                            value: /^[0-9]{10}$/,
                                            message: "Valid 10-digit number required"
                                        }
                                    })}
                                />
                                {errors.phone && <p className="text-red-500 text-xs">{errors.phone.message}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="email">Email Address</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="you@example.com"
                                    {...register("email", {
                                        required: "Email is required",
                                        pattern: {
                                            value: /^\S+@\S+$/i,
                                            message: "Valid email required"
                                        }
                                    })}
                                />
                                {errors.email && <p className="text-red-500 text-xs">{errors.email.message}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label>Select Event</Label>
                                <Select onValueChange={(val) => setValue("event", val)} required>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Choose a webinar/workshop..." />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="fashion-design-webinar">Fashion Design for Beginners (Feb 15)</SelectItem>
                                        <SelectItem value="boutique-business">Start Your Boutique Business (Feb 22)</SelectItem>
                                        <SelectItem value="stitching-workshop">Hands-on Stitching Workshop (offline)</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <Button type="submit" className="w-full text-lg h-12" variant="hero">
                                Confirm Registration
                            </Button>
                        </form>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default Register;
