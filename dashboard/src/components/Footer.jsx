import { Database, ExternalLink } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-900 text-dark-300 mt-12">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Fonte de Dados */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold text-sm flex items-center gap-2">
              <Database className="w-4 h-4 text-water-400" />
              Fonte de Dados
            </h4>
            <ul className="space-y-1.5 text-xs text-dark-400">
              <li>IBGE - Registro Civil (óbitos e nascidos vivos), Estimativas e Censos</li>
              <li>DATASUS - CNES, SIM, SIH e SIOPS</li>
              <li>Ministério da Saúde - e-Gestor AB (cobertura da APS)</li>
              <li>ANS - Dados Abertos (planos de saúde)</li>
              <li>InfoDengue (Fiocruz/FGV) - dengue por semana epidemiológica</li>
            </ul>
          </div>

          {/* Datageo Paraná */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold text-sm">
              <a
                href="https://datageoparana.github.io"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-water-400 transition-colors inline-flex items-center gap-1"
              >
                Datageo Paraná
                <ExternalLink className="w-3 h-3" />
              </a>
            </h4>
            <div className="flex flex-wrap gap-1.5">
              <a
                href="https://avnergomes.github.io/vbp-parana/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-2.5 py-1 text-[10px] rounded-full border border-dark-600 text-dark-300 hover:text-water-300 hover:border-water-400 transition-colors"
              >
                VBP Paraná
              </a>
              <a
                href="https://avnergomes.github.io/precos-diarios/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-2.5 py-1 text-[10px] rounded-full border border-dark-600 text-dark-300 hover:text-water-300 hover:border-water-400 transition-colors"
              >
                Preços Diários
              </a>
              <a
                href="https://avnergomes.github.io/precos-florestais/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-2.5 py-1 text-[10px] rounded-full border border-dark-600 text-dark-300 hover:text-water-300 hover:border-water-400 transition-colors"
              >
                Preços Florestais
              </a>
              <a
                href="https://avnergomes.github.io/precos-de-terras/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-2.5 py-1 text-[10px] rounded-full border border-dark-600 text-dark-300 hover:text-water-300 hover:border-water-400 transition-colors"
              >
                Preços de Terras
              </a>
              <a
                href="https://avnergomes.github.io/comexstat-parana/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-2.5 py-1 text-[10px] rounded-full border border-dark-600 text-dark-300 hover:text-water-300 hover:border-water-400 transition-colors"
              >
                ComexStat Paraná
              </a>
              <a
                href="https://avnergomes.github.io/emprego-agro-parana/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-2.5 py-1 text-[10px] rounded-full border border-dark-600 text-dark-300 hover:text-water-300 hover:border-water-400 transition-colors"
              >
                Emprego Agro
              </a>
              <a
                href="https://avnergomes.github.io/censo-parana/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-2.5 py-1 text-[10px] rounded-full border border-dark-600 text-dark-300 hover:text-water-300 hover:border-water-400 transition-colors"
              >
                Censo Paraná
              </a>
              <a
                href="https://avnergomes.github.io/credito-rural-parana/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-2.5 py-1 text-[10px] rounded-full border border-dark-600 text-dark-300 hover:text-water-300 hover:border-water-400 transition-colors"
              >
                Crédito Rural
              </a>
              <a
                href="https://avnergomes.github.io/seguranca-parana/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-2.5 py-1 text-[10px] rounded-full border border-dark-600 text-dark-300 hover:text-water-300 hover:border-water-400 transition-colors"
              >
                Seguranca Parana
              </a>
            </div>
          </div>

          {/* Instituição */}
          <div className="space-y-3 flex flex-col items-start md:items-end">
            <a
              href="https://www.idrparana.pr.gov.br/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-start md:items-end gap-1.5 group"
              title="IDR-Paraná"
            >
              <span className="inline-flex rounded-md bg-white px-2.5 py-1.5 shadow-sm ring-1 ring-black/5">
                <img
                  src={`${import.meta.env.BASE_URL}assets/gov/idr-parana.webp`}
                  alt="IDR-Paraná"
                  width={124}
                  height={36}
                  loading="lazy"
                  decoding="async"
                  className="h-9 w-auto"
                />
              </span>
              <span className="text-[10px] opacity-80 group-hover:opacity-100 transition-opacity">Plataforma em adoção pelo IDR-Paraná</span>
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-6 pt-4 border-t border-dark-700 flex items-center justify-between text-[10px] text-dark-500">
          <p>&copy; {currentYear} Saúde Paraná. Dados públicos.</p>
          <div className="flex gap-2">
            <span className="px-2 py-0.5 bg-water-900/30 text-water-400 rounded-full">399 municípios</span>
            <span className="px-2 py-0.5 bg-water-900/30 text-water-400 rounded-full">23 regionais</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
