import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Calendar, MapPin, Users, Video, ArrowRight } from "lucide-react";

const webinars = [
  {
    title: "Fashion Design for Beginners",
    date: "Feb 15, 2026",
    time: "11:00 AM IST",
    mode: "Online",
    fee: "FREE",
    spots: 50,
  },
  {
    title: "Start Your Boutique Business",
    date: "Feb 22, 2026",
    time: "3:00 PM IST",
    mode: "Online",
    fee: "₹199",
    spots: 30,
  },
  {
    title: "Hands-on Stitching Workshop",
    date: "Mar 1, 2026",
    time: "10:00 AM IST",
    mode: "Offline - Hyderabad",
    fee: "₹499",
    spots: 20,
  },
];

export function WebinarsSection() {
  return (
    <section id="webinars" className="py-20 lg:py-28 bg-muted/30">
      <div className="container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16 relative"
        >
          <div className="absolute top-0 right-0 hidden lg:block">
            <Link to="/login">
              <Button variant="outline" size="sm">Open Dashboard</Button>
            </Link>
          </div>
          <span className="inline-block px-4 py-1.5 rounded-full bg-teal-light text-secondary text-sm font-medium mb-4">
            Upcoming Events
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Webinars & Workshops
          </h2>
          <p className="text-muted-foreground text-lg">
            Join our live sessions and workshops to experience our teaching style
            before enrolling in full programs.
          </p>
        </motion.div>

        {/* Webinar Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {webinars.map((webinar, index) => (
            <motion.div
              key={webinar.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="bg-card rounded-2xl p-6 shadow-card hover-lift border border-border"
            >
              <div className="flex items-center gap-2 mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${webinar.fee === "FREE"
                  ? "bg-teal-light text-secondary"
                  : "bg-rose-light text-primary"
                  }`}>
                  {webinar.fee}
                </span>
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Users className="w-3 h-3" />
                  {webinar.spots} spots left
                </span>
              </div>

              <h3 className="font-display text-lg font-semibold text-foreground mb-4">
                {webinar.title}
              </h3>

              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4 text-primary" />
                  {webinar.date} • {webinar.time}
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  {webinar.mode.includes("Online") ? (
                    <Video className="w-4 h-4 text-secondary" />
                  ) : (
                    <MapPin className="w-4 h-4 text-secondary" />
                  )}
                  {webinar.mode}
                </div>
              </div>

              <Link to={`/register?event=${encodeURIComponent(webinar.title)}`} className="w-full group">
                <Button variant={webinar.fee === "FREE" ? "cta" : "outline"} className="w-full group">
                  Register Now
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
