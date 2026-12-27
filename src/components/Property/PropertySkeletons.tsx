import { Bone, times } from "@/src/components/ui/skeleton";
import styles from "../home/home.module.css";

/** Property cards that are still loading, for the home page and the listings. */
export const PropertyCardsSkeleton = ({ count = 3, list }: { count?: number; list?: boolean }) => times(count, (i) => (
  <div key={i} className={styles.listing + (list ? " flex gap-2 sm:gap-[2vw]" : "")}>
    <Bone className={"shrink-0 rounded-2xl " + (list ? "h-auto min-h-52 w-[30%] sm:w-[34%]" : "aspect-[1.5] h-auto w-full")} />
    <div className="min-w-0 flex-1 space-y-3 px-2.5 py-4.5">
      <Bone className="h-3.5 w-20" />
      <div className="flex justify-between gap-4"><Bone className="h-5 w-40" /><Bone className="h-5 w-24" /></div>
      <Bone className="h-3.5 w-36" />
      <Bone className="h-3.5 w-48" />
      <Bone className="h-3.5 w-52" />
    </div>
    {!list && <Bone className="h-11 w-full rounded-full" />}
  </div>
));

export function PropertyDetailSkeleton() {
  return (
    <>
      <div className="mb-7 mt-3 flex flex-wrap items-end justify-between gap-5">
        <div className="min-w-0 flex-1 basis-3/5 space-y-5">
          <Bone className="h-[clamp(2.1rem,4vw,5rem)] w-4/5" />
          <Bone className="h-5 w-60" />
        </div>
        <Bone className="h-10 w-44" />
      </div>
      <Bone className="h-[clamp(310px,39vw,720px)] w-full rounded-3xl" />
      <div className="mt-8 grid items-start gap-10 lg:mt-12 lg:grid-cols-[minmax(0,1fr)_minmax(335px,31%)] lg:gap-x-[6vw]">
        <div className="space-y-10">
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
            {times(4, (i) => <div key={i} className="space-y-3"><Bone className="size-6" /><Bone className="h-6 w-16" /><Bone className="h-3.5 w-20" /></div>)}
          </div>
          <div className="space-y-3"><Bone className="h-7 w-52" /><Bone className="w-full" /><Bone className="w-full" /><Bone className="w-2/3" /></div>
        </div>
        <div className="space-y-6 rounded-3xl bg-haven-mist p-5 sm:p-7">
          <div className="flex items-center gap-4">
            <Bone className="size-14 shrink-0 rounded-full" />
            <div className="min-w-0 flex-1 space-y-2"><Bone className="h-3.5 w-24" /><Bone className="h-6 w-40" /></div>
          </div>
          {times(3, (i) => <Bone key={i} className="h-12 w-full rounded-full" />)}
        </div>
      </div>
    </>
  );
}
