export default function Cases(){
  const items = [
    { title: "Starter SRL IT", result: "+100h gagnées / an, conformité TVA assurée", steps: ["Choix SRL", "Plan financier", "Coordination notaire", "Mise en place e-facturation"] },
    { title: "PME services", result: "Visibilité cash mensuelle + optimisation fiscale", steps: ["Dashboard trimestriel", "Précomptes", "Conseil trimestriel"] }
  ]
  return (
    <section className="py-16 border-t">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-2xl font-bold">Études de cas</h2>
        <div className="mt-8 grid md:grid-cols-2 gap-6">
          {items.map(c => (
            <div key={c.title} className="rounded-2xl border p-5">
              <h3 className="font-semibold">{c.title}</h3>
              <div className="mt-2 text-sm text-gray-600">Résultat: {c.result}</div>
              <ul className="mt-3 text-sm list-disc pl-5">
                {c.steps.map(s => <li key={s}>{s}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
