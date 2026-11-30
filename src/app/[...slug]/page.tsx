import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Mail, MapPin, Phone } from "lucide-react";
import { pages as data } from "@/lib/site-data";
import ProductCard from "@/components/sites/bean/ProductCard";

export const dynamicParams = false;
export function generateStaticParams() {
  return data.filter((page) => page.path !== "/").map((page) => ({ slug: page.path.split("/").filter(Boolean) }));
}

type Props = { params: Promise<{ slug: string[] }> };
async function current({ params }: Props) {
  const slug = (await params).slug.join("/").replace(/\.html$/, "");
  return data.find((page) => page.slug.replace(/\.html$/, "") === slug || page.path.slice(1).replace(/\.html$/, "") === slug);
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const page = await current(props);
  return { title: page?.title ?? "Bean Restaurant" };
}

export default async function Page(props: Props) {
  const page = await current(props);
  if (!page) notFound();
  const products = data.filter((item) => item.type === "product");
  const crumbs = page.breadcrumbs ?? [];
  return <>
    <section className="bg-[#e9e3d7] px-5 py-12 md:py-16">
      <div className="mx-auto max-w-[1240px]">
        <div className="mb-4 flex flex-wrap gap-2 text-xs text-[#777064]"><Link href="/">Trang chủ</Link>{crumbs.map((crumb, i) => <span key={`${crumb.label}-${i}`}>/ {crumb.label}</span>)}</div>
        <p className="eyebrow">Bean Restaurant</p><h1 className="max-w-4xl font-heading text-3xl leading-tight md:text-5xl">{page.title}</h1>
      </div>
    </section>
    {page.type === "product" ? <article className="mx-auto grid max-w-[1120px] gap-10 px-5 py-12 md:grid-cols-2 md:px-6 md:py-16">
      <div className="overflow-hidden rounded-xl bg-[#eee9df]">{page.product?.image && <img src={page.product.image} alt={page.title} className="aspect-square w-full object-cover" />}</div>
      <div className="self-center"><p className="text-xs uppercase tracking-[.18em] text-[#92703c]">Bean Restaurant · Món đặc sắc</p><h2 className="mt-3 font-heading text-3xl">{page.title}</h2><p className="mt-4 text-2xl font-semibold text-[#a77b37]">{page.product?.price}</p><p className="mt-5 leading-7 text-[#6f6a60]">{page.product?.description}</p><a href="tel:0859571638" className="mt-7 inline-flex rounded-full bg-[#a77b37] px-7 py-3 text-sm font-bold text-white">Đặt món · 0859 571 638</a></div>
      <div className="detail-content md:col-span-2" dangerouslySetInnerHTML={{ __html: page.body ?? "" }} />
    </article> : page.type === "article" ? <article className="mx-auto max-w-[900px] px-5 py-12 md:px-6 md:py-16"><p className="mb-7 text-sm text-[#827a6d]">Bean Restaurant · 24/08/2026</p><div className="detail-content" dangerouslySetInnerHTML={{ __html: page.body ?? "" }} /></article> : page.type === "listing" ? <section className="mx-auto max-w-[1240px] px-5 py-12 md:px-6 md:py-16">{page.slug === "tin-tuc" ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{page.cards?.map((card) => <Link key={card.href} href={card.href} className="overflow-hidden rounded-xl border border-[#e7e1d5] bg-white">{card.image && <img src={card.image} alt="" className="aspect-[16/10] w-full object-cover" />}<h2 className="p-5 font-heading text-xl">{card.title}</h2></Link>)}</div> : <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{products.map((item) => <ProductCard key={item.slug} page={item} />)}</div>}</section> : <section className="mx-auto max-w-[1000px] px-5 py-12 md:px-6 md:py-16">
      {(page.images ?? []).length > 0 && <div className="mb-8 grid grid-cols-2 gap-3 md:grid-cols-3">{page.images!.slice(0,9).map((image) => <img key={image} src={image} alt="" loading="lazy" className="aspect-[4/3] w-full rounded-lg object-cover" />)}</div>}
      {(page.blocks ?? []).length > 0 ? <div className="space-y-4">{page.blocks!.map((block, index) => index === 0 || block.length < 90 ? <h2 key={`${index}-${block}`} className="font-heading text-xl">{block}</h2> : <p key={`${index}-${block}`} className="leading-8 text-[#615c52]">{block}</p>)}</div> : <p className="text-[#6f6a60]">{page.title}</p>}
      {page.slug === "lien-he" && <div className="mt-10 grid gap-6 rounded-xl bg-white p-6 sm:grid-cols-3"><p><MapPin className="mb-2 text-[#a77b37]" />TP. Hồ Chí Minh</p><a href="tel:0859571638"><Phone className="mb-2 text-[#a77b37]" />0859 571 638</a><a href="mailto:nad.duyna@gmail.com"><Mail className="mb-2 text-[#a77b37]" />nad.duyna@gmail.com</a></div>}
    </section>}
  </>;
}
