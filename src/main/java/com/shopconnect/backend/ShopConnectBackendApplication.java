package com.shopconnect.backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;
import org.springframework.scheduling.annotation.EnableAsync;

@SpringBootApplication
@EnableJpaRepositories
@ComponentScan(basePackages = "com.shopconnect.backend")
@EnableAsync
public class ShopConnectBackendApplication {
    public static void main(String[] args) {
        SpringApplication.run(ShopConnectBackendApplication.class, args);
    }
}
