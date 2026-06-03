package com.shopconnect.backend.media.service;

import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.awt.Graphics2D;
import java.awt.image.BufferedImage;
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.Map;
import javax.imageio.ImageIO;

@Slf4j
@Service
public class ImageProcessor {

    public Map<String, byte[]> generateVariants(byte[] original, String format) throws IOException {
        BufferedImage image = ImageIO.read(new ByteArrayInputStream(original));
        if (image == null) {
            throw new IllegalArgumentException("Invalid image data");
        }

        return Map.of(
                "thumbnail", resize(image, 150, 150, format),
                "small", resize(image, 300, 300, format),
                "medium", resize(image, 600, 600, format),
                "large", resize(image, 1200, 1200, format)
        );
    }

    private byte[] resize(BufferedImage original, int width, int height, String format) throws IOException {
        BufferedImage resized = new BufferedImage(width, height, BufferedImage.TYPE_INT_RGB);
        Graphics2D g = resized.createGraphics();
        g.drawImage(original, 0, 0, width, height, null);
        g.dispose();

        ByteArrayOutputStream baos = new ByteArrayOutputStream();
        ImageIO.write(resized, format, baos);
        return baos.toByteArray();
    }

    public byte[] compress(byte[] original, String format, float quality) throws IOException {
        BufferedImage image = ImageIO.read(new ByteArrayInputStream(original));
        ByteArrayOutputStream baos = new ByteArrayOutputStream();
        javax.imageio.ImageWriter writer = ImageIO.getImageWritersByFormatName(format).next();
        javax.imageio.ImageWriteParam param = writer.getDefaultWriteParam();
        if (param.canWriteCompressed()) {
            param.setCompressionMode(javax.imageio.ImageWriteParam.MODE_EXPLICIT);
            param.setCompressionQuality(quality);
        }
        writer.setOutput(javax.imageio.ImageIO.createImageOutputStream(baos));
        writer.write(null, new javax.imageio.IIOImage(image, null, null), param);
        return baos.toByteArray();
    }
}
