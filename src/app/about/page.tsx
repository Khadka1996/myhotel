import type { Metadata } from "next";
import Image from "next/image";

import { Container } from "@/components/shared/container";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { teamMembers, whyChooseUs } from "@/data/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn the story, mission, team, and service philosophy behind Himalaya Haven boutique hotel and restaurant.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Himalaya Haven",
    description:
      "Learn the story, mission, team, and service philosophy behind Himalaya Haven boutique hotel and restaurant.",
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <div className="py-16">
      <Container>
        <section className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-300">Our Story</p>
            <h1 className="mt-2 text-4xl font-semibold text-zinc-900 dark:text-white">A refined sanctuary in Kathmandu</h1>
            <p className="mt-5 text-zinc-700 dark:text-zinc-200">
              Himalaya Haven was created to celebrate Nepal&apos;s warmth, culture, and culinary heritage through contemporary luxury. What started as a family vision has become a destination where travelers and locals gather for exceptional stays and meaningful dining experiences.
            </p>
          </div>
          <div className="relative overflow-hidden rounded-xl border border-zinc-200 aspect-[4/3]">
            <Image
              src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=80"
              alt="Himalaya Haven interior"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </section>

        <section className="mt-16 grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Mission</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-zinc-700">
                To deliver personalized luxury hospitality rooted in Nepali authenticity, exceptional service, and culinary craftsmanship.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Vision</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-zinc-700">
                To become Kathmandu&apos;s most admired boutique destination for elegant stays, memorable dining, and heartfelt guest experiences.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mt-16">
          <h2 className="text-3xl font-semibold text-zinc-900 dark:text-white">Our Team</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {teamMembers.map((member) => (
              <Card key={member.id} className="overflow-hidden">
                <div className="relative aspect-square">
                  <Image src={member.image} alt={member.name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 25vw" />
                </div>
                <CardContent className="p-5">
                  <h3 className="font-semibold text-zinc-900">{member.name}</h3>
                  <p className="text-sm text-zinc-500">{member.role}</p>
                  <p className="mt-3 text-sm text-zinc-700">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-3xl font-semibold text-zinc-900">Why Choose Us</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {whyChooseUs.map((item) => (
              <Card key={item.title}>
                <CardContent className="flex gap-4 p-6">
                  <div className="rounded-md bg-zinc-100 p-2">
                    <item.icon className="h-6 w-6 text-zinc-700" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-zinc-900">{item.title}</h3>
                    <p className="mt-1 text-sm text-zinc-600">{item.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </Container>
    </div>
  );
}
