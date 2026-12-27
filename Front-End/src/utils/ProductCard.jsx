import '../styles/User/productCard.css'

export const ProductCard = ({ productImage, productName, onProductClick, isFavorite, onFavoriteClick, showFavoriteButton }) => {
  return (
    <div onClick={onProductClick}>
      <div className="product-card" >
        {showFavoriteButton &&
          <button
            className='favorite-button'
            onClick={(event) => { event.stopPropagation(); onFavoriteClick() }}>
            {isFavorite
              ?
              <img className='favorite-icon' src='/img/heart-solid-full.svg' alt='desmarcar favorito' />
              :
              <img className='favorite-icon' src='/img/heart-regular-full.svg' alt='marcar favorito' />}
          </button>
        }
        <img src={productImage} alt={productName} className="product-image" />
      </div>
      <h3 className='product-name'>{productName}</h3>
    </div>
  )
}
  


