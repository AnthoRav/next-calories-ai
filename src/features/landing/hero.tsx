import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ThemeToggle } from "@/components/theme-toggle";

const sampleItems = [
  { name: "Greek yogurt & berries", quantity: "150 g", calories: 180 },
  { name: "Almond butter toast", quantity: "1 slice", calories: 220 },
  { name: "Cold brew", quantity: "240 ml", calories: 15 },
];

export function Hero() {
  const totalCalories = sampleItems.reduce(
    (sum, item) => sum + item.calories,
    0,
  );

  return (
    <section
      id="hero"
      className="flex min-h-[75vh] flex-col items-center justify-center gap-10 px-6 py-16 text-center"
    >
      <Badge
        variant="secondary"
        className="border-border px-4 py-1 text-sm font-medium"
      >
        IMSUV · Calories AI · Beta
      </Badge>
      <div className="space-y-6">
        <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
          Snap a meal, get instant calories.
        </h1>
        <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
          IMSUV Calories AI is a single-purpose tool: capture a meal with your
          phone camera or drag &amp; drop the plate from desktop, then get a
          beautiful breakdown of each item, portion estimate, and total calories
          saved to your daily dashboard.
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
        <span className="font-medium text-foreground">
          Works on camera + drag-and-drop
        </span>
        <div className="flex items-center gap-2">
          <span>Theme preview</span>
          <ThemeToggle />
        </div>
      </div>
      <Card className="w-full max-w-4xl text-left">
        <CardHeader>
          <CardTitle>Photo-to-calories workflow</CardTitle>
          <CardDescription>
            Tap to capture on mobile, drag &amp; drop on desktop, then watch the
            AI itemize your plate.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div
            id="get-started"
            className="rounded-2xl border-2 border-dashed border-muted-foreground/40 bg-muted/40 p-6 text-center"
          >
            <p className="text-base font-semibold text-foreground">
              Capture or drop a food photo
            </p>
            <p className="text-sm text-muted-foreground">
              Mobile: tap to open the camera • Desktop: drag &amp; drop the
              picture here
            </p>
            <Button className="mt-4" variant="outline">
              Upload example photo
            </Button>
          </div>
          <div className="space-y-4 rounded-2xl border bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>Detected items</span>
              <span>Estimated calories</span>
            </div>
            <div className="space-y-3">
              {sampleItems.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between rounded-xl bg-muted/40 px-4 py-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {item.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {item.quantity}
                    </p>
                  </div>
                  <p className="text-sm font-semibold text-foreground">
                    {item.calories} kcal
                  </p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-primary/5 px-4 py-3">
              <div>
                <p className="text-xs uppercase tracking-wide text-muted-foreground">
                  Daily total
                </p>
                <p className="text-xl font-semibold text-foreground">
                  {totalCalories} kcal
                </p>
              </div>
              <Button size="sm">Save to dashboard</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
