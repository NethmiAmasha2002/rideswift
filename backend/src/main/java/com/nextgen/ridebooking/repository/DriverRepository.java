package com.nextgen.ridebooking.repository;

import com.nextgen.ridebooking.model.Driver;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DriverRepository extends JpaRepository<Driver, Long> {

    List<Driver> findByAvailabilityStatus(Driver.AvailabilityStatus status);

    boolean existsByVehicleNumber(String vehicleNumber);
}
