import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import VariationSelector from "@/components/salespage/VariationSelector";
import type { ProductVariation } from "@/types";

it("shows only size names and passes the original priced option to checkout", () => {
  const sizes: ProductVariation[] = ["S", "M", "L", "XL"].map((name, i) => ({
    id: name, product_id: "p", variation_name: name, variation_type: "size",
    group_name: "সাইজ", price: i * 10, stock: 50, sort_order: i,
    is_default: !i, image_url: null, created_at: "",
  }));
  const onSelect = vi.fn();
  render(<VariationSelector variations={sizes} variationType="size" selected={[sizes[0]]}
    onSelect={onSelect} primaryColor="#123456" accentColor="#456789" priceUnit="৳" />);
  expect(screen.getAllByRole("button").map(b => b.textContent)).toEqual(["S", "M", "L", "XL"]);
  fireEvent.click(screen.getByRole("button", { name: "XL" }));
  expect(onSelect).toHaveBeenCalledWith([sizes[3]]);
});
