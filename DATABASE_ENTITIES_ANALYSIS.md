# Complete Database Entity and Attribute Analysis for LocaLink Concert Booking Platform

## Overview
This document provides a comprehensive analysis of all entities and their attributes needed for the LocaLink platform, based on the features implemented in the frontend pages and business requirements.

---

## 1. USER Entity

**Purpose**: Store user account information for attendees, organizers, and admins

### Attributes:

| Attribute | Type | Constraints | Description |
|-----------|------|-------------|-------------|
| _id | ObjectId | Primary Key, Auto | Unique identifier |
| name | String | Required, Trim | User's full name |
| email | String | Required, Unique, Lowercase | Email address for login |
| password | String | Required, MinLength(6), Hashed | Encrypted password |
| phone | String | Optional, Trim | Contact phone number |
| role | String | Enum['attendee', 'organizer', 'admin'], Default: 'attendee' | User access level |
| avatar | String | Default: '/default-avatar.png' | Profile picture URL |
| dateOfBirth | Date | Optional | User's birth date (for age verification) |
| preferences | Object | Optional | User preferences (nested) |
| - preferences.genres | Array[String] | Optional | Favorite music genres |
| - preferences.artists | Array[ObjectId] | Ref: Artist | Followed artists |
| - preferences.notificationSettings | Object | Required | Notification preferences |
| -- notificationSettings.email | Boolean | Default: true | Email notifications enabled |
| -- notificationSettings.sms | Boolean | Default: false | SMS notifications enabled |
| -- notificationSettings.push | Boolean | Default: true | Push notifications enabled |
| paymentMethods | Array[Object] | Optional | Saved payment methods |
| - paymentMethods.type | String | Enum['card', 'upi', 'wallet'] | Payment method type |
| - paymentMethods.last4 | String | Optional | Last 4 digits of card |
| - paymentMethods.provider | String | Optional | Provider name (Paytm, GPay, etc.) |
| - paymentMethods.isDefault | Boolean | Default: false | Default payment method |
| isActive | Boolean | Default: true | Account status |
| isVerified | Boolean | Default: false | Email verification status |
| resetPasswordToken | String | Optional | Token for password reset |
| resetPasswordExpire | Date | Optional | Token expiration time |
| createdAt | Date | Auto | Account creation timestamp |
| updatedAt | Date | Auto | Last update timestamp |

### Relationships:
- One-to-Many with Booking (user can have multiple bookings)
- One-to-Many with Event (organizer can create multiple events)
- One-to-Many with Review (user can write multiple reviews)
- Many-to-Many with Artist (through preferences.artists)
- Many-to-Many with Event (through Favourite/Wishlist)

---

## 2. EVENT Entity

**Purpose**: Store concert/event information created by organizers

### Attributes:

| Attribute | Type | Constraints | Description |
|-----------|------|-------------|-------------|
| _id | ObjectId | Primary Key, Auto | Unique identifier |
| title | String | Required, Trim, Indexed | Event name/title |
| description | String | Required | Detailed event description |
| poster | String | Required | Main poster image URL |
| images | Array[String] | Optional | Additional event images |
| date | Date | Required, Indexed | Event start date |
| endDate | Date | Optional | Event end date (for multi-day) |
| time | String | Required | Event start time (HH:MM format) |
| duration | Number | Optional | Duration in minutes |
| genre | String | Required, Indexed | Music genre |
| category | String | Enum['concert', 'festival', 'live-performance', 'virtual'], Default: 'concert' | Event type |
| venue | ObjectId | Ref: Venue, Required | Where event takes place |
| artists | Array[ObjectId] | Ref: Artist | Performing artists |
| organizer | ObjectId | Ref: User, Required | Who created the event |
| tickets | Array[Object] | Required | Ticket types and pricing |
| - tickets.type | String | Enum['VIP', 'Premium', 'Standard', 'Economy'] | Ticket tier |
| - tickets.price | Number | Required, Min: 0 | Ticket price |
| - tickets.quantity | Number | Required, Min: 0 | Total tickets available |
| - tickets.available | Number | Required | Remaining tickets |
| - tickets.benefits | Array[String] | Optional | Perks included |
| status | String | Enum['draft', 'published', 'ongoing', 'completed', 'cancelled'], Default: 'draft' | Event status |
| featured | Boolean | Default: false, Indexed | Show on homepage |
| trending | Boolean | Default: false | Show in trending section |
| rating | Object | Required | Event ratings |
| - rating.average | Number | Default: 0 | Average rating score |
| - rating.count | Number | Default: 0 | Total number of ratings |
| tags | Array[String] | Optional | Searchable tags |
| ageRestriction | String | Enum['all', '13+', '18+', '21+'], Default: 'all' | Age requirement |
| salesStats | Object | Required | Sales tracking |
| - salesStats.totalSold | Number | Default: 0 | Total tickets sold |
| - salesStats.totalRevenue | Number | Default: 0 | Total revenue earned |
| schedule | Array[Object] | Optional | Event timeline |
| - schedule.artist | ObjectId | Ref: Artist | Performer |
| - schedule.startTime | String | Required | Performance start time |
| - schedule.endTime | String | Required | Performance end time |
| - schedule.stage | String | Optional | Stage name |
| specialInstructions | String | Optional | Additional attendee info |
| cancellationPolicy | String | Optional | Refund policy details |
| createdAt | Date | Auto | Creation timestamp |
| updatedAt | Date | Auto | Last update timestamp |

