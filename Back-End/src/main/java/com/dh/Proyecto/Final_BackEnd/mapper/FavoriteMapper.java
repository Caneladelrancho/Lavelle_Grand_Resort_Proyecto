package com.dh.Proyecto.Final_BackEnd.mapper;

import com.dh.Proyecto.Final_BackEnd.entity.CategoryType;
import com.dh.Proyecto.Final_BackEnd.entity.Favorite;
import com.dh.Proyecto.Final_BackEnd.entity.dto.FavoriteResponseDto;
import com.dh.Proyecto.Final_BackEnd.service.impl.ImageService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

@Component
@RequiredArgsConstructor
public class FavoriteMapper {

    private final ImageService imageService;

    public FavoriteResponseDto mapFavoriteToFavoriteResponseDto(Favorite favorite){
        FavoriteResponseDto favoriteResponseDto = new FavoriteResponseDto();

        favoriteResponseDto.setFavoriteId(favorite.getId());

        if (favorite.getRoom() != null){
            favoriteResponseDto.setProductType(CategoryType.ROOM);
            favoriteResponseDto.setName(favorite.getRoom().getName());
            favoriteResponseDto.setProductId(favorite.getRoom().getId());
            List<String> imageUrls = imageService.findImageUrlsRoom(favorite.getRoom());

            if (!imageUrls.isEmpty()){
                favoriteResponseDto.setImageUrl(imageUrls.get(1));
            }

        }else {
            favoriteResponseDto.setProductType(CategoryType.AMENITY);
            favoriteResponseDto.setName(favorite.getAmenity().getName());
            favoriteResponseDto.setProductId(favorite.getAmenity().getId());
            List<String> imageUrls = imageService.findImageUrlsAmenity(favorite.getAmenity());

            if (!imageUrls.isEmpty()){
                favoriteResponseDto.setImageUrl(imageUrls.get(1));
            }
        }

        return favoriteResponseDto;
    }

    public List<FavoriteResponseDto> mapFavoritesToResponseDtoList(List<Favorite> favorites){
        List<FavoriteResponseDto> favoriteResponseDtos = new ArrayList<>();

        for (Favorite favorite : favorites){
            favoriteResponseDtos.add(mapFavoriteToFavoriteResponseDto(favorite));
        }
        return favoriteResponseDtos;

    }

}
