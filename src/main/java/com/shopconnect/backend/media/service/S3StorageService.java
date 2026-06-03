package com.shopconnect.backend.media.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.autoconfigure.condition.ConditionalOnBean;
import org.springframework.stereotype.Service;
import software.amazon.awssdk.core.sync.RequestBody;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.S3Exception;

import java.time.Duration;

@Slf4j
@Service("mediaS3StorageService")
@RequiredArgsConstructor
@ConditionalOnBean(S3Client.class)
public class S3StorageService {

    private final S3Client s3Client;

    @Value("${aws.s3.bucket-name:shop-connect-media}")
    private String bucketName;

    @Value("${aws.cloudfront.base-url:}")
    private String cdnBaseUrl;

    public String upload(String key, byte[] data, String contentType) {
        try {
            var request = software.amazon.awssdk.services.s3.model.PutObjectRequest.builder()
                    .bucket(bucketName)
                    .key(key)
                    .contentType(contentType)
                    .cacheControl("public, max-age=31536000, immutable")
                    .build();

            s3Client.putObject(request, RequestBody.fromBytes(data));
            log.debug("Uploaded {} bytes to s3://{}/{}", data.length, bucketName, key);
            return getPublicUrl(key);
        } catch (S3Exception e) {
            log.error("S3 upload failed for key={}: {}", key, e.getMessage());
            throw new RuntimeException("S3 upload failed", e);
        }
    }

    public void delete(String key) {
        try {
            s3Client.deleteObject(d -> d.bucket(bucketName).key(key));
            log.info("Deleted s3://{}/{}", bucketName, key);
        } catch (S3Exception e) {
            log.error("S3 delete failed for key={}: {}", key, e.getMessage());
            throw new RuntimeException("S3 delete failed", e);
        }
    }

    public String getPublicUrl(String key) {
        if (cdnBaseUrl != null && !cdnBaseUrl.isBlank()) {
            return cdnBaseUrl.replaceAll("/$", "") + "/" + key;
        }
        return String.format("https://%s.s3.amazonaws.com/%s", bucketName, key);
    }
}
