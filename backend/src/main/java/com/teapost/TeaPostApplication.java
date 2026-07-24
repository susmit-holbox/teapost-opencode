package com.teapost;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Entry point for the TeaPost e-commerce backend.
 *
 * <p>TeaPost is a small tea shop. This service exposes a REST API for the
 * catalogue and a simple in-memory cart used by the frontend.</p>
 *
 * <p>Scaffolded by Opencode.</p>
 */
@SpringBootApplication
public class TeaPostApplication {

    public static void main(String[] args) {
        SpringApplication.run(TeaPostApplication.class, args);
    }
}
