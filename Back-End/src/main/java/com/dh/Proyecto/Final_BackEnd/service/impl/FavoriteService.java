package com.dh.Proyecto.Final_BackEnd.service.impl;

import com.dh.Proyecto.Final_BackEnd.entity.*;
import com.dh.Proyecto.Final_BackEnd.entity.dto.FavoriteRequestDto;
import com.dh.Proyecto.Final_BackEnd.entity.dto.FavoriteResponseDto;
import com.dh.Proyecto.Final_BackEnd.exceptions.DuplicateResourceException;
import com.dh.Proyecto.Final_BackEnd.exceptions.ForbiddenResourceException;
import com.dh.Proyecto.Final_BackEnd.exceptions.ResourceNotFoundException;
import com.dh.Proyecto.Final_BackEnd.mapper.FavoriteMapper;
import com.dh.Proyecto.Final_BackEnd.repository.IAmenityRepository;
import com.dh.Proyecto.Final_BackEnd.repository.IFavoriteRepository;
import com.dh.Proyecto.Final_BackEnd.repository.IRoomRepository;
import com.dh.Proyecto.Final_BackEnd.repository.IUserRepository;
import com.dh.Proyecto.Final_BackEnd.service.IFavoriteService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class FavoriteService implements IFavoriteService {

    private final IFavoriteRepository favoriteRepository;
    private final IUserRepository userRepository;
    private final IRoomRepository roomRepository;
    private final IAmenityRepository amenityRepository;
    private final FavoriteMapper favoriteMapper;



    @Override
    public FavoriteResponseDto addToFavorite(FavoriteRequestDto favoriteRequestDto, Long userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(()-> new ResourceNotFoundException("User cannot be found with id: " + userId));

        Favorite favorite = new Favorite();

        if (favoriteRequestDto.getProductType() == CategoryType.ROOM ){
           Room room = roomRepository.findById(favoriteRequestDto.getProductId())
                   .orElseThrow(()-> new ResourceNotFoundException("Room couldn't be found with id: " + favoriteRequestDto.getProductId()));

           if (favoriteRepository.existsByUserIdAndRoomId(userId, room.getId())){
               throw new DuplicateResourceException("There's a favorite already added for this room.");
           }

           favorite.setUser(user);
           favorite.setRoom(room);

        }else {
            Amenity amenity = amenityRepository.findById(favoriteRequestDto.getProductId())
                    .orElseThrow(()-> new ResourceNotFoundException("Amenity couldn't be found with id: " + favoriteRequestDto.getProductId()));

            if (favoriteRepository.existsByUserIdAndAmenityId(userId, amenity.getId())){
                throw new DuplicateResourceException("There's a favorite already added for this amenity.");
            }

            favorite.setUser(user);
            favorite.setAmenity(amenity);

        }

        Favorite savedFavorite = favoriteRepository.save(favorite);

        return favoriteMapper.mapFavoriteToFavoriteResponseDto(savedFavorite);
    }

    @Override
    public List<FavoriteResponseDto> listFavorites(Long userId) {

        List<Favorite> favorites = favoriteRepository.findByUserId(userId);

        return favoriteMapper.mapFavoritesToResponseDtoList(favorites);
    }

    @Override
    public void removeFavorite(Long favoriteId, Long userId) {
        Favorite favorite = favoriteRepository.findById(favoriteId)
                .orElseThrow(()-> new ResourceNotFoundException("Favorite not found with id: " + favoriteId));

        if (!favorite.getUser().getId().equals(userId) ){
            throw new ForbiddenResourceException("You are not allowed to perform this action");
        }

        favoriteRepository.deleteById(favoriteId);

    }
}
