package com.nextgen.ridebooking.service;

import com.nextgen.ridebooking.dto.BookingDTOs;
import com.nextgen.ridebooking.model.Booking;
import com.nextgen.ridebooking.model.Driver;
import com.nextgen.ridebooking.repository.BookingRepository;
import com.nextgen.ridebooking.repository.DriverRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Random;

@Service
@RequiredArgsConstructor
public class BookingService {

    private final BookingRepository bookingRepository;
    private final DriverRepository driverRepository;

    @Transactional
    public BookingDTOs.BookingResponse createBooking(BookingDTOs.BookingRequest request) {
        // Find an available driver
        List<Driver> availableDrivers = driverRepository.findByAvailabilityStatus(Driver.AvailabilityStatus.AVAILABLE);

        if (availableDrivers.isEmpty()) {
            throw new RuntimeException("No drivers available at the moment. Please try again later.");
        }

        // Assign the first available driver (in a real system, you'd use location/proximity)
        Driver assignedDriver = availableDrivers.get(0);

        // Create booking
        Booking booking = new Booking();
        booking.setRiderName(request.getRiderName());
        booking.setPickupLocation(request.getPickupLocation());
        booking.setDropoffLocation(request.getDropoffLocation());
        booking.setAssignedDriver(assignedDriver);
        booking.setStatus(Booking.BookingStatus.CONFIRMED);
        booking.setEstimatedFare(calculateFare());

        // Mark driver as BUSY
        assignedDriver.setAvailabilityStatus(Driver.AvailabilityStatus.BUSY);
        driverRepository.save(assignedDriver);

        Booking saved = bookingRepository.save(booking);
        return mapToResponse(saved);
    }

    public BookingDTOs.BookingResponse getBookingById(Long id) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found with id: " + id));
        return mapToResponse(booking);
    }

    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    @Transactional
    public BookingDTOs.BookingResponse updateBookingStatus(Long id, Booking.BookingStatus status) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found with id: " + id));

        booking.setStatus(status);

        // If booking is completed or cancelled, free the driver
        if (status == Booking.BookingStatus.COMPLETED || status == Booking.BookingStatus.CANCELLED) {
            if (booking.getAssignedDriver() != null) {
                Driver driver = booking.getAssignedDriver();
                driver.setAvailabilityStatus(Driver.AvailabilityStatus.AVAILABLE);
                driverRepository.save(driver);
            }
        }

        return mapToResponse(bookingRepository.save(booking));
    }

    // Simulate fare calculation (base fare + random distance factor)
    private double calculateFare() {
        double baseFare = 50.0;
        double distanceFactor = 10 + new Random().nextDouble() * 90; // 10 to 100 km equivalent
        return Math.round((baseFare + distanceFactor * 1.5) * 100.0) / 100.0;
    }

    private BookingDTOs.BookingResponse mapToResponse(Booking booking) {
        BookingDTOs.BookingResponse response = new BookingDTOs.BookingResponse();
        response.setBookingId(booking.getId());
        response.setRiderName(booking.getRiderName());
        response.setPickupLocation(booking.getPickupLocation());
        response.setDropoffLocation(booking.getDropoffLocation());
        response.setStatus(booking.getStatus().name());
        response.setEstimatedFare(booking.getEstimatedFare());
        response.setCreatedAt(booking.getCreatedAt()
                .format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss")));

        if (booking.getAssignedDriver() != null) {
            Driver d = booking.getAssignedDriver();
            BookingDTOs.BookingResponse.DriverInfo driverInfo = new BookingDTOs.BookingResponse.DriverInfo();
            driverInfo.setId(d.getId());
            driverInfo.setName(d.getName());
            driverInfo.setVehicleType(d.getVehicleType());
            driverInfo.setVehicleNumber(d.getVehicleNumber());
            driverInfo.setPhone(d.getPhone());
            driverInfo.setRating(d.getRating());
            response.setAssignedDriver(driverInfo);
        }

        return response;
    }
}
