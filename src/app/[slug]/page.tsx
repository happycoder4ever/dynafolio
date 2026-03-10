import people from "@/data/people.json";
import Noir from "@/components/templates/Noir";
import Paper from "@/components/templates/Paper";
import { notFound } from "next/navigation";
type Params = { slug: string };

export function generateStaticParams() {
  return people.map((p) => ({ slug: p.slug }));
}

export default async function PersonPage({ params }: { params: Promise<Params> }) {
  const resolvedParams = await params;
  const person = people.find((p) => p.slug === resolvedParams.slug);
  if (!person) return notFound();

  if (person.template === "paper") return <Paper person={person} />;
  return <Noir person={person} />;
}
