package com.example.vault_integration;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient; // 👈 Importante

@SpringBootApplication
@EnableDiscoveryClient // 👈 ¡Esta es la magia para que Eureka lo vea!
public class VaultIntegrationApplication {

	public static void main(String[] args) {
		SpringApplication.run(VaultIntegrationApplication.class, args);
	}

}