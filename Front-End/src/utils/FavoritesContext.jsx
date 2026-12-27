import { createContext, useContext, useState, useEffect } from "react"
import { addFavorite, getAllFavorites, deleteFavorite } from "../Api/Api"
import { useAuth } from "../Components/Authentication/AuthContext"

const FavoritesContext = createContext(null)

export const FavoritesProvider = ({ children }) => {
    const { user } = useAuth()

    const [favoriteList, setFavoriteList] = useState([])

    const handleAddFavorite = async (productData) => {
        try {
            const newFavorite = await addFavorite(productData)
            setFavoriteList([...favoriteList, newFavorite])
        } catch (error) {
            console.error(error);
        }
    }

    const handleRemoveFavorite = async (favoriteId) => {
        try {
            await deleteFavorite(favoriteId)
            setFavoriteList(favoriteList.filter((favorite) => favorite.favoriteId !== favoriteId))            
        } catch (error) {
            console.error(error); 
        }
    }

    useEffect(() => {
        if (user && user.role === "ROLE_USER") {            
            const fetchFavorites = async () => {

                try {
                    const favoritesResult = await getAllFavorites()
                    setFavoriteList(favoritesResult)
                    
                } catch (error) {
                    console.error(error);                    
                }
            }
            fetchFavorites()
        } else {
            setFavoriteList([])
        }
    }, [user])

    return (
        <FavoritesContext.Provider value={{ favoriteList, handleAddFavorite, handleRemoveFavorite }}>
            {children}
        </FavoritesContext.Provider>
    )
}

export const useFavorites = () => useContext(FavoritesContext)