### Indexes:
- Text index on: title, description, genre
- Compound index on: date, featured

### Relationships:
- Many-to-One with Venue (event happens at one venue)
- Many-to-Many with Artist (multiple artists perform)
- Many-to-One with User (created by one organizer)
- One-to-Many with Booking (many users can book)
- One-to-Many with Review (users can review event)

---

## 3. BOOKING Entity

**Purpose**: Track ticket purchases and reservations

### Attributes:

| Attribute | Type | Constraints | Description |
|-----------|------|-------------|-------------|
| _id | ObjectId | Primary Key, Auto | Unique identifier |
| bookingId | String | Required, Unique | Human-readable booking ID |
| user | ObjectId | Ref: User, Required, Indexed | Who made the booking |
| event | ObjectId | Ref: Event, Required, Indexed | Which event booked |
| tickets | Array[Object] | Required | Booked tickets details |
| - tickets.type | String | Required | Ticket tier |
| - tickets.quantity | Number | Required, Min: 1 | Number of tickets |
| - tickets.price | Number | Required | Price per ticket |
| - tickets.seats | Array[String] | Optional | Seat numbers (e.g., A1, A2) |
| totalAmount | Number | Required | Base ticket cost |
| discount | Number | Default: 0 | Discount amount applied |
| promoCode | String | Optional | Promo code used |
| convenienceFee | Number | Default: 0 | Platform booking fee |
| gst | Number | Default: 0 | Tax amount |
| finalAmount | Number | Required | Total amount paid |
| paymentStatus | String | Enum['pending', 'completed', 'failed', 'refunded'], Default: 'pending', Indexed | Payment state |
| paymentMethod | String | Enum['card', 'upi', 'wallet', 'netbanking'] | How payment made |
| transactionId | String | Optional | Payment gateway transaction ID |
| status | String | Enum['confirmed', 'cancelled', 'attended', 'no-show'], Default: 'confirmed' | Booking state |
| qrCode | String | Optional | QR code for entry |
| checkInTime | Date | Optional | When attendee checked in |
| cancellationReason | String | Optional | Why booking cancelled |
| refundAmount | Number | Default: 0 | Amount refunded |
| refundStatus | String | Enum['not-applicable', 'pending', 'processed'], Default: 'not-applicable' | Refund state |
| bookingDate | Date | Default: Date.now | When booking made |
| createdAt | Date | Auto | Creation timestamp |
| updatedAt | Date | Auto | Last update timestamp |

### Relationships:
- Many-to-One with User (user makes booking)
- Many-to-One with Event (booking for an event)
- One-to-One with Payment (booking has payment)
- One-to-One with Review (booking can have review)

---

## 4. ARTIST Entity

**Purpose**: Store performer/band information

### Attributes:

