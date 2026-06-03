CREATE TABLE variant_attributes (
    variant_id UUID NOT NULL REFERENCES product_variants(id) ON DELETE CASCADE,
    attributes VARCHAR(255) NOT NULL
);
