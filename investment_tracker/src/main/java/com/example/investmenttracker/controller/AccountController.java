package com.example.investmenttracker.controller;

import com.example.investmenttracker.model.Account;
import com.example.investmenttracker.model.User;
import com.example.investmenttracker.service.AccountService;
import com.example.investmenttracker.service.UserService;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/accounts")
public class AccountController {

    private final AccountService accountService;
    private final UserService userService;

    public AccountController(AccountService accountService, UserService userService) { 
    	this.accountService = accountService; 
    	this.userService = userService;
	}

    @PostMapping
    public ResponseEntity<Account> create(@RequestBody Account account, @AuthenticationPrincipal UserDetails user) {
    	User u = userService.findByEmail(user.getUsername());
    	account.setUserId(u.getId());
        
        return ResponseEntity.ok(accountService.create(account));
    }

    @GetMapping
    public ResponseEntity<List<Account>> list(@AuthenticationPrincipal UserDetails user) {
    	
    	User u = userService.findByEmail(user.getUsername());
        return ResponseEntity.ok(accountService.listByUser(u.getId()));
    }
}
