
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, ArrowLeft, Upload } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export default function WebinarForm() {
    const navigate = useNavigate();
    const { register, handleSubmit, setValue, watch, formState: { errors, isSubmitting } } = useForm({
        defaultValues: {
            title: "",
            description: "",
            speaker: "Smt. Lakshmi Prassanna",
            date: new Date(),
            mode: "Online",
            totalSeats: 50,
        }
    });

    const date = watch("date");

    const onSubmit = async (data: any) => {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        console.log(data);
        toast.success("Webinar created successfully!");
        navigate("/dashboard/webinars");
    };

    return (
        <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in zoom-in-95 duration-500">
            <div className="flex items-center gap-4">
                <Link to="/dashboard/webinars">
                    <Button variant="ghost" size="icon">
                        <ArrowLeft className="w-5 h-5" />
                    </Button>
                </Link>
                <div>
                    <h2 className="text-2xl font-display font-bold">Create New Webinar</h2>
                    <p className="text-muted-foreground">Fill in the details to schedule a new session.</p>
                </div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 bg-card p-6 md:p-8 rounded-xl border border-border shadow-sm">
                <div className="space-y-4">
                    <div className="grid gap-2">
                        <Label htmlFor="title">Webinar Title</Label>
                        <Input id="title" placeholder="e.g. Advanced Fashion Illustration" {...register("title", { required: true })} />
                        {errors.title && <span className="text-xs text-red-500">Title is required</span>}
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="description">Description</Label>
                        <Textarea
                            id="description"
                            placeholder="What will students learn?"
                            className="min-h-[100px]"
                            {...register("description", { required: true })}
                        />
                        {errors.description && <span className="text-xs text-red-500">Description is required</span>}
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="grid gap-2">
                            <Label htmlFor="speaker">Speaker Name</Label>
                            <Input id="speaker" {...register("speaker", { required: true })} />
                        </div>

                        <div className="grid gap-2">
                            <Label>Date & Time</Label>
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button
                                        variant={"outline"}
                                        className={cn(
                                            "w-full justify-start text-left font-normal",
                                            !date && "text-muted-foreground"
                                        )}
                                    >
                                        <CalendarIcon className="mr-2 h-4 w-4" />
                                        {date ? format(date, "PPP") : <span>Pick a date</span>}
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0">
                                    <Calendar
                                        mode="single"
                                        selected={date}
                                        onSelect={(d) => setValue("date", d as Date)}
                                        initialFocus
                                    />
                                </PopoverContent>
                            </Popover>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="grid gap-2">
                            <Label htmlFor="mode">Mode</Label>
                            <Select onValueChange={(v) => setValue("mode", v)} defaultValue="Online">
                                <SelectTrigger>
                                    <SelectValue placeholder="Select mode" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Online">Online (Zoom/Meet)</SelectItem>
                                    <SelectItem value="Offline">Offline (Institute)</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="seats">Total Seats</Label>
                            <Input type="number" id="seats" {...register("totalSeats", { required: true, min: 1 })} />
                        </div>
                    </div>

                    <div className="grid gap-2">
                        <Label>Banner Image</Label>
                        <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:bg-muted/50 transition-colors cursor-pointer">
                            <Upload className="w-8 h-8 mx-auto text-muted-foreground mb-2" />
                            <p className="text-sm text-muted-foreground">Click to upload or drag and drop</p>
                            <p className="text-xs text-muted-foreground/70 mt-1">SVG, PNG, JPG or GIF (max. 800x400px)</p>
                        </div>
                    </div>
                </div>

                <div className="flex justify-end gap-4 pt-4 border-t border-border">
                    <Link to="/dashboard/webinars">
                        <Button type="button" variant="ghost">Cancel</Button>
                    </Link>
                    <Button type="submit" disabled={isSubmitting}>
                        {isSubmitting ? "Creating..." : "Create Webinar"}
                    </Button>
                </div>
            </form>
        </div>
    );
}
