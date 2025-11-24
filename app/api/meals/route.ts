import { NextResponse } from "next/server";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

type CreateMealCaptureBody = {
  photoUrl: string;
  storageKey: string;
  totalCalories: number;
  analysisItems: Prisma.InputJsonValue;
  analysisSummary?: string;
};

export async function GET() {
  try {
    const captures = await prisma.mealCapture.findMany({
      orderBy: { capturedAt: "desc" },
    });

    return NextResponse.json(captures);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Unable to fetch meal captures." },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<CreateMealCaptureBody>;

    if (
      !body.photoUrl ||
      !body.storageKey ||
      typeof body.totalCalories !== "number" ||
      body.analysisItems === undefined
    ) {
      return NextResponse.json(
        {
          message:
            "photoUrl, storageKey, totalCalories, and analysisItems are required.",
        },
        { status: 400 },
      );
    }

    const capture = await prisma.mealCapture.create({
      data: {
        photoUrl: body.photoUrl,
        storageKey: body.storageKey,
        totalCalories: body.totalCalories,
        analysisItems: body.analysisItems,
        analysisSummary: body.analysisSummary,
      },
    });

    return NextResponse.json(capture, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Unable to create meal capture." },
      { status: 500 },
    );
  }
}
