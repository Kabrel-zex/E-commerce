package com.shopconnect.backend.media.storage;

import org.springframework.web.multipart.MultipartFile;

import java.io.InputStream;

public interface StorageStrategy {
    String store(MultipartFile file, String path) throws Exception;
    InputStream retrieve(String path) throws Exception;
    void delete(String path) throws Exception;
    String getPublicUrl(String path);
    String getName();
}
