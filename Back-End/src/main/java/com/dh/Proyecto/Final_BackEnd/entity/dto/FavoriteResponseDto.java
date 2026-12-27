package com.dh.Proyecto.Final_BackEnd.entity.dto;

import com.dh.Proyecto.Final_BackEnd.entity.CategoryType;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class FavoriteResponseDto {

    private Long favoriteId;
    private CategoryType productType;
    private String imageUrl;
    private String name;
    private Long productId;

}
