"use client"

import { usePathname, useSearchParams } from "next/navigation";

export default function Home() {
  const pathname=usePathname()
  const search=useSearchParams()
  return (
    <div>
      <h1>Iam in Home</h1>
      Hey this is our page and blog is {search.get('blog')} and source is {search.get('source')}
      {/* http://localhost:3000/?blog=soumya&source=Github */}
    </div>
  );
}
