# Database Normalization Analysis for LocaLink Concert Booking System

## Overview
This document analyzes the database schema following normalization principles (UNF → 1NF → 2NF → 3NF) for the LocaLink concert booking platform.

---

## 1. Unnormalized Form (UNF)

### Initial Raw Data Structure (Before Normalization)
\`\`\`
Booking {
  BookingID, UserName, UserEmail, UserPhone, 
  EventTitle, EventDate, EventGenre, VenueName, VenueCity, VenueCapacity,
  ArtistName1, ArtistGenre1, ArtistName2, ArtistGenre2,
  TicketType1, TicketPrice1, TicketQty1, Seat1, Seat2, Seat3,
  TicketType2, TicketPrice2, TicketQty2, Seat4, Seat5,
  TotalAmount, PaymentStatus, PaymentMethod
}
\`\`\`

**Problems in UNF:**
- Repeating groups (multiple artists, multiple tickets, multiple seats)
- Data redundancy (user info, venue info repeated in every booking)
- No clear separation of entities
- Multi-valued attributes (seats, artists)

---

## 2. First Normal Form (1NF)

### Rule: Eliminate repeating groups and ensure atomic values

**Breaking down into atomic entities:**

\`\`\`
User {
  UserID, Name, Email, Phone, Password, Role, Avatar, 
  PreferredGenres (array), NotificationSettings (object)
}

Event {
  EventID, Title, Description, Date, Time, Genre, Category,
  VenueID, OrganizerID, Status, Featured, Rating
}

Artist {
  ArtistID, Name, Bio, Image, Genres (array),
  SocialMedia (object), Rating, Verified
}

Venue {
  VenueID, Name, City, State, Country, Capacity,
  Latitude, Longitude, Facilities (array)
}

Booking {
  BookingID, UserID, EventID, TotalAmount, FinalAmount,
  PaymentStatus, PaymentMethod, TransactionID, Status, QRCode
}

BookingTicket {
  TicketID, BookingID, TicketType, Quantity, Price, Seats (array)
}

EventArtist {
  EventID, ArtistID
}

TicketType {
  TicketTypeID, EventID, Type, Price, Quantity, Available
}
\`\`\`

**Achieved in 1NF:**
- Each column contains atomic values
- No repeating groups
- Each row is unique (primary keys defined)

---

## 3. Second Normal Form (2NF)

### Rule: Meet 1NF + eliminate partial dependencies (all non-key attributes fully dependent on primary key)

**Analysis of dependencies:**

1. **Booking** - All attributes depend on BookingID ✓
2. **User** - All attributes depend on UserID ✓
3. **Event** - All attributes depend on EventID ✓
4. **Artist** - All attributes depend on ArtistID ✓
5. **Venue** - All attributes depend on VenueID ✓

**Separation needed:**

\`\`\`
// Before: PaymentMethods embedded in User
User {
  PaymentMethods: [{type, last4, isDefault}] // Partial dependency
}

// After: Separate table
UserPaymentMethod {
  PaymentMethodID, UserID, Type, Last4, IsDefault
}
\`\`\`

**2NF Compliant Schema:**

\`\`\`
User {
  UserID (PK), Name, Email, Password, Phone, Role, Avatar, IsActive
}

UserPreference {
  PreferenceID (PK), UserID (FK), Genres (array), NotifyEmail, NotifySMS, NotifyPush
}

UserPaymentMethod {
  PaymentMethodID (PK), UserID (FK), Type, Last4, IsDefault
}

Event {
  EventID (PK), Title, Description, Date, Time, Genre, 
  Category, VenueID (FK), OrganizerID (FK), Status, Featured
}

Artist {
  ArtistID (PK), Name, Bio, Image, Verified
}

ArtistGenre {
  ArtistID (FK), Genre
}

ArtistSocialMedia {
  SocialMediaID (PK), ArtistID (FK), Platform, URL
}

Venue {
  VenueID (PK), Name, City, State, Country, Capacity, 
  Latitude, Longitude, Phone, Email, Website
}

VenueFacility {
  FacilityID (PK), VenueID (FK), FacilityName
}

Booking {
  BookingID (PK), UserID (FK), EventID (FK), 
  TotalAmount, Discount, ConvenienceFee, FinalAmount,
  PaymentStatus, PaymentMethod, TransactionID, 
  Status, QRCode, CreatedAt
}

BookingTicket {
  TicketID (PK), BookingID (FK), TicketType, 
  Quantity, Price
}

BookingTicketSeat {
  SeatID (PK), TicketID (FK), SeatNumber
}

EventArtist {
  EventID (FK), ArtistID (FK)
}

EventTicketType {
  TicketTypeID (PK), EventID (FK), Type, Price, 
  Quantity, Available
}

Promotion {
  PromotionID (PK), Code, Description, DiscountType, 
  DiscountValue, ValidFrom, ValidUntil, UsageLimit, 
  UsedCount, IsActive
}

PromotionEvent {
  PromotionID (FK), EventID (FK)
}
\`\`\`

---

## 4. Third Normal Form (3NF)

### Rule: Meet 2NF + eliminate transitive dependencies (non-key attributes depend only on primary key, not on other non-key attributes)

**Identifying transitive dependencies:**

1. **Event → Venue → City** (Transitive: EventID → VenueID → City)
   - **Solution:** Already separated. Event references VenueID, Venue contains City ✓

2. **Booking → Event → Date** (Transitive: BookingID → EventID → Date)
   - **Solution:** Already separated. Booking references EventID, Event contains Date ✓

3. **Rating calculations** (Average depends on Count)
   - **Solution:** Separate into Rating table

**Final 3NF Schema:**

\`\`\`
User {
  UserID (PK), Name, Email, Password, Phone, Role, 
  Avatar, IsActive, ResetPasswordToken, ResetPasswordExpire,
  CreatedAt, UpdatedAt
}

UserPreference {
  PreferenceID (PK), UserID (FK), NotifyEmail, NotifySMS, NotifyPush
}

UserFavoriteGenre {
  UserID (FK), Genre
}

UserFavoriteArtist {
  UserID (FK), ArtistID (FK)
}

UserPaymentMethod {
  PaymentMethodID (PK), UserID (FK), Type, Last4, IsDefault
}

Event {
  EventID (PK), Title, Description, Poster, Date, EndDate, 
  Time, Genre, Category, VenueID (FK), OrganizerID (FK),
  Status, Featured, AgeRestriction, CreatedAt, UpdatedAt
}

EventTag {
  EventID (FK), Tag
}

EventImage {
  ImageID (PK), EventID (FK), ImageURL
}

EventSchedule {
  ScheduleID (PK), EventID (FK), ArtistID (FK),
  StartTime, EndTime, Stage
}

EventRating {
  RatingID (PK), EventID (FK), AverageRating, TotalCount
}

EventSalesStats {
  StatsID (PK), EventID (FK), TotalSold, TotalRevenue
}

Artist {
  ArtistID (PK), Name, Bio, Image, Verified, Popularity,
  CreatedAt, UpdatedAt
}

ArtistGenre {
  ArtistID (FK), Genre
}

ArtistSocialMedia {
  SocialMediaID (PK), ArtistID (FK), Platform, URL
}

ArtistRating {
  RatingID (PK), ArtistID (FK), AverageRating, TotalCount
}

ArtistUpcomingEvent {
  ArtistID (FK), EventID (FK)
}

ArtistPastEvent {
  ArtistID (FK), EventID (FK)
}

Venue {
  VenueID (PK), Name, Street, City, State, Country, 
  ZipCode, Latitude, Longitude, Capacity, Phone, 
  Email, Website, CreatedAt, UpdatedAt
}

VenueFacility {
  FacilityID (PK), VenueID (FK), FacilityName
}

VenueImage {
  ImageID (PK), VenueID (FK), ImageURL
}

VenueSeatingSection {
  SectionID (PK), VenueID (FK), SectionName, 
  SectionType, SectionCapacity
}

VenueRating {
  RatingID (PK), VenueID (FK), AverageRating, TotalCount
}

Booking {
  BookingID (PK), BookingReference, UserID (FK), 
  EventID (FK), TotalAmount, Discount, PromoCode,
  ConvenienceFee, FinalAmount, PaymentStatus,
  PaymentMethod, TransactionID, Status, QRCode,
  CheckInTime, CreatedAt, UpdatedAt
}

BookingTicket {
  TicketID (PK), BookingID (FK), TicketType, 
  Quantity, Price
}

BookingTicketSeat {
  SeatID (PK), TicketID (FK), SeatNumber
}

EventArtist {
  EventID (FK), ArtistID (FK)
}

EventTicketType {
  TicketTypeID (PK), EventID (FK), Type, Price, 
  Quantity, Available
}

TicketBenefit {
  BenefitID (PK), TicketTypeID (FK), BenefitDescription
}

Promotion {
  PromotionID (PK), Code (UNIQUE), Description, 
  DiscountType, DiscountValue, MinPurchaseAmount,
  MaxDiscount, ValidFrom, ValidUntil, UsageLimit,
  UsedCount, IsActive, CreatedAt, UpdatedAt
}

PromotionApplicableEvent {
  PromotionID (FK), EventID (FK)
}

PromotionUserRestriction {
  PromotionID (FK), UserID (FK)
}

Feedback {
  FeedbackID (PK), UserID (FK), EventID (FK),
  Rating, Comment, CreatedAt
}
\`\`\`

**3NF Compliance Verified:**
- No transitive dependencies
- All non-key attributes depend only on the primary key
- Data redundancy minimized
- Each entity represents a single concept

---

## MongoDB Implementation Approach

### Why MongoDB is Suitable Despite Normalization

While we've normalized the schema to 3NF, MongoDB allows strategic denormalization for performance:

1. **Embedded Documents** (for 1-to-few relationships):
   - Tickets embedded in Event (managed inventory)
   - Payment methods in User (limited count)
   - Social media in Artist (fixed structure)

2. **References** (for 1-to-many, many-to-many):
   - User → Bookings (referenced)
   - Event → Artists (referenced via array)
   - Venue → Events (referenced)

3. **Hybrid Approach**:
   - Critical reference data: Keep normalized
   - Frequently accessed together: Embed
   - Large arrays: Reference

### Final MongoDB Schema (Applied 3NF Principles)

See `server/models/` for implementation:
- User.model.js (embedded preferences & payment methods)
- Event.model.js (embedded tickets, referenced venue & artists)
- Booking.model.js (embedded ticket details, referenced user & event)
- Artist.model.js (embedded social media)
- Venue.model.js (embedded seating layout)
- Promotion.model.js (referenced events & users)

---

## Benefits Achieved

1. **Eliminated Redundancy:** User, Event, Venue data not repeated
2. **Data Integrity:** Updates in one place reflect everywhere
3. **Flexibility:** Easy to add new artists, venues, ticket types
4. **Scalability:** Optimized queries with proper indexing
5. **Maintainability:** Clear entity relationships

---

## Indexes for Performance

\`\`\`javascript
// User
UserSchema.index({ email: 1 }) // Unique, for login
UserSchema.index({ role: 1 }) // Filter by role

// Event
EventSchema.index({ date: 1, featured: 1 }) // Homepage queries
EventSchema.index({ genre: 1 }) // Filter by genre
EventSchema.index({ title: "text", description: "text" }) // Search

// Booking
BookingSchema.index({ user: 1 }) // User's bookings
BookingSchema.index({ event: 1 }) // Event bookings
BookingSchema.index({ paymentStatus: 1 }) // Payment tracking

// Venue
VenueSchema.index({ "address.city": 1 }) // Location search
VenueSchema.index({ "location.coordinates": "2dsphere" }) // Geo queries
\`\`\`

---

## Conclusion

The LocaLink database follows strict 3NF principles while leveraging MongoDB's flexibility for optimal performance. This approach ensures data integrity, eliminates redundancy, and provides fast query performance for the concert booking platform.
