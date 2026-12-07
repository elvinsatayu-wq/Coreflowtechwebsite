import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  ChevronRight,
  CloudCog,
  FileText,
  Globe,
  LayoutDashboard,
  MonitorPlay,
  Package,
  Palette,
  Settings,
  Smartphone,
  UserPlus,
  Users,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import CtaBand from "@/components/CtaBand";
import { LineIcon } from "@/components/BrandIcons";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "ระบบ Sale CRM",
  description:
    "ระบบ Sale CRM เฉพาะทางสำหรับธุรกิจของคุณ จ่ายครั้งเดียวจบ 19,000 บาท ไม่จำกัดจำนวนผู้ใช้งาน ฟรีโดเมน .com โฮสติ้ง 1 ปี และปรับโลโก้/โทนสีตาม CI บริษัท",
};

const modules = [
  { icon: LayoutDashboard, title: "Dashboard", text: "ภาพรวมยอดขาย กราฟ และสถิติสำคัญของธุรกิจในหน้าเดียว" },
  { icon: Users, title: "ลูกค้า", text: "ฐานข้อมูลลูกค้า ประวัติการติดต่อ และการซื้อ เรียกดูได้ทันที" },
  { icon: Package, title: "สินค้า", text: "จัดการรายการสินค้าและบริการ พร้อมราคา ใช้ซ้ำได้ทุกดีล" },
  { icon: FileText, title: "เอกสาร", text: "สร้างเอกสารธุรกิจ ติดตามเลขที่เอกสาร วันที่ และสถานะได้ในระบบ" },
  { icon: BarChart3, title: "รายงาน", text: "รายงานยอดขายและผลงานทีมขาย ช่วยตัดสินใจได้แม่นยำขึ้น" },
  { icon: UserPlus, title: "New Leads", text: "รับและติดตามลีดใหม่ แจ้งเตือนบนมือถือ ไม่พลาดโอกาสปิดการขาย" },
];

const perks = [
  { icon: Globe, tag: "ฟรี!", text: "จดโดเมนเนมชื่อบริษัทคุณ (.com) นาน 1 ปี" },
  { icon: CloudCog, tag: "ฟรี!", text: "ค่าเช่าโฮสติ้งและฐานข้อมูลเริ่มต้น นาน 1 ปี" },
  { icon: Palette, tag: "ฟรี!", text: "ใส่โลโก้และปรับโทนสีระบบให้ตรงกับ CI บริษัท" },
  {
    icon: MonitorPlay,
    tag: "พิเศษ!",
    text: "ขึ้นตัวอย่างหน้าจอ (Demo) ให้ลองกดใช้งานจริงก่อน",
    note: "ไม่มีค่าใช้จ่าย — ถูกใจค่อยชำระมัดจำเริ่มงาน",
  },
];

const sidebar = [
  { icon: LayoutDashboard, label: "Dashboard" },
  { icon: Users, label: "ลูกค้า" },
  { icon: Package, label: "สินค้า" },
  { icon: FileText, label: "เอกสาร" },
  { icon: BarChart3, label: "รายงาน" },
  { icon: Settings, label: "ตั้งค่า" },
];

const chart = [22, 34, 28, 46, 40, 58, 72];

