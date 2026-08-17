import Link from "next/link";

export default function Page() {
  return (
    <div className="h-screen w-full bg-black text-white">
      <Link href="/" className="text-white">
        Home
      </Link>
    </div>
  );
}
