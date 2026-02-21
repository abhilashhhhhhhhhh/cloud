import { motion } from "framer-motion";
import { BarChart3, Bell, Brain, Cloud, DollarSign, Shield } from "lucide-react";

const features = [
  {
    icon: BarChart3,
    title: "Cost Analytics",
    description: "Real-time visibility into every dollar spent across all your cloud providers with granular breakdowns.",
  },
  {
    icon: Brain,
    title: "AI Recommendations",
    description: "Machine learning identifies idle resources, rightsizing opportunities, and reserved instance savings.",
  },
  {
    icon: Bell,
    title: "Budget Alerts",
    description: "Set custom thresholds and get notified before costs spiral out of control. Never get a surprise bill.",
  },
  {
    icon: Cloud,
    title: "Multi-Cloud Support",
    description: "Unified dashboard for AWS, Azure, and GCP. One view to manage all your cloud infrastructure costs.",
  },
  {
    icon: DollarSign,
    title: "Automated Savings",
    description: "One-click implementation of cost-saving actions. Automatically scale down unused resources.",
  },
  {
    icon: Shield,
    title: "Governance & Compliance",
    description: "Enforce tagging policies, track departmental budgets, and maintain full financial accountability.",
  },
];

const Features = () => {
  return (
    <section id="features" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            Everything You Need to
            <span className="text-gradient"> Cut Costs</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A complete toolkit for cloud financial management — from visibility to automated action.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-card rounded-2xl p-8 shadow-card hover:shadow-card-hover transition-all duration-300 border border-border hover:border-accent/30"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-5 group-hover:bg-gradient-accent group-hover:shadow-glow transition-all duration-300">
                <feature.icon className="w-6 h-6 text-accent group-hover:text-accent-foreground transition-colors" />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
