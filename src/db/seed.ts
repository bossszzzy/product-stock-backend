import { PrismaClient } from "../../prisma/generated/prisma";
const prisma = new PrismaClient()

async function main() {
  // 1. mock categories
  const categories = await prisma.category.createMany({
    data: [
      { name: "วัตถุดิบ", description: "Material & Plastic" },
      { name: "ฮาร์ดแวร์", description: "Hardware parts" },
      { name: "บรรจุภัณฑ์", description: "Packaging" },
      { name: "ไฟฟ้า", description: "Electrical parts" },
    ],
    skipDuplicates: true,
  })

  // 2. ดึง category id
  const catRaw = await prisma.category.findMany()
  const findCat = (name: string) => catRaw.find(c => c.name === name)?.id as string

  // 3. mock products
  await prisma.product.createMany({
    data: [
      {
        sku: "PLA-001",
        name: "เม็ดพลาสติก ABS",
        categoryId: findCat("วัตถุดิบ"),
        quantity: 1500,
        unit: "กก.",
        location: "โกดัง A-1",
        minStock: 500,
      },
      {
        sku: "HW-002",
        name: "สกรูสแตนเลส M5",
        categoryId: findCat("ฮาร์ดแวร์"),
        quantity: 200,
        unit: "กล่อง",
        location: "โกดัง B-2",
        minStock: 100,
      },
      {
        sku: "PKG-003",
        name: "กล่องกระดาษ 20x20",
        categoryId: findCat("บรรจุภัณฑ์"),
        quantity: 50,
        unit: "แพ็ค",
        location: "โกดัง C-1",
        minStock: 100,
      },
      {
        sku: "ELC-004",
        name: "สายไฟ 2x1.5",
        categoryId: findCat("ไฟฟ้า"),
        quantity: 800,
        unit: "เมตร",
        location: "โกดัง B-3",
        minStock: 200,
      },
    ],
  })

  console.log("✅ Mock products and categories inserted successfully.")
}

main().finally(() => prisma.$disconnect())

