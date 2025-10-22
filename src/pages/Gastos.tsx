
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {Plus, Edit3, Trash2, Calendar, DollarSign, Tag} from 'lucide-react'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { useFinanceStore } from '../store/useFinanceStore'
import toast from 'react-hot-toast'

const Gastos: React.FC = () => {
const { 
    gastos, 
    adicionarGasto, 
    removerGasto, 
    toggleStatusGasto,
    getTotalComprometido
} = useFinanceStore()

type Recorrencia = 'mensal' | 'anual' | 'unica';

const [showForm, setShowForm] = useState(false)
const [formData, setFormData] = useState({
    descricao: '',
    valor: '',
    dataVencimento: '',
    categoria: '',
    recorrencia: 'mensal' as Recorrencia,
    parcelas: { atual: 1, total: 1 }
})

const categorias = [
    'Moradia', 'Alimentação', 'Transporte', 'Saúde', 'Educação',
    'Entretenimento', 'Compras', 'Utilidades', 'Seguros', 'Outros'
]

const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.descricao || !formData.valor || !formData.dataVencimento || !formData.categoria) {
    toast.error('Preencha todos os campos obrigatórios')
    return
    }

    const novoGasto = {
    descricao: formData.descricao,
    valor: parseFloat(formData.valor),
    dataVencimento: new Date(formData.dataVencimento),
    categoria: formData.categoria,
    recorrencia: formData.recorrencia,
    ativo: true,
    pago: false,
    ...(formData.recorrencia === 'unica' && formData.parcelas.total > 1 && {
        parcelas: formData.parcelas
    })
    }

    adicionarGasto(novoGasto)
    setFormData({
    descricao: '',
    valor: '',
    dataVencimento: '',
    categoria: '',
    recorrencia: 'mensal',
    parcelas: { atual: 1, total: 1 }
    })
    setShowForm(false)
    toast.success('Gasto adicionado com sucesso!')
}

const handleToggleGasto = (id: string) => {
    toggleStatusGasto(id)
    toast.success('Status atualizado!')
}

const handleDeleteGasto = (id: string) => {
    removerGasto(id)
    toast.success('Gasto removido!')
}

const totalAtivos = getTotalComprometido()

