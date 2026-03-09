export default function Solutions() {
  return (
    <main className="max-w-6xl mx-auto px-8 py-16">
      <h1 className="text-4xl font-bold mb-8">Our AI Solutions</h1>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-card p-6 rounded shadow">
          <h3 className="font-semibold text-xl text-card-foreground">AI CRM</h3>
          <p className="mt-2 text-muted-foreground">
            AI-powered lead qualification, chat & voice agents,
            smart routing, proposal generation.
          </p>
        </div>

        <div className="bg-card p-6 rounded shadow">
          <h3 className="font-semibold text-xl text-card-foreground">AI Voice & Chat Agents</h3>
          <p className="mt-2 text-muted-foreground">
            24x7 AI assistants for customer engagement and support.
          </p>
        </div>
      </div>
    </main>
  );
}
