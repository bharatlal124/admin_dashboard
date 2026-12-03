import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Product from "@/models/Product";
import { isAuthed } from "@/lib/requireAuth";

type Ctx = { params: Promise<{ id: string }> };

export async function PUT(req: NextRequest, { params }: Ctx) {
  if (!(await isAuthed(req)))
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const { name, category, price, stock, description } = await req.json();

  await connectDB();
  const updated = await Product.findByIdAndUpdate(
    id,
    { name, category, price, stock, description },
    { new: true, runValidators: true }
  );
  if (!updated) return NextResponse.json({ error: "Product not found" }, { status: 404 });
  return NextResponse.json({ message: "Updated" });
}

export async function DELETE(req: NextRequest, { params }: Ctx) {
  if (!(await isAuthed(req)))
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  await connectDB();
  const deleted = await Product.findByIdAndDelete(id);
  if (!deleted) return NextResponse.json({ error: "Product not found" }, { status: 404 });
  return NextResponse.json({ message: "Deleted" });
}