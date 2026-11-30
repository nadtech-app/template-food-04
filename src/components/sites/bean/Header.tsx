import Link from "next/link";
import { Menu, Phone } from "lucide-react";
import { pages as data } from "@/lib/site-data";

const home = data.find((page) => page.type === "home")!;
const links = home.navigation!;
const topLinks = links.filter((item) => ["Trang chủ", "Giới thiệu", "Tin tức", "Thư viện ảnh", "FAQs", "Liên hệ", "Đặt bàn"].includes(item.label));
const menuLinks = links.filter((item) => !["Trang chủ", "Giới thiệu", "Thực đơn", "Menu", "Thư viện ảnh", "FAQs", "Tin tức", "Liên hệ", "Đặt bàn", "0"].includes(item.label));

export default function Header() {
  return (
    <header className="relative z-20 bg-[#102b2a] text-white">
      <div className="hidden border-b border-white/10 md:block">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between px-6 py-2 text-xs text-white/70">
          <span>Chào mừng bạn đến với Bean Restaurant</span>
          <div className="flex gap-6"><Link href="/he-thong-cua-hang">Hệ thống chi nhánh</Link><Link href="/lien-he">Liên hệ</Link><a href="tel:0859571638">0859 571 638</a></div>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-5 px-5 py-3 md:px-6 md:py-4">
        <Link href="/" aria-label="Bean Restaurant trang chủ" className="shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}<img src="/images/logo.webp" alt="Bean Restaurant" className="h-12 w-auto object-contain md:h-[58px]" />
        </Link>
        <nav className="hidden items-center gap-5 xl:flex">
          {topLinks.slice(0, 2).map((item) => <Link key={item.href} href={item.href} className="text-[11px] font-semibold uppercase tracking-[.09em] text-white/85 transition hover:text-[#c09342]">{item.label}</Link>)}
          <details className="group relative">
            <summary className="cursor-pointer list-none text-[11px] font-semibold uppercase tracking-[.09em] text-white/85 transition hover:text-[#c09342]">Thực đơn⌄</summary>
            <div className="absolute left-0 top-7 grid min-w-56 grid-cols-2 gap-x-5 rounded-xl bg-[#102b2a] p-4 shadow-xl">
              {menuLinks.map((item) => <Link key={item.href} href={item.href} className="py-2 text-xs text-white/80 hover:text-[#e7cf98]">{item.label}</Link>)}
            </div>
          </details>
          {topLinks.slice(2).map((item) => <Link key={item.href} href={item.href} className="text-[11px] font-semibold uppercase tracking-[.09em] text-white/85 transition hover:text-[#c09342]">{item.label}</Link>)}
        </nav>
        <div className="flex items-center gap-3">
          <a href="tel:0859571638" className="hidden items-center gap-2 rounded-full border border-[#c09342] px-4 py-2 text-xs font-semibold text-[#e7cf98] lg:flex"><Phone size={14} /> Đặt bàn: 0859 571 638</a>
          <details className="relative xl:hidden">
            <summary aria-label="Mở menu" className="grid size-10 cursor-pointer list-none place-items-center rounded-full border border-white/20"><Menu size={19} /></summary>
            <nav className="absolute right-0 top-12 flex w-[min(88vw,340px)] flex-col rounded-xl bg-[#102b2a] p-3 shadow-2xl">
              {topLinks.map((item) => <Link key={item.href} href={item.href} className="rounded-lg px-3 py-3 text-sm hover:bg-white/10">{item.label}</Link>)}
              <p className="px-3 pt-3 text-[10px] font-semibold uppercase tracking-[.2em] text-[#e7cf98]">Thực đơn</p>
              {menuLinks.map((item) => <Link key={item.href} href={item.href} className="rounded-lg px-3 py-3 text-sm hover:bg-white/10">{item.label}</Link>)}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
