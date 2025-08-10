export const metadata = { title: "Comptable pour indépendant — Davolifin (Nivelles)" }
export default function Page() {
  return (
    <main className="py-16">
      <div className="mx-auto max-w-3xl px-6">
        <h1 className="text-3xl font-extrabold">Comptable pour indépendant — Davolifin (Nivelles)</h1>
        <p className="mt-4 text-gray-700">Accompagnement comptable et fiscal pour indépendants en Belgique : déclarations TVA, IPP, conseils, outils digitaux.</p>
        <ul className="mt-6 list-disc pl-5 space-y-2 text-sm text-gray-700">
          <li>Tenue comptable simplifiée</li><li>TVA trimestrielle ou mensuelle</li><li>Optimisation conforme, sans risque</li><li>Outils: Peppol, ClearFacts, BilltoBox, CodaBox</li>
        </ul>
        <div className="mt-8 flex gap-3">
          <a href="https://calendly.com/ton-lien" className="rounded-2xl bg-gray-900 text-white px-5 py-3 text-sm font-medium hover:opacity-90">Prendre rendez‑vous</a>
          <a href="/fr#contact" className="rounded-2xl border px-5 py-3 text-sm font-medium hover:bg-gray-50">Demander un devis</a>
        </div>
      </div>
    </main>
  )
}
