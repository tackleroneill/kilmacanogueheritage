export default function Home() {
  return (
    <main>

      <header className="bg-green-800 text-white border-b border-green-900">

        <div className="max-w-7xl mx-auto flex justify-between p-4">

          <div>
            Kilmacanogue Heritage
          </div>

          <nav className="flex gap-6">
            <a href="#">About</a>
            <a href="#">Contact</a>
          </nav>

        </div>

      </header>

      <section className="h-screen flex items-center justify-center">

        <div className="text-center">

          <h1 className="text-5xl font-bold">

            Discover the History Hidden Around Us

          </h1>

          <p className="mt-6 text-xl">

            An interactive heritage map of Kilmacanogue.

          </p>

        </div>

      </section>

    </main>
  );
}