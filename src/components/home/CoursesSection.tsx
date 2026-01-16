import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Clock, Users, Video, MapPin, ArrowRight } from "lucide-react";

const courses = [
  {
    title: "Fashion Design Foundations",
    duration: "1 Month",
    mode: "Online",
    price: "₹9,999",
    originalPrice: "₹14,999",
    features: ["Pattern Making Basics", "Fabric Knowledge", "Basic Stitching", "Live Sessions"],
    popular: false,
    icon: "🎨",
  },
  {
    title: "Professional Tailoring Mastery",
    duration: "3 Months",
    mode: "Online + Offline",
    price: "₹29,999",
    originalPrice: "₹39,999",
    features: ["Advanced Patterns", "Bridal Wear", "Business Skills", "Portfolio Building"],
    popular: true,
    icon: "✂️",
  },
  {
    title: "Complete Fashion Designer",
    duration: "6 Months",
    mode: "Hybrid",
    price: "₹59,999",
    originalPrice: "₹79,999",
    features: ["Full Curriculum", "Boutique Setup", "Brand Building", "Certification"],
    popular: false,
    icon: "👗",
  },
];

export function CoursesSection() {
  return (
    <section id="courses" className="py-20 lg:py-28 bg-muted/30">
      <div className="container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-rose-light text-primary text-sm font-medium mb-4">
            Our Programs
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Choose Your Learning Path
          </h2>
          <p className="text-muted-foreground text-lg">
            Structured programs designed for beginners to advanced learners.
            Start your fashion journey with expert guidance.
          </p>
        </motion.div>

        {/* Course Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <motion.div
              key={course.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className={`relative bg-card rounded-2xl p-8 shadow-card hover-lift ${course.popular ? "border-2 border-primary" : "border border-border"
                }`}
            >
              {course.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-primary to-[hsl(320,70%,60%)] text-white text-sm font-medium">
                  Most Popular
                </div>
              )}

              <div className="text-4xl mb-4">{course.icon}</div>

              <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                {course.title}
              </h3>

              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {course.duration}
                </span>
                <span className="flex items-center gap-1">
                  <Video className="w-4 h-4" />
                  {course.mode}
                </span>
              </div>

              <div className="flex items-baseline gap-2 mb-6">
                <span className="font-display text-3xl font-bold text-foreground">
                  {course.price}
                </span>
                <span className="text-muted-foreground line-through text-sm">
                  {course.originalPrice}
                </span>
              </div>

              <ul className="space-y-3 mb-8">
                {course.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-foreground">
                    <div className="w-5 h-5 rounded-full bg-teal-light flex items-center justify-center">
                      <svg className="w-3 h-3 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>

              <Link to={`/enroll?course=${encodeURIComponent(course.title)}`} className="w-full group">
                <Button
                  variant={course.popular ? "hero" : "outline"}
                  className="w-full group"
                >
                  Register Now
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground mb-4">
            Not sure which course is right for you?
          </p>
          <Link to="/free-consultation">
            <Button variant="secondary" className="gap-2">
              <Users className="w-4 h-4" />
              Get Free Consultation
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
