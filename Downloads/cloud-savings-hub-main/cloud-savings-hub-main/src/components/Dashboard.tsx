import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";

const monthlyData = [
  { month: "Jul", before: 42000, after: 28000 },
  { month: "Aug", before: 45000, after: 26000 },
  { month: "Sep", before: 48000, after: 27000 },
  { month: "Oct", before: 51000, after: 29000 },
  { month: "Nov", before: 47000, after: 25000 },
  { month: "Dec", before: 53000, after: 30000 },
];

const trendData = [
  { day: "Mon", cost: 1800 },
  { day: "Tue", cost: 1650 },
  { day: "Wed", cost: 1400 },
  { day: "Thu", cost: 1200 },
  { day: "Fri", cost: 1100 },
  { day: "Sat", cost: 950 },
  { day: "Sun", cost: 880 },
];

const Dashboard = () => {
  return (
    <section id="dashboard" className="py-24 bg-muted/50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            See Your Savings in
            <span className="text-gradient"> Real Time</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A powerful dashboard that makes cloud cost data actionable and clear.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-card rounded-3xl shadow-card-hover border border-border p-6 md:p-10"
        >
          {/* Stats row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {[
              { label: "Monthly Spend", value: "$30,240", change: "-18%", positive: true },
              { label: "Savings This Month", value: "$22,760", change: "+42%", positive: true },
              { label: "Idle Resources", value: "23", change: "-8", positive: true },
              { label: "Optimization Score", value: "94/100", change: "+12", positive: true },
            ].map((stat) => (
              <div key={stat.label} className="bg-muted/50 rounded-xl p-4 md:p-5">
                <div className="text-xs text-muted-foreground mb-1">{stat.label}</div>
                <div className="font-display text-xl md:text-2xl font-bold text-foreground">{stat.value}</div>
                <div className="text-xs font-medium text-success mt-1">{stat.change}</div>
              </div>
            ))}
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            <div className="lg:col-span-3">
              <h3 className="font-display text-sm font-semibold text-foreground mb-4">Cost Before vs After Optimization</h3>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={monthlyData} barGap={4}>
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(215 16% 47%)' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(215 16% 47%)' }} tickFormatter={(v) => `$${v / 1000}k`} />
                  <Tooltip
                    contentStyle={{ background: 'hsl(220 25% 97%)', border: '1px solid hsl(214 20% 88%)', borderRadius: '12px', fontSize: '13px' }}
                    formatter={(value: number) => [`$${value.toLocaleString()}`, '']}
                  />
                  <Bar dataKey="before" fill="hsl(220 20% 80%)" radius={[6, 6, 0, 0]} name="Before" />
                  <Bar dataKey="after" fill="hsl(205 100% 55%)" radius={[6, 6, 0, 0]} name="After" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="lg:col-span-2">
              <h3 className="font-display text-sm font-semibold text-foreground mb-4">Daily Cost Trend</h3>
              <ResponsiveContainer width="100%" height={260}>
                <AreaChart data={trendData}>
                  <defs>
                    <linearGradient id="costGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(160 60% 45%)" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="hsl(160 60% 45%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(215 16% 47%)' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(215 16% 47%)' }} tickFormatter={(v) => `$${v}`} />
                  <Tooltip
                    contentStyle={{ background: 'hsl(220 25% 97%)', border: '1px solid hsl(214 20% 88%)', borderRadius: '12px', fontSize: '13px' }}
                  />
                  <Area type="monotone" dataKey="cost" stroke="hsl(160 60% 45%)" strokeWidth={2} fill="url(#costGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Dashboard;
