import Scene from "./components/Scene";

export default function App() {
  return (
    <main className="bg-black text-white">
      {/* 3D Scene */}
      <div className="fixed inset-0">
        <Scene />
      </div>

      {/* SCROLL AREA */}
      <section className="relative z-10 h-[400vh]">
        <div className="sticky top-0 flex h-screen items-center justify-center">
          <h1 className="text-6xl font-bold">
            {/* Scroll */}
          </h1>
        </div>
      </section>
    </main>
  );
}