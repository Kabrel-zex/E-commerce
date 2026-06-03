package com.shopconnect.backend.user.mapper;

import com.shopconnect.backend.user.domain.User;
import com.shopconnect.backend.user.dto.UserResponse;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.Named;

@Mapper(componentModel = "spring")
public interface UserMapper {

    @Mapping(source = "verified", target = "emailVerified")
    @Mapping(source = "twoFactorEnabled", target = "twoFactorEnabled")
    @Mapping(source = "role", target = "role", qualifiedByName = "mapRole")
    @Mapping(source = "createdAt", target = "createdAt")
    UserResponse toResponse(User user);

    @Named("mapRole")
    default String mapRole(com.shopconnect.backend.user.domain.Role role) {
        if (role == null) return "GUEST";
        return switch (role) {
            case B2B_BUYER -> "B2B_BUYER";
            case B2C_BUYER -> "BUYER";
            case VENDOR -> "VENDOR";
            case ADMIN -> "ADMIN";
            case STAFF -> "ADMIN";
        };
    }
}
