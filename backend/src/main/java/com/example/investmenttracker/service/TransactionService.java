package com.example.investmenttracker.service;

import com.example.investmenttracker.model.Transaction;
import com.example.investmenttracker.repository.TransactionRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class TransactionService {
    private final TransactionRepository repo;

    public TransactionService(TransactionRepository repo) { this.repo = repo; }

    public Transaction create(Transaction t) { return repo.save(t); }
    public List<Transaction> listByUser(UUID userId) { return repo.findByUserId(userId); }
    public List<Transaction> listByAccount(UUID accountId) { return repo.findByAccountId(accountId); }
}
