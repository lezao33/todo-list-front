import { useCallback, useEffect, useState } from 'react'

function useAsync(funcaoAssincrona) {
  const [dados, setDados] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(null)

  const executar = useCallback(async () => {
    setCarregando(true)
    setErro(null)

    try {
      const resultado = await funcaoAssincrona()
      setDados(resultado)
      return resultado
    } catch (err) {
      setErro(err?.message || 'Ocorreu um erro ao carregar os dados.')
    } finally {
      setCarregando(false)
    }
  }, [funcaoAssincrona])

  useEffect(() => {
    let cancelado = false

    async function iniciar() {
      setErro(null)
      try {
        const resultado = await funcaoAssincrona()
        if (!cancelado) {
          setDados(resultado)
        }
      } catch (err) {
        if (!cancelado) {
          setErro(err?.message || 'Ocorreu um erro ao carregar os dados.')
        }
      } finally {
        if (!cancelado) {
          setCarregando(false)
        }
      }
    }

    iniciar()

    return () => {
      cancelado = true
    }
  }, [funcaoAssincrona])

  return {
    dados,
    carregando,
    erro,
    recarregar: executar,
  }
}

export { useAsync }