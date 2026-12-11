package com.careertrack.careertrack.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController 
public class helloCounter {
    @GetMapping ("/api/hello")
    public String hello(){
        return "Hello world";
    }

    
}
