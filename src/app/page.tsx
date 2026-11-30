import Link from "next/link";
import { pages as data } from "@/lib/site-data";
import ProductCard from "@/components/sites/bean/ProductCard";

const home = data.find((page) => page.type === "home")!;
const products = data.filter((page) => page.type === "product");
const articles = data.filter((page) => page.type === "article");

export default function Home() {
  const hero = home.sections!.find((section) => section.key === "section_slider");
  return <>
    <section className="relative flex min-h-[520px] items-center overflow-hidden bg-[#29251f] text-white md:min-h-[650px]">
      {hero?.video ? <video src={hero.video} autoPlay muted loop playsInline className="absolute inset-0 size-full object-cover opacity-55" /> : hero?.images[0] && <img src={hero.images[0]} alt="" className="absolute inset-0 size-full object-cover opacity-55" />}
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-transparent" />
      <div className="relative mx-auto w-full max-w-[1240px] px-6 py-20">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[.32em] text-[#dfb879]">Bean Restaurant · since 2020</p>
        <h1 className="max-w-2xl font-heading text-5xl leading-[1.08] md:text-7xl">Trải Nghiệm Ẩm Thực Đẳng Cấp</h1>
        <p className="mt-5 max-w-lg text-lg text-white/80">Thưởng Thức Tinh Hoa Mỗi Món Ăn</p>
        <Link href="/menu" className="mt-8 inline-flex rounded-full bg-[#bd9350] px-7 py-3 text-xs font-bold uppercase tracking-widest">Khám phá thực đơn</Link>
      </div>
    </section>
    <section className="mx-auto max-w-[1240px] px-5 py-16 md:px-6">
      <div className="mb-8 text-center"><p className="eyebrow">Ẩm thực cao cấp</p><h2 className="section-title">Thực Đơn Ngon Miệng</h2></div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{products.slice(0, 8).map((p) => <ProductCard key={p.slug} page={p} />)}</div>
      <div className="mt-8 text-center"><Link href="/collections/all" className="text-sm font-semibold text-[#a77b37]">Xem tất cả sản phẩm →</Link></div>
    </section>
    {home.sections!.filter((s) => !['section_slider','section_product_tab','section_blog','section_instagram'].includes(s.key)).map((section) => (
      <section key={section.key} className="border-t border-[#e5dfd2] bg-white/45 py-14 md:py-20">
        <div className="mx-auto max-w-[1120px] px-5 md:px-6">
          <p className="eyebrow">Bean Restaurant</p><h2 className="section-title">{section.title}</h2>
          {section.text.length > 0 && <p className="mt-5 max-w-3xl leading-7 text-[#6f6a60]">{section.text[0]}</p>}
          {section.images.length > 0 && <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">{section.images.slice(0,8).map((image) => <img key={image} src={image} alt="" loading="lazy" className="aspect-[4/3] w-full rounded-lg object-cover" />)}</div>}
          {section.links.length > 0 && <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{section.links.slice(0,6).map((link) => <Link key={link.href} href={link.href} className="rounded-xl border border-[#e5dfd2] bg-white p-5 transition hover:-translate-y-1 hover:shadow-md"><span className="font-heading text-xl">{link.title}</span><span className="mt-2 block text-sm text-[#9b763f]">Khám phá →</span></Link>)}</div>}
        </div>
      </section>
    ))}
    {articles.length > 0 && <section className="mx-auto max-w-[1240px] px-5 py-16 md:px-6"><p className="eyebrow">Góc ẩm thực</p><h2 className="section-title mb-8">Câu Chuyện Ẩm Thực Mới Nhất</h2><div className="grid gap-5 md:grid-cols-3">{articles.slice(0,3).map((p) => <Link key={p.slug} href={`/${p.slug}`} className="rounded-xl border border-[#e5dfd2] bg-white p-6"><h3 className="font-heading text-xl">{p.title}</h3><span className="mt-4 block text-xs text-[#9b763f]">Đọc bài viết →</span></Link>)}</div></section>}
  </>;
}
