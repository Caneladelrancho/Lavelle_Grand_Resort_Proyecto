package com.dh.Proyecto.Final_BackEnd.repository;

import com.dh.Proyecto.Final_BackEnd.entity.Favorite;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface IFavoriteRepository extends JpaRepository<Favorite, Long> {
    List<Favorite> findByUserId(Long userId);
    Boolean existsByUserIdAndRoomId(Long userId, Long roomId);
    Boolean existsByUserIdAndAmenityId(Long userId, Long amenityId);
}
