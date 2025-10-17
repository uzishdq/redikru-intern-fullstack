import React, { useCallback } from "react";
import Nav from "@/components/ui/nav";
import { useAuth } from "@/context/use-auth";
import { deleteProduct, fetchProducts, type TProduct } from "@/api/product.api";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/data-table";
import { FormModal } from "@/components/modals/form-modal";
import FormProduct from "@/components/product/form-product";
import { ConfirmDialog } from "@/components/modals/confim-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ArrowUpDown, MoreHorizontal } from "lucide-react";
import type { ColumnDef } from "@tanstack/react-table";

export default function ProductPage() {
  const { logout } = useAuth();
  const [data, setData] = React.useState<TProduct[]>([]);
  const [total, setTotal] = React.useState(0);
  const [page, setPage] = React.useState(1);
  const [loading, setLoading] = React.useState(false);

  const [showForm, setShowForm] = React.useState(false);
  const [editingProduct, setEditingProduct] = React.useState<TProduct | null>(
    null
  );
  const [showConfirm, setShowConfirm] = React.useState(false);
  const [deletingId, setDeletingId] = React.useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const res = await fetchProducts(page, 10);
    setData(res.products);
    setTotal(res.total);
    setLoading(false);
  }, [page]);

  React.useEffect(() => {
    load();
  }, [load]);

  const handleDelete = async () => {
    if (!deletingId) return;
    try {
      const res = await deleteProduct(deletingId);
      toast.success(res.message || "Produk berhasil disimpan");
      load();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      toast.error(err.message || "Terjadi kesalahan saat hapus produk.");
    }
  };

  const columns: ColumnDef<TProduct>[] = [
    {
      accessorKey: "name",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Name
            <ArrowUpDown />
          </Button>
        );
      },
      cell: ({ row }) => (
        <div className="lowercase">{row.getValue("name")}</div>
      ),
    },
    {
      accessorKey: "description",
      header: "Description",
      cell: ({ row }) => (
        <div className="capitalize">{row.getValue("description")}</div>
      ),
    },
    {
      accessorKey: "created_at",
      header: "Tanggal",
      cell: ({ row }) => (
        <div className="capitalize">{row.getValue("created_at")}</div>
      ),
    },

    {
      id: "actions",
      enableHiding: false,
      cell: ({ row }) => {
        const data = row.original;
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem
                onClick={() => {
                  setEditingProduct(data);
                  setShowForm(true);
                }}
              >
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => {
                  setDeletingId(data.id);
                  setShowConfirm(true);
                }}
              >
                Hapus
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];

  return (
    <div className="min-h-screen space-y-6 bg-gray-50">
      <Nav logout={logout} />

      <DataTable
        title="Data Produk"
        description="Silahkan liat liat ya"
        data={data}
        columns={columns}
        total={total}
        page={page}
        onPageChange={setPage}
        loading={loading}
        onAdd={() => {
          setEditingProduct(null);
          setShowForm(true);
        }}
      />

      <FormModal
        open={showForm}
        title={editingProduct ? "Edit Produk" : "Tambah Produk"}
        onClose={() => setShowForm(false)}
      >
        <FormProduct
          product={editingProduct}
          onSuccess={() => {
            setShowForm(false);
            load();
          }}
          onCancel={() => setShowForm(false)}
        />
      </FormModal>

      <ConfirmDialog
        open={showConfirm}
        title="Hapus Produk?"
        description="Tindakan ini tidak dapat dibatalkan."
        onConfirm={handleDelete}
        onClose={() => setShowConfirm(false)}
      />
    </div>
  );
}
