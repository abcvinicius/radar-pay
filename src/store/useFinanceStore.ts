
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface Gasto {
  id: string
  descricao: string
  valor: number
  dataVencimento: Date
  categoria: string
  recorrencia: 'mensal' | 'anual' | 'unica'
  ativo: boolean
  pago: boolean
  parcelas?: {
    atual: number
    total: number
  }
}

export interface Configuracoes {
  rendaMensal: number
  metaComprometimento: number
  diasAntecedencia: number
  notificacoes: {
    alertasCobranca: boolean
    resumoSemanal: boolean
    metaComprometimento: boolean
  }
}

interface FinanceStore {
  gastos: Gasto[]
  configuracoes: Configuracoes
  
  // Actions para gastos
  adicionarGasto: (gasto: Omit<Gasto, 'id'>) => void
  atualizarGasto: (id: string, gasto: Partial<Gasto>) => void
  removerGasto: (id: string) => void
  toggleStatusGasto: (id: string) => void
  marcarComoPago: (id: string, pago: boolean) => void
  
  // Actions para configurações
  atualizarRendaMensal: (renda: number) => void
  atualizarMetaComprometimento: (meta: number) => void
  atualizarDiasAntecedencia: (dias: number) => void
  atualizarNotificacoes: (notificacoes: Partial<Configuracoes['notificacoes']>) => void
  
  // Computed values
  getTotalComprometido: () => number
  getPercentualRenda: () => number
  getProximasCobrancas: () => Gasto[]
}

export const useFinanceStore = create<FinanceStore>()(
  persist(
    (set, get) => ({
      gastos: [
        {
          id: '1',
          descricao: 'Spotify Premium',
          valor: 34.90,
          dataVencimento: new Date(),
          categoria: 'Entretenimento',
          recorrencia: 'mensal',
          ativo: true,
          pago: true
        },
        {
          id: '2',
          descricao: 'Parcela Tênis',
          valor: 125.00,
          dataVencimento: new Date(Date.now() + 24 * 60 * 60 * 1000), // Amanhã
          categoria: 'Compras',
          recorrencia: 'unica',
          ativo: true,
          pago: false,
          parcelas: { atual: 4, total: 10 }
        },
        {
          id: '3',
          descricao: 'Netflix',
          valor: 45.90,
          dataVencimento: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // Em 2 dias
          categoria: 'Entretenimento',
          recorrencia: 'mensal',
          ativo: true,
          pago: false
        },
        {
          id: '4',
          descricao: 'Aluguel',
          valor: 2500.00,
          dataVencimento: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000), // Em 10 dias
          categoria: 'Moradia',
          recorrencia: 'mensal',
          ativo: true,
          pago: false
        },
        {
          id: '5',
          descricao: 'Plano de Saúde',
          valor: 380.00,
          dataVencimento: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // Em 5 dias
          categoria: 'Saúde',
          recorrencia: 'mensal',
          ativo: true,
          pago: false
        },
        {
          id: '6',
          descricao: 'Internet',
          valor: 99.90,
          dataVencimento: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // Em 3 dias
          categoria: 'Utilidades',
          recorrencia: 'mensal',
          ativo: true,
          pago: false
        }
      ],
      
      configuracoes: {
        rendaMensal: 6000,
        metaComprometimento: 30,
        diasAntecedencia: 3,
        notificacoes: {
          alertasCobranca: true,
          resumoSemanal: true,
          metaComprometimento: true
        }
      },
      
      // Actions para gastos
      adicionarGasto: (novoGasto) => set((state) => ({
        gastos: [...state.gastos, { ...novoGasto, id: Date.now().toString() }]
      })),
      
      atualizarGasto: (id, gastoAtualizado) => set((state) => ({
        gastos: state.gastos.map(gasto => 
          gasto.id === id ? { ...gasto, ...gastoAtualizado } : gasto
        )
      })),
      
      removerGasto: (id) => set((state) => ({
        gastos: state.gastos.filter(gasto => gasto.id !== id)
      })),
      
      toggleStatusGasto: (id) => set((state) => ({
        gastos: state.gastos.map(gasto => 
          gasto.id === id ? { ...gasto, ativo: !gasto.ativo } : gasto
        )
      })),
      
      marcarComoPago: (id, pago) => set((state) => ({
        gastos: state.gastos.map(gasto => 
          gasto.id === id ? { ...gasto, pago } : gasto
        )
      })),
      
      // Actions para configurações
      atualizarRendaMensal: (renda) => set((state) => ({
        configuracoes: { ...state.configuracoes, rendaMensal: renda }
      })),
      
      atualizarMetaComprometimento: (meta) => set((state) => ({
        configuracoes: { ...state.configuracoes, metaComprometimento: meta }
      })),
      
      atualizarDiasAntecedencia: (dias) => set((state) => ({
        configuracoes: { ...state.configuracoes, diasAntecedencia: dias }
      })),
      
      atualizarNotificacoes: (notificacoes) => set((state) => ({
        configuracoes: { 
          ...state.configuracoes, 
          notificacoes: { ...state.configuracoes.notificacoes, ...notificacoes }
        }
      })),
      
      // Computed values
      getTotalComprometido: () => {
        const state = get()
        return state.gastos
          .filter(gasto => gasto.ativo)
          .reduce((total, gasto) => total + gasto.valor, 0)
      },
      
      getPercentualRenda: () => {
        const state = get()
        const total = state.getTotalComprometido()
        return (total / state.configuracoes.rendaMensal) * 100
      },
      
      getProximasCobrancas: () => {
        const state = get()
        return state.gastos
          .filter(gasto => gasto.ativo && !gasto.pago)
          .sort((a, b) => a.dataVencimento.getTime() - b.dataVencimento.getTime())
          .slice(0, 5)
      }
    }),
    {
      name: 'finance-storage',
      serialize: (state) => JSON.stringify({
        ...state,
        gastos: state.gastos.map(gasto => ({
          ...gasto,
          dataVencimento: gasto.dataVencimento.toISOString()
        }))
      }),
      deserialize: (str) => {
        const parsed = JSON.parse(str)
        return {
          ...parsed,
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          gastos: parsed.gastos.map((gasto: any) => ({
            ...gasto,
            dataVencimento: new Date(gasto.dataVencimento)
          }))
        }
      }
    }
  )
)
