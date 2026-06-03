package com.shopconnect.backend.payment.repository;

import com.shopconnect.backend.payment.domain.Transaction;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface TransactionRepository extends JpaRepository<Transaction, UUID> {

    Optional<Transaction> findByMobileMoneyReference(String reference);

    Optional<Transaction> findByStripePaymentIntentId(String paymentIntentId);

    List<Transaction> findByOrderId(UUID orderId);

    @Query("SELECT t FROM Transaction t WHERE t.method = 'MOBILE_MONEY' AND t.status = 'PENDING' AND t.createdAt < :cutoff")
    List<Transaction> findPendingMobileMoneyOlderThan(@Param("cutoff") LocalDateTime cutoff);
}
