import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap section">
      <h1 className="display">Page not found</h1>
      <p className="mt-6 text-lg">The address may have changed. The projects are all still here.</p>
      <Link href="/projects" className="btn btn-solid mt-10">See the projects</Link>
    </section>
  );
}
