package com.mykidv2.landingpage.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class LandingPageController {

    @GetMapping("/")
    public String home() {
        return "index";
    }

    @GetMapping("/nha-phat-trien")
    public String developer() {
        return "developer-page";
    }

    @GetMapping("/chinh-sach-bao-mat")
    public String privacy() {
        return "privacy-page";
    }
}
