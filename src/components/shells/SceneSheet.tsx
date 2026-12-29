import { cn } from "@/lib/utils"

/** The glass sheet that slides over the scene's foot and carries the page's cards (docs/design/glass-home.md). */
export function SceneSheet({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "relative isolate pt-4 before:absolute before:inset-x-[calc(50%-50vw)] before:inset-y-0 before:-z-1 before:rounded-t-4xl before:bg-(image:--scene-sheet) before:shadow-sheet md:pt-6 md:before:right-[calc(50%-50vw+56px)] md:before:left-[calc(50%-50vw-56px)] md:before:rounded-none xl:before:right-[calc(50%-50vw+128px)] xl:before:left-[calc(50%-50vw-128px)]",
        className
      )}
    >
      {/* Softens the ridges behind the sheet's top. One short strip: blurring the whole sheet would repaint on every scroll. */}
      <div
        aria-hidden
        className="absolute inset-x-[calc(50%-50vw)] top-0 -z-2 h-60 rounded-t-4xl mask-b-from-50% backdrop-blur-[10px] md:right-[calc(50%-50vw+56px)] md:left-[calc(50%-50vw-56px)] md:rounded-none xl:right-[calc(50%-50vw+128px)] xl:left-[calc(50%-50vw-128px)]"
      />
      {children}
    </div>
  )
}
