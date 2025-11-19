package com.example.investmenttracker.controller;

import com.example.investmenttracker.model.Transaction;
import com.example.investmenttracker.model.User;
import com.example.investmenttracker.service.TransactionService;
import com.example.investmenttracker.service.UserService;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.util.List;

@RestController
@RequestMapping("/api/transactions")
public class TransactionController {

    private final TransactionService transactionService;
    private final UserService userService;

    public TransactionController(TransactionService transactionService, UserService userService) {
        this.transactionService = transactionService;
        this.userService = userService;
    }

    @PostMapping
    public ResponseEntity<Transaction> create(@RequestBody Transaction t,
                                              @AuthenticationPrincipal UserDetails user) {

    	User u = userService.findByEmail(user.getUsername());
        t.setUserId(u.getId());
        t.setTransactionDate(Instant.now());

        return ResponseEntity.ok(transactionService.create(t));
    }

    @GetMapping
    public ResponseEntity<List<Transaction>> list(@AuthenticationPrincipal UserDetails user) {

        User u = userService.findByEmail(user.getUsername());

        return ResponseEntity.ok(transactionService.listByUser(u.getId()));
    }
}

