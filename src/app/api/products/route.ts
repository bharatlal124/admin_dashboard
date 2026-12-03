import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Product from "@/models/Product";
import { isAuthed } from "@/lib/requireAuth";

type ProductRecord = {
  _id: { toString: () => string };
  name: string;
  category: string;
  price: number;
  stock: number;
  description?: string | null;
};

const format = (p: ProductRecord) => ({
  id: p._id.toString(),
  name: p.name,
  category: p.category,
  price: p.price,
  stock: p.stock,
  description: p.description ?? "",
});

export async function GET(req: NextRequest) {
  if (!(await isAuthed(req)))
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await connectDB();
  const products = await Product.find().sort({ createdAt: -1 }).lean();
  return NextResponse.json(products.map(format));
}

export async function POST(req: NextRequest) {
  if (!(await isAuthed(req)))
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { name, category, price, stock, description } = await req.json();
  if (!name || !category || price === undefined || price < 0 || stock < 0) {
    return NextResponse.json({ error: "Please fill all required fields correctly" }, { status: 400 });
  }

  await connectDB();
  const product = await Product.create({ name, category, price, stock, description });
  return NextResponse.json(format(product), { status: 201 });
}