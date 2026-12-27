import { useNavigate } from "react-router-dom";
import { ProductCard } from "../../utils/ProductCard";
import { useFavorites } from "../../utils/FavoritesContext";
import { useMemo } from "react";
import { useAuth } from "../Authentication/AuthContext";
import '../../styles/User/recommendations.css'




export const RecommendationsComponent = ({ products }) => {

    const navigate = useNavigate()
    const {user} = useAuth()
    const { favoriteList, handleAddFavorite, handleRemoveFavorite } = useFavorites()

    const coverImages = {        
        "spa": 0,
        "Experiencias gastronómicas": 4,
        "BAR": 0,
        "Aventura y naturaleza": 4,
        "Gimnasio": 0,
        "Eventos y bodas": 2,
        "Actividades acuáticas": 1,
        "Piscinas": 4,
    }

    const getCoverImage = (product) => {
        const index = coverImages[product.name] ?? 0;
        return product.imagesUrl?.[index] || null;
    };

    const getRandomProducts = (productsArray) => {

        const amenitiesOnly = productsArray.filter(product => product.type === 'AMENITY')
        const shuffled = [...amenitiesOnly].sort(() => Math.random() - 0.5)
        return shuffled.slice(0, 10)
    }

    const randomProducts = useMemo(() => getRandomProducts(products), [products])

    const handleProductClick = (product) => {
        navigate(`/product/${product.type}/${product.id}`)
    }

    const isProductFavorite = (product) => {
        return favoriteList.some((favorite) => favorite.productId === product.id && favorite.productType === product.type)
    }

    const handleFavoriteClick = (product) => {
        //Si no hay un usuario autenticado al hacer click en un favorito se redirige al login
        if (!user) {
            navigate('/login')
            return            
        }

        const existingFavorite = favoriteList.find((favorite) => favorite.productId === product.id && favorite.productType === product.type)

        if (existingFavorite) {
            handleRemoveFavorite(existingFavorite.favoriteId)
        } else {
            handleAddFavorite({ productId: product.id, productType: product.type })
        }
    }

    const showFavoriteButton = !user || user.role === "ROLE_USER" 

    return (
        <div className='recommendations-container'>

            <p className='recommendations-title'> En Lavelle Grand Resort, el lujo se encuentra en cada detalle. Todas nuestras amenidades están incluidas para nuestros huéspedes, mientras que algunas experiencias exclusivas pueden programarse durante tu estancia para disfrutar de un servicio más personalizado. </p>

            <div className='recommendations-grid'>
                {randomProducts.map((product) => (
                    <ProductCard
                        key={`${product.type}--${product.id}`}
                        productName={product.name}
                        productImage={getCoverImage(product)}
                        onProductClick={() => handleProductClick(product)}
                        isFavorite={isProductFavorite(product)}
                        onFavoriteClick={() => handleFavoriteClick(product)}
                        showFavoriteButton={showFavoriteButton}
                    />
                ))}
            </div>
        </div>
    )
}
