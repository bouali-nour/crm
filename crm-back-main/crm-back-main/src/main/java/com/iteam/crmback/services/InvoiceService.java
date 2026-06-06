package com.iteam.crmback.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.iteam.crmback.models.Invoice;
import com.iteam.crmback.repositories.InvoiceRepository;

@Service
public class InvoiceService {
    @Autowired
    private InvoiceRepository invoiceRepository;

    public List<Invoice> getAll() { return invoiceRepository.findAll(); }
    public Invoice save(Invoice i) { return invoiceRepository.save(i); }
}