export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-gray-100 px-6 py-4 flex items-center justify-between">
        <span className="text-xl font-bold tracking-tight text-indigo-600">Meu Site</span>
        <nav className="flex gap-6 text-sm text-gray-600">
          <a href="#sobre" className="hover:text-indigo-600 transition-colors">Sobre</a>
          <a href="#recursos" className="hover:text-indigo-600 transition-colors">Recursos</a>
          <a href="#contato" className="hover:text-indigo-600 transition-colors">Contato</a>
        </nav>
      </header>

      {/* Hero */}
      <main className="flex-1">
        <section className="text-center py-24 px-6 bg-gradient-to-b from-indigo-50 to-white">
          <h1 className="text-5xl font-extrabold text-gray-900 mb-4">
            Bem-vindo ao <span className="text-indigo-600">Meu Site</span>
          </h1>
          <p className="text-lg text-gray-500 max-w-xl mx-auto mb-8">
            Um site simples, limpo e moderno. Feito com Next.js, TypeScript e Tailwind CSS.
          </p>
          <div className="flex gap-4 justify-center">
            <a
              href="#recursos"
              className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
            >
              Explorar
            </a>
            <a
              href="#contato"
              className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors"
            >
              Contato
            </a>
          </div>
        </section>

        {/* Sobre */}
        <section id="sobre" className="py-16 px-6 max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Sobre</h2>
          <p className="text-gray-500 text-lg leading-relaxed">
            Este é um site simples criado para demonstrar uma estrutura limpa com
            Next.js 15, App Router, TypeScript e Tailwind CSS. Fácil de personalizar
            e expandir conforme suas necessidades.
          </p>
        </section>

        {/* Recursos */}
        <section id="recursos" className="py-16 px-6 bg-gray-50">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-800 text-center mb-10">Recursos</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { emoji: '⚡', title: 'Rápido', desc: 'Construído com Next.js 15 para máxima performance.' },
                { emoji: '🎨', title: 'Elegante', desc: 'Estilizado com Tailwind CSS para um visual moderno.' },
                { emoji: '🔒', title: 'Seguro', desc: 'TypeScript garante código mais seguro e robusto.' },
              ].map((item) => (
                <div key={item.title} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 text-center">
                  <div className="text-4xl mb-3">{item.emoji}</div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">{item.title}</h3>
                  <p className="text-gray-500 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contato */}
        <section id="contato" className="py-16 px-6 max-w-md mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Contato</h2>
          <p className="text-gray-500 mb-6">Tem alguma dúvida? Entre em contato!</p>
          <a
            href="mailto:contato@exemplo.com"
            className="inline-block bg-indigo-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
          >
            Enviar e-mail
          </a>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Meu Site. Feito com ❤️ usando Next.js.
      </footer>
    </div>
  );
}
