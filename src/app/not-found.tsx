import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container-page py-24 text-center">
      <p className="text-xs uppercase tracking-[0.28em] text-[#FF7A00]">404</p>
      <h1 className="mt-3 text-5xl">This piece has left the atelier</h1>
      <Button asChild className="mt-8"><Link href="/">Return home</Link></Button>
    </div>
  );
}
