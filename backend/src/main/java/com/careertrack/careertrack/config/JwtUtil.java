
package com.careertrack.careertrack.config;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;

import javax.crypto.SecretKey;
import java.util.Date;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import org.springframework.beans.factory.annotation.Value;

import org.springframework.stereotype.Component;

@Component
public class JwtUtil {

    private final String SECRET_KEY;
          //  "careertrackSecretKeyForJwtAuthentication2026";
          public JwtUtil(@Value("${jwt.secret}") String secretKey) {
    this.SECRET_KEY = secretKey;
}

    private SecretKey getSigningKey() {
        return Keys.hmacShaKeyFor(SECRET_KEY.getBytes());
    }

    public String generateToken(String email) {

        return Jwts.builder()
                .subject(email)
                .issuedAt(new Date())
                .expiration(new Date(System.currentTimeMillis() + 86400000))
                .signWith(getSigningKey())
                .compact();
    }
    public String extractEmail(String token) {

    return Jwts.parser()
            .verifyWith(getSigningKey())
            .build()
            .parseSignedClaims(token)
            .getPayload()
            .getSubject();
}

public boolean validateToken(String token) {

    try {
        extractEmail(token);
        return true;

    } catch (JwtException | IllegalArgumentException e) {
        return false;
    }
}

}
