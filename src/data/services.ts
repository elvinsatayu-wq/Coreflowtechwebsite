/**
 * รายการบริการ/แพ็คเกจ ที่แสดงในหน้าแรก
 * แต่ละบริการมีหน้า Landing Page ของตัวเองที่ /services/<slug>/
 */
export type Service = {
  slug: string;
  name: string;
  nameEn: string;
  summary: string;
  highlights: string[];
  image?: string;
  badge?: string;
  /** ราคาโปรโมชัน เช่น "19,000" (บาท) */
  price?: string;
  priceNote?: string;
};

export const services: Service[] = [
  {
    slug: "business-documents",
    name: "ระบบจัดการเอกสารทางธุรกิจ",
    nameEn: "Business Document System",
    summary:
      "ออกใบเสนอราคา ใบวางบิล ใบแจ้งหนี้ ใบเสร็จรับเงิน และใบกำกับภาษี ได้ในไม่กี่คลิก ไม่ต้องพิมพ์เอง ไม่ต้องกลัวข้อมูลหาย",
    highlights: [
      "สร้างเอกสารครบ 5 ประเภทจากข้อมูลชุดเดียว",
      "บันทึกสินค้าและรายชื่อลูกค้าไว้ในที่เดียว",
      "คำนวณ VAT 7% และหัก ณ ที่จ่ายอัตโนมัติ",
    ],
    image: "/images/business-documents-card.webp",
    badge: "พร้อมใช้งานทันที",
  },
  {
    slug: "sale-crm",
    name: "ระบบ Sale CRM",
    nameEn: "Sale CRM",
    summary:
      "ระบบ Sale CRM เฉพาะทางสำหรับธุรกิจของคุณ จัดการลูกค้า สินค้า ลีด เอกสาร และรายงานการขายครบในระบบเดียว จ่ายครั้งเดียวจบ ไม่จำกัดจำนวนผู้ใช้งาน",
    highlights: [
      "ฟรี! จดโดเมนเนมชื่อบริษัทคุณ (.com) นาน 1 ปี",
      "ฟรี! ค่าเช่าโฮสติ้งและฐานข้อมูลเริ่มต้น นาน 1 ปี",
      "ฟรี! ใส่โลโก้และปรับโทนสีระบบให้ตรงกับ CI บริษัท",
      "พิเศษ! ขึ้นตัวอย่างหน้าจอ (Demo) ให้ลองใช้งานจริงก่อน",
    ],
    image: "/images/sale-crm-card.webp",
    badge: "โปรโมชัน",
    price: "19,000",
    priceNote: "จ่ายครั้งเดียวจบ · ไม่จำกัดจำนวนผู้ใช้งาน",
  },
];