| Attribute | Type | Constraints | Description |
|-----------|------|-------------|-------------|
| _id | ObjectId | Primary Key, Auto | Unique identifier |
| name | String | Required, Trim, Indexed | Artist/Band name |
| bio | String | Required | Artist biography |
| image | String | Required | Artist profile picture |
| coverImage | String | Optional | Banner image |
| genre | Array[String] | Required | Music genres |
| type | String | Enum['solo', 'band', 'dj', 'group'], Default: 'solo' | Artist type |
| country | String | Optional | Country of origin |
| socialMedia | Object | Optional | Social media links |
| - socialMedia.instagram | String | Optional | Instagram handle |
| - socialMedia.twitter | String | Optional | Twitter handle |
| - socialMedia.spotify | String | Optional | Spotify artist link |
| - socialMedia.youtube | String | Optional | YouTube channel |
| - socialMedia.facebook | String | Optional | Facebook page |
| upcomingEvents | Array[ObjectId] | Ref: Event | Future performances |
| pastEvents | Array[ObjectId] | Ref: Event | Past performances |
| rating | Object | Required | Artist ratings |
| - rating.average | Number | Default: 0 | Average rating |
| - rating.count | Number | Default: 0 | Total ratings |
| popularity | Number | Default: 0 | Popularity score (algorithm) |
| verified | Boolean | Default: false | Verified artist badge |
| followerCount | Number | Default: 0 | Number of followers |
| achievements | Array[String] | Optional | Awards and recognitions |
| topSongs | Array[String] | Optional | Popular tracks |
| createdAt | Date | Auto | Profile creation timestamp |
| updatedAt | Date | Auto | Last update timestamp |

### Relationships:
- Many-to-Many with Event (perform at multiple events)
- Many-to-Many with User (through preferences/following)

---

## 5. VENUE Entity

**Purpose**: Store location and facility information

### Attributes:

| Attribute | Type | Constraints | Description |
|-----------|------|-------------|-------------|
| _id | ObjectId | Primary Key, Auto | Unique identifier |
| name | String | Required, Trim, Indexed | Venue name |
| description | String | Optional | Venue description |
| address | Object | Required | Physical address |
| - address.street | String | Required | Street address |
| - address.city | String | Required, Indexed | City |
| - address.state | String | Required | State/Province |
| - address.country | String | Default: 'India' | Country |
| - address.zipCode | String | Optional | Postal code |
| location | Object | Required | GPS coordinates |
| - location.type | String | Default: 'Point' | GeoJSON type |
| - location.coordinates | Array[Number] | [longitude, latitude], Indexed(2dsphere) | GPS location |
| capacity | Number | Required | Maximum attendees |
| seatingLayout | Object | Optional | Seating configuration |
| - seatingLayout.rows | Number | Optional | Number of rows |
| - seatingLayout.seatsPerRow | Number | Optional | Seats per row |
| - seatingLayout.sections | Array[Object] | Optional | Venue sections |
| -- sections.name | String | Required | Section name (VIP, etc.) |
| -- sections.type | String | Required | Section type |
| -- sections.capacity | Number | Required | Section capacity |
| -- sections.rows | Array[String] | Optional | Row labels (A, B, C...) |
| facilities | Array[String] | Optional | Available amenities |
| parking | Object | Optional | Parking information |
| - parking.available | Boolean | Default: false | Parking available |
| - parking.capacity | Number | Optional | Parking spots |
| - parking.fee | Number | Optional | Parking cost |
| images | Array[String] | Optional | Venue photos |
| thumbnail | String | Optional | Main venue image |
| contactInfo | Object | Optional | Contact details |
| - contactInfo.phone | String | Optional | Phone number |
| - contactInfo.email | String | Optional | Email address |
| - contactInfo.website | String | Optional | Website URL |
| ratings | Object | Required | Venue ratings |
| - ratings.average | Number | Default: 0 | Average rating |
| - ratings.count | Number | Default: 0 | Total ratings |
| accessibility | Object | Optional | Accessibility features |
| - accessibility.wheelchairAccessible | Boolean | Default: false | Wheelchair access |
| - accessibility.elevators | Boolean | Default: false | Elevators available |
| - accessibility.assistedListening | Boolean | Default: false | Audio assistance |
| operatingHours | Object | Optional | Venue hours |
| - operatingHours.open | String | Optional | Opening time |
| - operatingHours.close | String | Optional | Closing time |
| createdAt | Date | Auto | Creation timestamp |
| updatedAt | Date | Auto | Last update timestamp |

