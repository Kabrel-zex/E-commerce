CREATE TABLE IF NOT EXISTS reservation_lines (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    reservation_id UUID NOT NULL,
    product_id UUID NOT NULL,
    variant_id UUID,
    quantity INTEGER NOT NULL,
    stock_item_id UUID NOT NULL,
    CONSTRAINT fk_reservation FOREIGN KEY (reservation_id) REFERENCES stock_reservations(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_res_lines_reservation_id ON reservation_lines (reservation_id);
