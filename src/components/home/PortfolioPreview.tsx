import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import portfolioBridal from "@/assets/portfolio-bridal.jpg";
import portfolioCouture from "@/assets/portfolio-couture.jpg";
import portfolioCasual from "@/assets/portfolio-casual.jpg";
import portfolioStudent from "@/assets/portfolio-student.jpg";

const portfolioItems = [
  {
    title: "Bridal Collection",
    category: "Bridal",
    image: portfolioBridal,
  },
  {
    title: "Contemporary Sarees",
    category: "Couture",
    image: portfolioCouture,
  },
  {
    title: "Ethnic Wear",
    category: "Casual",
    image: portfolioCasual,
  },
  {
    title: "Student Creations",
    category: "Student Work",
    image: portfolioStudent,
  },
];

export function PortfolioPreview() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-rose-light text-primary text-sm font-medium mb-4">
              Our Work
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
              Designs That Inspire
            </h2>
          </div>
          <Link to="/portfolio">
            <Button variant="outline" className="group">
              View Full Portfolio
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {portfolioItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-xl aspect-[3/4]"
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
  );
}
