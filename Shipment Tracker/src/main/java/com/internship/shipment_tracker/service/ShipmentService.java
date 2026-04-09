package com.internship.shipment_tracker.service;

import com.internship.shipment_tracker.model.Shipment;
import com.internship.shipment_tracker.repository.ShipmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ShipmentService {

    @Autowired
    private ShipmentRepository repo;

    public Shipment addShipment(Shipment shipment) {
        return repo.save(shipment);
    }

    public List<Shipment> getAll() {
        return repo.findAll();
    }

    public Shipment update(String id, Shipment shipment) {
        shipment.setShipmentId(id);
        return repo.save(shipment);
    }

    public List<Shipment> getByStatus(String status) {
        return repo.findByStatus(status);
    }
}
