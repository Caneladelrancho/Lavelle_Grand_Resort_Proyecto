package com.dh.Proyecto.Final_BackEnd.entity.dto;

import com.dh.Proyecto.Final_BackEnd.entity.CategoryType;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class FavoriteRequestDto {

    @NotNull(message = "El id del producto no puede llegar vacío")
    private Long productId;

    @NotNull(message = "El tipo del producto no puede llegar vacío")
    private CategoryType productType;

}
