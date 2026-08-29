import { Section, SectionHeader } from '@/components/ui/Section';
import { Testimonial } from '@/components/Testimonial';
import { testimonials } from '@/lib/content';

export function Testimonials() {
  return (
    <Section id="testimonials" tone="subtle" bordered aria-labelledby="testimonials-heading">
      <SectionHeader
        eyebrow="Customers"
        headingId="testimonials-heading"
        title="Teams ship more when the platform gets out of the way"
        description="Reliability, speed, and a console people actually want to open — in the words of the engineers running it."
      />

      <ul className="mt-12 grid gap-5 lg:mt-14 lg:grid-cols-3">
        {testimonials.map((testimonial) => (
          <li key={testimonial.name}>
            <Testimonial {...testimonial} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
