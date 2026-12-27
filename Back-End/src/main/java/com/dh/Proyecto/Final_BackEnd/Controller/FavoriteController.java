package com.dh.Proyecto.Final_BackEnd.Controller;

import com.dh.Proyecto.Final_BackEnd.entity.User;
import com.dh.Proyecto.Final_BackEnd.entity.dto.FavoriteRequestDto;
import com.dh.Proyecto.Final_BackEnd.entity.dto.FavoriteResponseDto;
import com.dh.Proyecto.Final_BackEnd.service.IFavoriteService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("api/favorites")
@RequiredArgsConstructor
public class FavoriteController {

    private final IFavoriteService iFavoriteService;

    //Agregar favorito
    @PostMapping("/add")
    public ResponseEntity<FavoriteResponseDto> addFavorite(@Valid @RequestBody FavoriteRequestDto favoriteRequestDto, @AuthenticationPrincipal User user){
        FavoriteResponseDto savedFavorite = iFavoriteService.addToFavorite(favoriteRequestDto, user.getId());
        return ResponseEntity.status(HttpStatus.CREATED).body(savedFavorite);
    }

    //Listar Favoritos
    @GetMapping
    public ResponseEntity<List<FavoriteResponseDto>> getAllFavorites(@AuthenticationPrincipal User user){
        List<FavoriteResponseDto> favorites = iFavoriteService.listFavorites(user.getId());
        return ResponseEntity.ok(favorites);

    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteFavorite(@PathVariable Long id, @AuthenticationPrincipal User user){
        iFavoriteService.removeFavorite(id, user.getId());
        return ResponseEntity.ok("El favorito con id: " + id + " fue eliminado exitosamente");

    }

}
