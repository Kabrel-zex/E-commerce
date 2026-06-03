package com.shopconnect.backend.vendor.service;

import com.shopconnect.backend.vendor.domain.Vendor;
import lombok.extern.slf4j.Slf4j;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.List;

@Slf4j
@Service
public class ExcelGenerator {

    public byte[] generateVendorReport(List<Vendor> vendors) throws IOException {
        try (Workbook workbook = new XSSFWorkbook()) {
            Sheet sheet = workbook.createSheet("Vendors");

            Row header = sheet.createRow(0);
            header.createCell(0).setCellValue("ID");
            header.createCell(1).setCellValue("Name");
            header.createCell(2).setCellValue("Email");
            header.createCell(3).setCellValue("Phone");
            header.createCell(4).setCellValue("Rating");
            header.createCell(5).setCellValue("Approved");
            header.createCell(6).setCellValue("Active");

            int rowNum = 1;
            for (Vendor vendor : vendors) {
                Row row = sheet.createRow(rowNum++);
                row.createCell(0).setCellValue(vendor.getId().toString());
                row.createCell(1).setCellValue(vendor.getName());
                row.createCell(2).setCellValue(vendor.getEmail());
                row.createCell(3).setCellValue(vendor.getPhone());
                row.createCell(4).setCellValue(vendor.getRating() != null ? vendor.getRating().doubleValue() : 0.0);
                row.createCell(5).setCellValue(vendor.isApproved());
                row.createCell(6).setCellValue(vendor.isActive());
            }

            ByteArrayOutputStream baos = new ByteArrayOutputStream();
            workbook.write(baos);
            return baos.toByteArray();
        }
    }
}
