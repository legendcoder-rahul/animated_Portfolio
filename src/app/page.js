import TextReveal from "@/components/TextReveal";
import InfiniteCarousel from "@/components/InfiniteCarousel";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <main className='h-screen w-full items-start flex '> 
      <InfiniteCarousel projects={projects} />
    </main>
  );
}
