'use client'
export default function StickyCTA(){
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
      <div className="mx-auto max-w-7xl px-4 pb-4">
        <div className="rounded-2xl shadow-lg border bg-white overflow-hidden flex">
          <a href="https://calendly.com/ton-lien" className="flex-1 text-center py-3 font-medium">📅 RDV</a>
          <a href="tel:+32xxxxxxxxx" className="flex-1 text-center py-3 font-medium border-l">📞 Appeler</a>
        </div>
      </div>
    </div>
  )
}
