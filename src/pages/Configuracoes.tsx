
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {User, Bell, DollarSign, Shield, Download, Smartphone} from 'lucide-react'
import { useFinanceStore } from '../store/useFinanceStore'
import toast from 'react-hot-toast'

const Configuracoes: React.FC = () => {
  const { 
    configuracoes, 
    atualizarRendaMensal, 
    atualizarMetaComprometimento,
    atualizarDiasAntecedencia,
    atualizarNotificacoes,
    gastos,
    getTotalComprometido,
    getPercentualRenda
  } = useFinanceStore()

  const [tempRendaMensal, setTempRendaMensal] = useState(configuracoes.rendaMensal.toString())
  const [tempMetaComprometimento, setTempMetaComprometimento] = useState(configuracoes.metaComprometimento.toString())

  const handleSaveRenda = () => {
    const novaRenda = parseFloat(tempRendaMensal)
    if (novaRenda > 0) {
      atualizarRendaMensal(novaRenda)
      toast.success('Renda mensal atualizada!')
    } else {
      toast.error('Digite um valor válido para a renda')
    }
  }

  const handleSaveMeta = () => {
    const novaMeta = parseFloat(tempMetaComprometimento)
    if (novaMeta > 0 && novaMeta <= 100) {
      atualizarMetaComprometimento(novaMeta)
      toast.success('Meta de comprometimento atualizada!')
    } else {
      toast.error('Digite um valor entre 1 e 100%')
    }
  }

  const handleSaveNotificacoes = () => {
    toast.success('Preferências de notificação salvas!')
  }

  const handleExportarDados = () => {
    const dados = {
      configuracoes,
      gastos,
      resumo: {
        totalGastos: gastos.length,
        gastosAtivos: gastos.filter(g => g.ativo).length,
        valorTotal: getTotalComprometido(),
        percentualRenda: getPercentualRenda()
      }
    }
    
    const dataStr = JSON.stringify(dados, null, 2)
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr)
    
    const exportFileDefaultName = `radar-financeiro-${new Date().toISOString().split('T')[0]}.json`
    
    const linkElement = document.createElement('a')
    linkElement.setAttribute('href', dataUri)
    linkElement.setAttribute('download', exportFileDefaultName)
    linkElement.click()
    
    toast.success('Dados exportados com sucesso!')
  }

  const totalComprometido = getTotalComprometido()
  const percentualAtual = getPercentualRenda()

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">Configurações</h1>
        <p className="text-slate-400">Personalize sua experiência</p>
      </div>

      {/* Status Atual */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-red-500/20 to-red-600/20 backdrop-blur-sm border border-red-500/30 rounded-2xl p-6"
      >
        <h2 className="text-lg font-bold text-white mb-4">Status Atual</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/10 rounded-xl p-4">
            <p className="text-sm text-slate-300">Renda Atual</p>
            <p className="text-xl font-bold text-white">
              R$ {configuracoes.rendaMensal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </p>
          </div>
          <div className="bg-white/10 rounded-xl p-4">
            <p className="text-sm text-slate-300">Comprometimento</p>
            <p className="text-xl font-bold text-white">
              R$ {totalComprometido.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </p>
          </div>
          <div className="bg-white/10 rounded-xl p-4">
            <p className="text-sm text-slate-300">% Comprometido</p>
            <p className={`text-xl font-bold ${
              percentualAtual > configuracoes.metaComprometimento ? 'text-red-400' : 'text-green-400'
            }`}>
              {percentualAtual.toFixed(1)}%
            </p>
          </div>
        </div>
      </motion.div>

      {/* Perfil Financeiro */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <User className="w-6 h-6 text-red-400" />
          <h2 className="text-xl font-bold text-white">Perfil Financeiro</h2>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Renda Mensal (R$)
            </label>
            <div className="flex gap-3">
              <input
                type="number"
                step="0.01"
                value={tempRendaMensal}
                onChange={(e) => setTempRendaMensal(e.target.value)}
                className="flex-1 bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-red-500"
                placeholder="Ex: 5000"
              />
              <button
                onClick={handleSaveRenda}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-all"
              >
                Salvar
              </button>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Usado para calcular o percentual de comprometimento
            </p>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Meta de Comprometimento (%)
            </label>
            <div className="flex gap-3">
              <input
                type="number"
                min="1"
                max="100"
                value={tempMetaComprometimento}
                onChange={(e) => setTempMetaComprometimento(e.target.value)}
                className="flex-1 bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-red-500"
                placeholder="Ex: 30"
              />
              <button
                onClick={handleSaveMeta}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-all"
              >
                Salvar
              </button>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Você será alertado quando ultrapassar este percentual
            </p>
          </div>
        </div>
      </motion.div>

      {/* Notificações */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <Bell className="w-6 h-6 text-red-400" />
          <h2 className="text-xl font-bold text-white">Notificações</h2>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Dias de Antecedência para Alertas
            </label>
            <select
              value={configuracoes.diasAntecedencia}
              onChange={(e) => atualizarDiasAntecedencia(parseInt(e.target.value))}
              className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-red-500"
            >
              <option value={1}>1 dia antes</option>
              <option value={2}>2 dias antes</option>
              <option value={3}>3 dias antes</option>
              <option value={5}>5 dias antes</option>
              <option value={7}>1 semana antes</option>
            </select>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-white font-medium">Alertas de Cobrança</h3>
                <p className="text-sm text-slate-400">Receba notificações antes das cobranças</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={configuracoes.notificacoes.alertasCobranca}
                  onChange={(e) => atualizarNotificacoes({
                    alertasCobranca: e.target.checked
                  })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-slate-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-500"></div>
              </label>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-white font-medium">Resumo Semanal</h3>
                <p className="text-sm text-slate-400">Receba um resumo dos seus gastos</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={configuracoes.notificacoes.resumoSemanal}
                  onChange={(e) => atualizarNotificacoes({
                    resumoSemanal: e.target.checked
                  })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-slate-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-500"></div>
              </label>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-white font-medium">Alerta de Meta</h3>
                <p className="text-sm text-slate-400">Notificação ao ultrapassar meta de comprometimento</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={configuracoes.notificacoes.metaComprometimento}
                  onChange={(e) => atualizarNotificacoes({
                    metaComprometimento: e.target.checked
                  })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-slate-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-500"></div>
              </label>
            </div>
          </div>
          
          <button
            onClick={handleSaveNotificacoes}
            className="w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition-all"
          >
            Salvar Preferências
          </button>
        </div>
      </motion.div>

      {/* Dados e Privacidade */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <Shield className="w-6 h-6 text-red-400" />
          <h2 className="text-xl font-bold text-white">Dados e Privacidade</h2>
        </div>
        
        <div className="space-y-4">
          <button
            onClick={handleExportarDados}
            className="w-full flex items-center justify-center gap-3 bg-slate-700 text-white py-3 rounded-lg hover:bg-slate-600 transition-all"
          >
            <Download className="w-5 h-5" />
            Exportar Dados (JSON)
          </button>
          
          <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <Smartphone className="w-5 h-5 text-blue-400" />
              <div>
                <h3 className="text-blue-300 font-medium">Dados Salvos Localmente</h3>
                <p className="text-sm text-blue-200">
                  Seus gastos são salvos automaticamente no navegador
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-slate-700/50 rounded-lg p-4">
            <h3 className="text-white font-medium mb-2">Sobre seus dados</h3>
            <p className="text-sm text-slate-400">
              Seus dados financeiros são armazenados localmente no seu dispositivo. 
              Não compartilhamos informações com terceiros. Use a função "Exportar" 
              para fazer backup dos seus dados.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Exemplo de Notificação */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-gradient-to-r from-red-500/20 to-red-600/20 backdrop-blur-sm border border-red-500/30 rounded-2xl p-6"
      >
        <h3 className="text-white font-bold mb-3">💡 Exemplo de Notificação</h3>
        <div className="bg-white/10 rounded-lg p-4">
          <p className="text-red-200 text-sm">
            <strong>🚨 Alerta Financeiro</strong><br />
            Você tem R$ {totalComprometido.toLocaleString('pt-BR', { minimumFractionDigits: 2 })} comprometidos este mês ({percentualAtual.toFixed(1)}% da sua renda).<br />
            {percentualAtual > configuracoes.metaComprometimento && <em>Você ultrapassou sua meta de {configuracoes.metaComprometimento}%!</em>}
            {percentualAtual <= configuracoes.metaComprometimento && <em>Você está dentro da sua meta de {configuracoes.metaComprometimento}%! 🎉</em>}
          </p>
        </div>
      </motion.div>
    </div>
  )
}

export default Configuracoes
