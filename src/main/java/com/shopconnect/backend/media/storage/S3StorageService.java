package com.shopconnect.backend.media.storage;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import software.amazon.awssdk.auth.credentials.AwsBasicCredentials;
import software.amazon.awssdk.auth.credentials.StaticCredentialsProvider;
import software.amazon.awssdk.regions.Region;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.S3ClientBuilder;
import software.amazon.awssdk.services.s3.model.*;

import java.io.ByteArrayInputStream;
import java.io.InputStream;
import java.net.URI;
import java.nio.file.Path;
import java.time.Duration;

@Slf4j
@Service("storageS3Strategy")
public class S3StorageService implements StorageStrategy {

    @Value("${aws.bucket-name:}")
    private String bucketName;

    @Value("${aws.access-key:}")
    private String accessKey;

    @Value("${aws.secret-key:}")
    private String secretKey;

    @Value("${aws.region:us-east-1}")
    private String region;

    @Value("${aws.endpoint:}")
    private String endpoint;

    @Value("${aws.cloudfront-domain:}")
    private String cloudfrontDomain;

    private S3Client s3Client;

    @Override
    public String store(MultipartFile file, String path) throws Exception {
        S3Client client = getS3Client();
        
        PutObjectRequest putRequest = PutObjectRequest.builder()
                .bucket(bucketName)
                .key(path)
                .contentType(file.getContentType())
                .contentLength(file.getSize())
                .build();

        client.putObject(putRequest, (Path) new ByteArrayInputStream(file.getBytes()));
        log.info("File uploaded to S3: bucket={}, path={}", bucketName, path);
        return getPublicUrl(path);
    }

    @Override
    public InputStream retrieve(String path) throws Exception {
        S3Client client = getS3Client();
        
        GetObjectRequest getRequest = GetObjectRequest.builder()
                .bucket(bucketName)
                .key(path)
                .build();

        return client.getObject(getRequest);
    }

    @Override
    public void delete(String path) throws Exception {
        S3Client client = getS3Client();
        
        DeleteObjectRequest deleteRequest = DeleteObjectRequest.builder()
                .bucket(bucketName)
                .key(path)
                .build();

        client.deleteObject(deleteRequest);
        log.info("File deleted from S3: bucket={}, path={}", bucketName, path);
    }

    @Override
    public String getPublicUrl(String path) {
        if (cloudfrontDomain != null && !cloudfrontDomain.isEmpty()) {
            return "https://" + cloudfrontDomain + "/" + path;
        }
        return "https://" + bucketName + ".s3." + region + ".amazonaws.com/" + path;
    }

    @Override
    public String getName() {
        return "s3";
    }

    private S3Client getS3Client() {
        if (s3Client == null) {
            S3ClientBuilder builder = S3Client.builder()
                    .credentialsProvider(StaticCredentialsProvider.create(
                            AwsBasicCredentials.create(accessKey, secretKey)))
                    .region(Region.of(region))
                    .overrideConfiguration(
                            b -> b.apiCallTimeout(Duration.ofMinutes(5))
                                   .apiCallAttemptTimeout(Duration.ofMinutes(4)));

            if (endpoint != null && !endpoint.isEmpty()) {
                builder.endpointOverride(URI.create(endpoint));
            }

            s3Client = builder.build();
        }
        return s3Client;
    }
}
