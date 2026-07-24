package com.teapost.controller;

import com.teapost.model.CartItem;
import com.teapost.model.Product;
import com.teapost.service.ProductService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * A minimal cart endpoint. The real cart lives in the browser (localStorage);
 * this endpoint lets the frontend validate a cart and get an authoritative
 * total computed from server-side prices.
 *
 * <pre>
 *   POST /api/cart/quote   body: [{"productId":"sencha","quantity":2}, ...]
 *                          -> { "items": [...], "total": 20.0 }
 * </pre>
 */
@RestController
@RequestMapping("/api/cart")
public class CartController {

    private final ProductService products;

    public CartController(ProductService products) {
        this.products = products;
    }

    @PostMapping("/quote")
    public ResponseEntity<Map<String, Object>> quote(@RequestBody List<CartItem> items) {
        double total = 0.0;
        for (CartItem item : items) {
            Product p = products.findById(item.productId()).orElse(null);
            if (p == null) {
                return ResponseEntity.badRequest()
                        .body(Map.of("error", "Unknown product: " + item.productId()));
            }
            total += p.price() * Math.max(1, item.quantity());
        }
        return ResponseEntity.ok(Map.of(
                "items", items,
                "total", Math.round(total * 100.0) / 100.0
        ));
    }
}