### Relationships:
- One-to-Many with Event (venue hosts multiple events)

---

## 6. PROMOTION Entity

**Purpose**: Manage promo codes and discounts

### Attributes:

| Attribute | Type | Constraints | Description |
|-----------|------|-------------|-------------|
| _id | ObjectId | Primary Key, Auto | Unique identifier |
| code | String | Required, Unique, Uppercase | Promo code |
| description | String | Required | What promotion offers |
| discountType | String | Enum['percentage', 'fixed'], Required | Discount calculation method |
| discountValue | Number | Required, Min: 0 | Discount amount or percentage |
| minPurchaseAmount | Number | Default: 0 | Minimum order value |
| maxDiscount | Number | Optional | Maximum discount cap |
| validFrom | Date | Required | Start date |
| validUntil | Date | Required | End date |
| usageLimit | Number | Default: null | Max times code can be used (null = unlimited) |
| usedCount | Number | Default: 0 | Times code used |
| perUserLimit | Number | Default: 1 | Max uses per user |
| applicableEvents | Array[ObjectId] | Ref: Event | Which events code valid for (empty = all) |
| applicableTicketTypes | Array[String] | Optional | Which ticket types eligible |
| userRestrictions | Array[ObjectId] | Ref: User | Specific users only (empty = all) |
| isActive | Boolean | Default: true | Code enabled/disabled |
| createdBy | ObjectId | Ref: User | Who created promotion |
| createdAt | Date | Auto | Creation timestamp |
| updatedAt | Date | Auto | Last update timestamp |

### Relationships:
- Many-to-Many with Event (applies to multiple events)
- Many-to-Many with User (can be user-specific)
- Referenced by Booking

---

## 7. REVIEW Entity (NEW - Currently Missing)

**Purpose**: Store user feedback and ratings for events

### Attributes:

| Attribute | Type | Constraints | Description |
|-----------|------|-------------|-------------|
| _id | ObjectId | Primary Key, Auto | Unique identifier |
| user | ObjectId | Ref: User, Required, Indexed | Reviewer |
| event | ObjectId | Ref: Event, Required, Indexed | Reviewed event |
| booking | ObjectId | Ref: Booking, Required | Associated booking |
| overallRating | Number | Required, Min: 1, Max: 5 | Overall rating (1-5 stars) |
| eventRating | Number | Required, Min: 1, Max: 5 | Event quality rating |
| venueRating | Number | Required, Min: 1, Max: 5 | Venue rating |
| soundQuality | Number | Optional, Min: 1, Max: 5 | Sound system rating |
| organizationRating | Number | Optional, Min: 1, Max: 5 | Event organization rating |
| valueForMoney | Number | Optional, Min: 1, Max: 5 | Worth the price |
| title | String | Optional | Review headline |
| comment | String | Optional | Detailed feedback |
| likes | Number | Default: 0 | Helpful votes |
| isVerifiedAttendee | Boolean | Default: true | Confirmed attendee |
| images | Array[String] | Optional | User-uploaded photos |
| organizerResponse | String | Optional | Organizer reply |
| organizerResponseDate | Date | Optional | When replied |
| isReported | Boolean | Default: false | Flagged for review |
| isApproved | Boolean | Default: true | Admin approval status |
| createdAt | Date | Auto | Review timestamp |
| updatedAt | Date | Auto | Last update timestamp |

### Relationships:
- Many-to-One with User (user writes review)
- Many-to-One with Event (review for event)
- One-to-One with Booking (one review per booking)

---

## 8. PAYMENT Entity (NEW - Currently Missing)

**Purpose**: Track payment transactions and financial records

### Attributes:

