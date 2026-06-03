package com.shopconnect.backend.media.storage;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.multipart.MultipartFile;

import java.io.ByteArrayInputStream;
import java.io.InputStream;

@Slf4j
@Service
public class VercelBlobStorageService implements StorageStrategy {

    @Value("${vercel.blob.store-id:}")
    private String storeId;

    @Value("${vercel.blob.read-only-token:}")
    private String readOnlyToken;

    @Value("${vercel.blob.read-write-token:}")
    private String readWriteToken;

    @Value("${vercel.blob.api-url:https://blob.vercel-storage.com}")
    private String apiUrl;

    private final RestTemplate restTemplate = new RestTemplate();

    @Override
    public String store(MultipartFile file, String path) throws Exception {
        String url = apiUrl + "/" + storeId + "/" + path;

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.MULTIPART_FORM_DATA);
        headers.set("Authorization", "Bearer " + readWriteToken);

        MultiValueMap<String, Object> body = new LinkedMultiValueMap<>();
        body.add("file", new ByteArrayResource(file.getBytes()) {
            @Override
            public String getFilename() {
                return file.getOriginalFilename();
            }
        });

        HttpEntity<MultiValueMap<String, Object>> requestEntity = new HttpEntity<>(body, headers);

        try {
            ResponseEntity<String> response = restTemplate.exchange(
                    url, HttpMethod.PUT, requestEntity, String.class);

            if (response.getStatusCode().is2xxSuccessful()) {
                String publicUrl = apiUrl + "/" + storeId + "/" + path + "?token=" + readOnlyToken;
                log.info("File uploaded to Vercel Blob: path={}", path);
                return publicUrl;
            } else {
                throw new RuntimeException("Failed to upload to Vercel Blob: " + response.getStatusCode());
            }
        } catch (Exception e) {
            log.error("Error uploading to Vercel Blob: {}", e.getMessage());
            throw e;
        }
    }

    @Override
    public InputStream retrieve(String path) throws Exception {
        String url = apiUrl + "/" + storeId + "/" + path + "?token=" + readOnlyToken;
        ResponseEntity<byte[]> response = restTemplate.getForEntity(url, byte[].class);
        if (response.getStatusCode().is2xxSuccessful() && response.getBody() != null) {
            return new ByteArrayInputStream(response.getBody());
        }
        throw new RuntimeException("Failed to retrieve file from Vercel Blob");
    }

    @Override
    public void delete(String path) throws Exception {
        String url = apiUrl + "/" + storeId + "/" + path;
        HttpHeaders headers = new HttpHeaders();
        headers.set("Authorization", "Bearer " + readWriteToken);
        HttpEntity<Void> requestEntity = new HttpEntity<>(headers);
        restTemplate.exchange(url, HttpMethod.DELETE, requestEntity, Void.class);
        log.info("File deleted from Vercel Blob: path={}", path);
    }

    @Override
    public String getPublicUrl(String path) {
        return apiUrl + "/" + storeId + "/" + path + "?token=" + readOnlyToken;
    }

    @Override
    public String getName() {
        return "vercel-blob";
    }
}
