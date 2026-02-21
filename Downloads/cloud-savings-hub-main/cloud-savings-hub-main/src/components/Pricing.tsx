import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "$0",
    period: "forever",
    description: "For small teams getting started with cloud cost visibility.",
    features: ["Up to $10K cloud spend", "Basic cost analytics", "Email alerts", "1 cloud account", "Community support"],
    cta: "Get Started Free",
    featured: false,
  },
  {
    name: "Professional",
    price: "$299",
    period: "/month",
    description: "For growing teams that need actionable optimization insights.",
    features: ["Up to $500K cloud spend", "AI-powered recommendations", "Custom budget alerts", "Multi-cloud support", "Slack & Teams integration", "Priority support"],
    cta: "Start Free Trial",
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For large organizations with complex cloud infrastructure.",
    features: ["Unlimited cloud spend", "Automated remediation", "Advanced governance", "SSO & RBAC", "Dedicated CSM", "Custom integrations", "SLA guarantee"],
    cta: "Contact Sales",
    featured: false,
  },
];

const Pricing = () => {
  return (
    <section id="pricing" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            Simple, Transparent
            <span className="text-gradient"> Pricing</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Start free. Scale as your cloud infrastructure grows.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`rounded-2xl p-8 border transition-all duration-300 ${
                plan.featured
                  ? "bg-primary border-accent/30 shadow-glow scale-[1.02]"
                  : "bg-card border-border shadow-card hover:shadow-card-hover"
              }`}
            >
              <h3 className={`font-display text-lg font-semibold mb-1 ${plan.featured ? "text-primary-foreground" : "text-foreground"}`}>
                {plan.name}
              </h3>
              <div className="flex items-baseline gap-1 mb-3">
                <span className={`font-display text-4xl font-bold ${plan.featured ? "text-accent" : "text-foreground"}`}>
                  {plan.price}
                </span>
                <span className={`text-sm ${plan.featured ? "text-primary-foreground/60" : "text-muted-foreground"}`}>
                  {plan.period}
                </span>
              </div>
              <p className={`text-sm mb-6 ${plan.featured ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                {plan.description}
              </p>
              <Button
                className={`w-full mb-6 ${
                  plan.featured
                    ? "bg-gradient-accent text-accent-foreground border-0 hover:opacity-90"
                    : ""
                }`}
                variant={plan.featured ? "default" : "outline"}
              >
                {plan.cta}
              </Button>
              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <Check className={`w-4 h-4 mt-0.5 shrink-0 ${plan.featured ? "text-accent" : "text-success"}`} />
                    <span className={`text-sm ${plan.featured ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
