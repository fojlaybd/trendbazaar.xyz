import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import SalesProductOrder from "@/components/admin/SalesProductOrder";

it("reorders linked products independently of catalog order and preserves selection", () => {
  const products = ["Black", "Combo", "Blue", "Olive"].map(id => ({ id, name_bn: id, price: 990 }));
  const onChange = vi.fn();
  const editor = (ids: string[]) => <SalesProductOrder products={products} ids={ids} onChange={onChange} />;
  const { rerender } = render(editor(["Combo", "Blue", "Black"]));
  const click = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
  click("Combo উপরে নিন");
  expect(onChange).not.toHaveBeenCalled();
  click("Combo নিচে নিন");
  expect(onChange).toHaveBeenCalledWith(["Blue", "Combo", "Black"]);
  rerender(editor(onChange.mock.lastCall![0]));
  click("Combo নিচে নিন");
  expect(onChange).toHaveBeenLastCalledWith(["Blue", "Black", "Combo"]);
  rerender(editor(onChange.mock.lastCall![0].join(",").split(",")));
  expect(screen.getAllByRole("checkbox").map(el => el.closest("label")?.textContent))
    .toEqual(["Blue৳990", "Black৳990", "Combo৳990", "Olive৳990"]);
  click("Combo নিচে নিন");
  expect(onChange).toHaveBeenCalledTimes(2);
  click("Combo উপরে নিন");
  expect(onChange).toHaveBeenLastCalledWith(["Blue", "Combo", "Black"]);
  fireEvent.click(screen.getByRole("checkbox", { name: /Olive/ }));
  expect(onChange).toHaveBeenLastCalledWith(["Blue", "Black", "Combo", "Olive"]);
});

it("moves directly to the last visible position even with a deleted link", () => {
  const products = ["Blue", "Combo", "Black"].map(id => ({ id, name_bn: id, price: 990 }));
  const onChange = vi.fn();
  const { getByRole } = render(
    <SalesProductOrder products={products} ids={["Combo", "Blue", "Black", "deleted"]} onChange={onChange} />
  );
  fireEvent.change(getByRole("combobox", { name: "Combo অবস্থান" }), { target: { value: "3" } });
  expect(onChange).toHaveBeenCalledWith(["Blue", "Black", "Combo"]);
});
