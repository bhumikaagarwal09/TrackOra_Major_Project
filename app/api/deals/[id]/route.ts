import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authoptions";

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;

    if (!id) {
      return NextResponse.json({ error: "Missing deal ID" }, { status: 400 });
    }

    const body = await req.json();

    const updatedDeal = await prisma.deal.update({
      where: { id },
      data: {
        name: body.name,
        email: body.email ?? null,
        amount: Number(body.amount),
        owner: body.owner ?? null,
        stage: body.stage,
      },
    });

    return NextResponse.json(updatedDeal);
  } catch (error) {
    console.error("UPDATE DEAL ERROR:", error);
    return NextResponse.json(
      { error: "Failed to update deal" },
      { status: 500 },
    );
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;

    if (!id) {
      return NextResponse.json({ error: "Missing deal ID" }, { status: 400 });
    }

    const session = await getServerSession(authOptions);
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      select: { id: true },
    });

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const result = await prisma.deal.deleteMany({
      where: { id, userId: user.id },
    });

    return NextResponse.json({ success: true, deleted: result.count > 0 });
  } catch (error) {
    console.error("DELETE DEAL ERROR:", error);
    return NextResponse.json(
      { error: "Failed to delete deal" },
      { status: 500 },
    );
  }
}