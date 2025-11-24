export function LandingFooter() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container flex flex-col gap-4 py-10 text-center text-sm text-muted-foreground">
        <div className="text-xl font-semibold text-foreground">
          IMSUV Calories AI
        </div>
        <p className="mx-auto max-w-2xl">
          A focused experience for snapping meals, estimating calories, and
          reviewing each day with the original photo. No endless menus—just the
          data you need to stay consistent.
        </p>
        <p>© {new Date().getFullYear()} IMSUV. All rights reserved.</p>
      </div>
    </footer>
  );
}