| Attribute | Type | Constraints | Description |
|-----------|------|-------------|-------------|
| _id | ObjectId | Primary Key, Auto | Unique identifier |
| booking | ObjectId | Ref: Booking, Required, Unique | Associated booking |
| user | ObjectId | Ref: User, Required, Indexed | Payer |
| amount | Number | Required | Payment amount |
| currency | String | Default: 'INR' | Currency code |
| paymentMethod | String | Enum['card', 'upi', 'wallet', 'netbanking'], Required | Payment type |
| paymentGateway | String | Enum['razorpay', 'stripe', 'paytm'], Required | Gateway used |
| transactionId | String | Required, Unique | Gateway transaction ID |
| gatewayOrderId | String | Optional | Gateway order reference |
| status | String | Enum['pending', 'processing', 'completed', 'failed', 'refunded'], Default: 'pending' | Payment status |
| paymentDate | Date | Optional | When payment completed |
| failureReason | String | Optional | Why payment failed |
| refundId | String | Optional | Refund transaction ID |
| refundAmount | Number | Default: 0 | Amount refunded |
| refundDate | Date | Optional | When refunded |
| cardDetails | Object | Optional | Card info (if applicable) |
| - cardDetails.brand | String | Optional | Visa, Mastercard, etc. |
| - cardDetails.last4 | String | Optional | Last 4 digits |
| - cardDetails.expiryMonth | Number | Optional | Card expiry month |
| - cardDetails.expiryYear | Number | Optional | Card expiry year |
| upiDetails | Object | Optional | UPI info (if applicable) |
| - upiDetails.vpa | String | Optional | UPI ID |
| - upiDetails.provider | String | Optional | GPay, PhonePe, etc. |
| metadata | Object | Optional | Additional gateway data |
| createdAt | Date | Auto | Transaction timestamp |
| updatedAt | Date | Auto | Last update timestamp |

### Relationships:
- One-to-One with Booking (payment for booking)
- Many-to-One with User (user makes payment)

---

## 9. NOTIFICATION Entity (NEW - Currently Missing)

**Purpose**: Store and manage user notifications

### Attributes:

| Attribute | Type | Constraints | Description |
|-----------|------|-------------|-------------|
| _id | ObjectId | Primary Key, Auto | Unique identifier |
| user | ObjectId | Ref: User, Required, Indexed | Notification recipient |
| type | String | Enum['booking', 'event', 'reminder', 'promotion', 'system'], Required | Notification category |
| title | String | Required | Notification heading |
| message | String | Required | Notification content |
| relatedEntity | Object | Optional | Reference to related item |
| - relatedEntity.entityType | String | Enum['Event', 'Booking', 'Artist'] | Entity type |
| - relatedEntity.entityId | ObjectId | Required | Entity ID |
| priority | String | Enum['low', 'medium', 'high'], Default: 'medium' | Importance level |
| channels | Array[String] | Enum['email', 'sms', 'push', 'in-app'] | Delivery methods |
| status | String | Enum['pending', 'sent', 'failed'], Default: 'pending' | Delivery status |
| isRead | Boolean | Default: false | User read status |
| readAt | Date | Optional | When user read |
| actionUrl | String | Optional | Click destination URL |
| sentAt | Date | Optional | When notification sent |
| expiresAt | Date | Optional | Auto-delete date |
| createdAt | Date | Auto | Creation timestamp |
| updatedAt | Date | Auto | Last update timestamp |

### Relationships:
- Many-to-One with User (user receives notifications)
- References Event, Booking, or Artist (polymorphic)

---

## 10. WISHLIST Entity (NEW - Currently Missing)

**Purpose**: Track user's favorite events/concerts

### Attributes:

| Attribute | Type | Constraints | Description |
|-----------|------|-------------|-------------|
| _id | ObjectId | Primary Key, Auto | Unique identifier |
| user | ObjectId | Ref: User, Required, Indexed | Who favorited |
| event | ObjectId | Ref: Event, Required, Indexed | Favorited event |
| notifyOnSale | Boolean | Default: true | Alert when tickets available |
| notifyOnPriceChange | Boolean | Default: false | Alert on price drops |
| addedAt | Date | Default: Date.now | When added to wishlist |
| createdAt | Date | Auto | Creation timestamp |
| updatedAt | Date | Auto | Last update timestamp |

### Unique Constraint:
- Compound unique index on: [user, event] (prevent duplicates)

### Relationships:
- Many-to-One with User (user has wishlist)
- Many-to-One with Event (event can be favorited by many)

---

## 11. ANALYTICS Entity (NEW - Currently Missing)

**Purpose**: Track platform usage and performance metrics

### Attributes:

