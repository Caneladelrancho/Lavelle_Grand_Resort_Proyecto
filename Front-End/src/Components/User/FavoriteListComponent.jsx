import { useFavorites } from "../../utils/FavoritesContext";
import { ProductCard } from "../../utils/ProductCard";
import { useNavigate } from "react-router-dom";
import '../../styles/User/favoriteList.css'

export const FavoriteListComponent = () => {

    const {favoriteList, handleRemoveFavorite} = useFavorites()
    const navigate = useNavigate()

    const handleProductClick = (favorite)=>{
        navigate(`/product/${favorite.productType}/${favorite.productId}`)
    }
    
  return (
    <div className="favorite-list-container">
        <h2 className="favorite-list-title">Tus favoritos</h2>

        {favoriteList.length === 0 ? (
            <p className="favorite-list-empty">No tienes favoritos, por el momento.</p>
        ) : (
            <div className="favorite-list-grid">                
                {favoriteList.map(favorite => (
                    <ProductCard 
                    key={favorite.favoriteId}
                    productName={favorite.name}
                    productImage={favorite.imageUrl}
                    onProductClick={()=> handleProductClick(favorite)}
                    isFavorite={true}
                    showFavoriteButton={true}
                    onFavoriteClick={()=> handleRemoveFavorite(favorite.favoriteId)}
                    />                    
                ))}                
            </div>
        )}
    </div>
  )
}
