package com.nextgen.ridebooking.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

public class BookingDTOs {

    @Data
    public static class BookingRequest {
        @NotBlank(message = "Rider name is required")
        private String riderName;

        @NotBlank(message = "Pickup location is required")
        private String pickupLocation;

        @NotBlank(message = "Drop-off location is required")
        private String dropoffLocation;
    }

    @Data
    public static class BookingResponse {
        private Long bookingId;
        private String riderName;
        private String pickupLocation;
        private String dropoffLocation;
        private String status;
        private String createdAt;
        private Double estimatedFare;
        private DriverInfo assignedDriver;

        @Data
        public static class DriverInfo {
            private Long id;
            private String name;
            private String vehicleType;
            private String vehicleNumber;
            private String phone;
            private String rating;
        }
    }
}
