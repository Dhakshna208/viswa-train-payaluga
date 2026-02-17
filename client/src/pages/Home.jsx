import SearchForm from "../components/SearchForm";

const Home = () => (
  <div className="px-6 py-12">
    <div className="mx-auto flex max-w-5xl flex-col gap-10">
      <header className="space-y-4 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent-500">
          RailBook
        </p>
        <h1 className="text-3xl font-bold text-slate-900 md:text-5xl">
          Real-time Indian Railways train search, powered by IRCTC data
        </h1>
        <p className="mx-auto max-w-2xl text-base text-slate-600">
          Search live train schedules between stations, explore available classes, and
          view simulated fares and seat availability with fast cached responses.
        </p>
      </header>

      <section className="rounded-3xl bg-white p-8 shadow-sm">
        <SearchForm />
      </section>

      <section className="grid gap-6 text-left md:grid-cols-3">
        {[
          {
            title: "Cache-first results",
            description:
              "RailBook stores searches for 30 minutes to minimize RapidAPI usage and keep responses fast.",
          },
          {
            title: "Smart fare simulation",
            description:
              "Every class includes simulated fares and seat availability so users can compare options.",
          },
          {
            title: "IRCTC-ready",
            description:
              "Plug in your RapidAPI IRCTC key to access live Indian Railways schedules instantly.",
          },
        ].map((feature) => (
          <div key={feature.title} className="rounded-2xl bg-slate-100 p-6">
            <h3 className="text-lg font-semibold text-slate-900">{feature.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{feature.description}</p>
          </div>
        ))}
      </section>
    </div>
  </div>
);

export default Home;
