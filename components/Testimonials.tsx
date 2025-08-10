export default function Testimonials(){
  const items = [
    { name: "Sophie, indépendante", text: "On gagne du temps et je suis sereine sur la TVA. Conseils concrets." },
    { name: "Marc, PME", text: "Mise en place d'un tableau de bord simple et utile. Exécution rapide." },
    { name: "Hélène, starter SRL", text: "Création de la SRL sans stress, tout a été coordonné (guichet, notaire)." }
  ]
  return (
    <section className="py-16 border-t bg-gray-50/50">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-2xl font-bold">Ils nous font confiance</h2>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          {items.map(it => (
            <div key={it.name} className="rounded-2xl border p-5 bg-white">
              <p className="text-sm text-gray-700">“{it.text}”</p>
              <div className="mt-3 text-sm font-semibold">— {it.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
