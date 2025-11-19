package com.example.investmenttracker.repository;

import com.example.investmenttracker.model.Transaction;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.UUID;

public interface TransactionRepository extends JpaRepository<Transaction, String> {
    List<Transaction> findByUserId(UUID userId);
    List<Transaction> findByAccountId(UUID accountId);
}
