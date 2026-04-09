package com.internship.shipment_tracker.repository;

import com.internship.shipment_tracker.model.Shipment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ShipmentRepository extends JpaRepository<Shipment, String> {

    List<Shipment> findByStatus(String status);
}
