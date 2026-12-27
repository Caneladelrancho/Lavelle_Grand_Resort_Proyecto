import { useNavigate } from 'react-router-dom'
import { ProductCard } from '../../utils/ProductCard';
import { useFavorites } from '../../utils/FavoritesContext';
import { useAuth } from '../Authentication/AuthContext';
import '../../styles/User/categories.css'


export const CategoriesComponent = ({ products }) => {

  const navigate = useNavigate();
  const { user } = useAuth()
  const { favoriteList, handleAddFavorite, handleRemoveFavorite } = useFavorites()


  if (!products || products.length === 0) {
    return null
  }

  const coverImages = {

    "Suite": 1,
    "Habitación Deluxe": 4,
    "Villa privada": 0,
    "Habitación Serenity": 3,
  }

  const getCoverImage = (product) => {
    const index = coverImages[product.name] ?? 0;
    return product.imagesUrl?.[index] || null
  }

  const rooms = products.filter(product => product.type === 'ROOM')

  const premiumCollection = ["Villa privada", "Suite"]
  const classicCollection = ["Habitación Deluxe", "Habitación Serenity"]

  const getPremiumCollection = () => {
    return rooms.filter(room => premiumCollection.includes(room.name))
  }

  const getClassicCollection = () => {
    return rooms.filter(room => classicCollection.includes(room.name))
  }

  const premiumCollectionData = getPremiumCollection()
  const classicCollectionData = getClassicCollection()

  const handleProductClick = (product) => {
    navigate(`/product/${product.type}/${product.id}`)
  };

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
    <div className='categories-container'>

      <p className='categories-main-title'> Situado en una isla privada bañada por aguas turquesas, nuestro resort redefine el lujo contemporáneo con un ambiente sereno, exclusivo y rodeado de naturaleza prístina. </p>

      {/*CATEGORIA 1*/}
      <div className='category-section'>
        <h2 className='category-title'>Premium Collection</h2>
        <div className='category-grid'>
          {premiumCollectionData.map((room) => (
            <ProductCard
              key={`${room.type}--${room.id}`}
              productName={room.name}
              productImage={getCoverImage(room)}
              onProductClick={() => handleProductClick(room)}
              isFavorite={isProductFavorite(room)}
              onFavoriteClick={() => handleFavoriteClick(room)}
              showFavoriteButton={showFavoriteButton}
            />
          ))}
        </div>
      </div>

      {/*CATEGORIA 2*/}
      <div className='category-section'>
        <h2 className='category-title'>Classic Collection</h2>
        <div className='category-grid'>
          {classicCollectionData.map((room) => (
            <ProductCard
              key={`${room.type}--${room.id}`}
              productName={room.name}
              productImage={getCoverImage(room)}
              onProductClick={() => handleProductClick(room)}
              isFavorite={isProductFavorite(room)}
              onFavoriteClick={() => handleFavoriteClick(room)}
              showFavoriteButton={showFavoriteButton}
            />
          ))}
        </div>
      </div>

    </div>
  )
}


