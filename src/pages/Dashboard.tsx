
import React from 'react'
import { motion } from 'framer-motion'
import {AlertTriangle, Calendar, DollarSign, TrendingUp, Clock, CheckCircle2} from 'lucide-react'
import { format, isToday, isTomorrow } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { useFinanceStore } from '../store/useFinanceStore'
import toast from 'react-hot-toast'

const Dashboard: React.FC = () => {
  const { 
    configuracoes, 
    getTotalComprometido, 
    getPercentualRenda, 
    getProximasCobrancas,
    marcarComoPago
  } = useFinanceStore()
  
  const totalComprometido = getTotalComprometido()
  const percentualRenda = getPercentualRenda()
  const proximasCobrancas = getProximasCobrancas()

  const getDataLabel = (data: Date) => {
    if (isToday(data)) return 'Hoje'
    if (isTomorrow(data)) return 'Amanhã'
    return format(data, 'dd/MM', { locale: ptBR })
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const getStatusColor = (gasto: any) => {
    if (gasto.pago) return 'text-green-400'
    if (isToday(gasto.dataVencimento) || isTomorrow(gasto.dataVencimento)) return 'text-red-400'
    return 'text-yellow-400'
  }

  const handleMarcarPago = (id: string, pago: boolean) => {
    marcarComoPago(id, pago)
    toast.success(pago ? 'Marcado como pago!' : 'Marcado como pendente!')
  }

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      {/* Resumo Financeiro */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-red-500/20 to-red-600/20 backdrop-blur-sm border border-red-500/30 rounded-2xl p-6"
      >
        <div className="flex items-center gap-3 mb-4">
          <AlertTriangle className="w-8 h-8 text-red-400" />
          <div>
            <h2 className="text-xl font-bold text-white">Comprometimento Mensal</h2>
            <p className="text-red-200">Seus gastos fixos e recorrentes</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/10 rounded-xl p-4">
            <div className="flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-green-400" />
              <span className="text-sm text-slate-300">Total Comprometido</span>
            </div>
            <p className="text-2xl font-bold text-white mt-1">
              R$ {totalComprometido.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </p>
          </div>
          
          <div className="bg-white/10 rounded-xl p-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-red-400" />
              <span className="text-sm text-slate-300">% da Renda</span>
            </div>
            <p className="text-2xl font-bold text-white mt-1">
              {percentualRenda.toFixed(1)}%
            </p>
          </div>
          
          <div className="bg-white/10 rounded-xl p-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-blue-400" />
              <span className="text-sm text-slate-300">Próximas Cobranças</span>
            </div>
            <p className="text-2xl font-bold text-white mt-1">
              {proximasCobrancas.length}
            </p>
          </div>
        </div>
        
        {percentualRenda > configuracoes.metaComprometimento && (
          <div className="mt-4 p-3 bg-red-500/20 rounded-lg border border-red-500/30">
            <p className="text-red-200 text-sm">
              ⚠️ <strong>Atenção:</strong> Você está comprometendo {percentualRenda.toFixed(1)}% da sua renda com gastos fixos! 
              Sua meta é {configuracoes.metaComprometimento}%.
            </p>
          </div>
        )}
      </motion.div>

      {/* Próximas Cobranças */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <Clock className="w-6 h-6 text-red-400" />
          <h2 className="text-xl font-bold text-white">Próximas Cobranças</h2>
        </div>
        
        <div className="space-y-3">
          {proximasCobrancas.map((cobranca, index) => (
            <motion.div
              key={cobranca.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * index }}
              className="bg-white/5 rounded-xl p-4 border border-slate-600/50 hover:border-red-500/50 transition-all"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleMarcarPago(cobranca.id, !cobranca.pago)}
                        className="hover:scale-110 transition-transform"
                      >
                        {cobranca.pago ? (
                          <CheckCircle2 className="w-5 h-5 text-green-400" />
                        ) : (
                          <div className={`w-3 h-3 rounded-full cursor-pointer hover:scale-125 transition-transform ${
                            isToday(cobranca.dataVencimento) || isTomorrow(cobranca.dataVencimento) 
                              ? 'bg-red-400' 
                              : 'bg-yellow-400'
                          }`} />
                        )}
                      </button>
                      <span className="text-sm font-medium text-slate-300">
                        {getDataLabel(cobranca.dataVencimento)}
                      </span>
                    </div>
                    
                    <span className="text-xs px-2 py-1 bg-red-500/20 text-red-300 rounded-full">
                      {cobranca.categoria}
                    </span>
                  </div>
                  
                  <h3 className="text-white font-semibold mt-1">
                    {cobranca.descricao}
                    {cobranca.parcelas && (
                      <span className="text-slate-400 text-sm ml-2">
                        ({cobranca.parcelas.atual}/{cobranca.parcelas.total})
                      </span>
                    )}
                  </h3>
                </div>
                
                <div className="text-right">
                  <p className={`text-lg font-bold ${getStatusColor(cobranca)}`}>
                    R$ {cobranca.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </p>
                  <p className="text-xs text-slate-400">
                    {cobranca.pago ? 'Pago' : 'Pendente'}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
          
          {proximasCobrancas.length === 0 && (
            <div className="text-center py-8">
              <p className="text-slate-400">Nenhuma cobrança pendente nos próximos dias!</p>
              <p className="text-green-400 text-sm mt-1">🎉 Você está em dia!</p>
            </div>
          )}
        </div>
        
        <div className="mt-6 p-4 bg-gradient-to-r from-red-500/10 to-red-600/10 rounded-xl border border-red-500/20">
          <p className="text-red-200 text-sm">
            💡 <strong>Dica:</strong> Clique no círculo ao lado da data para marcar como pago!
          </p>
        </div>
      </motion.div>
    </div>
  )
}

export default Dashboard
