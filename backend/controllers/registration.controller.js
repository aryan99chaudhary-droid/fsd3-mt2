const Event = require('../models/Event');
const Registration = require('../models/Registration');

exports.registerStudent = async (req, res) => {
  try {
    const { studentName, rollNumber, email, department, eventId } = req.body;
    if (!studentName || !rollNumber || !email || !department || !eventId) {
      return res.status(400).json({ message: 'All fields are mandatory' });
    }

    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ message: 'Selected event does not exist' });

    const registrationCount = await Registration.countDocuments({ eventId });
    if (registrationCount >= event.maxParticipants) {
      return res.status(400).json({ message: 'This event has reached maximum participants' });
    }

    const registration = await Registration.create({
      studentName, rollNumber, email, department, eventId,
    });
    res.status(201).json(await registration.populate('eventId', 'title category venue eventDate'));
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: 'This student is already registered for the selected event' });
    }
    res.status(400).json({ message: error.message });
  }
};

exports.getRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find()
      .populate('eventId', 'title category venue eventDate')
      .sort({ createdAt: -1 });
    res.json(registrations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
