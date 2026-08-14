import Image from "next/image";
import { notFound } from "next/navigation";

interface EventParams {
  params: Promise<{
    slug: string;
  }>;
}

const EventPage = async ({ params }: EventParams) => {
  const { slug } = await params;
  
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || `${process.env.VERCEL_URL ? 'https' : 'http'}://${process.env.VERCEL_URL || 'localhost:3000'}`;
  
  const res = await fetch(`${apiUrl}/api/events/${slug}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    notFound();
  }

  const data = await res.json();
  const eventData = data.event;
  
  if (!eventData) {
    notFound();
  }

  const formattedDate = new Date(eventData.date).toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const formattedTime = new Date(eventData.date).toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <section className="mt-10 max-w-4xl mx-auto px-4">
      <article className="space-y-6">
        <div className="rounded-xl overflow-hidden shadow-lg">
          <Image
            src={eventData.image || "/icons/pin.svg"}
            alt={eventData.title}
            width={1024}
            height={576}
            className="w-full h-auto"
          />
        </div>

        <div className="grid gap-6 md:grid-cols-[1fr_280px] items-start">
          <div className="space-y-4">
            <h1 className="text-3xl font-semibold">{eventData.title}</h1>
            <p className="text-sm text-slate-600">{eventData.category || "General"}</p>
            <p className="leading-7">{eventData.description}</p>
          </div>

          <aside className="space-y-4 rounded-2xl border border-slate-200 p-6">
            <div className="space-y-2">
              <p className="text-sm text-slate-500">When</p>
              <p className="font-semibold">{formattedDate}</p>
              <p className="font-medium text-slate-600">{formattedTime}</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-slate-500">Where</p>
              <p className="font-semibold">{eventData.location}</p>
              {eventData.address && <p className="text-slate-600">{eventData.address}</p>}
            </div>
            <div className="space-y-2">
              <p className="text-sm text-slate-500">Organizer</p>
              <p className="font-semibold">{eventData.organizer || "Unknown"}</p>
            </div>
          </aside>
        </div>
      </article>
    </section>
  );
};

export default EventPage;
