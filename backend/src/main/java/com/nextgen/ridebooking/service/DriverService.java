package com.nextgen.ridebooking.service;

import com.nextgen.ridebooking.model.Driver;
import com.nextgen.ridebooking.repository.DriverRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class DriverService {

    private final DriverRepository driverRepository;

    public List<Driver> getAllDrivers() {
        return driverRepository.findAll();
    }

    public List<Driver> getAvailableDrivers() {
        return driverRepository.findByAvailabilityStatus(Driver.AvailabilityStatus.AVAILABLE);
    }

    public Driver getDriverById(Long id) {
        return driverRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Driver not found with id: " + id));
    }

    public Driver addDriver(Driver driver) {
        if (driverRepository.existsByVehicleNumber(driver.getVehicleNumber())) {
            throw new RuntimeException("Vehicle number already registered: " + driver.getVehicleNumber());
        }
        return driverRepository.save(driver);
    }

    public Driver updateAvailability(Long id, Driver.AvailabilityStatus status) {
        Driver driver = getDriverById(id);
        driver.setAvailabilityStatus(status);
        return driverRepository.save(driver);
    }

    public void deleteDriver(Long id) {
        driverRepository.deleteById(id);
    }
}