| Attribute | Type | Constraints | Description |
|-----------|------|-------------|-------------|
| _id | ObjectId | Primary Key, Auto | Unique identifier |
| date | Date | Required, Indexed | Analytics date |
| eventId | ObjectId | Ref: Event, Optional, Indexed | Specific event (null = platform-wide) |
| organizerId | ObjectId | Ref: User, Optional, Indexed | Organizer (for organizer dashboard) |
| metrics | Object | Required | Analytics data |
| - metrics.pageViews | Number | Default: 0 | Total page views |
| - metrics.uniqueVisitors | Number | Default: 0 | Unique users |
| - metrics.eventViews | Number | Default: 0 | Event detail views |
| - metrics.bookings | Number | Default: 0 | Bookings made |
| - metrics.revenue | Number | Default: 0 | Revenue generated |
| - metrics.ticketsSold | Number | Default: 0 | Tickets sold |
| - metrics.conversionRate | Number | Default: 0 | View-to-booking % |
| - metrics.averageOrderValue | Number | Default: 0 | Avg booking amount |
| - metrics.newUsers | Number | Default: 0 | New registrations |
| - metrics.returningUsers | Number | Default: 0 | Repeat visitors |
| trafficSources | Object | Optional | Where traffic came from |
| - trafficSources.direct | Number | Default: 0 | Direct visits |
| - trafficSources.search | Number | Default: 0 | Search engines |
| - trafficSources.social | Number | Default: 0 | Social media |
| - trafficSources.referral | Number | Default: 0 | Other websites |
| deviceStats | Object | Optional | Device breakdown |
| - deviceStats.mobile | Number | Default: 0 | Mobile users |
| - deviceStats.desktop | Number | Default: 0 | Desktop users |
| - deviceStats.tablet | Number | Default: 0 | Tablet users |
| createdAt | Date | Auto | Record timestamp |
| updatedAt | Date | Auto | Last update timestamp |

### Indexes:
- Compound index on: [date, eventId]
- Compound index on: [date, organizerId]

### Relationships:
- Optional reference to Event
- Optional reference to User (organizer)

---

## Summary of Entities

### Current Status:
**Implemented (7):**
1. User
2. Event
3. Booking
4. Artist
5. Venue
6. Promotion
7. Payment (model file missing but referenced)

**Missing (4):**
1. Review
2. Notification
3. Wishlist
4. Analytics

### Total: 11 Entities

---

## Database Relationships Diagram

\`\`\`
USER (1) ────────── (M) BOOKING (M) ────────── (1) EVENT
  │                      │                         │
  │                      │                         │
  │                      └─────── (1) PAYMENT      │
  │                                                 │
  │                                                 │
  │ (M) ────────────── (M) WISHLIST (M) ───────────┤
  │                                                 │
  │ (M) ────────────── (1) REVIEW (M) ─────────────┤
  │                                                 │
  │ (M) ────────────── (M) NOTIFICATION            │
  │                                                 │
  │                                                 │
  └─── (1) ORGANIZER ──── (M) EVENT ───── (1) VENUE
                                │
                                │
                                └──── (M) ARTIST (M)
                                │
                                │
                                └──── (M) PROMOTION (M)
                                │
                                │
                                └──── (1) ANALYTICS
\`\`\`

---

## Additional Requirements

### Indexes to Create:
1. Text search indexes on Event (title, description, genre)
2. Geospatial index on Venue (location.coordinates)
3. Compound indexes for common queries:
   - Event: [date, featured]
   - Booking: [user, event]
   - Review: [event, overallRating]
   - Wishlist: [user, event] (unique)

### Data Validations:
1. Email format validation
2. Phone number format validation
3. Date validations (event date must be future)
4. Price validations (non-negative)
5. Rating validations (1-5 range)
6. Enum validations for status fields

### Security Considerations:
1. Password hashing (bcrypt)
2. Sensitive data encryption (payment info)
3. API rate limiting
4. Input sanitization
5. SQL injection prevention (use Mongoose)
6. XSS protection

---

## Next Steps

1. **Create missing models:**
   - Review.model.js
   - Notification.model.js
   - Wishlist.model.js
   - Analytics.model.js
   - Payment.model.js (complete implementation)

2. **Update existing models:**
   - Add missing fields identified in analysis
   - Add proper indexes
   - Add validation rules

3. **Create database seeds:**
   - Sample users
   - Sample events
   - Sample artists
   - Sample venues

4. **Implement controllers and routes** for new entities

5. **Connect frontend to backend** with proper API integration
