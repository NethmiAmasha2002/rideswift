package com.nextgen.ridebooking.controller;

import com.nextgen.ridebooking.dto.BookingDTOs;
import com.nextgen.ridebooking.model.Booking;
import com.nextgen.ridebooking.service.BookingService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/bookings")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class BookingController {

    private final BookingService bookingService;

    // POST create a new booking (auto-assigns a driver)
    @PostMapping
    public ResponseEntity<BookingDTOs.BookingResponse> createBooking(
            @Valid @RequestBody BookingDTOs.BookingRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(bookingService.createBooking(request));
    }

    // GET booking by ID
    @GetMapping("/{id}")
    public ResponseEntity<BookingDTOs.BookingResponse> getBookingById(@PathVariable Long id) {
        return ResponseEntity.ok(bookingService.getBookingById(id));
    }

    // GET all bookings
    @GetMapping
    public ResponseEntity<List<Booking>> getAllBookings() {
        return ResponseEntity.ok(bookingService.getAllBookings());
    }

    // PATCH update booking status
    @PatchMapping("/{id}/status")
    public ResponseEntity<BookingDTOs.BookingResponse> updateStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> body) {
        Booking.BookingStatus status = Booking.BookingStatus.valueOf(body.get("status"));
        return ResponseEntity.ok(bookingService.updateBookingStatus(id, status));
    }
}
