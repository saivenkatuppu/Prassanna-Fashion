import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { ArrowLeft, CheckCircle, Clock } from "lucide-react";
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

interface ConsultationFormData {
    name: string;
    phone: string;
    time: string;
    interest: string;
}

const FreeConsultation = () => {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const { register, handleSubmit, setValue, formState: { errors } } = useForm<ConsultationFormData>();

    const onSubmit = (data: ConsultationFormData) => {
        console.log("Consultation Request:", data);
        setTimeout(() => {
            setIsSubmitted(true);
            toast.success("Request sent successfully!");
        }, 1000);
    };

    if (isSubmitted) {
        return (
            <div className="min-h-screen bg-background flex flex-col">
                <Header />
                <main className="flex-1 flex items-center justify-center p-4">
                    <div className="max-w-md w-full text-center space-y-6 animate-in fade-in zoom-in duration-300">
                        <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                            <CheckCircle className="w-10 h-10 text-purple-600" />
                        </div>
                        <h1 className="font-display text-3xl font-bold">Request Received</h1>
                        <p className="text-muted-foreground">
                            Our expert career counselor will call you shortly to discuss your fashion journey.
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
                            <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center mb-4">
                                <Clock className="w-6 h-6 text-purple-600" />
                            </div>
                            <h1 className="font-display text-3xl font-bold mb-2">Free Consultation</h1>
                            <p className="text-muted-foreground">
                                Confused about which course to pick? Talk to our experts for free guidance.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="name">Full Name</Label>
                                <Input
                                    id="name"
                                    placeholder="Enter your name"
                                    {...register("name", { required: "Name is required" })}
                                />
                                {errors.name && <p className="text-red-500 text-xs">{errors.name.message}</p>}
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
                                <Label>Interested In</Label>
                                <Select onValueChange={(val) => setValue("interest", val)} required>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select area of interest..." />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="fashion-design">Fashion Design</SelectItem>
                                        <SelectItem value="tailoring">Professional Tailoring</SelectItem>
                                        <SelectItem value="boutique">Boutique Management</SelectItem>
                                        <SelectItem value="other">General Inquiry</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <Label>Preferred Call Time</Label>
                                <Select onValueChange={(val) => setValue("time", val)} required>
                                    <SelectTrigger>
                                        <SelectValue placeholder="When should we call?" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="morning">Morning (10 AM - 12 PM)</SelectItem>
                                        <SelectItem value="afternoon">Afternoon (12 PM - 4 PM)</SelectItem>
                                        <SelectItem value="evening">Evening (4 PM - 7 PM)</SelectItem>
                                        <SelectItem value="anytime">Anytime</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <Button type="submit" className="w-full text-lg h-12" variant="hero">
                                Request Callback
                            </Button>
                        </form>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default FreeConsultation;
