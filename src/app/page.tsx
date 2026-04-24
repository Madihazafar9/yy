import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center gap-6">
      <h1 className="text-3xl font-bold text-blue-600">
        Welcome to my Clean Project .
      </h1>
      <p className="text-gray-700 text-lg">
        This is a simple Next.js + Tailwind setup.
      </p>
      <Image
        src="/hero.jpg"
        alt="Sample"
        width={400}
        height={300}
        className="rounded-xl shadow-lg"
        priority
      />
    </div>
  );
}