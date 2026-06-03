package com.shopconnect.backend.util;

import java.text.Normalizer;
import java.util.function.Function;
import java.util.function.Predicate;

public class SlugUtils {

    private static final Predicate<String> existsBySlug = slug -> false;

    public static String generate(String name) {
        return generate(name, existsBySlug);
    }

    public static String generate(String name, Predicate<String> existsCheck) {
        String base = normalize(name);
        String slug = base;
        int suffix = 1;
        while (existsCheck.test(slug)) {
            slug = base + "-" + suffix++;
        }
        return slug;
    }

    public static String normalize(String input) {
        if (input == null || input.isBlank()) {
            return "";
        }
        String normalized = Normalizer.normalize(input, Normalizer.Form.NFD)
                .replaceAll("[\\p{InCombiningDiacriticalMarks}]", "")
                .toLowerCase()
                .replaceAll("[^a-z0-9]+", "-")
                .replaceAll("^-|-$", "");
        return normalized.isEmpty() ? "untitled" : normalized;
    }
}
