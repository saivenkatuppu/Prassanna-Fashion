import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { ArrowRight, Award, Heart, Sparkles, Users, BookOpen, Star } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";
import classroomImage from "@/assets/about-classroom.jpg";
import portfolioBridal from "@/assets/portfolio-bridal.jpg";
import portfolioCouture from "@/assets/portfolio-couture.jpg";
import portfolioCasual from "@/assets/portfolio-casual.jpg";
import portfolioStudent from "@/assets/portfolio-student.jpg";

const portfolioCategories = [
  { name: "All", count: 24 },
  { name: "Bridal", count: 8 },
  { name: "Couture", count: 6 },
  { name: "Casual", count: 5 },
  { name: "Student Work", count: 5 },
];

const portfolioItems = [
  { image: portfolioBridal, title: "Royal Bridal Lehenga", category: "Bridal" },
  { image: portfolioCouture, title: "Silk Saree Collection", category: "Couture" },
  { image: portfolioCasual, title: "Contemporary Kurta", category: "Casual" },
  { image: portfolioStudent, title: "Pastel Anarkali", category: "Student Work" },
  { image: portfolioBridal, title: "Designer Bridal Wear", category: "Bridal" },
  { image: portfolioCouture, title: "Festive Collection", category: "Couture" },
];

const achievements = [
  { icon: Award, value: "15+", label: "Years Experience" },
  { icon: Users, value: "500+", label: "Students Trained" },
  { icon: Heart, value: "50+", label: "Boutiques Started" },
  { icon: Star, value: "4.9", label: "Average Rating" },
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems = portfolioItems.filter(
    (item) => activeCategory === "All" || item.category === activeCategory
  );

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="pt-24 pb-16 lg:pt-32 lg:pb-24 gradient-hero">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center lg:text-left"
              >
                <span className="inline-block px-4 py-1.5 rounded-full bg-rose-light text-primary text-sm font-medium mb-4">
                  About the Founder
                </span>
                <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                  Meet{" "}
                  <span className="text-gradient">Smt. Lakshmi Prassanna</span>
                </h1>
                <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                  <span className="font-semibold text-foreground">B.F.Tech – NIFT Hyderabad</span>
                  <br /><br />
                  With over 15 years of experience in fashion design and education, I founded
                  Prassanna Fashion Institute with a vision to empower women through skill-based
                  fashion education. My journey from NIFT graduate to training thousands of
                  aspiring designers has been incredibly fulfilling.
                </p>
                <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                  I believe every woman has the creativity to become a successful fashion designer.
                  My teaching philosophy focuses on practical skills, industry knowledge, and
                  building confidence to help students transform their passion into profession.
                </p>
                <Link to="/enroll">
                  <Button variant="hero" size="lg" className="group">
                    Learn From Me – Enroll Now
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="relative"
              >
                <div className="rounded-2xl overflow-hidden shadow-elevated">
                  <img
                    src={heroImage}
                    alt="Lakshmi Prassanna - Fashion Designer"
                    className="w-full h-auto object-cover"
                  />
                </div>

                {/* Achievements floating card */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                  className="absolute -bottom-8 -left-4 lg:-left-8 bg-card p-6 rounded-xl shadow-elevated border border-border hidden md:block"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                      <BookOpen className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-display font-semibold text-foreground">NIFT Graduate</div>
                      <div className="text-sm text-muted-foreground">B.F.Tech Hyderabad</div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Achievements Stats */}
        <section className="py-16 bg-foreground">
          <div className="container">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {achievements.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <item.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                  <div className="font-display text-3xl md:text-4xl font-bold text-background mb-1">
                    {item.value}
                  </div>
                  <div className="text-sm text-background/70">{item.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Philosophy Section */}
        <section className="py-20 lg:py-28">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="order-2 lg:order-1"
              >
                <div className="rounded-2xl overflow-hidden shadow-elevated">
                  <img
                    src={classroomImage}
                    alt="Fashion design classroom"
                    className="w-full h-auto object-cover"
                  />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="order-1 lg:order-2"
              >
                <span className="inline-block px-4 py-1.5 rounded-full bg-teal-light text-secondary text-sm font-medium mb-4">
                  Our Philosophy
                </span>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
                  Empowering Women Through Fashion Education
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    <span className="font-semibold text-foreground">Vision:</span> To create a community of
                    skilled, confident women fashion designers who can build successful careers and businesses.
                  </p>
                  <p>
                    <span className="font-semibold text-foreground">Mission:</span> Provide accessible, practical,
                    and industry-relevant fashion education that transforms passionate individuals into
                    professional designers.
                  </p>
                  <p>
                    <span className="font-semibold text-foreground">Values:</span> Excellence, Creativity,
                    Empowerment, Practical Learning, and Personal Attention to every student.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Portfolio Gallery */}
        <section className="py-20 lg:py-28 bg-muted/30">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center max-w-2xl mx-auto mb-12"
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-rose-light text-primary text-sm font-medium mb-4">
                Gallery
              </span>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
                Our Design Portfolio
              </h2>
              <p className="text-muted-foreground text-lg">
                Explore our collection of designs crafted by our founder and talented students.
              </p>
            </motion.div>

            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {portfolioCategories.map((category) => (
                <button
                  key={category.name}
                  onClick={() => setActiveCategory(category.name)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${activeCategory === category.name
                    ? "bg-primary text-primary-foreground"
                    : "bg-card border border-border hover:border-primary hover:text-primary"
                    }`}
                >
                  {category.name}
                  <span className="ml-1 text-xs opacity-70">({category.count})</span>
                </button>
              ))}
            </div>

            {/* Gallery Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {filteredItems.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative overflow-hidden rounded-xl aspect-[3/4] cursor-pointer"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <span className="text-white/70 text-xs uppercase tracking-wider">
                      {item.category}
                    </span>
                    <h3 className="font-display text-lg md:text-xl text-white font-semibold">
                      {item.title}
                    </h3>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 lg:py-28 bg-gradient-to-br from-primary via-[hsl(320,70%,55%)] to-secondary">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-3xl mx-auto text-center"
            >
              <Sparkles className="w-12 h-12 text-white/80 mx-auto mb-6" />
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
                Ready to Create Your Own Designs?
              </h2>
              <p className="text-white/80 text-lg md:text-xl mb-10">
                Join our next batch and learn the art of fashion design from scratch.
                Your journey to becoming a professional designer starts here.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/enroll">
                  <Button variant="hero-outline" size="xl" className="group w-full sm:w-auto">
                    Enroll Now
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Button
                  variant="whatsapp"
                  size="xl"
                  className="w-full sm:w-auto"
                  onClick={() => window.open("https://wa.me/916302458752?text=Hello%2C%20I%20am%20interested%20in%20Prassanna%20Fashion%20Institute%20courses.%20Please%20guide%20me.", "_blank")}
                >
                  Contact on WhatsApp
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
