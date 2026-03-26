import { useEffect, useState } from "react"
import PageTitle from "../components/PageTitle"


interface ProdutoSelecionado {
    Nome: string
    quantidade: number
}

export default function Formulario() {

    const [produtos, setProdutos] = useState<ProdutoSelecionado[]>([])

    useEffect(() => {

        const dados = localStorage.getItem("produtosSelecionados")

        if (dados) {
            setProdutos(JSON.parse(dados))
        }

    }, [])

    function remover(index: number) {

        const novos = [...produtos]

        novos.splice(index, 1)

        setProdutos(novos)

        localStorage.setItem(
            "produtosSelecionados",
            JSON.stringify(novos)
        )

    }

    const textoEmail = produtos
        .map(p => `• ${p.Nome} — Quantidade: ${p.quantidade}`)
        .join("\n")

    const nomesProdutos = produtos
        .map(p => p.Nome)
        .join(", ")

    return (

        <>
            <PageTitle title="Formulário"/>

            <div className="max-w-3xl mx-auto mt-60 px-6">

                <h1 className="text-2xl font-bold mb-6">
                    Produtos selecionados
                </h1>

                <div className="mb-6">

                    {produtos.length === 0 && (
                        <p className="text-gray-500">
                            Nenhum produto selecionado
                        </p>
                    )}

                    {produtos.map((p, index) => (

                        <div
                            key={index}
                            className="border p-4 rounded mb-2 flex justify-between items-center bg-gray-50"
                        >

                            <div>
                                <p className="font-semibold">{p.Nome}</p>
                                <p className="text-sm text-gray-600">
                                    Qtd: {p.quantidade}
                                </p>
                            </div>

                            <button
                                onClick={() => remover(index)}
                                className="text-red-500 text-sm hover:underline"
                            >
                                Remover
                            </button>

                        </div>

                    ))}

                </div>

                {/* Inputs para envio */}

                <textarea
                    value={textoEmail}
                    readOnly
                    className="w-full border rounded p-3 mb-4"
                />

                <input
                    value={nomesProdutos}
                    readOnly
                    className="w-full border rounded p-3"
                />

            </div>
        </>

    )

}