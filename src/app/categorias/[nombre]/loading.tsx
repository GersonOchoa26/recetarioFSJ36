import { GridSkeleton, HeaderSkeleton } from "@/components/Skeletons";

export default function Loading() {
  return (
    <>
      <HeaderSkeleton />
      <GridSkeleton />
    </>
  );
}
