import PageTitle from "../components/PageTitle";
import ProductList from "../components/ProductList";

export default function Orcamento() {
    return (
        <>
            <PageTitle title="Orcamento"/>
            <div className="max-w-5xl mx-auto mt-50 px-6">
                <ProductList/>
            </div>
        </>
    )
}