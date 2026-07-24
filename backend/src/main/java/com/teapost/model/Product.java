package com.teapost.model;

/**
 * A single tea product in the TeaPost catalogue.
 *
 * @param id       stable identifier
 * @param name     display name
 * @param category loose grouping, e.g. "Black", "Green", "Herbal"
 * @param price    price in USD
 * @param emoji    small glyph used by the frontend as a lightweight image
 * @param notes    short tasting notes / description
 */
public record Product(
        String id,
        String name,
        String category,
        double price,
        String emoji,
        String notes
) {
}
