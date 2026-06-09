package com.nextgen.ridebooking;

import com.nextgen.ridebooking.model.Driver;
import com.nextgen.ridebooking.repository.DriverRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final DriverRepository driverRepository;

    @Override
    public void run(String... args) {
        if (driverRepository.count() == 0) {
            List<Driver> drivers = List.of(
                    createDriver("Arun Kumar", "Sedan", "TN-01-AB-1234", "+94 77 123 4567", "4.8"),
                    createDriver("Priya Sharma", "SUV", "TN-02-CD-5678", "+94 77 234 5678", "4.9"),
                    createDriver("Rahul Singh", "Hatchback", "TN-03-EF-9012", "+94 77 345 6789", "4.6"),
                    createDriver("Meena Devi", "Sedan", "TN-04-GH-3456", "+94 77 456 7890", "4.7"),
                    createDriver("Vijay Raj", "SUV", "TN-05-IJ-7890", "+94 77 567 8901", "4.5")
            );
            driverRepository.saveAll(drivers);
            System.out.println("✅ Seeded " + drivers.size() + " drivers.");
        }
    }

    private Driver createDriver(String name, String vehicleType, String vehicleNumber,
                                String phone, String rating) {
        Driver d = new Driver();
        d.setName(name);
        d.setVehicleType(vehicleType);
        d.setVehicleNumber(vehicleNumber);
        d.setPhone(phone);
        d.setRating(rating);
        d.setAvailabilityStatus(Driver.AvailabilityStatus.AVAILABLE);
        return d;
    }
}
