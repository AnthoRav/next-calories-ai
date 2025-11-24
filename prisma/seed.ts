import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const captures = [
  {
    photoUrl: "https://cdn.imsuv.ai/captures/breakfast-berry-bowl.jpg",
    storageKey: "captures/2024/11/breakfast-berry-bowl.jpg",
    totalCalories: 415,
    analysisSummary: "Greek yogurt parfait with berries, chia, and honey drizzle.",
    analysisItems: [
      { item: "Greek yogurt", quantity: "180 g", calories: 120 },
      { item: "Mixed berries", quantity: "90 g", calories: 60 },
      { item: "Granola", quantity: "40 g", calories: 150 },
      { item: "Honey", quantity: "1 tbsp", calories: 85 },
    ],
    capturedAt: new Date("2024-11-20T08:05:00.000Z"),
  },
  {
    photoUrl: "https://cdn.imsuv.ai/captures/salad-lunch.jpg",
    storageKey: "captures/2024/11/salad-lunch.jpg",
    totalCalories: 540,
    analysisSummary: "Grilled chicken salad with avocado and citrus vinaigrette.",
    analysisItems: [
      { item: "Grilled chicken breast", quantity: "140 g", calories: 230 },
      { item: "Mixed greens", quantity: "120 g", calories: 45 },
      { item: "Avocado", quantity: "1/2 fruit", calories: 120 },
      { item: "Citrus vinaigrette", quantity: "2 tbsp", calories: 80 },
      { item: "Cherry tomatoes", quantity: "6 pieces", calories: 65 },
    ],
    capturedAt: new Date("2024-11-20T12:42:00.000Z"),
  },
  {
    photoUrl: "https://cdn.imsuv.ai/captures/protein-snack.jpg",
    storageKey: "captures/2024/11/protein-snack.jpg",
    totalCalories: 275,
    analysisSummary: "Protein shake with almond butter and banana.",
    analysisItems: [
      { item: "Protein powder", quantity: "1 scoop", calories: 130 },
      { item: "Unsweetened almond milk", quantity: "240 ml", calories: 35 },
      { item: "Banana", quantity: "1 medium", calories: 90 },
      { item: "Almond butter", quantity: "1 tsp", calories: 20 },
    ],
    capturedAt: new Date("2024-11-20T15:15:00.000Z"),
  },
  {
    photoUrl: "https://cdn.imsuv.ai/captures/dinner-bowl.jpg",
    storageKey: "captures/2024/11/dinner-bowl.jpg",
    totalCalories: 690,
    analysisSummary: "Salmon grain bowl with roasted veggies and tahini sauce.",
    analysisItems: [
      { item: "Grilled salmon", quantity: "150 g", calories: 300 },
      { item: "Farro", quantity: "120 g", calories: 190 },
      { item: "Roasted vegetables", quantity: "150 g", calories: 130 },
      { item: "Tahini sauce", quantity: "1 tbsp", calories: 70 },
    ],
    capturedAt: new Date("2024-11-20T19:05:00.000Z"),
  },
  {
    photoUrl: "https://cdn.imsuv.ai/captures/dessert-square.jpg",
    storageKey: "captures/2024/11/dessert-square.jpg",
    totalCalories: 320,
    analysisSummary: "Dark chocolate oat square with pistachios.",
    analysisItems: [
      { item: "Rolled oats", quantity: "50 g", calories: 190 },
      { item: "Dark chocolate", quantity: "25 g", calories: 120 },
      { item: "Pistachios", quantity: "10 g", calories: 60 },
    ],
    capturedAt: new Date("2024-11-20T21:12:00.000Z"),
  },
];

async function main() {
  await prisma.mealCapture.deleteMany();

  for (const capture of captures) {
    await prisma.mealCapture.create({
      data: capture,
    });
  }

  console.log("Seeded MealCapture samples.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
