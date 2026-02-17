package com.example.vault_integration.controllers;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@CrossOrigin(origins = "*")
public class VaultPruebaController {

    // Vault  traeeme el valor de esta llave yaaaaaaaaaaaaaaaaaaaaaa!
    @Value("${base.de.datos.password:No encontró el secreto}")
    private String miSecreto;

    // para mosttrar
    @GetMapping("/prueba-vault")
    public String mostrarSecreto() {
        return "Prueba superada. El secreto leído desde Vault es: " + miSecreto;
    }
}