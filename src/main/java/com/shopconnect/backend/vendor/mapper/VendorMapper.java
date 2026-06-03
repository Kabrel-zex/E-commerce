package com.shopconnect.backend.vendor.mapper;

import com.shopconnect.backend.vendor.domain.Vendor;
import com.shopconnect.backend.vendor.dto.VendorResponse;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring", uses = {ShopMapper.class})
public interface VendorMapper {
    @Mapping(source = "shops", target = "shops")
    VendorResponse toResponse(Vendor vendor);
}
