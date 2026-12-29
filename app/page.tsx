import Link from "next/link";

export default function Home() {
  return (
    <main className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Launch Local AI Agency
        </h1>
        <p className="text-xl text-gray-600">
          Full autopilot marketing for Bakersfield local businesses
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card
          title="Lead Generator"
          description="Ingest and score leads from Appy.py / Google Places"
          href="/leads"
          color="bg-blue-500"
        />
        <Card
          title="Cold Outreach"
          description="Auto SMS + Email sequences with AI personalization"
          href="/outreach"
          color="bg-green-500"
        />
        <Card
          title="Asset Previews"
          description="AI agent builds website & ad previews for prospects"
          href="/previews"
          color="bg-purple-500"
        />
        <Card
          title="Paid Autopilot"
          description="Websites, Ads, Local SEO on conversion"
          href="/fulfillment"
          color="bg-orange-500"
        />
      </div>

      <div className="mt-16 p-8 bg-white rounded-xl shadow-lg">
        <h2 className="text-2xl font-semibold mb-4">Quick Start</h2>
        <ol className="list-decimal list-inside space-y-2 text-gray-700">
          <li>Connect your Appy.py lead generator webhook</li>
          <li>Add Twilio + Resend keys for outreach</li>
          <li>Set OpenAI key for AI agents</li>
          <li>Add Stripe for payment-triggered fulfillment</li>
          <li>Deploy to Vercel</li>
        </ol>
      </div>
    </main>
  );
}

function Card({
  title,
  description,
  href,
  color,
}: {
  title: string;
  description: string;
  href: string;
  color: string;
}) {
  return (
    <Link
      href={href}
      className={`${color} text-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow`}
    >
      <h3 className="text-2xl font-bold mb-2">{title}</h3>
      <p className="opacity-90">{description}</p>
    </Link>
  );
}