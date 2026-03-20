export default async function ServiceDetailPage({ params }) {
  const serviceName = decodeURIComponent((await params).name || 'service');

  return (
    <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-4">
      <div className="text-center max-w-xl">
        <h1 className="text-3xl md:text-5xl font-bold mb-4 capitalize">{serviceName}</h1>
        <p className="text-slate-300">
          This is a placeholder dynamic route for the selected service chain pillar.
        </p>
      </div>
    </main>
  );
}
