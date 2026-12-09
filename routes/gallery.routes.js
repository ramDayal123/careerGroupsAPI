
const express = require("express");
const router = express.Router();

const Gallery = require("../models/gallery.model");

// ======================================
// ADD GALLERY IMAGE
// POST /api/gallery/addGallery
// ======================================

router.post("/addGallery", async (req, res) => {
  try {
    const {
      title,
      description,
      image,
      category,
      eventDate,
      isFeatured,
      status
    } = req.body;

    if (!title || !image || !category) {
      return res.status(400).json({
        success: false,
        message: "Title, image and category are required"
      });
    }

    const gallery = new Gallery({
      title,
      description,
      image,
      category,
      eventDate,
      isFeatured,
      status
    });

    const result = await gallery.save();

    res.status(201).json({
      success: true,
      message: "Gallery image added successfully",
      data: result
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});


// ======================================
// GET ALL GALLERY IMAGES
// GET /api/gallery/getGallery
// ======================================

router.get("/getGallery", async (req, res) => {
  try {
    const { category, status } = req.query;

    let filter = {};

    if (category && category !== "All") {
      filter.category = category;
    }

    if (status) {
      filter.status = status;
    }

    const result = await Gallery.find(filter)
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      total: result.length,
      data: result
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});


// ======================================
// GET SINGLE GALLERY IMAGE
// GET /api/gallery/getGallery/:id
// ======================================

router.get("/getGallery/:id", async (req, res) => {
  try {
    const result = await Gallery.findById(req.params.id);

    if (!result) {
      return res.status(404).json({
        success: false,
        message: "Gallery image not found"
      });
    }

    res.status(200).json({
      success: true,
      data: result
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});


// ======================================
// UPDATE GALLERY IMAGE
// PUT /api/gallery/updateGallery/:id
// ======================================

router.put("/updateGallery/:id", async (req, res) => {
  try {
    const result = await Gallery.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      {
        new: true,
        runValidators: true
      }
    );

    if (!result) {
      return res.status(404).json({
        success: false,
        message: "Gallery image not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Gallery updated successfully",
      data: result
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});


// ======================================
// DELETE GALLERY IMAGE
// DELETE /api/gallery/deleteGallery/:id
// ======================================

router.delete("/deleteGallery/:id", async (req, res) => {
  try {
    const result = await Gallery.findByIdAndDelete(
      req.params.id
    );

    if (!result) {
      return res.status(404).json({
        success: false,
        message: "Gallery image not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Gallery deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
