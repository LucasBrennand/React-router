import Items from "./Items"

function ProductsContainer(){
    return(
        <div className="h-[90%] border-2 mt-18 border-gray-500 w-[90%] overflow-scroll">
            <Items/>
        </div>
    )
}

export default ProductsContainer