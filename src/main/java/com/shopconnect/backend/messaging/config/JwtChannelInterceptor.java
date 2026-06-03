package com.shopconnect.backend.messaging.config;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.messaging.Message;
import org.springframework.messaging.MessageChannel;
import org.springframework.messaging.simp.stomp.StompCommand;
import org.springframework.messaging.simp.stomp.StompHeaderAccessor;
import org.springframework.messaging.support.ChannelInterceptor;
import org.springframework.messaging.support.MessageHeaderAccessor;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.stereotype.Component;

import java.security.Principal;
import java.util.List;
import java.util.UUID;

@Slf4j
@Component
@RequiredArgsConstructor
public class JwtChannelInterceptor implements ChannelInterceptor {

    private final JwtUtil jwtUtil;

    @Override
    public Message<?> preSend(Message<?> message, MessageChannel channel) {
        StompHeaderAccessor accessor =
                MessageHeaderAccessor.getAccessor(message, StompHeaderAccessor.class);

        if (accessor == null) return message;

        if (StompCommand.CONNECT.equals(accessor.getCommand())) {
            String token = accessor.getFirstNativeHeader("Authorization");
            if (token == null) {
                log.warn("STOMP CONNECT without Authorization header — rejecting");
                throw new IllegalArgumentException("Missing Authorization header");
            }
            if (token.startsWith("Bearer ")) token = token.substring(7);

            try {
                UUID userId = jwtUtil.extractUserId(token);
                String displayName = jwtUtil.extractDisplayName(token);

                UserPrincipal principal = new UserPrincipal(userId, displayName);
                UsernamePasswordAuthenticationToken auth =
                        new UsernamePasswordAuthenticationToken(
                                principal, null,
                                List.of(new SimpleGrantedAuthority("ROLE_USER")));
                accessor.setUser(auth);
                accessor.getSessionAttributes().put("userId", userId);
                accessor.getSessionAttributes().put("displayName", displayName);
                log.debug("STOMP CONNECT authenticated for userId={}", userId);
            } catch (Exception e) {
                log.warn("Invalid JWT on STOMP CONNECT: {}", e.getMessage());
                throw new IllegalArgumentException("Invalid JWT", e);
            }
        }
        return message;
    }

    public record UserPrincipal(UUID userId, String displayName) implements Principal {
        @Override
        public String getName() {
            return userId.toString();
        }
    }
}
