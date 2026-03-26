import { useEffect, useState } from "react"
import type { Produto } from "../Types/Produto"
import ProductCard from "./ProductCard"
import ProductModal from "./ProductModal"
import { useNavigate } from "react-router-dom"

export default function ProductList() {

  const [produtos, setProdutos] = useState<Produto[]>([])
  const [loading, setLoading] = useState(true)

  const navigate = useNavigate()

  const [produtoSelecionado, setProdutoSelecionado] = useState<Produto | null>(null)

  const [selecionados, setSelecionados] = useState<string[]>([])
  const [quantidades, setQuantidades] = useState<Record<number, number>>({})

  useEffect(() => {
    carregarProdutos()
  }, [])

  async function carregarProdutos() {

    try {
      const res = await fetch("https://script.googleusercontent.com/macros/echo?user_content_key=AWDtjMUbORLx1zyAj2Scj0J54qTQaBmCtNPJDKxE_yOtSWpGLS-fOgIW1iigFMgPtPUOegRjl1amfc3WwE_ILUETWpKnO0aNa7I87xm-ULFkOEYQOem3-ZPQaD7ynQ-2_aHdKMC6dTa0s5T_daW9qEey5ftBBvmEWsk79zBGFYsEiOMufECix2HWC5fUlpNrNkK7gtVo8AyY3ROwjTH5Cm1q7aMpi-G-N2aTrfYTm6LGd2e3gROXK_dfkhPapCqKoBBSSsxwAIBwzQRdUwk01Ua5zZ8d3nPEIA&lib=MaLU4PuxjuL7pN23MWAE4VQIm5ToQ0m3X")

      const data: Produto[] = await res.json()

      setProdutos(data.filter(p => p.Nome))

    } catch (error) {
      console.log("Erro ao carregar produtos", error)
    } finally {
      setLoading(false)
    }
  }

  function toggleProduto(index: number) {

    const nome = produtos[index].Nome
    const jaSelecionado = selecionados.includes(nome)

    if (jaSelecionado) {

      // desmarca
      setSelecionados(prev => prev.filter(p => p !== nome))

      setQuantidades(prev => ({
        ...prev,
        [index]: 0
      }))

    } else {

      // marca
      setSelecionados(prev => [...prev, nome])

      setQuantidades(prev => ({
        ...prev,
        [index]: 1
      }))

    }

  }

  function aumentar(index: number) {

    setQuantidades(prev => {

      const novaQtd = (prev[index] || 0) + 1

      // se passou de 0 para 1 → seleciona
      if (novaQtd === 1) {

        const nome = produtos[index].Nome

        setSelecionados(prevSel => {
          if (!prevSel.includes(nome)) {
            return [...prevSel, nome]
          }
          return prevSel
        })

      }

      return {
        ...prev,
        [index]: novaQtd
      }

    })
  }

  function diminuir(index: number) {

    setQuantidades(prev => {

      const novaQtd = Math.max((prev[index] || 0) - 1, 0)

      if (novaQtd === 0) {
        setSelecionados(prevSel =>
          prevSel.filter(p => p !== produtos[index].Nome)
        )
      }

      return {
        ...prev,
        [index]: novaQtd
      }

    })
  }

  function verProduto(index: number) {
    setProdutoSelecionado(produtos[index])
  }

  function fazerOrcamento() {

    const produtosSelecionados = selecionados.map(nome => {

      const index = produtos.findIndex(p => p.Nome === nome)

      return {
        Nome: nome,
        quantidade: quantidades[index] || 1
      }

    })

    localStorage.setItem(
      "produtosSelecionados",
      JSON.stringify(produtosSelecionados)
    )

    navigate("/formulario")
  }

  if (loading) {
    return (
      <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-6">
        <div className="animate-pulse bg-gray-300 h-80 rounded"></div>
        <div className="animate-pulse bg-gray-300 h-80 rounded"></div>
        <div className="animate-pulse bg-gray-300 h-80 rounded"></div>

        <div className="animate-pulse bg-gray-300 h-80 rounded"></div>
        <div className="animate-pulse bg-gray-300 h-80 rounded"></div>
        <div className="animate-pulse bg-gray-300 h-80 rounded"></div>
      </div>
    )
  }

  return (
    <>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-6">

        {produtos.map((produto, index) => (

          <ProductCard
            key={produto.Nome}
            produto={produto}
            index={index}
            quantidade={quantidades[index] || 0}
            selecionado={selecionados.includes(produto.Nome)}
            onToggle={() => toggleProduto(index)}
            onAumentar={() => aumentar(index)}
            onDiminuir={() => diminuir(index)}
            onVer={() => verProduto(index)}
          />

        ))}


        {produtoSelecionado && (
          <ProductModal
            produto={produtoSelecionado}
            onClose={() => setProdutoSelecionado(null)}
          />
        )}

      </div>

      <div className="mt-8 flex justify-center">
        <button
          disabled={selecionados.length === 0}
          onClick={fazerOrcamento}
          className={`
          w-40 h-8 rounded-lg text-white transition
          ${selecionados.length === 0
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-[#c96e07] hover:bg-[#9e5809] cursor-pointer"}
  `}
        >
          Fazer orçamento
        </button>
      </div>
    </>
  )
}