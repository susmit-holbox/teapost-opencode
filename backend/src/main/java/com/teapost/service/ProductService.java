package com.teapost.service;

import com.teapost.model.Product;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

/**
 * In-memory catalogue for the TeaPost store.
 *
 * <p>This is deliberately a skeleton: the catalogue is a hard-coded list so the
 * store runs with zero external dependencies. Swap this for a JPA repository or
 * an external service when persistence is needed.</p>
 */
@Service
public class ProductService {

    private static final List<Product> CATALOGUE = List.of(
            new Product("earl-grey", "Earl Grey Supreme", "Black", 12.50, "🫖",
                    "Bright bergamot over a full-bodied Ceylon base."),
            new Product("sencha", "Green Sencha", "Green", 10.00, "🍃",
                    "Grassy, fresh and lightly sweet — steamed Japanese leaf."),
            new Product("chamomile", "Chamomile Calm", "Herbal", 9.00, "🌼",
                    "Caffeine-free flowers with honey and apple notes."),
            new Product("masala-chai", "Masala Chai", "Black", 11.75, "☕",
                    "Assam spiced with cardamom, ginger and cinnamon."),
            new Product("oolong", "Milk Oolong", "Oolong", 14.25, "🍵",
                    "Creamy, floral and smooth with a buttery finish."),
            new Product("peppermint", "Pure Peppermint", "Herbal", 8.50, "🌿",
                    "Cooling single-origin peppermint, naturally caffeine-free."),
            new Product("jasmine", "Jasmine Pearls", "Green", 15.00, "🤍",
                    "Hand-rolled green tea scented with fresh jasmine blossoms."),
            new Product("rooibos", "Vanilla Rooibos", "Herbal", 9.75, "🍒",
                    "South African red bush with sweet Madagascan vanilla.")
    );

    /** @return the full catalogue. */
    public List<Product> findAll() {
        return CATALOGUE;
    }

    /**
     * @param id product id
     * @return the matching product, if any
     */
    public Optional<Product> findById(String id) {
        return CATALOGUE.stream().filter(p -> p.id().equals(id)).findFirst();
    }
}
