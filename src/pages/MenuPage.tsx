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
import type { MenuItem } from "../types";
const field =
  "focus w-full rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-3 py-2.5 text-sm";
export default function MenuPage() {
  const data = useAppStore((s) => s.menu),
    add = useAppStore((s) => s.addMenuItem),
    update = useAppStore((s) => s.updateMenuItem),
    remove = useAppStore((s) => s.deleteMenuItem);
  const [open, setOpen] = useState(false), [deleting,setDeleting]=useState<string|null>(null);
  const columns = useMemo<ColumnDef<MenuItem>[]>(
    () => [
      {
        accessorKey: "name",
        header: "Item",
        cell: (i) => (
          <div>
            <b>{i.getValue<string>()}</b>
            {i.row.original.featured && (
              <span className="ml-2 text-xs text-brand">Featured</span>
            )}
          </div>
        ),
      },
      { accessorKey: "category", header: "Category" },
      {
        accessorKey: "price",
        header: "Price",
        cell: (i) => <b>₹{i.getValue<number>()}</b>,
      },
      { accessorKey: "stock", header: "Stock" },
      {
        accessorKey: "available",
        header: "Availability",
        cell: (i) => (
          <button
            onClick={() => {
              update(i.row.original.id, { available: !i.getValue<boolean>() });
              toast.success("Availability updated");
            }}
          >
            <Badge>{i.getValue<boolean>() ? "Active" : "Unavailable"}</Badge>
          </button>
        ),
      },
      {id:'actions',header:'',cell:(i)=><button aria-label="Delete menu item" onClick={()=>setDeleting(i.row.original.id)} className="focus rounded-lg p-2 text-[var(--muted)] hover:bg-red-500/10 hover:text-red-500"><Trash2 size={16}/></button>},
    ],
    [update],
  );
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    add({
      id: crypto.randomUUID(),
      name: String(f.get("name")),
      category: String(f.get("category")),
      price: Number(f.get("price")),
      stock: Number(f.get("stock")),
      available: true,
      featured: false,
    });
    setOpen(false);
    toast.success("Menu item added");
  }
  return (
    <>
      <PageHeader
        title="Menu management"
        description="Manage categories, pricing, availability and stock status."
        action={
          <Button onClick={() => setOpen(true)}>
            <Plus size={17} />
            Add item
          </Button>
        }
      />
      <DataTable
        data={data}
        columns={columns}
        searchLabel="Search menu items"
      />
      <Modal open={open} onClose={() => setOpen(false)} title="Add menu item">
        <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
          {[
            ["name", "Item name", "text"],
            ["category", "Category", "text"],
            ["price", "Price", "number"],
            ["stock", "Stock", "number"],
          ].map(([n, l, t]) => (
            <label className="text-sm font-medium" key={n}>
              {l}
              <input required name={n} type={t} className={`${field} mt-2`} />
            </label>
          ))}
          <div className="flex justify-end gap-3 sm:col-span-2">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit">Add item</Button>
          </div>
        </form>
      </Modal>
      <ConfirmDialog open={!!deleting} onClose={()=>setDeleting(null)} onConfirm={()=>{if(deleting)remove(deleting);setDeleting(null);toast.success('Menu item deleted')}}/>
    </>
  );
}
