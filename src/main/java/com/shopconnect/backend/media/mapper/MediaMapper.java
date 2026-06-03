package com.shopconnect.backend.media.mapper;

import com.shopconnect.backend.media.domain.MediaFile;
import com.shopconnect.backend.media.dto.MediaResponse;
import org.springframework.stereotype.Component;

@Component
public class MediaMapper {
    public MediaResponse toResponse(MediaFile mediaFile) {
        return MediaResponse.builder()
                .id(mediaFile.getId())
                .originalFilename(mediaFile.getOriginalFilename())
                .fileName(mediaFile.getFileName())
                .relativePath(mediaFile.getRelativePath())
                .contentType(mediaFile.getContentType())
                .size(mediaFile.getSize())
                .status(mediaFile.getStatus())
                .createdAt(mediaFile.getCreatedAt())
                .build();
    }
}
