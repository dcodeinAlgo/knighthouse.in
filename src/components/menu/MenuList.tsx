import { DietMark } from "@/components/menu/DietMark";
import type { MenuCategory } from "@/data/menu";
import { formatPrice } from "@/lib/utils";

type MenuListProps = {
  categories: MenuCategory[];
};

export function MenuList({ categories }: MenuListProps) {
  return (
    <div className="space-y-12 sm:space-y-16">
      {categories.map((category) => (
        <section key={category.id} id={category.id} className="scroll-mt-28">
          <div className="border-b border-walnut/20 pb-3">
            <h2 className="font-display text-xl tracking-[0.08em] text-ink sm:text-3xl">
              {category.title}
            </h2>
          </div>
          {category.note ? (
            <p className="mt-3 text-xs tracking-[0.08em] uppercase text-bark/70">{category.note}</p>
          ) : null}
          <ul className="mt-5 divide-y divide-walnut/10 sm:mt-6">
            {category.items.map((item) => (
              <li key={item.name} className="py-4 sm:py-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex min-w-0 items-start gap-3">
                    <span className="mt-2 shrink-0">
                      <DietMark diet={item.diet} />
                    </span>
                    <h3 className="font-display text-base tracking-[0.04em] text-ink sm:text-lg">
                      {item.name}
                    </h3>
                  </div>
                  <p className="shrink-0 pt-0.5 text-sm tabular-nums tracking-[0.06em] text-bark">
                    {formatPrice(item.price)}
                  </p>
                </div>
                {item.description ? (
                  <p className="mt-1.5 pl-5 text-sm leading-relaxed text-walnut/70">
                    {item.description}
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
