package com.teapost.model;

/**
 * A line item in a TeaPost cart: a product id and a quantity.
 *
 * @param productId id of the referenced {@link Product}
 * @param quantity  number of units, always >= 1
 */
public record CartItem(String productId, int quantity) {
}
