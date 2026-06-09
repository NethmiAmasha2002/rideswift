package com.nextgen.ridebooking.repository;

import com.nextgen.ridebooking.model.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {

    List<Booking> findByRiderNameContainingIgnoreCase(String riderName);

    List<Booking> findByStatus(Booking.BookingStatus status);

    List<Booking> findByAssignedDriverId(Long driverId);
}
