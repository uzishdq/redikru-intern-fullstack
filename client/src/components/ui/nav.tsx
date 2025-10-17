import React from "react";
import { Button } from "./button";

export default function Nav({ logout }: { logout: () => void }) {
  return (
    <nav className="flex justify-between items-center p-4 shadow-md bg-white sticky top-0 z-50">
      <h1 className="text-xl font-semibold">Manajemen Produk</h1>
      <Button variant="destructive" onClick={logout}>
        Logout
      </Button>
    </nav>
  );
}
