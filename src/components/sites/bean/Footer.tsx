import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const lists = [
  { title: "Chính sách", items: [["Chính sách thành viên", "/chinh-sach-thanh-vien"], ["Chính sách thanh toán", "/chinh-sach-thanh-toan"], ["Chính sách đổi sản phẩm", "/chinh-sach-doi-san-pham"], ["Chính sách bảo mật", "/chinh-sach-bao-mat"], ["Điều khoản & Điều kiện", "/dieu-khoan-va-dieu-kien"]] },
  { title: "Thực đơn", items: [["Khai vị", "/khai-vi"], ["Món chính", "/mon-chinh"], ["Hải sản", "/hai-san"], ["Bò & Steak", "/bo-steak"], ["Tráng miệng", "/trang-mieng"], ["Đồ uống", "/do-uong"]] },
];

export default function Footer() {
  return <footer className="bg-[#041e1d] text-white">
    <div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-12 md:grid-cols-2 md:px-6 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr] lg:py-16">
      <div>
        {/* eslint-disable-next-line @next/next/no-img-element */}<img src="/images/logo.webp" alt="Bean Restaurant" className="mb-5 h-14 w-auto" />
        <p className="max-w-sm text-sm leading-7 text-white/65">Mang đến trải nghiệm ẩm thực tinh tế với những món ăn được chế biến chỉn chu, trọn vị trong từng khoảnh khắc.</p>
        <div className="mt-5 space-y-3 text-sm text-white/75">
          <p className="flex gap-3"><MapPin size={17} className="shrink-0 text-[#c09342]" /> NAD Technologies, TP. Hồ Chí Minh</p>
          <p className="flex gap-3"><Phone size={17} className="shrink-0 text-[#c09342]" /><a href="tel:0859571638">0859 571 638</a></p>
          <p className="flex gap-3"><Mail size={17} className="shrink-0 text-[#c09342]" /><a href="mailto:nad.duyna@gmail.com">nad.duyna@gmail.com</a></p>
          <p className="flex gap-3"><Clock size={17} className="shrink-0 text-[#c09342]" />10:00 – 22:30 mỗi ngày</p>
        </div>
      </div>
      {lists.map((list) => <div key={list.title}><h2 className="mb-5 font-heading text-xl">{list.title}</h2><ul className="space-y-3 text-sm text-white/65">{list.items.map(([label, href]) => <li key={href}><Link href={href} className="transition hover:text-[#c09342]">{label}</Link></li>)}</ul></div>)}
      <div><h2 className="mb-5 font-heading text-xl">Đăng ký nhận tin</h2><p className="mb-4 text-sm leading-6 text-white/65">Đăng ký để nhận những tin tức và ưu đãi mới nhất từ Bean Restaurant.</p><form className="flex" action="/tin-tuc"><label htmlFor="newsletter" className="sr-only">Địa chỉ email</label><input id="newsletter" type="email" placeholder="Email của bạn" className="min-w-0 flex-1 rounded-l-full border border-white/20 bg-white/5 px-4 py-3 text-sm outline-none placeholder:text-white/40 focus:border-[#c09342]" /><button className="rounded-r-full bg-[#c09342] px-4 text-xs font-bold uppercase tracking-wide">Đăng ký</button></form></div>
    </div>
    <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-white/55">© Bean Restaurant · Design &amp; development by <a href="https://nadtech.app/" className="text-[#c09342]">NAD</a></div>
  </footer>;
}
