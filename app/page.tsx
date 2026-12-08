import { WorkGrid } from "@/components/site/WorkGrid";

export default function Home() {
  return (
    <>
      <h1 className="sr-only">Selected work</h1>
      <WorkGrid />
    </>
  );
}
