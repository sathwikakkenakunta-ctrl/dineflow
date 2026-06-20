import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Download } from "lucide-react";
import { toast } from "sonner";
import { revenueData } from "../data/mock";
import { Button } from "../components/ui/Button";
import { PageHeader } from "../components/ui/PageHeader";
const cats = [
  { name: "Mains", value: 48, color: "#7c5cfc" },
  { name: "Starters", value: 22, color: "#35d4a4" },
  { name: "Drinks", value: 18, color: "#ffb84d" },
  { name: "Desserts", value: 12, color: "#ff6f73" },
];
export default function Analytics() {
  return (
    <>
      <PageHeader
        title="Analytics"
        description="Revenue, demand, customer, and product performance in one view."
        action={
          <Button
            variant="secondary"
            onClick={() => toast.success("Analytics export ready")}
          >
            <Download size={17} />
            Export
          </Button>
        }
      />
      <div className="grid gap-5 lg:grid-cols-2">
        <Chart title="Revenue & sales">
          <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0} initialDimension={{width:500,height:288}}>
            <AreaChart data={revenueData}>
              <CartesianGrid stroke="var(--border)" vertical={false} />
              <XAxis dataKey="day" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  borderRadius: 12,
                }}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#7c5cfc"
                fill="#7c5cfc33"
                strokeWidth={3}
              />
            </AreaChart>
          </ResponsiveContainer>
        </Chart>
        <Chart title="Order volume">
          <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0} initialDimension={{width:500,height:288}}>
            <BarChart data={revenueData}>
              <XAxis dataKey="day" axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  borderRadius: 12,
                }}
              />
              <Bar dataKey="orders" fill="#35d4a4" radius={[7, 7, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Chart>
        <Chart title="Popular categories">
          <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0} initialDimension={{width:500,height:288}}>
            <PieChart>
              <Pie
                data={cats}
                dataKey="value"
                innerRadius={65}
                outerRadius={100}
                paddingAngle={4}
              >
                {cats.map((c) => (
                  <Cell key={c.name} fill={c.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  borderRadius: 12,
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </Chart>
        <section className="card p-6">
          <h2 className="font-display font-bold">Peak service hours</h2>
          <p className="text-xs text-[var(--muted)]">Orders by hour</p>
          {[
            ["12 PM–2 PM", 82],
            ["7 PM–9 PM", 96],
            ["9 PM–11 PM", 68],
            ["4 PM–6 PM", 42],
          ].map(([x, v]) => (
            <div className="mt-6" key={x}>
              <div className="mb-2 flex justify-between text-sm">
                <span>{x}</span>
                <b>{v}%</b>
              </div>
              <div className="h-2 rounded-full bg-[var(--surface-2)]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-brand to-blue-500"
                  style={{ width: `${v}%` }}
                />
              </div>
            </div>
          ))}
        </section>
      </div>
    </>
  );
}
function Chart({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="card p-6">
      <h2 className="font-display font-bold">{title}</h2>
      <p className="text-xs text-[var(--muted)]">Last 7 days</p>
      <div className="mt-5 h-72">{children}</div>
    </section>
  );
}
