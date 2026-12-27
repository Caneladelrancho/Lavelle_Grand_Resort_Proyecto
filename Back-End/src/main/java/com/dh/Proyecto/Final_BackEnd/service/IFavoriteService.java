package com.dh.Proyecto.Final_BackEnd.service;

import com.dh.Proyecto.Final_BackEnd.entity.dto.FavoriteRequestDto;
import com.dh.Proyecto.Final_BackEnd.entity.dto.FavoriteResponseDto;

import java.util.List;

public interface IFavoriteService {

    FavoriteResponseDto addToFavorite(FavoriteRequestDto favoriteRequestDto, Long userId);
    List<FavoriteResponseDto> listFavorites(Long userId);
    void removeFavorite(Long favoriteId, Long userId);




}
