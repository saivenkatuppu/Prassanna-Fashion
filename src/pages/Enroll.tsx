import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { ArrowLeft, CheckCircle, Smartphone } from "lucide-react";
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
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { toast } from "sonner";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

interface EnrollFormData {
    fullName: string;
    phone: string;
    email: string;
    city: string;
    course: string;
    mode: "online" | "offline" | "hybrid";
    duration: string;
}

const Enroll = () => {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<EnrollFormData>({
        defaultValues: {
            mode: "online",
            duration: "1 month",
        }
    });

    const onSubmit = (data: EnrollFormData) => {
        console.log("Form Submitted:", data);
        // Simulate API call
        setTimeout(() => {
            setIsSubmitted(true);
            toast.success("Enrollment request received successfully!");
        }, 1000);
    };

    if (isSubmitted) {
        return (
            <div className="min-h-screen bg-background flex flex-col">
                <Header />
                <main className="flex-1 flex items-center justify-center p-4">
                    <div className="max-w-md w-full text-center space-y-6 animate-in fade-in zoom-in duration-300">
                        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                            <CheckCircle className="w-10 h-10 text-green-600" />
                        </div>
                        <h1 className="font-display text-3xl font-bold">Enrollment Successful!</h1>
                        <p className="text-muted-foreground">
                            Thank you for enrolling in Prassanna Fashion Institute. Our admissions team will contact you shortly to confirm your seat.
                        </p>
                        <div className="flex flex-col gap-3">
                            <Button asChild className="w-full bg-green-600 hover:bg-green-700">
                                <a
                                    href="https://wa.me/916302458752?text=Hello,%20I%20have%20just%20submitted%20my%20enrollment%20form.%20Please%20confirm."
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <Smartphone className="w-4 h-4 mr-2" />
                                    Chat on WhatsApp
                                </a>
                            </Button>
                            <Button asChild variant="outline" className="w-full">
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
                <div className="max-w-2xl mx-auto">
                    <Link to="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-8 transition-colors">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Home
                    </Link>

                    <div className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-sm">
                        <div className="mb-8">
                            <h1 className="font-display text-3xl font-bold mb-2">Student Enrollment</h1>
                            <p className="text-muted-foreground">
                                Join our expert-led fashion courses. Fill in the details below to secure your spot.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                            {/* Personal Details */}
                            <div className="space-y-4">
                                <h3 className="font-semibold text-lg border-b border-border pb-2">Personal Details</h3>

                                <div className="grid md:grid-cols-2 gap-4">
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
                                                    message: "Please enter a valid 10-digit number"
                                                }
                                            })}
                                        />
                                        {errors.phone && <p className="text-red-500 text-xs">{errors.phone.message}</p>}
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-4">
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
                                                    message: "Please enter a valid email"
                                                }
                                            })}
                                        />
                                        {errors.email && <p className="text-red-500 text-xs">{errors.email.message}</p>}
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="city">City / Location</Label>
                                        <Input
                                            id="city"
                                            placeholder="e.g. Hyderabad"
                                            {...register("city", { required: "City is required" })}
                                        />
                                        {errors.city && <p className="text-red-500 text-xs">{errors.city.message}</p>}
                                    </div>
                                </div>
                            </div>

                            {/* Course Details */}
                            <div className="space-y-4 pt-4">
                                <h3 className="font-semibold text-lg border-b border-border pb-2">Course Preferences</h3>

                                <div className="space-y-2">
                                    <Label>Select Course</Label>
                                    <Select onValueChange={(val) => setValue("course", val)} required>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select a course..." />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="fashion-design-basics">Fashion Design Foundations (1 Month)</SelectItem>
                                            <SelectItem value="professional-tailoring">Professional Tailoring Mastery (3 Months)</SelectItem>
                                            <SelectItem value="complete-designer">Complete Fashion Designer (6 Months)</SelectItem>
                                            <SelectItem value="boutique-management">Boutique Management</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-2">
                                    <Label>Preferred Duration</Label>
                                    <RadioGroup
                                        defaultValue="1 month"
                                        onValueChange={(val) => setValue("duration", val)}
                                        className="flex flex-col md:flex-row gap-4"
                                    >
                                        <div className="flex items-center space-x-2">
                                            <RadioGroupItem value="1 month" id="d1" />
                                            <Label htmlFor="d1">1 Month</Label>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <RadioGroupItem value="3 months" id="d3" />
                                            <Label htmlFor="d3">3 Months</Label>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <RadioGroupItem value="6 months" id="d6" />
                                            <Label htmlFor="d6">6 Months</Label>
                                        </div>
                                    </RadioGroup>
                                </div>

                                <div className="space-y-2">
                                    <Label>Batch Mode</Label>
                                    <RadioGroup
                                        defaultValue="online"
                                        onValueChange={(val: any) => setValue("mode", val)}
                                        className="flex flex-col md:flex-row gap-4"
                                    >
                                        <div className="flex items-center space-x-2">
                                            <RadioGroupItem value="online" id="online" />
                                            <Label htmlFor="online">Online Live Classes</Label>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <RadioGroupItem value="offline" id="offline" />
                                            <Label htmlFor="offline">Offline (Hyderabad)</Label>
                                        </div>
                                    </RadioGroup>
                                </div>
                            </div>

                            <div className="pt-6">
                                <Button type="submit" className="w-full text-lg h-12" variant="hero">
                                    Submit Enrollment
                                </Button>
                                <p className="text-center text-xs text-muted-foreground mt-4">
                                    By submitting, you agree to our Terms of Service and Privacy Policy.
                                </p>
                            </div>
                        </form>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default Enroll;
