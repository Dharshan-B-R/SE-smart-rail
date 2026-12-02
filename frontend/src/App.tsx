function App() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <section className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-6 py-16">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-sky-400">
          Railway reservation system
        </p>
        <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">
          SmartRail
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
          A simple and convenient railway reservation experience.
        </p>
        <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
          <h2 className="text-xl font-semibold">Project foundation</h2>
          <p className="mt-2 text-slate-400">
            The frontend application is initialized. Passenger and administrator
            features will be developed in the planned project phases.
          </p>
        </div>
      </section>
    </main>
  );
}

export default App;
