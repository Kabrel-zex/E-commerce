package com.shopconnect.backend.media.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MediaResponse {
    private UUID id;
    private String originalFilename;
    private String fileName;
    private String relativePath;
    private String contentType;
    private Long size;
    private String status;
    private LocalDateTime createdAt;
}
