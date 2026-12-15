
const express = require("express");
const mongoose = require("mongoose");
const Contact = require("../models/Contact");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// All contact routes require a valid JWT
router.use(authMiddleware);

// GET: Logged-in user's contacts only
router.get("/", async (req, res) => {
  try {
    const contacts = await Contact.find({
      user: req.userId
    }).sort({ createdAt: -1 });

    res.json({
      success: true,
      total: contacts.length,
      contacts
    });
  } catch (error) {
    console.error("Fetch contacts error:", error.message);
    res.status(500).json({
      success: false,
      message: "Could not fetch contacts."
    });
  }
});

// POST: Create a contact owned by the logged-in user
router.post("/", async (req, res) => {
  try {
    const { name, email, company, role, tags } = req.body;

    if (!name?.trim()) {
      return res.status(400).json({ success: false, message: "Contact name is required." });
    }

    const normalizedEmail = email?.trim().toLowerCase() || "";
    const emailPattern = /^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Z0-9](?:[A-Z0-9-]*[A-Z0-9])?(?:\.[A-Z0-9](?:[A-Z0-9-]*[A-Z0-9])?)+$/i;
    if (normalizedEmail && !emailPattern.test(normalizedEmail)) {
      return res.status(400).json({ success: false, message: "Please enter a valid email address (example: name@example.com)." });
    }

    const contact = await Contact.create({
      name: name.trim(),
      email: normalizedEmail || undefined,
      company: company?.trim() || "",
      role: role?.trim() || "",
      tags: Array.isArray(tags) ? tags : String(tags || "").split(","),
      user: req.userId
    });

    res.status(201).json({
      success: true,
      message: "Contact added successfully!",
      contact
    });
  } catch (error) {
    console.error("Create contact error:", error.message);

    res.status(error.name === "ValidationError" ? 400 : 500).json({
      success: false,
      message: error.name === "ValidationError" ? error.message : "Could not create contact."
    });
  }
});

// PUT: Update only a contact owned by the logged-in user
router.put("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid contact ID."
      });
    }

    const { name, email, company, role, tags } = req.body;

    if (!name?.trim()) {
      return res.status(400).json({ success: false, message: "Contact name is required." });
    }

    const normalizedEmail = email?.trim().toLowerCase() || "";
    const emailPattern = /^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Z0-9](?:[A-Z0-9-]*[A-Z0-9])?(?:\.[A-Z0-9](?:[A-Z0-9-]*[A-Z0-9])?)+$/i;
    if (normalizedEmail && !emailPattern.test(normalizedEmail)) {
      return res.status(400).json({ success: false, message: "Please enter a valid email address (example: name@example.com)." });
    }

    const contact = await Contact.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.userId
      },
      {
        $set: {
          name: name.trim(),
          email: normalizedEmail || undefined,
          company: company?.trim() || "",
          role: role?.trim() || "",
          tags: Array.isArray(tags) ? tags : String(tags || "").split(",")
        }
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Contact not found."
      });
    }

    res.json({
      success: true,
      message: "Contact updated successfully!",
      contact
    });
  } catch (error) {
    console.error("Update contact error:", error.message);

    res.status(error.name === "ValidationError" ? 400 : 500).json({
      success: false,
      message: error.name === "ValidationError" ? error.message : "Could not update contact."
    });
  }
});

// GET: Interaction history for one of the logged-in user's contacts
router.get("/:id/interactions", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: "Invalid contact ID." });
    const contact = await Contact.findOne({ _id: req.params.id, user: req.userId }).select("interactions");
    if (!contact) return res.status(404).json({ success: false, message: "Contact not found." });
    res.json({ success: true, interactions: [...contact.interactions].sort((a, b) => new Date(b.happenedAt) - new Date(a.happenedAt)) });
  } catch (error) {
    res.status(500).json({ success: false, message: "Could not fetch interaction history." });
  }
});

// POST: Add a call, email, meeting, or other interaction to a contact
router.post("/:id/interactions", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: "Invalid contact ID." });
    const note = String(req.body.note || "").trim();
    const type = req.body.type || "Other";
    if (!note) return res.status(400).json({ success: false, message: "Interaction notes are required." });
    if (! ["Call", "Email", "Meeting", "Message", "Other"].includes(type)) return res.status(400).json({ success: false, message: "Invalid interaction type." });
    const contact = await Contact.findOne({ _id: req.params.id, user: req.userId });
    if (!contact) return res.status(404).json({ success: false, message: "Contact not found." });
    contact.interactions.push({ note, type, happenedAt: req.body.happenedAt || new Date() });
    await contact.save();
    res.status(201).json({ success: true, interactions: contact.interactions });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message || "Could not save interaction." });
  }
});

// DELETE: Delete only a contact owned by the logged-in user
router.delete("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid contact ID."
      });
    }

    const contact = await Contact.findOneAndDelete({
      _id: req.params.id,
      user: req.userId
    });

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Contact not found."
      });
    }

    res.json({
      success: true,
      message: "Contact deleted successfully!"
    });
  } catch (error) {
    console.error("Delete contact error:", error.message);

    res.status(500).json({
      success: false,
      message: "Could not delete contact."
    });
  }
});

module.exports = router;
