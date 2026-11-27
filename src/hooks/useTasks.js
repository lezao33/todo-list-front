import { useCallback } from 'react'
import { taskService } from '../services/taskService'
import { useAsync } from './useAsync'

function useTasks(filtros = {}) {
  const { busca = '', status = 'todas', prioridade = 'todas', ordenarPor = 'recente', limite } = filtros
  const termo = busca.trim()
  const buscaEfetiva = termo.length >= 3 ? termo : ''

  const buscar = useCallback(
    () => taskService.listar({ busca: buscaEfetiva, status, prioridade, ordenarPor, limite }),
    [buscaEfetiva, status, prioridade, ordenarPor, limite],
  )

  const { dados, ...estado } = useAsync(buscar)
  return { ...estado, dados: dados?.itens ?? null, total: dados?.total ?? 0 }
}

export { useTasks }