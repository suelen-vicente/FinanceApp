package com.example.investmenttracker.service;

import com.example.investmenttracker.model.Account;
import com.example.investmenttracker.repository.AccountRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class AccountService {
    private final AccountRepository repo;

    public AccountService(AccountRepository repo) { this.repo = repo; }
    public Account create(Account a) { return repo.save(a); }
    public List<Account> listByUser(UUID userId) { return repo.findByUserId(userId); }
}
