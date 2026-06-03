package com.shopconnect.backend.security.service;

import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

/**
 * In-memory token blacklist with TTL-based eviction.
 * Stores revoked access tokens until their natural expiry so they cannot be reused.
 * Swap this for a Redis-backed implementation when Redis is available.
 */
@Service("inMemoryTokenBlacklistService")
public class TokenBlacklistService {

    private final Map<String, Instant> blacklist = new ConcurrentHashMap<>();

    public void blacklist(String token, long ttlMs) {
        evictExpired();
        blacklist.put(token, Instant.now().plusMillis(ttlMs));
    }

    public boolean isBlacklisted(String token) {
        Instant expiry = blacklist.get(token);
        if (expiry == null) return false;
        if (Instant.now().isAfter(expiry)) {
            blacklist.remove(token);
            return false;
        }
        return true;
    }

    private void evictExpired() {
        Instant now = Instant.now();
        blacklist.entrySet().removeIf(e -> now.isAfter(e.getValue()));
    }
}
