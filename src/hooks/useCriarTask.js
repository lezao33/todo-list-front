import { useState } from 'react'
import { taskService } from '../services/taskService'

function useCriarTask(aoConcluir) {
  const [enviando, setEnviando] = useState(false)
  const [erro, setErro] = useState(null)

  async function criar(dados) {
    setEnviando(true)
    setErro(null)
    try {
      const nova = await taskService.criar(dados)
      aoConcluir?.(nova)
      return nova
    } catch (e) {
      setErro(e)
      return null
    } finally {
      setEnviando(false)
    }
  }

  return { criar, enviando, erro }
}

export { useCriarTask }