import React from 'react'

export default function Home() {
  return (
    <div className="antialiased font-sans text-gray-900 bg-white">
      <header className="w-full flex items-center justify-between py-6 px-6 bg-offwhite">
        <div className="font-serif text-2xl font-semibold tracking-wide text-green-900">PORTAREHORIZON</div>
        <nav className="space-x-6 hidden md:flex items-center text-green-900">
          <a href="#sobre" className="hover:underline">Sobre</a>
          <a href="#servicos" className="hover:underline">Serviços</a>
          <a href="#portfolio" className="hover:underline">Portfólio</a>
          <a href="#blog" className="hover:underline">Blog</a>
          <a href="#contato" className="px-4 py-2 border rounded-2xl border-green-900">Contato</a>
        </nav>
      </header>

      <section className="min-h-[70vh] flex items-center bg-gradient-to-br from-green-900 via-green-800 to-green-700 text-white px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-5xl font-serif font-bold leading-tight">Exclusividade, Transparência e Sofisticação</h1>
            <p className="mt-6 text-lg max-w-lg">Consultoria imobiliária completa para clientes exigentes. Acompanhamento dedicado em cada etapa do processo.</p>
            <div className="mt-8 flex gap-4">
              <a href="#contato" className="px-6 py-3 bg-gold rounded-2xl font-semibold text-green-900">Fale Conosco</a>
              <a href="#servicos" className="px-6 py-3 border border-white rounded-2xl">Nossos Serviços</a>
            </div>
          </div>
          <div className="rounded-xl overflow-hidden shadow-xl">
            <img alt="empreendimento" src="/hero-imovel.jpg" className="w-full h-80 object-cover" />
          </div>
        </div>
      </section>

      <section id="sobre" className="py-20 px-6 bg-offwhite">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-green-900">Sobre a PortareHorizon</h2>
          <p className="mt-4 text-lg text-gray-700">Somos mais do que uma imobiliária: somos consultores de confiança para clientes que buscam discrição, segurança e resultados.</p>
        </div>
      </section>

      <footer className="bg-green-900 text-white py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <div>© {new Date().getFullYear()} PortareHorizon — Todos os direitos reservados.</div>
          <div className="mt-4 md:mt-0">contato@portarehorizon.com.br</div>
        </div>
      </footer>
    </div>
  )
}
