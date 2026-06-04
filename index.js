const express = require('express')
const cors = require('cors')
const sequelize = require('./config/database')
require('dotenv').config()
const setupSwagger = require("./swagger/swagger")

// Import Routes
const Payment_methodRoute = require('./routes/payment_method.route1')
const Delivery_methodRoute = require('./routes/delivery_method.route2')
const bookingRoutes3 = require("./routes/booking.route3")
const cartRoutes = require("./routes/cart.route4")
const cartItemRoutes = require("./routes/cartitem.route5")
const customerCardRoutes = require("./routes/customercard.route6")
const adminRoutes = require("./routes/admin.route7")
const ticketRoutes = require("./routes/ticket.route8")
const ticketStatusRoutes = require("./routes/ticketstatus.route9")
const customerRoutes = require("./routes/customer.route10")
const addressRoutes = require("./routes/customeraddress.route11")
const eventRoutes = require("./routes/event.route12")
const seatRoutes = require("./routes/seat.route13")
const seatTypeRoutes = require('./routes/seat_type.route14')
const eventTypeRoutes = require('./routes/event_type.route15')
const humanCategoryRoutes = require('./routes/human_category.route16')
const venueRoutes = require('./routes/venue.route17')
const districtRoutes = require('./routes/district.route18')
const langRoutes = require('./routes/lang.route19')
const venuePhotoRoutes = require('./routes/venue_photo.route20')
const venueTypeRoutes = require('./routes/venue_type.route21')
const regionRoutes = require('./routes/region.route22')
const typesRoutes = require('./routes/types.route23')


const app = express()

app.use(express.json())
app.use(cors())

// Routes
app.use('/paymentMethods', Payment_methodRoute)
app.use('/deliveryMethods', Delivery_methodRoute)
app.use("/booking3", bookingRoutes3)
app.use("/cart", cartRoutes)
app.use("/cart-item", cartItemRoutes)
app.use("/customer-card", customerCardRoutes)
app.use("/admin", adminRoutes)
app.use("/tickets", ticketRoutes)
app.use("/ticketStatuses", ticketStatusRoutes)
app.use("/customers", customerRoutes)
app.use("/addresses", addressRoutes)
app.use("/events", eventRoutes)
app.use("/seat", seatRoutes)
app.use('/seat-type', seatTypeRoutes)
app.use('/event-type', eventTypeRoutes)
app.use('/human-category', humanCategoryRoutes);
app.use('/api/v1/venues', venueRoutes);
app.use('/district', districtRoutes)
app.use('/lang', langRoutes)
app.use('/venue-photo', venuePhotoRoutes)
app.use('/venue-type', venueTypeRoutes)
app.use('/region', regionRoutes)
app.use('/types', typesRoutes)

setupSwagger(app)

const PORT = process.env.PORT || 3000

sequelize.sync().then(() => {
	app.listen(PORT, () => {
		console.log(`Server is running on ✅🤙 ${PORT}`)
	})
})
