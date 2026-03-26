import type { Produto } from "../Types/Produto"

interface Props {
  produto: Produto
  onClose: () => void
}

export default function ProductModal({ produto, onClose }: Props) {

  return (

   <div className="fixed inset-0 backdrop-blur-[2px] bg-black/10 flex justify-center items-center z-50">

      <div className="bg-white p-6 rounded-xl shadow-2xl w-[400px]">

        <button
          onClick={onClose}
          className="mb-4 text-red-500 cursor-pointer hover:text-red-600"
        >
          Fechar
        </button>

       <img
        src={produto.Imagem || "/sem-imagem.png"}
        alt={"Imagem de " + produto.Nome}
        className="w-30 h-40 object-cover mb-4 rounded-xl"
       />

        <h2 className="text-xl font-bold mb-2">
          {produto.Nome}
        </h2>

        <p><b>Categoria:</b> {produto.Categoria}</p>
        <p><b>Composição:</b> {produto.Composicao}</p>
        <p><b>Diluição:</b> {produto.Diluicao}</p>
        <p><b>Aplicação:</b> {produto.Aplicacao}</p>
        <p><b>Rendimento:</b> {produto.Rendimento}</p>
        <p><b>Secagem:</b> {produto.Secagem}</p>

      </div>

    </div>
  )
}