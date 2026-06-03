package com.shopconnect.backend.security;

import com.shopconnect.backend.security.jwt.JwtService;
import com.shopconnect.backend.user.domain.Role;
import com.shopconnect.backend.user.domain.User;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.test.util.ReflectionTestUtils;

import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;

class JwtServiceTest {

    private final JwtService jwtService = new JwtService();

    @BeforeEach
    void setUp() {
        ReflectionTestUtils.setField(jwtService, "secretKey", "dGVzdC1zZWNyZXQta2V5LWZvci1qd3QtdGVzdGluZy1zaG9wY29ubmVjdC0yMDI2");
        ReflectionTestUtils.setField(jwtService, "jwtExpiration", 3600000L);
        ReflectionTestUtils.setField(jwtService, "refreshExpiration", 86400000L);
    }

    @Test
    void shouldGenerateAndValidateToken() {
        User user = User.builder()
                .id(UUID.randomUUID())
                .email("test@shopconnect.com")
                .firstName("Test")
                .name("Test")
                .role(Role.B2C_BUYER)
                .isActive(true)
                .build();

        String token = jwtService.generateToken(user, user.getId());

        assertThat(token).isNotNull();
        assertThat(jwtService.extractUsername(token)).isEqualTo("test@shopconnect.com");
        assertThat(jwtService.isTokenValid(token, user)).isTrue();
    }
}
