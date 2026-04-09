package com.internship.shipment_tracker.controller;

import com.internship.shipment_tracker.model.Shipment;
import com.internship.shipment_tracker.service.ShipmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/shipments")
@CrossOrigin(origins = "http://localhost:5173")
public class ShipmentController {

    @Autowired
    private ShipmentService service;

    @PostMapping
    public Shipment add(@RequestBody Shipment shipment) {
        return service.addShipment(shipment);
    }

    @GetMapping
    public List<Shipment> getAll() {
        return service.getAll();
    }

    @PutMapping("/{id}")
    public Shipment update(@PathVariable String id, @RequestBody Shipment shipment) {
        return service.update(id, shipment);
    }

    @GetMapping("/status/{status}")
    public List<Shipment> filter(@PathVariable String status) {
        return service.getByStatus(status);
    }
}
