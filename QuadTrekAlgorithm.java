import java.util.ArrayList;
import java.util.Random;

// QuadTrek Core Algorithms in Java
// Demonstrates difficulty classification, seat availability, fare calculation,
// booking validation, and cancellation with automatic seat restoration.
public class QuadTrekAlgorithm {

  static final int VAN_CAPACITY = 14;

  // Simple Booking record class
  static class Booking {
    String reference;
    String customerName;
    String email;
    String phone;
    String mountain;
    String date;
    String departureTime;
    String vanModel;
    String plateNumber;
    String pickupLocation;
    int seats;
    int pricePerSeat;
    int totalAmount;
    String status;
    String cancelReason;

    Booking(String reference, String customerName, String email, String phone,
            String mountain, String date, String departureTime, String vanModel,
            String plateNumber, String pickupLocation, int seats, int pricePerSeat) {
      this.reference = reference;
      this.customerName = customerName;
      this.email = email;
      this.phone = phone;
      this.mountain = mountain;
      this.date = date;
      this.departureTime = departureTime;
      this.vanModel = vanModel;
      this.plateNumber = plateNumber;
      this.pickupLocation = pickupLocation;
      this.seats = seats;
      this.pricePerSeat = pricePerSeat;
      this.totalAmount = calculateTotalFare(seats, pricePerSeat);
      this.status = "Confirmed";
      this.cancelReason = "";
    }
  }

  // Stores bookings in memory (mirrors the browser localStorage array)
  static ArrayList<Booking> bookings = new ArrayList<>();

  // 1. Trail Difficulty Classification Algorithm (1-9 Scale)
  public static String getDifficultyLabel(int rating) {
    if (rating >= 1 && rating <= 3) {
      return "Easy";
    } else if (rating >= 4 && rating <= 6) {
      return "Moderate";
    } else if (rating >= 7 && rating <= 8) {
      return "Difficult";
    } else {
      return "Extreme";
    }
  }

  // 2. Total Fare Calculation Algorithm
  public static int calculateTotalFare(int seats, int pricePerSeat) {
    return seats * pricePerSeat;
  }

  // 3. Seat Availability Algorithm (excludes Cancelled bookings)
  public static int getAvailableSeats(String mountain, String date, String time) {
    int bookedSeats = 0;
    for (Booking b : bookings) {
      if (!b.status.equals("Cancelled")
          && b.mountain.equals(mountain)
          && b.date.equals(date)
          && b.departureTime.equals(time)) {
        bookedSeats += b.seats;
      }
    }
    int remaining = VAN_CAPACITY - bookedSeats;
    return Math.max(0, remaining);
  }

  // 4. Booking Validation and Confirmation Algorithm
  public static String createBooking(String name, String email, String phone,
                                     String mountain, String date, String time,
                                     String vanModel, String plate, String pickup,
                                     int seats, int pricePerSeat) {
    int available = getAvailableSeats(mountain, date, time);

    if (available == 0) {
      System.out.println("Booking Failed: Van is already FULL.");
      return null;
    }
    if (seats < 1 || seats > available) {
      System.out.println("Booking Failed: Only " + available + " seat(s) left.");
      return null;
    }
    if (name.length() < 2 || !email.contains("@") || !email.contains(".") || phone.length() < 10) {
      System.out.println("Booking Failed: Invalid customer contact details.");
      return null;
    }

    int randomNum = 1000 + new Random().nextInt(9000);
    String ref = "QT-2026-" + randomNum;

    Booking newBooking = new Booking(
        ref, name, email, phone, mountain, date, time,
        vanModel, plate, pickup, seats, pricePerSeat
    );
    bookings.add(newBooking);

    printReceipt(newBooking);
    return ref;
  }

  // 5. Cancellation and Automatic Seat Restoration Algorithm
  public static void cancelBooking(String reference, String reason) {
    if (reason == null || reason.trim().length() < 3) {
      System.out.println("Cancellation Failed: Please provide a valid reason.");
      return;
    }

    for (Booking b : bookings) {
      if (b.reference.equals(reference)) {
        b.status = "Cancelled";
        b.cancelReason = reason;
        System.out.println("\nBooking " + reference + " marked as CANCELLED.");
        System.out.println("Reason: " + reason);
        System.out.println("Returned " + b.seats + " seat(s) to " + b.mountain + " (" + b.departureTime + ").");
        return;
      }
    }
    System.out.println("Booking reference not found: " + reference);
  }

  // Print formatted booking receipt
  public static void printReceipt(Booking b) {
    System.out.println("\n==========================================");
    System.out.println("         QUADTREK BOOKING RECEIPT         ");
    System.out.println("==========================================");
    System.out.println("Reference No.  : " + b.reference);
    System.out.println("Customer Name  : " + b.customerName);
    System.out.println("Email Address  : " + b.email);
    System.out.println("Phone Number   : " + b.phone);
    System.out.println("Mountain       : " + b.mountain);
    System.out.println("Hiking Date    : " + b.date);
    System.out.println("Departure Time : " + b.departureTime);
    System.out.println("Van Unit       : " + b.vanModel + " (" + b.plateNumber + ")");
    System.out.println("Pick-up Point  : " + b.pickupLocation);
    System.out.println("Seats Reserved : " + b.seats);
    System.out.println("Price per Seat : PHP " + b.pricePerSeat);
    System.out.println("Total Amount   : PHP " + b.totalAmount);
    System.out.println("Status         : " + b.status);
    System.out.println("==========================================");
  }

  // Main method to test all QuadTrek algorithms
  public static void main(String[] args) {
    System.out.println("--- QuadTrek Java Algorithm Demonstration ---");

    // Test Difficulty Scale (1-9)
    System.out.println("Mt. Pinatubo (2/9): " + getDifficultyLabel(2));
    System.out.println("Mt. Pulag    (5/9): " + getDifficultyLabel(5));
    System.out.println("Mt. Apo      (7/9): " + getDifficultyLabel(7));
    System.out.println("Mt. Guiting  (9/9): " + getDifficultyLabel(9));

    // Check initial seats
    String mountain = "Mt. Pulag";
    String date = "2026-12-15";
    String time = "04:00 AM";
    System.out.println("\nAvailable seats before booking: " + getAvailableSeats(mountain, date, time));

    // Create a booking
    String ref = createBooking(
        "Juan Dela Cruz", "juan@gmail.com", "09171234567",
        mountain, date, time, "Toyota Hiace Commuter Deluxe", "NGA 4821",
        "MOA (SM Mall of Asia)", 3, 1350
    );

    System.out.println("Available seats after booking: " + getAvailableSeats(mountain, date, time));

    // Cancel the booking with a reason and verify seat restoration
    cancelBooking(ref, "Change of schedule");
    System.out.println("Available seats after cancellation: " + getAvailableSeats(mountain, date, time));
  }
}
