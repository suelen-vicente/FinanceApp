package com.example.investmenttracker.repository;

import com.example.investmenttracker.model.Account;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.UUID;

public interface AccountRepository extends JpaRepository<Account, String> {
    List<Account> findByUserId(UUID userId);
}
