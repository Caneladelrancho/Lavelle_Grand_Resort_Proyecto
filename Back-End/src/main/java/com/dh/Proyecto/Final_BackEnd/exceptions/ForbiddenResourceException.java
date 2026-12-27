package com.dh.Proyecto.Final_BackEnd.exceptions;

public class ForbiddenResourceException extends RuntimeException {
    public ForbiddenResourceException(String message) {
        super(message);
    }
}
