import type { Produto } from "../Types/Produto"

interface Props {
  produto: Produto
  index: number
  quantidade: number
  selecionado: boolean
  onToggle: () => void
  onAumentar: () => void
  onDiminuir: () => void
  onVer: () => void
}

export default function ProductCard({
  produto,
  quantidade,
  selecionado,
  onToggle,
  onAumentar,
  onDiminuir,
  onVer
}: Props) {

  return (

    <div
      onClick={onToggle}
      className={`border p-6 rounded shadow cursor-pointer hover:shadow-lg transition
        ${selecionado ? "ring-2 ring-orange-500" : ""}
      `}
    >

      <div className="flex justify-between">

        <input
          type="checkbox"
          checked={selecionado}
          readOnly
        />

        <div className="flex gap-2">

          <button
            onClick={(e) => {
              e.stopPropagation()
              onDiminuir()
            }}
            className="px-2 bg-gray-200 rounded"
          >
            -
          </button>

          <span>{quantidade}</span>

          <button
            onClick={(e) => {
              e.stopPropagation()
              onAumentar()
            }}
            className="px-2 bg-gray-200 rounded"
          >
            +
          </button>

        </div>

      </div>

      <img
        src={produto.Imagem || "/sem-imagem.png"}
        alt={"Imagem de " + produto.Nome}
        className="w-30 h-32 object-cover rounded-xl"
      />

      <h2 className="font-bold">{produto.Nome}</h2>

      <p>Categoria: {produto.Categoria}</p>

      <p className="text-sm">
        Rendimento: {produto.Rendimento}
      </p>

      <p className="text-sm">
        Secagem: {produto.Secagem}
      </p>

      <button
        onClick={(e) => {
          e.stopPropagation()
          onVer()
        }}
        className="mt-2 bg-blue-600 text-white px-3 py-1 rounded cursor-pointer hover:bg-blue-500 delay-0.6"
      >
        Ver detalhes
      </button>

    </div>
  )
}