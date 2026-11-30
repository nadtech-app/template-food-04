import Link from "next/link";

type Product = { slug: string; title: string; product?: { image?: string | null; price?: string } };

export default function ProductCard({ page }: { page: Product }) {
  return <Link href={`/${page.slug}`} className="group overflow-hidden rounded-xl border border-[#e7e1d5] bg-white transition hover:-translate-y-1 hover:shadow-lg">
    <div className="aspect-square overflow-hidden bg-[#eee9df]">
      {page.product?.image && <img src={page.product.image} alt={page.title} loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-105" />}
    </div>
    <div className="p-4"><h3 className="font-heading text-lg leading-snug">{page.title}</h3><p className="mt-2 text-sm font-semibold text-[#9d7436]">{page.product?.price}</p></div>
  </Link>;
}
