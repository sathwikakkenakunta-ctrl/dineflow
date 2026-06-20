import {
  ArrowDownRight,
  ArrowUpRight,
  Clock3,
  DollarSign,
  ShoppingBag,
  Users,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  BarChart,
  Bar,
} from "recharts";
import { revenueData } from "../data/mock";
import { Badge } from "../components/ui/Badge";
import { PageHeader } from "../components/ui/PageHeader";
import { useAppStore } from "../store/useAppStore";
const money = (n: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);
export default function Dashboard() {
  const orders = useAppStore((state) => state.orders);
  const activity = useAppStore((state) => state.activity);
  const stats = [
    ["Today’s revenue", money(82400), "+12.4%", DollarSign, true],
    ["Today’s orders", "103", "+8.1%", ShoppingBag, true],
    ["Pending orders", "8", "-2.3%", Clock3, false],
    ["Customers", "76", "+6.7%", Users, true],
  ] as const;
  return (
    <>
      <PageHeader
        title="Good afternoon, Sathwik"
        description="Here’s what is happening at Ember & Oak today."
        action={<span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/10 px-3 py-1.5 text-xs font-bold text-brand"><i className="size-2 rounded-full bg-brand"/>Demo Mode</span>}
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(([label, value, change, Icon, up]) => (
          <article className="card p-5" key={label}>
            <div className="flex items-center justify-between">
              <span className="grid size-11 place-items-center rounded-2xl bg-brand/10 text-brand">
                <Icon size={21} />
              </span>
              <span
                className={`flex items-center text-xs font-semibold ${up ? "text-emerald-500" : "text-red-500"}`}
              >
                {up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}{" "}
                {change}
              </span>
            </div>
            <p className="mt-5 text-sm text-[var(--muted)]">{label}</p>
            <strong className="mt-1 block font-display text-2xl">
              {value}
            </strong>
          </article>
        ))}
      </div>
      <div className="mt-5 grid gap-5 xl:grid-cols-[1.7fr_1fr]">
        <section className="card p-5">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="font-display font-bold">Revenue trend</h2>
              <p className="text-xs text-[var(--muted)]">Last 7 days</p>
            </div>
            <Badge>+14.2%</Badge>
          </div>
          <div className="h-72">
            <ResponsiveContainer
              width="100%"
              height="100%"
              minWidth={0}
              minHeight={0}
              initialDimension={{ width: 600, height: 288 }}
            >
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#7c5cfc" stopOpacity={0.4} />
                    <stop offset="1" stopColor="#7c5cfc" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="var(--border)" vertical={false} />
                <XAxis
                  dataKey="day"
                  tickLine={false}
                  axisLine={false}
                  fontSize={12}
                />
                <YAxis tickLine={false} axisLine={false} fontSize={11} />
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
                  strokeWidth={3}
                  fill="url(#rev)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>
        <section className="card p-5">
          <h2 className="font-display font-bold">Orders by day</h2>
          <p className="text-xs text-[var(--muted)]">Service volume</p>
          <div className="mt-5 h-72">
            <ResponsiveContainer
              width="100%"
              height="100%"
              minWidth={0}
              minHeight={0}
              initialDimension={{ width: 400, height: 288 }}
            >
              <BarChart data={revenueData}>
                <XAxis
                  dataKey="day"
                  tickLine={false}
                  axisLine={false}
                  fontSize={11}
                />
                <Tooltip
                  contentStyle={{
                    background: "var(--surface)",
                    border: "1px solid var(--border)",
                    borderRadius: 12,
                  }}
                />
                <Bar dataKey="orders" fill="#35d4a4" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>
      <div className="mt-5 grid gap-5 xl:grid-cols-[1.4fr_1fr]">
        <section className="card overflow-hidden">
          <div className="flex items-center justify-between p-5">
            <h2 className="font-display font-bold">Live orders</h2>
            <span className="flex items-center gap-2 text-xs text-emerald-500">
              <i className="size-2 animate-pulse rounded-full bg-emerald-500" />
              Live
            </span>
          </div>
          {orders.slice(0, 4).map((o) => (
            <div
              className="flex items-center justify-between gap-3 border-t border-[var(--border)] px-5 py-4"
              key={o.id}
            >
              <div className="min-w-0">
                <b className="text-sm">
                  {o.id} · {o.customer}
                </b>
                <p className="text-xs text-[var(--muted)]">
                  {o.items} items · {o.type}
                </p>
              </div>
              <div className="text-right">
                <Badge>{o.status}</Badge>
                <p className="mt-1 text-xs font-semibold">{money(o.total)}</p>
              </div>
            </div>
          ))}
        </section>
        <section className="card p-5">
          <h2 className="font-display font-bold">Top selling items</h2>
          {[
            ["Truffle Mushroom Pasta", 82, 480],
            ["Tandoori Paneer Bowl", 68, 420],
            ["Smoked Chicken Pizza", 54, 560],
            ["Citrus Cheesecake", 47, 310],
          ].map(([name, sold, price], i) => (
            <div className="mt-5 flex items-center gap-3" key={name}>
              <span className="grid size-9 place-items-center rounded-xl bg-[var(--surface-2)] text-xs font-bold">
                0{i + 1}
              </span>
              <div className="min-w-0 flex-1">
                <b className="block truncate text-sm">{name}</b>
                <span className="text-xs text-[var(--muted)]">{sold} sold</span>
              </div>
              <b className="text-sm">{money(Number(price))}</b>
            </div>
          ))}
        </section>
      </div>
      <section className="card mt-5 overflow-hidden">
        <div className="flex items-center justify-between p-5"><div><h2 className="font-display font-bold">Recent activity</h2><p className="text-xs text-[var(--muted)]">Persisted locally for this demo</p></div><Badge>Demo data</Badge></div>
        <div className="grid md:grid-cols-2">{activity.slice(0,6).map((item)=><div className="flex gap-3 border-t border-[var(--border)] p-5 md:odd:border-r" key={item.id}><span className="mt-1 size-2 shrink-0 rounded-full bg-brand"/><div><b className="text-sm">{item.action}</b><p className="mt-1 text-xs text-[var(--muted)]">{item.detail} · {item.actor}</p></div><time className="ml-auto shrink-0 text-[10px] text-[var(--muted)]">{item.time}</time></div>)}</div>
      </section>
    </>
  );
}
