package com.shopconnect.backend.messaging.config;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.UUID;

@Slf4j
@Component
public class JwtUtil {

    private final SecretKey key;

    public JwtUtil(@Value("${jwt.secret}") String secret) {
        this.key = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
    }

    public Claims parse(String token) {
        return Jwts.parser()
                .setSigningKey(key)
                .build()
                .parseClaimsJws(token)
                .getBody();
    }

    public UUID extractUserId(String token) {
        Claims claims = parse(token);
        Object userId = claims.get("userId");
        if (userId != null) return UUID.fromString(userId.toString());
        try {
            return UUID.fromString(claims.getSubject());
        } catch (Exception e) {
            throw new IllegalArgumentException("Token has no userId claim");
        }
    }

    public String extractDisplayName(String token) {
        try {
            Claims claims = parse(token);
            Object name = claims.get("name");
            if (name != null) return name.toString();
            return claims.getSubject();
        } catch (Exception e) {
            return null;
        }
    }
}