return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
    {/* Header */}
    <div className="flex items-center justify-between">
        <div>
        <h1 className="text-2xl font-bold text-white">Meus Gastos</h1>
        <p className="text-slate-400">Gerencie seus gastos recorrentes</p>
        </div>
        
        <button
        onClick={() => setShowForm(true)}
        className="flex items-center gap-2 bg-gradient-to-r from-red-500 to-red-600 text-white px-4 py-2 rounded-xl hover:from-red-600 hover:to-red-700 transition-all"
        >
        <Plus className="w-5 h-5" />
        Adicionar
        </button>
    </div>

    {/* Resumo */}
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6"
    >
        <div className="flex items-center gap-3 mb-4">
        <DollarSign className="w-6 h-6 text-green-400" />
        <h2 className="text-xl font-bold text-white">Resumo</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white/5 rounded-xl p-4">
            <p className="text-sm text-slate-400">Total de Gastos</p>
            <p className="text-2xl font-bold text-white">{gastos.length}</p>
        </div>
        <div className="bg-white/5 rounded-xl p-4">
            <p className="text-sm text-slate-400">Gastos Ativos</p>
            <p className="text-2xl font-bold text-green-400">{gastos.filter(g => g.ativo).length}</p>
        </div>
        <div className="bg-white/5 rounded-xl p-4">
            <p className="text-sm text-slate-400">Valor Total</p>
            <p className="text-2xl font-bold text-white">
            R$ {totalAtivos.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </p>
        </div>
        </div>
    </motion.div>

    {/* Lista de Gastos */}
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6"
    >
        <h2 className="text-xl font-bold text-white mb-6">Lista de Gastos</h2>
        
        <div className="space-y-3">
        {gastos.map((gasto, index) => (
            <motion.div
            key={gasto.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 * index }}
            className={`bg-white/5 rounded-xl p-4 border transition-all ${
                gasto.ativo 
                ? 'border-slate-600/50 hover:border-red-500/50' 
                : 'border-slate-700/30 opacity-60'
            }`}
            >
            <div className="flex items-center justify-between">
                <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-white font-semibold">
                    {gasto.descricao}
                    {gasto.parcelas && (
                        <span className="text-slate-400 text-sm ml-2">
                        ({gasto.parcelas.atual}/{gasto.parcelas.total})
                        </span>
                    )}
                    </h3>
                    <span className="text-xs px-2 py-1 bg-red-500/20 text-red-300 rounded-full">
                    {gasto.categoria}
                    </span>
                    {gasto.pago && (
                    <span className="text-xs px-2 py-1 bg-green-500/20 text-green-300 rounded-full">
                        Pago
                    </span>
                    )}
                </div>
                
                <div className="flex items-center gap-4 text-sm text-slate-400">
                    <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {format(gasto.dataVencimento, 'dd/MM/yyyy', { locale: ptBR })}
                    </div>
                    <div className="flex items-center gap-1">
                    <Tag className="w-4 h-4" />
                    {gasto.recorrencia}
                    </div>
                </div>
                </div>
                
                <div className="flex items-center gap-3">
                <div className="text-right">
                    <p className="text-lg font-bold text-white">
                    R$ {gasto.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                    <p className="text-xs text-slate-400">
                    {gasto.ativo ? 'Ativo' : 'Inativo'}
                    </p>
                </div>
                
                <div className="flex items-center gap-1">
                    <button
                    onClick={() => handleToggleGasto(gasto.id)}
                    className={`p-2 rounded-lg transition-all ${
                        gasto.ativo 
                        ? 'bg-green-500/20 text-green-400 hover:bg-green-500/30' 
                        : 'bg-slate-500/20 text-slate-400 hover:bg-slate-500/30'
                    }`}
                    title={gasto.ativo ? 'Desativar gasto' : 'Ativar gasto'}
                    >
                    <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                    onClick={() => handleDeleteGasto(gasto.id)}
                    className="p-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-all"
                    title="Remover gasto"
                    >
                    <Trash2 className="w-4 h-4" />
                    </button>
                </div>
                </div>
            </div>
            </motion.div>
        ))}
        
        {gastos.length === 0 && (
            <div className="text-center py-8">
            <p className="text-slate-400">Nenhum gasto cadastrado ainda.</p>
            <p className="text-red-400 text-sm mt-1">Clique em "Adicionar" para começar!</p>
            </div>
        )}
        </div>
    </motion.div>

    {/* Modal do Formulário */}
    {showForm && (
        <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={() => setShowForm(false)}
        >
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-slate-800 rounded-2xl p-6 w-full max-w-md"
            onClick={(e) => e.stopPropagation()}
        >
            <h2 className="text-xl font-bold text-white mb-6">Adicionar Gasto</h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                Descrição *
                </label>
                <input
                type="text"
                value={formData.descricao}
                onChange={(e) => setFormData({ ...formData, descricao: e.target.value })}
                className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-red-500"
                placeholder="Ex: Netflix, Aluguel, Parcela do carro..."
                />
            </div>
            
            <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                Valor *
                </label>
                <input
                type="number"
                step="0.01"
                value={formData.valor}
                onChange={(e) => setFormData({ ...formData, valor: e.target.value })}
                className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-red-500"
                placeholder="0,00"
                />
            </div>
            
            <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                Data de Vencimento *
                </label>
                <input
                type="date"
                value={formData.dataVencimento}
                onChange={(e) => setFormData({ ...formData, dataVencimento: e.target.value })}
                className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-red-500"
                />
            </div>
            
            <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                Categoria *
                </label>
                <select
                value={formData.categoria}
                onChange={(e) => setFormData({ ...formData, categoria: e.target.value })}
                className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-red-500"
                >
                <option value="">Selecione uma categoria</option>
                {categorias.map(categoria => (
                    <option key={categoria} value={categoria}>{categoria}</option>
                ))}
                </select>
            </div>
            
            <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                Recorrência
                </label>
                <select
                value={formData.recorrencia}
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                onChange={(e) => setFormData({ ...formData, recorrencia: e.target.value as any })}
                className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-red-500"
                >
                <option value="mensal">Mensal</option>
                <option value="anual">Anual</option>
                <option value="unica">Única/Parcelada</option>
                </select>
            </div>
            
            {formData.recorrencia === 'unica' && (
                <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                    Parcela Atual
                    </label>
                    <input
                    type="number"
                    min="1"
                    value={formData.parcelas.atual}
                    onChange={(e) => setFormData({ 
                        ...formData, 
                        parcelas: { ...formData.parcelas, atual: parseInt(e.target.value) || 1 }
                    })}
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-red-500"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                    Total de Parcelas
                    </label>
                    <input
                    type="number"
                    min="1"
                    value={formData.parcelas.total}
                    onChange={(e) => setFormData({ 
                        ...formData, 
                        parcelas: { ...formData.parcelas, total: parseInt(e.target.value) || 1 }
                    })}
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-red-500"
                    />
                </div>
                </div>
            )}
            
            <div className="flex gap-3 pt-4">
                <button
                type="button"
                onClick={() => setShowForm(false)}
                className="flex-1 bg-slate-600 text-white py-2 rounded-lg hover:bg-slate-700 transition-all"
                >
                Cancelar
                </button>
                <button
                type="submit"
                className="flex-1 bg-gradient-to-r from-red-500 to-red-600 text-white py-2 rounded-lg hover:from-red-600 hover:to-red-700 transition-all"
                >
                Adicionar
                </button>
            </div>
            </form>
        </motion.div>
        </motion.div>
    )}
    </div>
)
}

export default Gastos