function CrmMock() {
  const max = Math.max(...chart);
  return (
    <div className="flex overflow-hidden rounded-2xl bg-white shadow-[0_40px_100px_-40px_rgb(10_26_63/0.6)] ring-1 ring-navy-900/10">
      <aside className="hidden w-40 shrink-0 bg-navy-900 py-5 sm:block">
        <p className="px-4 font-display text-sm font-bold text-white">CoreFlow</p>
        <ul className="mt-5 space-y-1 text-sm">
          {sidebar.map(({ icon: Icon, label }, i) => (
            <li
              key={label}
              className={`flex items-center gap-2.5 px-4 py-2 ${i === 0 ? "bg-brand-500 text-white" : "text-brand-100/80"}`}
            >
              <Icon className="size-4" />
              {label}
            </li>
          ))}
        </ul>
      </aside>
      <div className="min-w-0 flex-1 p-5 sm:p-6">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-navy-900">ภาพรวมการขาย</h3>
          <span className="rounded-md bg-brand-50 px-2 py-1 text-xs text-brand-700">เดือนนี้</span>
        </div>
        <div className="mt-5 grid grid-cols-3 gap-3">
          {[
            { label: "ลูกค้า", value: "342" },
            { label: "ลีดใหม่", value: "12" },
            { label: "ยอดขาย (บาท)", value: "1.2M" },
          ].map(({ label, value }) => (
            <div key={label} className="rounded-xl bg-brand-50/70 p-3">
              <p className="font-display text-xl font-bold text-navy-900">{value}</p>
              <p className="text-xs text-navy-700/60">{label}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 flex h-32 items-end gap-2">
          {chart.map((v, i) => (
            <span
              key={i}
              className="flex-1 rounded-t-md bg-gradient-to-t from-brand-500 to-cyan-tech"
              style={{ height: `${(v / max) * 100}%` }}
            />
          ))}
        </div>
        <div className="mt-5 flex items-center gap-3 rounded-xl border border-navy-900/8 p-3">
          <span className="flex size-10 items-center justify-center rounded-lg bg-brand-500 text-white">
            <UserPlus className="size-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-navy-900">New Leads</p>
            <p className="text-xs text-navy-700/60">มีลีดใหม่รอติดตาม</p>
          </div>
          <span className="rounded-full bg-red-500 px-2 py-0.5 text-xs font-bold text-white">12</span>
        </div>
      </div>
    </div>
  );
}

export default function SaleCrmPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white">
        <div className="bg-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1440px] px-4 pt-8 pb-20 sm:px-6 lg:px-12">
          <nav className="flex items-center gap-1 text-sm text-navy-700/60" aria-label="breadcrumb">
            <Link href="/" className="hover:text-brand-600">
              หน้าหลัก
            </Link>
            <ChevronRight className="size-4" />
            <Link href="/#services" className="hover:text-brand-600">
              บริการของเรา
            </Link>
            <ChevronRight className="size-4" />
            <span className="text-navy-900">ระบบ Sale CRM</span>
          </nav>

          <div className="mt-10 grid items-center gap-14 lg:grid-cols-2">
            <div className="animate-fade-up">
              <span className="inline-flex rounded-full bg-brand-100 px-4 py-1.5 text-sm font-semibold text-brand-700">
                Sale CRM
              </span>
              <h1 className="mt-5 text-4xl leading-[1.2] font-bold text-navy-900 sm:text-5xl lg:text-[3.4rem]">
                ระบบ Sale CRM เฉพาะทาง
                <br />
                <span className="text-gradient">สำหรับธุรกิจของคุณ</span>
              </h1>
              <div className="mt-7 inline-block rounded-2xl bg-gradient-to-br from-navy-900 to-brand-600 px-7 py-5 text-white shadow-xl shadow-brand-500/25">
                <p className="font-semibold text-brand-100">จ่ายครั้งเดียวจบ</p>
                <p className="font-display text-5xl font-bold text-amber-300 sm:text-6xl">
                  19,000 <span className="text-2xl text-white">บาท*</span>
                </p>
                <p className="mt-1 font-medium">(ไม่จำกัดจำนวนผู้ใช้งาน)</p>
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={site.social.line}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-500 px-7 py-3.5 font-semibold text-white shadow-xl shadow-brand-500/30 transition hover:bg-brand-600"
                >
                  <LineIcon className="size-5" />
                  ขอดูตัวอย่างระบบ (Demo) ฟรี
                </a>
                <Link
                  href="/#contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-navy-900/15 bg-white px-7 py-3.5 font-semibold text-navy-900 transition hover:border-brand-500 hover:text-brand-600"
                >
                  สอบถามรายละเอียด
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
            <div className="animate-fade-up [animation-delay:150ms]">
              <CrmMock />
            </div>
          </div>
        </div>
      </section>

      {/* ───────── Package perks ───────── */}
      <section className="bg-brand-50/60 py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
          <SectionHeading
            eyebrow="Starter Package"
            title="สิ่งที่คุณได้รับในแพ็กเกจ"
            description="จ่ายครั้งเดียว 19,000 บาท ใช้งานได้ไม่จำกัดจำนวนผู้ใช้"
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {perks.map(({ icon: Icon, tag, text, note }) => (
              <div key={text} className="rounded-2xl bg-white p-7 shadow-[0_20px_60px_-30px_rgb(10_26_63/0.35)] ring-1 ring-navy-900/5">
                <span className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-navy-700 text-white">
                  <Icon className="size-6" />
                </span>
                <p className="mt-5 text-xl font-bold text-brand-600">{tag}</p>
                <p className="mt-1 font-medium text-navy-900">{text}</p>
                {note && <p className="mt-2 text-sm text-navy-700/70">{note}</p>}
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-navy-700/70">
            * เงื่อนไขเป็นไปตามแพ็กเกจ Starter (จำกัดสิทธิ์โปรโมชัน 5 ธุรกิจแรกต่อเดือน)
          </p>
          <div className="relative mx-auto mt-12 aspect-[1672/941] max-w-5xl overflow-hidden rounded-3xl shadow-2xl shadow-navy-900/20">
            <Image
              src="/images/sale-crm-promo.webp"
              alt="โปรโมชันระบบ Sale CRM — จ่ายครั้งเดียวจบ 19,000 บาท ไม่จำกัดจำนวนผู้ใช้งาน"
              fill
              sizes="(min-width: 1024px) 64rem, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* ───────── Modules ───────── */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
          <SectionHeading
            eyebrow="Features"
            title="ครบทุกเครื่องมือที่ทีมขายต้องการ"
            description="ตั้งแต่ลีดแรกจนถึงปิดการขาย จัดการได้ในระบบเดียว"
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {modules.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="rounded-2xl border border-navy-900/8 p-7 transition hover:border-brand-300 hover:shadow-xl hover:shadow-brand-500/10"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-navy-700 text-white">
                  <Icon className="size-6" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-navy-900">{title}</h3>
                <p className="mt-2 text-navy-700/75">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy-900 py-16">
        <div className="mx-auto grid max-w-[1440px] gap-6 px-4 sm:grid-cols-3 lg:gap-8 sm:px-6 lg:px-12">
          {[
            { icon: Smartphone, title: "ใช้ได้ทั้งคอมและมือถือ", text: "ทีมขายอัปเดตข้อมูลได้ทุกที่" },
            { icon: Users, title: "ไม่จำกัดผู้ใช้งาน", text: "เพิ่มทีมขายได้ไม่มีค่าใช้จ่ายต่อหัว" },
            { icon: Palette, title: "ตรงกับแบรนด์ของคุณ", text: "โลโก้และโทนสีตาม CI บริษัท" },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-center gap-4">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-cyan-tech">
                <Icon className="size-6" />
              </span>
              <div>
                <h3 className="font-semibold text-white">{title}</h3>
                <p className="text-sm text-brand-100/70">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CtaBand
        title="ลองใช้ระบบ Sale CRM ของคุณเองก่อนตัดสินใจ"
        subtitle="ขึ้นตัวอย่างหน้าจอ (Demo) ให้ฟรี ไม่มีค่าใช้จ่าย — ถูกใจค่อยชำระมัดจำเริ่มงาน"
      />
    </>
  );
}
