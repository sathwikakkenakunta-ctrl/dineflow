import { useMemo, useState } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { DataTable } from "../components/ui/DataTable";
import { PageHeader } from "../components/ui/PageHeader";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { Modal } from "../components/ui/Modal";
import { ConfirmDialog } from "../components/ui/ConfirmDialog";
import { useAppStore } from "../store/useAppStore";
import type { Order, Status } from "../types";
const money = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const field =
  "focus w-full rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-3 py-2.5 text-sm";
export default function Orders() {
  const data = useAppStore((s) => s.orders),
    add = useAppStore((s) => s.addOrder),
    update = useAppStore((s) => s.updateOrder),
    remove = useAppStore((s) => s.deleteOrder);
  const [open, setOpen] = useState(false), [deleting,setDeleting]=useState<string|null>(null);
  const columns = useMemo<ColumnDef<Order>[]>(
    () => [
      {
        accessorKey: "id",
        header: "Order",
        cell: (i) => <b>{i.getValue<string>()}</b>,
      },
      { accessorKey: "customer", header: "Customer" },
      { accessorKey: "type", header: "Type" },
      {
        accessorKey: "total",
        header: "Total",
        cell: (i) => <b>{money(i.getValue<number>())}</b>,
      },
      {
        accessorKey: "payment",
        header: "Payment",
        cell: (i) => <Badge>{i.getValue<string>()}</Badge>,
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: (i) => (
          <select
            aria-label={`Status for ${i.row.original.id}`}
            className="focus rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2 text-xs"
            value={i.getValue<string>()}
            onChange={(e) => {
              update(i.row.original.id, { status: e.target.value as Status });
              toast.success("Order status updated");
            }}
          >
            {["Pending", "Preparing", "Ready", "Completed", "Cancelled"].map(
              (s) => (
                <option key={s}>{s}</option>
              ),
            )}
          </select>
        ),
      },
      {
        id: "actions",
        header: "",
        cell: (i) => (
          <button
            aria-label="Delete order"
            className="focus rounded-lg p-2 text-[var(--muted)] hover:bg-red-500/10 hover:text-red-500"
            onClick={()=>setDeleting(i.row.original.id)}
          >
            <Trash2 size={16} />
          </button>
        ),
      },
    ],
    [update],
  );
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    add({
      id: `#DF-${1050 + data.length}`,
      customer: String(f.get("customer")),
      items: Number(f.get("items")),
      total: Number(f.get("total")),
      status: "Pending",
      payment: "Pending",
      type: String(f.get("type")) as Order["type"],
      createdAt: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    });
    setOpen(false);
    toast.success("Order created");
  }
  return (
    <>
      <PageHeader
        title="Orders"
        description="Track service from order creation through payment and completion."
        action={
          <Button onClick={() => setOpen(true)}>
            <Plus size={17} />
            Create order
          </Button>
        }
      />
      <DataTable
        data={data}
        columns={columns}
        searchLabel="Search orders or customers"
      />
      <Modal open={open} onClose={() => setOpen(false)} title="Create order">
        <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-medium">
            Customer
            <input
              required
              name="customer"
              className={`${field} mt-2`}
              placeholder="Customer name"
            />
          </label>
          <label className="text-sm font-medium">
            Order type
            <select name="type" className={`${field} mt-2`}>
              <option>Dine in</option>
              <option>Takeaway</option>
              <option>Delivery</option>
            </select>
          </label>
          <label className="text-sm font-medium">
            Items
            <input
              required
              min="1"
              type="number"
              name="items"
              className={`${field} mt-2`}
              defaultValue="1"
            />
          </label>
          <label className="text-sm font-medium">
            Total
            <input
              required
              min="1"
              type="number"
              name="total"
              className={`${field} mt-2`}
              placeholder="₹"
            />
          </label>
          <div className="flex justify-end gap-3 sm:col-span-2">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit">Create order</Button>
          </div>
        </form>
      </Modal>
      <ConfirmDialog open={!!deleting} onClose={()=>setDeleting(null)} onConfirm={()=>{if(deleting)remove(deleting);setDeleting(null);toast.success('Order deleted')}} title="Delete order"/>
    </>
  );
}
