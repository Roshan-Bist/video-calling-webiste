const Mongoose = require("mongoose");
// Create a Mongoose schema for events

const schema = new Mongoose.Schema({
    eventName: {
      type: String,
      required: [true, "Event name must be present"],
    },
    organisationName: {
      type: String,
      required: [true, "Organization name must be present"],
    },
    eventDate: {
      type: Date,
      required: [true, "Event date must be present"],
    },
    tickets: [
      {
        type: String,
        unique: true,
      },
    ],
  });
  
  // Create a Mongoose model for events
  const EventModel = Mongoose.model("Event", schema);
  module.exports = {EventModel};
  