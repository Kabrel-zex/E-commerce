package com.shopconnect.backend.search.repository;

import com.shopconnect.backend.search.domain.SearchHistory;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface SearchHistoryRepository extends JpaRepository<SearchHistory, UUID> {

    Optional<SearchHistory> findByQuery(String query);

    @Modifying
    @Transactional
    @Query("UPDATE SearchHistory s SET s.searchCount = s.searchCount + 1, s.lastSearchedAt = CURRENT_TIMESTAMP WHERE s.query = :query")
    int incrementSearchCount(String query);

    @Query("SELECT s.query FROM SearchHistory s ORDER BY s.searchCount DESC")
    List<String> findTopSearchesByCountDesc(Pageable pageable);
}
