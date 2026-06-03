package com.shopconnect.backend.media.service;

import com.shopconnect.backend.media.domain.MediaFile;
import com.shopconnect.backend.media.dto.MediaResponse;
import com.shopconnect.backend.media.mapper.MediaMapper;
import com.shopconnect.backend.media.repository.MediaRepository;
import com.shopconnect.backend.media.storage.StorageFactory;
import com.shopconnect.backend.media.storage.StorageStrategy;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class MediaService {

    private final MediaRepository mediaRepository;
    private final MediaMapper mediaMapper;
    private final StorageFactory storageFactory;

    @Value("${shopconnect.storage.local.path:./uploads}")
    private String storagePath;

    @Value("${shopconnect.storage.type:vercel-blob}")
    private String storageType;

    private static final long MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
    private static final List<String> ALLOWED_TYPES = List.of(
            "image/jpeg", "image/png", "image/gif", "image/webp"
    );

    @Transactional
    public MediaResponse upload(MultipartFile file, UUID uploaderId) {
        validateFile(file);

        String originalFilename = file.getOriginalFilename();
        String fileExtension = getFileExtension(originalFilename);
        String fileName = UUID.randomUUID() + fileExtension;
        String relativePath = "media/" + LocalDateTime.now().getYear() + "/" + fileName;

        try {
            StorageStrategy storage = storageFactory.getStorageStrategy();
            String publicUrl = storage.store(file, relativePath);

            MediaFile mediaFile = MediaFile.builder()
                    .originalFilename(originalFilename)
                    .fileName(fileName)
                    .relativePath(relativePath)
                    .contentType(file.getContentType())
                    .size(file.getSize())
                    .uploaderId(uploaderId)
                    .storageType(storage.getName())
                    .publicUrl(publicUrl)
                    .status("READY")
                    .createdAt(LocalDateTime.now())
                    .build();

            mediaFile = mediaRepository.save(mediaFile);
            log.info("Media uploaded: id={}, fileName={}, uploader={}, storage={}",
                    mediaFile.getId(), fileName, uploaderId, storage.getName());

            return mediaMapper.toResponse(mediaFile);

        } catch (Exception e) {
            log.error("Failed to upload file: {}", relativePath, e);
            throw new RuntimeException("Failed to upload file", e);
        }
    }

    @Transactional(readOnly = true)
    public MediaResponse findById(UUID id) {
        return mediaRepository.findById(id)
                .map(mediaMapper::toResponse)
                .orElseThrow(() -> new RuntimeException("Media not found: " + id));
    }

    @Transactional
    public void delete(UUID mediaId, UUID requesterId) {
        MediaFile mediaFile = mediaRepository.findById(mediaId)
                .orElseThrow(() -> new RuntimeException("Media not found: " + mediaId));

        if (!mediaFile.getUploaderId().equals(requesterId)) {
            throw new SecurityException("Not authorized to delete media " + mediaId);
        }

        try {
            StorageStrategy storage = storageFactory.getStorageStrategy();
            storage.delete(mediaFile.getRelativePath());
        } catch (Exception e) {
            log.warn("Failed to delete file from storage: {}", mediaFile.getRelativePath(), e);
        }

        mediaRepository.delete(mediaFile);
        log.info("Media deleted: id={}", mediaId);
    }

    @Transactional(readOnly = true)
    public String getPublicUrl(UUID mediaId) {
        MediaFile mediaFile = mediaRepository.findById(mediaId)
                .orElseThrow(() -> new RuntimeException("Media not found: " + mediaId));
        
        if (mediaFile.getPublicUrl() != null && !mediaFile.getPublicUrl().isEmpty()) {
            return mediaFile.getPublicUrl();
        }
        
        StorageStrategy storage = storageFactory.getStorageStrategy();
        return storage.getPublicUrl(mediaFile.getRelativePath());
    }

    private void validateFile(MultipartFile file) {
        if (file.isEmpty()) {
            throw new IllegalArgumentException("File is empty");
        }

        String contentType = file.getContentType();
        if (contentType == null || !ALLOWED_TYPES.contains(contentType)) {
            throw new IllegalArgumentException(
                    "Unsupported file type: " + contentType + ". Allowed: " + ALLOWED_TYPES);
        }

        if (file.getSize() > MAX_FILE_SIZE) {
            throw new IllegalArgumentException(
                    "File too large: " + file.getSize() + " bytes. Max: " + MAX_FILE_SIZE);
        }
    }

    private String getFileExtension(String filename) {
        if (filename == null || filename.isEmpty()) {
            return "";
        }
        int lastDot = filename.lastIndexOf('.');
        return lastDot > 0 ? filename.substring(lastDot) : "";
    }
}
