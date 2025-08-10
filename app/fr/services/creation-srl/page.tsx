export const metadata = { title: "Création de SRL — étapes & coûts" }
export default function Page() {
  return (
    <main className="py-16">
      <div className="mx-auto max-w-3xl px-6">
        <h1 className="text-3xl font-extrabold">Création de SRL — étapes & coûts</h1>
        <p className="mt-4 text-gray-700">De l’idée à la SRL : choix de forme, plan financier, guichet d’entreprises, coordination notaire.</p>
        <ul className="mt-6 list-disc pl-5 space-y-2 text-sm text-gray-700">
          <li>Choix de forme (SRL)</li><li>Plan financier</li><li>Guichet d’entreprises</li><li>Coordination notaire</li><li>Affiliations sociales</li>
        </ul>
        <div className="mt-8 flex gap-3">
          <a href="https://calendly.com/ton-lien" className="rounded-2xl bg-gray-900 text-white px-5 py-3 text-sm font-medium hover:opacity-90">Prendre rendez‑vous</a>
          <a href="/fr#contact" className="rounded-2xl border px-5 py-3 text-sm font-medium hover:bg-gray-50">Demander un devis</a>
        </div>
      </div>
    </main>
  )
}
