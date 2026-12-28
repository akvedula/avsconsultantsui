import { Link } from "react-router";

export const meta = () => [
  { title: "Page not found | AVS Consultants LLC" },
  { name: "robots", content: "noindex" },
];

export default function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-24">
      <h1 className="text-4xl font-bold">Page not found</h1>
      <p className="mt-4">
        The address may have changed.{" "}
        <Link className="underline" to="/">
          Go to the homepage
        </Link>
      </p>
    </div>
  );
}
