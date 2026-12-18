import { ArrowDown, ArrowUp } from "lucide-react";

type Item = { id: string; name_bn: string; price: number; image_url?: string | null };
type Props = { products?: Item[]; ids: string[]; onChange: (ids: string[]) => void };

export default function SalesProductOrder({ products = [], ids, onChange }: Props) {
  const ranks = new Map(ids.map((id, index) => [id, index]));
  const byId = new Map(products.map(p => [p.id, p]));
  const ordered = [
    ...ids.flatMap(id => byId.get(id) ?? []),
    ...products.filter(p => !ranks.has(p.id)),
  ];

  function move(index: number, offset: number) {
    const next = [...ids];
    const [id] = next.splice(index, 1);
    next.splice(index + offset, 0, id);
    onChange(next);
  }

  return (
    <div className="max-h-60 overflow-y-auto rounded-md border divide-y">
      {ordered.map(product => {
        const index = ranks.get(product.id);
        return (
          <div key={product.id} className="flex items-center gap-1 px-2 py-1 text-sm hover:bg-muted">
            <label className="flex min-w-0 flex-1 items-center gap-2 cursor-pointer min-h-9">
              <input type="checkbox" checked={index !== undefined}
                onChange={() => onChange(index === undefined ? [...ids, product.id] : ids.filter(id => id !== product.id))} />
              {product.image_url && <img src={product.image_url} alt="" className="h-6 w-6 rounded object-cover" />}
              <span className="flex-1 min-w-0 break-words">{product.name_bn}</span>
              <span className="text-xs text-muted-foreground">৳{product.price}</span>
            </label>
            {index !== undefined && ids.length > 1 && (
              <div className="flex shrink-0">
                {[-1, 1].map(step => {
                  const label = step < 0 ? "উপরে নিন" : "নিচে নিন";
                  const Icon = step < 0 ? ArrowUp : ArrowDown;
                  return (
                    <button key={step} type="button" title={label} aria-label={product.name_bn + " " + label}
                      disabled={index + step < 0 || index + step >= ids.length}
                      className="grid h-9 w-9 place-items-center rounded hover:bg-background disabled:opacity-25"
                      onClick={() => move(index, step)}>
                      <Icon size={16} aria-hidden="true" />
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
