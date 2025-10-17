import type { createProductSchemaType } from "@/lib/schema-validation";

export type TProduct = {
  id: string;
  name: string;
  description: string | null;
  user_id: string;
  created_at: string;
  updated_at: string | null;
};

const API_URL = import.meta.env.VITE_BASE_API;
const token = localStorage.getItem("accessToken");

export const fetchProducts = async (page = 1, limit = 10) => {
  const res = await fetch(`${API_URL}/products?page=${page}&limit=${limit}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Gagal mengambil data produk");

  const json = await res.json();

  return {
    products: json.data.products,
    total: json.data.total,
  };
};

export const fetchProductById = async (id: string) => {
  const res = await fetch(`${API_URL}/products/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!res.ok) throw new Error("Produk tidak ditemukan");
  return res.json();
};

export const createProduct = async (data: createProductSchemaType) => {
  const res = await fetch(`${API_URL}/products`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Gagal menambahkan produk");
  return res.json();
};

export const updateProduct = async (
  id: string,
  data: createProductSchemaType
) => {
  const res = await fetch(`${API_URL}/products/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Gagal mengubah produk");
  return res.json();
};

export const deleteProduct = async (id: string) => {
  const res = await fetch(`${API_URL}/products/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!res.ok) throw new Error("Gagal menghapus produk");
  return res.json();
};
