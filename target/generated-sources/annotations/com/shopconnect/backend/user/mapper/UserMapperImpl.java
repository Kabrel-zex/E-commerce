package com.shopconnect.backend.user.mapper;

import com.shopconnect.backend.user.domain.User;
import com.shopconnect.backend.user.dto.UserResponse;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-06-03T13:09:15+0100",
    comments = "version: 1.5.5.Final, compiler: Eclipse JDT (IDE) 3.46.0.v20260407-0427, environment: Java 21.0.10 (Eclipse Adoptium)"
)
@Component
public class UserMapperImpl implements UserMapper {

    @Override
    public UserResponse toResponse(User user) {
        if ( user == null ) {
            return null;
        }

        UserResponse.UserResponseBuilder userResponse = UserResponse.builder();

        userResponse.emailVerified( user.isVerified() );
        userResponse.twoFactorEnabled( user.isTwoFactorEnabled() );
        userResponse.role( mapRole( user.getRole() ) );
        userResponse.createdAt( user.getCreatedAt() );
        userResponse.avatar( user.getAvatar() );
        userResponse.email( user.getEmail() );
        userResponse.firstName( user.getFirstName() );
        userResponse.id( user.getId() );
        userResponse.lastName( user.getLastName() );
        userResponse.name( user.getName() );
        userResponse.phone( user.getPhone() );

        return userResponse.build();
    }
}
