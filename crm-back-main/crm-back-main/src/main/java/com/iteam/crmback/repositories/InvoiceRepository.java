package com.iteam.crmback.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.iteam.crmback.models.Invoice;

@Repository
public interface InvoiceRepository extends JpaRepository<Invoice, Long> {
}