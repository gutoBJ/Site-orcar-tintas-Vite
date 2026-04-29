import PageTitle from "../components/PageTitle";
import ProductList from "../components/ProductList";

export default function Orcamento() {
    return (
        <>
            <PageTitle title="Orcamento"/>
            <h1 className="mt-50 font-[Poppins] text-3xl font-semibold text-center">Fazer orçamento</h1>
            <div className="max-w-5xl mx-auto mt-10 px-6">
                <ProductList/>
            </div>
        </>
    )
}