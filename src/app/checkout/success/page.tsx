import Link from "next/link";
import { Button } from "@/components/ui/button";

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string }>;
}) {
  const { order } = await searchParams;
  return (
    <div className="container-page max-w-xl py-24 text-center">
      <p className="text-xs uppercase tracking-[0.28em] text-[#FF7A00]">Confirmed</p>
      <h1 className="mt-3 text-5xl">Thank you</h1>
      <p className="mt-4 text-[#111]/70">
        Your order {order ? <strong>{order.slice(0, 8)}</strong> : ""} has been received. A confirmation will arrive by email.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Button asChild><Link href="/account/orders">Track order</Link></Button>
        <Button asChild variant="outline"><Link href="/">Continue shopping</Link></Button>
      </div>
    </div>
  );
}
